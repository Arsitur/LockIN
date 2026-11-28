const minutes = (text) =>
  /^([01]\d|2[0-3]):[0-5]\d$/.test(text || '')
    ? Number(text.slice(0, 2)) * 60 + Number(text.slice(3))
    : NaN;
// Choose the first valid wall minute in a DST gap; end times use the later fold.
function localTime(day, minute, latest = false) {
  const expected = new Date(
    Date.UTC(day.getFullYear(), day.getMonth(), day.getDate(), 0, minute),
  );
  let value = new Date(
    expected.getUTCFullYear(),
    expected.getUTCMonth(),
    expected.getUTCDate(),
    expected.getUTCHours(),
    expected.getUTCMinutes(),
  );
  if (
    value.getHours() !== expected.getUTCHours() ||
    value.getMinutes() !== expected.getUTCMinutes()
  ) {
    for (let add = 1; add <= 180; add++) {
      const wall = new Date(expected.getTime() + add * 60000),
        candidate = new Date(
          wall.getUTCFullYear(),
          wall.getUTCMonth(),
          wall.getUTCDate(),
          wall.getUTCHours(),
          wall.getUTCMinutes(),
        );
      if (
        candidate.getHours() === wall.getUTCHours() &&
        candidate.getMinutes() === wall.getUTCMinutes()
      ) {
        value = candidate;
        break;
      }
    }
  }
  if (
    latest &&
    value.getTimezoneOffset() !==
      new Date(value.getTime() + 180 * 60000).getTimezoneOffset()
  )
    for (let add = 1; add <= 180; add++) {
      const candidate = new Date(value.getTime() + add * 60000);
      if (
        candidate.getDate() === value.getDate() &&
        candidate.getHours() === value.getHours() &&
        candidate.getMinutes() === value.getMinutes()
      ) {
        value = candidate;
        break;
      }
    }
  return value;
}
export function scheduleWindows(schedule, now = new Date(), forward = 15) {
  const limit = schedule.activeUntil > 0 ? schedule.activeUntil : Infinity;
  if (schedule.mode === 'once')
    return Number.isFinite(schedule.startsAt) &&
      Number.isFinite(schedule.endsAt) &&
      Math.min(schedule.endsAt, limit) > schedule.startsAt
      ? [{ start: schedule.startsAt, end: Math.min(schedule.endsAt, limit) }]
      : [];
  const startMinute = schedule.allDay ? 0 : minutes(schedule.start),
    endMinute = schedule.allDay ? 1440 : minutes(schedule.end),
    windows = [];
  if (
    !Number.isFinite(startMinute) ||
    !Number.isFinite(endMinute) ||
    startMinute === endMinute
  )
    return windows;
  for (let offset = -1; offset <= forward; offset++) {
    const day = new Date(now);
    day.setDate(day.getDate() + offset);
    if (!(schedule.days || []).includes(day.getDay())) continue;
    const start = localTime(day, startMinute),
      endDay = new Date(day);
    if (startMinute > endMinute) endDay.setDate(endDay.getDate() + 1);
    const end = localTime(endDay, endMinute, true);
    if (Math.min(end.getTime(), limit) > start.getTime())
      windows.push({
        start: start.getTime(),
        end: Math.min(end.getTime(), limit),
      });
  }
  return windows;
}
export function scheduleActive(schedule, now = new Date()) {
  if (
    !schedule.enabled ||
    (schedule.skipUntil || 0) > now.getTime() ||
    (schedule.activeUntil > 0 && now.getTime() >= schedule.activeUntil)
  )
    return false;
  if (
    schedule.mode !== 'once' &&
    ((!schedule.allDay &&
      (!Number.isFinite(minutes(schedule.start)) ||
        !Number.isFinite(minutes(schedule.end)) ||
        schedule.start === schedule.end)) ||
      !schedule.days?.some((d) => Number.isInteger(d) && d >= 0 && d <= 6))
  )
    return false;
  const windows = scheduleWindows(schedule, now, 0),
    inside = windows.some(
      (w) => w.start <= now.getTime() && w.end > now.getTime(),
    );
  return schedule.mode === 'allow'
    ? !!schedule.days?.length && !inside
    : inside;
}
export function scheduleOccurrenceEnd(schedule, now = new Date()) {
  const windows = scheduleWindows(schedule, now);
  const limit = schedule.activeUntil > 0 ? schedule.activeUntil : Infinity;
  if (schedule.mode === 'allow')
    return Math.min(
      limit,
      windows.find((w) => w.start > now.getTime())?.start ||
        (Number.isFinite(limit) ? limit : now.getTime()),
    );
  return Math.min(
    limit,
    windows.find((w) => w.start <= now.getTime() && w.end > now.getTime())
      ?.end ||
      (schedule.mode === 'once'
        ? schedule.endsAt
        : windows.find((w) => w.start >= now.getTime())?.end) ||
      now.getTime(),
  );
}
export function scheduleBoundaries(schedule, now = new Date()) {
  if (!schedule.enabled) return [];
  return [
    ...scheduleWindows(schedule, now).flatMap((w) => [w.start, w.end]),
    schedule.skipUntil || 0,
    schedule.activeUntil || 0,
  ]
    .filter((t) => t > now.getTime())
    .sort((a, b) => a - b);
}
export function scheduleSegments(schedule, start, end, allowed = false) {
  if (!schedule.enabled) return [];
  const points = [
      start,
      ...scheduleBoundaries(schedule, new Date(start - 1)).filter(
        (t) => t > start && t < end,
      ),
      end,
    ],
    parts = [];
  for (let i = 0; i < points.length - 1; i++) {
    const from = points[i],
      to = points[i + 1],
      time = from + Math.min(1, (to - from) / 2);
    const matches = allowed
      ? !(schedule.activeUntil > 0 && time >= schedule.activeUntil) &&
        scheduleWindows(schedule, new Date(time), 0).some(
          (w) => w.start <= time && w.end > time,
        )
      : scheduleActive(schedule, new Date(time));
    if (matches) parts.push({ start: from, end: to });
  }
  return parts;
}
export function scheduledSites(state, schedule) {
  return (state.sites || []).filter(
    (s) =>
      (!s.categoryDisabled &&
        (schedule.categoryIds || []).includes(s.categoryId)) ||
      (schedule.siteIds || []).includes(s.id),
  );
}
export function scheduledApps(state, schedule) {
  return (state.apps || []).filter(
    (a) =>
      (!a.categoryDisabled &&
        (schedule.categoryIds || []).includes(a.categoryId)) ||
      (schedule.appIds || []).includes(a.id),
  );
}
export function scheduleCategoryIds(state, schedule) {
  return [
    ...new Set([
      ...(schedule.categoryIds || []),
      ...scheduledSites(state, schedule).map((s) => s.categoryId),
      ...scheduledApps(state, schedule).map((a) => a.categoryId),
    ]),
  ];
}
