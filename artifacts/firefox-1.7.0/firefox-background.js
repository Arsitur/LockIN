"use strict";
(() => {
  // extension/image-settings.json
  var image_settings_default = {
    style: "strong",
    strength: 24,
    threshold: 0.65,
    hentaiEnabled: true,
    hentaiThreshold: 0.65,
    includeSuggestive: false,
    suggestiveThreshold: 0.9,
    scoreMode: "combined",
    scanImages: true,
    scanBackgrounds: true,
    scanPosters: false,
    scanScope: "viewport",
    viewportMargin: 240,
    minSize: 32,
    scanDelayMs: 40,
    pauseHidden: true,
    pendingBehavior: "show",
    failureBehavior: "show",
    cacheSize: 256,
    backend: "auto",
    excludedHosts: [],
    retrySeconds: 30,
    retryLimit: 2,
    enabled: true
  };

  // extension/schedules.js
  var minutes = (text) => /^([01]\d|2[0-3]):[0-5]\d$/.test(text || "") ? Number(text.slice(0, 2)) * 60 + Number(text.slice(3)) : NaN;
  function localTime(day, minute, latest = false) {
    const expected = new Date(
      Date.UTC(day.getFullYear(), day.getMonth(), day.getDate(), 0, minute)
    );
    let value = new Date(
      expected.getUTCFullYear(),
      expected.getUTCMonth(),
      expected.getUTCDate(),
      expected.getUTCHours(),
      expected.getUTCMinutes()
    );
    if (value.getHours() !== expected.getUTCHours() || value.getMinutes() !== expected.getUTCMinutes()) {
      for (let add = 1; add <= 180; add++) {
        const wall = new Date(expected.getTime() + add * 6e4), candidate = new Date(
          wall.getUTCFullYear(),
          wall.getUTCMonth(),
          wall.getUTCDate(),
          wall.getUTCHours(),
          wall.getUTCMinutes()
        );
        if (candidate.getHours() === wall.getUTCHours() && candidate.getMinutes() === wall.getUTCMinutes()) {
          value = candidate;
          break;
        }
      }
    }
    if (latest && value.getTimezoneOffset() !== new Date(value.getTime() + 180 * 6e4).getTimezoneOffset())
      for (let add = 1; add <= 180; add++) {
        const candidate = new Date(value.getTime() + add * 6e4);
        if (candidate.getDate() === value.getDate() && candidate.getHours() === value.getHours() && candidate.getMinutes() === value.getMinutes()) {
          value = candidate;
          break;
        }
      }
    return value;
  }
  function scheduleWindows(schedule, now = /* @__PURE__ */ new Date(), forward = 15) {
    if (schedule.mode === "once")
      return Number.isFinite(schedule.startsAt) && Number.isFinite(schedule.endsAt) && schedule.endsAt > schedule.startsAt ? [{ start: schedule.startsAt, end: schedule.endsAt }] : [];
    const startMinute = minutes(schedule.start), endMinute = minutes(schedule.end), windows = [];
    if (!Number.isFinite(startMinute) || !Number.isFinite(endMinute) || startMinute === endMinute)
      return windows;
    for (let offset = -1; offset <= forward; offset++) {
      const day = new Date(now);
      day.setDate(day.getDate() + offset);
      if (!(schedule.days || []).includes(day.getDay())) continue;
      const start = localTime(day, startMinute), endDay = new Date(day);
      if (startMinute > endMinute) endDay.setDate(endDay.getDate() + 1);
      const end = localTime(endDay, endMinute, true);
      if (end > start)
        windows.push({ start: start.getTime(), end: end.getTime() });
    }
    return windows;
  }
  function scheduleActive(schedule, now = /* @__PURE__ */ new Date()) {
    if (!schedule.enabled || (schedule.skipUntil || 0) > now.getTime())
      return false;
    if (schedule.mode !== "once" && (!Number.isFinite(minutes(schedule.start)) || !Number.isFinite(minutes(schedule.end)) || schedule.start === schedule.end || !schedule.days?.some((d) => Number.isInteger(d) && d >= 0 && d <= 6)))
      return false;
    const windows = scheduleWindows(schedule, now, 0), inside = windows.some(
      (w) => w.start <= now.getTime() && w.end > now.getTime()
    );
    return schedule.mode === "allow" ? !!schedule.days?.length && !inside : inside;
  }
  function scheduleOccurrenceEnd(schedule, now = /* @__PURE__ */ new Date()) {
    const windows = scheduleWindows(schedule, now);
    if (schedule.mode === "allow")
      return windows.find((w) => w.start > now.getTime())?.start || now.getTime();
    return windows.find((w) => w.start <= now.getTime() && w.end > now.getTime())?.end || (schedule.mode === "once" ? schedule.endsAt : windows.find((w) => w.start >= now.getTime())?.end) || now.getTime();
  }
  function scheduleBoundaries(schedule, now = /* @__PURE__ */ new Date()) {
    if (!schedule.enabled) return [];
    return [
      ...scheduleWindows(schedule, now).flatMap((w) => [w.start, w.end]),
      schedule.skipUntil || 0
    ].filter((t) => t > now.getTime()).sort((a, b) => a - b);
  }
  function scheduledSites(state, schedule) {
    return (state.sites || []).filter(
      (s) => (schedule.categoryIds || []).includes(s.categoryId) || (schedule.siteIds || []).includes(s.id)
    );
  }
  function scheduledApps(state, schedule) {
    return (state.apps || []).filter(
      (a) => (schedule.categoryIds || []).includes(a.categoryId) || (schedule.appIds || []).includes(a.id)
    );
  }
  function scheduleCategoryIds(state, schedule) {
    return [
      .../* @__PURE__ */ new Set([
        ...schedule.categoryIds || [],
        ...scheduledSites(state, schedule).map((s) => s.categoryId),
        ...scheduledApps(state, schedule).map((a) => a.categoryId)
      ])
    ];
  }

  // extension/rules.js
  function getBlockedDomains(state, now = /* @__PURE__ */ new Date()) {
    if (!state) return [];
    const domains = new Set(
      activeSessions(state, now.getTime()).flatMap((s) => s.domains)
    );
    for (const schedule of state.schedules || [])
      if (scheduleActive(schedule, now)) {
        for (const site of scheduledSites(state, schedule))
          domains.add(site.domain);
      }
    return [...domains].filter((d) => /^[a-z0-9.-]+$/.test(d)).sort();
  }
  function keywordPattern(word, repeated = true) {
    const escape = (c) => c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return [...word.toLowerCase()].map((char) => {
      const bytes = [...new TextEncoder().encode(char)];
      if (bytes.length > 1)
        return bytes.map(
          (b) => `%${repeated ? "(?:25)*" : ""}${b.toString(16).padStart(2, "0")}`
        ).join("");
      if (char === " ") return "(?:%20|\\+| )";
      const code = bytes[0].toString(16).padStart(2, "0"), upper = char.toUpperCase().charCodeAt(0).toString(16).padStart(2, "0");
      return `(?:${escape(char)}|%${repeated ? "(?:25)*" : ""}${code === upper ? code : `(?:${code}|${upper})`})`;
    }).join("");
  }
  function activeSessions(state, now = Date.now()) {
    return [
      ...state?.sessions || [],
      ...state?.session && !(state.sessions || []).some((s) => s.id === state.session.id) ? [state.session] : []
    ].filter((s) => s.endsAt > now);
  }
  function getSiteRules(state, now = Date.now()) {
    if (!state) return [];
    const rules = activeSessions(state, now).flatMap(
      (s) => s.siteRules || s.domains.map((domain) => ({ domain, paths: [], exceptions: [] }))
    );
    for (const schedule of state.schedules || [])
      if (scheduleActive(schedule, new Date(now)))
        for (const site of scheduledSites(state, schedule))
          rules.push({
            domain: site.domain,
            paths: site.paths || [],
            exceptions: site.exceptions || []
          });
    return [
      ...new Map(
        rules.map((r) => [JSON.stringify([r.domain, r.paths, r.exceptions]), r])
      ).values()
    ];
  }
  var escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  function canonicalPath(path) {
    try {
      const u = new URL("https://lockin.invalid" + path);
      return u.pathname + u.search;
    } catch {
      return path;
    }
  }
  function makeSiteRules(sites) {
    let id = 1;
    const result = [];
    for (const domain of [...new Set(sites.map((r) => r.domain))].sort()) {
      const rules = sites.filter((r) => r.domain === domain).map((r) => ({
        ...r,
        paths: r.paths.map(canonicalPath),
        exceptions: r.exceptions.map(canonicalPath)
      }));
      const blocked = (path) => rules.some(
        (r) => (!r.paths.length || r.paths.some((p) => path.startsWith(p))) && !r.exceptions.some((p) => path.startsWith(p))
      );
      const rootBlocked = blocked("");
      const prefixes = [
        ...new Set(rules.flatMap((r) => [...r.paths, ...r.exceptions]))
      ].sort((a, b) => a.length - b.length);
      const changes = [];
      for (const prefix of prefixes) {
        const parent = prefixes.filter((p) => p !== prefix && prefix.startsWith(p)).sort((a, b) => b.length - a.length)[0];
        const parentBlocked = parent === void 0 ? rootBlocked : blocked(parent);
        if (blocked(prefix) !== parentBlocked)
          changes.push({ prefix, blocked: blocked(prefix) });
      }
      if (rootBlocked)
        result.push({
          id: id++,
          priority: 1,
          action: { type: "block" },
          condition: { requestDomains: [domain], resourceTypes: resourceTypes() }
        });
      if (rootBlocked && !changes.length)
        result.push({
          id: id++,
          priority: 1,
          action: { type: "block" },
          condition: {
            initiatorDomains: [domain],
            resourceTypes: resourceTypes()
          }
        });
      for (const change of changes)
        result.push({
          id: id++,
          priority: 10 + change.prefix.length,
          action: { type: change.blocked ? "block" : "allow" },
          condition: {
            requestDomains: [domain],
            regexFilter: "^https?://[^/]+" + escapeRegex(change.prefix),
            isUrlFilterCaseSensitive: true,
            resourceTypes: resourceTypes()
          }
        });
    }
    return result;
  }
  function resourceTypes() {
    return [
      "main_frame",
      "sub_frame",
      "stylesheet",
      "script",
      "image",
      "font",
      "object",
      "xmlhttprequest",
      "ping",
      "csp_report",
      "media",
      "websocket",
      "other"
    ];
  }
  function keywordEntries(state, now = Date.now()) {
    if (!state) return [];
    const defaults = state.settings?.ruleDefaults || {
      keywordMatch: "substring",
      keywordScope: "url"
    };
    const policies = activeSessions(state, now).flatMap(
      (s) => s.keywordPolicies || [
        {
          words: s.blockedKeywords || (!s.label && state.settings?.keywordFilterEnabled ? state.settings.blockedKeywords : []) || [],
          keywordMatch: "substring",
          keywordScope: "url"
        }
      ]
    );
    for (const schedule of state.schedules || [])
      if (scheduleActive(schedule, new Date(now)))
        for (const id of scheduleCategoryIds(state, schedule)) {
          const policy = state.categories?.find((c) => c.id === id)?.policy || state.settings;
          if (policy?.keywordFilterEnabled)
            policies.push({
              ...defaults,
              ...policy.ruleOptions,
              words: policy.blockedKeywords || []
            });
        }
    return [
      ...new Map(
        policies.flatMap(
          (p) => (p.words || []).map((word) => ({
            word: word.trim().toLowerCase(),
            keywordMatch: p.keywordMatch || "substring",
            keywordScope: p.keywordScope || "url"
          }))
        ).filter((e) => e.word).map((e) => [
          JSON.stringify([e.word, e.keywordMatch, e.keywordScope]),
          e
        ])
      ).values()
    ].sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b), "en"));
  }
  function scopedPattern(entry, encoded, repeated = true) {
    const pattern = encoded ? keywordPattern(entry.word, repeated) : escapeRegex(entry.word).replace(/ /g, "(?:%20|\\+)");
    const separator = repeated ? "%(?:25)*(?:20|2[b-f]|3[a-f]|40|5[b-e]|60|7[b-e])" : "%(?:20|2b)";
    const left = "(?:^|[^a-z0-9_%]|" + separator + ")";
    const right = "(?:$|[^a-z0-9_%]|" + separator + ")";
    if (entry.keywordScope === "search") {
      const head = "^https?://(?:[^/]+\\.)?(?:google\\.[a-z.]+/(?:search|webhp)?|bing\\.com/search|duckduckgo\\.com/(?:html/?|lite/?)?)\\?(?:[^&]*&)*(?:q|query)=";
      return head + (entry.keywordMatch === "word" ? "(?:" + pattern + "|[^&]*" + left + pattern + ")" + right : "[^&]*" + pattern);
    }
    return entry.keywordMatch === "word" ? left + pattern + right : pattern;
  }
  function keywordRules(state) {
    return keywordEntries(state).map((entry, i) => ({
      id: 1e5 + i,
      priority: 1e3,
      action: { type: "block" },
      condition: {
        regexFilter: scopedPattern(entry, true),
        isUrlFilterCaseSensitive: false,
        resourceTypes: resourceTypes()
      }
    }));
  }
  async function supportedKeywordRules(state, checkRegex) {
    const entries = keywordEntries(state), candidates = keywordRules(state), rules = [], warnings = [];
    for (let i = 0; i < candidates.length; i++) {
      let supported = false;
      try {
        supported = await checkRegex(candidates[i].condition.regexFilter);
      } catch {
      }
      if (supported) {
        rules.push(candidates[i]);
        continue;
      }
      for (const pattern of [
        scopedPattern(entries[i], true, false),
        scopedPattern(entries[i], false)
      ]) {
        const fallback = {
          ...candidates[i],
          condition: { ...candidates[i].condition, regexFilter: pattern }
        };
        try {
          if (await checkRegex(pattern)) {
            rules.push(fallback);
            break;
          }
        } catch {
        }
      }
      warnings.push(entries[i].word);
    }
    return { rules, warnings };
  }
  function matchedKeyword(url, state, now = Date.now()) {
    let parsed;
    try {
      parsed = new URL(url);
    } catch {
      return null;
    }
    const decode = (value) => {
      for (let n = 0; n < 4; n++) {
        try {
          value = decodeURIComponent(value);
        } catch {
          value = value.replace(
            /%([a-f\d]{2})/gi,
            (_, b) => String.fromCharCode(parseInt(b, 16))
          );
        }
      }
      return value.replace(/\+/g, " ").toLowerCase();
    };
    for (const entry of keywordEntries(state, now)) {
      let text = String(url);
      if (entry.keywordScope === "search") {
        if (!/(^|\.)(google\.[a-z.]+|bing\.com|duckduckgo\.com)$/i.test(
          parsed.hostname
        ))
          continue;
        const path = parsed.pathname.toLowerCase();
        if (/(^|\.)google\./i.test(parsed.hostname) ? !["/", "/search", "/webhp"].includes(path) : /(^|\.)bing\.com$/i.test(parsed.hostname) ? path !== "/search" : !["/", "/html", "/html/", "/lite", "/lite/"].includes(path))
          continue;
        text = parsed.searchParams.get("q") || parsed.searchParams.get("query") || "";
      }
      text = decode(text);
      if (entry.keywordMatch === "word" ? new RegExp(
        "(^|[^\\p{L}\\p{N}_])" + escapeRegex(entry.word) + "($|[^\\p{L}\\p{N}_])",
        "iu"
      ).test(text) : text.includes(entry.word))
        return entry.word;
    }
    return null;
  }
  function utf8Sort(a, b) {
    const x = new TextEncoder().encode(a), y = new TextEncoder().encode(b);
    for (let i = 0; i < Math.min(x.length, y.length); i++)
      if (x[i] !== y[i]) return x[i] - y[i];
    return x.length - y.length;
  }
  function coverageFingerprint(state) {
    const sites = [
      ...new Set(
        getSiteRules(state).map(
          (r) => JSON.stringify([r.domain, r.paths, r.exceptions])
        )
      )
    ].sort(utf8Sort);
    const words = [
      ...new Set(
        keywordEntries(state).map(
          (e) => JSON.stringify([
            [...e.word.trim()].map((c) => c.toLowerCase()).join(""),
            e.keywordMatch,
            e.keywordScope
          ])
        )
      )
    ].sort(utf8Sort);
    const text = "sites\n" + sites.join("\n") + "\nkeywords\n" + words.join("\n");
    let hash = 2166136261;
    for (const b of new TextEncoder().encode(text))
      hash = Math.imul(hash ^ b, 16777619) >>> 0;
    return hash.toString(16).padStart(8, "0");
  }
  function nextBoundary(state, now = /* @__PURE__ */ new Date()) {
    if (!state) return null;
    const times = [];
    times.push(...activeSessions(state, now.getTime()).map((s) => s.endsAt));
    for (const schedule of state.schedules || [])
      times.push(...scheduleBoundaries(schedule, now));
    return times.length ? Math.min(...times) : null;
  }

  // extension/plugin-rules.js
  function activePluginConfigs(state, now = Date.now()) {
    if (!state) return [];
    const ids = /* @__PURE__ */ new Set(), ends = /* @__PURE__ */ new Map();
    const add = (id, end) => {
      ids.add(id);
      ends.set(id, Math.max(ends.get(id) || 0, end));
    };
    for (const session of activeSessions(state, now)) {
      for (const id of session.categoryIds || []) add(id, session.endsAt);
      if (session.policyCategoryId) add(session.policyCategoryId, session.endsAt);
      if (!session.categoryIds?.length && !session.policyCategoryId) {
        for (const site of state.sites || [])
          if (session.siteIds?.includes(site.id))
            add(site.categoryId, session.endsAt);
        for (const app of state.apps || [])
          if (session.appIds?.includes(app.id))
            add(app.categoryId, session.endsAt);
      }
    }
    for (const schedule of state.schedules || [])
      if (scheduleActive(schedule, new Date(now)))
        for (const id of scheduleCategoryIds(state, schedule))
          add(id, scheduleOccurrenceEnd(schedule, new Date(now)));
    return (state.categories || []).filter((c) => ids.has(c.id)).flatMap(
      (c) => (c.plugins || []).filter(
        (b) => b.enabled && state.settings?.pluginSettings?.[b.pluginId]?.enabled !== false
      ).map((binding) => {
        const pkg = (state.pluginPackages || []).find(
          (p) => p.id === binding.pluginId
        ) || null;
        return {
          ...binding,
          ...image_settings_default,
          ...state.settings?.pluginSettings?.[binding.pluginId] || {},
          runtime: pkg?.runtime || binding.runtime || "nsfw-image-v1",
          categoryId: c.id,
          categoryName: c.name,
          endsAt: ends.get(c.id),
          package: pkg
        };
      })
    );
  }

  // extension/plugin-host.js
  var api = globalThis.browser || globalThis.chrome;
  var sendNative = null;
  var pending = /* @__PURE__ */ new Map();
  var loads = /* @__PURE__ */ new Map();
  var pluginReports = /* @__PURE__ */ new Map();
  function configurePlugins(send) {
    sendNative = send;
  }
  function receivePluginAsset(message) {
    if (message.type !== "plugin_asset_result") return false;
    const entry = pending.get(message.requestId);
    if (entry) {
      pending.delete(message.requestId);
      clearTimeout(entry.timer);
      message.error ? entry.reject(Error(message.error)) : entry.resolve(message.asset);
    }
    return true;
  }
  function disconnectPlugins() {
    for (const entry of pending.values()) {
      clearTimeout(entry.timer);
      entry.reject(
        Error("The desktop connection closed while loading the plugin.")
      );
    }
    pending.clear();
  }
  function chunk(pkg, name, offset) {
    return new Promise((resolve, reject) => {
      const requestId = crypto.randomUUID();
      const timer = setTimeout(() => {
        pending.delete(requestId);
        reject(Error("Open LockIN to load this plugin for the first time."));
      }, 15e3);
      pending.set(requestId, { resolve, reject, timer });
      try {
        sendNative({
          type: "plugin_asset",
          requestId,
          id: pkg.id,
          version: pkg.version,
          name,
          offset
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
      const request = indexedDB.open("lockin-plugin-models", 1);
      request.onupgradeneeded = () => request.result.createObjectStore("assets");
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }
  async function cached(key, value) {
    const db = await database();
    try {
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(
          "assets",
          value === void 0 ? "readonly" : "readwrite"
        );
        const req = value === void 0 ? tx.objectStore("assets").get(key) : tx.objectStore("assets").put(value, key);
        let result;
        req.onsuccess = () => result = req.result;
        tx.oncomplete = () => resolve(result);
        tx.onerror = () => reject(tx.error);
      });
    } finally {
      db.close();
    }
  }
  var hex = (bytes) => [...new Uint8Array(bytes)].map((n) => n.toString(16).padStart(2, "0")).join("");
  async function valid(bytes, asset2) {
    return bytes?.byteLength === asset2.bytes && hex(await crypto.subtle.digest("SHA-256", bytes)) === asset2.sha256.toLowerCase();
  }
  function encode(bytes) {
    let text = "";
    for (let i = 0; i < bytes.length; i += 16384)
      text += String.fromCharCode(...bytes.subarray(i, i + 16384));
    return btoa(text);
  }
  async function asset(pkg, meta) {
    const key = `${pkg.id}/${pkg.version}/${meta.name}/${meta.sha256}`;
    if (loads.has(key)) return loads.get(key);
    const job = (async () => {
      let bytes = await cached(key);
      if (!await valid(bytes, meta)) {
        bytes = new Uint8Array(meta.bytes);
        let offset = 0;
        while (offset < meta.bytes) {
          const part = await chunk(pkg, meta.name, offset);
          const data = Uint8Array.from(atob(part.data), (c) => c.charCodeAt(0));
          if (part.next !== offset + data.length || part.next > meta.bytes || !data.length)
            throw Error("The plugin download was interrupted.");
          bytes.set(data, offset);
          offset = part.next;
        }
        if (!await valid(bytes, meta))
          throw Error("The plugin model checksum does not match. Reinstall it.");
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
    if (!["https:", "http:"].includes(parsed.protocol))
      throw Error("This image must be read inside its page.");
    const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 12e3);
    try {
      const response = await fetch(parsed.href, {
        credentials: "omit",
        signal: controller.signal,
        cache: "force-cache"
      });
      if (!response.ok) throw Error("The image could not be read.");
      const reader = response.body.getReader();
      const parts = [];
      let length = 0;
      while (true) {
        const next = await reader.read();
        if (next.done) break;
        length += next.value.length;
        if (length > 12 * 1024 * 1024) {
          await reader.cancel();
          throw Error("The image is too large to scan.");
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
        mime: response.headers.get("content-type") || "image/png"
      };
    } finally {
      clearTimeout(timer);
    }
  }
  function handlePluginRequest(message, sender, respond, snapshot2, connected = false) {
    if (![
      "plugin_config",
      "plugin_model",
      "plugin_image",
      "plugin_report"
    ].includes(message.type))
      return false;
    if (sender.id !== api.runtime.id || !sender.tab || !/^https?:/.test(sender.url || "")) {
      respond({ error: "Image plugins run on supported web pages only." });
      return true;
    }
    if (message.type === "plugin_config") {
      respond({ configs: activePluginConfigs(snapshot2), connected });
      return true;
    }
    if (message.type === "plugin_report") {
      if (message.report.runtimeVersion === api.runtime.getManifest().version)
        pluginReports.delete(`${sender.tab.id}:legacy`);
      pluginReports.set(`${sender.tab.id}:${sender.frameId || 0}`, {
        ...message.report,
        updatedAt: Date.now(),
        tabId: sender.tab.id
      });
      api.storage.local.set({
        pluginReports: [...pluginReports.values()].filter(
          (r) => Date.now() - r.updatedAt < 9e4
        )
      });
      respond({ ok: true });
      return true;
    }
    const configs = activePluginConfigs(snapshot2);
    if (!configs.length) {
      respond({ error: "No category image plugin is active." });
      return true;
    }
    const promise = message.type === "plugin_model" ? (() => {
      const config = configs.find(
        (c) => c.package?.id === message.id && c.package.version === message.version
      );
      if (!config)
        return Promise.reject(
          Error("Install this plugin in LockIN before scanning images.")
        );
      return model(config.package);
    })() : image(message.url);
    promise.then(
      (value) => respond(value),
      (error) => respond({ error: String(error.message || error) })
    );
    return true;
  }

  // extension/appearance.js
  function appearance(settings = {}, systemDark = true) {
    const accent = /^#[\da-f]{6}$/i.test(settings.accent || "") ? settings.accent : "#d8edab";
    const channels = accent.slice(1).match(/../g).map((c) => {
      const v = parseInt(c, 16) / 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    const contrast = channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722 > 0.32 ? "#162012" : "#ffffff";
    return {
      accent,
      contrast,
      light: settings.theme === "light" || settings.theme === "system" && !systemDark
    };
  }

  // extension/bridge-health.js
  function compareVersions(a, b) {
    const parse = (value) => /^\d+\.\d+\.\d+$/.test(value || "") ? value.split(".").map(Number) : null;
    const left = parse(a), right = parse(b);
    if (!left || !right) return null;
    for (let i = 0; i < 3; i++)
      if (left[i] !== right[i]) return Math.sign(left[i] - right[i]);
    return 0;
  }
  function bridgeCompatibilityError(message) {
    if (message.protocolVersion !== 5 || !Array.isArray(message.state?.sessions) || (compareVersions(message.extensionVersion, "1.7.0") ?? -1) < 0)
      return `Chrome is using an old desktop bridge (${message.extensionVersion || "unknown"}). Open the latest LockIN app; the companion will reconnect to it. Timers and schedules cannot be verified through this bridge.`;
    return "";
  }
  function updateCompatibilityError(hostVersion, companionVersion) {
    if ((compareVersions(hostVersion, companionVersion) ?? -1) < 0)
      return `Update blocked: desktop bridge ${hostVersion || "unknown"} is older than companion ${companionVersion}. Open the latest LockIN app and reconnect. Your companion will not be downgraded.`;
    return "";
  }

  // extension/background.js
  var chrome = globalThis.browser || globalThis.chrome;
  var isFirefox = !!chrome.runtime.getManifest().browser_specific_settings?.gecko;
  var port = null;
  var snapshot = null;
  var reconnectTimer;
  var heartbeatTimer;
  var applied = false;
  var queue = Promise.resolve();
  var connectionEpoch = 0;
  var lastAppearance = "";
  var pendingAdds = /* @__PURE__ */ new Map();
  var updateCheckAt = 0;
  var desktopVersion = "";
  var appliedReport = null;
  var appliedSignature = "";
  var bootedAt = Date.now();
  var resumeConnectionAt = 0;
  var pendingProbes = /* @__PURE__ */ new Set();
  var pluginTabs = /* @__PURE__ */ new Set();
  function legacyScanner(tabId) {
    pluginReports.set(`${tabId}:legacy`, {
      active: true,
      legacy: true,
      updatedAt: Date.now(),
      tabId,
      unreadable: 1,
      error: "Reload this open page to activate the updated image scanner."
    });
    void chrome.storage.local.set({ pluginReports: [...pluginReports.values()] });
  }
  async function ensurePluginTabs(state) {
    if (!activePluginConfigs(state).length) return;
    for (const tab of await chrome.tabs.query({})) {
      if (!tab.id || !/^https?:/.test(tab.url || "") || pluginTabs.has(tab.id))
        continue;
      pluginTabs.add(tab.id);
      try {
        const response = await chrome.tabs.sendMessage(tab.id, {
          type: "plugin_ping"
        });
        if (response?.alive) {
          if (response.runtimeVersion !== chrome.runtime.getManifest().version)
            legacyScanner(tab.id);
          continue;
        }
      } catch {
      }
      try {
        await chrome.scripting.insertCSS({
          target: { tabId: tab.id, allFrames: true },
          files: ["content.css"]
        });
        await chrome.scripting.executeScript({
          target: { tabId: tab.id, allFrames: true },
          files: ["content.js"]
        });
        const ready = await chrome.tabs.sendMessage(tab.id, { type: "plugin_ping" }).catch(() => null);
        if (ready?.runtimeVersion !== chrome.runtime.getManifest().version)
          legacyScanner(tab.id);
      } catch {
        pluginTabs.delete(tab.id);
      }
    }
  }
  chrome.tabs.onRemoved.addListener((id) => {
    pluginTabs.delete(id);
    for (const [key, r] of pluginReports)
      if (r.tabId === id) pluginReports.delete(key);
  });
  configurePlugins((message) => {
    if (!port) throw Error("Open LockIN to load the image model.");
    port.postMessage(message);
  });
  function signature(rules) {
    return rules.map(
      (r) => JSON.stringify([
        r.condition.requestDomains || [],
        r.condition.initiatorDomains || [],
        r.condition.regexFilter || "",
        !!r.condition.isUrlFilterCaseSensitive,
        r.action.type,
        r.priority,
        r.condition.resourceTypes || []
      ])
    ).sort().join("|");
  }
  async function applyState(state, connected) {
    snapshot = state;
    const domains = getBlockedDomains(state);
    const rules = await chrome.declarativeNetRequest.getDynamicRules();
    const keywords = await supportedKeywordRules(
      state,
      async (regex) => (await chrome.declarativeNetRequest.isRegexSupported({
        regex,
        isCaseSensitive: false
      })).isSupported
    );
    const domainRules = makeSiteRules(getSiteRules(state));
    const nextRules = [...domainRules, ...keywords.rules];
    const changed = signature(rules) !== signature(nextRules);
    if (changed) {
      const previous = new Set(
        rules.flatMap((r) => r.condition.requestDomains || [])
      );
      await chrome.declarativeNetRequest.updateDynamicRules({
        removeRuleIds: rules.map((r) => r.id),
        addRules: nextRules
      });
      const newlyBlocked = domains.filter((d) => !previous.has(d));
      if (newlyBlocked.length) {
        const tabs = await chrome.tabs.query({});
        for (const tab of tabs) {
          try {
            const host = new URL(tab.url || "").hostname;
            if (tab.id && newlyBlocked.some((d) => host === d || host.endsWith(`.${d}`)))
              await chrome.tabs.reload(tab.id, { bypassCache: true });
          } catch {
          }
        }
      }
    }
    const installed = await chrome.declarativeNetRequest.getDynamicRules();
    if (signature(installed) !== signature(nextRules))
      throw new Error(
        "Chrome did not install the expected protection rules. Reconnect and test protection."
      );
    appliedSignature = signature(nextRules);
    appliedReport = {
      browser: isFirefox ? "firefox" : "chrome",
      fingerprint: coverageFingerprint(state),
      domains,
      domainRules: domainRules.length,
      keywordRules: keywords.rules.length,
      warnings: keywords.warnings,
      rulesVerified: true
    };
    const next = nextBoundary(state);
    await chrome.alarms.clear("boundary");
    if (next)
      await chrome.alarms.create("boundary", {
        when: Math.max(Date.now() + 100, next)
      });
    await chrome.action.setBadgeText({
      text: domains.length ? String(domains.length) : ""
    });
    const colors = appearance(state.settings);
    await chrome.action.setBadgeBackgroundColor({ color: colors.accent });
    await chrome.action.setBadgeTextColor({ color: colors.contrast });
    if (lastAppearance !== colors.accent) {
      const canvas = new OffscreenCanvas(32, 32), context = canvas.getContext("2d");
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
        imageData: context.getImageData(0, 0, 32, 32)
      });
      lastAppearance = colors.accent;
    }
    await chrome.storage.local.set({
      snapshot: state,
      blockedDomains: domains,
      connected,
      lastSync: connected ? Date.now() : (await chrome.storage.local.get("lastSync")).lastSync || 0,
      error: "",
      ruleReport: appliedReport,
      ruleWarnings: keywords.warnings.length ? "Some longer keywords exceed Chrome\u2019s encoded-rule limit. Basic URL matching and decoded navigation filtering remain active. Website blocking is fully applied." : ""
    });
    applied = true;
    ensurePluginTabs(state).catch(() => {
    });
    if (changed) {
      const tabs = await chrome.tabs.query({});
      for (const tab of tabs)
        if (tab.id && matchedKeyword(tab.url, state))
          await blockKeywordTab(tab.id);
    }
  }
  async function blockKeywordTab(tabId) {
    await chrome.declarativeNetRequest.updateSessionRules({
      removeRuleIds: [9e5 + tabId],
      addRules: [
        {
          id: 9e5 + tabId,
          priority: 2e3,
          action: { type: "block" },
          condition: {
            tabIds: [tabId],
            urlFilter: "|http",
            resourceTypes: [
              "main_frame",
              "sub_frame",
              "xmlhttprequest",
              "script",
              "image",
              "media",
              "websocket",
              "other"
            ]
          }
        }
      ]
    });
    try {
      await chrome.tabs.update(tabId, {
        url: chrome.runtime.getURL("blocked.html")
      });
    } catch {
    }
    setTimeout(
      () => chrome.declarativeNetRequest.updateSessionRules({
        removeRuleIds: [9e5 + tabId]
      }),
      150
    );
  }
  async function inspectNavigation(details) {
    if (details.frameId !== 0 || details.url.startsWith(chrome.runtime.getURL("")))
      return;
    if (matchedKeyword(details.url, snapshot))
      await blockKeywordTab(details.tabId);
    else
      await chrome.declarativeNetRequest.updateSessionRules({
        removeRuleIds: [9e5 + details.tabId]
      });
  }
  chrome.webNavigation.onHistoryStateUpdated.addListener(inspectNavigation);
  chrome.webNavigation.onReferenceFragmentUpdated.addListener(inspectNavigation);
  chrome.webNavigation.onBeforeNavigate.addListener(inspectNavigation);
  chrome.tabs.onRemoved.addListener(
    (tabId) => chrome.declarativeNetRequest.updateSessionRules({
      removeRuleIds: [9e5 + tabId]
    })
  );
  async function checkUpdate() {
    if (Date.now() - updateCheckAt < 1e4) return;
    updateCheckAt = Date.now();
    try {
      const manifest = await (await fetch(chrome.runtime.getURL("manifest.json"), { cache: "no-store" })).json();
      const comparison = compareVersions(
        manifest.version,
        chrome.runtime.getManifest().version
      );
      if (comparison === null || comparison < 0) {
        await chrome.storage.local.set({
          updateError: "An older desktop overwrote the managed companion files. Open the latest LockIN app and prepare the companion again. Automatic downgrade was blocked."
        });
      } else if (comparison > 0) {
        await chrome.storage.local.set({ lastReload: Date.now() });
        chrome.runtime.reload();
      }
    } catch {
    }
  }
  async function runProbe(probe) {
    if (pendingProbes.has(probe.id)) return;
    pendingProbes.add(probe.id);
    const ids = [19e8, 1900000001];
    let controlOk = false, blockedRequestDenied = false, persistentRulesMatch = false;
    const base = `http://127.0.0.1:${probe.port}`;
    try {
      const condition = (path) => ({
        requestDomains: ["127.0.0.1"],
        regexFilter: `^http://127\\.0\\.0\\.1:${probe.port}/${path}/${probe.id}$`,
        resourceTypes: ["xmlhttprequest"]
      });
      await chrome.declarativeNetRequest.updateSessionRules({
        removeRuleIds: ids,
        addRules: [
          {
            id: ids[0],
            priority: 4e3,
            action: { type: "allow" },
            condition: condition("control")
          },
          {
            id: ids[1],
            priority: 4001,
            action: { type: "block" },
            condition: condition("blocked")
          }
        ]
      });
      controlOk = (await fetch(`${base}/control/${probe.id}`, {
        cache: "no-store",
        signal: AbortSignal.timeout(4e3)
      })).ok;
      try {
        await fetch(`${base}/blocked/${probe.id}`, {
          cache: "no-store",
          signal: AbortSignal.timeout(4e3)
        });
      } catch {
        blockedRequestDenied = true;
      }
      persistentRulesMatch = signature(await chrome.declarativeNetRequest.getDynamicRules()) === appliedSignature;
    } catch {
    } finally {
      await chrome.declarativeNetRequest.updateSessionRules({
        removeRuleIds: ids
      });
      port?.postMessage({
        type: "protection_test_result",
        id: probe.id,
        controlOk,
        blockedRequestDenied,
        persistentRulesMatch
      });
    }
  }
  function enqueue(state, connected) {
    queue = queue.catch(() => {
    }).then(() => applyState(state, connected)).catch(async (error) => {
      applied = false;
      await chrome.storage.local.set({
        error: String(error),
        connected: false
      });
    });
    return queue;
  }
  function requestSync() {
    try {
      port?.postMessage({
        type: "sync",
        applied,
        supportsSessions: true,
        extensionVersion: chrome.runtime.getManifest().version,
        protocolVersion: 5,
        report: appliedReport ? {
          ...appliedReport,
          pluginWarnings: [
            .../* @__PURE__ */ new Set([
              ...activePluginConfigs(snapshot).filter((c) => c.runtime === "nsfw-image-v1" && !c.package).map(
                (c) => `Install ${c.pluginId} in Plugins to activate image filtering.`
              ),
              ...[...pluginReports.values()].filter(
                (r) => r.active && r.unreadable && (r.legacy || Date.now() - r.updatedAt < 15e3)
              ).map((r) => r.error || "Some images could not be analyzed.")
            ])
          ].slice(0, 20)
        } : null
      });
    } catch {
      disconnect();
    }
  }
  function disconnect() {
    disconnectPlugins();
    port = null;
    desktopVersion = "";
    applied = false;
    clearInterval(heartbeatTimer);
    chrome.storage.local.set({ connected: false });
    clearTimeout(reconnectTimer);
    reconnectTimer = setTimeout(
      connect,
      Math.max(5e3, resumeConnectionAt - Date.now())
    );
  }
  function connect() {
    clearTimeout(reconnectTimer);
    if (port) {
      requestSync();
      return;
    }
    const epoch = ++connectionEpoch;
    try {
      const current = chrome.runtime.connectNative("com.lockin.bridge");
      port = current;
      current.onMessage.addListener((message) => {
        if (receivePluginAsset(message)) return;
        if (message.type === "state" && message.state?.version === 1) {
          message.state.pluginPackages = message.plugins || [];
          desktopVersion = message.extensionVersion || "";
          const compatibilityError = bridgeCompatibilityError(message);
          if (compatibilityError) {
            applied = false;
            chrome.storage.local.set({
              connected: false,
              desktopExtensionVersion: desktopVersion,
              error: compatibilityError
            });
            current.disconnect();
            return;
          }
          if (message.desktopInstall)
            current.postMessage({ type: "prepare_desktop_install" });
          handleComponentUpdate(message.update).then((reloading) => {
            if (!reloading)
              enqueue(message.state, true).then(() => {
                if (message.test && applied) runProbe(message.test);
              });
          });
          checkUpdate();
          chrome.storage.local.set({
            desktopExtensionVersion: message.extensionVersion || ""
          });
        } else if (message.type === "reconnect_required") {
          applied = false;
          chrome.storage.local.set({ connected: false, error: message.error });
          current.disconnect();
        } else if (message.type === "test_started") {
          if (applied) runProbe(message.probe);
        } else if (message.type === "desktop_install_ready") {
          resumeConnectionAt = Date.now() + 15e3;
          chrome.storage.local.set({ resumeConnectionAt });
          current.disconnect();
        } else if (message.type === "quick_add_result") {
          requestSync();
          const resolve = pendingAdds.get(message.requestId);
          if (resolve) {
            pendingAdds.delete(message.requestId);
            resolve(message.result);
          }
        } else if (message.type === "extension_updated") {
          const downgradeError = updateCompatibilityError(
            message.bundle.version,
            chrome.runtime.getManifest().version
          );
          if (downgradeError) {
            chrome.storage.local.set({ updateError: downgradeError });
            return;
          }
          fetch(chrome.runtime.getURL("manifest.json"), { cache: "no-store" }).then((r) => r.json()).then((manifest) => {
            if (manifest.version === message.bundle.version) {
              chrome.storage.local.set({ updateError: "" }).then(() => chrome.runtime.reload());
            } else
              chrome.storage.local.set({
                updateError: `Load the managed folder once: ${message.bundle.path}. Then pair its ID in the desktop app.`
              });
          });
        } else if (message.type === "extension_update_error") {
          chrome.storage.local.set({ updateError: message.error });
        } else if (message.type === "error") {
          applied = false;
          chrome.storage.local.set({ error: message.error, connected: false });
        }
      });
      current.onDisconnect.addListener(() => {
        disconnectPlugins();
        const reason = chrome.runtime.lastError?.message;
        if (epoch === connectionEpoch) {
          disconnect();
          if (reason)
            chrome.storage.local.set({
              error: `Native bridge unavailable: ${reason} Open the latest LockIN desktop app and reconnect.`
            });
        }
      });
      requestSync();
      clearInterval(heartbeatTimer);
      heartbeatTimer = setInterval(requestSync, 2e3);
    } catch {
      disconnect();
    }
  }
  async function initialize() {
    const saved = await chrome.storage.local.get([
      "snapshot",
      "resumeConnectionAt"
    ]);
    resumeConnectionAt = saved.resumeConnectionAt || 0;
    snapshot = saved.snapshot || null;
    if (snapshot) await enqueue(snapshot, false);
    await chrome.alarms.create("reconcile", { periodInMinutes: 0.5 });
    if (resumeConnectionAt > Date.now())
      reconnectTimer = setTimeout(connect, resumeConnectionAt - Date.now());
    else connect();
  }
  async function handleComponentUpdate(update) {
    if (!update || isFirefox) return false;
    const rollback = update.status === "rolled-back";
    if (!rollback && (update.status !== "checking" || update.startedAt <= bootedAt))
      return false;
    const key = update.id + (rollback ? ":rollback" : ":apply");
    const stored = await chrome.storage.local.get("componentReload");
    if (stored.componentReload === key) return false;
    await chrome.storage.local.set({ componentReload: key });
    chrome.runtime.reload();
    return true;
  }
  chrome.alarms.onAlarm.addListener(async () => {
    if (snapshot) await enqueue(snapshot, !!port);
    if (!port) connect();
    else requestSync();
  });
  chrome.runtime.onMessage.addListener((message, _sender, respond) => {
    if (handlePluginRequest(message, _sender, respond, snapshot, !!port))
      return true;
    if (message.type === "quick_add") {
      if (!port) {
        respond({ ok: false, error: "Connect the LockIN desktop app first." });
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
          type: "quick_add",
          requestId,
          domain: message.domain,
          name: message.name,
          categoryId: message.categoryId
        });
      } catch {
        pendingAdds.delete(requestId);
        respond({ ok: false, error: "The desktop connection is unavailable." });
        return;
      }
      setTimeout(() => {
        pendingAdds.delete(requestId);
        if (!finished) {
          finished = true;
          respond({ ok: false, error: "Open LockIN and try again." });
        }
      }, 7e3);
      return true;
    }
    if (message.type === "update_extension") {
      if (port) {
        if (isFirefox) {
          respond({
            ok: false,
            error: "Use the Firefox package prepared by the desktop app. Signed Firefox releases update through Firefox; temporary add-ons must be reloaded in about:debugging."
          });
          return;
        }
        const updateError = updateCompatibilityError(
          desktopVersion,
          chrome.runtime.getManifest().version
        );
        if (updateError) {
          chrome.storage.local.set({ updateError });
          respond({ ok: false, error: updateError });
          return;
        }
        port.postMessage({
          type: "update_extension",
          browser: isFirefox ? "firefox" : "chrome"
        });
        respond({ ok: true });
      } else respond({ ok: false, error: "Connect the desktop app to update." });
      return;
    }
    if (message.type === "test_protection") {
      if (port) {
        port.postMessage({ type: "begin_test" });
        respond({ ok: true });
      } else respond({ ok: false, error: "Connect the desktop app first." });
      return;
    }
    if (message.type === "reconnect") {
      connectionEpoch++;
      port?.disconnect();
      port = null;
      applied = false;
      clearInterval(heartbeatTimer);
      clearTimeout(reconnectTimer);
      chrome.storage.local.set({ connected: false });
      connect();
      respond({ ok: true });
    }
  });
  chrome.runtime.onInstalled.addListener(() => {
    chrome.contextMenus.removeAll(
      () => chrome.contextMenus.create({
        id: "lockin-add",
        title: "Add this website to LockIN",
        contexts: ["page"]
      })
    );
  });
  chrome.contextMenus.onClicked.addListener(async (info, tab) => {
    if (info.menuItemId === "lockin-add" && tab?.id) {
      await chrome.action.openPopup();
    }
  });
  initialize().catch(
    (error) => chrome.storage.local.set({ connected: false, error: String(error) })
  );
})();
