export function parseDuration(input: string): number | null {
  const text = String(input).trim().toLowerCase().replace(/\s+/g, '');
  let minutes: number;
  if (/^\d+$/.test(text)) minutes = Number(text);
  else {
    const match = /^(?:(\d+(?:\.\d+)?)h)?(?:(\d+)m)?$/.exec(text);
    if (!match || (!match[1] && !match[2])) return null;
    minutes = Number(match[1] || 0) * 60 + Number(match[2] || 0);
  }
  return Number.isInteger(minutes) && minutes >= 1 && minutes <= 1440
    ? minutes
    : null;
}

export function endsAtTitle(deadline: number) {
  return `Ends at ${new Date(deadline).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' })} · ${new Date(deadline).toLocaleDateString('en', { weekday: 'short', month: 'short', day: 'numeric' })}`;
}

export type ViewState = {
  route: string;
  categoryFilter: string;
  categoryTab: string;
  settingsTab: string;
  autoTab: string;
  search: string;
  sortMode?:string;
};
const key = 'lockin-view-v1';
export const viewKey = (view: ViewState) =>
  view.route === 'dashboard'
    ? `dashboard/${view.categoryFilter}/${view.categoryTab}`
    : view.route === 'settings'
      ? `settings/${view.settingsTab}`
      : view.route === 'schedules'
        ? `schedules/${view.autoTab}`
        : view.route;
export function readView(): {
  view: Partial<ViewState>;
  scroll: Record<string, number>;
} {
  try {
    const raw = JSON.parse(localStorage.getItem(key) || '{}');
    const view = raw.view && typeof raw.view === 'object' ? raw.view : {};
    const choices: Record<string, string[]> = {
      route: ['dashboard', 'profiles', 'plugins', 'schedules', 'settings'],
      categoryTab: ['websites', 'timers', 'rules', 'schedules', 'plugins'],
      settingsTab: ['appearance', 'general', 'rules', 'protection', 'updates'],
      autoTab: ['today', 'backups', 'statistics'],
      sortMode:['manual','name','added','category','unlock'],
    };
    const clean: Partial<ViewState> = {};
    for (const field of Object.keys(choices) as (keyof ViewState)[])
      if (choices[field].includes(view[field])) clean[field] = view[field];
    if (
      typeof view.categoryFilter === 'string' &&
      view.categoryFilter.length < 160
    )
      clean.categoryFilter = view.categoryFilter;
    if (typeof view.search === 'string')
      clean.search = view.search.slice(0, 256);
    const scroll = Object.fromEntries(
      Object.entries(raw.scroll || {})
        .filter(
          ([k, n]) =>
            k.length < 240 &&
            typeof n === 'number' &&
            Number.isFinite(n) &&
            n >= 0 &&
            n < 1e7,
        )
        .slice(-200),
    ) as Record<string, number>;
    return { view: clean, scroll };
  } catch {
    return { view: {}, scroll: {} };
  }
}
export function writeView(view: ViewState, scroll: Record<string, number>) {
  try {
    localStorage.setItem(
      key,
      JSON.stringify({
        view,
        scroll: Object.fromEntries(Object.entries(scroll).slice(-200)),
      }),
    );
  } catch {
    /* View memory is optional; configuration saves report their own errors. */
  }
}
