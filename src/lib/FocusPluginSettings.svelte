<script lang="ts">
  import { normalizeDomain } from './model';
  import type { PluginOptions, PluginPackage } from './plugins';
  import {
    focusDefinition,
    focusOptions,
  } from '../../extension/focus-options.js';
  export let plugin: PluginPackage;
  export let options: PluginOptions;
  export let locked: boolean;
  export let onChange: (options: PluginOptions) => Promise<boolean>;
  let hosts = '';
  let values: Record<string, number> = {};
  let enabled = true;
  let busy = false;
  let error = '';
  $: definition = focusDefinition(plugin.id);
  $: reset(plugin.id, options);

  function reset(id: string, current: PluginOptions) {
    const focus = focusOptions(id, current.focus);
    if (!focus) return;
    hosts = focus.hosts.join('\n');
    values = Object.fromEntries(
      focusDefinition(id).fields.map(({ key }: { key: string }) => [
        key,
        focus[key],
      ]),
    );
    enabled = current.enabled;
  }

  async function save(event: SubmitEvent) {
    event.preventDefault();
    if (locked || busy) return;
    error = '';
    busy = true;
    try {
      const list = [
        ...new Set(
          hosts
            .split(/[\n,]+/)
            .map((host) => host.trim())
            .filter(Boolean)
            .map(normalizeDomain),
        ),
      ];
      if (list.length < 1 || list.length > 50)
        throw Error('Choose 1 to 50 websites.');
      if (
        plugin.id === 'progressive-friction' &&
        (values.second > values.third || values.third > values.later)
      )
        throw Error(
          'Each repeat visit must wait at least as long as the previous one.',
        );
      await onChange({
        ...options,
        enabled,
        focus: { ...values, hosts: list },
      });
    } catch (e) {
      error = (e as Error).message;
    } finally {
      busy = false;
    }
  }
</script>

<section class="settings-card plugin-options">
  <h3>{plugin.name}</h3>
  <p class="field-hint">
    These settings apply wherever the plugin is assigned. Each tool runs during
    an active category lock on the sites listed here.
  </p>
  {#if plugin.id === 'infinite-scroll-killer' || plugin.id === 'search-only'}
    <p class="field-hint">
      {plugin.id === 'search-only'
        ? 'Supports YouTube and Reddit.'
        : 'Supports feeds on Reddit, X, Instagram and YouTube. Load more reveals another batch.'}
    </p>
  {/if}
  <form on:submit={save}>
    <fieldset disabled={locked || busy}>
      <label class="field-label"
        ><input type="checkbox" bind:checked={enabled} /> Enable plugin</label
      >
      <label class="field-label" for="focus-hosts"
        >Websites (one per line)</label
      >
      <textarea
        id="focus-hosts"
        class="text-input"
        rows="4"
        maxlength="13000"
        bind:value={hosts}></textarea>
      <div class="form-columns">
        {#each definition?.fields || [] as field}
          <label class="field-label">
            {field.label}
            <input
              class="text-input"
              type="number"
              required
              min={field.min}
              max={field.max}
              step="1"
              bind:value={values[field.key]}
            />
          </label>
        {/each}
      </div>
      <button type="submit" class="primary-button">Save plugin settings</button>
    </fieldset>
  </form>
  {#if locked}<p class="field-hint">
      Settings become editable when the assigned locks end.
    </p>{/if}
  {#if error}<p class="form-error" role="alert">{error}</p>{/if}
</section>

<style>
  fieldset {
    border: 0;
    padding: 0;
    min-width: 0;
  }
  .primary-button {
    margin-top: 16px;
  }
</style>
