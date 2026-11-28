import { uid, type AppState, type Schedule } from './model';

// Walk real minutes so the next occurrence also works across DST folds/gaps.
export function nextClockTime(clock: string, now = Date.now()): number | null {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(clock)) return null;
  const [hours, minutes] = clock.split(':').map(Number);
  for (
    let time = Math.floor(now / 60000) * 60000 + 60000;
    time <= now + 86400000;
    time += 60000
  ) {
    const date = new Date(time);
    if (date.getHours() === hours && date.getMinutes() === minutes) return time;
  }
  return null;
}

export function localDateTime(time: number): string {
  const d = new Date(time);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}T${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

export function scheduleTargetsLabel(
  state: AppState,
  schedule: Schedule,
): string {
  return [
    ...state.categories
      .filter((c) => schedule.categoryIds.includes(c.id))
      .map((c) => c.name),
    ...state.sites
      .filter((s) => schedule.siteIds?.includes(s.id))
      .map((s) => s.name),
    ...state.apps
      .filter((a) => schedule.appIds?.includes(a.id))
      .map((a) => a.name),
  ].join(' · ');
}

export function planOnce(
  state: AppState,
  base: Schedule,
  startsAt: number,
  minutes: number,
  profileId?: string,
): Schedule[] {
  if (
    !Number.isFinite(startsAt) ||
    !Number.isFinite(new Date(startsAt).getTime())
  )
    throw Error('Choose a valid start time.');
  const entries = profileId
    ? state.profiles.find((p) => p.id === profileId)?.entries
    : null;
  if (profileId && !entries?.length)
    throw Error('Choose a profile with at least one category.');
  if (
    !entries &&
    !base.categoryIds.length &&
    !base.siteIds?.length &&
    !base.appIds?.length
  )
    throw Error('Choose at least one target.');
  const batchId = entries ? uid() : '';
  return (entries || [{ categoryId: '', durationMinutes: minutes }]).map(
    (entry) => {
      if (
        !Number.isInteger(entry.durationMinutes) ||
        entry.durationMinutes < 1 ||
        entry.durationMinutes > 1440
      )
        throw Error('Use durations from 1 to 1,440 whole minutes.');
      if (entries && !state.categories.some((c) => c.id === entry.categoryId))
        throw Error(
          'A profile category no longer exists. Edit the profile first.',
        );
      return {
        ...base,
        mode: 'once',
        id: entries ? uid() : base.id,
        batchId,
        name: entries
          ? `${base.name} · ${state.categories.find((c) => c.id === entry.categoryId)!.name}`
          : base.name,
        categoryIds: entries ? [entry.categoryId] : base.categoryIds,
        siteIds: entries ? [] : base.siteIds,
        appIds: entries ? [] : base.appIds,
        startsAt,
        endsAt: startsAt + entry.durationMinutes * 60000,
        skipUntil: 0,
      };
    },
  );
}
