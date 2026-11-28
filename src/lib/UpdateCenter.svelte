<script lang="ts">
  import { onMount } from 'svelte';
  import type { AppState } from './model';
  import { appVersion, dialogFocus } from './features';
  import * as storage from './storage';
  import Icon from './Icon.svelte';
  export let state: AppState;
  export let now = Date.now();
  let update: storage.ComponentUpdate | null = null,
    release: storage.DesktopRelease | null = null,
    download: storage.DownloadedUpdate | null = null,
    busy = false,
    error = '',
    releaseError = '',
    stage = '',
    confirmInstall = false;
  $: checking = update?.status === 'checking';
  $: regular = state.sessions.some((s) => !s.testMode && s.endsAt > now);
  async function refresh() {
    try {
      update = await storage.componentUpdateStatus();
    } catch (e) {
      error = String(e);
    }
  }
  onMount(() => {
    refresh();
    const interval = setInterval(refresh, 1500);
    return () => clearInterval(interval);
  });
  async function run() {
    busy = true;
    error = '';
    releaseError = '';
    stage = 'Checking GitHub Releases…';
    try {
      release = await storage.checkDesktopUpdate();
    } catch (e) {
      releaseError = String(e);
    }
    stage = 'Backing up and updating components…';
    try {
      update = await storage.startComponentUpdate();
    } catch (e) {
      error = String(e);
    } finally {
      busy = false;
      stage = '';
    }
  }
  async function install() {
    busy = true;
    error = '';
    try {
      stage = 'Downloading the update and checking SHA-256…';
      download = await storage.downloadDesktopUpdate();
      stage = 'Saving a backup and preparing the restart…';
      await storage.installDesktopUpdate();
    } catch (e) {
      error = String(e);
      busy = false;
      stage = '';
    }
    confirmInstall = false;
  }
  async function rollback() {
    busy = true;
    error = '';
    try {
      update = await storage.rollbackComponentUpdate();
    } catch (e) {
      error = String(e);
    } finally {
      busy = false;
    }
  }
</script>

<section class="settings-card update-center">
  <div class="feature-heading">
    <div>
      <span class="eyebrow">KEEP EVERY PIECE IN STEP</span>
      <h3>One update flow.</h3>
      <p>
        Check the desktop release, back up your setup, refresh the companion,
        reconnect, and test real blocking.
      </p>
    </div>
    <span class="subtle-badge">LockIN {appVersion}</span>
  </div>
  <div class="update-flow">
    {#each [['shield', 'Back up', 'Configuration + companion files'], ['download', 'Prepare', 'Latest bundled companion'], ['link', 'Reconnect', 'Current native bridge'], ['check', 'Verify', 'Real local blocked request']] as [icon, title, note]}<div
        class:complete={update?.status === 'verified'}
      >
        <span class="setting-icon"><Icon name={icon} size={19} /></span><strong
          >{title}</strong
        ><small>{note}</small>
      </div>{/each}
  </div>
  <div class="feature-actions">
    <button
      class="primary-button"
      disabled={!storage.desktop || busy || checking}
      on:click={run}
      ><Icon name="download" size={16} />{busy
        ? stage
        : checking
          ? 'Verifying components…'
          : 'Update & verify'}</button
    >{#if update?.previousVersion}<button
        class="secondary-button"
        disabled={busy || checking}
        on:click={rollback}
        ><Icon name="undo" size={15} />Restore previous companion</button
      >{/if}
  </div>
  {#if update}<div
      class="test-result"
      class:passed={update.status === 'verified'}
    >
      <Icon name={update.status === 'verified' ? 'check' : 'link'} size={20} />
      <div>
        <strong
          >{update.status === 'verified'
            ? 'Components verified'
            : update.status === 'checking'
              ? 'Update in progress'
              : update.status === 'prepared'
                ? 'Companion updated'
                : update.status === 'rolled-back'
                  ? 'Previous companion restored'
                  : 'Update needs attention'}</strong
        >
        <p>{update.message}</p>
        <small
          >{new Date(update.startedAt).toLocaleString('en')} · Target {update.targetVersion}</small
        >
      </div>
    </div>{/if}
  {#if error}<p class="form-error" role="alert">{error}</p>{/if}
  <p class="field-hint">
    Strict locks must finish before component updates. Your timers and settings
    remain intact. First-time Chrome setup still requires loading and pairing
    the managed extension once.
  </p>
</section>
<section class="settings-card">
  <div class="feature-heading">
    <div>
      <h3>Desktop releases</h3>
      <p>Source: <strong>github.com/Arsitur/LockIN</strong></p>
    </div>
    <Icon name="monitor" size={23} />
  </div>
  <div class="health-checks">
    <div><span>Current version</span><strong>{appVersion}</strong></div>
    <div>
      <span>Latest published release</span><strong
        >{release?.latestVersion || 'Not checked yet'}</strong
      >
    </div>
  </div>
  {#if release}<p class="field-hint">{release.message}</p>
    {#if release.available}<div class="feature-review">
        <h4>LockIN {release.latestVersion}</h4>
        <p>
          {release.assetName} · {Math.ceil(release.bytes / 1024 / 1024)} MB · SHA-256
          verification required
        </p>
        <pre class="release-notes">{release.notes ||
            'A newer desktop version is available.'}</pre>
        <button
          class="primary-button"
          disabled={busy || checking || regular}
          on:click={() => (confirmInstall = true)}
          ><Icon name="download" size={16} />Download, update & restart</button
        >{#if regular}<p class="field-hint">
            Finish regular active timers and schedules before installing.
          </p>{/if}
      </div>{/if}{:else}<p class="field-hint">
      Update & verify checks GitHub for a release matching your edition of
      LockIN.
    </p>{/if}
  {#if releaseError}<p class="form-error">{releaseError}</p>{/if}{#if stage}<p
      class="field-hint"
      role="status"
    >
      {stage}
    </p>{/if}
</section>
{#if confirmInstall && release}<div class="feature-dialog-backdrop">
    <div
      class="settings-card feature-dialog"
      role="dialog"
      tabindex="-1"
      aria-modal="true"
      aria-label="Review desktop update"
      use:dialogFocus={() => {
        if (!busy) confirmInstall = false;
      }}
    >
      <h3>Update to LockIN {release.latestVersion}?</h3>
      <p>
        {#if release.portable}
          LockIN verifies the portable download, saves a backup, replaces its
          executable, and restarts.
        {:else}
          LockIN verifies the installer download, saves a backup, and restarts
          after installation.
        {/if}
      </p>
      <div class="feature-actions">
        <button
          class="secondary-button"
          disabled={busy}
          on:click={() => (confirmInstall = false)}>Cancel</button
        ><button class="primary-button" disabled={busy} on:click={install}
          >Update & restart</button
        >
      </div>
      {#if stage}<p class="field-hint" role="status">{stage}</p>{/if}
    </div>
  </div>{/if}
