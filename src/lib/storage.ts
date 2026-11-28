import { pluginLocked, type PluginPackage } from './plugins';
import { invoke } from '@tauri-apps/api/core';
import {
  defaultState,
  uid,
  hydrateState,
  categoryPolicy,
  inheritActiveCategories,
  categoryPolicyLocked,
  scheduleActive,
  scheduledSites,
  scheduledApps,
  scheduleOccurrenceEnd,
  blockedDomains,
  type AppState,
  type Application,
  type UnlockProgress,
} from './model';
import {
  siteRule,
  ruleOptions,
  importedState,
  configuration,
} from './features';

export const desktop = '__TAURI_INTERNALS__' in window;
export async function testCompletionSound() {
  if (desktop) return invoke<void>('play_completion_sound');
  await new Audio(
    new URL('../assets/completion.wav', import.meta.url).href,
  ).play();
}
export async function copyElementAddress(key: string, address: string) {
  if (desktop) return invoke<void>('copy_element_address', { key });
  await navigator.clipboard.writeText(address);
}
export async function revealApplication(id: string) {
  if (!desktop)
    throw new Error(
      'Open the desktop app to reveal an executable in Explorer.',
    );
  return invoke<void>('reveal_application', { id });
}
const key = 'lockin-state-v1';
let previewState: AppState = hydrateState(structuredClone(defaultState));
let saveQueue: Promise<unknown> = Promise.resolve();
export async function loadState(): Promise<AppState> {
  if (desktop) return hydrateState(await invoke<AppState>('load_state'));
  const raw = localStorage.getItem(key);
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (
        parsed.version === 1 &&
        Array.isArray(parsed.sites) &&
        Array.isArray(parsed.categories) &&
        parsed.settings?.protection
      )
        previewState = hydrateState(parsed);
    } catch {
      /* Keep usable defaults if local storage is corrupt. */
    }
  }
  return expirePreview();
}
function persistPreview(state: AppState) {
  try {
    const backups = readPreviewBackups();
    if (!backups.length || Date.now() - backups[0].createdAt >= 15 * 60000)
      storePreviewBackup(previewState, 'Automatic snapshot');
  } catch {}

  localStorage.setItem(key, JSON.stringify(state));
  previewState = structuredClone(state);
  return structuredClone(state);
}
function expirePreview() {
  const expired = previewState.sessions.filter((s) => s.endsAt <= Date.now());
  for (const s of expired) logSession(s.id, true);
  if (expired.length) persistPreview(previewState);
  return structuredClone(previewState);
}
function logSession(id: string, completed: boolean) {
  const s = previewState.sessions.find((s) => s.id === id);
  if (!s) return;
  previewState.history.unshift({
    id: s.id,
    startedAt: s.startedAt,
    endedAt: completed ? s.endsAt : Date.now(),
    plannedEnd: s.endsAt,
    siteCount: s.domains.length,
    completed,
    testMode: s.testMode,
    categoryIds: s.categoryIds?.length
      ? s.categoryIds
      : s.policyCategoryId
        ? [s.policyCategoryId]
        : [],
    label: s.label,
  });
  previewState.history = previewState.history.slice(0, 1000);
  previewState.sessions = previewState.sessions.filter((s) => s.id !== id);
}
export function saveState(state: AppState): Promise<AppState> {
  const snapshot = structuredClone(state);
  const next = saveQueue
    .catch(() => {})
    .then(async () => {
      if (desktop) return invoke<AppState>('save_state', { state: snapshot });
      snapshot.sessions = structuredClone(previewState.sessions);
      snapshot.history = structuredClone(previewState.history);
      inheritActiveCategories(previewState, snapshot);
      snapshot.revision = (previewState.revision || 0) + 1;
      return persistPreview(snapshot);
    });
  saveQueue = next;
  return next;
}
export async function startSession(
  siteIds: string[],
  durationMinutes: number,
  testMode: boolean,
  appIds: string[] = [],
  categoryIds: string[] = [],
  endsAt?: number,
): Promise<AppState> {
  await saveQueue;
  if (desktop)
    return invoke('start_session', {
      siteIds,
      durationMinutes,
      testMode,
      appIds,
      categoryIds,
      endsAt,
    });
  if (
    !Number.isInteger(durationMinutes) ||
    durationMinutes < 1 ||
    durationMinutes > 1440
  )
    throw Error('Choose between 1 and 1,440 whole minutes.');
  const startedAt = Date.now();
  if (
    endsAt !== undefined &&
    (!Number.isSafeInteger(endsAt) ||
      endsAt <= startedAt ||
      endsAt > startedAt + 86400000)
  )
    throw Error('Choose an end time within the next 24 hours.');
  expirePreview();
  const groups = categoryIds.length
    ? categoryIds.map((id) => ({ id, category: true }))
    : [
        ...siteIds.map((id) => ({ id, category: false })),
        ...appIds.map((id) => ({ id, category: false })),
      ];
  const additions = groups.map((target) => {
    const sites = previewState.sites.filter((s) =>
      target.category ? !s.categoryDisabled && s.categoryId === target.id : s.id === target.id,
    );
    const apps = previewState.apps.filter((a) =>
      target.category ? !a.categoryDisabled && a.categoryId === target.id : a.id === target.id,
    );
    const categoryId = target.category
      ? target.id
      : sites[0]?.categoryId || apps[0]?.categoryId;
    if (
      !categoryId ||
      (!sites.length &&
        !apps.length &&
        !(
          (target.category &&
            categoryPolicy(previewState, categoryId).keywordFilterEnabled &&
            categoryPolicy(previewState, categoryId).blockedKeywords.length) ||
          (target.category &&
            previewState.categories
              .find((c) => c.id === categoryId)
              ?.plugins?.some(
                (p) =>
                  p.enabled &&
                  previewState.settings.pluginSettings[p.pluginId]?.enabled !==
                    false &&
                  (p.runtime === 'page-rules-v1' ||
                    !previewState.settings.pluginSettings[p.pluginId] ||
                    ['scanImages', 'scanBackgrounds', 'scanPosters'].some(
                      (k) =>
                        (
                          previewState.settings.pluginSettings[
                            p.pluginId
                          ] as any
                        )[k],
                    )),
              ))
        ))
    )
      throw new Error('This target has no websites or applications.');
    if (
      previewState.sessions.some((s) =>
        target.category
          ? s.categoryIds?.includes(target.id)
          : !s.categoryIds?.length &&
            (s.siteIds.includes(target.id) || s.appIds?.includes(target.id)),
      )
    )
      throw new Error('This target already has a timer.');
    const policy = categoryPolicy(previewState, categoryId);
    return {
      id: uid(),
      siteIds: sites.map((s) => s.id),
      domains: [...new Set(sites.map((s) => s.domain))],
      appIds: apps.map((a) => a.id),
      appPaths: apps.map((a) => a.path),
      categoryIds: target.category ? [target.id] : [],
      policyCategoryId: categoryId,
      label: target.category
        ? previewState.categories.find((c) => c.id === target.id)!.name
        : sites[0]?.name || apps[0]?.name,
      startedAt,
      endsAt: endsAt ?? startedAt + durationMinutes * 60000,
      testMode,
      protection: structuredClone(policy.protection),
      blockedKeywords: policy.keywordFilterEnabled
        ? [...policy.blockedKeywords]
        : [],
      strictNetworkGuard: policy.strictNetworkGuard,
      siteRules: sites.map(siteRule),
      keywordPolicies: policy.keywordFilterEnabled
        ? [
            {
              ...ruleOptions(previewState, categoryId),
              words: [...policy.blockedKeywords],
            },
          ]
        : [],
      unlock: null,
    };
  });
  previewState.sessions.push(...additions);
  previewState.revision = (previewState.revision || 0) + 1;
  if (endsAt === undefined) {
    for (const id of categoryIds)
      previewState.categories.find((c) => c.id === id)!.durationMinutes =
        durationMinutes;
    for (const id of siteIds)
      previewState.sites.find((s) => s.id === id)!.durationMinutes =
        durationMinutes;
    for (const id of appIds)
      previewState.apps.find((a) => a.id === id)!.durationMinutes =
        durationMinutes;
    previewState.settings.durationUsage[String(durationMinutes)] =
      (previewState.settings.durationUsage[String(durationMinutes)] || 0) + 1;
  }
  return persistPreview(previewState);
}
export async function beginUnlock(sessionId: string): Promise<UnlockProgress> {
  if (desktop) return invoke('begin_unlock', { sessionId });
  const s = previewState.sessions.find((s) => s.id === sessionId);
  if (!s) throw new Error('This timer has finished.');
  s.unlock ??= {
    step: 0,
    total: s.testMode ? 0 : s.protection.steps,
    readyAt: Date.now() + (s.testMode ? 0 : s.protection.waitMinutes * 60000),
  };
  persistPreview(previewState);
  return { ...s.unlock };
}
export async function advanceUnlock(
  sessionId: string,
): Promise<UnlockProgress> {
  if (desktop) return invoke('advance_unlock', { sessionId });
  const p = previewState.sessions.find((s) => s.id === sessionId)?.unlock;
  if (!p || Date.now() < p.readyAt)
    throw new Error('Let the waiting timer finish first.');
  p.step = Math.min(p.total, p.step + 1);
  persistPreview(previewState);
  return { ...p };
}
export async function finishUnlock(
  phrase: string,
  sessionId: string,
): Promise<AppState> {
  if (desktop) return invoke('finish_unlock', { phrase, sessionId });
  expirePreview();
  const s = previewState.sessions.find((s) => s.id === sessionId);
  if (!s) return structuredClone(previewState);
  const p = s.unlock;
  if (!s.testMode && s.strictNetworkGuard)
    throw new Error('Strict timers cannot end early.');
  if (
    !s.testMode &&
    (!p ||
      Date.now() < p.readyAt ||
      p.step < p.total ||
      (s.protection.phraseEnabled && phrase !== s.protection.phrase))
  )
    throw new Error('Complete the unlock steps first.');
  logSession(sessionId, false);
  return persistPreview(previewState);
}
export async function bridgeStatus(): Promise<{
  connected: boolean;
  extensionIds?: string[];
  browser?: string;
  pluginWarnings?: string[];
  lastSeen: number;
  error?: string;
  hostVersion?: string;
  extensionVersion?: string;
  desktopVersion?: string;
  expectedDomains?: number;
  appliedDomains?: number;
  domainRules?: number;
  keywordRules?: number;
  warnings?: string[];
  coverageVerified?: boolean;
}> {
  return desktop ? invoke('bridge_status') : { connected: false, lastSeen: 0 };
}
export async function installBridge(extensionId: string): Promise<string> {
  return invoke('install_bridge', { extensionId });
}
export type StartupPreferences = {
  supported: boolean;
  startWithWindows: boolean;
  autoUpdate: boolean;
  message: string;
};
export async function startupPreferences(): Promise<StartupPreferences> {
  return desktop
    ? invoke('startup_preferences')
    : { supported: false, startWithWindows: true, autoUpdate: true, message: '' };
}
export async function saveStartupPreferences(
  startWithWindows: boolean,
  autoUpdate: boolean,
): Promise<StartupPreferences> {
  return invoke('save_startup_preferences', { startWithWindows, autoUpdate });
}
export async function pickApplication(): Promise<string | null> {
  return desktop ? invoke('pick_application') : null;
}
export async function hideToTray() {
  if (desktop) await invoke('hide_to_tray');
}
export type RuntimeStatus = {
  tray: boolean;
  tooltip: string;
  blockedApps: number;
  guardErrors: string[];
};
export async function runtimeStatus(): Promise<RuntimeStatus> {
  return desktop
    ? invoke('runtime_status')
    : { tray: false, tooltip: 'Desktop only', blockedApps: 0, guardErrors: [] };
}
export async function runningApplications(
  apps: Application[],
): Promise<Application[]> {
  if (!desktop || !apps.length) return [];
  await saveQueue;
  const ids = new Set(
    await invoke<string[]>('running_applications', {
      appIds: apps.map((app) => app.id),
    }),
  );
  return apps.filter((app) => ids.has(app.id));
}
export type ExtensionBundle = { path: string; version: string };
export async function prepareExtension(): Promise<ExtensionBundle> {
  if (!desktop)
    throw new Error('Open the desktop app to prepare the extension.');
  return invoke('prepare_extension');
}
export async function openExtensionFolder() {
  return invoke('open_extension_folder');
}
export type NetworkGuardStatus = {
  installed: boolean;
  running: boolean;
  blocked: boolean;
  lockedUntil: number;
  updatedAt: number;
  error: string;
  dataPath: string;
};
export async function networkGuardStatus(): Promise<NetworkGuardStatus> {
  return desktop
    ? invoke('network_guard_status')
    : {
        installed: false,
        running: false,
        blocked: false,
        lockedUntil: 0,
        updatedAt: 0,
        error: '',
        dataPath: '',
      };
}
export async function installNetworkGuard(): Promise<void> {
  return invoke('install_network_guard');
}

export type BackupInfo = {
  id: string;
  createdAt: number;
  reason: string;
  sites: number;
  categories: number;
  schedules: number;
  bytes: number;
};
type PreviewBackup = BackupInfo & { state: AppState };
function readPreviewBackups(): PreviewBackup[] {
  try {
    return JSON.parse(localStorage.getItem('lockin-backups-v1') || '[]');
  } catch {
    return [];
  }
}
function storePreviewBackup(state: AppState, reason: string): BackupInfo {
  const copy = structuredClone(state),
    record = {
      id: uid(),
      createdAt: Date.now(),
      reason,
      sites: state.sites.length,
      categories: state.categories.length,
      schedules: state.schedules.length,
      bytes: JSON.stringify(copy).length,
      state: copy,
    };
  localStorage.setItem(
    'lockin-backups-v1',
    JSON.stringify([record, ...readPreviewBackups()].slice(0, 30)),
  );
  return record;
}
export async function listBackups(): Promise<BackupInfo[]> {
  return desktop
    ? invoke('list_backups')
    : readPreviewBackups().map(({ state, ...info }) => info);
}
export async function createBackup(): Promise<BackupInfo> {
  return desktop
    ? invoke('create_backup')
    : storePreviewBackup(previewState, 'Manual snapshot');
}
function protectRestore(next: AppState) {
  for (const id of new Set(
    previewState.categories.flatMap((c) =>
      (c.plugins || []).map((p) => p.pluginId),
    ),
  ))
    if (
      pluginLocked(previewState, id) &&
      JSON.stringify(next.settings.pluginSettings[id]) !==
        JSON.stringify(previewState.settings.pluginSettings[id])
    )
      throw Error(
        'Global plugin settings stay protected until assigned category locks end.',
      );
  const now = new Date();
  const regular = previewState.sessions.some(
    (s) => !s.testMode && s.endsAt > Date.now(),
  );
  const schedules = previewState.settings.testMode
    ? []
    : previewState.schedules.filter((s) => scheduleActive(s, now));
  if (
    (regular || schedules.length) &&
    JSON.stringify(next.settings.ruleDefaults) !==
      JSON.stringify(previewState.settings.ruleDefaults)
  )
    throw new Error('Active matching rules must be preserved.');
  for (const c of previewState.categories)
    if (categoryPolicyLocked(previewState, c.id)) {
      if (
        !next.categories.some((n) => n.id === c.id) ||
        JSON.stringify(
          next.categories.find((x) => x.id === c.id)?.plugins || [],
        ) !== JSON.stringify(c.plugins || []) ||
        JSON.stringify(categoryPolicy(next, c.id)) !==
          JSON.stringify(categoryPolicy(previewState, c.id))
      )
        throw new Error(
          'This restore would change a protected category. Wait for its locks to finish.',
        );
    }
  for (const schedule of schedules)
    if (
      !next.schedules.some(
        (s) => JSON.stringify(s) === JSON.stringify(schedule),
      )
    )
      throw new Error('This restore would change an active schedule.');
  for (const old of previewState.sites)
    if (
      schedules.some((s) =>
        scheduledSites(previewState, s).some((x) => x.id === old.id),
      )
    ) {
      const site = next.sites.find((n) => n.id === old.id);
      if (
        !site ||
        site.domain !== old.domain ||
        site.categoryId !== old.categoryId ||
        !!site.categoryDisabled !== !!old.categoryDisabled ||
        JSON.stringify(site.paths || []) !== JSON.stringify(old.paths || []) ||
        JSON.stringify(site.exceptions || []) !==
          JSON.stringify(old.exceptions || [])
      )
        throw new Error(
          'This restore would change website coverage in an active schedule.',
        );
    }
  for (const old of previewState.apps)
    if (
      schedules.some((s) =>
        scheduledApps(previewState, s).some((x) => x.id === old.id),
      ) &&
      !next.apps.some(
        (app) =>
          app.id === old.id &&
          app.path === old.path &&
          !!app.categoryDisabled === !!old.categoryDisabled &&
          app.categoryId === old.categoryId,
      )
    )
      throw new Error(
        'An active schedule keeps this application in its protected category until its end time.',
      );
  for (const domain of blockedDomains(previewState))
    if (!blockedDomains(next).has(domain))
      throw new Error('This restore would remove active website protection.');
}
function skipNewOccurrences(next: AppState, skipCurrent: boolean) {
  if (!skipCurrent) return;
  const now = new Date();
  for (const schedule of next.schedules)
    if (
      scheduleActive(schedule, now) &&
      !previewState.schedules.some(
        (old) =>
          scheduleActive(old, now) &&
          JSON.stringify(old) === JSON.stringify(schedule),
      )
    )
      schedule.skipUntil = scheduleOccurrenceEnd(schedule, now);
}
export async function previewBackup(id: string): Promise<AppState> {
  if (desktop) return invoke('preview_backup', { id });
  const backup = readPreviewBackups().find((b) => b.id === id);
  if (!backup) throw new Error('Backup not found.');
  return importedState(JSON.stringify(backup.state), previewState);
}
export async function restoreBackup(
  id: string,
  skipCurrent = true,
): Promise<AppState> {
  if (desktop) return invoke('restore_backup', { id, skipCurrent });
  const backup = readPreviewBackups().find((b) => b.id === id);
  if (!backup) throw new Error('Backup not found.');
  const next = importedState(JSON.stringify(backup.state), previewState);
  skipNewOccurrences(next, skipCurrent);
  protectRestore(next);
  storePreviewBackup(previewState, 'Before restore');
  return saveState(next);
}
export async function applyImport(
  contents: string,
  skipCurrent = true,
): Promise<AppState> {
  if (desktop) return invoke('apply_import', { contents, skipCurrent });
  const next = importedState(contents, previewState);
  skipNewOccurrences(next, skipCurrent);
  protectRestore(next);
  storePreviewBackup(previewState, 'Before import');
  return saveState(next);
}
export async function pickImport(): Promise<string | null> {
  return desktop ? invoke('pick_import') : null;
}
export async function exportConfiguration(
  state: AppState,
): Promise<string | null> {
  if (desktop) return invoke('export_configuration');
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(configuration(state), null, 2)], {
      type: 'application/json',
    }),
  );
  const a = document.createElement('a');
  a.href = url;
  a.download = 'LockIN-configuration.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return a.download;
}
export async function startProfile(
  profileId: string,
  testMode: boolean,
  entries?: import('./model').FocusProfile['entries'],
): Promise<AppState> {
  await saveQueue;
  if (desktop) return invoke('start_profile', { profileId, testMode, entries });
  const original = structuredClone(previewState);
  const profile = entries
    ? { entries }
    : previewState.profiles.find((p) => p.id === profileId);
  if (!profile) throw new Error('Profile not found.');
  try {
    let started = 0;
    for (const entry of profile.entries)
      if (
        !previewState.sessions.some(
          (s) =>
            s.categoryIds?.includes(entry.categoryId) && s.endsAt > Date.now(),
        )
      ) {
        await startSession(
          [],
          entry.durationMinutes,
          testMode,
          [],
          [entry.categoryId],
        );
        started++;
      }
    if (!started) throw new Error('Every category already has a timer.');
    return structuredClone(previewState);
  } catch (e) {
    persistPreview(original);
    throw e;
  }
}
export type Probe = { id: string; port: number; startedAt: number };
export type ProtectionTest = {
  id: string;
  finishedAt: number;
  passed: boolean;
  controlReached: boolean;
  blockedRequestDenied: boolean;
  persistentRulesMatch: boolean;
  explanation: string;
};
export async function testProtection(): Promise<Probe> {
  if (!desktop)
    throw new Error(
      'Use the desktop app with the paired Chrome companion to test actual blocking.',
    );
  return invoke('test_protection');
}
export async function protectionTestStatus(): Promise<ProtectionTest | null> {
  return desktop ? invoke('protection_test_status') : null;
}

export type ComponentUpdate = {
  id: string;
  status: string;
  startedAt: number;
  targetVersion: string;
  previousVersion: string;
  testId: string;
  message: string;
  backupPath: string;
};
export type DesktopRelease = {
  available: boolean;
  portable: boolean;
  currentVersion: string;
  latestVersion: string;
  notes: string;
  url: string;
  assetUrl: string;
  assetName: string;
  sha256: string;
  bytes: number;
  message: string;
};
export type DownloadedUpdate = {
  version: string;
  path: string;
  sha256: string;
};
export async function startComponentUpdate(): Promise<ComponentUpdate> {
  if (!desktop)
    throw new Error('Open the desktop app to update and verify components.');
  return invoke('start_component_update');
}
export async function componentUpdateStatus(): Promise<ComponentUpdate | null> {
  return desktop ? invoke('component_update_status') : null;
}
export async function rollbackComponentUpdate(): Promise<ComponentUpdate> {
  return invoke('rollback_component_update');
}
export async function checkDesktopUpdate(): Promise<DesktopRelease> {
  if (!desktop)
    throw new Error('Open the desktop app to check GitHub Releases.');
  return invoke('check_desktop_update');
}
export async function downloadDesktopUpdate(): Promise<DownloadedUpdate> {
  return invoke('download_desktop_update');
}
export async function installDesktopUpdate(): Promise<void> {
  return invoke('install_desktop_update');
}

export async function listPlugins(): Promise<PluginPackage[]> {
  return desktop
    ? invoke('list_plugins')
    : JSON.parse(localStorage.getItem('lockin-preview-plugins') || '[]');
}
export async function pickPlugin(): Promise<string | null> {
  if (!desktop) throw Error('Open the desktop app to install plugins.');
  return invoke('pick_plugin');
}
export async function installPlugin(
  id?: string,
  path?: string,
): Promise<PluginPackage[]> {
  if (!desktop) throw Error('Open the desktop app to install plugins.');
  return invoke('install_plugin', { id: id || null, path: path || null });
}
export async function removePlugin(id: string): Promise<PluginPackage[]> {
  if (!desktop) throw Error('Open the desktop app to remove plugins.');
  return invoke('remove_plugin', { id });
}

export async function prepareFirefoxExtension(): Promise<ExtensionBundle> {
  return invoke('prepare_firefox_extension');
}
export async function openFirefoxFolder() {
  return invoke('open_firefox_folder');
}

export async function previewPluginFiles(pkg: PluginPackage) {
  const files: Record<string, Uint8Array> = {};
  for (const asset of pkg.assets.filter(
    (a) => a.name === 'model.json' || !a.name.toLowerCase().includes('license'),
  )) {
    let offset = 0;
    const parts: Uint8Array[] = [];
    for (;;) {
      const chunk = await invoke<{ data: string; next: number; done: boolean }>(
        'preview_plugin_asset',
        { id: pkg.id, version: pkg.version, name: asset.name, offset },
      );
      parts.push(Uint8Array.from(atob(chunk.data), (c) => c.charCodeAt(0)));
      if (chunk.done) break;
      if (chunk.next <= offset) throw Error('Invalid model transport.');
      offset = chunk.next;
    }
    const data = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
    let cursor = 0;
    for (const part of parts) {
      data.set(part, cursor);
      cursor += part.length;
    }
    files[asset.name] = data;
  }
  return files;
}
