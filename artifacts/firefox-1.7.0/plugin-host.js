import { activePluginConfigs } from './plugin-rules.js';
const api = globalThis.browser || globalThis.chrome;
let sendNative = null;
const pending = new Map(),
  loads = new Map();
export const pluginReports = new Map();
export function configurePlugins(send) {
  sendNative = send;
}
export function receivePluginAsset(message) {
  if (message.type !== 'plugin_asset_result') return false;
  const entry = pending.get(message.requestId);
  if (entry) {
    pending.delete(message.requestId);
    clearTimeout(entry.timer);
    message.error
      ? entry.reject(Error(message.error))
      : entry.resolve(message.asset);
  }
  return true;
}
export function disconnectPlugins() {
  for (const entry of pending.values()) {
    clearTimeout(entry.timer);
    entry.reject(
      Error('The desktop connection closed while loading the plugin.'),
    );
  }
  pending.clear();
}
function chunk(pkg, name, offset) {
  return new Promise((resolve, reject) => {
    const requestId = crypto.randomUUID();
    const timer = setTimeout(() => {
      pending.delete(requestId);
      reject(Error('Open LockIN to load this plugin for the first time.'));
    }, 15000);
    pending.set(requestId, { resolve, reject, timer });
    try {
      sendNative({
        type: 'plugin_asset',
        requestId,
        id: pkg.id,
        version: pkg.version,
        name,
        offset,
      });
    } catch (error) {
      pending.delete(requestId);
      clearTimeout(timer);
      reject(error);
    }
  });
}
function database() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('lockin-plugin-models', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('assets');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}
async function cached(key, value) {
  const db = await database();
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(
        'assets',
        value === undefined ? 'readonly' : 'readwrite',
      );
      const req =
        value === undefined
          ? tx.objectStore('assets').get(key)
          : tx.objectStore('assets').put(value, key);
      let result;
      req.onsuccess = () => (result = req.result);
      tx.oncomplete = () => resolve(result);
      tx.onerror = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}
const hex = (bytes) =>
  [...new Uint8Array(bytes)]
    .map((n) => n.toString(16).padStart(2, '0'))
    .join('');
async function valid(bytes, asset) {
  return (
    bytes?.byteLength === asset.bytes &&
    hex(await crypto.subtle.digest('SHA-256', bytes)) ===
      asset.sha256.toLowerCase()
  );
}
function encode(bytes) {
  let text = '';
  for (let i = 0; i < bytes.length; i += 16384)
    text += String.fromCharCode(...bytes.subarray(i, i + 16384));
  return btoa(text);
}
async function asset(pkg, meta) {
  const key = `${pkg.id}/${pkg.version}/${meta.name}/${meta.sha256}`;
  if (loads.has(key)) return loads.get(key);
  const job = (async () => {
    let bytes = await cached(key);
    if (!(await valid(bytes, meta))) {
      bytes = new Uint8Array(meta.bytes);
      let offset = 0;
      while (offset < meta.bytes) {
        const part = await chunk(pkg, meta.name, offset);
        const data = Uint8Array.from(atob(part.data), (c) => c.charCodeAt(0));
        if (
          part.next !== offset + data.length ||
          part.next > meta.bytes ||
          !data.length
        )
          throw Error('The plugin download was interrupted.');
        bytes.set(data, offset);
        offset = part.next;
      }
      if (!(await valid(bytes, meta)))
        throw Error('The plugin model checksum does not match. Reinstall it.');
      await cached(key, bytes);
    }
    return encode(bytes);
  })();
  loads.set(key, job);
  try {
    return await job;
  } finally {
    loads.delete(key);
  }
}
async function model(pkg) {
  const files = {};
  for (const file of pkg.assets) files[file.name] = await asset(pkg, file);
  return { files, package: pkg };
}
async function image(url) {
  const parsed = new URL(url);
  if (!['https:', 'http:'].includes(parsed.protocol))
    throw Error('This image must be read inside its page.');
  const controller = new AbortController(),
    timer = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(parsed.href, {
      credentials: 'omit',
      signal: controller.signal,
      cache: 'force-cache',
    });
    if (!response.ok) throw Error('The image could not be read.');
    const reader = response.body.getReader();
    const parts = [];
    let length = 0;
    while (true) {
      const next = await reader.read();
      if (next.done) break;
      length += next.value.length;
      if (length > 12 * 1024 * 1024) {
        await reader.cancel();
        throw Error('The image is too large to scan.');
      }
      parts.push(next.value);
    }
    const bytes = new Uint8Array(length);
    let offset = 0;
    for (const part of parts) {
      bytes.set(part, offset);
      offset += part.length;
    }
    return {
      data: encode(bytes),
      mime: response.headers.get('content-type') || 'image/png',
    };
  } finally {
    clearTimeout(timer);
  }
}
export function handlePluginRequest(
  message,
  sender,
  respond,
  snapshot,
  connected = false,
) {
  if (
    ![
      'plugin_config',
      'plugin_model',
      'plugin_image',
      'plugin_report',
    ].includes(message.type)
  )
    return false;
  if (
    sender.id !== api.runtime.id ||
    !sender.tab ||
    !/^https?:/.test(sender.url || '')
  ) {
    respond({ error: 'Image plugins run on supported web pages only.' });
    return true;
  }
  if (message.type === 'plugin_config') {
    respond({ configs: activePluginConfigs(snapshot), connected });
    return true;
  }
  if (message.type === 'plugin_report') {
    if (message.report.runtimeVersion === api.runtime.getManifest().version)
      pluginReports.delete(`${sender.tab.id}:legacy`);
    pluginReports.set(`${sender.tab.id}:${sender.frameId || 0}`, {
      ...message.report,
      updatedAt: Date.now(),
      tabId: sender.tab.id,
    });
    api.storage.local.set({
      pluginReports: [...pluginReports.values()].filter(
        (r) => Date.now() - r.updatedAt < 90000,
      ),
    });
    respond({ ok: true });
    return true;
  }
  const configs = activePluginConfigs(snapshot);
  if (!configs.length) {
    respond({ error: 'No category image plugin is active.' });
    return true;
  }
  const promise =
    message.type === 'plugin_model'
      ? (() => {
          const config = configs.find(
            (c) =>
              c.package?.id === message.id &&
              c.package.version === message.version,
          );
          if (!config)
            return Promise.reject(
              Error('Install this plugin in LockIN before scanning images.'),
            );
          return model(config.package);
        })()
      : image(message.url);
  promise.then(
    (value) => respond(value),
    (error) => respond({ error: String(error.message || error) }),
  );
  return true;
}
