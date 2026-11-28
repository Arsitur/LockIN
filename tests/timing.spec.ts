import { test, expect, type Page } from '@playwright/test';
import { defaultState, hydrateState, type AppState } from '../src/lib/model';
import { nextClockTime } from '../src/lib/planning';

async function seed(page: Page, app = false) {
  const state = hydrateState(structuredClone(defaultState));
  state.settings.testMode = true;
  state.sites.forEach((s) => (s.enabled = false));
  if (app)
    state.apps = [
      {
        id: 'fixture',
        name: 'Fixture app',
        path: 'C:\\Apps\\Fixture.exe',
        categoryId: 'social',
        enabled: false,
      },
    ];
  await page.goto('/');
  await page.locator('.element-row').first().waitFor();
  await page.evaluate((state) => {
    localStorage.removeItem('lockin-view-v1');
    localStorage.setItem('lockin-state-v1', JSON.stringify(state));
  }, state);
  await page.reload();
  await page.locator('.element-row').first().waitFor();
}
const stored = (page: Page) =>
  page.evaluate(
    () => JSON.parse(localStorage.getItem('lockin-state-v1')!) as AppState,
  );
const timer = (page: Page, name = 'Social media') =>
  page.getByRole('button', { name: `Timer for ${name}`, exact: true }).click();

test('clock deadlines select the next exact local minute and reject invalid times', () => {
  const now = +new Date(2026, 10, 9, 10, 12, 34);
  expect(nextClockTime('10:45', now)).toBe(+new Date(2026, 10, 9, 10, 45));
  expect(nextClockTime('08:00', now)).toBe(+new Date(2026, 10, 10, 8));
  expect(nextClockTime('10:12', now)).toBe(+new Date(2026, 10, 10, 10, 12));
  for (const bad of ['', '25:00', '10:65', '9:30'])
    expect(nextClockTime(bad, now)).toBeNull();
});

test('until-time starts now, uses the exact clock deadline, and preserves the duration preset', async ({
  page,
}) => {
  await page.clock.install({ time: new Date('2026-11-09T10:12:34+02:00') });
  await seed(page);
  await timer(page);
  await page.getByRole('button', { name: 'Until a time', exact: true }).click();
  await page.getByLabel('Block until', { exact: true }).fill('10:45');
  await expect(page.getByRole('dialog')).toContainText('Ends today at 10:45');
  await page.getByRole('button', { name: 'Start timer', exact: true }).click();
  const state = await stored(page);
  expect(state.sessions[0].endsAt).toBe(+new Date('2026-11-09T10:45:00+02:00'));
  expect(state.sessions[0].endsAt - state.sessions[0].startedAt).toBeLessThan(
    33 * 60000,
  );
  expect(state.categories[0].durationMinutes).toBeUndefined();
  await page.clock.fastForward(33 * 60000);
  await expect(page.locator('.active-timer')).toHaveCount(0);
});

test('earlier clock means tomorrow', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-11-09T23:30:34+02:00') });
  await seed(page);
  await timer(page);
  await page.getByRole('button', { name: 'Until a time', exact: true }).click();
  await page.getByLabel('Block until', { exact: true }).fill('00:15');
  await expect(page.getByRole('dialog')).toContainText(
    'Ends tomorrow at 00:15',
  );
  await page.getByRole('button', { name: 'Start timer', exact: true }).click();
  expect((await stored(page)).sessions[0].endsAt).toBe(
    +new Date('2026-11-10T00:15:00+02:00'),
  );
});

test('clock choice handles the repeated local hour at the DST fold', async ({
  page,
}) => {
  await page.clock.install({ time: new Date('2026-10-25T03:45:00+03:00') });
  await seed(page);
  await timer(page);
  await page.getByRole('button', { name: 'Until a time', exact: true }).click();
  await page.getByLabel('Block until', { exact: true }).fill('03:30');
  await page.getByRole('button', { name: 'Start timer', exact: true }).click();
  expect((await stored(page)).sessions[0].endsAt).toBe(
    +new Date('2026-10-25T03:30:00+02:00'),
  );
});

test('delayed category plan remains accessible until start and blocks every target for its chosen duration', async ({
  page,
}) => {
  await page.clock.install({ time: new Date('2026-11-09T10:00:00+02:00') });
  await seed(page);
  await timer(page);
  await page
    .getByRole('button', { name: 'After a delay', exact: true })
    .click();
  await page.getByLabel('Start after', { exact: true }).fill('1h');
  await page.getByLabel('Duration in minutes', { exact: true }).fill('20m');
  await page
    .getByRole('button', { name: 'Plan Lights Out', exact: true })
    .click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  const state = await stored(page),
    rule = state.schedules.at(-1)!;
  expect(state.sessions).toHaveLength(0);
  expect(rule.categoryIds).toEqual(['social']);
  expect(rule.endsAt! - rule.startsAt!).toBe(20 * 60000);
  expect(
    rule.startsAt! - +new Date('2026-11-09T10:00:00+02:00'),
  ).toBeGreaterThanOrEqual(3600000);
  await expect(page.locator('.blocked-row')).toHaveCount(0);
  await page.clock.fastForward(61 * 60000);
  await expect(page.locator('.blocked-row')).toHaveCount(
    state.sites.filter((s) => s.categoryId === 'social').length,
  );
  await page.clock.fastForward(20 * 60000);
  await expect(page.locator('.blocked-row')).toHaveCount(0);
});

test('delayed app saves without a closing warning or an immediate session', async ({
  page,
}) => {
  await seed(page, true);
  await timer(page, 'Fixture app');
  await page
    .getByRole('button', { name: 'After a delay', exact: true })
    .click();
  await page.getByLabel('Start after', { exact: true }).fill('bad');
  await expect(
    page.getByRole('button', { name: 'Plan Lights Out', exact: true }),
  ).toBeDisabled();
  await page.getByLabel('Start after', { exact: true }).fill('30m');
  await page.getByLabel('Duration in minutes', { exact: true }).fill('15');
  await page
    .getByRole('button', { name: 'Plan Lights Out', exact: true })
    .click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  const state = await stored(page);
  expect(state.sessions).toHaveLength(0);
  expect(state.schedules.at(-1)!.appIds).toEqual(['fixture']);
});

test('test-sound uses the same bundled audio and surfaces playback errors without making noise in tests', async ({
  page,
}) => {
  await seed(page);
  await page.evaluate(() => {
    (window as any).playedAudio = '';
    HTMLMediaElement.prototype.play = function () {
      (window as any).playedAudio = this.src;
      return Promise.resolve();
    };
  });
  await page.getByRole('button', { name: 'Settings', exact: true }).click();
  await page
    .getByRole('button', { name: 'General & connection', exact: true })
    .click();
  await page.getByRole('button', { name: 'Test sound', exact: true }).click();
  expect(await page.evaluate(() => (window as any).playedAudio)).toMatch(
    /completion.*wav/,
  );
  await page.evaluate(() => {
    HTMLMediaElement.prototype.play = () =>
      Promise.reject(Error('Audio device unavailable'));
  });
  await page.getByRole('button', { name: 'Test sound', exact: true }).click();
  await expect(
    page.getByText('Error: Audio device unavailable', { exact: true }),
  ).toBeVisible();
});
