import { test, expect, type Page } from '@playwright/test';
import { defaultState, hydrateState, type AppState } from '../src/lib/model';
import { parseDuration, endsAtTitle } from '../src/lib/comfort';
async function seed(page: Page) {
  const state = hydrateState(structuredClone(defaultState));
  state.settings.testMode = true;
  state.apps = [
    {
      id: 'discord',
      name: 'Discord',
      path: 'C:\\Apps\\Discord.exe',
      categoryId: 'social',
      enabled: true,
    },
  ];
  state.elementOrder = ['site:instagram', 'app:discord', 'site:x'];
  await page.goto('/');
  await page.locator('.element-row').first().waitFor();
  await page.evaluate((s) => {
    localStorage.removeItem('lockin-view-v1');
    localStorage.setItem('lockin-state-v1', JSON.stringify(s));
  }, state);
  await page.reload();
  await expect(page.locator('.element-row')).toHaveCount(9);
}
const stored = (page: Page) =>
  page.evaluate(
    () => JSON.parse(localStorage.getItem('lockin-state-v1')!) as AppState,
  );
const category = (page: Page, name: string) =>
  page.locator('.category-nav').getByRole('button', { name: new RegExp(name) });

test('friendly duration parser accepts whole minutes and hours and rejects ambiguous or out-of-range input', () => {
  for (const [raw, minutes] of [
    ['90', 90],
    ['90m', 90],
    ['2h', 120],
    ['1h 30m', 90],
    [' 1H 30M ', 90],
    ['0.5h', 30],
    ['24h', 1440],
  ] as const)
    expect(parseDuration(raw)).toBe(minutes);
  for (const raw of [
    '',
    '0',
    '-5',
    '1h30',
    '1h 2h',
    '1.5m',
    '25h',
    '1e3',
    'Infinity',
    '0.01h',
  ])
    expect(parseDuration(raw)).toBeNull();
});

test('right-click edits websites and apps; Backspace and Delete remove selected elements with undo', async ({
  page,
}) => {
  await seed(page);
  await page
    .locator('[data-element-key="site:instagram"]')
    .click({ button: 'right' });
  await expect(page.getByLabel('Website address')).toHaveValue('instagram.com');
  await page.keyboard.press('Escape');
  await page
    .locator('[data-element-key="app:discord"]')
    .click({ button: 'right' });
  await expect(page.getByLabel('Application executable')).toHaveValue(
    'C:\\Apps\\Discord.exe',
  );
  await page.keyboard.press('Escape');
  await page.keyboard.press('Backspace');
  await expect(page.locator('.element-row')).toHaveCount(8);
  await page.keyboard.press('Control+z');
  await expect(page.locator('.element-row')).toHaveCount(9);
  await page
    .getByRole('button', { name: 'Select Instagram', exact: true })
    .click();
  await page.keyboard.press('Delete');
  await expect(page.locator('.element-row')).toHaveCount(8);
  await page.keyboard.press('Control+z');
  await expect(page.locator('.element-row')).toHaveCount(9);
  await page.getByLabel('Search elements').fill('discord');
  await page.keyboard.press('Backspace');
  expect((await stored(page)).apps).toHaveLength(1);
  await page.keyboard.press('Escape');
  await category(page,'Social media').click();
  await page.getByRole('button',{name:'Select Discord',exact:true}).click();
  await page.locator('.category-workspace-tabs').getByRole('button',{name:'Filtering & protection',exact:true}).click();
  await page.keyboard.press('Backspace');
  expect((await stored(page)).apps).toHaveLength(1);
});

test('Ctrl+N works from search with the current category; Escape clears search and result counts update', async ({
  page,
}) => {
  await seed(page);
  await category(page, 'Shopping').click();
  await page.getByLabel('Search elements').focus();
  await page.keyboard.press('Control+n');
  await expect(
    page.getByRole('dialog').getByLabel('Make it part of'),
  ).toHaveValue('shopping');
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: /Overview/ }).click();
  await page.getByLabel('Search elements').fill('discord');
  await expect(page.locator('.element-result-count')).toHaveText(
    '1 of 9 elements',
  );
  await page.keyboard.press('Escape');
  await expect(page.getByLabel('Search elements')).toHaveValue('');
  await expect(page.locator('.element-result-count')).toHaveText(
    '9 of 9 elements',
  );
  await expect(
    page.getByRole('button', { name: 'Add element', exact: true }),
  ).toHaveAttribute('title', /Ctrl\+N/);
});

test('last category tab, scroll position, settings tab, and profiles view survive reopening', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1360, height: 650 });
  await seed(page);
  await category(page, 'Social media').click();
  await page
    .locator('.category-workspace-tabs')
    .getByRole('button', { name: 'Filtering & protection', exact: true })
    .click();
  await page.evaluate(() => scrollTo(0, 420));
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(390);
  await page.reload();
  await expect(page.locator('.category-context')).toContainText('Social media');
  await expect(page.locator('.category-workspace-tabs .active')).toHaveText(
    'Filtering & protection',
  );
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(390);
  await page.getByRole('button', { name: 'Settings', exact: true }).click();
  await page
    .getByRole('button', { name: 'General & connection', exact: true })
    .click();
  await page.reload();
  await expect(
    page.getByRole('switch', { name: 'Completion chime' }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Profiles', exact: true }).click();
  await page.reload();
  await expect(
    page.getByRole('heading', { name: /Find your rhythm/ }),
  ).toBeVisible();
});

test('copy address and path send plain text to the clipboard; Explorer is honestly desktop-only in preview', async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async (text: string) => {
          (window as any).copiedAddress = text;
        },
      },
    }),
  );
  await seed(page);
  await page
    .getByRole('button', { name: 'Actions for Instagram', exact: true })
    .click();
  await page.getByRole('button', { name: 'Copy address', exact: true }).click();
  expect(await page.evaluate(() => (window as any).copiedAddress)).toBe(
    'instagram.com',
  );
  await page
    .getByRole('button', { name: 'Actions for Discord', exact: true })
    .click();
  await expect(
    page.getByRole('button', { name: 'Reveal in Explorer', exact: true }),
  ).toBeDisabled();
  await page.getByRole('button', { name: 'Copy path', exact: true }).click();
  expect(await page.evaluate(() => (window as any).copiedAddress)).toBe(
    'C:\\Apps\\Discord.exe',
  );
});

test('friendly timer, saved preset, and profile durations persist; countdown tooltips show the actual deadline', async ({
  page,
}) => {
  await seed(page);
  await page
    .getByRole('button', { name: 'Timer for Instagram', exact: true })
    .click();
  await page.getByLabel('Duration in minutes', { exact: true }).fill('1h30');
  await expect(
    page.getByRole('button', { name: 'Start timer', exact: true }),
  ).toBeDisabled();
  await page.getByLabel('Duration in minutes', { exact: true }).fill('1h 30m');
  await page.getByRole('button', { name: 'Start timer', exact: true }).click();
  const s = await stored(page);
  expect(
    Math.round((s.sessions[0].endsAt - s.sessions[0].startedAt) / 60000),
  ).toBe(90);
  await expect(
    page.getByRole('button', { name: 'Timer for Instagram', exact: true }),
  ).toHaveAttribute('title', endsAtTitle(s.sessions[0].endsAt));
  await expect(page.locator('.active-timer-clock')).toHaveAttribute(
    'title',
    endsAtTitle(s.sessions[0].endsAt),
  );
  await page.getByRole('button', { name: 'Settings', exact: true }).click();
  await page
    .getByRole('button', { name: 'General & connection', exact: true })
    .click();
  await page.getByLabel('New duration in minutes').fill('2h');
  await page.getByRole('button', { name: 'Save time', exact: true }).click();
  expect((await stored(page)).settings.durationPresets).toContain(120);
  await page.getByRole('button', { name: 'Profiles', exact: true }).click();
  await page
    .getByRole('button', { name: 'Study template', exact: true })
    .click();
  await page.getByLabel('Minutes for Social media').fill('1h 30m');
  await page.getByRole('button', { name: 'Save profile', exact: true }).click();
  expect((await stored(page)).profiles[0].entries[0].durationMinutes).toBe(90);
});

test('save failures are persistent and explicit; a successful retry clears the error', async ({
  page,
}) => {
  await seed(page);
  await category(page, 'Social media').click();
  await page.evaluate(() => {
    const original = Storage.prototype.setItem;
    (window as any).restoreStorage = () =>
      (Storage.prototype.setItem = original);
    Storage.prototype.setItem = function (key, value) {
      if (key === 'lockin-state-v1') throw new Error('Simulated disk full');
      return original.call(this, key, value);
    };
  });
  await page
    .getByRole('checkbox', { name: 'Include Instagram', exact: true })
    .click();
  await expect(page.getByLabel('Save status')).toHaveText('Not saved');
  await expect(page.getByLabel('Save status')).toHaveAttribute(
    'title',
    /Simulated disk full/,
  );
  await expect(
    page.getByRole('checkbox', { name: 'Include Instagram', exact: true }),
  ).toBeChecked();
  await page.evaluate(() => (window as any).restoreStorage());
  await page
    .getByRole('checkbox', { name: 'Include Instagram', exact: true })
    .click();
  await expect(page.getByLabel('Save status')).toHaveText('Saved');
  expect((await stored(page)).sites[0].enabled).toBe(false);
});

test('completion chime is opt-in and stays saved across reopening', async ({
  page,
}) => {
  await seed(page);
  await page.getByRole('button', { name: 'Settings', exact: true }).click();
  await page
    .getByRole('button', { name: 'General & connection', exact: true })
    .click();
  const chime = page.getByRole('switch', { name: 'Completion chime' });
  await expect(chime).not.toBeChecked();
  await chime.click();
  await expect(page.getByLabel('Save status')).toHaveText('Saved');
  await page.reload();
  await expect(chime).toBeChecked();
  expect((await stored(page)).settings.completionChime).toBe(true);
});
