<script lang="ts">
  import { onMount } from 'svelte';
  import * as storage from './storage';

  let preferences: storage.StartupPreferences | undefined;
  let busy = false;
  let error = '';

  onMount(() => {
    async function refresh() {
      if (busy) return;
      try {
        const latest = await storage.startupPreferences();
        if (!busy) preferences = latest;
      } catch (e) {
        error = String(e);
      }
    }
    void refresh();
    const timer = setInterval(refresh, 2000);
    return () => clearInterval(timer);
  });

  async function save(startWithWindows: boolean, autoUpdate: boolean) {
    busy = true;
    error = '';
    try {
      preferences = await storage.saveStartupPreferences(
        startWithWindows,
        autoUpdate,
      );
    } catch (e) {
      error = String(e);
    } finally {
      busy = false;
    }
  }
</script>

<section class="settings-card" aria-label="Windows startup">
  <div class="setting-inline">
    <div>
      <h3>Start with Windows</h3>
      <p class="muted">Keep LockIN in the tray when you sign in.</p>
    </div>
    <button
      class="toggle"
      class:on={preferences?.startWithWindows}
      role="switch"
      aria-label="Start with Windows"
      aria-checked={preferences?.startWithWindows ?? true}
      disabled={busy || !preferences?.supported}
      on:click={() =>
        preferences &&
        save(!preferences.startWithWindows, preferences.autoUpdate)}
    ></button>
  </div>
  <div class="setting-inline startup-update-setting">
    <div>
      <h3>Update at startup</h3>
      <p class="muted">
        Apply verified GitHub releases after active Lights Out ends.
      </p>
    </div>
    <button
      class="toggle"
      class:on={preferences?.autoUpdate}
      role="switch"
      aria-label="Update at startup"
      aria-checked={preferences?.autoUpdate ?? true}
      disabled={busy || !preferences?.supported}
      on:click={() =>
        preferences &&
        save(preferences.startWithWindows, !preferences.autoUpdate)}
    ></button>
  </div>
  {#if preferences && !preferences.supported}
    <p class="field-hint">Available in the Windows desktop app.</p>
  {:else if preferences?.message}
    <p class="field-hint" role="status">{preferences.message}</p>
  {/if}
  {#if error}<p class="form-error" role="alert">{error}</p>{/if}
</section>

<style>
  .startup-update-setting {
    margin-top: 16px;
    padding-top: 16px;
    border-top: 1px solid var(--border);
  }
</style>
