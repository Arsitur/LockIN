<script lang="ts">
  import { onMount } from 'svelte';
  import { normalizeDomain, uid, scheduleActive, type AppState } from './model';
  import { importedState } from './features';
  import * as storage from './storage';
  import Icon from './Icon.svelte';
  import BarChart from './BarChart.svelte';
  export let state: AppState;
  export let now = Date.now();
  export let change: (
    fn: (s: AppState) => void,
    message?: string,
    record?: boolean,
  ) => Promise<boolean>;
  export let onState: (s: AppState) => void;
  let entries: storage.BackupInfo[] = [],
    error = '',
    notice = '',
    busy = false,
    review: storage.BackupInfo | null = null,
    reviewState: AppState | null = null,
    skipCurrent = true,
    importText = '',
    importPreview: AppState | null = null,
    bulk = '',
    categoryId = '',
    input: HTMLInputElement;
  $: if (!categoryId || !state.categories.some((c) => c.id === categoryId))
    categoryId = state.categories[0]?.id || '';
  $: chart = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now);
    d.setDate(d.getDate() - 6 + i);
    d.setHours(0, 0, 0, 0);
    const next = new Date(d);
    next.setDate(next.getDate() + 1);
    return {
      label: d.toLocaleDateString('en', { weekday: 'short' }),
      value: entries.filter(
        (e) => e.createdAt >= d.getTime() && e.createdAt < next.getTime(),
      ).length,
    };
  });
  async function refresh() {
    entries = await storage.listBackups();
  }
  onMount(() => {
    refresh().catch((e) => (error = String(e)));
  });
  async function task(fn: () => Promise<void>) {
    busy = true;
    error = '';
    notice = '';
    try {
      await fn();
      await refresh();
    } catch (e) {
      error = String(e);
    } finally {
      busy = false;
    }
  }
  function preview(text: string) {
    try {
      importPreview = importedState(text, state);
      importText = text;
      skipCurrent = true;
      error = '';
    } catch (e) {
      error = String(e);
    }
  }
  function activeImports(candidate: AppState) {
    return candidate.schedules.filter(
      (s) =>
        scheduleActive(s, new Date(now)) &&
        !state.schedules.some(
          (old) =>
            scheduleActive(old, new Date(now)) &&
            JSON.stringify(old) === JSON.stringify(s),
        ),
    );
  }
  async function reviewBackup(backup: storage.BackupInfo) {
    await task(async () => {
      reviewState = await storage.previewBackup(backup.id);
      review = backup;
      skipCurrent = true;
    });
  }
  async function chooseImport() {
    if (storage.desktop) {
      try {
        const text = await storage.pickImport();
        if (text) preview(text);
      } catch (e) {
        error = String(e);
      }
    } else input.click();
  }
  async function bulkAdd() {
    try {
      const domains = [
        ...new Set(
          bulk
            .split(/[\n,]/)
            .map((v) => v.trim())
            .filter(Boolean)
            .map(normalizeDomain),
        ),
      ];
      if (!domains.length) return;
      let count = 0;
      const ok = await change((s) => {
        for (const domain of domains)
          if (
            !s.sites.some(
              (x) => x.categoryId === categoryId && x.domain === domain,
            )
          ) {
            s.sites.push({
              id: uid(),
              createdAt: Date.now(),
              name: domain,
              domain,
              categoryId,
              enabled: true,
              paths: [],
              exceptions: [],
            });
            count++;
          }
      }, 'Website list added');
      if (ok) {
        bulk = '';
        notice = `Added ${count} websites; existing duplicates were skipped.`;
      }
    } catch (e) {
      error = String(e);
    }
  }
</script>

<section class="settings-card backups-panel">
  <div class="feature-heading">
    <div>
      <span class="eyebrow">A LITTLE PEACE OF MIND</span>
      <h3>Your configuration, recoverable.</h3>
      <p>
        Automatic snapshots every 15 minutes when data changes, plus snapshots
        before imports and updates. Up to 30 are kept.
      </p>
    </div>
    <Icon name="shield" size={23} />
  </div>
  <div class="feature-metrics">
    <div>
      <strong>{entries.length}<small> / 30</small></strong><span
        >Saved snapshots</span
      >
    </div>
    <div>
      <strong
        >{entries[0]
          ? new Date(entries[0].createdAt).toLocaleTimeString('en', {
              hour: '2-digit',
              minute: '2-digit',
            })
          : '—'}</strong
      ><span>Latest snapshot</span>
    </div>
    <div>
      <strong>{state.sites.length}</strong><span>Websites in your setup</span>
    </div>
  </div>
  <BarChart
    values={chart}
    label="Configuration snapshots over the last seven days"
  />
  <div class="feature-actions">
    <button
      class="primary-button"
      disabled={busy}
      on:click={() =>
        task(async () => {
          await storage.createBackup();
          notice = 'Snapshot saved.';
        })}><Icon name="plus" size={15} />Create snapshot</button
    ><button
      class="secondary-button"
      disabled={busy}
      on:click={() =>
        task(async () => {
          const path = await storage.exportConfiguration(state);
          if (path) notice = 'Configuration exported.';
        })}><Icon name="download" size={15} />Export configuration</button
    ><button class="secondary-button" disabled={busy} on:click={chooseImport}
      ><Icon name="up" size={15} />Import configuration</button
    >
  </div>
  <input
    class="feature-hidden-input"
    type="file"
    accept=".json,application/json"
    aria-label="Import LockIN configuration"
    bind:this={input}
    on:change={async (e) => {
      const field = e.currentTarget;
      const file = field.files?.[0];
      if (file) preview(await file.text());
      field.value = '';
    }}
  />
  {#if error}<p class="form-error" role="alert">{error}</p>{/if}{#if notice}<p
      class="feature-success"
      role="status"
    >
      {notice}
    </p>{/if}
  {#if importPreview}<div class="feature-review">
      <h4>Review configuration import</h4>
      <p>
        {importPreview.categories.length} categories · {importPreview.sites
          .length} websites · {importPreview.apps.length} applications · {importPreview
          .schedules.length} schedules · {importPreview.profiles.length} profiles
      </p>
      <p class="field-hint">
        Active timers, unlock progress, and history stay intact. An import that
        changes protected coverage will be refused.
      </p>
      {#if activeImports(importPreview).length}<label class="feature-checkbox"
          ><input type="checkbox" bind:checked={skipCurrent} />Skip current
          occurrences of {activeImports(importPreview).length} newly active schedules</label
        >
        <p class="field-hint">
          Unchecked: these schedules start immediately and can close their
          applications. Existing active schedules remain protected.
        </p>{/if}
      <div class="feature-actions">
        <button class="secondary-button" on:click={() => (importPreview = null)}
          >Cancel import</button
        ><button
          class="primary-button"
          disabled={busy}
          on:click={() =>
            task(async () => {
              onState(await storage.applyImport(importText, skipCurrent));
              importPreview = null;
              notice = 'Configuration imported. Current locks were preserved.';
            })}>Apply import</button
        >
      </div>
    </div>{/if}
  <div class="backup-list">
    {#each entries.slice(0, 8) as backup}<div>
        <span class="setting-icon"><Icon name="clock" size={16} /></span>
        <div>
          <strong>{backup.reason}</strong><small
            >{new Date(backup.createdAt).toLocaleString('en')} · {backup.sites} websites
            · {Math.ceil(backup.bytes / 1024)} KB</small
          >
        </div>
        <button
          class="text-button"
          disabled={busy}
          aria-label={`Review backup ${backup.id}`}
          on:click={() => reviewBackup(backup)}>Review & restore</button
        >
      </div>{:else}<p class="field-hint">
        Your first snapshot will appear here when data is saved. You can create
        one now.
      </p>{/each}
  </div>
  {#if review}<div class="feature-review">
      <h4>Restore this snapshot?</h4>
      <p>
        {new Date(review.createdAt).toLocaleString('en')} · {review.categories} categories
        · {review.sites} websites · {review.schedules} schedules
      </p>
      <p class="field-hint">
        A snapshot of your current setup is saved first. Active locks and
        history are preserved.
      </p>
      {#if reviewState && activeImports(reviewState).length}<label
          class="feature-checkbox"
          ><input type="checkbox" bind:checked={skipCurrent} />Skip current
          occurrences of {activeImports(reviewState).length} newly active schedules</label
        >
        <p class="field-hint">
          Unchecked: these schedules start immediately and can close their
          applications. Existing active schedules remain protected.
        </p>{/if}
      <div class="feature-actions">
        <button class="secondary-button" on:click={() => (review = null)}
          >Cancel restore</button
        ><button
          class="primary-button"
          disabled={busy}
          on:click={() =>
            task(async () => {
              onState(await storage.restoreBackup(review!.id, skipCurrent));
              review = null;
              notice = 'Snapshot restored. Current locks were preserved.';
            })}>Restore snapshot</button
        >
      </div>
    </div>{/if}
</section>
<section class="settings-card">
  <div class="feature-heading">
    <div>
      <h3>Bring your website list</h3>
      <p>Paste one address per line, or separate addresses with commas.</p>
    </div>
    <Icon name="globe" size={22} />
  </div>
  <label class="field-label" for="bulk-category">Add to category</label><select
    id="bulk-category"
    class="select-input"
    bind:value={categoryId}
    >{#each state.categories as c}<option value={c.id}>{c.name}</option
      >{/each}</select
  ><textarea
    class="text-input feature-textarea"
    aria-label="Website list"
    placeholder="example.com&#10;another-website.com"
    bind:value={bulk}></textarea>
  <p class="field-hint">
    Duplicates within the category are skipped. New websites inherit an active
    category lock.
  </p>
  <button
    class="secondary-button"
    disabled={busy || !categoryId || !bulk.trim()}
    on:click={bulkAdd}><Icon name="plus" size={15} />Add website list</button
  >
</section>
