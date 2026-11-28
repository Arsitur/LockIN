import {
  test,
  expect,
  chromium,
  type BrowserContext,
  type Worker,
} from '@playwright/test';
import { mkdtemp, cp, readFile, writeFile, rm } from 'node:fs/promises';
import { resolve, join, relative } from 'node:path';
import { tmpdir } from 'node:os';
import { createServer } from 'node:http';
import { defaultState, hydrateState } from '../src/lib/model';

async function fixture(popup = false) {
  const root = await mkdtemp(join(tmpdir(), 'lockin-plan-test-')),
    ext = join(root, 'extension');
  await cp(resolve('extension'), ext, { recursive: true });
  const file = join(ext, 'chrome-background.js');
  const background = (await readFile(file, 'utf8'))
    .replace('function connect() {', 'function connect() { return;')
    .replace(
      '\nvoid initialize();',
      '\nvoid initialize().then(()=>{globalThis.__testInitialized=true;});',
    );
  await writeFile(
    file,
    background + '\nglobalThis.__testSnapshot=(state)=>enqueue(state,false);',
  );
  if (popup) {
    const file = join(ext, 'popup.js');
    await writeFile(
      file,
      `globalThis.chrome.tabs.query=async()=>[{url:'https://member.test',title:'Member'}];globalThis.chrome.commands.getAll=async()=>[{name:'_execute_action',shortcut:'Ctrl+Shift+Y'}];globalThis.chrome.tabs.create=async options=>{globalThis.__opened=options.url;};\n` +
        (await readFile(file, 'utf8')),
    );
  }
  const context = await chromium.launchPersistentContext(
    join(root, 'profile'),
    {
      channel: 'chromium',
      headless: true,
      ignoreDefaultArgs: ['--disable-extensions'],
      args: [
        `--disable-extensions-except=${ext}`,
        `--load-extension=${ext}`,
        '--no-proxy-server',
        '--host-resolver-rules=MAP *.test 127.0.0.1',
      ],
      timezoneId: 'Europe/Chisinau',
    },
  );
  const worker =
    context.serviceWorkers()[0] ||
    (await context.waitForEvent('serviceworker'));
  await expect
    .poll(() => worker.evaluate(() => (globalThis as any).__testInitialized))
    .toBe(true);
  return {
    context,
    worker,
    root,
    close: async () => {
      await context.close();
      const inside = relative(resolve(tmpdir()), resolve(root));
      if (!inside.startsWith('..') && inside.startsWith('lockin-plan-test-'))
        await rm(root, {
          recursive: true,
          force: true,
          maxRetries: 8,
          retryDelay: 300,
        });
    },
  };
}
test('cached Chrome plans activate and expire without desktop, and availability blocks only its target', async () => {
  test.setTimeout(45000);
  const hits: string[] = [];
  const server = createServer((req, res) => {
    hits.push(req.url!);
    res.writeHead(200, {
      'Access-Control-Allow-Origin': '*',
      'Content-Type': 'text/html',
      'Cache-Control': 'no-store',
    });
    res.end('<title>Reached server</title>');
  });
  await new Promise<void>((done) => server.listen(0, '127.0.0.1', done));
  const port = (server.address() as { port: number }).port;
  const f = await fixture();
  try {
    const state = hydrateState(structuredClone(defaultState));
    state.sites = [
      {
        id: 'planned',
        name: 'Planned',
        domain: 'planned.test',
        categoryId: 'social',
        enabled: false,
      },
      {
        id: 'available',
        name: 'Available',
        domain: 'available.test',
        categoryId: 'social',
        enabled: false,
      },
      {
        id: 'other',
        name: 'Other',
        domain: 'other.test',
        categoryId: 'social',
        enabled: false,
      },
    ];
    const date = new Date();
    const tomorrow = (date.getDay() + 1) % 7,
      startsAt = Date.now() + 6000,
      endsAt = startsAt + 7000;
    state.sites.push(
      {
        id: 'all-day',
        name: 'All day',
        domain: 'allday.test',
        categoryId: 'entertainment',
        enabled: true,
      },
      {
        id: 'inactive',
        name: 'Inactive',
        domain: 'inactive.test',
        categoryId: 'entertainment',
        enabled: true,
        categoryDisabled: true,
      },
    );
    state.schedules = [
      {
        id: 'all-day',
        name: 'All day',
        mode: 'block',
        categoryIds: ['entertainment'],
        allDay: true,
        start: '00:00',
        end: '00:00',
        days: [0, 1, 2, 3, 4, 5, 6],
        activeUntil: endsAt,
        enabled: true,
      },
      {
        id: 'once',
        name: 'Once',
        mode: 'once',
        categoryIds: [],
        siteIds: ['planned'],
        days: [],
        start: '',
        end: '',
        startsAt,
        endsAt,
        enabled: true,
      },
      {
        id: 'allow',
        name: 'Available',
        mode: 'allow',
        categoryIds: [],
        siteIds: ['available'],
        days: [tomorrow],
        start: '09:00',
        end: '12:00',
        enabled: true,
      },
    ];
    await f.worker.evaluate(async (s) => {
      await (globalThis as any).__testSnapshot(s);
    }, state);
    const page = await f.context.newPage();
    await page.goto(`http://other.test:${port}/home`);
    const request = (host: string, path: string) =>
      page.evaluate(
        async ({ url }) => {
          try {
            return (await fetch(url, { cache: 'no-store' })).ok;
          } catch {
            return false;
          }
        },
        { url: `http://${host}:${port}/${path}` },
      );
    expect(await request('planned.test', 'before')).toBe(true);
    expect(await request('available.test', 'outside-window')).toBe(false);
    expect(await request('allday.test', 'all-day-blocked')).toBe(false);
    expect(await request('inactive.test', 'inactive-member')).toBe(true);
    await expect
      .poll(
        () =>
          f.worker.evaluate(async () =>
            (
              (
                await (globalThis as any).chrome.storage.local.get(
                  'blockedDomains',
                )
              ).blockedDomains || []
            ).includes('planned.test'),
          ),
        { timeout: 10000 },
      )
      .toBe(true);
    expect(await request('planned.test', 'during')).toBe(false);
    expect(hits).not.toContain('/during');
    expect(await request('other.test', 'unselected')).toBe(true);
    await expect
      .poll(() => request('planned.test', 'after'), { timeout: 12000 })
      .toBe(true);
    expect(Date.now()).toBeGreaterThanOrEqual(endsAt);
    await expect
      .poll(() => request('allday.test', 'expired-all-day'), { timeout: 5000 })
      .toBe(true);
    expect(await request('available.test', 'still-blocked')).toBe(false);
  } finally {
    await f.close();
    await new Promise<void>((done) => server.close(() => done()));
  }
});

test('popup shows category membership, prevents duplicates, and links to shortcut editing', async () => {
  const f = await fixture(true);
  try {
    const state = hydrateState(structuredClone(defaultState));
    state.sites = [
      {
        id: 'member',
        name: 'Member',
        domain: 'member.test',
        categoryId: 'social',
        enabled: true,
      },
    ];
    await f.worker.evaluate(async (snapshot) => {
      await (globalThis as any).chrome.storage.local.set({
        snapshot,
        connected: true,
        lastSync: Date.now(),
      });
    }, state);
    const page = await f.context.newPage();
    await page.goto(
      `chrome-extension://${new URL(f.worker.url()).host}/popup.html`,
    );
    await expect(page.locator('#quick-membership')).toHaveText(
      'Already in Social media',
    );
    await expect(
      page.getByRole('button', { name: 'Social media · Already added' }),
    ).toBeDisabled();
    await expect(
      page.getByRole('button', { name: 'Entertainment', exact: true }),
    ).toBeEnabled();
    await expect(page.locator('#shortcut-value')).toHaveText('Ctrl+Shift+Y');
    await page.getByRole('button', { name: /Edit shortcut/ }).click();
    expect(await page.evaluate(() => (globalThis as any).__opened)).toBe(
      'chrome://extensions/shortcuts',
    );
    // A desktop edit is reflected live while the popup stays open.
    state.sites.push({
      ...state.sites[0],
      id: 'second',
      categoryId: 'entertainment',
    });
    await f.worker.evaluate(async (snapshot) => {
      await (globalThis as any).chrome.storage.local.set({ snapshot });
    }, state);
    await expect(page.locator('#quick-membership')).toHaveText(
      'Already in Social media, Entertainment',
    );
    await expect(
      page.getByRole('button', { name: 'Entertainment · Already added' }),
    ).toBeDisabled();
    await page.evaluate(async () => {
      (globalThis as any).chrome.commands.getAll = async () => [
        { name: '_execute_action', shortcut: '' },
      ];
      window.dispatchEvent(new Event('focus'));
    });
    await expect(page.locator('#shortcut-value')).toHaveText('Not assigned');
  } finally {
    await f.close();
  }
});
