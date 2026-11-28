import { test, expect, type Page } from '@playwright/test';
import { defaultState, hydrateState, type AppState } from '../src/lib/model';
import { elements, elementData, transferElements } from '../src/lib/elements';

async function seed(page: Page, edit: (s: AppState) => void = () => {}) {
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
    {
      id: 'player',
      name: 'Player',
      path: 'C:\\Apps\\Player.exe',
      categoryId: 'entertainment',
      enabled: true,
    },
  ];
  state.elementOrder = [
    'site:instagram',
    'app:discord',
    'site:x',
    'site:reddit',
    'site:tiktok',
    'site:youtube',
    'app:player',
    'site:netflix',
    'site:twitch',
    'site:amazon',
  ];
  edit(state);
  await page.goto('/');
  await page.locator('.website-row').first().waitFor();
  await page.evaluate(
    (s) => localStorage.setItem('lockin-state-v1', JSON.stringify(s)),
    state,
  );
  await page.reload();
  await expect(page.locator('.element-row')).toHaveCount(
    state.sites.length + state.apps.length,
  );
}
const category = (page: Page, name: string) =>
  page.locator('.category-nav').getByRole('button', { name: new RegExp(name) });
const select = (page: Page, name: string) =>
  page.getByRole('button', { name: `Select ${name}`, exact: true });
const stored = (page: Page) =>
  page.evaluate(
    () => JSON.parse(localStorage.getItem('lockin-state-v1')!) as AppState,
  );

test('middle-click deactivates category membership for websites and apps, persists, and can reactivate', async ({
  page,
}, testInfo) => {
  await seed(page);
  for (const name of ['Instagram', 'Discord']) {
    await select(page, name).click({ button: 'middle' });
    const row = page
      .locator('.element-row')
      .filter({ has: select(page, name) });
    await expect(row).toHaveClass(/category-inactive/);
    await expect(row.getByText('Inactive in category')).toBeVisible();
  }
  await expect
    .poll(async () => (await stored(page)).apps[0].categoryDisabled)
    .toBe(true);
  await page.reload();
  await expect(page.locator('.category-inactive')).toHaveCount(2);
  await page.screenshot({ path: testInfo.outputPath('inactive-elements.png') });
  await category(page, 'Social media').click();
  await page.getByRole('button', { name: 'Lights Out', exact: true }).click();
  await expect.poll(async () => (await stored(page)).sessions.length).toBe(1);
  const session = (await stored(page)).sessions[0];
  expect(session.siteIds).not.toContain('instagram');
  expect(session.appIds).not.toContain('discord');
  expect(session.siteIds).toContain('x');
  await select(page, 'Instagram').click({ button: 'middle' });
  await expect
    .poll(async () => (await stored(page)).sessions[0].siteIds)
    .toContain('instagram');
  await page
    .getByRole('button', { name: 'Actions for Discord', exact: true })
    .click();
  await page
    .getByRole('button', { name: 'Activate in category', exact: true })
    .click();
  await expect(page.locator('.category-inactive')).toHaveCount(0);
});

for (const extraCategories of [4, 18]) {
  test(`last-element menu stays visible with ${extraCategories + 3} categories`, async ({
    page,
  }, testInfo) => {
    await page.setViewportSize({ width: 1000, height: 640 });
    await seed(page, (state) => {
      state.settings.theme = 'light';
      state.categories.push(
        ...Array.from({ length: extraCategories }, (_, i) => ({
          id: `extra-${i}`,
          name: `Extra category ${i + 1}`,
          color: '#c6b7f5',
          icon: 'book',
        })),
      );
      state.elementOrder = state.elementOrder.filter(
        (key) => key !== 'app:player',
      );
      state.elementOrder.push('app:player');
    });
    const actions = page.getByRole('button', {
      name: 'Actions for Player',
      exact: true,
    });
    await actions.scrollIntoViewIfNeeded();
    await actions.evaluate((node) => {
      window.scrollBy(
        0,
        node.getBoundingClientRect().bottom - (innerHeight - 24),
      );
    });
    await actions.click();
    const menu = page.locator('.context-menu');
    await expect(menu).toBeVisible();
    const anchor = await actions.boundingBox();
    const bounds = await menu.boundingBox();
    expect(bounds!.y).toBeGreaterThanOrEqual(8);
    expect(bounds!.y + bounds!.height).toBeLessThanOrEqual(anchor!.y);
    expect(bounds!.x).toBeGreaterThanOrEqual(8);
    expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(992);
    expect(
      await menu.evaluate((node) => node.scrollHeight > node.clientHeight),
    ).toBe(extraCategories === 18);
    await page.screenshot({ path: testInfo.outputPath('element-menu.png') });
    const remove = menu.getByRole('button', { name: 'Remove', exact: true });
    await remove.scrollIntoViewIfNeeded();
    await expect(remove).toBeInViewport();
    await expect(page.locator('.context-menu')).toHaveCount(1);
    await remove.click();
    await expect(select(page, 'Player')).toHaveCount(0);
  });
}

test('Overview and categories share one element list and one add flow', async ({
  page,
}) => {
  await seed(page);
  await expect(
    page
      .getByRole('navigation', { name: 'Main navigation' })
      .getByRole('button', { name: /Applications/ }),
  ).toHaveCount(0);
  await expect(page.locator('.element-row').nth(1)).toContainText('Discord');
  expect(
    await page
      .locator('.application-element')
      .first()
      .evaluate((e) => getComputedStyle(e).display),
  ).toBe('grid');
  await category(page, 'Social media').click();
  await expect(page.locator('.element-row')).toHaveCount(5);
  await expect(
    page
      .locator('.category-workspace-tabs')
      .getByRole('button', { name: 'Applications', exact: true }),
  ).toHaveCount(0);
  await page.getByRole('button', { name: 'Add element', exact: true }).click();
  await page.getByRole('button', { name: 'Application', exact: true }).click();
  await page.getByLabel('Application executable').fill('C:\\Apps\\Editor.exe');
  await page.getByLabel('Display name').fill('Editor');
  await page
    .getByRole('button', { name: 'Save application', exact: true })
    .click();
  await expect(select(page, 'Editor')).toBeVisible();
  await expect(page.locator('.category-nav')).toContainText('Social media6');
  await page.reload();
  await expect(page.locator('.element-row')).toHaveCount(6);
  await expect(select(page, 'Editor')).toBeVisible();
});

test('Shift range copies and cuts mixed groups atomically with undo and redo', async ({
  page,
}) => {
  await seed(page);
  await category(page, 'Social media').click();
  await select(page, 'Instagram').click();
  await select(page, 'X / Twitter').click({ modifiers: ['Shift'] });
  await expect(page.locator('.row-selected')).toHaveCount(3);
  await page.keyboard.press('Control+c');
  await category(page, 'Entertainment').click();
  await page.keyboard.press('Control+v');
  await expect(page.locator('.element-row')).toHaveCount(7);
  expect(
    (await stored(page)).apps.filter((a) => a.name === 'Discord'),
  ).toHaveLength(2);
  await page.keyboard.press('Control+z');
  await expect(page.locator('.element-row')).toHaveCount(4);
  await page.keyboard.press('Control+Shift+z');
  await expect(page.locator('.element-row')).toHaveCount(7);
  await select(page, 'Instagram').click();
  await select(page, 'X / Twitter').click({ modifiers: ['Shift'] });
  await page.keyboard.press('Control+x');
  await expect(page.locator('.is-cut')).toHaveCount(3);
  await category(page, 'Shopping').click();
  await page.keyboard.press('Control+v');
  await expect(page.locator('.element-row')).toHaveCount(4);
  await page.keyboard.press('Control+z');
  await expect(page.locator('.element-row')).toHaveCount(1);
  await page.keyboard.press('Control+Shift+z');
  await expect(page.locator('.element-row')).toHaveCount(4);
  await page.reload();
  expect(
    (await stored(page)).apps.filter((a) => a.categoryId === 'shopping'),
  ).toHaveLength(1);
});

test('apps reorder among websites, groups drag together, and Ctrl drag copies apps', async ({
  page,
}) => {
  await seed(page);
  await category(page, 'Social media').click();
  const app = page.locator('[data-element-key="app:discord"]'),
    instagram = page.locator('[data-element-key="site:instagram"]');
  await app.dragTo(instagram, { targetPosition: { x: 95, y: 8 } });
  await expect(page.locator('.element-row').first()).toContainText('Discord');
  await page.reload();
  await expect(page.locator('.element-row').first()).toContainText('Discord');
  await category(page, 'Social media').click();
  await select(page, 'Discord').click();
  await select(page, 'Instagram').click({ modifiers: ['Shift'] });
  await expect(page.locator('.row-selected')).toHaveCount(2);
  await app.dragTo(category(page, 'Shopping'));
  await category(page, 'Shopping').click();
  await expect(page.locator('.element-row')).toHaveCount(3);
  await page.keyboard.press('Control+z');
  await expect(page.locator('.element-row')).toHaveCount(1);
  await category(page, 'Social media').click();
  await page.keyboard.down('Control');
  await app.dragTo(category(page, 'Entertainment'));
  await page.keyboard.up('Control');
  await category(page, 'Entertainment').click();
  await expect(page.locator('.element-row')).toHaveCount(5);
  expect(
    (await stored(page)).apps.filter((a) => a.name === 'Discord'),
  ).toHaveLength(2);
});

test('selection ranges use visible results, Ctrl toggles entries, and bulk delete is undoable', async ({
  page,
}) => {
  await seed(page);
  await page.getByLabel('Search elements').fill('.exe');
  await select(page, 'Discord').click();
  await select(page, 'Player').click({ modifiers: ['Shift'] });
  await expect(page.locator('.row-selected')).toHaveCount(2);
  await select(page, 'Discord').click({ modifiers: ['Control'] });
  await expect(page.locator('.row-selected')).toHaveCount(1);
  await select(page, 'Discord').click({ modifiers: ['Control'] });
  await expect(page.locator('.row-selected')).toHaveCount(2);
  await page.keyboard.press('Delete');
  await expect(page.locator('.element-row')).toHaveCount(0);
  await page.keyboard.press('Control+z');
  await expect(page.locator('.element-row')).toHaveCount(2);
  await page.getByLabel('Search elements').fill('');
  await select(page, 'Instagram').click();
  await page.keyboard.press('Control+a');
  await expect(page.locator('.row-selected')).toHaveCount(10);
});

test('mixed transfers reject duplicates without partially adding or moving elements', () => {
  const state = hydrateState(structuredClone(defaultState));
  state.apps = [
    {
      id: 'a',
      name: 'Discord',
      path: 'C:\\Apps\\Discord.exe',
      categoryId: 'social',
      enabled: true,
    },
    {
      id: 'b',
      name: 'Discord',
      path: 'c:/apps/discord.exe',
      categoryId: 'entertainment',
      enabled: true,
    },
  ];
  const original = structuredClone(state);
  expect(() =>
    transferElements(
      state,
      [elementData(state, 'site:instagram')!, elementData(state, 'app:a')!],
      'entertainment',
      true,
    ),
  ).toThrow(/already/);
  expect(state).toEqual(original);
  expect(elements(state)).toHaveLength(10);
});

test('a scheduled application cannot be moved out while another timer temporarily covers the same path', async ({
  page,
}) => {
  const now = new Date(2026, 10, 9, 10).getTime();
  await page.clock.install({ time: now });
  await seed(page, (s) => {
    s.settings.testMode = false;
    s.schedules = [
      {
        id: 'active',
        name: 'Scheduled social',
        categoryIds: ['social'],
        days: [1],
        start: '09:00',
        end: '12:00',
        enabled: true,
      },
    ];
    s.sessions = [
      {
        id: 'overlap',
        siteIds: [],
        domains: [],
        appIds: [],
        appPaths: [s.apps[0].path],
        categoryIds: [],
        policyCategoryId: 'entertainment',
        startedAt: now,
        endsAt: now + 60000,
        testMode: false,
        protection: s.settings.protection,
      },
    ];
  });
  await category(page, 'Social media').click();
  await select(page, 'Discord').click();
  await page.keyboard.press('Control+x');
  await category(page, 'Shopping').click();
  await page.keyboard.press('Control+v');
  await expect(page.getByRole('status')).toContainText(
    'An active schedule keeps this application',
  );
  expect(
    (await stored(page)).apps.find((a) => a.id === 'discord')!.categoryId,
  ).toBe('social');
});

test('short sidebar keeps preferences inside its surface while categories scroll independently', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1360, height: 650 });
  await seed(page, (s) => {
    for (let i = 0; i < 30; i++)
      s.categories.push({
        id: `extra-${i}`,
        name: `Category ${i}`,
        icon: 'layers',
        color: '#a78bfa',
      });
  });
  const sidebar = await page.locator('.sidebar').boundingBox();
  const help = await page
    .getByRole('button', { name: /A little help/ })
    .boundingBox();
  expect(sidebar!.height).toBe(650);
  expect(help!.y + help!.height).toBeLessThanOrEqual(650);
  const viewport = await page
    .locator('.category-nav')
    .evaluate((e) => ({ client: e.clientHeight, scroll: e.scrollHeight }));
  expect(viewport.client).toBeGreaterThan(50);
  expect(viewport.scroll).toBeGreaterThan(viewport.client);
  const before = await page.evaluate(() => scrollY);
  await page.locator('.category-nav').hover();
  await page.mouse.wheel(0, 4000);
  await expect(category(page, 'Category 29')).toBeInViewport();
  expect(await page.evaluate(() => scrollY)).toBe(before);
  await page.getByRole('button', { name: /A little help/ }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
});
