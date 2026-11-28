import { test, expect, type Page } from '@playwright/test';
import { defaultState, hydrateState, type AppState } from '../src/lib/model';
import {
  lockReasons,
  sortedElements,
  testCategoryUrl,
  upcomingSchedules,
} from '../src/lib/experience';
import { elements } from '../src/lib/elements';
async function seed(page: Page, edit: (s: AppState) => void = () => {}) {
  const state = hydrateState(structuredClone(defaultState));
  state.settings.testMode = true;
  state.settings.experience.onboardingDismissed = true;
  state.revision = 1;
  edit(state);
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
const timer = (page: Page, name: string) =>
  page.getByRole('button', { name: `Timer for ${name}`, exact: true }).click();
const endAll = async (page: Page) => {
  const buttons = page.getByRole('button', { name: /^End .* timer$/ });
  while (await buttons.count()) {
    await buttons.first().click();
    await page
      .getByRole('button', { name: 'End test session', exact: true })
      .click();
  }
};

test('Overview clears its selection on return and reload and only starts selected categories', async ({
  page,
}) => {
  await seed(page, (s) => {
    s.sites.find((site) => site.id === 'amazon')!.enabled = true;
    s.sites.push({
      id: 'other-shop',
      name: 'Other shop',
      domain: 'shop.example.com',
      categoryId: 'shopping',
      enabled: false,
    });
  });
  const lightsOut = page.getByRole('button', { name: 'Lights Out', exact: true });
  const includedCategories = page.getByRole('checkbox', {
    name: /in next start$/,
    checked: true,
  });
  const social = page.getByRole('checkbox', {
    name: 'Include Social media in next start',
  });
  await expect(includedCategories).toHaveCount(0);
  await expect(lightsOut).toBeDisabled();
  await social.click();
  await expect(includedCategories).toHaveCount(1);
  await page.getByRole('button', { name: 'Settings', exact: true }).click();
  await page.getByRole('button', { name: /^Overview/ }).click();
  await expect(includedCategories).toHaveCount(0);
  await expect(lightsOut).toBeDisabled();

  await social.click();
  await expect(social).toBeChecked();
  await page.reload();
  await expect(includedCategories).toHaveCount(0);
  await expect(lightsOut).toBeDisabled();

  await social.click();
  await lightsOut.click();
  await expect(page.getByTestId('active-timer')).toHaveCount(1);
  await expect(page.getByTestId('active-timer')).toContainText('Social media');
  const state = await stored(page);
  expect(state.sessions.map((s) => s.categoryIds)).toEqual([['social']]);
  expect(state.sites.find((s) => s.id === 'amazon')!.enabled).toBe(true);
});

test('Overview composer uses exact until-time for selected categories and prioritizes active locks', async ({
  page,
}) => {
  await page.clock.install({ time: new Date('2026-11-09T10:00:00+02:00') });
  await seed(page);
  await page
    .getByRole('checkbox', { name: 'Include Social media in next start' })
    .click();
  await page
    .getByRole('checkbox', { name: 'Include YouTube', exact: true })
    .click();
  await expect(
    page.getByRole('checkbox', { name: 'Include Entertainment in next start' }),
  ).toBeChecked();
  await page
    .getByRole('button', {
      name: 'Duration / until a time / after a delay',
      exact: true,
    })
    .click();
  await page.getByRole('button', { name: 'Until a time', exact: true }).click();
  await page.getByLabel('Block until', { exact: true }).fill('10:40');
  await page.getByRole('button', { name: 'Start timer', exact: true }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  const state = await stored(page);
  expect(state.sessions).toHaveLength(2);
  expect(
    state.sessions.every(
      (s) => s.endsAt === +new Date('2026-11-09T10:40:00+02:00'),
    ),
  ).toBe(true);
  await expect(page.locator('.focus-hero')).toContainText(
    'Your boundaries are active',
  );
  await expect(page.locator('.orb-art')).toBeHidden();
  await expect(
    page.getByRole('checkbox', { name: 'Include Netflix', exact: true }),
  ).toHaveAttribute('aria-checked', 'false');
  await expect(
    page.getByRole('button', { name: 'Why Netflix is blocked', exact: true }),
  ).toContainText('Blocked');
  await expect(
    page.getByRole('button', { name: 'Protection status' }),
  ).toContainText('Preview');
  await page.getByRole('button', { name: 'Protection status' }).click();
  await expect(
    page.getByRole('heading', { name: 'Protection Center', exact: true }),
  ).toBeVisible();
});
test('sort modes preserve manual order, remember the view, and use creation time', async ({
  page,
}) => {
  await seed(page, (s) => {
    s.sites.find((x) => x.id === 'youtube')!.createdAt = 200;
    s.sites.find((x) => x.id === 'instagram')!.createdAt = 100;
  });
  const original = await page
    .locator('.element-row')
    .evaluateAll((ns) => ns.map((n) => n.getAttribute('data-element-key')));
  await page.getByLabel('Sort elements', { exact: true }).selectOption('name');
  await expect(page.locator('.element-row').first()).toHaveAttribute(
    'data-element-key',
    'site:amazon',
  );
  await page.reload();
  await expect(page.getByLabel('Sort elements', { exact: true })).toHaveValue(
    'name',
  );
  await page.getByLabel('Sort elements', { exact: true }).selectOption('added');
  await expect(page.locator('.element-row').first()).toHaveAttribute(
    'data-element-key',
    'site:youtube',
  );
  await page
    .getByLabel('Sort elements', { exact: true })
    .selectOption('manual');
  expect(
    await page
      .locator('.element-row')
      .evaluateAll((ns) => ns.map((n) => n.getAttribute('data-element-key'))),
  ).toEqual(original);
});
test('pinned delayed app saves without a closing warning; recents preserve the recipe', async ({
  page,
}) => {
  await seed(page, (s) => {
    s.apps = [
      {
        id: 'fixture',
        name: 'Fixture app',
        path: 'C:\\Apps\\Fixture.exe',
        categoryId: 'social',
        enabled: false,
      },
    ];
  });
  await timer(page, 'Fixture app');
  await page
    .getByRole('button', { name: 'After a delay', exact: true })
    .click();
  await page.getByLabel('Start after', { exact: true }).fill('30m');
  await page.getByLabel('Duration in minutes', { exact: true }).fill('15m');
  await page
    .getByRole('button', { name: 'Pin this setup to Overview' })
    .click();
  await expect
    .poll(async () => (await stored(page)).settings.experience.pins.length)
    .toBe(1);
  await page.keyboard.press('Escape');
  await page.locator('.focus-shortcuts .shortcut-start').first().click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect.poll(async () => (await stored(page)).schedules.length).toBe(1);
  const state = await stored(page);
  expect(state.sessions).toHaveLength(0);
  expect(state.schedules.at(-1)!.appIds).toEqual(['fixture']);
  expect(state.settings.experience.recents[0]).toMatchObject({
    mode: 'delay',
    delayMinutes: 30,
    durationMinutes: 15,
    appIds: ['fixture'],
  });
});
test('recent profiles repeat captured durations after the original profile is edited', async ({
  page,
}) => {
  await seed(page, (s) => {
    s.profiles = [
      {
        id: 'work',
        name: 'Work',
        icon: 'work',
        color: '#d8edab',
        entries: [
          { categoryId: 'social', durationMinutes: 12 },
          { categoryId: 'entertainment', durationMinutes: 18 },
        ],
      },
    ];
  });
  await page.getByRole('button', { name: 'Profiles', exact: true }).click();
  await page.getByRole('button', { name: 'Start Work', exact: true }).click();
  await expect
    .poll(async () => (await stored(page)).settings.experience.recents.length)
    .toBe(1);
  await page.getByRole('button', { name: /^Overview/ }).click();
  await endAll(page);
  await page.evaluate(() => {
    const s = JSON.parse(localStorage.getItem('lockin-state-v1')!);
    s.profiles[0].entries[0].durationMinutes = 90;
    s.profiles[0].entries[1].durationMinutes = 120;
    localStorage.setItem('lockin-state-v1', JSON.stringify(s));
  });
  await page.reload();
  await page.locator('.recent-actions summary').click();
  await page.getByRole('button', { name: 'Repeat Work', exact: true }).click();
  await expect.poll(async () => (await stored(page)).sessions.length).toBe(2);
  const s = await stored(page);
  expect(
    s.sessions
      .map((x) => Math.round((x.endsAt - x.startedAt) / 60000))
      .sort((a, b) => a - b),
  ).toEqual([12, 18]);
  expect(s.profiles[0].entries[0].durationMinutes).toBe(90);
});
test('inspector explains overlapping timers and schedules without offering a bypass', async ({
  page,
}) => {
  const now = Date.now();
  await seed(page, (s) => {
    s.sessions = [
      {
        id: 'cat',
        label: 'Social focus',
        categoryIds: ['social'],
        siteIds: ['instagram'],
        domains: ['instagram.com'],
        startedAt: now,
        endsAt: now + 600000,
        testMode: true,
        protection: { ...s.settings.protection, steps: 3 },
      },
      {
        id: 'site',
        label: 'Instagram timer',
        siteIds: ['instagram'],
        domains: ['instagram.com'],
        startedAt: now,
        endsAt: now + 1200000,
        testMode: true,
        protection: s.settings.protection,
      },
    ];
    s.schedules = [
      {
        id: 'schedule',
        name: 'Evening boundary',
        mode: 'once',
        enabled: true,
        categoryIds: ['social'],
        siteIds: [],
        appIds: [],
        days: [],
        start: '00:00',
        end: '00:01',
        startsAt: now - 1000,
        endsAt: now + 1800000,
      },
    ];
  });
  await page
    .getByRole('button', { name: 'Why Instagram is blocked', exact: true })
    .click();
  await expect(page.locator('.lock-reason')).toHaveCount(3);
  await expect(page.getByRole('dialog')).toContainText('3 unlock steps');
  await expect(page.getByRole('dialog')).toContainText('Evening boundary');
  await expect(
    page.getByRole('dialog').getByRole('button', { name: /End|Unlock/ }),
  ).toHaveCount(0);
});
test('rule playground previews path exceptions and keyword priority locally', async ({
  page,
}) => {
  await seed(page, (s) => {
    s.categories[0].policy!.keywordFilterEnabled = true;
    s.categories[0].policy!.blockedKeywords = ['casino'];
    s.sites.find((x) => x.id === 'instagram')!.paths = ['/work'];
    s.sites.find((x) => x.id === 'instagram')!.exceptions = ['/work/allowed'];
  });
  await page
    .locator('.category-nav')
    .getByRole('button', { name: /Social media/ })
    .click();
  await page
    .getByRole('button', { name: 'Filtering & protection', exact: true })
    .click();
  const input = page.getByLabel('Website or search URL');
  await input.fill('https://instagram.com/work');
  await expect(page.locator('.rule-result')).toContainText('Would be blocked');
  await input.fill('https://instagram.com/work/allowed');
  await expect(page.locator('.rule-result')).toContainText('Would be allowed');
  await input.fill('https://instagram.com/work/allowed?q=casino');
  await expect(page.locator('.rule-result')).toContainText('Would be blocked');
  await expect(page.locator('.rule-result')).toContainText('Keyword: casino');
});
test('weekly keyboard move and pointer resize preview changes before saving', async ({
  page,
}) => {
  await page.clock.install({ time: new Date('2026-11-09T10:00:00+02:00') });
  await seed(page, (s) => {
    s.schedules = [
      {
        id: 'plan',
        name: 'Future focus',
        mode: 'once',
        enabled: true,
        categoryIds: ['social'],
        days: [],
        start: '00:00',
        end: '00:01',
        startsAt: +new Date('2026-11-10T12:00:00+02:00'),
        endsAt: +new Date('2026-11-10T13:00:00+02:00'),
      },
    ];
  });
  await page.getByRole('button', { name: /^Auto Lights Out/ }).click();
  await page.getByRole('button', { name: 'Week', exact: true }).click();
  const event = page.getByRole('button', {
    name: 'Future focus, 12:00 to 13:00',
    exact: true,
  });
  await event.focus();
  await page.keyboard.press('ArrowDown');
  await expect(page.locator('.week-proposal')).toBeVisible();
  expect((await stored(page)).schedules[0].startsAt).toBe(
    +new Date('2026-11-10T12:00:00+02:00'),
  );
  await page.getByRole('button', { name: 'Apply change', exact: true }).click();
  await expect
    .poll(async () => (await stored(page)).schedules[0].startsAt)
    .toBe(+new Date('2026-11-10T12:15:00+02:00'));
  const handle = page.getByRole('button', {
    name: 'Resize end of Future focus',
    exact: true,
  });
  await handle.scrollIntoViewIfNeeded();
  const box = (await handle.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2 + 30, {
    steps: 5,
  });
  await page.mouse.up();
  await expect(page.locator('.week-proposal')).toBeVisible();
  await page.getByRole('button', { name: 'Apply change', exact: true }).click();
  await expect
    .poll(async () => (await stored(page)).schedules[0].endsAt)
    .toBe(+new Date('2026-11-10T14:15:00+02:00'));
});
test('regular active schedule intervals explain their locked editing state', async ({
  page,
}) => {
  const now = Date.now();
  await seed(page, (s) => {
    s.settings.testMode = false;
    s.schedules = [
      {
        id: 'active',
        name: 'Protected focus',
        mode: 'once',
        enabled: true,
        categoryIds: ['social'],
        days: [],
        start: '00:00',
        end: '00:01',
        startsAt: now - 3600000,
        endsAt: now + 3600000,
      },
    ];
  });
  await page.getByRole('button', { name: /^Auto Lights Out/ }).click();
  await page.getByRole('button', { name: 'Week', exact: true }).click();
  await expect(
    page.locator('button[aria-label="Resize end of Protected focus"]'),
  ).toBeDisabled();
  await expect(page.locator('.week-window-main')).toHaveAttribute(
    'title',
    /protected/,
  );
});
test('optional warnings link to the plan and readability settings persist without document overflow', async ({
  page,
}) => {
  const now = Date.now();
  await seed(page, (s) => {
    s.settings.experience.warningMinutes = 5;
    s.schedules = [
      {
        id: 'soon',
        name: 'Soon focus',
        mode: 'once',
        enabled: true,
        categoryIds: ['social'],
        days: [],
        start: '00:00',
        end: '00:01',
        startsAt: now + 180000,
        endsAt: now + 1380000,
      },
    ];
  });
  await expect(
    page.getByRole('button', { name: 'Review plan', exact: true }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Review plan', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: /Focus, on autopilot/ }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Settings', exact: true }).click();
  await page
    .getByLabel('List density', { exact: true })
    .selectOption('compact');
  await page.getByLabel('Text size', { exact: true }).selectOption('125');
  await page.getByLabel('Higher contrast', { exact: true }).check();
  await page.reload();
  await expect(page.getByLabel('Text size', { exact: true })).toHaveValue(
    '125',
  );
  await expect(page.locator('.app-shell')).toHaveClass(/compact/);
  await expect(page.locator('.app-shell')).toHaveClass(/high-contrast/);
  await page.setViewportSize({ width: 800, height: 650 });
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(800);
});
test('setup walkthrough is optional, dismissible, and accessible from Help', async ({
  page,
}) => {
  await seed(page);
  await page.getByRole('button', { name: /A little help/ }).click();
  await page
    .getByRole('button', { name: 'Open setup walkthrough', exact: true })
    .click();
  await expect(
    page.getByRole('region', { name: 'Setup walkthrough' }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Dismiss', exact: true }).click();
  await page.reload();
  await expect(
    page.getByRole('region', { name: 'Setup walkthrough' }),
  ).toHaveCount(0);
});

test('group drag preview distinguishes copying and catches duplicates before the drop', async ({
  page,
}) => {
  await seed(page);
  await page
    .getByRole('button', { name: 'Select Instagram', exact: true })
    .click();
  await page
    .getByRole('button', { name: 'Select X / Twitter', exact: true })
    .click({ modifiers: ['Control'] });
  const transfer = await page.evaluateHandle(() => new DataTransfer());
  const source = page.locator('[data-element-key="site:instagram"]');
  await source.dispatchEvent('dragstart', { dataTransfer: transfer });
  await page
    .locator('.category-card')
    .filter({
      has: page.getByRole('button', {
        name: 'View Entertainment',
        exact: true,
      }),
    })
    .dispatchEvent('dragover', { dataTransfer: transfer, ctrlKey: true });
  await expect(page.locator('.drag-feedback')).toContainText(
    'Copying 2 elements → Entertainment',
  );
  const box = (await page.locator('.drag-feedback').boundingBox())!;
  expect(box.y).toBeLessThan(1080);
  await page
    .locator('.category-card')
    .filter({
      has: page.getByRole('button', { name: 'View Social media', exact: true }),
    })
    .dispatchEvent('dragover', { dataTransfer: transfer, ctrlKey: true });
  await expect(page.locator('.drag-feedback')).toContainText(
    'already in that category',
  );
  expect((await stored(page)).sites).toHaveLength(8);
  await source.dispatchEvent('dragend', { dataTransfer: transfer });
});

test('short adjacent weekly intervals keep separate reachable targets', async ({
  page,
}) => {
  await page.clock.install({ time: new Date('2026-11-09T10:00:00+02:00') });
  await seed(page, (s) => {
    s.schedules = [0, 1].map((i) => ({
      id: `short-${i}`,
      name: `Short ${i}`,
      mode: 'once' as const,
      enabled: true,
      categoryIds: ['social'],
      days: [],
      start: '00:00',
      end: '00:01',
      startsAt: +new Date('2026-11-10T12:00:00+02:00') + i * 900000,
      endsAt: +new Date('2026-11-10T12:15:00+02:00') + i * 900000,
    }));
  });
  await page.getByRole('button', { name: /^Auto Lights Out/ }).click();
  await page.getByRole('button', { name: 'Week', exact: true }).click();
  const boxes = await page.locator('.week-window').evaluateAll((ns) =>
    ns.map((n) => {
      const r = n.getBoundingClientRect();
      return { x: r.x, width: r.width, y: r.y, height: r.height };
    }),
  );
  expect(boxes).toHaveLength(2);
  expect(boxes[0].x + boxes[0].width).toBeLessThanOrEqual(boxes[1].x + 1);
});
