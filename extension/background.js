import { activePluginConfigs } from './plugin-rules.js';
import {
  configurePlugins,
  receivePluginAsset,
  disconnectPlugins,
  handlePluginRequest,
  pluginReports,
} from './plugin-host.js';
const chrome = globalThis.browser || globalThis.chrome;
const isFirefox =
  !!chrome.runtime.getManifest().browser_specific_settings?.gecko;
import {
  getBlockedDomains,
  getSiteRules,
  makeSiteRules,
  coverageFingerprint,
  nextBoundary,
  supportedKeywordRules,
  matchedKeyword,
  keywordEntries,
} from './rules.js';
import { siteAddressMatchesUrl } from './site-address.js';
import { focusTracker } from './focus-tracker.js';
import { appearance } from './appearance.js';
import {
  compareVersions,
  bridgeCompatibilityError,
  updateCompatibilityError,
} from './bridge-health.js';

let port = null,
  snapshot = null,
  reconnectTimer,
  heartbeatTimer,
  applied = false;
let queue = Promise.resolve();
let connectionEpoch = 0;
let lastAppearance = '';
const pendingAdds = new Map();
let updateCheckAt = 0;
let desktopVersion = '';
let appliedReport = null;
let appliedSignature = '';
let keywordPlan = null;
let lastSnapshotText = '';
const regexSupport = new Map();
const bootedAt = Date.now();
let resumeConnectionAt = 0;
let initialization;
let nativeReplyAt = 0;
let failures = 0;
const focus = focusTracker(chrome, () => snapshot);
const pendingProbes = new Set();
const pluginTabs = new Set();
const focusTabs = new Set();
function legacyScanner(tabId) {
  pluginReports.set(`${tabId}:legacy`, {
    active: true,
    legacy: true,
    updatedAt: Date.now(),
    tabId,
    unreadable: 1,
    error: 'Reload this open page to activate the updated image scanner.',
  });
  void chrome.storage.local.set({ pluginReports: [...pluginReports.values()] });
}
async function ensurePluginTabs(state) {
  const configs = activePluginConfigs(state);
  if (!configs.length) return;
  const needsFocus = configs.some(
    (c) => c.package?.runtime === 'focus-tools-v1',
  );
  for (const tab of await chrome.tabs.query({})) {
    if (!tab.id || !/^https?:/.test(tab.url || '')) continue;
    if (needsFocus && !focusTabs.has(tab.id)) {
      focusTabs.add(tab.id);
      try {
        const response = await chrome.tabs
          .sendMessage(tab.id, { type: 'focus_ping' }, { frameId: 0 })
          .catch(() => null);
        if (!response?.ready) {
          await chrome.scripting.insertCSS({
            target: { tabId: tab.id },
            files: ['focus-content.css'],
          });
          await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            files: ['focus-content.js'],
          });
        }
      } catch {
        focusTabs.delete(tab.id);
      }
    }
    if (
      pluginTabs.has(tab.id) ||
      configs.every((c) => c.runtime === 'focus-tools-v1')
    )
      continue;
    pluginTabs.add(tab.id);
    try {
      const response = await chrome.tabs.sendMessage(tab.id, {
        type: 'plugin_ping',
      });
      if (response?.alive) {
        if (response.runtimeVersion !== chrome.runtime.getManifest().version)
          legacyScanner(tab.id);
        continue;
      }
    } catch {}
    try {
      await chrome.scripting.insertCSS({
        target: { tabId: tab.id, allFrames: true },
        files: ['content.css'],
      });
      await chrome.scripting.executeScript({
        target: { tabId: tab.id, allFrames: true },
        files: ['content.js'],
      });
      const ready = await chrome.tabs
        .sendMessage(tab.id, { type: 'plugin_ping' })
        .catch(() => null);
      if (ready?.runtimeVersion !== chrome.runtime.getManifest().version)
        legacyScanner(tab.id);
    } catch {
      pluginTabs.delete(tab.id);
    }
  }
}
chrome.tabs.onRemoved.addListener((id) => {
  pluginTabs.delete(id);
  focusTabs.delete(id);
  focus.remove(id);
  for (const [key, r] of pluginReports)
    if (r.tabId === id) pluginReports.delete(key);
});
configurePlugins((message) => {
  if (!port) throw Error('Open LockIN to load the image model.');
  port.postMessage(message);
});
function signature(rules) {
  return rules
    .map((r) =>
      JSON.stringify([
        r.condition.requestDomains || [],
        r.condition.initiatorDomains || [],
        r.condition.regexFilter || '',
        !!r.condition.isUrlFilterCaseSensitive,
        r.action.type,
        r.priority,
        r.condition.resourceTypes || [],
      ]),
    )
    .sort()
    .join('|');
}

async function applyState(state, connected) {
  snapshot = state;
  const domains = getBlockedDomains(state);
  const rules = await chrome.declarativeNetRequest.getDynamicRules();
  const keywordKey = JSON.stringify(keywordEntries(state));
  if (keywordPlan?.key !== keywordKey) {
    const result = await supportedKeywordRules(state, async (regex) => {
      if (regexSupport.has(regex)) return regexSupport.get(regex);
      const { isSupported } =
        await chrome.declarativeNetRequest.isRegexSupported({
          regex,
          isCaseSensitive: false,
        });
      regexSupport.set(regex, isSupported);
      if (regexSupport.size > 1024)
        regexSupport.delete(regexSupport.keys().next().value);
      return isSupported;
    });
    keywordPlan = { key: keywordKey, ...result };
  }
  const keywords = keywordPlan;
  const domainRules = makeSiteRules(getSiteRules(state));
  const nextRules = [...domainRules, ...keywords.rules];
  const changed = signature(rules) !== signature(nextRules);
  if (changed) {
    const previous = new Set([
      ...rules.flatMap((r) => r.condition.requestDomains || []),
      ...(appliedReport?.domains || []),
    ]);
    await chrome.declarativeNetRequest.updateDynamicRules({
      removeRuleIds: rules.map((r) => r.id),
      addRules: nextRules,
    });
    // Reload newly blocked tabs to terminate existing media and live connections.
    const newlyBlocked = domains.filter((d) => !previous.has(d));
    if (newlyBlocked.length) {
      const tabs = await chrome.tabs.query({});
      for (const tab of tabs) {
        try {
          const url = new URL(tab.url || '');
          if (tab.id && newlyBlocked.some((d) => siteAddressMatchesUrl(url, d)))
            await chrome.tabs.reload(tab.id, { bypassCache: true });
        } catch {
          /* A tab can disappear during a reload. */
        }
      }
    }
  }
  const installed = await chrome.declarativeNetRequest.getDynamicRules();
  if (signature(installed) !== signature(nextRules))
    throw new Error(
      'Chrome did not install the expected protection rules. Reconnect and test protection.',
    );
  appliedSignature = signature(nextRules);
  appliedReport = {
    browser: isFirefox ? 'firefox' : 'chrome',
    fingerprint: coverageFingerprint(state),
    domains,
    domainRules: domainRules.length,
    keywordRules: keywords.rules.length,
    warnings: keywords.warnings,
    rulesVerified: true,
  };
  const next = nextBoundary(state);
  await chrome.alarms.clear('boundary');
  if (next)
    await chrome.alarms.create('boundary', {
      when: Math.max(Date.now() + 100, next),
    });
  await chrome.action.setBadgeText({
    text: domains.length ? String(domains.length) : '',
  });
  const colors = appearance(state.settings);
  await chrome.action.setBadgeBackgroundColor({ color: colors.accent });
  await chrome.action.setBadgeTextColor({ color: colors.contrast });
  if (lastAppearance !== colors.accent) {
    const canvas = new OffscreenCanvas(32, 32),
      context = canvas.getContext('2d');
    context.fillStyle = colors.accent;
    context.beginPath();
    context.roundRect(0, 0, 32, 32, 8);
    context.fill();
    context.fillStyle = colors.contrast;
    context.fillRect(8, 8, 4, 16);
    context.fillRect(8, 20, 15, 4);
    context.fillRect(18, 8, 7, 4);
    context.fillRect(21, 8, 4, 8);
    await chrome.action.setIcon({
      imageData: context.getImageData(0, 0, 32, 32),
    });
    lastAppearance = colors.accent;
  }
  const snapshotText = JSON.stringify(state);
  await chrome.storage.local.set({
    ...(snapshotText !== lastSnapshotText ? { snapshot: state } : {}),
    blockedDomains: domains,
    connected,
    lastSync: connected
      ? Date.now()
      : (await chrome.storage.local.get('lastSync')).lastSync || 0,
    error: '',
    ruleReport: appliedReport,
    ruleWarnings: keywords.warnings.length
      ? 'Some longer keywords exceed Chrome’s encoded-rule limit. Basic URL matching and decoded navigation filtering remain active. Website blocking is fully applied.'
      : '',
  });
  lastSnapshotText = snapshotText;
  applied = true;
  ensurePluginTabs(state).catch(() => {});
  if (changed) {
    const tabs = await chrome.tabs.query({});
    for (const tab of tabs)
      if (tab.id && matchedKeyword(tab.url, state))
        await blockKeywordTab(tab.id);
  }
}
async function blockKeywordTab(tabId) {
  await chrome.declarativeNetRequest.updateSessionRules({
    removeRuleIds: [900000 + tabId],
    addRules: [
      {
        id: 900000 + tabId,
        priority: 2000,
        action: { type: 'block' },
        condition: {
          tabIds: [tabId],
          urlFilter: '|http',
          resourceTypes: [
            'main_frame',
            'sub_frame',
            'xmlhttprequest',
            'script',
            'image',
            'media',
            'websocket',
            'other',
          ],
        },
      },
    ],
  });
  try {
    await chrome.tabs.update(tabId, {
      url: chrome.runtime.getURL('blocked.html'),
    });
  } catch {}
  setTimeout(
    () =>
      chrome.declarativeNetRequest.updateSessionRules({
        removeRuleIds: [900000 + tabId],
      }),
    150,
  );
}
async function inspectNavigation(details) {
  if (
    details.frameId !== 0 ||
    details.url.startsWith(chrome.runtime.getURL(''))
  )
    return;
  if (matchedKeyword(details.url, snapshot))
    await blockKeywordTab(details.tabId);
  else
    await chrome.declarativeNetRequest.updateSessionRules({
      removeRuleIds: [900000 + details.tabId],
    });
}
chrome.webNavigation.onHistoryStateUpdated.addListener(inspectNavigation);
chrome.webNavigation.onHistoryStateUpdated.addListener((details) => {
  if (details.frameId === 0 && /^https?:/.test(details.url))
    void chrome.tabs
      .sendMessage(details.tabId, { type: 'focus_navigation' }, { frameId: 0 })
      .catch(() => {});
});
chrome.webNavigation.onReferenceFragmentUpdated.addListener(inspectNavigation);
chrome.webNavigation.onBeforeNavigate.addListener(inspectNavigation);
chrome.tabs.onRemoved.addListener((tabId) =>
  chrome.declarativeNetRequest.updateSessionRules({
    removeRuleIds: [900000 + tabId],
  }),
);
async function checkUpdate() {
  if (Date.now() - updateCheckAt < 10000) return;
  updateCheckAt = Date.now();
  try {
    const manifest = await (
      await fetch(chrome.runtime.getURL('manifest.json'), { cache: 'no-store' })
    ).json();
    const comparison = compareVersions(
      manifest.version,
      chrome.runtime.getManifest().version,
    );
    if (comparison === null || comparison < 0) {
      await chrome.storage.local.set({
        updateError:
          'An older desktop overwrote the managed companion files. Open the latest LockIN app and prepare the companion again. Automatic downgrade was blocked.',
      });
    } else if (comparison > 0) {
      await chrome.storage.local.set({ lastReload: Date.now() });
      chrome.runtime.reload();
    }
  } catch {}
}
async function runProbe(probe) {
  if (pendingProbes.has(probe.id)) return;
  pendingProbes.add(probe.id);
  const ids = [1900000000, 1900000001];
  let controlOk = false,
    blockedRequestDenied = false,
    persistentRulesMatch = false;
  const base = `http://127.0.0.1:${probe.port}`;
  try {
    const condition = (path) => ({
      requestDomains: ['127.0.0.1'],
      regexFilter: `^http://127\\.0\\.0\\.1:${probe.port}/${path}/${probe.id}$`,
      resourceTypes: ['xmlhttprequest'],
    });
    await chrome.declarativeNetRequest.updateSessionRules({
      removeRuleIds: ids,
      addRules: [
        {
          id: ids[0],
          priority: 4000,
          action: { type: 'allow' },
          condition: condition('control'),
        },
        {
          id: ids[1],
          priority: 4001,
          action: { type: 'block' },
          condition: condition('blocked'),
        },
      ],
    });
    controlOk = (
      await fetch(`${base}/control/${probe.id}`, {
        cache: 'no-store',
        signal: AbortSignal.timeout(4000),
      })
    ).ok;
    try {
      await fetch(`${base}/blocked/${probe.id}`, {
        cache: 'no-store',
        signal: AbortSignal.timeout(4000),
      });
    } catch {
      blockedRequestDenied = true;
    }
    persistentRulesMatch =
      signature(await chrome.declarativeNetRequest.getDynamicRules()) ===
      appliedSignature;
  } catch {
  } finally {
    await chrome.declarativeNetRequest.updateSessionRules({
      removeRuleIds: ids,
    });
    port?.postMessage({
      type: 'protection_test_result',
      id: probe.id,
      controlOk,
      blockedRequestDenied,
      persistentRulesMatch,
    });
  }
}
function enqueue(state, connected) {
  queue = queue
    .catch(() => {})
    .then(() => applyState(state, connected))
    .catch(async (error) => {
      applied = false;
      await chrome.storage.local.set({
        error: String(error),
        connected: false,
      });
    });
  return queue;
}
function requestSync() {
  try {
    port?.postMessage({
      type: 'sync',
      applied,
      supportsSessions: true,
      extensionVersion: chrome.runtime.getManifest().version,
      protocolVersion: 5,
      report: appliedReport
        ? {
            ...appliedReport,
            pluginWarnings: [
              ...new Set([
                ...activePluginConfigs(snapshot)
                  .filter((c) => c.runtime === 'nsfw-image-v1' && !c.package)
                  .map(
                    (c) =>
                      `Install ${c.pluginId} in Plugins to activate image filtering.`,
                  ),
                ...[...pluginReports.values()]
                  .filter(
                    (r) =>
                      r.active &&
                      r.unreadable &&
                      (r.legacy || Date.now() - r.updatedAt < 15000),
                  )
                  .map((r) => r.error || 'Some images could not be analyzed.'),
              ]),
            ].slice(0, 20),
          }
        : null,
    });
  } catch {
    disconnect();
  }
}
function disconnect(reason = '') {
  const previous = port;
  connectionEpoch++;
  port = null;
  try {
    previous?.disconnect();
  } catch {}
  disconnectPlugins();
  desktopVersion = '';
  applied = false;
  clearInterval(heartbeatTimer);
  chrome.storage.local.set({
    connected: false,
    error: reason,
  });
  clearTimeout(reconnectTimer);
  failures++;
  void checkUpdate();
  reconnectTimer = setTimeout(
    connect,
    Math.max(Math.min(1000 * failures, 5000), resumeConnectionAt - Date.now()),
  );
}
function connect() {
  clearTimeout(reconnectTimer);
  if (resumeConnectionAt > Date.now()) {
    reconnectTimer = setTimeout(connect, resumeConnectionAt - Date.now());
    return;
  }
  if (port) {
    const replyAge = Date.now() - nativeReplyAt;
    if (replyAge < 0 || replyAge > 9000) {
      disconnect(
        'The desktop bridge stopped responding. Reconnecting automatically…',
      );
    } else requestSync();
    return;
  }
  const epoch = ++connectionEpoch;
  try {
    const current = chrome.runtime.connectNative('com.lockin.bridge');
    port = current;
    nativeReplyAt = Date.now();
    current.onMessage.addListener((message) => {
      if (epoch !== connectionEpoch) return;
      nativeReplyAt = Date.now();
      if (receivePluginAsset(message)) return;
      if (message.type === 'state' && message.state?.version === 1) {
        message.state.pluginPackages = message.plugins || [];
        desktopVersion = message.extensionVersion || '';
        const compatibilityError = bridgeCompatibilityError(message);
        if (compatibilityError) {
          applied = false;
          chrome.storage.local.set({
            connected: false,
            desktopExtensionVersion: desktopVersion,
            error: compatibilityError,
          });
          disconnect(compatibilityError);
          return;
        }
        if (message.desktopInstall)
          current.postMessage({ type: 'prepare_desktop_install' });
        failures = 0;
        handleComponentUpdate(message.update)
          .catch(() => false)
          .then((reloading) => {
            if (!reloading && epoch === connectionEpoch && port === current)
              enqueue(message.state, true).then(() => {
                if (message.test && applied) runProbe(message.test);
              });
          });
        checkUpdate();
        chrome.storage.local.set({
          desktopExtensionVersion: message.extensionVersion || '',
        });
      } else if (message.type === 'reconnect_required') {
        disconnect(message.error);
      } else if (message.type === 'test_started') {
        if (applied) runProbe(message.probe);
      } else if (message.type === 'desktop_install_ready') {
        resumeConnectionAt = Date.now() + 15000;
        chrome.storage.local.set({ resumeConnectionAt });
        disconnect();
      } else if (message.type === 'quick_add_result') {
        requestSync();
        const resolve = pendingAdds.get(message.requestId);
        if (resolve) {
          pendingAdds.delete(message.requestId);
          resolve(message.result);
        }
      } else if (message.type === 'extension_updated') {
        const downgradeError = updateCompatibilityError(
          message.bundle.version,
          chrome.runtime.getManifest().version,
        );
        if (downgradeError) {
          chrome.storage.local.set({ updateError: downgradeError });
          return;
        }
        fetch(chrome.runtime.getURL('manifest.json'), { cache: 'no-store' })
          .then((r) => r.json())
          .then((manifest) => {
            if (manifest.version === message.bundle.version) {
              chrome.storage.local
                .set({ updateError: '' })
                .then(() => chrome.runtime.reload());
            } else
              chrome.storage.local.set({
                updateError: `Load the managed folder once: ${message.bundle.path}. Then pair its ID in the desktop app.`,
              });
          });
      } else if (message.type === 'extension_update_error') {
        chrome.storage.local.set({ updateError: message.error });
      } else if (message.type === 'error') {
        applied = false;
        chrome.storage.local.set({ error: message.error, connected: false });
      }
    });
    current.onDisconnect.addListener(() => {
      const reason = chrome.runtime.lastError?.message;
      if (epoch === connectionEpoch) {
        disconnect(
          reason
            ? `Native bridge unavailable: ${reason} Retrying automatically…`
            : '',
        );
      }
    });
    requestSync();
    clearInterval(heartbeatTimer);
    heartbeatTimer = setInterval(connect, 2000);
  } catch {
    disconnect();
  }
}
function initialize() {
  initialization ??= restoreConnection().catch((error) => {
    initialization = undefined;
    return chrome.storage.local.set({ connected: false, error: String(error) });
  });
  return initialization;
}
async function restoreConnection() {
  // Create the wake-up alarm before restoring state, so a failed startup can retry.
  await chrome.alarms.create('reconcile', { periodInMinutes: 0.5 });
  const saved = await chrome.storage.local.get([
    'snapshot',
    'resumeConnectionAt',
  ]);
  resumeConnectionAt = Math.min(
    Number(saved.resumeConnectionAt) || 0,
    Date.now() + 15000,
  );
  snapshot = saved.snapshot || null;
  await chrome.storage.local.set({ connected: false });
  if (snapshot) void enqueue(snapshot, false);
  connect();
  void checkUpdate();
}
async function handleComponentUpdate(update) {
  if (!update || isFirefox) return false;
  const rollback = update.status === 'rolled-back';
  if (
    !rollback &&
    (update.status !== 'checking' || update.startedAt <= bootedAt)
  )
    return false;
  const key = update.id + (rollback ? ':rollback' : ':apply');
  const stored = await chrome.storage.local.get('componentReload');
  if (stored.componentReload === key) return false;
  await chrome.storage.local.set({ componentReload: key });
  chrome.runtime.reload();
  return true;
}
chrome.alarms.onAlarm.addListener(async () => {
  await initialize();
  connect();
  if (snapshot)
    await enqueue(snapshot, !!port && Date.now() - nativeReplyAt < 9000);
});
chrome.runtime.onStartup.addListener(() => {
  void initialize().then(connect);
});
// Opening Chrome can reuse a background browser process without firing onStartup.
chrome.windows.onCreated.addListener(() => {
  void initialize().then(connect);
});
chrome.windows.onFocusChanged.addListener((windowId) => {
  if (windowId !== chrome.windows.WINDOW_ID_NONE)
    void initialize().then(connect);
});
chrome.runtime.onMessage.addListener((message, _sender, respond) => {
  if (focus.message(message, _sender, respond)) return true;
  if (handlePluginRequest(message, _sender, respond, snapshot, !!port))
    return true;
  if (message.type === 'quick_add') {
    if (!port) {
      respond({ ok: false, error: 'Connect the LockIN desktop app first.' });
      return;
    }
    const requestId = crypto.randomUUID();
    let finished = false;
    pendingAdds.set(requestId, (result) => {
      if (!finished) {
        finished = true;
        respond(result);
      }
    });
    try {
      port.postMessage({
        type: 'quick_add',
        requestId,
        domain: message.domain,
        name: message.name,
        categoryId: message.categoryId,
      });
    } catch {
      pendingAdds.delete(requestId);
      respond({ ok: false, error: 'The desktop connection is unavailable.' });
      return;
    }
    setTimeout(() => {
      pendingAdds.delete(requestId);
      if (!finished) {
        finished = true;
        respond({ ok: false, error: 'Open LockIN and try again.' });
      }
    }, 7000);
    return true;
  }
  if (message.type === 'update_extension') {
    if (port) {
      if (isFirefox) {
        respond({
          ok: false,
          error:
            'Use the Firefox package prepared by the desktop app. Signed Firefox releases update through Firefox; temporary add-ons must be reloaded in about:debugging.',
        });
        return;
      }
      const updateError = updateCompatibilityError(
        desktopVersion,
        chrome.runtime.getManifest().version,
      );
      if (updateError) {
        chrome.storage.local.set({ updateError });
        respond({ ok: false, error: updateError });
        return;
      }
      port.postMessage({
        type: 'update_extension',
        browser: isFirefox ? 'firefox' : 'chrome',
      });
      respond({ ok: true });
    } else respond({ ok: false, error: 'Connect the desktop app to update.' });
    return;
  }
  if (message.type === 'test_protection') {
    if (port) {
      port.postMessage({ type: 'begin_test' });
      respond({ ok: true });
    } else respond({ ok: false, error: 'Connect the desktop app first.' });
    return;
  }
  if (message.type === 'reconnect') {
    disconnect();
    void initialize().then(connect);
    respond({ ok: true });
  }
});
chrome.runtime.onInstalled.addListener(() => {
  void initialize().then(connect);
  chrome.contextMenus.removeAll(() =>
    chrome.contextMenus.create({
      id: 'lockin-add',
      title: 'Add this website to LockIN',
      contexts: ['page'],
    }),
  );
});
chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId === 'lockin-add' && tab?.id) {
    await chrome.action.openPopup();
  }
});
void initialize();
