import { ensurePluginModel } from './plugin-fixtures.mjs';
import { chromium } from '@playwright/test';
import { spawn, execFileSync } from 'node:child_process';
import {
  mkdtemp,
  mkdir,
  readFile,
  rm,
  copyFile,
  writeFile,
} from 'node:fs/promises';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { join, relative, resolve } from 'node:path';
import assert from 'node:assert/strict';

const root = await mkdtemp(join(tmpdir(), 'lockin-desktop-test-'));
const reserve = createServer();
await new Promise((done) => reserve.listen(0, '127.0.0.1', done));
const port = reserve.address().port;
await new Promise((done) => reserve.close(done));
const executable = join(root, 'lockin.exe');
await copyFile(
  resolve(process.argv[2] || 'src-tauri/target/release/lockin.exe'),
  executable,
);
const child = spawn(executable, [], {
  windowsHide: true,
  env: {
    ...process.env,
    LOCALAPPDATA: root,
    WEBVIEW2_USER_DATA_FOLDER: join(root, 'webview'),
    WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS: `--remote-debugging-port=${port}`,
  },
  stdio: 'ignore',
});
let browser;
const fixtures = [];
try {
  const deadline = Date.now() + 25000;
  while (true) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/json/version`);
      if (response.ok) break;
    } catch {}
    if (Date.now() > deadline)
      throw new Error('Desktop WebView2 did not become available.');
    await new Promise((done) => setTimeout(done, 250));
  }
  browser = await chromium.connectOverCDP(`http://127.0.0.1:${port}`);
  const page = browser.contexts()[0].pages()[0];
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.getByRole('button', { name: 'Lights Out', exact: true }).waitFor();
  await page.waitForFunction(() => !!window.__TAURI_INTERNALS__);
  assert.match(
    page.url(),
    /^(?:https?:\/\/tauri\.localhost|tauri:\/\/localhost)(?:\/|$)/,
    'The desktop executable must load its bundled frontend',
  );
  await page
    .locator('.category-nav')
    .getByRole('button', { name: /Social media/ })
    .click();
  await page
    .locator('.website-row')
    .first()
    .dragTo(page.locator('.website-row').nth(1), {
      targetPosition: { x: 90, y: 50 },
    });
  await page.waitForFunction(() =>
    document.querySelector('.website-row')?.textContent.includes('X / Twitter'),
  );
  assert.match(
    await page.locator('.website-row').first().innerText(),
    /X \/ Twitter/,
    'HTML drag-and-drop must work in the native WebView',
  );
  await page.getByRole('button', { name: /Overview/ }).click();
  await mkdir('artifacts', { recursive: true });
  await page.screenshot({ path: 'artifacts/desktop.png', fullPage: true });
  const rawCall = (command, args = {}) =>
    page.evaluate(
      ({ command, args }) => window.__TAURI_INTERNALS__.invoke(command, args),
      { command, args },
    );
  const call = async (command, args = {}) => {
    if (
      ['begin_unlock', 'advance_unlock', 'finish_unlock'].includes(command) &&
      !args.sessionId
    ) {
      const latest = await rawCall('load_state');
      args = { ...args, sessionId: latest.sessions[0]?.id };
    }
    return rawCall(command, args);
  };
  let state = await call('load_state');
  await assert.rejects(
    call('copy_element_address', { key: 'site:missing-fixture' }),
    /Element not found/,
  );
  await assert.rejects(
    call('reveal_application', { id: 'missing-fixture' }),
    /Application not found/,
  );
  assert.equal(
    state.settings.completionChime,
    false,
    'Completion sound must be opt-in',
  );
  await writeFile(join(root, 'LockIN', 'bridge-heartbeat'), String(Date.now()));
  assert.equal(
    (await call('bridge_status')).connected,
    false,
    'A legacy unversioned heartbeat must not claim the current bridge is connected',
  );
  assert.equal(state.sites.length, 8);
  state.categories[0].policy.protection.waitMinutes = 0;
  state = await call('save_state', { state });
  state = await call('start_session', {
    siteIds: [],
    categoryIds: ['social'],
    durationMinutes: 25,
    testMode: false,
  });
  assert.equal(state.sessions[0].domains[0], 'instagram.com');
  const beforeQuickAdd = structuredClone(state);
  const host = spawn(
    executable,
    ['chrome-extension://aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa/'],
    {
      env: { ...process.env, LOCALAPPDATA: root },
      windowsHide: true,
      stdio: ['pipe', 'pipe', 'pipe'],
    },
  );
  fixtures.push(host);
  const quickResult = await new Promise((done, reject) => {
    let buffer = Buffer.alloc(0);
    const timer = setTimeout(
      () => reject(new Error('Quick add native request timed out')),
      7000,
    );
    host.on('error', reject);
    host.stdout.on('data', (data) => {
      buffer = Buffer.concat([buffer, data]);
      if (buffer.length >= 4 && buffer.length >= buffer.readUInt32LE(0) + 4) {
        clearTimeout(timer);
        done(JSON.parse(buffer.subarray(4, buffer.readUInt32LE(0) + 4)));
      }
    });
    const message = Buffer.from(
      JSON.stringify({
        type: 'quick_add',
        requestId: 'smoke',
        domain: 'quick.example',
        name: 'Quick added',
        categoryId: 'social',
      }),
    );
    const header = Buffer.alloc(4);
    header.writeUInt32LE(message.length);
    host.stdin.write(Buffer.concat([header, message]));
  });
  assert.equal(quickResult.result.ok, true);
  host.stdin.end();
  await new Promise((done) => host.once('exit', done));
  await assert.rejects(
    call('save_state', { state: beforeQuickAdd }),
    /companion/,
  );
  state = await call('load_state');
  assert.ok(
    state.sessions[0].domains.includes('quick.example'),
    'Quick add must inherit the active category lock',
  );
  const bundle = await call('prepare_extension');
  const manifest = JSON.parse(
    await readFile(join(bundle.path, 'manifest.json'), 'utf8'),
  );
  const { version } = JSON.parse(await readFile('package.json', 'utf8'));
  assert.equal(manifest.version, version);
  assert.ok(manifest.commands._execute_action);
  const deadlineBeforeUpdate = state.sessions[0].endsAt;
  const update = await call('start_component_update');
  assert.equal(update.status, 'checking');
  let updateResult;
  const verificationDeadline = Date.now() + 24000;
  do {
    updateResult = JSON.parse(
      await readFile(join(root, 'LockIN', 'component-update.json'), 'utf8'),
    );
    if (updateResult.status !== 'checking') break;
    await new Promise((done) => setTimeout(done, 500));
  } while (Date.now() < verificationDeadline);
  assert.equal(
    updateResult.status,
    'rolled-back',
    'An offline companion must trigger bundle recovery rather than report success',
  );
  assert.match(updateResult.message, /control request|did not verify/);
  assert.equal(
    (await call('load_state')).sessions[0].endsAt,
    deadlineBeforeUpdate,
    'Update recovery must preserve the running timer',
  );
  await page
    .getByRole('button', { name: 'Select Quick added', exact: true })
    .waitFor();
  const forged = structuredClone(state);
  forged.sessions = [];
  forged.session = null;
  state = await call('save_state', { state: forged });
  assert.ok(
    (await call('load_state')).sessions.length,
    'Saving configuration must not remove a session',
  );
  const changedProtection = structuredClone(state);
  changedProtection.settings.testMode = true;
  await assert.rejects(
    call('save_state', { state: changedProtection }),
    /Test mode cannot change/,
  );
  await call('begin_unlock');
  await assert.rejects(
    call('finish_unlock', { phrase: state.sessions[0].protection.phrase }),
    /reflection steps/,
  );
  await call('advance_unlock');
  await call('advance_unlock');
  await assert.rejects(
    call('finish_unlock', { phrase: 'wrong phrase' }),
    /exact unlock phrase/,
  );
  state = await call('finish_unlock', {
    phrase: state.sessions[0].protection.phrase,
  });
  assert.equal(state.sessions.length, 0);
  assert.equal(state.history.length, 1);
  state.settings.testMode = true;
  state.profiles = [
    {
      id: 'profile-smoke',
      name: 'Study',
      icon: 'book',
      color: '#c6b7f5',
      entries: [
        { categoryId: 'social', durationMinutes: 2 },
        { categoryId: 'entertainment', durationMinutes: 5 },
      ],
    },
  ];
  state = await call('save_state', { state });
  state = await call('start_profile', {
    profileId: 'profile-smoke',
    testMode: true,
  });
  assert.equal(state.sessions.length, 2);
  assert.equal(state.sessions[0].endsAt - state.sessions[0].startedAt, 120000);
  assert.equal(state.sessions[1].endsAt - state.sessions[1].startedAt, 300000);
  const profileTimers = state.sessions.map((s) => s.id);
  const profileBackup = await call('create_backup');
  state.settings.theme = 'light';
  state = await call('save_state', { state });
  state = await call('restore_backup', { id: profileBackup.id });
  assert.deepEqual(
    state.sessions.map((s) => s.id),
    profileTimers,
    'Restoring cannot remove live profile timers',
  );
  for (const sessionId of profileTimers)
    state = await call('finish_unlock', { sessionId, phrase: '' });
  state.categories.push({
    id: 'empty-fixture',
    name: 'Empty fixture',
    color: '#c6b7f5',
    icon: 'layers',
  });
  state.profiles[0].entries.push({
    categoryId: 'empty-fixture',
    durationMinutes: 5,
  });
  state = await call('save_state', { state });
  await assert.rejects(
    call('start_profile', { profileId: 'profile-smoke', testMode: true }),
    /no websites/,
  );
  assert.equal(
    (await call('load_state')).sessions.length,
    0,
    'A profile start must be atomic',
  );
  state.categories = state.categories.filter((c) => c.id !== 'empty-fixture');
  state.profiles = [];
  state = await call('save_state', { state });
  const fixtureExe = join(root, 'guard-fixture.exe');
  execFileSync(
    'rustc',
    [resolve('scripts/guard-fixture.rs'), '-o', fixtureExe],
    { windowsHide: true },
  );
  state.apps = [
    {
      id: 'guard-fixture',
      name: 'Guard fixture',
      path: fixtureExe,
      categoryId: 'entertainment',
      enabled: true,
    },
  ];
  state.settings.testMode = true;
  state = await call('save_state', { state });
  await page.reload();
  await page
    .locator('.category-nav')
    .getByRole('button', { name: /Entertainment/ })
    .click();
  await page
    .getByRole('button', { name: 'Select Guard fixture', exact: true })
    .click();
  await page.keyboard.press('Control+c');
  await page
    .locator('.category-nav')
    .getByRole('button', { name: /Social media/ })
    .click();
  await page.keyboard.press('Control+v');
  await page
    .getByRole('button', { name: 'Select Guard fixture', exact: true })
    .waitFor();
  assert.equal(
    (await call('load_state')).apps.length,
    2,
    'The native app must allow copying an application into another category',
  );
  await page.keyboard.press('Control+z');
  await page.waitForFunction(
    () => document.querySelectorAll('.application-element').length === 0,
  );
  state = await call('load_state');
  assert.equal(
    state.apps.length,
    1,
    'Undo must remove only the copied application',
  );
  const launchFixture = () => {
    const child = spawn(fixtureExe, [], { windowsHide: true, stdio: 'ignore' });
    fixtures.push(child);
    return child;
  };
  const expectClosed = async (fixture) => {
    const deadline = Date.now() + 4000;
    while (fixture.exitCode === null && Date.now() < deadline)
      await new Promise((done) => setTimeout(done, 50));
    assert.notEqual(
      fixture.exitCode,
      null,
      'The selected application must be closed by the desktop guard',
    );
  };
  await page
    .locator('.category-nav')
    .getByRole('button', { name: /Entertainment/ })
    .click();
  await page.getByRole('button', { name: 'Timer for Guard fixture', exact: true }).click();
  await page.getByRole('button', { name: 'Start timer', exact: true }).click();
  await page.getByRole('button', { name: 'End Guard fixture timer', exact: true }).waitFor();
  await page.getByRole('dialog').waitFor({ state: 'hidden' });
  assert.equal(await page.getByRole('dialog').count(), 0,
    'A timer must start without a warning when its application is closed');
  state = await call('finish_unlock', { phrase: '' });
  await mkdir(join(root, 'not-running'));
  await copyFile(fixtureExe, join(root, 'not-running', 'guard-fixture.exe'));
  state.apps.push({
    id: 'closed-fixture',
    name: 'Closed fixture',
    path: join(root, 'not-running', 'guard-fixture.exe'),
    categoryId: 'entertainment',
    enabled: true,
  });
  state = await call('save_state', { state });
  await page.reload();
  await page.locator('.category-nav').getByRole('button', { name: /Entertainment/ }).click();
  const runningFixture = launchFixture();
  assert.deepEqual(await call('running_applications', {
    appIds: ['guard-fixture', 'closed-fixture'],
  }), ['guard-fixture']);
  assert.equal(runningFixture.exitCode, null, 'Inspecting applications must not close them');
  await page.getByRole('button', { name: 'Lights Out', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Start Lights Out', exact: true }).waitFor();
  assert.equal(await page.locator('.apps-confirm-list > span').count(), 1);
  assert.match(await page.locator('.apps-confirm-list').innerText(), /Guard fixture/);
  assert.doesNotMatch(await page.locator('.apps-confirm-list').innerText(), /Closed fixture/);
  await page.getByRole('button', { name: 'Start Lights Out', exact: true }).click();
  await page.getByRole('dialog').waitFor({ state: 'hidden' });
  await expectClosed(runningFixture);
  console.log('Application confirmation passed: closed applications start directly, the warning lists only running applications, and confirming closes the listed process.');
  await expectClosed(launchFixture());
  await call('hide_to_tray');
  await expectClosed(launchFixture());
  state = await call('finish_unlock', { phrase: '' });
  state.apps = state.apps.filter((app) => app.id !== 'closed-fixture');
  state = await call('save_state', { state });
  const allowed = launchFixture();
  await new Promise((done) => setTimeout(done, 600));
  assert.equal(
    allowed.exitCode,
    null,
    'Application should be available again after Lights Out',
  );
  allowed.kill();
  await new Promise((done) => allowed.once('exit', done));
  state.apps[0].enabled = false;
  state.schedules = [
    {
      id: 'fixture-schedule',
      name: 'Scheduled apps',
      categoryIds: ['entertainment'],
      days: [0, 1, 2, 3, 4, 5, 6],
      start: '00:00',
      end: '23:59',
      enabled: true,
    },
  ];
  state = await call('save_state', { state });
  await expectClosed(launchFixture());
  state.schedules[0].enabled = false;
  state = await call('save_state', { state });
  state.schedules = [];
  state.apps = [];
  state.settings.testMode = false;
  state.categories[1].policy.protection.waitMinutes = 5;
  state = await call('save_state', { state });
  await call('start_session', {
    siteIds: ['youtube'],
    durationMinutes: 25,
    testMode: false,
  });
  const progress = await call('begin_unlock');
  assert.ok(progress.readyAt - Date.now() > 290000);
  await assert.rejects(call('advance_unlock'), /waiting timer/);
  await assert.rejects(
    call('finish_unlock', {
      phrase: state.categories[1].policy.protection.phrase,
    }),
    /waiting period/,
  );
  const saved = JSON.parse(
    await readFile(join(root, 'LockIN', 'state.json'), 'utf8'),
  );
  assert.equal(saved.sessions[0].unlock.readyAt, progress.readyAt);
  assert.equal(saved.sessions[0].domains[0], 'youtube.com');
  const runtimeDeadline = Date.now() + 5000;
  let runtime;
  do {
    runtime = await call('runtime_status');
    if (runtime.tray && /Lights Out/.test(runtime.tooltip)) break;
    await new Promise((done) => setTimeout(done, 200));
  } while (Date.now() < runtimeDeadline);
  assert.equal(runtime.tray, true);
  assert.match(runtime.tooltip, /Lights Out/);
  const firstTooltip = runtime.tooltip;
  await new Promise((done) => setTimeout(done, 1200));
  assert.notEqual(
    (await call('runtime_status')).tooltip,
    firstTooltip,
    'Tray countdown should tick',
  );
  await call('hide_to_tray');
  assert.equal(
    (await call('runtime_status')).tray,
    true,
    'Native tray survives hiding the main window',
  );
  state = await call('load_state');
  state.categories[0].policy.protection = {
    phraseEnabled: false,
    phrase: 'Social phrase',
    steps: 0,
    waitMinutes: 0,
  };
  state = await call('save_state', { state });
  state = await call('start_session', {
    siteIds: [],
    categoryIds: ['social'],
    durationMinutes: 40,
    testMode: false,
  });
  assert.equal(
    state.sessions.length,
    2,
    'Rust must allow independent concurrent timers',
  );
  const social = state.sessions.find((s) => s.categoryIds.includes('social'));
  const youtube = state.sessions.find((s) => s.siteIds.includes('youtube'));
  assert.notEqual(social.endsAt, youtube.endsAt);
  assert.equal(social.protection.waitMinutes, 0);
  assert.equal(youtube.protection.waitMinutes, 5);
  const tampered = structuredClone(state);
  tampered.sessions = [];
  state = await call('save_state', { state: tampered });
  assert.equal(
    state.sessions.length,
    2,
    'Configuration saves cannot erase timers',
  );
  const illegal = structuredClone(state);
  illegal.categories[0].policy.protection.waitMinutes = 0;
  illegal.categories[0].policy.blockedKeywords.push('changed-during-focus');
  await assert.rejects(
    call('save_state', { state: illegal }),
    /category.*filtering/,
  );
  state.categories[2].policy.protection.waitMinutes = 2;
  state = await call('save_state', { state });
  await call('begin_unlock', { sessionId: social.id });
  state = await call('finish_unlock', { sessionId: social.id, phrase: '' });
  assert.equal(state.sessions.length, 1);
  assert.equal(
    state.sessions[0].id,
    youtube.id,
    'Ending social must leave YouTube protected',
  );
  assert.equal(
    state.sessions[0].unlock.readyAt,
    progress.readyAt,
    'Other unlock progress must remain intact',
  );
  const protectedBackup = await call('create_backup');
  const invalidImport = structuredClone(state);
  invalidImport.categories
    .find((c) => c.id === 'entertainment')
    .policy.blockedKeywords.push('illegal-change');
  await assert.rejects(
    call('apply_import', {
      contents: JSON.stringify({
        format: 'lockin-config',
        state: invalidImport,
      }),
    }),
    /filtering.*protection/,
  );
  state = await call('restore_backup', { id: protectedBackup.id });
  assert.equal(state.sessions[0].id, youtube.id);
  assert.equal(state.sessions[0].unlock.readyAt, progress.readyAt);
  assert.ok((await call('list_backups')).length >= 2);

  // Independently install a data/model plugin, then start a category containing only that plugin.
  await ensurePluginModel();
  const pluginPackage = resolve(
    'tests/.cache/nsfw-guard/nsfw-guard.lockin-plugin.json',
  );
  let packages = await call('install_plugin', {
    id: null,
    path: pluginPackage,
  });
  assert.ok(packages.some((p) => p.id === 'nsfw-guard'));
  await page
    .getByRole('button', { name: 'Plugins', exact: true })
    .first()
    .click();
  await page
    .getByRole('button', { name: 'Configure NSFW Image Guard' })
    .click();
  const previewImage = join(root, 'preview.svg');
  await writeFile(
    previewImage,
    '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="64"><rect width="96" height="64" fill="#3d8ac4"/><circle cx="24" cy="32" r="16" fill="#f8d85c"/></svg>',
  );
  await page
    .getByLabel('Plugin preview image', { exact: true })
    .setInputFiles(previewImage);
  await page
    .getByText('Would remain visible', { exact: true })
    .waitFor({ timeout: 30000 });
  assert.equal(
    await page.locator('.score-row').count(),
    5,
    'Native preview must show actual five-class local inference',
  );
  state = await call('load_state');

  const binding = {
    pluginId: 'nsfw-guard',
    runtime: 'nsfw-image-v1',
    enabled: true,
    style: 'strong',
    strength: 24,
    threshold: 0.6,
    includeSuggestive: true,
  };
  state.categories.push({
    id: 'plugin-only',
    name: 'Plugin fixture',
    color: '#d8edab',
    icon: 'shield',
    plugins: [binding],
    policy: {
      ...structuredClone(state.categories[0].policy),
      strictNetworkGuard: false,
      protection: {
        phraseEnabled: false,
        phrase: '',
        steps: 0,
        waitMinutes: 0,
      },
    },
  });
  state = await call('save_state', { state });
  const exactEnd = Date.now() + 23_456;
  await assert.rejects(
    call('start_session', {
      siteIds: [],
      categoryIds: ['plugin-only'],
      durationMinutes: 1,
      testMode: false,
      endsAt: Date.now() - 1,
    }),
    /end time/,
  );
  state = await call('start_session', {
    siteIds: [],
    appIds: [],
    categoryIds: ['plugin-only'],
    durationMinutes: 1,
    endsAt: exactEnd,
    testMode: false,
  });
  const pluginTimer = state.sessions.find((s) =>
    s.categoryIds.includes('plugin-only'),
  );
  assert.ok(pluginTimer);
  assert.equal(pluginTimer.endsAt, exactEnd);
  assert.deepEqual(pluginTimer.domains, []);
  await assert.rejects(
    call('remove_plugin', { id: 'nsfw-guard' }),
    /category locks/,
  );
  const badPluginSettings = structuredClone(state);
  badPluginSettings.categories.find(
    (c) => c.id === 'plugin-only',
  ).plugins[0].enabled = false;
  await assert.rejects(
    call('save_state', { state: badPluginSettings }),
    /filtering.*protection/,
  );
  const badGlobalSettings = structuredClone(state);
  badGlobalSettings.settings.pluginSettings['nsfw-guard'].threshold = 0.1;
  await assert.rejects(
    call('save_state', { state: badGlobalSettings }),
    /Global plugin settings/,
  );
  await assert.rejects(
    call('apply_import', {
      contents: JSON.stringify({ state: badGlobalSettings }),
    }),
    /Global plugin settings/,
  );
  await call('begin_unlock', { sessionId: pluginTimer.id });
  state = await call('finish_unlock', {
    sessionId: pluginTimer.id,
    phrase: '',
  });
  packages = await call('remove_plugin', { id: 'nsfw-guard' });
  assert.ok(!packages.some((p) => p.id === 'nsfw-guard'));
  const cachedWeights = join(
    root,
    'LockIN',
    'plugins',
    'nsfw-guard',
    '1.0.0',
    'group1-shard1of1',
  );
  await writeFile(cachedWeights, 'Damaged fixture data');
  packages = await call('install_plugin', { id: null, path: pluginPackage });
  assert.ok(packages.some((p) => p.id === 'nsfw-guard'));
  assert.deepEqual(
    await readFile(cachedWeights),
    await readFile(resolve('tests/.cache/nsfw-guard/group1-shard1of1')),
    'Reinstall must repair a damaged cached model',
  );
  const previews = `artifacts/previews-${version}`;
  await mkdir(previews, { recursive: true });
  await page
    .getByRole('button', { name: 'Plugins', exact: true })
    .first()
    .click();
  await page.waitForTimeout(250);
  await page.screenshot({
    path: `${previews}/plugins-desktop.png`,
    fullPage: true,
  });
  assert.deepEqual(errors, []);
  console.log(
    'Desktop passed: native quick add, inherited category locks, concurrent edit protection, managed extension bundle, drag-and-drop, Rust unlock protection, app termination/restoration, independent concurrent timers, per-category policy isolation, the live tray countdown, independent plugin installation/repair, and protected plugin-only timers.',
  );
} finally {
  for (const fixture of fixtures)
    if (fixture.exitCode === null && fixture.signalCode === null) {
      fixture.kill();
      await new Promise((done) => fixture.once('exit', done));
    }
  await browser?.close();
  child.kill();
  await new Promise((done) => {
    if (child.exitCode !== null) done();
    else child.once('exit', done);
  });
  const path = relative(resolve(tmpdir()), resolve(root));
  if (!path.startsWith('..') && path.startsWith('lockin-desktop-test-'))
    await rm(root, {
      recursive: true,
      force: true,
      maxRetries: 10,
      retryDelay: 500,
    });
}
