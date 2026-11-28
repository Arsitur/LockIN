import { uid, type AppState, type Site, type Application } from './model';

export type ElementData =
  { kind: 'site'; item: Site } | { kind: 'app'; item: Application };
export type ElementEntry = {
  key: string;
  kind: 'site' | 'app';
  id: string;
  name: string;
  address: string;
  categoryId: string;
  enabled: boolean;
  categoryDisabled?: boolean;
  durationMinutes?: number;
  site?: Site;
};
export const elementKey = (data: ElementData) => `${data.kind}:${data.item.id}`;
export function elementData(
  state: AppState,
  key: string,
): ElementData | undefined {
  if (key.startsWith('site:')) {
    const item = state.sites.find((s) => s.id === key.slice(5));
    return item && { kind: 'site', item };
  }
  if (key.startsWith('app:')) {
    const item = state.apps.find((a) => a.id === key.slice(4));
    return item && { kind: 'app', item };
  }
}
export function elements(state: AppState): ElementEntry[] {
  const entries: ElementEntry[] = [
    ...state.sites.map((site) => ({
      ...site,
      key: `site:${site.id}`,
      kind: 'site' as const,
      address: site.domain,
      site,
    })),
    ...state.apps.map((app) => ({
      ...app,
      key: `app:${app.id}`,
      kind: 'app' as const,
      address: app.path,
    })),
  ];
  const order = new Map((state.elementOrder || []).map((key, i) => [key, i]));
  return entries.sort(
    (a, b) => (order.get(a.key) ?? Infinity) - (order.get(b.key) ?? Infinity),
  );
}
export function reconcileElementOrder(state: AppState) {
  state.elementOrder = elements(state).map((e) => e.key);
  const order = new Map(state.elementOrder.map((key, i) => [key, i]));
  state.sites.sort(
    (a, b) => order.get(`site:${a.id}`)! - order.get(`site:${b.id}`)!,
  );
  state.apps.sort(
    (a, b) => order.get(`app:${a.id}`)! - order.get(`app:${b.id}`)!,
  );
}
export function selectRange(
  visible: string[],
  anchor: string | null,
  key: string,
) {
  const start = anchor ? visible.indexOf(anchor) : -1,
    end = visible.indexOf(key);
  return start < 0 || end < 0
    ? [key]
    : visible.slice(Math.min(start, end), Math.max(start, end) + 1);
}
function identity(data: ElementData) {
  return data.kind === 'site'
    ? `site:${data.item.domain}`
    : `app:${data.item.path.replaceAll('/', '\\').toLowerCase()}`;
}
export function transferElements(
  state: AppState,
  source: ElementData[],
  category: string,
  copy: boolean,
  beforeKey?: string,
  after = false,
): string[] {
  if (!source.length) return [];
  if (category !== 'all' && !state.categories.some((c) => c.id === category))
    throw new Error('Choose a category first.');
  const sourceKeys = new Set(source.map(elementKey));
  if (beforeKey && sourceKeys.has(beforeKey)) return [];
  const moving = source.map((data) => {
    const current = elementData(state, elementKey(data));
    if (!copy && !current)
      throw new Error('A selected element no longer exists.');
    const next = structuredClone(copy ? data : current!);
    if (copy) {next.item.id = uid();next.item.createdAt=Date.now();}
    if (category !== 'all') next.item.categoryId = category;
    return next;
  });
  const used = new Set(
    elements(state)
      .filter((e) => copy || !sourceKeys.has(e.key))
      .map((e) => elementData(state, e.key)!)
      .map((data) => `${data.item.categoryId}:${identity(data)}`),
  );
  for (const data of moving) {
    const key = `${data.item.categoryId}:${identity(data)}`;
    if (used.has(key))
      throw new Error(
        'An element with this address is already in that category.',
      );
    used.add(key);
  }
  const order = elements(state)
    .map((e) => e.key)
    .filter((key) => copy || !sourceKeys.has(key));
  const position = beforeKey ? order.indexOf(beforeKey) : -1;
  const keys = moving.map(elementKey);
  order.splice(
    position < 0 ? order.length : position + (after ? 1 : 0),
    0,
    ...keys,
  );
  if (!copy) {
    state.sites = state.sites.filter((s) => !sourceKeys.has(`site:${s.id}`));
    state.apps = state.apps.filter((a) => !sourceKeys.has(`app:${a.id}`));
  }
  for (const data of moving) {
    if (data.kind === 'site') state.sites.push(data.item);
    else state.apps.push(data.item);
  }
  state.elementOrder = order;
  reconcileElementOrder(state);
  return keys;
}
