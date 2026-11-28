import definitions from './focus-settings.json' with { type: 'json' };
import { siteAddressMatchesUrl } from './site-address.js';

export function focusDefinition(id) {
  return Object.hasOwn(definitions, id) ? definitions[id] : null;
}

export function focusOptions(id, saved) {
  const definition = focusDefinition(id);
  if (!definition) return null;
  return {
    hosts: definition.hosts,
    ...Object.fromEntries(
      definition.fields.map((field) => [field.key, field.default]),
    ),
    ...saved,
  };
}

export function focusConfigs(configs, href) {
  const url = new URL(href);
  const result = new Map();
  for (const config of configs) {
    if (config.package?.runtime !== 'focus-tools-v1') continue;
    const options = focusOptions(config.pluginId, config.focus);
    if (options?.hosts.some((host) => siteAddressMatchesUrl(url, host)))
      result.set(config.pluginId, {
        ...options,
        endsAt: Math.max(
          result.get(config.pluginId)?.endsAt || 0,
          config.endsAt || 0,
        ),
      });
  }
  return result;
}
