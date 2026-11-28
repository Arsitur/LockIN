import { ensurePluginModel } from '../scripts/plugin-fixtures.mjs';
import { test, expect, chromium } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import {
  mkdtemp,
  mkdir,
  cp,
  copyFile,
  readFile,
  writeFile,
  rm,
} from 'node:fs/promises';
import { join, resolve, relative } from 'node:path';
import { tmpdir } from 'node:os';
import { randomUUID, createHash } from 'node:crypto';
import { createServer } from 'node:http';
import * as tf from '@tensorflow/tfjs';
import { defaultState, hydrateState } from '../src/lib/model';
import { defaultBinding, defaultPluginOptions } from '../src/lib/plugins';

const registry = String.raw`import winreg,sys
name=sys.argv[1]
assert name.startswith('com.lockin.verification.') and name.replace('.','').isalnum()
for parts in [['Software','Google','Chrome','NativeMessagingHosts',name],['Software','Chromium','NativeMessagingHosts',name]]:
 path=chr(92).join(parts)
 if len(sys.argv)>2:
  with winreg.CreateKey(winreg.HKEY_CURRENT_USER,path) as key:winreg.SetValueEx(key,'',0,winreg.REG_SZ,sys.argv[2])
 else:
  try:winreg.DeleteKey(winreg.HKEY_CURRENT_USER,path)
  except FileNotFoundError:pass
`;
async function constantModel() {
  await tf.setBackend('cpu');
  const m = tf.sequential();
  m.add(tf.layers.globalAveragePooling2d({ inputShape: [224, 224, 3] }));
  const dense = tf.layers.dense({ units: 5, activation: 'softmax' });
  m.add(dense);
  const kernel = tf.zeros([3, 5]),
    bias = tf.tensor1d([0, 0, 0, Math.log(16), 0]);
  dense.setWeights([kernel, bias]);
  kernel.dispose();
  bias.dispose();
  let files: Record<string, Buffer> = {};
  await m.save(
    tf.io.withSaveHandler(async (a) => {
      files['model.json'] = Buffer.from(
        JSON.stringify({
          modelTopology: a.modelTopology,
          weightsManifest: [{ paths: ['weights.bin'], weights: a.weightSpecs }],
        }),
      );
      files['weights.bin'] = Buffer.from(a.weightData as ArrayBuffer);
      return {
        modelArtifactsInfo: {
          dateSaved: new Date(),
          modelTopologyType: 'JSON',
        },
      };
    }),
  );
  m.dispose();
  return files;
}
async function install(root: string, pkg: any, files: Record<string, Buffer>) {
  const folder = join(root, 'LockIN', 'plugins', pkg.id);
  await mkdir(join(folder, pkg.version), { recursive: true });
  for (const [name, data] of Object.entries(files))
    await writeFile(join(folder, pkg.version, name), data);
  await writeFile(join(folder, 'plugin.json'), JSON.stringify(pkg));
}
test('real native image plugins classify pixels, cover dynamic/cross-origin images, follow styles, and release offline', async () => {
  test.skip(
    process.platform !== 'win32' || !process.env.LOCKIN_TEST_NATIVE_EXE,
    'Build the isolated native verification executable first.',
  );
  test.setTimeout(180000);
  await ensurePluginModel();
  const root = await mkdtemp(join(tmpdir(), 'lockin-images-')),
    ext = join(root, 'extension'),
    host = join(root, 'host.exe'),
    name = `com.lockin.verification.${randomUUID().replaceAll('-', '')}`;
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="64"><rect width="96" height="64" fill="#3d8ac4"/><circle cx="24" cy="32" r="16" fill="#f8d85c"/></svg>';
  const imageServer = createServer((_req, res) => {
    res.writeHead(200, {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'no-store',
    });
    res.end(_req.url === '/bad.svg' ? 'unreadable' : svg);
  });
  await new Promise<void>((done) => imageServer.listen(0, '127.0.0.1', done));
  const imagePort = (imageServer.address() as any).port;
  const server = createServer((_req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(
      `<html><head><title>Image fixture</title></head><body><span id="picture-zone" style="position:relative;display:inline-block;width:96px;height:64px"><img id="picture" width="96" height="64" style="pointer-events:none" src="http://127.0.0.1:${imagePort}/picture.svg"><a id="open-media" href="#opened" aria-label="Open media" style="position:absolute;inset:0"></a></span><div id="backdrop" style="width:96px;height:64px;background-image:url(http://127.0.0.1:${imagePort}/background.svg)"></div><img id="duplicate" width="96" height="64" src="http://127.0.0.1:${imagePort}/picture.svg"><span id="movie-zone" style="position:relative;display:inline-block;width:160px;height:90px"><video id="movie" width="160" height="90" style="pointer-events:none" poster="http://127.0.0.1:${imagePort}/poster.svg"></video><span style="position:absolute;inset:0"></span></span><img id="faraway" style="position:absolute;top:50000px" width="96" height="64" src="http://127.0.0.1:${imagePort}/offscreen.svg"><div id="unreadable" style="width:96px;height:64px;background-image:url(http://127.0.0.1:${imagePort}/bad.svg)"></div><div class="distraction">Page plugin fixture</div></body></html>`,
    );
  });
  await new Promise<void>((done) => server.listen(0, '127.0.0.1', done));
  const port = (server.address() as any).port;
  let context;
  try {
    await cp(resolve('extension'), ext, { recursive: true });
    await copyFile(resolve(process.env.LOCKIN_TEST_NATIVE_EXE!), host);
    const background = join(ext, 'chrome-background.js');
    await writeFile(
      background,
      (await readFile(background, 'utf8'))
        .replaceAll('"com.lockin.bridge"', JSON.stringify(name))
        .replace(
          'function connect() {',
          'function connect() { if(testOffline)return;',
        )
        .replace(
          '  promise.then(',
          '  new Promise(resolve => setTimeout(resolve, 1500)).then(() => promise).then(',
        ) +
        '\nlet testOffline=false;globalThis.__offline=()=>{testOffline=true;port?.disconnect();disconnect();};',
    );
    const files = await constantModel();
    const pkg: any = {
      apiVersion: 1,
      id: 'fixture-image',
      version: '1.0.0',
      name: 'Fixture classifier',
      description:
        'Deterministic test model; all source images are non-sensitive geometric shapes.',
      runtime: 'nsfw-image-v1',
      author: 'Test',
      license: 'MIT',
      selectors: [],
      assets: Object.entries(files).map(([name, data]) => ({
        name,
        url: 'https://fixture.invalid/' + name,
        sha256: createHash('sha256').update(data).digest('hex'),
        bytes: data.length,
      })),
    };
    await install(root, pkg, files);
    const pagePlugin = {
      apiVersion: 1,
      id: 'fixture-page',
      version: '1.0.0',
      name: 'Fixture page rule',
      description: 'Hide a test panel',
      runtime: 'page-rules-v1',
      author: 'Test',
      license: 'MIT',
      selectors: ['.distraction'],
      assets: [],
    };
    await install(root, pagePlugin, {});
    const state = hydrateState(structuredClone(defaultState));
    state.settings.testMode = true;
    state.settings.pluginSettings['fixture-image'] = defaultPluginOptions();
    state.sites = [];
    state.categories[0].plugins = [
      defaultBinding('fixture-image'),
      { ...defaultBinding('fixture-page'), runtime: 'page-rules-v1' },
    ];
    state.sessions = [
      {
        id: 'plugin-only',
        siteIds: [],
        domains: [],
        categoryIds: ['social'],
        policyCategoryId: 'social',
        label: 'Plugin-only fixture',
        startedAt: Date.now(),
        endsAt: Date.now() + 120000,
        testMode: true,
        protection: state.settings.protection,
      },
    ];
    const save = () =>
      writeFile(join(root, 'LockIN', 'state.json'), JSON.stringify(state));
    await save();
    context = await chromium.launchPersistentContext(join(root, 'profile'), {
      channel: 'chromium',
      headless: true,
      env: { ...process.env, LOCALAPPDATA: root },
      ignoreDefaultArgs: ['--disable-extensions'],
      args: [
        `--disable-extensions-except=${ext}`,
        `--load-extension=${ext}`,
        '--no-proxy-server',
        '--enable-unsafe-swiftshader',
      ],
    });
    const worker =
      context.serviceWorkers()[0] ||
      (await context.waitForEvent('serviceworker'));
    const id = new URL(worker.url()).host;
    const manifest = join(root, 'native.json');
    await writeFile(
      manifest,
      JSON.stringify({
        name,
        description: 'Image plugin verification',
        type: 'stdio',
        path: host,
        allowed_origins: [`chrome-extension://${id}/`],
      }),
    );
    execFileSync('python', ['-c', registry, name, manifest], {
      windowsHide: true,
    });
    const status = () =>
      worker.evaluate(async () =>
        (globalThis as any).chrome.storage.local.get([
          'connected',
          'pluginReports',
          'error',
          'snapshot',
        ]),
      );
    await expect
      .poll(async () => (await status()).connected, { timeout: 20000 })
      .toBe(true);
    const page = await context.newPage();
    await page.goto(`http://127.0.0.1:${port}/`);
    await expect(page.locator('#picture')).toHaveCSS('filter', 'none');
    await expect(page.locator('#picture')).toHaveCSS('visibility', 'visible');
    await expect(page.locator('#movie')).toHaveCSS('filter', 'none');
    await expect(page.locator('#picture'))
      .toHaveAttribute('data-lockin-image', 'covered', { timeout: 30000 })
      .catch(async (error) => {
        console.log('PLUGIN DEBUG', JSON.stringify(await status()));
        throw error;
      });
    await expect(page.locator('#picture')).toHaveCSS('filter', 'blur(24px)');
    await expect(page.locator('.distraction')).toHaveCSS('display', 'none');
    await expect
      .poll(
        async () =>
          ((await status()).pluginReports || []).reduce(
            (a: any, r: any) => a + (r.scanned || 0),
            0,
          ),
        { timeout: 30000 },
      )
      .toBeGreaterThanOrEqual(2);
    await page.evaluate((url) => {
      const image = document.createElement('img');
      image.id = 'dynamic';
      image.src = url;
      document.body.append(image);
    }, `http://127.0.0.1:${imagePort}/dynamic.svg`);
    await expect(page.locator('#dynamic')).toHaveAttribute(
      'data-lockin-image',
      'covered',
    );
    await expect(page.locator('#duplicate')).toHaveAttribute(
      'data-lockin-image',
      'covered',
    );
    await expect(page.locator('#movie')).not.toHaveAttribute(
      'data-lockin-image',
      /.+/,
    );
    await expect(page.locator('#movie')).toHaveCSS('filter', 'none');
    await expect(page.locator('#faraway')).not.toHaveAttribute(
      'data-lockin-image',
      /.+/,
    );
    await expect(page.locator('#unreadable')).toHaveAttribute(
      'data-lockin-image',
      'unreadable',
    );
    await expect(page.locator('#unreadable')).toHaveCSS(
      'visibility',
      'visible',
    );
    await expect(page.locator('#unreadable')).toHaveCSS(
      'background-image',
      /bad.svg/,
    );
    await expect
      .poll(async () =>
        ((await status()).pluginReports || []).some(
          (r: any) => r.inferences === 3 && r.cacheHits >= 1,
        ),
      )
      .toBe(true);
    await page.evaluate(() => document.querySelector('#unreadable')!.remove());
    state.settings.pluginSettings['fixture-image'].threshold = 0.95;
    state.settings.pluginSettings['fixture-image'].hentaiThreshold = 0.95;
    state.settings.pluginSettings['fixture-image'].scoreMode = 'individual';
    await save();
    await expect(page.locator('#picture')).toHaveAttribute(
      'data-lockin-image',
      'safe',
      { timeout: 15000 },
    );
    await expect(page.locator('#picture')).toHaveCSS('filter', 'none');
    state.settings.pluginSettings['fixture-image'].threshold = 0.6;
    await save();
    await expect(page.locator('#picture')).toHaveAttribute(
      'data-lockin-image',
      'covered',
      { timeout: 15000 },
    );
    state.settings.pluginSettings['fixture-image'].hoverReveal = true;
    state.settings.pluginSettings['fixture-image'].hoverRevealSeconds = 1;
    state.settings.pluginSettings['fixture-image'].scanPosters = true;
    await save();
    await expect(page.locator('#movie')).toHaveAttribute(
      'data-lockin-image',
      'covered',
      { timeout: 15000 },
    );
    const leaveMedia = () => page.mouse.move(500, 400);
    await page.locator('#picture-zone').hover();
    await page.waitForTimeout(350);
    await expect(page.locator('#picture')).toHaveAttribute(
      'data-lockin-image',
      'covered',
    );
    await leaveMedia();
    await page.waitForTimeout(400);
    await page.locator('#picture-zone').hover();
    await page.waitForTimeout(350);
    await expect(page.locator('#picture')).toHaveAttribute(
      'data-lockin-image',
      'covered',
    );
    await expect(page.locator('#picture')).toHaveAttribute(
      'data-lockin-image',
      'revealed',
    );
    await expect(page.locator('#picture')).toHaveCSS('filter', 'none');
    // A separate page overlay must not reveal the media behind it.
    await page.evaluate(() => {
      const overlay = document.createElement('div');
      overlay.id = 'unrelated-overlay';
      overlay.style.cssText =
        'position:fixed;inset:0;z-index:100;background:rgba(0,0,0,.1)';
      document.body.append(overlay);
    });
    await expect(page.locator('#picture')).toHaveAttribute(
      'data-lockin-image',
      'covered',
    );
    await page.waitForTimeout(1200);
    await expect(page.locator('#picture')).toHaveAttribute(
      'data-lockin-image',
      'covered',
    );
    await page.locator('#unrelated-overlay').evaluate((node) => node.remove());
    await expect(page.locator('#picture')).toHaveAttribute(
      'data-lockin-image',
      'revealed',
    );
    // Source changes on a recycled element start a fresh hover delay.
    await page.locator('#picture').evaluate((node: HTMLImageElement) => {
      node.src += '?changed';
    });
    await expect(page.locator('#picture')).toHaveAttribute(
      'data-lockin-image',
      'covered',
    );
    await expect(page.locator('#picture')).toHaveAttribute(
      'data-lockin-image',
      'revealed',
    );
    await page.locator('#open-media').click();
    await expect(page).toHaveURL(/#opened$/);
    await leaveMedia();
    await expect(page.locator('#picture')).toHaveCSS('filter', 'blur(24px)');
    for (const selector of ['#movie', '#backdrop']) {
      await page
        .locator(selector === '#movie' ? '#movie-zone' : selector)
        .hover();
      await expect(page.locator(selector)).toHaveAttribute(
        'data-lockin-image',
        'revealed',
      );
      if (selector === '#movie')
        await expect(page.locator(selector)).toHaveCSS('filter', 'none');
      else
        await expect(page.locator(selector)).toHaveCSS(
          'background-image',
          /background.svg/,
        );
      await leaveMedia();
      await expect(page.locator(selector)).toHaveAttribute(
        'data-lockin-image',
        'covered',
      );
    }
    await page.evaluate((url) => {
      const host = document.createElement('div');
      host.id = 'shadow-media';
      const root = host.attachShadow({ mode: 'open' });
      root.innerHTML = `<div id="shadow-zone" style="position:relative;width:96px;height:64px"><img id="shadow-picture" src="${url}" width="96" height="64" style="pointer-events:none"><span style="position:absolute;inset:0"></span></div>`;
      document.body.prepend(host);
    }, `http://127.0.0.1:${imagePort}/picture.svg`);
    await expect(page.locator('#shadow-picture')).toHaveAttribute(
      'data-lockin-image',
      'covered',
    );
    await page.locator('#shadow-zone').hover();
    await expect(page.locator('#shadow-picture')).toHaveAttribute(
      'data-lockin-image',
      'revealed',
    );
    await leaveMedia();
    await expect(page.locator('#shadow-picture')).toHaveAttribute(
      'data-lockin-image',
      'covered',
    );
    await page.locator('#movie').dispatchEvent('play');
    await expect(page.locator('#movie')).not.toHaveAttribute(
      'data-lockin-image',
      /.+/,
    );
    await expect(page.locator('#movie')).toHaveCSS('filter', 'none');
    await page.locator('#picture').evaluate((node: HTMLImageElement) => {
      node.src = node.src.split('?')[0];
    });
    state.settings.pluginSettings['fixture-image'].style = 'pixelate';
    await save();
    await expect(page.locator('#picture')).toHaveCSS(
      'content',
      /url\("data:image\/png/,
      { timeout: 15000 },
    );
    await expect(page.locator('#picture')).toHaveAttribute(
      'src',
      `http://127.0.0.1:${imagePort}/picture.svg`,
    );
    await expect(page.locator('#picture')).toHaveCSS('filter', 'none');
    await page.locator('#picture-zone').hover();
    await expect(page.locator('#picture')).toHaveAttribute(
      'data-lockin-image',
      'revealed',
    );
    await expect(page.locator('#picture')).toHaveCSS('content', 'normal');
    await leaveMedia();
    await expect(page.locator('#picture')).toHaveCSS(
      'content',
      /url\("data:image\/png/,
    );
    state.settings.pluginSettings['fixture-image'].style = 'cover';
    await save();
    await expect(page.locator('#picture')).toHaveCSS('opacity', '0', {
      timeout: 15000,
    });
    await page.locator('#picture-zone').hover();
    await expect(page.locator('#picture')).toHaveAttribute(
      'data-lockin-image',
      'revealed',
    );
    await expect(page.locator('#picture')).toHaveCSS('opacity', '1');
    await page.evaluate(() => window.scrollTo(0, 50000));
    await expect(page.locator('#faraway')).toHaveAttribute(
      'data-lockin-image',
      'covered',
    );
    await expect(page.locator('#picture')).toHaveAttribute(
      'data-lockin-image',
      'covered',
    );
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(page.locator('#picture')).toHaveAttribute(
      'data-lockin-image',
      'revealed',
    );
    await leaveMedia();
    await expect(page.locator('#picture')).toHaveCSS('opacity', '0');
    state.settings.pluginSettings['fixture-image'].hoverReveal = false;
    await save();
    await expect(page.locator('#picture')).toHaveCSS('visibility', 'hidden', {
      timeout: 15000,
    });
    state.settings.pluginSettings['fixture-image'].scanScope = 'page';
    await save();
    await page.evaluate((url) => {
      const image = document.createElement('img');
      image.id = 'full-page-image';
      image.width = 96;
      image.height = 64;
      image.style.cssText = 'position:absolute;top:60000px';
      image.src = url;
      document.body.append(image);
    }, `http://127.0.0.1:${imagePort}/full-page.svg`);
    await expect(page.locator('#full-page-image')).toHaveAttribute(
      'data-lockin-image',
      'covered',
      { timeout: 15000 },
    );
    state.sessions = [];
    await save();
    await expect(page.locator('#picture')).toHaveCSS('visibility', 'visible', {
      timeout: 15000,
    });
    await expect(page.locator('#picture')).toHaveCSS('filter', 'none');
    await expect(page.locator('.distraction')).toHaveCSS('display', 'block');
    // Now exercise the real independently installed NSFWJS weights, not the deterministic fixture.
    const real = JSON.parse(
      await readFile(resolve('plugins/nsfw-guard.lockin-plugin.json'), 'utf8'),
    );
    const realFiles: Record<string, Buffer> = {};
    for (const asset of real.assets)
      realFiles[asset.name] = await readFile(
        resolve('tests/.cache/nsfw-guard', asset.name),
      );
    await install(root, real, realFiles);
    state.categories[0].plugins = [defaultBinding('nsfw-guard')];
    state.sessions = [
      {
        id: 'real-model',
        siteIds: [],
        domains: [],
        categoryIds: ['social'],
        policyCategoryId: 'social',
        label: 'Real local model',
        startedAt: Date.now(),
        endsAt: Date.now() + 45000,
        testMode: true,
        protection: state.settings.protection,
      },
    ];
    await save();
    await expect
      .poll(
        async () =>
          (await status()).snapshot?.sessions?.some(
            (s: any) => s.id === 'real-model',
          ),
        { timeout: 15000 },
      )
      .toBe(true);
    await expect
      .poll(
        async () =>
          ((await status()).pluginReports || [])
            .filter((r: any) => r.active && r.pluginIds?.includes('nsfw-guard'))
            .some((r: any) => r.scanned >= 2 && r.unreadable === 0),
        { timeout: 35000 },
      )
      .toBe(true);
    await worker.evaluate(() => (globalThis as any).__offline());
    const offline = await context.newPage();
    await offline.goto(`http://127.0.0.1:${port}/offline`);
    await expect
      .poll(
        async () =>
          await offline.locator('#picture').getAttribute('data-lockin-image'),
        { timeout: 20000 },
      )
      .toMatch(/safe|covered/);
    await expect(offline.locator('html')).not.toHaveAttribute(
      'data-lockin-image-active',
      '',
      { timeout: 50000 },
    );
    await expect(offline.locator('#picture')).toHaveCSS('filter', 'none');
  } finally {
    await context?.close();
    execFileSync('python', ['-c', registry, name], { windowsHide: true });
    await new Promise<void>((done) => server.close(() => done()));
    await new Promise<void>((done) => imageServer.close(() => done()));
    const inside = relative(resolve(tmpdir()), resolve(root));
    if (!inside.startsWith('..') && inside.startsWith('lockin-images-'))
      await rm(root, {
        recursive: true,
        force: true,
        maxRetries: 10,
        retryDelay: 300,
      });
  }
});
