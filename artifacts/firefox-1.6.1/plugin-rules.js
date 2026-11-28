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
        .filter((b) => b.enabled)
        .map((binding) => {
          const pkg =
            (state.pluginPackages || []).find(
              (p) => p.id === binding.pluginId,
            ) || null;
          return {
            ...binding,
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
    predictions.some((p) => !Number.isFinite(p.probability))
  )
    throw Error('The model returned an invalid image classification.');
  // Never combine ambiguous scores or classify "Sexy" alone as pornography.
  // The floor also upgrades existing, more aggressive category settings.
  const threshold = Math.max(
    0.99,
    Math.min(0.999, Number(binding.threshold) || 0.99),
  );
  return predictions.some(
    (p) =>
      ['Porn', 'Hentai'].includes(p.className) && p.probability >= threshold,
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
