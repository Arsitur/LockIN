import { scheduleSegments } from '../../extension/schedules.js';
import packageInfo from '../../package.json' with { type: 'json' };
import {
  activeSessions,
  categoryPolicy,
  hydrateState,
  scheduleOccurrenceEnd,
  scheduleCategoryIds,
  type AppState,
  type Session,
  type Site,
  type SiteRule,
  type RuleOptions,
} from './model';

export const appVersion = packageInfo.version;
export const siteRule = (site: Site): SiteRule => ({
  domain: site.domain,
  paths: [...(site.paths || [])],
  exceptions: [...(site.exceptions || [])],
});
export const ruleOptions = (state: AppState, id: string): RuleOptions =>
  categoryPolicy(state, id).ruleOptions ||
  state.settings.ruleDefaults || {
    keywordMatch: 'substring',
    keywordScope: 'url',
  };
export function sessionCategories(s: Session) {
  return s.categoryIds?.length
    ? s.categoryIds
    : s.policyCategoryId
      ? [s.policyCategoryId]
      : [];
}
export type Interval = { start: number; end: number };
export function unionDuration(intervals: Interval[]): number {
  const sorted = intervals
    .filter(
      (i) =>
        Number.isFinite(i.start) && Number.isFinite(i.end) && i.end > i.start,
    )
    .sort((a, b) => a.start - b.start);
  let end = -Infinity,
    total = 0;
  for (const i of sorted) {
    total += Math.max(0, i.end - Math.max(end, i.start));
    end = Math.max(end, i.end);
  }
  return total;
}
export function focusStats(state: AppState, now = Date.now()) {
  const logs = [
    ...state.history
      .filter((s) => !s.testMode)
      .map((s) => ({
        start: s.startedAt,
        end: Math.min(s.endedAt, now),
        ids: s.categoryIds || [],
        label: s.label,
      })),
    ...activeSessions(state, now)
      .filter((s) => !s.testMode)
      .map((s) => ({
        start: s.startedAt,
        end: Math.min(s.endsAt, now),
        ids: sessionCategories(s),
        label: s.label,
      })),
  ];
  const categories = state.categories.map((c) => ({
    ...c,
    minutes: Math.floor(
      unionDuration(logs.filter((l) => l.ids.includes(c.id))) / 60000,
    ),
  }));
  const days = Array.from({ length: 7 }, (_, i) => {
    const start = new Date(now);
    start.setDate(start.getDate() - 6 + i);
    start.setHours(0, 0, 0, 0);
    const end = new Date(start);
    end.setDate(end.getDate() + 1);
    return {
      label: start.toLocaleDateString('en', { weekday: 'short' }),
      date: start.getTime(),
      minutes: Math.floor(
        unionDuration(
          logs.map((l) => ({
            start: Math.max(l.start, start.getTime()),
            end: Math.min(l.end, end.getTime()),
          })),
        ) / 60000,
      ),
    };
  });
  return {
    minutes: Math.floor(unionDuration(logs) / 60000),
    categoryMinutes: categories.reduce((a, c) => a + c.minutes, 0),
    categories,
    days,
    completed: state.history.filter((s) => !s.testMode && s.completed).length,
  };
}
export type DayPeriod = Interval & {
  id: string;
  categoryId: string;
  label: string;
  kind: 'schedule' | 'timer' | 'available';
  active: boolean;
};
export function dayPeriods(state: AppState, date = new Date()): DayPeriod[] {
  const day = new Date(date);
  day.setHours(0, 0, 0, 0);
  const end = new Date(day);
  end.setDate(end.getDate() + 1);
  const periods: DayPeriod[] = [];
  for (const schedule of state.schedules.filter((s) => s.enabled)) {
    for (const allowed of schedule.mode === 'allow' ? [false, true] : [false]) {
      for (const part of scheduleSegments(
        schedule,
        day.getTime(),
        end.getTime(),
        allowed,
      ))
        for (const categoryId of scheduleCategoryIds(state, schedule))
          periods.push({
            ...part,
            id: `${schedule.id}-${categoryId}-${part.start}-${allowed}`,
            categoryId,
            label:
              schedule.name +
              (schedule.mode === 'allow'
                ? allowed
                  ? ' · available'
                  : ' · blocked'
                : ''),
            kind: allowed ? 'available' : 'schedule',
            active: part.start <= date.getTime() && part.end > date.getTime(),
          });
    }
  }
  for (const s of state.sessions || [])
    if (s.endsAt > day.getTime() && s.startedAt < end.getTime())
      for (const categoryId of sessionCategories(s))
        periods.push({
          id: `${s.id}-${categoryId}`,
          categoryId,
          label: s.label || 'Focus timer',
          kind: 'timer',
          start: Math.max(day.getTime(), s.startedAt),
          end: Math.min(end.getTime(), s.endsAt),
          active: s.startedAt <= date.getTime() && s.endsAt > date.getTime(),
        });
  return periods.sort((a, b) => a.start - b.start);
}
export function parsePaths(text: string): string[] {
  const values = [
    ...new Set(
      text
        .split(/[\n,]/)
        .map((s) => s.trim())
        .filter(Boolean),
    ),
  ];
  if (
    values.length > 20 ||
    values.some(
      (p) =>
        !p.startsWith('/') ||
        p.startsWith('//') ||
        p.length > 120 ||
        /[\s#]/.test(p),
    )
  )
    throw new Error(
      'Use up to 20 paths beginning with /, without spaces or fragments (120 characters each).',
    );
  return values;
}
export function configuration(state: AppState) {
  return {
    format: 'lockin-config',
    formatVersion: 1,
    appVersion,
    exportedAt: Date.now(),
    state: {
      ...structuredClone(state),
      sessions: [],
      session: null,
      history: [],
      revision: 0,
    },
  };
}
export function importedState(text: string, current: AppState): AppState {
  if (text.length > 8 * 1024 * 1024)
    throw new Error('Configuration files must be smaller than 8 MB.');
  let raw: any;
  try {
    raw = JSON.parse(text);
  } catch {
    throw new Error('This file is not valid JSON.');
  }
  raw = raw.format === 'lockin-config' ? raw.state : raw.state || raw;
  if (
    raw?.version !== 1 ||
    !Array.isArray(raw.categories) ||
    !Array.isArray(raw.sites) ||
    !Array.isArray(raw.schedules) ||
    !raw.settings
  )
    throw new Error('This is not a LockIN configuration.');
  const next = hydrateState(raw);
  next.sessions = structuredClone(current.sessions);
  next.session = null;
  next.history = structuredClone(current.history);
  next.revision = current.revision;
  if (
    next.categories.length > 100 ||
    next.sites.length > 2000 ||
    next.profiles.length > 50
  )
    throw new Error('This configuration exceeds the supported limits.');
  return next;
}

export function dialogFocus(node: HTMLElement, close?: () => void) {
  const previous = document.activeElement as HTMLElement | null,
    overflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() =>
    node
      .querySelector<HTMLElement>('button:not(:disabled),input,select,textarea')
      ?.focus(),
  );
  const key = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      close?.();
      return;
    }
    if (e.key !== 'Tab') return;
    const fields = [
      ...node.querySelectorAll<HTMLElement>(
        'button:not(:disabled),input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[href]',
      ),
    ];
    const first = fields[0],
      last = fields.at(-1);
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last?.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first?.focus();
    }
  };
  node.addEventListener('keydown', key);
  return {
    destroy() {
      node.removeEventListener('keydown', key);
      document.body.style.overflow = overflow;
      previous?.focus();
    },
  };
}
