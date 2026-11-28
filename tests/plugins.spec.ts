import { test, expect, type Page } from '@playwright/test';
import { defaultState, hydrateState, type AppState } from '../src/lib/model';
import {
  pluginCatalog,
  defaultBinding,
  defaultPluginOptions,
} from '../src/lib/plugins';
import {
  activePluginConfigs,
  imageIsSensitive,
  strongestStyle,
} from '../extension/plugin-rules.js';
async function seed(page: Page, edit: (s: AppState) => void = () => {}) {
  const state = hydrateState(structuredClone(defaultState));
  state.settings.testMode = true;
  edit(state);
  await page.goto('/');
  await page.locator('.element-row').first().waitFor();
  await page.evaluate(
    ({ state, packages }) => {
      localStorage.removeItem('lockin-view-v1');
      localStorage.setItem('lockin-state-v1', JSON.stringify(state));
      localStorage.setItem('lockin-preview-plugins', JSON.stringify(packages));
    },
    { state, packages: pluginCatalog },
  );
  await page.reload();
  await page.locator('.element-row').first().waitFor();
}
const stored = (page: Page) =>
  page.evaluate(
    () => JSON.parse(localStorage.getItem('lockin-state-v1')!) as AppState,
  );
test('category plugins follow only effective locks, including individual and availability schedules', () => {
  const state: any = hydrateState(structuredClone(defaultState)),
    now = Date.now();
  state.pluginPackages = pluginCatalog;
  state.categories[0].plugins = [defaultBinding('nsfw-guard')];
  state.categories[1].plugins = [defaultBinding('hide-shorts')];
  expect(activePluginConfigs(state, now)).toEqual([]);
  state.sessions = [
    {
      id: 'individual',
      siteIds: ['instagram'],
      domains: ['instagram.com'],
      categoryIds: [],
      policyCategoryId: 'social',
      startedAt: now,
      endsAt: now + 60000,
      protection: state.settings.protection,
      testMode: true,
    },
  ];
  expect(activePluginConfigs(state, now).map((c) => c.pluginId)).toEqual([
    'nsfw-guard',
  ]);
  expect(activePluginConfigs(state, now)[0].endsAt).toBe(now + 60000);
  expect(activePluginConfigs(state, now + 60000)).toEqual([]);
  state.schedules = [
    {
      id: 'window',
      name: 'Window',
      enabled: true,
      mode: 'allow',
      categoryIds: [],
      siteIds: ['youtube'],
      days: [(new Date(now).getDay() + 1) % 7],
      start: '18:00',
      end: '19:00',
    },
  ];
  expect(
    activePluginConfigs(state, now)
      .map((c) => c.pluginId)
      .sort(),
  ).toEqual(['hide-shorts', 'nsfw-guard']);
  state.categories[0].plugins[0].enabled = false;
  expect(activePluginConfigs(state, now).map((c) => c.pluginId)).toEqual([
    'hide-shorts',
  ]);
});

test('global image options support class thresholds, combined scores, and optional suggestive filtering', () => {
  const scores = [
    { className: 'Drawing', probability: 0.02 },
    { className: 'Hentai', probability: 0.18 },
    { className: 'Neutral', probability: 0.2 },
    { className: 'Porn', probability: 0.25 },
    { className: 'Sexy', probability: 0.35 },
  ];
  const base = defaultPluginOptions();
  expect(imageIsSensitive(scores, base)).toBe(false);
  expect(
    imageIsSensitive(scores, {
      ...base,
      threshold: 0.4,
      scoreMode: 'combined',
    }),
  ).toBe(true);
  expect(
    imageIsSensitive(scores, {
      ...base,
      threshold: 0.4,
      scoreMode: 'individual',
    }),
  ).toBe(false);
  expect(
    imageIsSensitive(scores, {
      ...base,
      includeSuggestive: true,
      suggestiveThreshold: 0.3,
    }),
  ).toBe(true);
  expect(
    imageIsSensitive(
      scores.map((p) => ({
        ...p,
        probability: p.className === 'Porn' ? 0.8 : 0.05,
      })),
      base,
    ),
  ).toBe(true);
  expect(
    imageIsSensitive(
      scores.map((p) => ({
        ...p,
        probability: p.className === 'Hentai' ? 0.8 : 0.05,
      })),
      { ...base, hentaiEnabled: false },
    ),
  ).toBe(false);
  expect(() => imageIsSensitive([], base)).toThrow();
  expect(
    strongestStyle([
      { style: 'soft', strength: 40 },
      { style: 'cover', strength: 24 },
    ]).style,
  ).toBe('cover');
});
test('category assignment uses global plugin settings and has no per-category configuration', async ({
  page,
}, testInfo) => {
  await seed(page);
  await page
    .getByRole('button', { name: 'Plugins', exact: true })
    .first()
    .click();
  await page
    .getByRole('combobox', { name: 'Add NSFW Image Guard to category' })
    .selectOption('social');
  await page
    .locator('.category-nav')
    .getByRole('button', { name: /Social media/ })
    .click();
  await page
    .locator('[aria-label="Category settings"]')
    .getByRole('button', { name: 'Plugins', exact: true })
    .click();
  await expect(page.getByLabel('Blur style', { exact: true })).toHaveCount(0);
  await page
    .getByRole('button', { name: 'Manage settings in Plugins' })
    .click();
  await expect(page.getByLabel('Reveal originals on hover')).not.toBeChecked();
  await expect(page.getByLabel('Hover delay (seconds)')).toBeDisabled();
  await page.getByLabel('Reveal originals on hover').check();
  await page.getByLabel('Hover delay (seconds)').fill('1.5');
  await page.getByLabel('Hover delay (seconds)').press('Tab');
  await page.getByLabel('Blur style', { exact: true }).selectOption('pixelate');
  await page
    .getByLabel('Blur strength', { exact: true })
    .evaluate((n: HTMLInputElement) => {
      n.value = '40';
      n.dispatchEvent(new Event('change', { bubbles: true }));
    });
  await page
    .getByLabel('Explicit photographs threshold', { exact: true })
    .evaluate((n: HTMLInputElement) => {
      n.value = '60';
      n.dispatchEvent(new Event('change', { bubbles: true }));
    });
  await expect
    .poll(
      async () =>
        (await stored(page)).settings.pluginSettings['nsfw-guard'].threshold,
    )
    .toBe(0.6);
  await page.reload();
  await page
    .getByRole('button', { name: 'Configure NSFW Image Guard' })
    .click();
  await expect(page.getByLabel('Blur style', { exact: true })).toHaveValue(
    'pixelate',
  );
  expect(
    (await stored(page)).settings.pluginSettings['nsfw-guard'],
  ).toMatchObject({
    style: 'pixelate',
    strength: 40,
    threshold: 0.6,
    hoverReveal: true,
    hoverRevealSeconds: 1.5,
  });
  await expect(page.getByLabel('Reveal originals on hover')).toBeChecked();
  await expect(page.getByLabel('Hover delay (seconds)')).toHaveValue('1.5');
  await page.getByLabel('Hover delay (seconds)').scrollIntoViewIfNeeded();
  await page.screenshot({
    path: testInfo.outputPath('hover-reveal-settings.png'),
  });
  await page
    .getByRole('button', { name: 'Strict coverage', exact: true })
    .click();
  await expect(page.getByLabel('Detect suggestive images')).toBeChecked();
  await page
    .getByRole('combobox', { name: 'Add NSFW Image Guard to category' })
    .selectOption('entertainment');
  const state = await stored(page);
  state.sessions = [
    {
      id: 's',
      categoryIds: ['social', 'entertainment'],
      siteIds: [],
      domains: [],
      startedAt: Date.now(),
      endsAt: Date.now() + 60000,
      testMode: true,
      protection: state.settings.protection,
    },
  ];
  (state as any).pluginPackages = pluginCatalog;
  expect(
    activePluginConfigs(state)
      .filter((c) => c.pluginId === 'nsfw-guard')
      .every((c) => c.threshold === 0.45 && c.includeSuggestive),
  ).toBe(true);
});
test('plugin-only regular locks protect category assignment and global settings', async ({
  page,
}) => {
  await seed(page, (s) => {
    s.settings.testMode = false;
    s.categories.push({
      id: 'quiet',
      name: 'Quiet images',
      color: '#d8edab',
      icon: 'shield',
      plugins: [defaultBinding('nsfw-guard')],
    });
  });
  await page
    .locator('.category-nav')
    .getByRole('button', { name: /Quiet images/ })
    .click();
  await page
    .locator('[aria-label="Category settings"]')
    .getByRole('button', { name: 'Timer', exact: true })
    .click();
  await page.getByRole('button', { name: 'Lights Out', exact: true }).click();
  await expect.poll(async () => (await stored(page)).sessions.length).toBe(1);
  await page
    .locator('[aria-label="Category settings"]')
    .getByRole('button', { name: 'Plugins', exact: true })
    .click();
  await expect(
    page.getByRole('switch', { name: 'Enable NSFW Image Guard' }),
  ).toBeDisabled();
  await page
    .getByRole('button', { name: 'Manage settings in Plugins' })
    .click();
  await expect(page.getByLabel('Blur style', { exact: true })).toBeDisabled();
  await expect(page.getByLabel('Reveal originals on hover')).toBeDisabled();
  await expect(page.getByLabel('Hover delay (seconds)')).toBeDisabled();
});
test('element result count has its own unclipped row below the toolbar', async ({
  page,
}) => {
  await seed(page);
  const result = await page.locator('.element-result-count').boundingBox(),
    bar = await page.locator('.table-toolbar').boundingBox();
  expect(result!.height).toBeGreaterThanOrEqual(30);
  expect(result!.y).toBeGreaterThanOrEqual(bar!.y + bar!.height);
});

test('global NSFW controls save coverage, performance, exclusions, and the master toggle', async ({
  page,
}) => {
  await seed(page, (s) => {
    s.categories[0].plugins = [defaultBinding('nsfw-guard')];
  });
  await page
    .getByRole('button', { name: 'Plugins', exact: true })
    .first()
    .click();
  await page
    .getByRole('button', { name: 'Configure NSFW Image Guard' })
    .click();
  await page.getByLabel('Scan area', { exact: true }).selectOption('page');
  await page
    .getByLabel('Image processing backend', { exact: true })
    .selectOption('cpu');
  await page
    .getByLabel('Minimum rendered image size (px)', { exact: true })
    .fill('16');
  await page
    .getByLabel('Minimum rendered image size (px)', { exact: true })
    .blur();
  await page.getByLabel('Retry attempts per image', { exact: true }).fill('3');
  await page.getByLabel('Retry attempts per image', { exact: true }).blur();
  await page
    .getByLabel('Plugin excluded domains', { exact: true })
    .fill('example.com, static.example');
  await page.getByLabel('Plugin excluded domains', { exact: true }).blur();
  await page
    .getByLabel('Enable image filter globally', { exact: true })
    .uncheck();
  await expect
    .poll(
      async () =>
        (await stored(page)).settings.pluginSettings['nsfw-guard'].enabled,
    )
    .toBe(false);
  await page.reload();
  await page
    .getByRole('button', { name: 'Configure NSFW Image Guard' })
    .click();
  await expect(page.getByLabel('Scan area', { exact: true })).toHaveValue(
    'page',
  );
  const state = await stored(page);
  expect(state.settings.pluginSettings['nsfw-guard']).toMatchObject({
    enabled: false,
    backend: 'cpu',
    minSize: 16,
    retryLimit: 3,
    excludedHosts: ['example.com', 'static.example'],
  });
  (state as any).pluginPackages = pluginCatalog;
  state.sessions = [
    {
      id: 's',
      categoryIds: ['social'],
      siteIds: [],
      domains: [],
      startedAt: Date.now(),
      endsAt: Date.now() + 60000,
      testMode: true,
      protection: state.settings.protection,
    },
  ];
  expect(activePluginConfigs(state)).toEqual([]);
});
