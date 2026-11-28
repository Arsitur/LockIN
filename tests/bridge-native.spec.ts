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
import { resolve, join, relative } from 'node:path';
import { tmpdir } from 'node:os';
import { randomUUID } from 'node:crypto';
import { createServer } from 'node:http';
import { defaultState, hydrateState } from '../src/lib/model';
const { version } = JSON.parse(
  await readFile(new URL('../package.json', import.meta.url), 'utf8'),
);

test('real Chrome reconnects automatically when the bridge becomes available and after browser restarts', async () => {
  test.skip(
    process.platform !== 'win32' || !process.env.LOCKIN_TEST_NATIVE_EXE,
    'Set LOCKIN_TEST_NATIVE_EXE to the verification build on Windows.',
  );
  test.setTimeout(120000);
  const root = await mkdtemp(join(tmpdir(), 'lockin-bridge-integration-'));
  const name = `com.lockin.verification.${randomUUID().replaceAll('-', '')}`;
  const manifestPath = join(root, 'host.json');
  const latest = join(root, 'host-current.exe'),
    old = join(root, 'host-old.exe'),
    ext = join(root, 'extension');
  const registryScript = String.raw`import winreg,sys
name=sys.argv[1]
assert name.startswith('com.lockin.verification.') and name.replace('.','').isalnum()
for parts in [['Software','Google','Chrome','NativeMessagingHosts',name],['Software','Chromium','NativeMessagingHosts',name]]:
 path=chr(92).join(parts)
 if len(sys.argv)>2:
  with winreg.CreateKey(winreg.HKEY_CURRENT_USER,path) as key: winreg.SetValueEx(key,'',0,winreg.REG_SZ,sys.argv[2])
 else:
  try: winreg.DeleteKey(winreg.HKEY_CURRENT_USER,path)
  except FileNotFoundError: pass
`;
  let context;
  const server = createServer((_req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('<title>Request reached server</title>');
  });
  await new Promise<void>((done) => server.listen(0, '127.0.0.1', done));
  const port = (server.address() as { port: number }).port;
  try {
    await copyFile(resolve(process.env.LOCKIN_TEST_NATIVE_EXE!), latest);
    execFileSync(
      'rustc',
      [resolve('scripts/legacy-bridge-fixture.rs'), '-o', old],
      { windowsHide: true },
    );
    await cp(resolve('extension'), ext, { recursive: true });
    const background = join(ext, 'chrome-background.js');
    await writeFile(
      background,
      (await readFile(background, 'utf8')).replaceAll(
        '"com.lockin.bridge"',
        JSON.stringify(name),
      ),
    );
    const state = hydrateState(structuredClone(defaultState));
    state.sessions = [
      {
        id: 'active-category',
        label: 'Social media',
        categoryIds: ['social'],
        policyCategoryId: 'social',
        siteIds: ['instagram'],
        domains: ['lockin-native.test'],
        startedAt: Date.now(),
        endsAt: Date.now() + 300000,
        protection: state.settings.protection,
        testMode: true,
      },
    ];
    await mkdir(join(root, 'LockIN'));
    await writeFile(join(root, 'LockIN', 'state.json'), JSON.stringify(state));
    const browserOptions = {
      channel: 'chromium',
      headless: true,
      ignoreDefaultArgs: ['--disable-extensions'],
      env: { ...process.env, LOCALAPPDATA: root },
      args: [
        `--load-extension=${ext}`,
        '--no-proxy-server',
        '--host-resolver-rules=MAP *.test 127.0.0.1',
      ],
    };
    context = await chromium.launchPersistentContext(
      join(root, 'profile'),
      browserOptions,
    );
    let worker =
      context.serviceWorkers()[0] ||
      (await context.waitForEvent('serviceworker'));
    const id = new URL(worker.url()).host;
    const manifest = {
      name,
      description: 'Isolated LockIN verification',
      type: 'stdio',
      path: old,
      allowed_origins: [`chrome-extension://${id}/`],
    };
    await writeFile(manifestPath, JSON.stringify(manifest));
    execFileSync('python', ['-c', registryScript, name, manifestPath], {
      windowsHide: true,
    });
    const status = () =>
      worker.evaluate(async () =>
        (globalThis as any).chrome.storage.local.get([
          'connected',
          'error',
          'desktopExtensionVersion',
          'blockedDomains',
        ]),
      );
    await expect
      .poll(async () => (await status()).error || '', { timeout: 20000 })
      .toContain('old desktop bridge (1.2.0)');
    expect((await status()).connected).toBe(false);
    const popup = await context.newPage();
    await popup.goto(new URL('popup.html', worker.url()).href);
    const updateAttempt = await popup.evaluate(async () =>
      (globalThis as any).chrome.runtime.sendMessage({
        type: 'update_extension',
      }),
    );
    expect(updateAttempt.ok).toBe(false);
    expect(
      JSON.parse(await readFile(join(ext, 'manifest.json'), 'utf8')).version,
    ).toBe(version);
    const initiallyAllowed = await context.newPage();
    await initiallyAllowed.goto(`http://lockin-native.test:${port}/`);
    await expect(initiallyAllowed).toHaveTitle('Request reached server');
    // Repair the test registration exactly as the desktop repair does; do not touch the real bridge key.
    manifest.path = latest;
    await writeFile(manifestPath, JSON.stringify(manifest));
    await expect
      .poll(async () => (await status()).connected, { timeout: 20000 })
      .toBe(true);
    expect((await status()).desktopExtensionVersion).toBe(version);
    expect((await status()).blockedDomains).toContain('lockin-native.test');
    const page = await context.newPage();
    await expect(
      page.goto(`http://lockin-native.test:${port}/`),
    ).rejects.toThrow(/ERR_BLOCKED_BY_CLIENT/);
    await expect
      .poll(async () => {
        try {
          return JSON.parse(
            await readFile(
              join(root, 'LockIN', 'bridge-verified.json'),
              'utf8',
            ),
          ).hostVersion;
        } catch {
          return '';
        }
      })
      .toBe(version);
    const receipt = JSON.parse(
      await readFile(join(root, 'LockIN', 'bridge-verified.json'), 'utf8'),
    );
    expect(receipt.extensionVersion).toBe(version);
    // Verify cold starts without opening the popup or waking the worker through DevTools.
    for (let restart = 0; restart < 2; restart++) {
      if (restart === 1)
        await worker.evaluate(async () =>
          (globalThis as any).chrome.storage.local.set({
            resumeConnectionAt: Date.now() + 86400000,
          }),
        );
      await context.close();
      const restartedAt = Date.now();
      context = await chromium.launchPersistentContext(
        join(root, 'profile'),
        browserOptions,
      );
      await expect
        .poll(
          async () => {
            const receipt = JSON.parse(
              await readFile(join(root, 'LockIN', 'bridge-verified.json'), 'utf8'),
            );
            return receipt.lastSeen > restartedAt;
          },
          { timeout: 25000 },
        )
        .toBe(true);
      worker =
        context.serviceWorkers()[0] ||
        (await context.waitForEvent('serviceworker'));
      expect((await status()).connected).toBe(true);
      const blocked = await context.newPage();
      await expect(
        blocked.goto(`http://lockin-native.test:${port}/`),
      ).rejects.toThrow(/ERR_BLOCKED_BY_CLIENT/);
    }
    // Native and companion coverage must also agree for both new schedule types.
    state.sites.push(
      {
        id: 'one-time-site',
        name: 'Planned',
        domain: 'planned-native.test',
        categoryId: 'social',
        enabled: false,
      },
      {
        id: 'available-site',
        name: 'Available',
        domain: 'available-native.test',
        categoryId: 'social',
        enabled: false,
      },
    );
    state.schedules = [
      {
        id: 'once',
        name: 'Planned native',
        mode: 'once',
        categoryIds: [],
        siteIds: ['one-time-site'],
        days: [],
        start: '',
        end: '',
        startsAt: Date.now() - 1000,
        endsAt: Date.now() + 120000,
        enabled: true,
      },
      {
        id: 'availability',
        name: 'Availability native',
        mode: 'allow',
        categoryIds: [],
        siteIds: ['available-site'],
        days: [(new Date().getDay() + 1) % 7],
        start: '09:00',
        end: '12:00',
        enabled: true,
      },
    ];
    await writeFile(join(root, 'LockIN', 'state.json'), JSON.stringify(state));
    await expect
      .poll(async () => (await status()).blockedDomains || [], {
        timeout: 15000,
      })
      .toContain('planned-native.test');
    expect((await status()).blockedDomains).toContain('available-native.test');
    for (const domain of ['planned-native.test', 'available-native.test']) {
      const request = await context.newPage();
      await expect(request.goto(`http://${domain}:${port}/`)).rejects.toThrow(
        /ERR_BLOCKED_BY_CLIENT/,
      );
    }
    const unselected = await context.newPage();
    await unselected.goto(`http://other-native.test:${port}/`);
    await expect(unselected).toHaveTitle('Request reached server');
    const reconnectedPopup = await context.newPage();
    await reconnectedPopup.goto(new URL('popup.html', worker.url()).href);
    const probeRequest = await reconnectedPopup.evaluate(async () =>
      (globalThis as any).chrome.runtime.sendMessage({
        type: 'test_protection',
      }),
    );
    expect(probeRequest.ok).toBe(true);
    await expect
      .poll(
        async () => {
          try {
            return JSON.parse(
              await readFile(
                join(root, 'LockIN', 'protection-test.json'),
                'utf8',
              ),
            ).passed;
          } catch {
            return false;
          }
        },
        { timeout: 22000 },
      )
      .toBe(true);
  } finally {
    await context?.close();
    execFileSync('python', ['-c', registryScript, name], { windowsHide: true });
    await new Promise<void>((done, reject) =>
      server.close((e) => (e ? reject(e) : done())),
    );
    const within = relative(resolve(tmpdir()), resolve(root));
    if (
      !within.startsWith('..') &&
      within.startsWith('lockin-bridge-integration-')
    )
      await rm(root, {
        recursive: true,
        force: true,
        maxRetries: 10,
        retryDelay: 300,
      });
  }
});
