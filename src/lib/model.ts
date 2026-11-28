import {
  defaultPluginOptions,
  type PluginOptions,
  type PluginBinding,
} from './plugins';
import {
  scheduleActive as activeSchedule,
  scheduleOccurrenceEnd as occurrenceEnd,
  scheduledSites as sitesForSchedule,
  scheduledApps as appsForSchedule,
  scheduleCategoryIds as categoriesForSchedule,
  scheduleBoundaries,
} from '../../extension/schedules.js';
export type Category = {
  plugins?: PluginBinding[];
  id: string;
  name: string;
  color: string;
  icon: string;
  policy?: CategoryPolicy;
  durationMinutes?: number;
};
export type Site = {
  id: string;
  name: string;
  domain: string;
  categoryId: string;
  enabled: boolean;
  categoryDisabled?: boolean;
  customIcon?: string;
  createdAt?: number;
  durationMinutes?: number;
  paths?: string[];
  exceptions?: string[];
};
export type RuleOptions = {
  keywordMatch: 'substring' | 'word';
  keywordScope: 'url' | 'search';
};
export type SiteRule = {
  domain: string;
  paths: string[];
  exceptions: string[];
};
export type KeywordPolicy = RuleOptions & { words: string[] };
export type FocusProfile = {
  id: string;
  name: string;
  icon: string;
  color: string;
  entries: { categoryId: string; durationMinutes: number }[];
};
export type Application = {
  id: string;
  name: string;
  path: string;
  categoryId: string;
  enabled: boolean;
  categoryDisabled?: boolean;
  durationMinutes?: number;
  createdAt?: number;
};
export type Protection = {
  phraseEnabled: boolean;
  phrase: string;
  steps: number;
  waitMinutes: number;
};
export type CategoryPolicy = {
  protection: Protection;
  keywordFilterEnabled: boolean;
  blockedKeywords: string[];
  strictNetworkGuard: boolean;
  ruleOptions?: RuleOptions | null;
};
export type Session = {
  id: string;
  siteIds: string[];
  domains: string[];
  startedAt: number;
  endsAt: number;
  testMode: boolean;
  protection: Protection;
  appIds?: string[];
  appPaths?: string[];
  categoryIds?: string[];
  policyCategoryId?: string;
  label?: string;
  blockedKeywords?: string[];
  strictNetworkGuard?: boolean;
  unlock?: UnlockProgress | null;
  siteRules?: SiteRule[];
  keywordPolicies?: KeywordPolicy[];
};
export type Schedule = {
  id: string;
  name: string;
  categoryIds: string[];
  days: number[];
  start: string;
  end: string;
  enabled: boolean;
  allDay?: boolean;
  activeUntil?: number;
  skipUntil?: number;
  mode?: 'block' | 'allow' | 'once';
  siteIds?: string[];
  appIds?: string[];
  startsAt?: number;
  endsAt?: number;
  batchId?: string;
};
export type SessionLog = {
  id: string;
  startedAt: number;
  endedAt: number;
  plannedEnd: number;
  siteCount: number;
  completed: boolean;
  testMode: boolean;
  categoryIds?: string[];
  label?: string;
};
export type FocusAction = {
  id: string;
  label: string;
  categoryIds: string[];
  siteIds: string[];
  appIds: string[];
  profileId?: string;
  profileEntries?: FocusProfile['entries'];
  mode: 'duration' | 'until' | 'delay';
  durationMinutes: number;
  clock?: string;
  delayMinutes?: number;
};
export type Experience = {
  density: 'comfortable' | 'compact';
  textScale: number;
  highContrast: boolean;
  pins: FocusAction[];
  recents: FocusAction[];
  onboardingDismissed: boolean;
  warningMinutes: number;
};
export const defaultExperience: Experience = {
  density: 'comfortable',
  textScale: 100,
  highContrast: false,
  pins: [],
  recents: [],
  onboardingDismissed: false,
  warningMinutes: 0,
};
export type Settings = {
  pluginSettings: Record<string, PluginOptions>;
  experience: Experience;
  theme: 'dark' | 'light' | 'system';
  accent: string;
  protection: Protection;
  testMode: boolean;
  savedAccents: string[];
  durationPresets: number[];
  durationUsage: Record<string, number>;
  websiteIcons: 'svg' | 'custom';
  websiteFavicons: boolean;
  keywordFilterEnabled: boolean;
  blockedKeywords: string[];
  strictNetworkGuard: boolean;
  ruleDefaults: RuleOptions;
  completionChime: boolean;
  appBlockSound: boolean;
};
export type AppState = {
  version: number;
  revision?: number;
  categories: Category[];
  sites: Site[];
  apps: Application[];
  schedules: Schedule[];
  session: Session | null; // Legacy migration only.
  sessions: Session[];
  history: SessionLog[];
  settings: Settings;
  profiles: FocusProfile[];
  elementOrder: string[];
};
export type UnlockProgress = { step: number; readyAt: number; total: number };
export const uid = () => crypto.randomUUID();
export const accents = ['#d8edab', '#c6b7f5', '#a6d9ed', '#f0b5a1', '#f2d58c'];
export const categoryColors = [
  ...accents,
  '#f472b6',
  '#fb7185',
  '#ef4444',
  '#f97316',
  '#fbbf24',
  '#a3e635',
  '#34d399',
  '#14b8a6',
  '#22d3ee',
  '#38bdf8',
  '#60a5fa',
  '#818cf8',
  '#a78bfa',
  '#c084fc',
  '#e879f9',
  '#e2e8f0',
  '#94a3b8',
  '#a8a29e',
];
export const categoryIcons = [
  'social',
  'play',
  'bag',
  'layers',
  'coffee',
  'sparkles',
  'grid',
  'clock',
  'globe',
  'game',
  'book',
  'news',
  'work',
  'heart',
  'music',
  'code',
  'learn',
  'fitness',
  'camera',
  'palette',
  'flame',
  'leaf',
  'message',
  'film',
  'trophy',
  'cloud',
  'bot',
  'compass',
  'shield',
  'moon',
  'zap',
  'monitor',
];
export const defaultState: AppState = {
  version: 1,
  revision: 0,
  categories: [
    { id: 'social', name: 'Social media', color: '#c6b7f5', icon: 'social' },
    {
      id: 'entertainment',
      name: 'Entertainment',
      color: '#e7b896',
      icon: 'play',
    },
    { id: 'shopping', name: 'Shopping', color: '#a7cfbf', icon: 'bag' },
  ],
  sites: [
    {
      id: 'instagram',
      name: 'Instagram',
      domain: 'instagram.com',
      categoryId: 'social',
      enabled: true,
    },
    {
      id: 'x',
      name: 'X / Twitter',
      domain: 'x.com',
      categoryId: 'social',
      enabled: true,
    },
    {
      id: 'reddit',
      name: 'Reddit',
      domain: 'reddit.com',
      categoryId: 'social',
      enabled: true,
    },
    {
      id: 'tiktok',
      name: 'TikTok',
      domain: 'tiktok.com',
      categoryId: 'social',
      enabled: true,
    },
    {
      id: 'youtube',
      name: 'YouTube',
      domain: 'youtube.com',
      categoryId: 'entertainment',
      enabled: true,
    },
    {
      id: 'netflix',
      name: 'Netflix',
      domain: 'netflix.com',
      categoryId: 'entertainment',
      enabled: false,
    },
    {
      id: 'twitch',
      name: 'Twitch',
      domain: 'twitch.tv',
      categoryId: 'entertainment',
      enabled: true,
    },
    {
      id: 'amazon',
      name: 'Amazon',
      domain: 'amazon.com',
      categoryId: 'shopping',
      enabled: false,
    },
  ],
  schedules: [],
  apps: [],
  session: null,
  sessions: [],
  history: [],
  profiles: [],
  elementOrder: [],
  settings: {
    completionChime: false,
    appBlockSound: true,
    pluginSettings: {},
    experience: structuredClone(defaultExperience),
    theme: 'dark',
    accent: accents[0],
    testMode: false,
    savedAccents: [],
    durationPresets: [25, 45, 60],
    durationUsage: {},
    websiteIcons: 'svg',
    websiteFavicons: false,
    keywordFilterEnabled: false,
    blockedKeywords: ['porn', 'sex', 'hentai', 'fuck'],
    strictNetworkGuard: false,
    ruleDefaults: { keywordMatch: 'substring', keywordScope: 'url' },
    protection: {
      phraseEnabled: true,
      phrase: 'I am choosing distraction over my goals.',
      steps: 2,
      waitMinutes: 1,
    },
  },
};

export { normalizeSiteAddress as normalizeDomain } from '../../extension/site-address.js';
export function scheduleActive(schedule: Schedule, now = new Date()): boolean {
  return activeSchedule(schedule, now);
}
export function scheduledSites(state: AppState, schedule: Schedule): Site[] {
  return sitesForSchedule(state, schedule);
}
export function scheduledApps(
  state: AppState,
  schedule: Schedule,
): Application[] {
  return appsForSchedule(state, schedule);
}
export function scheduleCategoryIds(
  state: AppState,
  schedule: Schedule,
): string[] {
  return categoriesForSchedule(state, schedule);
}
export function hasScheduleTargets(schedule: Schedule) {
  return !!(
    schedule.categoryIds.length ||
    schedule.siteIds?.length ||
    schedule.appIds?.length
  );
}
export function pruneScheduleTargets(state: AppState) {
  state.schedules = state.schedules
    .map((s) => {
      const categoryIds = s.categoryIds.filter((id) =>
          state.categories.some((c) => c.id === id),
        ),
        siteIds = (s.siteIds || []).filter((id) =>
          state.sites.some((x) => x.id === id),
        ),
        appIds = (s.appIds || []).filter((id) =>
          state.apps.some((x) => x.id === id),
        );
      if (
        categoryIds.length === s.categoryIds.length &&
        siteIds.length === (s.siteIds || []).length &&
        appIds.length === (s.appIds || []).length
      )
        return s;
      return { ...s, categoryIds, siteIds, appIds };
    })
    .filter(hasScheduleTargets);
}
export function blockedDomains(state: AppState, now = Date.now()): Set<string> {
  const result = new Set(activeSessions(state, now).flatMap((s) => s.domains));
  for (const schedule of state.schedules)
    if (scheduleActive(schedule, new Date(now))) {
      scheduledSites(state, schedule).forEach((s) => result.add(s.domain));
    }
  return result;
}
export function scheduleOccurrenceEnd(
  schedule: Schedule,
  now = new Date(),
): number {
  return occurrenceEnd(schedule, now);
}
export function blockedAppPaths(
  state: AppState,
  now = Date.now(),
): Set<string> {
  const paths = new Set(
    activeSessions(state, now).flatMap((s) => s.appPaths || []),
  );
  for (const schedule of state.schedules)
    if (scheduleActive(schedule, new Date(now))) {
      scheduledApps(state, schedule).forEach((a) => paths.add(a.path));
    }
  return paths;
}
export function frequentDurations(state: AppState): number[] {
  return [...state.settings.durationPresets].sort(
    (a, b) =>
      (state.settings.durationUsage[String(b)] || 0) -
      (state.settings.durationUsage[String(a)] || 0),
  );
}
export function hydrateState(raw: AppState): AppState {
  const settings = { ...defaultState.settings, ...raw.settings };
  const legacy = raw.session
    ? {
        ...raw.session,
        label: raw.session.label || 'Existing focus session',
        strictNetworkGuard:
          raw.session.strictNetworkGuard ?? settings.strictNetworkGuard,
        blockedKeywords:
          raw.session.blockedKeywords ||
          (settings.keywordFilterEnabled ? settings.blockedKeywords : []),
      }
    : null;
  return {
    ...raw,
    revision: raw.revision || 0,
    apps: raw.apps || [],
    profiles: raw.profiles || [],
    elementOrder: raw.elementOrder || [],
    sessions: [
      ...(raw.sessions || []),
      ...(raw.session &&
      !(raw.sessions || []).some((s) => s.id === raw.session!.id)
        ? [legacy!]
        : []),
    ],
    session: null,
    categories: raw.categories.map((c) => ({
      ...c,
      policy: c.policy || categoryPolicy({ ...raw, settings }, c.id),
    })),
    settings: {
      ...defaultState.settings,
      ...raw.settings,
      experience: { ...defaultExperience, ...raw.settings.experience },
      pluginSettings: Object.fromEntries(
        [
          ...new Set([
            ...Object.keys(raw.settings.pluginSettings || {}),
            ...raw.categories.flatMap((c) =>
              (c.plugins || []).map((p) => p.pluginId),
            ),
          ]),
        ].map((id) => [
          id,
          { ...defaultPluginOptions(), ...raw.settings.pluginSettings?.[id] },
        ]),
      ),
      savedAccents: raw.settings.savedAccents || [],
      durationPresets: raw.settings.durationPresets || [25, 45, 60],
      durationUsage: raw.settings.durationUsage || {},
    },
  };
}
export function activeSessions(state: AppState, now = Date.now()): Session[] {
  return [
    ...(state.sessions || []),
    ...(state.session &&
    !(state.sessions || []).some((s) => s.id === state.session!.id)
      ? [state.session]
      : []),
  ].filter((s) => s.endsAt > now);
}
export function categoryPolicy(state: AppState, id: string): CategoryPolicy {
  return (
    state.categories.find((c) => c.id === id)?.policy || {
      protection: structuredClone(state.settings.protection),
      keywordFilterEnabled: state.settings.keywordFilterEnabled,
      blockedKeywords: [...state.settings.blockedKeywords],
      strictNetworkGuard: state.settings.strictNetworkGuard,
    }
  );
}
export function sessionCategoryIds(
  state: AppState,
  session?: Session,
): string[] {
  const s = session || state.session;
  return s
    ? s.categoryIds || [
        ...new Set([
          ...state.sites
            .filter((x) => s.siteIds.includes(x.id))
            .map((x) => x.categoryId),
          ...state.apps
            .filter((x) => s.appIds?.includes(x.id))
            .map((x) => x.categoryId),
        ]),
      ]
    : [];
}
export function inheritActiveCategories(
  before: AppState,
  next: AppState,
  now = Date.now(),
) {
  for (const prior of activeSessions(before, now)) {
    const s =
      next.sessions?.find((s) => s.id === prior.id) ||
      (next.session?.id === prior.id ? next.session : null);
    if (!s) continue;
    const ids = sessionCategoryIds(before, prior);
    s.categoryIds = ids;
    for (const site of next.sites)
      if (
        !site.categoryDisabled &&
        ids.includes(site.categoryId) &&
        !before.sites.some(
          (old) =>
            old.id === site.id &&
            old.domain === site.domain &&
            !old.categoryDisabled &&
            old.categoryId === site.categoryId,
        )
      ) {
        s.siteRules ??= s.domains.map((domain) => ({
          domain,
          paths: [],
          exceptions: [],
        }));
        const rule = {
          domain: site.domain,
          paths: [...(site.paths || [])],
          exceptions: [...(site.exceptions || [])],
        };
        if (
          !s.siteRules.some((r) => JSON.stringify(r) === JSON.stringify(rule))
        )
          s.siteRules.push(rule);
        s.domains = [...new Set([...s.domains, site.domain])];
        s.siteIds = [...new Set([...s.siteIds, site.id])];
      }
    for (const app of next.apps)
      if (
        !app.categoryDisabled &&
        ids.includes(app.categoryId) &&
        !before.apps.some(
          (old) =>
            old.id === app.id &&
            old.path === app.path &&
            !old.categoryDisabled &&
            old.categoryId === app.categoryId,
        )
      ) {
        s.appPaths = [...new Set([...(s.appPaths || []), app.path])];
        s.appIds = [...new Set([...(s.appIds || []), app.id])];
      }
  }
}
export function categoryLockedUntil(
  state: AppState,
  id: string,
  now = Date.now(),
): number | null {
  const ends = activeSessions(state, now)
    .filter((s) => sessionCategoryIds(state, s).includes(id))
    .map((s) => s.endsAt);
  for (const schedule of state.schedules)
    if (
      scheduleCategoryIds(state, schedule).includes(id) &&
      scheduleActive(schedule, new Date(now))
    )
      ends.push(scheduleOccurrenceEnd(schedule, new Date(now)));
  return ends.length ? Math.max(...ends) : null;
}
export function categoryPolicyLocked(
  state: AppState,
  id: string,
  now = Date.now(),
): boolean {
  return (
    activeSessions(state, now).some(
      (s) =>
        !s.testMode &&
        (s.policyCategoryId === id ||
          sessionCategoryIds(state, s).includes(id)),
    ) ||
    (!state.settings.testMode &&
      state.schedules.some(
        (s) =>
          scheduleCategoryIds(state, s).includes(id) &&
          scheduleActive(s, new Date(now)),
      ))
  );
}
export function accentContrast(hex: string): string {
  const rgb = hex
    .slice(1)
    .match(/../g)!
    .map((c) => {
      const v = parseInt(c, 16) / 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
  return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722 > 0.32
    ? '#162012'
    : '#ffffff';
}
export function formatTime(ms: number) {
  const seconds = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(seconds / 3600),
    m = Math.floor((seconds % 3600) / 60),
    s = seconds % 60;
  return h
    ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
    : `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
export function nextScheduleLabel(schedules: Schedule[], now = new Date()) {
  const active = schedules.find((s) => scheduleActive(s, now));
  if (active)
    return `${active.name} · locked until ${new Date(scheduleOccurrenceEnd(active, now)).toLocaleString('en', { weekday: 'short', hour: '2-digit', minute: '2-digit' })}`;
  const next = schedules
    .filter((s) => s.enabled)
    .map((schedule) => ({
      schedule,
      time: scheduleBoundaries(schedule, now)[0],
    }))
    .filter((s) => s.time)
    .sort((a, b) => a.time - b.time)[0];
  return next
    ? `${next.schedule.name} · ${new Date(next.time).toLocaleString('en', { weekday: 'short', hour: '2-digit', minute: '2-digit' })}`
    : 'Give your best hours a little protection.';
}
