"use strict";
(() => {
  // extension/image-settings.json
  var image_settings_default = {
    style: "strong",
    strength: 24,
    hoverReveal: false,
    hoverRevealSeconds: 2,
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

  // extension/site-address.js
  var domainPattern = /^(?=.{3,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;
  function localHost(host) {
    if (host === "localhost") return true;
    if (domainPattern.test(host) && /\.(localhost|local)$/.test(host))
      return true;
    if (!/^(?:\[[0-9a-f:]+\]|(?:\d{1,3}\.){3}\d{1,3})$/.test(host)) return false;
    try {
      return new URL("http://" + host).hostname === host;
    } catch {
      return false;
    }
  }
  function siteAddressParts(address) {
    const match = /^(\[[0-9a-f:]+\]|[a-z0-9.-]+)(?::([1-9]\d{0,4}))?$/.exec(
      address
    );
    if (!match) return null;
    const [, host, portText] = match;
    const port2 = portText ? Number(portText) : null;
    const local = localHost(host);
    if (!local && !domainPattern.test(host) || port2 !== null && (!local || port2 > 65535))
      return null;
    return { host, port: port2, local };
  }
  function defaultPort(protocol) {
    return protocol === "http:" || protocol === "ws:" ? 80 : 443;
  }
  function siteAddressCovers(address, target) {
    const rule = siteAddressParts(target);
    const candidate = siteAddressParts(address);
    if (!rule || !candidate) return false;
    if (rule.local)
      return rule.host === candidate.host && (rule.port === null || rule.port === candidate.port);
    return candidate.host === rule.host || candidate.host.endsWith("." + rule.host);
  }
  function siteAddressMatchesUrl(url, target) {
    if (!["http:", "https:", "ws:", "wss:"].includes(url.protocol)) return false;
    const host = url.hostname.replace(/\.$/, "");
    const address = localHost(host) ? host + ":" + (url.port || defaultPort(url.protocol)) : host;
    return siteAddressCovers(address, target);
  }

  // extension/schedules.js
  var minutes = (text) => /^([01]\d|2[0-3]):[0-5]\d$/.test(text || "") ? Number(text.slice(0, 2)) * 60 + Number(text.slice(3)) : NaN;
  function localTime(day, minute2, latest = false) {
    const expected = new Date(
      Date.UTC(day.getFullYear(), day.getMonth(), day.getDate(), 0, minute2)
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
    const limit = schedule.activeUntil > 0 ? schedule.activeUntil : Infinity;
    if (schedule.mode === "once")
      return Number.isFinite(schedule.startsAt) && Number.isFinite(schedule.endsAt) && Math.min(schedule.endsAt, limit) > schedule.startsAt ? [{ start: schedule.startsAt, end: Math.min(schedule.endsAt, limit) }] : [];
    const startMinute = schedule.allDay ? 0 : minutes(schedule.start), endMinute = schedule.allDay ? 1440 : minutes(schedule.end), windows = [];
    if (!Number.isFinite(startMinute) || !Number.isFinite(endMinute) || startMinute === endMinute)
      return windows;
    for (let offset = -1; offset <= forward; offset++) {
      const day = new Date(now);
      day.setDate(day.getDate() + offset);
      if (!(schedule.days || []).includes(day.getDay())) continue;
      const start = localTime(day, startMinute), endDay = new Date(day);
      if (startMinute > endMinute) endDay.setDate(endDay.getDate() + 1);
      const end = localTime(endDay, endMinute, true);
      if (Math.min(end.getTime(), limit) > start.getTime())
        windows.push({
          start: start.getTime(),
          end: Math.min(end.getTime(), limit)
        });
    }
    return windows;
  }
  function scheduleActive(schedule, now = /* @__PURE__ */ new Date()) {
    if (!schedule.enabled || (schedule.skipUntil || 0) > now.getTime() || schedule.activeUntil > 0 && now.getTime() >= schedule.activeUntil)
      return false;
    if (schedule.mode !== "once" && (!schedule.allDay && (!Number.isFinite(minutes(schedule.start)) || !Number.isFinite(minutes(schedule.end)) || schedule.start === schedule.end) || !schedule.days?.some((d) => Number.isInteger(d) && d >= 0 && d <= 6)))
      return false;
    const windows = scheduleWindows(schedule, now, 0), inside = windows.some(
      (w) => w.start <= now.getTime() && w.end > now.getTime()
    );
    return schedule.mode === "allow" ? !!schedule.days?.length && !inside : inside;
  }
  function scheduleOccurrenceEnd(schedule, now = /* @__PURE__ */ new Date()) {
    const windows = scheduleWindows(schedule, now);
    const limit = schedule.activeUntil > 0 ? schedule.activeUntil : Infinity;
    if (schedule.mode === "allow")
      return Math.min(
        limit,
        windows.find((w) => w.start > now.getTime())?.start || (Number.isFinite(limit) ? limit : now.getTime())
      );
    return Math.min(
      limit,
      windows.find((w) => w.start <= now.getTime() && w.end > now.getTime())?.end || (schedule.mode === "once" ? schedule.endsAt : windows.find((w) => w.start >= now.getTime())?.end) || now.getTime()
    );
  }
  function scheduleBoundaries(schedule, now = /* @__PURE__ */ new Date()) {
    if (!schedule.enabled) return [];
    return [
      ...scheduleWindows(schedule, now).flatMap((w) => [w.start, w.end]),
      schedule.skipUntil || 0,
      schedule.activeUntil || 0
    ].filter((t) => t > now.getTime()).sort((a, b) => a - b);
  }
  function scheduledSites(state, schedule) {
    return (state.sites || []).filter(
      (s) => !s.categoryDisabled && (schedule.categoryIds || []).includes(s.categoryId) || (schedule.siteIds || []).includes(s.id)
    );
  }
  function scheduledApps(state, schedule) {
    return (state.apps || []).filter(
      (a) => !a.categoryDisabled && (schedule.categoryIds || []).includes(a.categoryId) || (schedule.appIds || []).includes(a.id)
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
    return [...domains].filter((d) => siteAddressParts(d)).sort();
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
  function localUrlPrefix(host, port2) {
    const authority = "(?:[^/@]*@)?" + escapeRegex(host) + (host.startsWith("[") ? "" : "\\.?");
    if (port2 === null) return "^(?:https?|wss?)://" + authority + "(?::[0-9]+)?";
    const explicit = authority + ":" + port2;
    if (port2 === 80)
      return "^(?:(?:http|ws)://" + authority + "(?::80)?|(?:https|wss)://" + explicit + ")";
    if (port2 === 443)
      return "^(?:(?:https|wss)://" + authority + "(?::443)?|(?:http|ws)://" + explicit + ")";
    return "^(?:https?|wss?)://" + explicit;
  }
  function makeSiteRules(sites) {
    let id = 1;
    const result = [];
    const groups = /* @__PURE__ */ new Map();
    for (const site of sites) {
      if (!groups.has(site.domain)) groups.set(site.domain, []);
      groups.get(site.domain).push(site);
    }
    for (const domain of [...groups.keys()].sort()) {
      const address = siteAddressParts(domain);
      if (!address) continue;
      const { host, port: port2, local } = address;
      const broad = port2 === null ? [] : groups.get(host) || [];
      const rules = [...groups.get(domain), ...broad].map((r) => ({
        ...r,
        paths: r.paths.map(canonicalPath),
        exceptions: r.exceptions.map(canonicalPath)
      }));
      const priority = port2 === null ? 1 : 500;
      const prefixPattern = local ? localUrlPrefix(host, port2) : "^https?://[^/]+";
      const requestCondition = local ? {} : { requestDomains: [domain] };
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
          priority,
          action: { type: "block" },
          condition: {
            ...requestCondition,
            ...local ? { regexFilter: prefixPattern + "/" } : {},
            resourceTypes: resourceTypes()
          }
        });
      if (!local && rootBlocked && !changes.length)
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
          priority: priority + 9 + change.prefix.length,
          action: { type: change.blocked ? "block" : "allow" },
          condition: {
            ...requestCondition,
            regexFilter: prefixPattern + escapeRegex(change.prefix),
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
  var keywordResourceTypes = () => ["main_frame", "sub_frame"];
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
        resourceTypes: keywordResourceTypes()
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
    let decodedUrl, decodedSearch;
    for (const entry of keywordEntries(state, now)) {
      let text;
      if (entry.keywordScope === "search") {
        if (!/(^|\.)(google\.[a-z.]+|bing\.com|duckduckgo\.com)$/i.test(
          parsed.hostname
        ))
          continue;
        const path = parsed.pathname.toLowerCase();
        if (/(^|\.)google\./i.test(parsed.hostname) ? !["/", "/search", "/webhp"].includes(path) : /(^|\.)bing\.com$/i.test(parsed.hostname) ? path !== "/search" : !["/", "/html", "/html/", "/lite", "/lite/"].includes(path))
          continue;
        decodedSearch ??= decode(
          parsed.searchParams.get("q") || parsed.searchParams.get("query") || ""
        );
        text = decodedSearch;
      } else {
        decodedUrl ??= decode(String(url));
        text = decodedUrl;
      }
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

  // extension/focus-settings.json
  var focus_settings_default = {
    "infinite-scroll-killer": {
      hosts: [
        "reddit.com",
        "x.com",
        "twitter.com",
        "instagram.com",
        "youtube.com"
      ],
      fields: [
        {
          key: "batch",
          label: "Posts per batch",
          default: 12,
          min: 3,
          max: 50
        }
      ]
    },
    "distraction-delay": {
      hosts: ["youtube.com", "reddit.com", "x.com", "instagram.com"],
      fields: [
        {
          key: "delay",
          label: "Wait seconds",
          default: 7,
          min: 1,
          max: 60
        }
      ]
    },
    "session-expiry": {
      hosts: ["youtube.com", "reddit.com", "x.com", "instagram.com"],
      fields: [
        {
          key: "minutes",
          label: "Active minutes before pause",
          default: 10,
          min: 1,
          max: 180
        },
        {
          key: "extend",
          label: "Extension minutes",
          default: 5,
          min: 1,
          max: 60
        }
      ]
    },
    "search-only": {
      hosts: ["youtube.com", "reddit.com"],
      fields: []
    },
    "attention-fade": {
      hosts: ["youtube.com", "reddit.com", "x.com", "instagram.com"],
      fields: [
        {
          key: "minutes",
          label: "Active minutes to reach maximum fade",
          default: 15,
          min: 1,
          max: 180
        },
        {
          key: "strength",
          label: "Maximum desaturation (%)",
          default: 100,
          min: 10,
          max: 100
        },
        {
          key: "restore",
          label: "Minutes to restore color",
          default: 2,
          min: 1,
          max: 15
        }
      ]
    },
    "time-reality-check": {
      hosts: ["youtube.com", "reddit.com", "x.com", "instagram.com"],
      fields: []
    },
    "rabbit-hole-breaker": {
      hosts: ["youtube.com", "reddit.com", "x.com", "instagram.com"],
      fields: [
        {
          key: "pages",
          label: "Pages before a pause",
          default: 8,
          min: 2,
          max: 50
        }
      ]
    },
    "progressive-friction": {
      hosts: ["youtube.com", "reddit.com", "x.com", "instagram.com"],
      fields: [
        {
          key: "second",
          label: "Second visit wait (seconds)",
          default: 3,
          min: 0,
          max: 60
        },
        {
          key: "third",
          label: "Third visit wait (seconds)",
          default: 8,
          min: 0,
          max: 60
        },
        {
          key: "later",
          label: "Later visit wait (seconds)",
          default: 15,
          min: 0,
          max: 120
        },
        {
          key: "reset",
          label: "Reset after inactive minutes",
          default: 30,
          min: 1,
          max: 180
        }
      ]
    }
  };

  // extension/focus-options.js
  function focusDefinition(id) {
    return Object.hasOwn(focus_settings_default, id) ? focus_settings_default[id] : null;
  }
  function focusOptions(id, saved) {
    const definition = focusDefinition(id);
    if (!definition) return null;
    return {
      hosts: definition.hosts,
      ...Object.fromEntries(
        definition.fields.map((field) => [field.key, field.default])
      ),
      ...saved
    };
  }
  function focusConfigs(configs, href) {
    const url = new URL(href);
    const result = /* @__PURE__ */ new Map();
    for (const config of configs) {
      if (config.package?.runtime !== "focus-tools-v1") continue;
      const options = focusOptions(config.pluginId, config.focus);
      if (options?.hosts.some((host) => siteAddressMatchesUrl(url, host)))
        result.set(config.pluginId, {
          ...options,
          endsAt: Math.max(
            result.get(config.pluginId)?.endsAt || 0,
            config.endsAt || 0
          )
        });
    }
    return result;
  }

  // extension/focus-navigation.js
  function focusPageKey(url) {
    if (url.hostname === "youtube.com" || url.hostname.endsWith(".youtube.com")) {
      if (url.pathname === "/watch")
        return "/watch?v=" + (url.searchParams.get("v") || "");
      if (url.pathname === "/results")
        return "/results?search_query=" + (url.searchParams.get("search_query") || "");
      return url.pathname;
    }
    return url.pathname + url.search;
  }

  // extension/focus-tracker.js
  var expiry = "session-expiry";
  var rabbit = "rabbit-hole-breaker";
  var fade = "attention-fade";
  var delay = "distraction-delay";
  var friction = "progressive-friction";
  var reality = "time-reality-check";
  var minute = 6e4;
  function trackFocus(previous, options, visit, now) {
    const old = previous || {};
    const newDocument = old.document !== visit.document;
    const newPage = newDocument || old.path !== visit.path || visit.returned;
    const gap = now - (old.seen || 0);
    const continuing = gap >= 0 && gap <= Math.max(30, options.get(friction)?.reset || 0) * minute;
    const sameTools = old.tools || [];
    const state = continuing ? { ...old } : { active: 0, pages: 0 };
    const config = (id) => options.get(id);
    const fresh = (id) => !continuing || !sameTools.includes(id);
    state.active += !newPage && visit.active && old.activePage ? Math.max(0, Math.min(gap, 4500)) : 0;
    state.activePage = visit.active;
    state.seen = now;
    state.document = visit.document;
    state.path = visit.path;
    state.tools = [...options.keys()];
    if (!config(delay) && !config(friction)) {
      state.waitUntil = 0;
      state.visits = 0;
    } else if (newDocument || visit.returned || config(delay) && fresh(delay) || config(friction) && fresh(friction)) {
      const sequence = config(friction);
      if (sequence) state.visits = visit.visitNumber || 1;
      const progressive = sequence ? [0, sequence.second, sequence.third, sequence.later][Math.min(state.visits - 1, 3)] : 0;
      state.waitUntil = now + 1e3 * Math.max(config(delay)?.delay || 0, progressive);
    }
    if (config(expiry)) {
      if (fresh(expiry))
        state.expireAt = state.active + config(expiry).minutes * minute;
      if (visit.action === "extend" && state.active >= state.expireAt)
        state.expireAt = state.active + config(expiry).extend * minute;
    }
    if (config(rabbit)) {
      if (fresh(rabbit) || visit.action === "continue")
        state.pages = visit.action === "continue" ? 0 : 1;
      else if (newPage) state.pages++;
    }
    if (config(fade)) {
      if (fresh(fade)) {
        state.fadeFrom = state.active;
        state.restoreUntil = 0;
      }
      if (visit.action === "restore")
        state.restoreUntil = now + config(fade).restore * minute;
      if (now < state.restoreUntil) state.fadeFrom = state.active;
    }
    return state;
  }
  function trackDomain(previous, tabId, foreground, now, until) {
    const old = previous?.until > now ? previous : null;
    const gap = old?.tabId === tabId ? Math.max(0, Math.min(now - old.seen, 2500)) : 0;
    return {
      total: (old?.total || 0) + gap,
      tabId: foreground ? tabId : old?.tabId === tabId ? null : old?.tabId ?? null,
      seen: foreground || old?.tabId === tabId ? now : old?.seen || now,
      until
    };
  }
  function focusTracker(api2, currentSnapshot) {
    let queue2 = Promise.resolve();
    const storage = api2.storage.session;
    function message(message2, sender, respond) {
      if (message2.type !== "focus_activity" && message2.type !== "focus_config")
        return false;
      if (sender.id !== api2.runtime.id || sender.frameId !== 0 || !Number.isInteger(sender.tab?.id) || !/^https?:\/\//.test(sender.url || ""))
        return false;
      const senderUrl = new URL(sender.url);
      let url = senderUrl;
      if (typeof message2.href === "string" && message2.href.length <= 8192) {
        try {
          const current = new URL(message2.href);
          if (current.origin === senderUrl.origin) url = current;
        } catch {
        }
      }
      const theme = () => {
        const { accent, theme: theme2 } = currentSnapshot()?.settings || {};
        return { accent, theme: theme2 };
      };
      if (message2.type === "focus_config") {
        respond({
          options: [
            ...focusConfigs(activePluginConfigs(currentSnapshot()), url.href)
          ],
          theme: theme()
        });
        return true;
      }
      if (typeof message2.document !== "string" || message2.document.length > 64)
        return false;
      const key = "focus-tab-" + sender.tab.id;
      const run = queue2.catch(() => {
      }).then(async () => {
        const options = focusConfigs(
          activePluginConfigs(currentSnapshot()),
          url.href
        );
        const tab = (await storage.get(key))[key] || { origin: "", sites: {} };
        const now = Date.now();
        const origin = url.origin;
        if (!options.size) {
          delete tab.sites[origin];
          await storage.set({ [key]: tab });
          return { options: [], theme: theme() };
        }
        const document = sender.documentId || message2.document;
        const previous = tab.sites[origin];
        const active = !!sender.tab.active && message2.active === true;
        const sequence = options.get(friction);
        let visits;
        let visitNumber;
        if (sequence) {
          ({ focusVisits: visits = {} } = await storage.get("focusVisits"));
          const last = visits[origin];
          const entry = previous?.document !== document || tab.origin !== origin || !previous?.tools.includes(friction);
          const count = entry ? (last && now - last.seen < sequence.reset * minute ? last.count : 0) + 1 : last?.count || 1;
          if (entry || active || !last) visits[origin] = { count, seen: now };
          visits = Object.fromEntries(
            Object.entries(visits).sort((a, b) => b[1].seen - a[1].seen).slice(0, 100)
          );
          visitNumber = count;
        }
        const state = trackFocus(
          previous,
          options,
          {
            document,
            path: focusPageKey(url),
            returned: tab.origin !== origin,
            active,
            action: message2.action,
            visitNumber
          },
          now
        );
        let totals;
        if (options.has(reality)) {
          ({ focusDomainTotals: totals = {} } = await storage.get("focusDomainTotals"));
          const domain = url.host.replace(/^www\./, "");
          const foreground = !!sender.tab.active && message2.foreground === true;
          const total = trackDomain(
            totals[domain],
            sender.tab.id,
            foreground,
            now,
            options.get(reality).endsAt
          );
          totals[domain] = total;
          state.domainActive = total.total;
          totals = Object.fromEntries(
            Object.entries(totals).filter(([, entry]) => entry.until > now).sort((a, b) => b[1].seen - a[1].seen).slice(0, 100)
          );
        }
        tab.origin = origin;
        tab.sites[origin] = state;
        const entries = Object.entries(tab.sites).sort((a, b) => b[1].seen - a[1].seen).slice(0, 24);
        tab.sites = Object.fromEntries(entries);
        await storage.set({
          [key]: tab,
          ...visits ? { focusVisits: visits } : {},
          ...totals ? { focusDomainTotals: totals } : {}
        });
        return { options: [...options], state, theme: theme() };
      });
      queue2 = run.then(
        respond,
        () => respond({ error: "Focus tools could not save this tab session." })
      );
      return true;
    }
    return {
      message,
      remove(tabId) {
        const key = "focus-tab-" + tabId;
        queue2 = queue2.catch(() => {
        }).then(() => storage?.remove(key)).catch(() => {
        });
      }
    };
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
  var keywordPlan = null;
  var lastSnapshotText = "";
  var regexSupport = /* @__PURE__ */ new Map();
  var bootedAt = Date.now();
  var resumeConnectionAt = 0;
  var initialization;
  var nativeReplyAt = 0;
  var failures = 0;
  var focus = focusTracker(chrome, () => snapshot);
  var pendingProbes = /* @__PURE__ */ new Set();
  var pluginTabs = /* @__PURE__ */ new Set();
  var focusTabs = /* @__PURE__ */ new Set();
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
    const configs = activePluginConfigs(state);
    if (!configs.length) return;
    const needsFocus = configs.some(
      (c) => c.package?.runtime === "focus-tools-v1"
    );
    for (const tab of await chrome.tabs.query({})) {
      if (!tab.id || !/^https?:/.test(tab.url || "")) continue;
      if (needsFocus && !focusTabs.has(tab.id)) {
        focusTabs.add(tab.id);
        try {
          const response = await chrome.tabs.sendMessage(tab.id, { type: "focus_ping" }, { frameId: 0 }).catch(() => null);
          if (!response?.ready) {
            await chrome.scripting.insertCSS({
              target: { tabId: tab.id },
              files: ["focus-content.css"]
            });
            await chrome.scripting.executeScript({
              target: { tabId: tab.id },
              files: ["focus-content.js"]
            });
          }
        } catch {
          focusTabs.delete(tab.id);
        }
      }
      if (pluginTabs.has(tab.id) || configs.every((c) => c.runtime === "focus-tools-v1"))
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
    focusTabs.delete(id);
    focus.remove(id);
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
    const keywordKey = JSON.stringify(keywordEntries(state));
    if (keywordPlan?.key !== keywordKey) {
      const result = await supportedKeywordRules(state, async (regex) => {
        if (regexSupport.has(regex)) return regexSupport.get(regex);
        const { isSupported } = await chrome.declarativeNetRequest.isRegexSupported({
          regex,
          isCaseSensitive: false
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
      const previous = /* @__PURE__ */ new Set([
        ...rules.flatMap((r) => r.condition.requestDomains || []),
        ...appliedReport?.domains || []
      ]);
      await chrome.declarativeNetRequest.updateDynamicRules({
        removeRuleIds: rules.map((r) => r.id),
        addRules: nextRules
      });
      const newlyBlocked = domains.filter((d) => !previous.has(d));
      if (newlyBlocked.length) {
        const tabs = await chrome.tabs.query({});
        for (const tab of tabs) {
          try {
            const url = new URL(tab.url || "");
            if (tab.id && newlyBlocked.some((d) => siteAddressMatchesUrl(url, d)))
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
    const snapshotText = JSON.stringify(state);
    await chrome.storage.local.set({
      ...snapshotText !== lastSnapshotText ? { snapshot: state } : {},
      blockedDomains: domains,
      connected,
      lastSync: connected ? Date.now() : (await chrome.storage.local.get("lastSync")).lastSync || 0,
      error: "",
      ruleReport: appliedReport,
      ruleWarnings: keywords.warnings.length ? "Some longer keywords exceed Chrome\u2019s encoded-rule limit. Basic URL matching and decoded navigation filtering remain active. Website blocking is fully applied." : ""
    });
    lastSnapshotText = snapshotText;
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
  chrome.webNavigation.onHistoryStateUpdated.addListener((details) => {
    if (details.frameId === 0 && /^https?:/.test(details.url))
      void chrome.tabs.sendMessage(details.tabId, { type: "focus_navigation" }, { frameId: 0 }).catch(() => {
      });
  });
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
  function disconnect(reason = "") {
    const previous = port;
    connectionEpoch++;
    port = null;
    try {
      previous?.disconnect();
    } catch {
    }
    disconnectPlugins();
    desktopVersion = "";
    applied = false;
    clearInterval(heartbeatTimer);
    chrome.storage.local.set({
      connected: false,
      error: reason
    });
    clearTimeout(reconnectTimer);
    failures++;
    void checkUpdate();
    reconnectTimer = setTimeout(
      connect,
      Math.max(Math.min(1e3 * failures, 5e3), resumeConnectionAt - Date.now())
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
      if (replyAge < 0 || replyAge > 9e3) {
        disconnect(
          "The desktop bridge stopped responding. Reconnecting automatically\u2026"
        );
      } else requestSync();
      return;
    }
    const epoch = ++connectionEpoch;
    try {
      const current = chrome.runtime.connectNative("com.lockin.bridge");
      port = current;
      nativeReplyAt = Date.now();
      current.onMessage.addListener((message) => {
        if (epoch !== connectionEpoch) return;
        nativeReplyAt = Date.now();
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
            disconnect(compatibilityError);
            return;
          }
          if (message.desktopInstall)
            current.postMessage({ type: "prepare_desktop_install" });
          failures = 0;
          handleComponentUpdate(message.update).catch(() => false).then((reloading) => {
            if (!reloading && epoch === connectionEpoch && port === current)
              enqueue(message.state, true).then(() => {
                if (message.test && applied) runProbe(message.test);
              });
          });
          checkUpdate();
          chrome.storage.local.set({
            desktopExtensionVersion: message.extensionVersion || ""
          });
        } else if (message.type === "reconnect_required") {
          disconnect(message.error);
        } else if (message.type === "test_started") {
          if (applied) runProbe(message.probe);
        } else if (message.type === "desktop_install_ready") {
          resumeConnectionAt = Date.now() + 15e3;
          chrome.storage.local.set({ resumeConnectionAt });
          disconnect();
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
        const reason = chrome.runtime.lastError?.message;
        if (epoch === connectionEpoch) {
          disconnect(
            reason ? `Native bridge unavailable: ${reason} Retrying automatically\u2026` : ""
          );
        }
      });
      requestSync();
      clearInterval(heartbeatTimer);
      heartbeatTimer = setInterval(connect, 2e3);
    } catch {
      disconnect();
    }
  }
  function initialize() {
    initialization ??= restoreConnection().catch((error) => {
      initialization = void 0;
      return chrome.storage.local.set({ connected: false, error: String(error) });
    });
    return initialization;
  }
  async function restoreConnection() {
    await chrome.alarms.create("reconcile", { periodInMinutes: 0.5 });
    const saved = await chrome.storage.local.get([
      "snapshot",
      "resumeConnectionAt"
    ]);
    resumeConnectionAt = Math.min(
      Number(saved.resumeConnectionAt) || 0,
      Date.now() + 15e3
    );
    snapshot = saved.snapshot || null;
    await chrome.storage.local.set({ connected: false });
    if (snapshot) void enqueue(snapshot, false);
    connect();
    void checkUpdate();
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
    await initialize();
    connect();
    if (snapshot)
      await enqueue(snapshot, !!port && Date.now() - nativeReplyAt < 9e3);
  });
  chrome.runtime.onStartup.addListener(() => {
    void initialize().then(connect);
  });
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
      disconnect();
      void initialize().then(connect);
      respond({ ok: true });
    }
  });
  chrome.runtime.onInstalled.addListener(() => {
    void initialize().then(connect);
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
  void initialize();
})();
