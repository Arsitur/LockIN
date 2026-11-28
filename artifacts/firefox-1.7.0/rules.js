import {
  scheduleActive,
  scheduleBoundaries,
  scheduledSites,
  scheduleCategoryIds,
} from './schedules.js';
export { scheduleActive } from './schedules.js';
export function getBlockedDomains(state, now = new Date()) {
  if (!state) return [];
  const domains = new Set(
    activeSessions(state, now.getTime()).flatMap((s) => s.domains),
  );
  for (const schedule of state.schedules || [])
    if (scheduleActive(schedule, now)) {
      for (const site of scheduledSites(state, schedule))
        domains.add(site.domain);
    }
  return [...domains].filter((d) => /^[a-z0-9.-]+$/.test(d)).sort();
}
export function makeRules(domains) {
  const types = [
    'main_frame',
    'sub_frame',
    'stylesheet',
    'script',
    'image',
    'font',
    'object',
    'xmlhttprequest',
    'ping',
    'csp_report',
    'media',
    'websocket',
    'other',
  ];
  return domains.flatMap((domain, i) => [
    {
      id: i * 2 + 1,
      priority: 1,
      action: { type: 'block' },
      condition: { requestDomains: [domain], resourceTypes: types },
    },
    {
      id: i * 2 + 2,
      priority: 1,
      action: { type: 'block' },
      condition: { initiatorDomains: [domain], resourceTypes: types },
    },
  ]);
}
export function keywordPattern(word, repeated = true) {
  const escape = (c) => c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return [...word.toLowerCase()]
    .map((char) => {
      const bytes = [...new TextEncoder().encode(char)];
      if (bytes.length > 1)
        return bytes
          .map(
            (b) =>
              `%${repeated ? '(?:25)*' : ''}${b.toString(16).padStart(2, '0')}`,
          )
          .join('');
      if (char === ' ') return '(?:%20|\\+| )';
      const code = bytes[0].toString(16).padStart(2, '0'),
        upper = char.toUpperCase().charCodeAt(0).toString(16).padStart(2, '0');
      return `(?:${escape(char)}|%${repeated ? '(?:25)*' : ''}${code === upper ? code : `(?:${code}|${upper})`})`;
    })
    .join('');
}
export function activeSessions(state, now = Date.now()) {
  return [
    ...(state?.sessions || []),
    ...(state?.session &&
    !(state.sessions || []).some((s) => s.id === state.session.id)
      ? [state.session]
      : []),
  ].filter((s) => s.endsAt > now);
}
export function getSiteRules(state, now = Date.now()) {
  if (!state) return [];
  const rules = activeSessions(state, now).flatMap(
    (s) =>
      s.siteRules ||
      s.domains.map((domain) => ({ domain, paths: [], exceptions: [] })),
  );
  for (const schedule of state.schedules || [])
    if (scheduleActive(schedule, new Date(now)))
      for (const site of scheduledSites(state, schedule))
        rules.push({
          domain: site.domain,
          paths: site.paths || [],
          exceptions: site.exceptions || [],
        });
  return [
    ...new Map(
      rules.map((r) => [JSON.stringify([r.domain, r.paths, r.exceptions]), r]),
    ).values(),
  ];
}
const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function canonicalPath(path) {
  try {
    const u = new URL('https://lockin.invalid' + path);
    return u.pathname + u.search;
  } catch {
    return path;
  }
}
export function makeSiteRules(sites) {
  let id = 1;
  const result = [];
  for (const domain of [...new Set(sites.map((r) => r.domain))].sort()) {
    const rules = sites
      .filter((r) => r.domain === domain)
      .map((r) => ({
        ...r,
        paths: r.paths.map(canonicalPath),
        exceptions: r.exceptions.map(canonicalPath),
      }));
    const blocked = (path) =>
      rules.some(
        (r) =>
          (!r.paths.length || r.paths.some((p) => path.startsWith(p))) &&
          !r.exceptions.some((p) => path.startsWith(p)),
      );
    const rootBlocked = blocked('');
    const prefixes = [
      ...new Set(rules.flatMap((r) => [...r.paths, ...r.exceptions])),
    ].sort((a, b) => a.length - b.length);
    const changes = [];
    for (const prefix of prefixes) {
      const parent = prefixes
        .filter((p) => p !== prefix && prefix.startsWith(p))
        .sort((a, b) => b.length - a.length)[0];
      const parentBlocked =
        parent === undefined ? rootBlocked : blocked(parent);
      if (blocked(prefix) !== parentBlocked)
        changes.push({ prefix, blocked: blocked(prefix) });
    }
    if (rootBlocked)
      result.push({
        id: id++,
        priority: 1,
        action: { type: 'block' },
        condition: { requestDomains: [domain], resourceTypes: resourceTypes() },
      });
    if (rootBlocked && !changes.length)
      result.push({
        id: id++,
        priority: 1,
        action: { type: 'block' },
        condition: {
          initiatorDomains: [domain],
          resourceTypes: resourceTypes(),
        },
      });
    for (const change of changes)
      result.push({
        id: id++,
        priority: 10 + change.prefix.length,
        action: { type: change.blocked ? 'block' : 'allow' },
        condition: {
          requestDomains: [domain],
          regexFilter: '^https?://[^/]+' + escapeRegex(change.prefix),
          isUrlFilterCaseSensitive: true,
          resourceTypes: resourceTypes(),
        },
      });
  }
  return result;
}
function resourceTypes() {
  return [
    'main_frame',
    'sub_frame',
    'stylesheet',
    'script',
    'image',
    'font',
    'object',
    'xmlhttprequest',
    'ping',
    'csp_report',
    'media',
    'websocket',
    'other',
  ];
}
export function keywordEntries(state, now = Date.now()) {
  if (!state) return [];
  const defaults = state.settings?.ruleDefaults || {
    keywordMatch: 'substring',
    keywordScope: 'url',
  };
  const policies = activeSessions(state, now).flatMap(
    (s) =>
      s.keywordPolicies || [
        {
          words:
            s.blockedKeywords ||
            (!s.label && state.settings?.keywordFilterEnabled
              ? state.settings.blockedKeywords
              : []) ||
            [],
          keywordMatch: 'substring',
          keywordScope: 'url',
        },
      ],
  );
  for (const schedule of state.schedules || [])
    if (scheduleActive(schedule, new Date(now)))
      for (const id of scheduleCategoryIds(state, schedule)) {
        const policy =
          state.categories?.find((c) => c.id === id)?.policy || state.settings;
        if (policy?.keywordFilterEnabled)
          policies.push({
            ...defaults,
            ...policy.ruleOptions,
            words: policy.blockedKeywords || [],
          });
      }
  return [
    ...new Map(
      policies
        .flatMap((p) =>
          (p.words || []).map((word) => ({
            word: word.trim().toLowerCase(),
            keywordMatch: p.keywordMatch || 'substring',
            keywordScope: p.keywordScope || 'url',
          })),
        )
        .filter((e) => e.word)
        .map((e) => [
          JSON.stringify([e.word, e.keywordMatch, e.keywordScope]),
          e,
        ]),
    ).values(),
  ].sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b), 'en'));
}
export function activeKeywords(state, now = Date.now()) {
  return [...new Set(keywordEntries(state, now).map((e) => e.word))].sort();
}
function scopedPattern(entry, encoded, repeated = true) {
  const pattern = encoded
    ? keywordPattern(entry.word, repeated)
    : escapeRegex(entry.word).replace(/ /g, '(?:%20|\\+)');
  const separator = repeated
    ? '%(?:25)*(?:20|2[b-f]|3[a-f]|40|5[b-e]|60|7[b-e])'
    : '%(?:20|2b)';
  const left = '(?:^|[^a-z0-9_%]|' + separator + ')';
  const right = '(?:$|[^a-z0-9_%]|' + separator + ')';
  if (entry.keywordScope === 'search') {
    const head =
      '^https?://(?:[^/]+\\.)?(?:google\\.[a-z.]+/(?:search|webhp)?|bing\\.com/search|duckduckgo\\.com/(?:html/?|lite/?)?)\\?(?:[^&]*&)*(?:q|query)=';
    return (
      head +
      (entry.keywordMatch === 'word'
        ? '(?:' + pattern + '|[^&]*' + left + pattern + ')' + right
        : '[^&]*' + pattern)
    );
  }
  return entry.keywordMatch === 'word' ? left + pattern + right : pattern;
}
export function keywordRules(state) {
  return keywordEntries(state).map((entry, i) => ({
    id: 100000 + i,
    priority: 1000,
    action: { type: 'block' },
    condition: {
      regexFilter: scopedPattern(entry, true),
      isUrlFilterCaseSensitive: false,
      resourceTypes: resourceTypes(),
    },
  }));
}
export async function supportedKeywordRules(state, checkRegex) {
  const entries = keywordEntries(state),
    candidates = keywordRules(state),
    rules = [],
    warnings = [];
  for (let i = 0; i < candidates.length; i++) {
    let supported = false;
    try {
      supported = await checkRegex(candidates[i].condition.regexFilter);
    } catch {}
    if (supported) {
      rules.push(candidates[i]);
      continue;
    }
    for (const pattern of [
      scopedPattern(entries[i], true, false),
      scopedPattern(entries[i], false),
    ]) {
      const fallback = {
        ...candidates[i],
        condition: { ...candidates[i].condition, regexFilter: pattern },
      };
      try {
        if (await checkRegex(pattern)) {
          rules.push(fallback);
          break;
        }
      } catch {}
    }
    warnings.push(entries[i].word);
  }
  return { rules, warnings };
}
export function matchedKeyword(url, state, now = Date.now()) {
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
        value = value.replace(/%([a-f\d]{2})/gi, (_, b) =>
          String.fromCharCode(parseInt(b, 16)),
        );
      }
    }
    return value.replace(/\+/g, ' ').toLowerCase();
  };
  for (const entry of keywordEntries(state, now)) {
    let text = String(url);
    if (entry.keywordScope === 'search') {
      if (
        !/(^|\.)(google\.[a-z.]+|bing\.com|duckduckgo\.com)$/i.test(
          parsed.hostname,
        )
      )
        continue;
      const path = parsed.pathname.toLowerCase();
      if (
        /(^|\.)google\./i.test(parsed.hostname)
          ? !['/', '/search', '/webhp'].includes(path)
          : /(^|\.)bing\.com$/i.test(parsed.hostname)
            ? path !== '/search'
            : !['/', '/html', '/html/', '/lite', '/lite/'].includes(path)
      )
        continue;
      text =
        parsed.searchParams.get('q') || parsed.searchParams.get('query') || '';
    }
    text = decode(text);
    if (
      entry.keywordMatch === 'word'
        ? new RegExp(
            '(^|[^\\p{L}\\p{N}_])' +
              escapeRegex(entry.word) +
              '($|[^\\p{L}\\p{N}_])',
            'iu',
          ).test(text)
        : text.includes(entry.word)
    )
      return entry.word;
  }
  return null;
}
function utf8Sort(a, b) {
  const x = new TextEncoder().encode(a),
    y = new TextEncoder().encode(b);
  for (let i = 0; i < Math.min(x.length, y.length); i++)
    if (x[i] !== y[i]) return x[i] - y[i];
  return x.length - y.length;
}
export function coverageFingerprint(state) {
  const sites = [
    ...new Set(
      getSiteRules(state).map((r) =>
        JSON.stringify([r.domain, r.paths, r.exceptions]),
      ),
    ),
  ].sort(utf8Sort);
  const words = [
    ...new Set(
      keywordEntries(state).map((e) =>
        JSON.stringify([
          [...e.word.trim()].map((c) => c.toLowerCase()).join(''),
          e.keywordMatch,
          e.keywordScope,
        ]),
      ),
    ),
  ].sort(utf8Sort);
  const text = 'sites\n' + sites.join('\n') + '\nkeywords\n' + words.join('\n');
  let hash = 2166136261;
  for (const b of new TextEncoder().encode(text))
    hash = Math.imul(hash ^ b, 16777619) >>> 0;
  return hash.toString(16).padStart(8, '0');
}
export function nextBoundary(state, now = new Date()) {
  if (!state) return null;
  const times = [];
  times.push(...activeSessions(state, now.getTime()).map((s) => s.endsAt));
  for (const schedule of state.schedules || [])
    times.push(...scheduleBoundaries(schedule, now));
  return times.length ? Math.min(...times) : null;
}
