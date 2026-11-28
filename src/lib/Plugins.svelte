<script lang="ts">
  import { onMount, tick } from 'svelte';
  import {
    categoryPolicyLocked,
    categoryLockedUntil,
    type AppState,
  } from './model';
  import {
    pluginCatalog,
    defaultBinding,
    pluginLocked,
    type PluginPackage,
    type PluginBinding,
  } from './plugins';
  import * as storage from './storage';
  import Icon from './Icon.svelte';
  import PluginSettings from './PluginSettings.svelte';
  import FocusPluginSettings from './FocusPluginSettings.svelte';
  import { pluginOptions, defaultPluginOptions } from './plugins';
  export let configurePlugin: (id: string) => void = () => {};
  export let initialPlugin = '';
  let selectedPlugin = '';
  async function showOptions(id: string) {
    selectedPlugin = selectedPlugin === id ? '' : id;
    await tick();
    document
      .querySelector('.plugin-options')
      ?.scrollIntoView({ block: 'start' });
  }
  $: if (initialPlugin) selectedPlugin = initialPlugin;
  export let state: AppState;
  export let now = Date.now();
  export let categoryId = '';
  export let change: (
    fn: (s: AppState) => void,
    message?: string,
    record?: boolean,
  ) => Promise<boolean>;
  export let notify: (message: string) => void = () => {};
  export let openCategory: (id: string) => void = () => {};
  let installed: PluginPackage[] = [],
    busy = '',
    error = '',
    ready = false;
  $: category = state.categories.find((c) => c.id === categoryId);
  $: locked = !!categoryId && categoryPolicyLocked(state, categoryId, now);
  $: available = [
    ...installed,
    ...pluginCatalog.filter((p) => !installed.some((i) => i.id === p.id)),
  ];
  onMount(async () => {
    try {
      installed = await storage.listPlugins();
    } catch (e) {
      error = String(e);
    } finally {
      ready = true;
      if (initialPlugin) {
        await tick();
        document
          .querySelector('.plugin-options')
          ?.scrollIntoView({ block: 'start' });
      }
    }
  });
  async function install(id?: string) {
    busy = id || 'import';
    error = '';
    try {
      let path: string | null = null;
      if (!id) {
        path = await storage.pickPlugin();
        if (!path) return;
      }
      installed = await storage.installPlugin(id, path || undefined);
      notify('Plugin installed. Add it to a category to use it.');
    } catch (e) {
      error = String(e);
    } finally {
      busy = '';
    }
  }
  async function remove(id: string) {
    busy = id;
    error = '';
    try {
      installed = await storage.removePlugin(id);
      notify('Plugin removed. Its model cache is kept for reinstalling.');
    } catch (e) {
      error = String(e);
    } finally {
      busy = '';
    }
  }
  async function add(pluginId: string, id = categoryId) {
    if (!id) return;
    await change((s) => {
      s.settings.pluginSettings[pluginId] ||= defaultPluginOptions();
      const c = s.categories.find((c) => c.id === id)!;
      if (!(c.plugins || []).some((p) => p.pluginId === pluginId))
        c.plugins = [
          ...(c.plugins || []),
          {
            ...defaultBinding(pluginId),
            runtime:
              installed.find((p) => p.id === pluginId)?.runtime ||
              'nsfw-image-v1',
          },
        ];
    }, 'Plugin added to category');
  }
  async function edit(pluginId: string, patch: Partial<PluginBinding>) {
    await change((s) => {
      const p = s.categories
        .find((c) => c.id === categoryId)!
        .plugins!.find((p) => p.pluginId === pluginId)!;
      Object.assign(p, patch);
    }, 'Plugin settings saved');
  }
</script>

{#if !category}<div class="page-heading">
    <div>
      <span class="eyebrow">A LITTLE EXTRA, ON YOUR TERMS</span>
      <h1>Your focus, extended<span class="accent-text">.</span></h1>
      <p>Install a plugin once. Choose where it belongs.</p>
    </div>
    <button
      class="secondary-button"
      disabled={!!busy || !storage.desktop}
      on:click={() => install()}
      ><Icon name="download" size={16} />Import plugin</button
    >
  </div>{/if}
{#if error}<div class="info-banner" role="alert">
    <Icon name="shield" size={18} /><span>{error}</span>
  </div>{/if}
{#if !storage.desktop}<div class="info-banner">
    <Icon name="monitor" size={18} /><span
      >Plugin installation and real image filtering require the desktop app and
      its browser companion. This view is a preview.</span
    >
  </div>{/if}
{#if category}
  <section class="settings-card">
    <div class="feature-heading">
      <div>
        <h3>Plugins for {category.name}</h3>
        <p>
          These run on web pages only while this category has active Lights Out.
        </p>
      </div>
      <Icon name="plugins" size={22} />
    </div>
    {#if locked}<p class="field-hint">
        <Icon name="lock" size={13} />Plugin settings stay protected until this
        category's locks end.
      </p>{/if}
    {#each category.plugins || [] as binding (binding.pluginId)}{@const pkg =
        available.find((p) => p.id === binding.pluginId)}{@const present =
        installed.some((p) => p.id === binding.pluginId)}
      <article class="category-plugin-card">
        <div class="feature-heading">
          <div>
            <h3>{pkg?.name || binding.pluginId}</h3>
            <p>
              {!present
                ? 'Not installed — install this plugin below.'
                : !pluginOptions(state, binding.pluginId).enabled
                  ? 'Disabled globally — enable it in Plugins.'
                  : categoryLockedUntil(state, category.id, now) &&
                      binding.enabled
                    ? 'Enabled during this category lock'
                    : 'Ready for the next category timer or schedule'}
            </p>
          </div>
          <div class="feature-actions">
            <button
              class="toggle"
              class:on={binding.enabled}
              disabled={locked}
              role="switch"
              aria-checked={binding.enabled}
              aria-label={`Enable ${pkg?.name || binding.pluginId}`}
              on:click={() =>
                edit(binding.pluginId, { enabled: !binding.enabled })}
              ><span></span></button
            ><button
              class="icon-button"
              disabled={locked}
              aria-label={`Remove ${pkg?.name || binding.pluginId} from category`}
              on:click={() =>
                change((s) => {
                  const c = s.categories.find((c) => c.id === categoryId)!;
                  c.plugins = (c.plugins || []).filter(
                    (p) => p.pluginId !== binding.pluginId,
                  );
                }, 'Plugin removed from category')}
              ><Icon name="x" size={16} /></button
            >
          </div>
        </div>
        <button
          class="text-button"
          on:click={() => configurePlugin(binding.pluginId)}
          >Manage settings in Plugins<Icon name="right" size={14} /></button
        >
      </article>
    {:else}<p class="field-hint">
        Choose an installed plugin below to add it to this category.
      </p>{/each}
  </section>
{/if}
<div class="plugin-grid">
  {#each available as plugin (plugin.id)}{@const present = installed.some(
      (p) => p.id === plugin.id,
    )}{@const protectedPlugin = pluginLocked(state, plugin.id, now)}
    <article class="settings-card plugin-card">
      <div class="feature-heading">
        <span class="setting-icon"
          ><Icon
            name={plugin.runtime === 'nsfw-image-v1' ? 'shield' : 'plugins'}
            size={24}
          /></span
        ><span class="subtle-badge"
          >{present ? `Installed · ${plugin.version}` : 'Available'}</span
        >
      </div>
      <h3>{plugin.name}</h3>
      {#if !category && ['nsfw-image-v1', 'focus-tools-v1'].includes(plugin.runtime)}<button
          class="secondary-button"
          aria-label={`Configure ${plugin.name}`}
          on:click={() => showOptions(plugin.id)}
          >{plugin.runtime === 'nsfw-image-v1' ? 'Settings & preview' : 'Settings'}<Icon name="settings" size={15} /></button
        >{/if}
      <p>{plugin.description}</p>
      <div class="plugin-facts">
        <span><Icon name="shield" size={13} />Local processing</span><span
          >{plugin.runtime === 'nsfw-image-v1'
            ? 'Model download · ' +
              (
                plugin.assets.reduce((a, f) => a + f.bytes, 0) / 1048576
              ).toFixed(1) +
              ' MB'
            : plugin.runtime === 'focus-tools-v1' ? 'Browser focus tool' : 'Page rules · no model download'}</span
        >
      </div>
      {#if plugin.runtime === 'nsfw-image-v1'}<p class="field-hint">
          Scans visible images and CSS backgrounds on supported web pages.
          Images are never uploaded. Video streams are not scanned; poster
          scanning is optional. Detection can make mistakes.
        </p>{/if}
      {#if present}<div class="plugin-category-tags">
          {#each state.categories.filter( (c) => (c.plugins || []).some((b) => b.pluginId === plugin.id) ) as c}<button
              class="category-tag"
              on:click={() => openCategory(c.id)}>{c.name}</button
            >{/each}
        </div>{/if}
      <div class="feature-actions">
        {#if !present}<button
            class="primary-button"
            disabled={!!busy || !ready || !storage.desktop || protectedPlugin}
            on:click={() => install(plugin.id)}
            ><Icon
              name={busy === plugin.id ? 'loader' : 'download'}
              size={15}
            />{busy === plugin.id ? 'Installing…' : 'Install plugin'}</button
          >{:else if category}<button
            class="secondary-button"
            disabled={locked ||
              (category.plugins || []).some((p) => p.pluginId === plugin.id)}
            on:click={() => add(plugin.id)}
            ><Icon name="plus" size={15} />Add to category</button
          >{:else}<select
            class="select-input"
            aria-label={`Add ${plugin.name} to category`}
            value=""
            on:change={(e) => {
              add(plugin.id, e.currentTarget.value);
              e.currentTarget.value = '';
            }}
            ><option value="" disabled>Add to category…</option
            >{#each state.categories as c}<option
                value={c.id}
                disabled={categoryPolicyLocked(state, c.id, now) ||
                  (c.plugins || []).some((p) => p.pluginId === plugin.id)}
                >{c.name}</option
              >{/each}</select
          >{/if}
        {#if present}<button
            class="text-button"
            disabled={!!busy || protectedPlugin}
            on:click={() => remove(plugin.id)}>Uninstall</button
          >{/if}
      </div>
      {#if protectedPlugin}<p class="field-hint">
          Protected by an active category.
        </p>{/if}
    </article>
  {/each}
</div>
{#if !category}<section class="settings-card">
    <div class="feature-heading">
      <div>
        <h3>Small tools. Independent updates.</h3>
        <p>
          Import a plugin package to install or update it without reinstalling
          LockIN.
        </p>
      </div>
      <Icon name="plugins" size={24} />
    </div>
    <p class="field-hint">
      Category assignments are included in configuration backups. Installed
      model files stay local and can be reinstalled separately after moving to
      another computer.
    </p>
  </section>{/if}

{#if !category && selectedPlugin}{@const pkg = available.find(
    (p) => p.id === selectedPlugin,
  )}{#if pkg?.runtime === 'nsfw-image-v1'}<PluginSettings
      plugin={pkg}
      options={pluginOptions(state, pkg.id)}
      locked={pluginLocked(state, pkg.id, now)}
      onChange={(options) =>
        change((s) => {
          s.settings.pluginSettings[pkg.id] = options;
        }, 'Plugin settings saved')}
    />{:else if pkg?.runtime === 'focus-tools-v1'}{#key pkg.id}<FocusPluginSettings
      plugin={pkg}
      options={pluginOptions(state, pkg.id)}
      locked={pluginLocked(state, pkg.id, now)}
      onChange={(options) =>
        change((s) => {
          s.settings.pluginSettings[pkg.id] = options;
        }, 'Plugin settings saved')}
    />{/key}{/if}{/if}
