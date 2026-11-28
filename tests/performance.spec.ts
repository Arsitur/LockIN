import { test, expect, chromium } from '@playwright/test';
import { mkdtemp, cp, readFile, writeFile, rm } from 'node:fs/promises';
import { resolve, join, relative } from 'node:path';
import { tmpdir } from 'node:os';
import { createServer } from 'node:http';
import { defaultState, hydrateState } from '../src/lib/model';
import { defaultBinding, defaultPluginOptions } from '../src/lib/plugins';

const triggers = `porn
sex
hentai
fuck
hypno
step-sister
questionable
questionable_stuff
appropriate_trade_99
bbc
queen of spades
ntr
bnwo
18+
dick
cock
pussy
blowjob
anal
xxx
lewd
degrees%20of%20lewdity
naked
nude
breasts
cunt
tongue
goth
nsfw
freeuse
traps
femboy
femboys
sissy
sissyrewired
train
barbie
cum
fleshlight
boob
boobs
trans
lesbian
gay
milf
tits
incest
uncensored
breeding
gooning
goon
worship
bleached`.split('\n');

test('full-page censoring bounds work on a changing feed and reuses unchanged keyword rules', async () => {
  test.setTimeout(90000);
  const root = await mkdtemp(join(tmpdir(), 'lockin-performance-'));
  const ext = join(root, 'extension');
  const rows = Array.from(
    { length: 1500 },
    (_, i) =>
      `<div class="row" style="height:36px"><span class="cell">Item ${i}</span><span class="cell">Details</span><span class="cell">Status</span>${i % 3 === 0 ? '<img width="40" height="32" src="/tile.svg">' : ''}</div>`,
  ).join('');
  const server = createServer((req, res) => {
    if (req.url === '/tile.svg') {
      res.writeHead(200, { 'Content-Type': 'image/svg+xml' });
      res.end(
        '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="32"><rect width="40" height="32" fill="blue"/></svg>',
      );
    } else {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(
        `<style>.cell{display:inline-block;width:100px}.hot{color:blue}</style>${rows}`,
      );
    }
  });
  await new Promise<void>((done) => server.listen(0, '127.0.0.1', done));
  let context;
  try {
    await cp(resolve('extension'), ext, { recursive: true });
    if (process.env.LOCKIN_PERF_BASELINE) {
      for (const file of ['content.js', 'chrome-background.js'])
        await cp(join(process.env.LOCKIN_PERF_BASELINE, file), join(ext, file));
    }
    const workerPath = join(ext, 'chrome-background.js');
    const workerSource = await readFile(workerPath, 'utf8');
    await writeFile(
      workerPath,
      `globalThis.__regexChecks=0;const perfCheck=globalThis.chrome.declarativeNetRequest.isRegexSupported.bind(globalThis.chrome.declarativeNetRequest);globalThis.chrome.declarativeNetRequest.isRegexSupported=options=>{globalThis.__regexChecks++;return perfCheck(options);};\n` +
        workerSource
          .replace('function connect() {', 'function connect() { return;')
          .replace(
            '\nvoid initialize();',
            '\nvoid initialize().then(()=>globalThis.__perfReady=true);',
          ) +
        '\nglobalThis.__applyPerf=s=>enqueue(s,false);',
    );
    const contentPath = join(ext, 'content.js');
    await writeFile(
      contentPath,
      `(()=>{const stats=globalThis.__lockinPerf={bounds:0,styles:0};const rect=Element.prototype.getBoundingClientRect;Element.prototype.getBoundingClientRect=function(...args){stats.bounds++;return rect.apply(this,args);};const style=globalThis.getComputedStyle;globalThis.getComputedStyle=function(...args){stats.styles++;return style.apply(this,args);};})();\n` +
        (await readFile(contentPath, 'utf8')),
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
      .poll(() => worker.evaluate(() => (globalThis as any).__perfReady))
      .toBe(true);
    const state = hydrateState(structuredClone(defaultState));
    state.sites = [];
    state.apps = [];
    state.settings.testMode = true;
    state.categories[0].plugins = [defaultBinding('nsfw-guard')];
    state.settings.pluginSettings['nsfw-guard'] = {
      ...defaultPluginOptions(),
      scanScope: 'page',
      pendingBehavior: 'blur',
      failureBehavior: 'blur',
      retryLimit: 0,
      scanDelayMs: 0,
      hoverReveal: true,
    };
    state.sessions = [
      {
        id: 'feed',
        siteIds: [],
        domains: [],
        categoryIds: ['social'],
        blockedKeywords: triggers,
        label: 'Feed',
        startedAt: Date.now(),
        endsAt: Date.now() + 300000,
        testMode: true,
        protection: state.settings.protection,
      },
    ];
    await worker.evaluate((s) => (globalThis as any).__applyPerf(s), state);
    const initialChecks = await worker.evaluate(
      () => (globalThis as any).__regexChecks,
    );
    for (let i = 0; i < 5; i++)
      await worker.evaluate((s) => (globalThis as any).__applyPerf(s), state);
    const repeatedChecks =
      (await worker.evaluate(() => (globalThis as any).__regexChecks)) -
      initialChecks;
    const page = await context.newPage();
    await page.goto(
      `http://127.0.0.1:${(server.address() as { port: number }).port}/feed`,
    );
    await expect(page.locator('img[data-lockin-image]')).toHaveCount(500);
    await expect
      .poll(
        () =>
          worker.evaluate(async () => {
            const reports =
              (
                await (globalThis as any).chrome.storage.local.get(
                  'pluginReports',
                )
              ).pluginReports || [];
            return reports.some((report: any) => report.unreadable === 500);
          }),
        { timeout: 30000 },
      )
      .toBe(true);
    const metrics = () =>
      worker.evaluate(async () => {
        const api = (globalThis as any).chrome;
        const tabs = await api.tabs.query({ url: 'http://127.0.0.1/*' });
        return (
          await api.scripting.executeScript({
            target: { tabId: tabs[0].id },
            func: () => ({ ...(globalThis as any).__lockinPerf }),
          })
        )[0].result;
      });
    const initial = await metrics();
    const profile = await context.newCDPSession(page);
    await profile.send('Performance.enable');
    const taskTime = async () =>
      (await profile.send('Performance.getMetrics')).metrics.find(
        (metric) => metric.name === 'TaskDuration',
      )!.value;
    const beforeCpu = await taskTime();
    await page.evaluate(async () => {
      for (let i = 0; i < 8; i++) {
        document
          .querySelectorAll('.cell')
          .forEach((node) => node.classList.toggle('hot'));
        await new Promise<void>((done) => requestAnimationFrame(() => done()));
      }
    });
    const changed = await metrics();
    const changedCpu = await taskTime();
    for (let i = 0; i < 12; i++) await page.mouse.move(1100, 100 + i * 5);
    const hovered = await metrics();
    const result = {
      initialChecks,
      repeatedChecks,
      initialBounds: initial.bounds,
      mutationBounds: changed.bounds - initial.bounds,
      hoverBounds: hovered.bounds - changed.bounds,
      mutationStyles: changed.styles - initial.styles,
      mutationTaskMs: Math.round((changedCpu - beforeCpu) * 1000),
    };
    console.log('FILTER PERFORMANCE', JSON.stringify(result));
    if (!process.env.LOCKIN_PERF_BASELINE) {
      expect(repeatedChecks).toBe(0);
      expect(result.initialBounds).toBeLessThan(2000);
      expect(result.mutationBounds).toBeLessThan(1000);
      expect(result.hoverBounds).toBeLessThan(1000);
      const image = page.locator('img').first();
      await image.evaluate((node) => {
        node.style.transition = 'transform 100ms';
        node.style.transform = 'translateX(80px)';
      });
      await page.waitForTimeout(300);
      await image.hover();
      await expect(image).toHaveAttribute('data-lockin-image', 'revealed');
      await page.mouse.move(1100, 100);
      await expect(image).toHaveAttribute('data-lockin-image', 'pending');
    }
    // The complete filter list is still installed, including long-keyword fallbacks.
    const report = await worker.evaluate(
      async () =>
        (await (globalThis as any).chrome.storage.local.get('ruleReport'))
          .ruleReport,
    );
    expect(report.keywordRules).toBe(triggers.length);
  } finally {
    await context?.close();
    await new Promise<void>((done) => server.close(() => done()));
    const inside = relative(resolve(tmpdir()), resolve(root));
    if (!inside.startsWith('..') && inside.startsWith('lockin-performance-'))
      await rm(root, {
        recursive: true,
        force: true,
        maxRetries: 8,
        retryDelay: 300,
      });
  }
});
