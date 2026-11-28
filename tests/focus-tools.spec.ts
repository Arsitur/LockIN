import { test, expect, chromium } from '@playwright/test';
import { cp, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, relative, resolve } from 'node:path';
import { focusOptions } from '../extension/focus-options.js';
import { trackDomain } from '../extension/focus-tracker.js';

test('domain time follows the foreground tab and resets after the lock ends', () => {
  const t = 500000;
  const end = t + 60000;
  let time = trackDomain(null, 1, true, t, end);
  time = trackDomain(time, 1, false, t + 1000, end);
  time = trackDomain(time, 2, false, t + 9000, end);
  expect(time.total).toBe(1000);
  time = trackDomain(time, 2, true, t + 10000, end);
  time = trackDomain(time, 2, true, t + 11000, end);
  expect(time.total).toBe(2000);
  expect(trackDomain(time, 2, true, end + 1000, end + 60000).total).toBe(0);
});

test('feed boundaries hide unrecognized content, and YouTube navigation, fade and timer stay in sync', async () => {
  test.setTimeout(90000);
  const folder = await mkdtemp(join(tmpdir(), 'lockin-focus-regression-'));
  const extension = join(folder, 'extension');
  let browser;
  try {
    await cp(resolve('extension'), extension, { recursive: true });
    const captured = [
      [
        'infinite-scroll-killer',
        ['reddit.com', 'x.com', 'youtube.com'],
        { batch: 3 },
      ],
      ['rabbit-hole-breaker', ['youtube.com'], { pages: 4 }],
      ['attention-fade', ['fade.test'], { minutes: 0.23, strength: 100 }],
      ['time-reality-check', ['fade.test'], {}],
    ] as const;
    const snapshot = {
      version: 1,
      settings: {
        theme: 'light',
        accent: '#be2765',
        pluginSettings: Object.fromEntries(
          captured.map(([id, hosts, fields]) => [
            id,
            { focus: focusOptions(id, { hosts, ...fields }) },
          ]),
        ),
      },
      categories: [
        {
          id: 'tools',
          name: 'Focus tools',
          plugins: captured.map(([pluginId]) => ({
            pluginId,
            runtime: 'focus-tools-v1',
            enabled: true,
          })),
        },
      ],
      pluginPackages: captured.map(([id]) => ({
        id,
        runtime: 'focus-tools-v1',
      })),
      sites: [],
      schedules: [],
      sessions: [
        { categoryIds: ['tools'], domains: [], endsAt: Date.now() + 300000 },
      ],
    };
    const bg = join(extension, 'chrome-background.js');
    const source = await readFile(bg, 'utf8');
    await writeFile(
      bg,
      source
        .replace(
          'async function restoreConnection() {',
          'async function restoreConnection() {\n' +
            'await chrome.storage.local.set({snapshot:' +
            JSON.stringify(snapshot) +
            '});',
        )
        .replace(
          '"com.lockin.bridge"',
          "'com.lockin.verification.focus_regression'",
        ),
    );
    // Expose the shadow tree to Playwright in this isolated test copy only.
    const script = join(extension, 'focus-content.js');
    const bundle = await readFile(script, 'utf8');
    expect(bundle).toContain('mode:"closed"');
    await writeFile(script, bundle.replace('mode:"closed"', 'mode:"open"'));
    browser = await chromium.launchPersistentContext(join(folder, 'profile'), {
      channel: 'chromium',
      headless: true,
      ignoreDefaultArgs: ['--disable-extensions'],
      args: [
        '--disable-extensions-except=' + extension,
        '--load-extension=' + extension,
      ],
    });
    const page = await browser.newPage();
    await page.route('**/*', (route) => {
      const url = new URL(route.request().url());
      const item = (i: number) => {
        if (url.hostname.endsWith('reddit.com'))
          return (
            '<shreddit-post post-id="t3_' +
            i +
            '">Post ' +
            i +
            '</shreddit-post>'
          );
        if (url.hostname === 'x.com')
          return (
            '<div data-testid="cellInnerDiv"><article data-testid="tweet"><a href="/user/status/' +
            i +
            '">Post ' +
            i +
            '</a></article></div>'
          );
        return (
          '<ytd-rich-item-renderer><a href="/watch?v=video' +
          i +
          '">Video ' +
          i +
          '</a></ytd-rich-item-renderer>'
        );
      };
      const root = url.hostname.endsWith('reddit.com')
        ? 'shreddit-feed'
        : url.hostname === 'x.com'
          ? 'main'
          : url.pathname === '/watch'
            ? 'div id="related"'
            : 'ytd-browse';
      const wrap = Array.from({ length: 5 }, (_, i) => item(i)).join('');
      return route.fulfill({
        contentType: 'text/html',
        body:
          '<!doctype html><style>section,shreddit-post,ytd-rich-item-renderer{display:block;padding:8px}</style><main><' +
          root +
          '><section>' +
          wrap +
          '</section><section id="extra"><p>Unknown ad or shelf</p>' +
          item(6) +
          '<div id="continuation">Loading</div></section></' +
          root.split(' ')[0] +
          '></main>',
      });
    });

    for (const domain of ['www.reddit.com', 'x.com', 'www.youtube.com']) {
      await page.goto('https://' + domain + '/');
      const more = page.getByRole('button', { name: 'Load more' });
      await expect(more).toBeVisible();
      await expect(more).toHaveCSS('background-color', 'rgb(190, 39, 101)');
      await expect(page.locator('#extra')).toBeHidden();
      await page
        .locator('#extra')
        .evaluate((node) =>
          node.append('Dynamically appended below the button'),
        );
      await expect(page.locator('#extra')).toBeHidden();
      await more.click();
      await expect(page.locator('#extra')).toBeVisible();
      await expect(page.locator('#continuation')).toBeHidden();
    }

    await page.goto('https://www.youtube.com/watch?v=alpha');
    await expect(page.getByRole('button', { name: 'Load more' })).toBeVisible();
    await page.evaluate(() => history.pushState({}, '', '/watch?v=beta'));
    await page.waitForTimeout(2700);
    await page.evaluate(() =>
      history.replaceState({}, '', '/watch?v=beta&t=21'),
    );
    await expect(
      page.locator('[data-lockin-theme] [role="dialog"]'),
    ).toHaveCount(0);
    await page.evaluate(() => history.pushState({}, '', '/watch?v=gamma'));
    await expect(
      page.getByText('Still looking for the same thing?'),
    ).toBeVisible();
    await expect(page.locator('[data-lockin-theme="light"]')).toBeAttached();
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(
      page.getByText('Still looking for the same thing?'),
    ).toBeHidden();

    await page.goto('http://fade.test/');
    const timer = page.getByRole('timer');
    await expect(timer).toBeVisible();
    await expect(timer).not.toHaveText('0:00');
    const colorLoss = () =>
      page.evaluate(() =>
        Number(
          document.documentElement.style.getPropertyValue('--lockin-fade'),
        ),
      );
    await expect.poll(colorLoss).toBeGreaterThan(0);
    expect(await colorLoss()).toBeLessThan(1);
    await expect.poll(colorLoss, { timeout: 20000 }).toBe(1);
    await page.getByRole('button', { name: 'Restore color' }).click();
    await expect.poll(colorLoss).toBe(0);
    const another = await browser.newPage();
    await another.route('**/*', (route) =>
      route.fulfill({ contentType: 'text/html', body: '<main>New tab</main>' }),
    );
    await another.goto('http://fade.test/new-tab');
    await expect(another.getByRole('timer')).toBeVisible();
    await expect(another.getByRole('timer')).not.toHaveText('0:00');
  } finally {
    await browser?.close();
    if (relative(tmpdir(), folder).startsWith('lockin-focus-regression-'))
      await rm(folder, {
        recursive: true,
        force: true,
        maxRetries: 8,
        retryDelay: 200,
      });
  }
});
