import { categoryPolicyLocked, type AppState } from './model';
import imageDefaults from '../../extension/image-settings.json' with { type: 'json' };
import nsfw from '../../plugins/nsfw-guard.lockin-plugin.json' with { type: 'json' };
import shorts from '../../plugins/hide-shorts.lockin-plugin.json' with { type: 'json' };
import infinite_scroll_killer from '../../plugins/infinite-scroll-killer.lockin-plugin.json' with { type: 'json' };
import distraction_delay from '../../plugins/distraction-delay.lockin-plugin.json' with { type: 'json' };
import session_expiry from '../../plugins/session-expiry.lockin-plugin.json' with { type: 'json' };
import search_only from '../../plugins/search-only.lockin-plugin.json' with { type: 'json' };
import attention_fade from '../../plugins/attention-fade.lockin-plugin.json' with { type: 'json' };
import time_reality_check from '../../plugins/time-reality-check.lockin-plugin.json' with { type: 'json' };
import rabbit_hole_breaker from '../../plugins/rabbit-hole-breaker.lockin-plugin.json' with { type: 'json' };
import progressive_friction from '../../plugins/progressive-friction.lockin-plugin.json' with { type: 'json' };
export type PluginBinding = {
  pluginId: string;
  runtime?: string;
  enabled: boolean;
  style: 'soft' | 'strong' | 'pixelate' | 'cover';
  strength: number;
  threshold: number;
  includeSuggestive: boolean;
};
export type PluginPackage = {
  apiVersion: number;
  id: string;
  version: string;
  name: string;
  description: string;
  runtime: string;
  author: string;
  license: string;
  homepage?: string;
  hosts?: string[];
  selectors: string[];
  assets: { name: string; url?: string; sha256: string; bytes: number }[];
};
export const pluginCatalog = [
  nsfw,
  shorts,
  infinite_scroll_killer,
  distraction_delay,
  session_expiry,
  search_only,
  attention_fade,
  time_reality_check,
  rabbit_hole_breaker,
  progressive_friction,
] as PluginPackage[];
export const defaultBinding = (id: string): PluginBinding => ({
  pluginId: id,
  runtime: pluginCatalog.find((p) => p.id === id)?.runtime || 'nsfw-image-v1',
  enabled: true,
  style: 'strong',
  strength: 24,
  threshold: 0.65,
  includeSuggestive: false,
});
export const pluginLocked = (state: AppState, id: string, now = Date.now()) =>
  state.categories.some(
    (c) =>
      (c.plugins || []).some((p) => p.pluginId === id && p.enabled) &&
      categoryPolicyLocked(state, c.id, now),
  );

export type PluginOptions = Omit<typeof imageDefaults, 'excludedHosts'> & {
  focus?: { hosts: string[]; [key: string]: number | string[] };
  excludedHosts: string[];
  style: 'soft' | 'strong' | 'pixelate' | 'cover';
  scoreMode: 'individual' | 'combined';
  scanScope: 'viewport' | 'page';
  backend: 'auto' | 'webgl' | 'cpu';
  pendingBehavior: 'show' | 'blur';
  failureBehavior: 'show' | 'blur';
};
export const defaultPluginOptions = (): PluginOptions =>
  structuredClone(imageDefaults) as PluginOptions;
export const pluginOptions = (state: AppState, id: string): PluginOptions => ({
  ...defaultPluginOptions(),
  ...state.settings.pluginSettings?.[id],
});
