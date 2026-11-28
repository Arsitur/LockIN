import imageDefaults from './image-settings.json' with { type: 'json' };
import { activeSessions } from './rules.js';
import {
  scheduleActive,
  scheduleCategoryIds,
  scheduleOccurrenceEnd,
} from './schedules.js';
export function activePluginConfigs(state, now = Date.now()) {
  if (!state) return [];
  const ids = new Set(),
    ends = new Map();
  const add = (id, end) => {
    ids.add(id);
    ends.set(id, Math.max(ends.get(id) || 0, end));
  };
  for (const session of activeSessions(state, now)) {
    for (const id of session.categoryIds || []) add(id, session.endsAt);
    if (session.policyCategoryId) add(session.policyCategoryId, session.endsAt);
    if (!session.categoryIds?.length && !session.policyCategoryId) {
      for (const site of state.sites || [])
        if (session.siteIds?.includes(site.id))
          add(site.categoryId, session.endsAt);
      for (const app of state.apps || [])
        if (session.appIds?.includes(app.id))
          add(app.categoryId, session.endsAt);
    }
  }
  for (const schedule of state.schedules || [])
    if (scheduleActive(schedule, new Date(now)))
      for (const id of scheduleCategoryIds(state, schedule))
        add(id, scheduleOccurrenceEnd(schedule, new Date(now)));
  return (state.categories || [])
    .filter((c) => ids.has(c.id))
    .flatMap((c) =>
      (c.plugins || [])
        .filter(
          (b) =>
            b.enabled &&
            state.settings?.pluginSettings?.[b.pluginId]?.enabled !== false,
        )
        .map((binding) => {
          const pkg =
            (state.pluginPackages || []).find(
              (p) => p.id === binding.pluginId,
            ) || null;
          return {
            ...binding,
            ...imageDefaults,
            ...(state.settings?.pluginSettings?.[binding.pluginId] || {}),
            runtime: pkg?.runtime || binding.runtime || 'nsfw-image-v1',
            categoryId: c.id,
            categoryName: c.name,
            endsAt: ends.get(c.id),
            package: pkg,
          };
        }),
    );
}
export function imageIsSensitive(predictions, binding) {
  if (
    !Array.isArray(predictions) ||
    predictions.length !== 5 ||
    predictions.some(
      (p) =>
        !Number.isFinite(p.probability) ||
        p.probability < 0 ||
        p.probability > 1,
    )
  )
    throw Error('The model returned an invalid image classification.');
  const options = { ...imageDefaults, ...binding };
  if (options.enabled === false) return false;
  const probability = (name) =>
    predictions.find((p) => p.className === name)?.probability || 0;
  const porn = probability('Porn'),
    hentai = options.hentaiEnabled ? probability('Hentai') : 0;
  return (
    porn >= options.threshold ||
    (options.hentaiEnabled && hentai >= options.hentaiThreshold) ||
    (options.includeSuggestive &&
      probability('Sexy') >= options.suggestiveThreshold) ||
    (options.scoreMode === 'combined' && porn + hentai >= options.threshold)
  );
}
export function strongestStyle(configs) {
  const rank = { soft: 0, strong: 1, pixelate: 2, cover: 3 };
  return (
    [...configs].sort(
      (a, b) =>
        (rank[b.style] ?? 1) - (rank[a.style] ?? 1) || b.strength - a.strength,
    )[0] || { style: 'strong', strength: 24 }
  );
}
export function pluginApplies(pkg, hostname) {
  return (
    !pkg?.hosts?.length ||
    pkg.hosts.some((h) => hostname === h || hostname.endsWith('.' + h))
  );
}
