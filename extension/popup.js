const chrome = globalThis.browser || globalThis.chrome;
import { activeSessions } from './rules.js';
import { appearance } from './appearance.js';
import { normalizeSiteAddress, siteAddressCovers } from './site-address.js';
import {
  scheduleActive,
  scheduleOccurrenceEnd,
  scheduleCategoryIds,
} from './schedules.js';
let currentDomain = '',
  currentName = '',
  categoriesKey = '';
const pendingCategories = new Set();
const tabReady = chrome.tabs
  .query({ active: true, lastFocusedWindow: true })
  .then((tabs) => {
    const tab = tabs[0];
    try {
      const url = new URL(tab?.url || '');
      if (!['http:', 'https:'].includes(url.protocol)) return;
      currentDomain = normalizeSiteAddress(url.href);
      currentName = (tab.title || currentDomain).slice(0, 60);
      document.getElementById('current-domain').textContent = currentDomain;
    } catch {}
  });
function render(data) {
  const theme = appearance(
    data.snapshot?.settings,
    matchMedia('(prefers-color-scheme: dark)').matches,
  );
  document.documentElement.style.setProperty('--accent', theme.accent);
  document.documentElement.style.setProperty('--on-accent', theme.contrast);
  document.documentElement.classList.toggle('light', theme.light);
  const connected =
    !!data.connected && Date.now() - (data.lastSync || 0) < 12000;
  const status = document.getElementById('status');
  status.classList.toggle('connected', connected);
  status.querySelector('b').textContent = connected
    ? 'Connected to your desktop'
    : 'Waiting for your desktop connection';
  const domains = data.blockedDomains || [];
  document.getElementById('count').textContent = domains.length;
  const list = document.getElementById('domains');
  list.replaceChildren();
  for (const domain of domains.slice(0, 8)) {
    const tag = document.createElement('span');
    tag.textContent = domain;
    list.appendChild(tag);
  }
  if (domains.length > 8) {
    const tag = document.createElement('span');
    tag.textContent = `+${domains.length - 8} more`;
    list.appendChild(tag);
  }
  const sessions = activeSessions(data.snapshot);
  const deadlines = [
    ...sessions,
    ...(data.snapshot?.schedules || [])
      .filter((s) => scheduleActive(s))
      .map((s) => ({
        endsAt: scheduleOccurrenceEnd(s),
        testMode: data.snapshot.settings.testMode,
      })),
  ];
  const session = deadlines.sort((a, b) => a.endsAt - b.endsAt)[0];
  const seconds = session
    ? Math.max(0, Math.ceil((session.endsAt - Date.now()) / 1000))
    : 0;
  document.getElementById('timer').textContent = session
    ? `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')} remaining${deadlines.length > 1 ? ` · ${deadlines.length} locks` : ''}${session.testMode ? ' · test mode' : ''}`
    : '';
  const error = document.getElementById('error');
  error.hidden = !data.error && !data.ruleWarnings;
  error.textContent = data.error || data.ruleWarnings || '';
  const reports = (data.pluginReports || []).filter(
    (r) => r.active && Date.now() - r.updatedAt < 90000,
  );
  const pluginStatus = document.getElementById('plugin-status');
  pluginStatus.hidden = !reports.length;
  pluginStatus.textContent = reports.length
    ? `Image Guard · ${reports.reduce((a, r) => a + (r.scanned || 0), 0)} checked · ${reports.reduce((a, r) => a + (r.covered || 0), 0)} covered${reports.some((r) => r.unreadable) ? ' · some images could not be analyzed' : ''}`
    : '';
  if (reports.length && !reports.some((r) => r.imageActive))
    pluginStatus.textContent =
      'Page plugins active · ' +
      [...new Set(reports.flatMap((r) => r.categories || []))].join(', ');
  const pluginError = reports.find((r) => r.unreadable && r.error)?.error;
  if (pluginError)
    pluginStatus.textContent += ' · ' + String(pluginError).slice(0, 140);
  const categories = data.snapshot?.categories || [];
  const sites = data.snapshot?.sites || [];
  const memberships = sites.filter(
    (s) => currentDomain && siteAddressCovers(currentDomain, s.domain),
  );
  document.getElementById('quick-membership').textContent = memberships.length
    ? 'Already in ' +
      [
        ...new Set(
          memberships.map(
            (s) =>
              categories.find((c) => c.id === s.categoryId)?.name ||
              'Unknown category',
          ),
        ),
      ].join(', ') +
      (memberships.some((s) => s.domain !== currentDomain)
        ? ' · covered by a broader address'
        : '')
    : '';
  const key = JSON.stringify([currentDomain, categories, sites, connected]);
  if (key !== categoriesKey) {
    categoriesKey = key;
    const container = document.getElementById('quick-categories');
    container.replaceChildren();
    for (const category of categories) {
      const button = document.createElement('button');
      const exists = sites.some(
        (s) => s.categoryId === category.id && s.domain === currentDomain,
      );
      button.textContent = category.name + (exists ? ' · Already added' : '');
      button.dataset.exists = String(exists);
      button.dataset.category = category.id;
      button.disabled =
        exists ||
        pendingCategories.has(category.id) ||
        !currentDomain ||
        !connected;
      button.addEventListener('click', async () => {
        button.disabled = true;
        pendingCategories.add(category.id);
        const resultNode = document.getElementById('quick-result');
        resultNode.textContent = 'Adding to your space…';
        try {
          const result = await chrome.runtime.sendMessage({
            type: 'quick_add',
            domain: currentDomain,
            name: currentName,
            categoryId: category.id,
          });
          resultNode.textContent = result.ok
            ? `Added to ${category.name}. Active category locks apply immediately.`
            : result.error;
        } catch (error) {
          resultNode.textContent = String(error);
        } finally {
          pendingCategories.delete(category.id);
          await update();
        }
      });
      container.appendChild(button);
    }
  }
  for (const button of document.getElementById('quick-categories').children)
    button.disabled =
      button.dataset.exists === 'true' ||
      pendingCategories.has(button.dataset.category) ||
      !currentDomain ||
      !connected;
  document.getElementById('companion-version').textContent =
    `Companion ${chrome.runtime.getManifest().version} · Bridge ${data.desktopExtensionVersion || 'not connected'}`;
  document.getElementById('update-status').textContent = data.updateError || '';
  document.getElementById('update-companion').disabled =
    !connected ||
    !!(
      activeSessions(data.snapshot).some(
        (s) => s.strictNetworkGuard && !s.testMode,
      ) ||
      (!data.snapshot?.settings?.testMode &&
        data.snapshot?.schedules?.some(
          (s) =>
            scheduleActive(s) &&
            scheduleCategoryIds(data.snapshot, s).some(
              (id) =>
                (
                  data.snapshot.categories.find((c) => c.id === id)?.policy ||
                  data.snapshot.settings
                )?.strictNetworkGuard,
            ),
        ))
    );
}
const update = async () =>
  render(
    await chrome.storage.local.get([
      'connected',
      'lastSync',
      'blockedDomains',
      'snapshot',
      'error',
      'ruleWarnings',
      'updateError',
      'desktopExtensionVersion',
      'pluginReports',
    ]),
  );
chrome.storage.onChanged.addListener(update);
tabReady.then(update);
setInterval(update, 1000);
document.getElementById('reconnect').addEventListener('click', async () => {
  try {
    await chrome.runtime.sendMessage({ type: 'reconnect' });
    await update();
  } catch {
    chrome.runtime.reload();
  }
});
document
  .getElementById('update-companion')
  .addEventListener('click', async () => {
    document.getElementById('update-status').textContent =
      'Preparing the latest companion…';
    try {
      const result = await chrome.runtime.sendMessage({
        type: 'update_extension',
      });
      if (!result.ok)
        document.getElementById('update-status').textContent = result.error;
    } catch {
      document.getElementById('update-status').textContent =
        'The companion is restarting.';
      chrome.runtime.reload();
    }
  });

async function updateShortcut() {
  try {
    const command = (await chrome.commands.getAll()).find(
      (c) => c.name === '_execute_action',
    );
    document.getElementById('shortcut-value').textContent =
      command?.shortcut || 'Not assigned';
  } catch {
    document.getElementById('shortcut-value').textContent = 'Unavailable';
  }
}
document.getElementById('edit-shortcut').addEventListener('click', () => {
  if (chrome.commands.openShortcutSettings)
    return chrome.commands.openShortcutSettings();
  return chrome.tabs.create({
    url: navigator.userAgent.includes('Edg/')
      ? 'edge://extensions/shortcuts'
      : 'chrome://extensions/shortcuts',
  });
});
updateShortcut();
window.addEventListener('focus', updateShortcut);
