import { test, expect, type Page } from '@playwright/test';
import { defaultState, hydrateState, type AppState } from '../src/lib/model';
import { focusStats, dayPeriods, parsePaths } from '../src/lib/features';
import {
  matchedKeyword,
  keywordRules,
  makeSiteRules,
} from '../extension/rules.js';

async function seed(page: Page, edit: (s: AppState) => void = () => {}) {
  const state = hydrateState(structuredClone(defaultState));
  state.settings.testMode = true;
  edit(state);
  await page.goto('/');
  await page.evaluate(
    (s) => localStorage.setItem('lockin-state-v1', JSON.stringify(s)),
    state,
  );
  await page.reload();
  await expect(page.locator('.website-row')).toHaveCount(8);
}
const stored = (page: Page) =>
  page.evaluate(
    () => JSON.parse(localStorage.getItem('lockin-state-v1')!) as AppState,
  );

test('real focus merges overlaps while preserving category totals and excluding test mode', () => {
  const s = hydrateState(structuredClone(defaultState)),
    end = Date.now(),
    start = end - 25 * 60000;
  s.history = ['social', 'entertainment'].map((id) => ({
    id,
    startedAt: start,
    endedAt: end,
    plannedEnd: end,
    siteCount: 1,
    completed: true,
    testMode: false,
    categoryIds: [id],
  }));
  s.history.push({
    ...s.history[0],
    id: 'test',
    startedAt: start - 600000,
    testMode: true,
  });
  expect(focusStats(s, end)).toMatchObject({
    minutes: 25,
    categoryMinutes: 50,
    completed: 2,
  });
  s.history.push({ ...s.history[0], id: 'same-category' });
  expect(focusStats(s, end).categoryMinutes).toBe(50);
});

test('Today includes overnight schedules, current timers, and skipped occurrences', () => {
  const now = new Date(2026, 10, 10, 2),
    s = hydrateState(structuredClone(defaultState));
  s.schedules = [
    {
      id: 'night',
      name: 'Night',
      categoryIds: ['social'],
      days: [1],
      start: '22:00',
      end: '06:00',
      enabled: true,
    },
  ];
  let periods = dayPeriods(s, now);
  expect(periods).toHaveLength(1);
  expect(periods[0]).toMatchObject({
    start: new Date(2026, 10, 10, 0).getTime(),
    end: new Date(2026, 10, 10, 6).getTime(),
    active: true,
  });
  s.schedules[0].skipUntil = new Date(2026, 10, 10, 6).getTime();
  expect(dayPeriods(s, now)).toHaveLength(0);
  expect(parsePaths('/shorts, /feed\n/shorts')).toEqual(['/shorts', '/feed']);
  expect(() => parsePaths('//other.example')).toThrow();
});

test('whole words and search-only rules avoid substring and ordinary-page false positives', () => {
  const s = hydrateState(structuredClone(defaultState));
  s.sessions = [
    {
      id: 'keywords',
      siteIds: [],
      domains: [],
      startedAt: Date.now(),
      endsAt: Date.now() + 60000,
      testMode: true,
      protection: s.settings.protection,
      keywordPolicies: [
        { words: ['casino'], keywordMatch: 'word', keywordScope: 'search' },
      ],
    },
  ];
  for (const url of [
    'https://google.com/search?q=casino',
    'https://www.bing.com/search?q=CASINO',
    'https://duckduckgo.com/?q=%63asino',
    'https://google.com/search?q=best+casino',
  ])
    expect(matchedKeyword(url, s)).toBe('casino');
  for (const url of [
    'https://google.com/search?q=casinos',
    'https://example.org/casino',
    'https://google.com/about?q=casino',
    'https://google.com/search?q=%63asinoa',
  ])
    expect(matchedKeyword(url, s)).toBeFalsy();
  const regex = new RegExp(keywordRules(s)[0].condition.regexFilter, 'i');
  expect(regex.test('https://google.com/search?q=casino')).toBe(true);
  expect(regex.test('https://google.com/search?q=casinos')).toBe(false);
  const rules = makeSiteRules([
    { domain: 'example.org', paths: [], exceptions: ['/work'] },
    { domain: 'example.org', paths: ['/work/feed'], exceptions: [] },
  ]);
  expect(rules.some((r: any) => r.action.type === 'allow')).toBe(true);
  expect(
    rules.some(
      (r: any) =>
        r.action.type === 'block' &&
        r.condition.regexFilter?.includes('/work/feed'),
    ),
  ).toBe(true);
});

test('category workspace contains filters and overrides while Settings owns matching defaults', async ({
  page,
}) => {
  await seed(page);
  await page.getByRole('button', { name: 'Settings', exact: true }).click();
  await page
    .getByRole('button', { name: 'Rules & matching', exact: true })
    .click();
  await page.getByLabel('Default keyword matching').selectOption('word');
  await page.getByLabel('Default keyword scope').selectOption('search');
  await page
    .locator('.category-nav')
    .getByRole('button', { name: /Social media/ })
    .click();
  await expect(
    page.locator('.category-workspace-tabs').getByRole('button'),
  ).toHaveCount(5);
  await page
    .locator('.category-workspace-tabs')
    .getByRole('button', { name: 'Filtering & protection', exact: true })
    .click();
  await expect(page.getByLabel('Category keyword matching')).toHaveValue(
    'word',
  );
  await expect(page.getByLabel('Category keyword scope')).toHaveValue('search');
  await page
    .getByRole('switch', { name: 'Use category matching overrides' })
    .click();
  await page.getByLabel('Category keyword scope').selectOption('url');
  await expect(page.getByLabel('Unlock waiting period')).toBeVisible();
  expect(
    (await stored(page)).categories[0].policy!.ruleOptions!.keywordScope,
  ).toBe('url');
  await page.getByRole('button', { name: 'Settings', exact: true }).click();
  await page
    .getByRole('button', { name: 'Protection Center', exact: true })
    .click();
  await expect(
    page.getByText('Browser preview', { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole('button', { name: 'Test protection', exact: true }),
  ).toBeDisabled();
});

test('profile starts independent timers and retains them after editing and reload', async ({
  page,
}) => {
  await seed(page);
  await page.getByRole('button', { name: /Profiles/, exact: false }).click();
  await page
    .getByRole('button', { name: 'Study template', exact: true })
    .click();
  await page.getByLabel('Minutes for Social media').fill('2');
  await page.getByLabel('Minutes for Entertainment').fill('5');
  await page.getByRole('button', { name: 'Save profile', exact: true }).click();
  await page.getByRole('button', { name: 'Start Study', exact: true }).click();
  await expect.poll(async () => (await stored(page)).sessions.length).toBe(2);
  const s = await stored(page);
  expect(
    s.sessions.map((x) => Math.round((x.endsAt - x.startedAt) / 60000)),
  ).toEqual([2, 5]);
  await page.getByRole('button', { name: 'Edit Study profile' }).click();
  await page.getByLabel('Minutes for Social media').fill('10');
  await page.getByRole('button', { name: 'Save profile', exact: true }).click();
  expect((await stored(page)).sessions[0].endsAt).toBe(s.sessions[0].endsAt);
  await page.reload();
  await expect(
    page.getByRole('heading', { name: /Find your rhythm/ }),
  ).toBeVisible();
  await page.getByRole('button', { name: /Overview/ }).click();
  await expect(page.locator('.active-timer')).toHaveCount(2);
});

test('backup review, bulk add, restore, and import keep independent live timers', async ({
  page,
}) => {
  await seed(page);
  await page.getByRole('button', { name: /Auto Lights Out/ }).click();
  const axis = await page.locator('.timeline-axis > div').boundingBox();
  const track = await page.locator('.timeline-track').first().boundingBox();
  expect(Math.abs(axis!.x - track!.x)).toBeLessThan(2);
  expect(Math.abs(axis!.width - track!.width)).toBeLessThan(2);
  await page
    .getByRole('button', { name: 'Backups & data', exact: true })
    .click();
  await page
    .getByRole('button', { name: 'Create snapshot', exact: true })
    .click();
  await expect(
    page.getByText('Snapshot saved.', { exact: true }),
  ).toBeVisible();
  await page
    .getByLabel('Website list')
    .fill('https://www.example.com/page\nexample.com\nsecond.example');
  await page
    .getByRole('button', { name: 'Add website list', exact: true })
    .click();
  await expect.poll(async () => (await stored(page)).sites.length).toBe(10);
  await page
    .getByRole('button', { name: /Review backup/ })
    .first()
    .click();
  await page
    .getByRole('button', { name: 'Restore snapshot', exact: true })
    .click();
  await expect.poll(async () => (await stored(page)).sites.length).toBe(8);
  const imported = hydrateState(structuredClone(defaultState));
  imported.schedules = [
    {
      id: 'imported-now',
      name: 'Imported current hours',
      categoryIds: ['social'],
      days: [0, 1, 2, 3, 4, 5, 6],
      start: '00:00',
      end: '23:59',
      enabled: true,
    },
  ];
  await page.getByLabel('Import LockIN configuration').setInputFiles({
    name: 'config.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(imported)),
  });
  await expect(
    page.getByRole('checkbox', { name: /Skip current occurrences/ }),
  ).toBeChecked();
  await page.getByRole('button', { name: 'Apply import', exact: true }).click();
  await expect.poll(async () => (await stored(page)).schedules.length).toBe(1);
  expect((await stored(page)).schedules[0].skipUntil).toBeGreaterThan(
    Date.now(),
  );
});
