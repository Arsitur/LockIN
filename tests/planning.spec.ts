import { test, expect, type Page } from '@playwright/test';
import {
  defaultState,
  hydrateState,
  scheduleActive,
  scheduleOccurrenceEnd,
  blockedDomains,
  blockedAppPaths,
  pruneScheduleTargets,
  type Schedule,
  type AppState,
} from '../src/lib/model';
import { planOnce } from '../src/lib/planning';
import { dayPeriods } from '../src/lib/features';
import {
  nextBoundary,
  getSiteRules,
  keywordEntries,
} from '../extension/rules.js';

const windowRule = (extra: Partial<Schedule> = {}): Schedule => ({
  id: 'window',
  name: 'Window',
  mode: 'allow',
  categoryIds: ['social'],
  days: [1],
  start: '09:00',
  end: '12:00',
  enabled: true,
  ...extra,
});
const local = (day: number, hour: number, minute = 0) =>
  new Date(2026, 10, day, hour, minute);

test('all-day schedules cover midnight without gaps, and optional expiry caps every schedule type', () => {
  const expiry = +local(10, 11, 30);
  const allDay = windowRule({
    mode: 'block',
    allDay: true,
    start: '00:00',
    end: '00:00',
    days: [1, 2],
    activeUntil: expiry,
  });
  for (const time of [
    local(9, 0),
    local(9, 23, 59),
    local(10, 0),
    local(10, 11, 29),
  ])
    expect(scheduleActive(allDay, time)).toBe(true);
  expect(scheduleActive(allDay, new Date(expiry))).toBe(false);
  expect(scheduleActive(allDay, local(16, 10))).toBe(false);
  expect(scheduleOccurrenceEnd(allDay, local(10, 10))).toBe(expiry);
  const state = hydrateState(structuredClone(defaultState));
  state.schedules = [allDay];
  expect(nextBoundary(state, local(10, 10))).toBe(expiry);
  expect(dayPeriods(state, local(10, 10)).map((p) => [p.start, p.end])).toEqual(
    [[+local(10, 0), expiry]],
  );
  delete allDay.activeUntil;
  expect(scheduleActive(allDay, local(16, 10))).toBe(true);
  const allowed = { ...allDay, mode: 'allow' as const, days: [1] };
  expect(scheduleActive(allowed, local(9, 23, 59))).toBe(false);
  expect(scheduleActive(allowed, local(10, 0))).toBe(true);
  for (const rule of [
    windowRule({ mode: 'block', activeUntil: expiry, days: [2] }),
    windowRule({ mode: 'allow', activeUntil: expiry }),
    windowRule({
      mode: 'once',
      startsAt: +local(10, 10),
      endsAt: +local(10, 12),
      activeUntil: expiry,
    }),
  ]) {
    expect(scheduleActive(rule, local(10, 11))).toBe(true);
    expect(scheduleOccurrenceEnd(rule, local(10, 11))).toBe(expiry);
    expect(scheduleActive(rule, new Date(expiry))).toBe(false);
    state.schedules = [rule];
    expect(nextBoundary(state, local(10, 11))).toBe(expiry);
  }
});

test('availability inverts only its own window, includes unselected days, and releases at the next opening', () => {
  const rule = windowRule();
  expect(scheduleActive(rule, local(9, 8))).toBe(true);
  expect(scheduleOccurrenceEnd(rule, local(9, 8))).toBe(+local(9, 9));
  expect(scheduleActive(rule, local(9, 9))).toBe(false);
  expect(scheduleActive(rule, local(9, 12))).toBe(true);
  expect(scheduleActive(rule, local(10, 10))).toBe(true);
  expect(scheduleOccurrenceEnd(rule, local(10, 10))).toBe(+local(16, 9));
  expect(
    scheduleActive({ ...rule, skipUntil: +local(16, 9) }, local(10, 10)),
  ).toBe(false);
  for (const start of ['25:00', '09:70', 'bad'])
    expect(scheduleActive({ ...rule, start }, local(10, 10))).toBe(false);
  const overnight = { ...rule, start: '22:00', end: '06:00' };
  expect(scheduleActive(overnight, local(10, 5))).toBe(false);
  expect(scheduleActive(overnight, local(10, 6))).toBe(true);
  expect(scheduleActive(overnight, local(9, 5))).toBe(true);
});

test('one-time targets, profile deadlines, and overlap are independent', () => {
  const state = hydrateState(structuredClone(defaultState)),
    startsAt = +local(9, 10);
  state.apps = [
    {
      id: 'app',
      name: 'Example',
      path: 'C:\\Apps\\Example.exe',
      categoryId: 'social',
      enabled: false,
    },
  ];
  state.profiles = [
    {
      id: 'study',
      name: 'Study',
      icon: 'book',
      color: '#abcdef',
      entries: [
        { categoryId: 'social', durationMinutes: 20 },
        { categoryId: 'entertainment', durationMinutes: 40 },
      ],
    },
  ];
  const base = windowRule({
    mode: 'once',
    categoryIds: [],
    siteIds: ['instagram'],
    appIds: ['app'],
  });
  state.schedules = planOnce(state, base, startsAt, 20);
  state.categories[0].policy!.keywordFilterEnabled = true;
  state.categories[0].policy!.blockedKeywords = ['planned-word'];
  expect(scheduleActive(state.schedules[0], new Date(startsAt - 1))).toBe(
    false,
  );
  expect(nextBoundary(state, new Date(startsAt - 1))).toBe(startsAt);
  expect([...blockedDomains(state, startsAt)]).toEqual(['instagram.com']);
  expect([...blockedAppPaths(state, startsAt)]).toEqual([
    'C:\\Apps\\Example.exe',
  ]);
  expect(blockedDomains(state, startsAt + 20 * 60000).size).toBe(0);
  expect(getSiteRules(state, startsAt)).toHaveLength(1);
  expect(keywordEntries(state, startsAt).map((e) => e.word)).toEqual([
    'planned-word',
  ]);
  expect(keywordEntries(state, startsAt + 20 * 60000)).toEqual([]);
  const plans = planOnce(state, base, startsAt, 20, 'study');
  expect(plans.map((p) => p.endsAt! - p.startsAt!)).toEqual([
    20 * 60000,
    40 * 60000,
  ]);
  expect(plans[0].batchId).toBe(plans[1].batchId);
  expect(plans[0].id).not.toBe(plans[1].id);
  state.profiles[0].entries[0].durationMinutes = 90;
  expect(plans[0].endsAt).toBe(startsAt + 20 * 60000);
  state.schedules = [windowRule(), state.schedules[0]];
  // The availability window is open at 10:00; the independent one-time lock remains.
  expect([...blockedDomains(state, startsAt)]).toEqual(['instagram.com']);
});

test('Today shows blocked complements, permitted windows, and clipped one-time plans', () => {
  const state = hydrateState(structuredClone(defaultState));
  state.schedules = [
    windowRule(),
    {
      ...windowRule({ id: 'once', mode: 'once' }),
      startsAt: +local(9, 23),
      endsAt: +local(10, 0, 30),
    },
  ];
  const monday = dayPeriods(state, local(9, 10));
  const available = monday.filter((p) => p.kind === 'available');
  expect(available.map((p) => [p.start, p.end])).toEqual([
    [+local(9, 9), +local(9, 12)],
  ]);
  expect(monday.filter((p) => p.kind === 'schedule')).toHaveLength(3);
  const tuesday = dayPeriods(state, local(10, 10));
  expect(tuesday.filter((p) => p.kind === 'available')).toHaveLength(0);
  expect(
    tuesday.find((p) => p.label === 'Window' && p.kind === 'schedule')?.end,
  ).toBe(+local(10, 0, 30));
});

test('pruning future references leaves legacy active schedule objects untouched', () => {
  const state = hydrateState(structuredClone(defaultState)),
    rule = windowRule({ mode: 'block' });
  delete rule.mode;
  state.schedules = [
    rule,
    windowRule({ id: 'direct', categoryIds: [], siteIds: ['missing'] }),
  ];
  const before = JSON.stringify(rule);
  pruneScheduleTargets(state);
  expect(state.schedules).toHaveLength(1);
  expect(JSON.stringify(state.schedules[0])).toBe(before);
});

test('Chisinau DST gaps and repeated hours have consistent schedule boundaries', async ({
  page,
}) => {
  await page.goto('/');
  const result = await page.evaluate(async () => {
    const { scheduleActive, scheduleOccurrenceEnd } = await import(
      '/extension/schedules.js' /* @vite-ignore */
    );
    const base = {
      enabled: true,
      days: [0],
      start: '03:15',
      end: '03:45',
      mode: 'block',
    };
    const first = new Date('2026-10-25T00:30:00Z'),
      second = new Date('2026-10-25T01:30:00Z');
    const spring = { ...base, end: '04:30' };
    return {
      fold: [scheduleActive(base, first), scheduleActive(base, second)],
      end: scheduleOccurrenceEnd(base, first),
      gap: [
        scheduleActive(spring, new Date('2026-03-29T00:59:00Z')),
        scheduleActive(spring, new Date('2026-03-29T01:00:00Z')),
      ],
      gapEnd: scheduleOccurrenceEnd(spring, new Date('2026-03-29T01:00:00Z')),
      allDayEnds: [
        scheduleOccurrenceEnd(
          { ...base, allDay: true },
          new Date('2026-03-29T00:00:00Z'),
        ),
        scheduleOccurrenceEnd({ ...base, allDay: true }, first),
      ],
    };
  });
  expect(result.fold).toEqual([true, true]);
  expect(result.end).toBe(Date.parse('2026-10-25T01:45:00Z'));
  expect(result.gap).toEqual([false, true]);
  expect(result.gapEnd).toBe(Date.parse('2026-03-29T01:30:00Z'));
  expect(result.allDayEnds).toEqual([
    Date.parse('2026-03-29T21:00:00Z'),
    Date.parse('2026-10-25T22:00:00Z'),
  ]);
});

async function seed(page: Page) {
  const state = hydrateState(structuredClone(defaultState));
  state.settings.testMode = true;
  state.apps = [
    {
      id: 'app',
      name: 'Example app',
      path: 'C:\\Apps\\Example.exe',
      categoryId: 'social',
      enabled: true,
    },
  ];
  state.profiles = [
    {
      id: 'study',
      name: 'Study',
      icon: 'book',
      color: '#abcdef',
      entries: [
        { categoryId: 'social', durationMinutes: 20 },
        { categoryId: 'entertainment', durationMinutes: 40 },
      ],
    },
  ];
  await page.goto('/');
  await page.locator('.element-row').first().waitFor();
  await page.evaluate((s) => {
    localStorage.removeItem('lockin-view-v1');
    localStorage.setItem('lockin-state-v1', JSON.stringify(s));
  }, state);
  await page.reload();
  await page.locator('.element-row').first().waitFor();
}
const stored = (page: Page) =>
  page.evaluate(
    () => JSON.parse(localStorage.getItem('lockin-state-v1')!) as AppState,
  );

test('schedule editor offers full days and optional expiry, with indefinite recurrence by default', async ({
  page,
}, testInfo) => {
  await seed(page);
  await page
    .getByRole('button', { name: 'Auto Lights Out', exact: true })
    .click();
  await page.getByRole('button', { name: 'New schedule', exact: true }).click();
  for (const mode of ['allow', 'once', 'block']) {
    await page.getByLabel('Schedule type').selectOption(mode);
    await expect(
      page.getByLabel('Automatically deactivate', { exact: true }),
    ).not.toBeChecked();
  }
  await page.getByLabel('Schedule name').fill('All day focus');
  await page.getByLabel('All day (24 hours)', { exact: true }).check();
  await page.getByRole('button', { name: 'Every day', exact: true }).click();
  await expect(page.getByLabel('Lights out at', { exact: true })).toHaveCount(
    0,
  );
  await page
    .getByRole('button', { name: 'Create schedule', exact: true })
    .click();
  await page.getByRole('button', { name: 'Accept', exact: true }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  let rule = (await stored(page)).schedules[0];
  expect(rule.allDay).toBe(true);
  expect(rule.days).toHaveLength(7);
  expect(rule.activeUntil || 0).toBe(0);
  await expect(
    page.locator('.schedule-time').getByText('All day', { exact: true }),
  ).toBeVisible();
  await page
    .getByRole('button', { name: 'Edit All day focus', exact: true })
    .click();
  await page.getByLabel('Automatically deactivate', { exact: true }).check();
  const expires = await page
    .getByLabel('Deactivate on', { exact: true })
    .inputValue();
  await page.getByRole('button', { name: 'Save changes', exact: true }).click();
  await page.getByRole('button', { name: 'Accept', exact: true }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  rule = (await stored(page)).schedules[0];
  expect(rule.activeUntil).toBe(
    await page.evaluate((value) => +new Date(value), expires),
  );
  await page.reload();
  await page
    .getByRole('button', { name: 'Edit All day focus', exact: true })
    .click();
  await expect(
    page.getByLabel('All day (24 hours)', { exact: true }),
  ).toBeChecked();
  await expect(
    page.getByLabel('Automatically deactivate', { exact: true }),
  ).toBeChecked();
  await expect(page.getByLabel('Deactivate on', { exact: true })).toHaveValue(
    expires,
  );
  await page.screenshot({ path: testInfo.outputPath('schedule-options.png') });
});

test('one-time UI supports relative and absolute starts, individual apps, and profile durations', async ({
  page,
}) => {
  await seed(page);
  await page
    .getByRole('button', { name: 'Auto Lights Out', exact: true })
    .click();
  await page.getByRole('button', { name: 'New schedule', exact: true }).click();
  await page.getByLabel('Schedule type').selectOption('once');
  await page.getByLabel('Schedule name').fill('Later app');
  await page.getByLabel('Apply to').selectOption('app');
  await page
    .locator('.target-picker')
    .getByRole('button', { name: /Example app/ })
    .click();
  await page.getByLabel('Start after', { exact: true }).fill('1h');
  await page.getByLabel('Block for').fill('20m');
  const before = Date.now();
  await page
    .getByRole('button', { name: 'Create schedule', exact: true })
    .click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  let plans = (await stored(page)).schedules;
  expect(plans[0].startsAt! - before).toBeGreaterThanOrEqual(3600000);
  expect(plans[0].endsAt! - plans[0].startsAt!).toBe(20 * 60000);
  expect(plans[0].appIds).toEqual(['app']);
  expect(plans[0].categoryIds).toEqual([]);
  await page.getByRole('button', { name: 'Profiles', exact: true }).click();
  await page
    .getByRole('button', { name: 'Schedule Study', exact: true })
    .click();
  await page.getByLabel('Start', { exact: true }).selectOption('at');
  const date = new Date(Date.now() + 2 * 3600000);
  date.setSeconds(0, 0);
  const text = await page.evaluate((time) => {
    const d = new Date(time);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}T${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }, +date);
  await page.getByLabel('Start date and time').fill(text);
  await page
    .getByRole('button', { name: 'Create schedule', exact: true })
    .click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  plans = (await stored(page)).schedules;
  expect(plans).toHaveLength(3);
  expect(plans.slice(1).map((p) => p.endsAt! - p.startsAt!)).toEqual([
    20 * 60000,
    40 * 60000,
  ]);
});

test('Available only website rules require current-block review and Test mode permits edits', async ({
  page,
}) => {
  await seed(page);
  await page
    .getByRole('button', { name: 'Auto Lights Out', exact: true })
    .click();
  await page.getByRole('button', { name: 'New schedule', exact: true }).click();
  await page.getByLabel('Schedule type').selectOption('allow');
  await page.getByLabel('Schedule name').fill('Instagram window');
  // A window on tomorrow's weekday is definitely closed today.
  const tomorrow = await page.evaluate(() => (new Date().getDay() + 1) % 7);
  const names = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ];
  for (let day = 0; day < 7; day++) {
    const button = page.getByRole('button', { name: names[day], exact: true });
    if (
      (await button.getAttribute('aria-pressed')) !==
      (day === tomorrow ? 'true' : 'false')
    )
      await button.click();
  }
  await page.getByLabel('Apply to').selectOption('site');
  await page
    .locator('.target-picker')
    .getByRole('button', { name: /Instagram/ })
    .click();
  await page
    .getByRole('button', { name: 'Create schedule', exact: true })
    .click();
  await expect(
    page.getByRole('button', { name: 'Accept', exact: true }),
  ).toBeVisible();
  await expect(page.getByText(/Blocked until/).last()).toBeVisible();
  await page.getByRole('button', { name: 'Accept', exact: true }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  const state = await stored(page);
  expect([...blockedDomains(state)]).toEqual(['instagram.com']);
  await page
    .getByRole('button', { name: 'Edit Instagram window', exact: true })
    .click();
  await page.getByLabel('Schedule name').fill('Edited window');
  await page.getByRole('button', { name: 'Save changes', exact: true }).click();
  await page.getByRole('button', { name: 'Next time', exact: true }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  expect(blockedDomains(await stored(page)).size).toBe(0);
});
