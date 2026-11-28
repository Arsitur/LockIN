import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';
import { mkdtemp, copyFile, readFile, rm } from 'node:fs/promises';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { join, resolve, relative } from 'node:path';
import assert from 'node:assert/strict';

// Build with tests/tauri-smoke.conf.json: the verification identifier keeps this
// disposable instance separate from the user's tray app and startup settings.
const root = await mkdtemp(join(tmpdir(), 'lockin-ui-recovery-'));
const executable = join(root, 'lockin.exe');
await copyFile(resolve(process.argv[2] || 'src-tauri/target/debug/lockin.exe'), executable);
const reserve = createServer();
await new Promise(done => reserve.listen(0, '127.0.0.1', done));
const port = reserve.address().port;
await new Promise(done => reserve.close(done));
const child = spawn(executable, [], { windowsHide: true, env: {
  ...process.env, LOCALAPPDATA: root, WEBVIEW2_USER_DATA_FOLDER: join(root, 'webview'),
  WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS: `--remote-debugging-port=${port} --enable-automation`,
}, stdio: ['ignore', 'pipe', 'pipe'] });
let output = '';
for (const stream of [child.stdout, child.stderr]) stream.on('data', data => { output = (output + data).slice(-8000); });
const connections = [];
async function ready() {
  const deadline = Date.now() + 45000;
  while (Date.now() < deadline) {
    assert.equal(child.exitCode, null, `Native app exited: ${output}`);
    try {
      const response = await fetch(`http://127.0.0.1:${port}/json/version`, { signal: AbortSignal.timeout(1000) });
      if (response.ok) {
        const browser = await chromium.connectOverCDP(`http://127.0.0.1:${port}`, { timeout: 2000 });
        connections.push(browser);
        const page = browser.contexts()[0]?.pages()[0];
        if (page) {
          await page.getByRole('button', { name: 'Lights Out', exact: true }).waitFor({ timeout: 1500 });
          return { browser, page };
        }
      }
    } catch {}
    await new Promise(done => setTimeout(done, 250));
  }
  throw Error(`Recovered interface did not become ready. ${output}`);
}
const invoke = (page, command, args = {}) => page.evaluate(({ command, args }) => window.__TAURI_INTERNALS__.invoke(command, args), { command, args });
try {
  let ui = await ready();
  assert.equal((await invoke(ui.page, 'startup_preferences')).supported, false, 'Use the isolated verification build');
  const state = await invoke(ui.page, 'load_state');
  state.settings.testMode = true;
  await invoke(ui.page, 'save_state', { state });
  const active = await invoke(ui.page, 'start_session', { siteIds: [state.sites[0].id], appIds: [], categoryIds: [], durationMinutes: 10, testMode: true });
  const timer = active.sessions[0];
  assert(timer?.endsAt > Date.now());
  const verify = async page => {
    const after = await invoke(page, 'load_state');
    assert(after.sessions.some(session => session.id === timer.id && session.endsAt === timer.endsAt), 'The native timer must survive UI recovery');
    assert.equal(child.exitCode, null, 'Recovery must keep the same native process alive');
  };
  const terminateBrowser = async browser => {
    const session = await browser.newBrowserCDPSession();
    const commandLine = await session.send('Browser.getBrowserCommandLine');
    assert(commandLine.arguments.some(value => value.startsWith('--user-data-dir=') && value.toLowerCase().includes(root.toLowerCase())), 'Refusing to terminate a process outside the test WebView profile');
    const info = await session.send('SystemInfo.getProcessInfo');
    const processInfo = info.processInfo.find(process => process.type === 'browser');
    assert(processInfo && processInfo.id > 0 && processInfo.id !== child.pid);
    process.kill(processInfo.id);
  };
  // A crashed renderer must not leave the desktop window permanently blank.
  const renderer = await ui.browser.contexts()[0].newCDPSession(ui.page);
  const crash = renderer.send('Page.crash').catch(() => {});
  await Promise.race([crash, new Promise(done => setTimeout(done, 1000))]);
  ui = await ready();
  await verify(ui.page);
  console.log('Renderer crash recovered; native timer and process survived.');
  // Kill only the browser process belonging to this disposable WebView profile.
  await terminateBrowser(ui.browser);
  ui = await ready();
  await verify(ui.page);
  assert.equal(await invoke(ui.page, 'plugin:window|is_visible', { label: 'main' }), true);
  console.log('Browser-process exit recovered; native timer and process survived.');
  await invoke(ui.page, 'hide_to_tray');
  assert.equal(await invoke(ui.page, 'plugin:window|is_visible', { label: 'main' }), false);
  await terminateBrowser(ui.browser);
  ui = await ready();
  await verify(ui.page);
  assert.equal(await invoke(ui.page, 'plugin:window|is_visible', { label: 'main' }), false, 'Recovery should keep a tray window hidden');
  const events = (await readFile(join(root, 'LockIN', 'ui-recovery.log'), 'utf8')).trim().split('\n').map(line => JSON.parse(line));
  assert(events.filter(event => event.event === 'recovered').length >= 3);
  console.log('Hidden tray window recovered without reopening; native timer and process survived.');
} catch (error) {
  console.error(output);
  console.error(await readFile(join(root, 'LockIN', 'ui-recovery.log'), 'utf8').catch(() => 'No recovery log.'));
  throw error;
} finally {
  for (const browser of connections) await browser.close().catch(() => {});
  if (child.exitCode === null) {
    child.kill();
    await Promise.race([new Promise(done => child.once('exit', done)), new Promise(done => setTimeout(done, 5000))]);
  }
  const inside = relative(resolve(tmpdir()), resolve(root));
  if (!inside.startsWith('..') && inside.startsWith('lockin-ui-recovery-')) await rm(root, { recursive: true, force: true, maxRetries: 12, retryDelay: 300 });
}
