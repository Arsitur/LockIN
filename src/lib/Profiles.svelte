<script lang="ts">
  import {
    uid,
    accents,
    categoryIcons,
    activeSessions,
    type AppState,
    type Application,
    type FocusProfile,
  } from './model';
  import * as storage from './storage';
  import { dialogFocus } from './features';
  import Icon from './Icon.svelte';
  import DurationInput from './DurationInput.svelte';
  export let state: AppState;
  export let now = Date.now();
  export let change: (
    fn: (s: AppState) => void,
    message?: string,
    record?: boolean,
  ) => Promise<boolean>;
  export let onState: (s: AppState) => void;
  export let onPlan: (id: string) => void = () => {};
  export let notify: (text: string) => void;
  export let onPin: (profile: FocusProfile) => void = () => {};
  export let onStarted: (
    profile: FocusProfile,
  ) => void | Promise<void> = () => {};
  export let startId = '';
  export let startRecipe: FocusProfile | undefined;
  let handledStart = '';
  $: if (startId && startId !== handledStart) {
    const profile = startRecipe || state.profiles.find((p) => p.id === startId);
    if (profile) {
      handledStart = startId;
      Promise.resolve().then(() => start(profile));
    }
  }
  let editing = false,
    draft: FocusProfile = {
      id: '',
      name: '',
      icon: 'book',
      color: accents[0],
      entries: [],
    },
    error = '',
    busy = false,
    confirm: FocusProfile | null = null;
  let pendingApps: Application[] = [];
  function edit(profile?: FocusProfile) {
    draft = profile
      ? structuredClone(profile)
      : { id: uid(), name: '', icon: 'book', color: accents[0], entries: [] };
    error = '';
    editing = true;
  }
  function preset(name: string) {
    edit();
    draft.name = name;
    draft.icon = name === 'Study' ? 'book' : name === 'Work' ? 'work' : 'moon';
    draft.entries = state.categories
      .filter(
        (c) =>
          state.sites.some((s) => !s.categoryDisabled && s.categoryId === c.id) ||
          state.apps.some((a) => !a.categoryDisabled && a.categoryId === c.id) ||
          c.policy?.keywordFilterEnabled ||
          c.plugins?.some((p) => p.enabled),
      )
      .slice(0, name === 'Sleep' ? state.categories.length : 2)
      .map((c, i) => ({
        categoryId: c.id,
        durationMinutes:
          name === 'Sleep' ? 480 : name === 'Work' ? 120 : i === 0 ? 90 : 60,
      }));
  }
  function toggle(id: string) {
    draft = {
      ...draft,
      entries: draft.entries.some((e) => e.categoryId === id)
        ? draft.entries.filter((e) => e.categoryId !== id)
        : [...draft.entries, { categoryId: id, durationMinutes: 25 }],
    };
  }
  async function save() {
    if (!draft.name.trim() || !draft.entries.length) {
      error = 'Give this profile a name and select at least one category.';
      return;
    }
    if (
      draft.entries.some(
        (e) =>
          !Number.isInteger(e.durationMinutes) ||
          e.durationMinutes < 1 ||
          e.durationMinutes > 1440,
      )
    ) {
      error = 'Use whole-minute durations from 1 to 1,440.';
      return;
    }
    if (
      await change((s) => {
        const i = s.profiles.findIndex((p) => p.id === draft.id);
        const value = { ...structuredClone(draft), name: draft.name.trim() };
        if (i < 0) s.profiles.push(value);
        else s.profiles[i] = value;
      }, 'Profile saved')
    )
      editing = false;
  }
  async function start(profile: FocusProfile, confirmed = false) {
    if (busy) return;
    const apps = state.apps.filter(
      (a) =>
        !a.categoryDisabled &&
        profile.entries.some((e) => e.categoryId === a.categoryId) &&
        !activeSessions(state, now).some((s) =>
          s.categoryIds?.includes(a.categoryId),
        ),
    );
    busy = true;
    error = '';
    try {
      if (!confirmed) {
        pendingApps = await storage.runningApplications(apps);
        if (pendingApps.length) {
          confirm = profile;
          return;
        }
      }
      onState(
        await storage.startProfile(
          profile.id,
          state.settings.testMode,
          profile.entries,
        ),
      );
      confirm = null;
      await onStarted(profile);
      notify('Your profile is running. Each category keeps its own deadline.');
    } catch (e) {
      error = String(e);
    } finally {
      busy = false;
    }
  }
</script>

<div class="page-heading">
  <div>
    <div class="eyebrow">ONE CLICK, YOUR KIND OF FOCUS</div>
    <h1>Find your rhythm<span class="accent-text">.</span></h1>
    <p>Give each category its own time, and start them together.</p>
  </div>
  <button class="primary-button" on:click={() => edit()}
    ><Icon name="plus" size={17} />New profile</button
  >
</div>
{#if error}<div class="info-banner" role="alert">
    <Icon name="shield" size={18} /><span>{error}</span>
  </div>{/if}
{#if editing}<section class="settings-card profile-editor">
    <div class="feature-heading">
      <h3>
        {state.profiles.some((p) => p.id === draft.id)
          ? 'Edit profile'
          : 'Create a profile'}
      </h3>
      <button
        class="icon-button"
        aria-label="Close profile editor"
        on:click={() => (editing = false)}><Icon name="x" size={18} /></button
      >
    </div>
    <label class="field-label" for="profile-name">Profile name</label><input
      id="profile-name"
      class="text-input"
      placeholder="Study, Work, Sleep..."
      maxlength="100"
      bind:value={draft.name}
    />
    <div class="feature-form-row">
      <label
        >Icon<select
          class="select-input"
          aria-label="Profile icon"
          bind:value={draft.icon}
          >{#each categoryIcons as icon}<option value={icon}>{icon}</option
            >{/each}</select
        ></label
      ><label
        >Color<input
          type="color"
          aria-label="Profile color"
          bind:value={draft.color}
        /></label
      >
    </div>
    <div class="profile-entry-list">
      {#each state.categories as category}{@const entry = draft.entries.find(
          (e) => e.categoryId === category.id,
        )}
        <div>
          <label
            ><input
              type="checkbox"
              checked={!!entry}
              on:change={() => toggle(category.id)}
            /><Icon name={category.icon} size={17} />{category.name}</label
          >{#if entry}<label
              ><DurationInput
                label={`Minutes for ${category.name}`}
                value={entry.durationMinutes}
                onChange={(value) => {
                  entry.durationMinutes = value;
                  draft = { ...draft };
                }}
              /></label
            >{:else}<span class="field-hint">Not included</span>{/if}
        </div>{/each}
    </div>
    <p class="field-hint">
      Already running category timers are kept. Editing a profile affects future
      starts; current locks retain their captured rules.
    </p>
    <div class="feature-actions">
      <button class="secondary-button" on:click={() => (editing = false)}
        >Cancel</button
      ><button class="primary-button" on:click={save}>Save profile</button>
    </div>
  </section>{/if}
<div class="profile-grid">
  {#each state.profiles as profile}<article class="settings-card profile-card">
      <div class="feature-heading">
        <span class="setting-icon"><Icon name={profile.icon} size={25} /></span>
        <div class="feature-actions">
          <button
            class="icon-button"
            aria-label={`Edit ${profile.name} profile`}
            on:click={() => edit(profile)}
            ><Icon name="edit" size={15} /></button
          ><button
            class="icon-button"
            aria-label={`Delete ${profile.name} profile`}
            on:click={() =>
              change(
                (s) =>
                  (s.profiles = s.profiles.filter((p) => p.id !== profile.id)),
                'Profile removed. Ctrl+Z to undo.',
              )}><Icon name="trash" size={15} /></button
          >
        </div>
      </div>
      <h3>{profile.name}</h3>
      <button
        class="text-button"
        aria-label={`Pin ${profile.name} profile`}
        on:click={() => onPin(profile)}>Pin to Overview</button
      >
      <p>{profile.entries.length} categories · independent timers</p>
      <div class="profile-summary">
        {#each profile.entries as entry}{@const category =
            state.categories.find((c) => c.id === entry.categoryId)}
          <div>
            <span
              ><Icon
                name={category?.icon || 'layers'}
                size={14}
              />{category?.name || 'Removed category'}</span
            ><strong>{entry.durationMinutes} min</strong>
          </div>{/each}
      </div>
      <button
        class="primary-button full-width"
        disabled={busy ||
          profile.entries.every((e) =>
            activeSessions(state, now).some((s) =>
              s.categoryIds?.includes(e.categoryId),
            ),
          )}
        on:click={() => start(profile)}
        ><Icon name="power" size={16} />Start {profile.name}</button
      ><button
        class="secondary-button full-width plan-later-button"
        on:click={() => onPlan(profile.id)}
        ><Icon name="clock" size={15} />Schedule {profile.name}</button
      >
    </article>{:else}<div class="feature-empty">
      <Icon name="layers" size={35} />
      <h3>A little structure. A lot more space.</h3>
      <p>Create a profile or start with one of these templates.</p>
    </div>{/each}
</div>
<section class="settings-card">
  <div class="feature-heading">
    <div>
      <h3>A starting point for your day</h3>
      <p>Review a template and choose its categories and times.</p>
    </div>
    <Icon name="sparkles" size={20} />
  </div>
  <div class="feature-actions">
    {#each ['Study', 'Work', 'Sleep'] as name}<button
        class="secondary-button"
        on:click={() => preset(name)}
        ><Icon
          name={name === 'Study' ? 'book' : name === 'Work' ? 'work' : 'moon'}
          size={16}
        />{name} template</button
      >{/each}
  </div>
</section>
{#if confirm}<div class="feature-dialog-backdrop">
    <div
      class="settings-card feature-dialog"
      role="dialog"
      tabindex="-1"
      aria-modal="true"
      aria-label="Confirm profile application blocking"
      use:dialogFocus={() => {
        if (!busy) confirm = null;
      }}
    >
      <h3>Save your work before starting.</h3>
      <p>
        These applications will be closed.
      </p>
      <div class="apps-confirm-list">
        {#each pendingApps as app}<span
            ><Icon name="monitor" size={15} />{app.name}</span
          >{/each}
      </div>
      <div class="feature-actions">
        <button class="secondary-button" on:click={() => (confirm = null)}
          >Cancel</button
        ><button
          class="primary-button"
          disabled={busy}
          on:click={() => start(confirm!, true)}>Start profile</button
        >
      </div>
    </div>
  </div>{/if}
