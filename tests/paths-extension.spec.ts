import { test, expect, chromium } from '@playwright/test';
import { mkdtemp, cp, readFile, writeFile, rm } from 'node:fs/promises';
import { resolve, join, relative } from 'node:path';
import { tmpdir } from 'node:os';
import { createServer } from 'node:http';
import { defaultState } from '../src/lib/model';

test('Chrome enforces path exceptions, overlapping locks, and keyword priority on real requests', async () => {
  const hits: string[] = [];
  const server = createServer((req, res) => {
    hits.push(req.url!);
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('<title>Allowed page</title>');
  });
  await new Promise<void>((done) => server.listen(0, '127.0.0.1', done));
  const port = (server.address() as { port: number }).port;
  const root = await mkdtemp(join(tmpdir(), 'lockin-path-test-')),
    ext = join(root, 'extension');
  let context;
  try {
    await cp(resolve('extension'), ext, { recursive: true });
    const state = structuredClone(defaultState);
    state.sessions = [
      {
        id: 'path',
        siteIds: [],
        domains: ['paths.test'],
        startedAt: Date.now(),
        endsAt: Date.now() + 120000,
        testMode: true,
        protection: state.settings.protection,
        siteRules: [{ domain: 'paths.test', paths: [], exceptions: ['/work'] }],
        keywordPolicies: [
          { words: ['casino'], keywordMatch: 'word', keywordScope: 'url' },
        ],
      },
      {
        id: 'overlap',
        siteIds: [],
        domains: ['paths.test'],
        startedAt: Date.now(),
        endsAt: Date.now() + 120000,
        testMode: true,
        protection: state.settings.protection,
        siteRules: [
          { domain: 'paths.test', paths: ['/work/feed'], exceptions: [] },
        ],
      },
    ];
    const file = join(ext, 'chrome-background.js');
    await writeFile(
      file,
      (await readFile(file, 'utf8')).replace(
        'async function restoreConnection() {',
        `async function restoreConnection() { await chrome.storage.local.set({snapshot:${JSON.stringify(state)}});`,
      ),
    );
    context = await chromium.launchPersistentContext(join(root, 'profile'), {
      channel: 'chromium',
      headless: true,
      ignoreDefaultArgs: ['--disable-extensions'],
      args: [
        `--disable-extensions-except=${ext}`,
        `--load-extension=${ext}`,
        '--no-proxy-server',
        '--host-resolver-rules=MAP paths.test 127.0.0.1',
      ],
    });
    const worker =
      context.serviceWorkers()[0] ||
      (await context.waitForEvent('serviceworker'));
    await expect
      .poll(() =>
        worker.evaluate(
          async () =>
            (
              await (
                globalThis as any
              ).chrome.declarativeNetRequest.getDynamicRules()
            ).length,
        ),
      )
      .toBeGreaterThan(2);
    for (const path of ['/work', '/work/project', '/work/casinos']) {
      const page = await context.newPage();
      await page.goto(`http://paths.test:${port}${path}`);
      await expect(page).toHaveTitle('Allowed page');
      await page.close();
    }
    const requester = await context.newPage();
    await requester.goto(`http://paths.test:${port}/work`);
    for (const path of [
      '/feed',
      '/WORK',
      '/work/feed',
      '/work/feed/post',
      '/work/%63asino',
    ]) {
      if (path.includes('asino')) {
        const blocked = await context.newPage();
        await blocked.goto(`http://paths.test:${port}${path}`).catch(() => {});
        await expect.poll(() => blocked.url()).toContain('blocked.html');
        expect(hits).not.toContain(path);
        await blocked.close();
        continue;
      }
      const reached = await requester.evaluate(async (path) => {
        try {
          await fetch(path);
          return true;
        } catch {
          return false;
        }
      }, path);
      expect(reached, `Unexpected network access to ${path}`).toBe(false);
      expect(hits).not.toContain(path);
    }
  } finally {
    await context?.close();
    await new Promise<void>((done, reject) =>
      server.close((e) => (e ? reject(e) : done())),
    );
    const inside = relative(resolve(tmpdir()), resolve(root));
    if (!inside.startsWith('..') && inside.startsWith('lockin-path-test-'))
      await rm(root, {
        recursive: true,
        force: true,
        maxRetries: 8,
        retryDelay: 300,
      });
  }
});
