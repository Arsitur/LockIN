import { test, expect, chromium } from '@playwright/test';
import { mkdtemp, cp, readFile, writeFile, rm } from 'node:fs/promises';
import { resolve, join, relative } from 'node:path';
import { tmpdir } from 'node:os';
import { createServer } from 'node:http';
import { defaultState } from '../src/lib/model';

test('URL keywords preserve site assets and signed thumbnails while blocking matching pages and frames', async () => {
  const root = await mkdtemp(join(tmpdir(), 'lockin-keyword-assets-'));
  const ext = join(root, 'extension');
  const hits: string[] = [];
  const font = await readFile(resolve('public/fonts/dm-sans.woff2'));
  const server = createServer((req, res) => {
    const path = req.url!;
    hits.push(path);
    if (path.endsWith('.css')) {
      res.writeHead(200, { 'Content-Type': 'text/css' });
      res.end(
        '@font-face{font-family:Fixture;src:url(/assets/sexual.woff2)}body{font-family:Fixture}.layout{display:grid;grid-template-columns:160px 1fr}',
      );
    } else if (path.endsWith('.js')) {
      res.writeHead(200, { 'Content-Type': 'text/javascript' });
      res.end(
        `fetch('/api/translation?include=consumption').then(r=>r.json()).then(data=>{document.querySelector('#status').textContent=data.status;});document.querySelector('button').onclick=()=>document.querySelector('#count').textContent='1';`,
      );
    } else if (path.endsWith('.woff2')) {
      res.writeHead(200, { 'Content-Type': 'font/woff2' });
      res.end(font);
    } else if (path.startsWith('/api/')) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end('{"status":"Working"}');
    } else if (
      /\.(svg|jpg)$/.test(new URL(path, 'http://fixture.test').pathname)
    ) {
      res.writeHead(200, { 'Content-Type': 'image/svg+xml' });
      res.end(
        '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><rect width="32" height="32" fill="blue"/></svg>',
      );
    } else {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(
        '<link rel="stylesheet" href="/assets/transition.css"><div class="layout"><button>Increment</button><span id="count">0</span><span id="status">Loading</span></div><script src="/assets/accumulation.js"></script>',
      );
    }
  });
  await new Promise<void>((done) => server.listen(0, '127.0.0.1', done));
  let context;
  try {
    await cp(resolve('extension'), ext, { recursive: true });
    const state = structuredClone(defaultState);
    state.sessions = [
      {
        id: 'keywords',
        siteIds: [],
        domains: [],
        categoryIds: ['social'],
        blockedKeywords: ['trans', 'cum', 'sex', 'porn'],
        label: 'Keywords',
        startedAt: Date.now(),
        endsAt: Date.now() + 120000,
        testMode: true,
        protection: state.settings.protection,
      },
    ];
    const file = join(ext, 'chrome-background.js');
    await writeFile(
      file,
      (await readFile(file, 'utf8'))
        .replace('function connect() {', 'function connect() { return;')
        .replace(
          'async function restoreConnection() {',
          `async function restoreConnection() { globalThis.applyTestSnapshot = state => enqueue(state, false); await chrome.storage.local.set({snapshot:${JSON.stringify(state)}});`,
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
      .toBe(4);
    const page = await context.newPage();
    const base = `http://127.0.0.1:${(server.address() as { port: number }).port}`;
    await page.goto(base + '/view');
    await expect(page.locator('.layout')).toHaveCSS('display', 'grid');
    await expect(page.locator('#status')).toHaveText('Working');
    await page.getByRole('button', { name: 'Increment', exact: true }).click();
    await expect(page.locator('#count')).toHaveText('1');
    await page.evaluate(() => document.fonts.load('16px Fixture'));
    expect(hits).toEqual(
      expect.arrayContaining([
        '/assets/transition.css',
        '/assets/accumulation.js',
        '/assets/sexual.woff2',
        '/api/translation?include=consumption',
      ]),
    );
    // A real public YouTube thumbnail signature incidentally contains "sEX".
    // Its opaque token says nothing about the image's contents.
    const thumbnail =
      '/vi/9OQ5vaYbGV0/hqdefault_188200.jpg?sqp=-oaymwEjCNACELwBSFryq4qpAxUIARUAAAAAGAElAADIQj0AgKJDeAE=&rs=AOn4CLCKQOOju7cyimf8Owakew-hsEXwmw';
    const thumbnailLoaded = await page.evaluate(
      (url) =>
        new Promise<boolean>((resolve) => {
          const image = new Image();
          image.onload = () => resolve(true);
          image.onerror = () => resolve(false);
          image.src = url;
        }),
      base + thumbnail,
    );
    expect(
      thumbnailLoaded,
      'A keyword inside a thumbnail signature must not block the image',
    ).toBe(true);
    expect(hits).toContain(thumbnail);
    const loaded = await page.evaluate(
      (url) =>
        new Promise<boolean>((resolve) => {
          const image = new Image();
          image.onload = () => resolve(true);
          image.onerror = () => resolve(false);
          image.src = url;
        }),
      base + '/photos/porn.svg',
    );
    expect(loaded).toBe(true);
    expect(hits).toContain('/photos/porn.svg');
    await page.evaluate((url) => {
      const frame = document.createElement('iframe');
      frame.id = 'keyword-frame';
      frame.src = url;
      document.body.append(frame);
    }, base + '/embedded/porn');
    // Chrome's blocked frame has an opaque error document rather than a
    // same-origin document. The server must never receive its navigation.
    await expect
      .poll(() =>
        page
          .locator('#keyword-frame')
          .evaluate(
            (frame) =>
              (frame as HTMLIFrameElement).contentDocument?.URL || null,
          ),
      )
      .toBeNull();
    expect(hits).not.toContain('/embedded/porn');
    const denied = await context.newPage();
    await denied.goto(base + '/posts/sex').catch(() => {});
    await expect.poll(() => denied.url()).toContain('blocked.html');
    expect(hits).not.toContain('/posts/sex');
    await denied.goto(base + '/photos/porn.svg').catch(() => {});
    await expect.poll(() => denied.url()).toContain('blocked.html');
    expect(hits.filter((path) => path === '/photos/porn.svg')).toHaveLength(1);
    // Explicit site locks must still deny images, even when no keyword matches.
    const lockedBase = base.replace('127.0.0.1', 'localhost');
    const controlImage = await page.evaluate(
      (url) =>
        new Promise<boolean>((resolve) => {
          const image = new Image();
          image.onload = () => resolve(true);
          image.onerror = () => resolve(false);
          image.src = url;
        }),
      lockedBase + '/photos/control.svg',
    );
    expect(controlImage).toBe(true);
    state.sessions[0].domains = [new URL(lockedBase).host];
    await worker.evaluate(
      async (state) => (globalThis as any).applyTestSnapshot(state),
      state,
    );
    const lockedImage = await page.evaluate(
      (url) =>
        new Promise<boolean>((resolve) => {
          const image = new Image();
          image.onload = () => resolve(true);
          image.onerror = () => resolve(false);
          image.src = url;
        }),
      lockedBase + '/photos/ordinary.svg',
    );
    expect(lockedImage).toBe(false);
    expect(hits).not.toContain('/photos/ordinary.svg');
  } finally {
    await context?.close();
    await new Promise<void>((done) => server.close(() => done()));
    const inside = relative(resolve(tmpdir()), resolve(root));
    if (!inside.startsWith('..') && inside.startsWith('lockin-keyword-assets-'))
      await rm(root, {
        recursive: true,
        force: true,
        maxRetries: 8,
        retryDelay: 300,
      });
  }
});
