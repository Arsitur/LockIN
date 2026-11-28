import {
  activeSessions,
  categoryPolicy,
  scheduleActive,
  scheduleOccurrenceEnd,
  scheduledSites,
  scheduledApps,
  type AppState,
  type FocusAction,
} from './model';
import { scheduleBoundaries } from '../../extension/schedules.js';
import { matchedKeyword } from '../../extension/rules.js';
import {
  siteAddressCovers,
  siteAddressMatchesUrl,
} from '../../extension/site-address.js';
import type { ElementEntry } from './elements';
export const domainMatches = siteAddressCovers;
export function lockReasons(
  state: AppState,
  entry: ElementEntry,
  now = Date.now(),
) {
  const reasons: {
    id: string;
    label: string;
    kind: string;
    end: number;
    details: string;
  }[] = [];
  for (const s of activeSessions(state, now))
    if (
      entry.kind === 'site'
        ? s.domains.some((d) => domainMatches(entry.address, d)) ||
          !!matchedKeyword('https://' + entry.address, {
            ...state,
            sessions: [s],
            session: null,
            schedules: [],
          })
        : (s.appPaths || []).some(
            (p) => p.toLowerCase() === entry.address.toLowerCase(),
          )
    )
      reasons.push({
        id: s.id,
        label: s.label || 'Manual timer',
        kind: 'Timer',
        end: s.endsAt,
        details: `${s.categoryIds?.length ? 'Whole category · captures active elements' : 'Individual element'} · ${s.protection.steps} unlock steps · ${s.protection.waitMinutes} min unlock wait${s.protection.phraseEnabled ? ' · exact phrase required' : ''}${s.blockedKeywords?.length ? ` · ${s.blockedKeywords.length} captured keyword rules` : ''}`,
      });
  for (const s of state.schedules.filter((s) =>
    scheduleActive(s, new Date(now)),
  ))
    if (
      entry.kind === 'site'
        ? scheduledSites(state, s).some((x) =>
            domainMatches(entry.address, x.domain),
          )
        : scheduledApps(state, s).some(
            (x) => x.path.toLowerCase() === entry.address.toLowerCase(),
          )
    )
      reasons.push({
        id: s.id,
        label: s.name,
        kind: s.mode === 'allow' ? 'Outside available hours' : 'Schedule',
        end: scheduleOccurrenceEnd(s, new Date(now)),
        details: s.categoryIds.length
          ? 'Whole category · selection does not change this lock'
          : 'Targets this element',
      });
  return reasons.sort((a, b) => b.end - a.end);
}
export function upcomingSchedules(state: AppState, now = Date.now()) {
  return state.schedules
    .flatMap((s) => {
      const start = scheduleBoundaries(s, new Date(now)).find(
        (t: number) =>
          scheduleActive(s, new Date(t)) && !scheduleActive(s, new Date(t - 1)),
      );
      return start
        ? [
            {
              schedule: s,
              start,
              end: scheduleOccurrenceEnd(s, new Date(start)),
              apps: scheduledApps(state, s),
            },
          ]
        : [];
    })
    .sort((a, b) => a.start - b.start);
}
export type SortMode = 'manual' | 'name' | 'added' | 'category' | 'unlock';
export function sortedElements(
  entries: ElementEntry[],
  mode: SortMode,
  state: AppState,
  now = Date.now(),
) {
  if (mode === 'manual') return entries;
  return [...entries].sort((a, b) =>
    mode === 'name'
      ? a.name.localeCompare(b.name)
      : mode === 'category'
        ? (
            state.categories.find((c) => c.id === a.categoryId)?.name || ''
          ).localeCompare(
            state.categories.find((c) => c.id === b.categoryId)?.name || '',
          ) || a.name.localeCompare(b.name)
        : mode === 'added'
          ? ((b as any).createdAt || 0) - ((a as any).createdAt || 0)
          : (lockReasons(state, a, now)[0]?.end || Infinity) -
            (lockReasons(state, b, now)[0]?.end || Infinity),
  );
}
export function testCategoryUrl(
  state: AppState,
  categoryId: string,
  input: string,
) {
  let url: URL;
  try {
    url = new URL(input.includes('://') ? input : 'https://' + input);
    if (!['http:', 'https:'].includes(url.protocol)) throw Error();
  } catch {
    return {
      valid: false,
      blocked: false,
      reasons: ['Enter a valid HTTP or HTTPS URL.'],
    };
  }
  const policy = categoryPolicy(state, categoryId),
    sites = state.sites.filter(
      (s) =>
        s.categoryId === categoryId && siteAddressMatchesUrl(url, s.domain),
    );
  const preview = structuredClone(state);
  preview.schedules = [];
  preview.sessions = [
    {
      id: 'preview',
      startedAt: Date.now(),
      endsAt: Date.now() + 60000,
      siteIds: [],
      domains: [],
      testMode: true,
      protection: policy.protection,
      keywordPolicies: policy.keywordFilterEnabled
        ? [
            {
              ...state.settings.ruleDefaults,
              ...policy.ruleOptions,
              words: policy.blockedKeywords,
            },
          ]
        : [],
    },
  ];
  preview.session = null;
  const word = matchedKeyword(url.href, preview);
  const reasons: string[] = [];
  let blocked = false;
  if (word) {
    blocked = true;
    reasons.push(
      `Keyword: ${typeof word === 'string' ? word : JSON.stringify(word)}`,
    );
  }
  const canonical = (p: string) => {
    const u = new URL(p, 'https://lockin.invalid');
    return u.pathname + u.search;
  };
  const path = url.pathname + url.search;
  for (const site of sites) {
    const exception = (site.exceptions || []).find((p) =>
      path.startsWith(canonical(p)),
    );
    const match =
      !site.paths?.length ||
      site.paths.some((p) => path.startsWith(canonical(p)));
    if (match && !exception) {
      blocked = true;
      reasons.push(
        `${site.name}: ${site.paths?.length ? 'matching page prefix' : 'whole website'}`,
      );
    } else
      reasons.push(
        `${site.name}: ${exception ? 'exception ' + exception : 'outside blocked page prefixes'}`,
      );
  }
  if (!reasons.length)
    reasons.push(
      'No website or keyword rule in this category matches this URL.',
    );
  return { valid: true, blocked, reasons };
}
export function actionLabel(action: FocusAction) {
  return action.profileId
    ? 'Profile durations'
    : action.mode === 'until'
      ? `Until ${action.clock}`
      : action.mode === 'delay'
        ? `After ${action.delayMinutes}m · ${action.durationMinutes}m`
        : `${action.durationMinutes} min`;
}
export function recipeKey(a: FocusAction) {
  return JSON.stringify([
    a.categoryIds,
    a.siteIds,
    a.appIds,
    a.profileId,
    a.profileEntries,
    a.mode,
    a.durationMinutes,
    a.mode === 'until' ? a.clock : undefined,
    a.mode === 'delay' ? a.delayMinutes : undefined,
  ]);
}
