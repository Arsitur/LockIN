<script lang="ts">
  import { categoryPolicy, categoryPolicyLocked, type AppState } from './model';
  import Icon from './Icon.svelte';
  export let state: AppState;
  export let categoryId: string;
  export let now = Date.now();
  export let change: (
    fn: (s: AppState) => void,
    message?: string,
    record?: boolean,
  ) => Promise<boolean>;
  $: policy = categoryPolicy(state, categoryId);
  $: locked = categoryPolicyLocked(state, categoryId, now);
  function set(field: string, value: any) {
    return change(
      (s) =>
        Object.assign(
          s.categories.find((c) => c.id === categoryId)!.policy!.protection,
          { [field]: value },
        ),
      'Unlock protection saved',
    );
  }
</script>

<section class="settings-card">
  <div class="settings-card-heading">
    <span class="setting-icon"><Icon name="shield" size={21} /></span>
    <div>
      <h3>A pause before unlocking</h3>
      <p>Each timer captures this category’s unlock journey when it starts.</p>
    </div>
    {#if locked}<span class="subtle-badge"
        ><Icon name="lock" size={12} />Protected</span
      >{/if}
  </div>
  <div class="setting-inline">
    <div>
      <strong>Require an unlock phrase</strong>
      <p>A reminder of why you started.</p>
    </div>
    <button
      class="toggle"
      class:on={policy.protection.phraseEnabled}
      role="switch"
      aria-label="Require an unlock phrase"
      aria-checked={policy.protection.phraseEnabled}
      disabled={locked}
      on:click={() => set('phraseEnabled', !policy.protection.phraseEnabled)}
      ><span></span></button
    >
  </div>
  <label class="field-label" for="category-unlock-phrase"
    >Your unlock phrase</label
  ><input
    id="category-unlock-phrase"
    class="text-input"
    value={policy.protection.phrase}
    maxlength="250"
    disabled={locked || !policy.protection.phraseEnabled}
    on:change={(e) => {
      if (e.currentTarget.value.trim())
        set('phrase', e.currentTarget.value.trim());
      else e.currentTarget.value = policy.protection.phrase;
    }}
  />
  <div class="setting-inline">
    <div>
      <strong>Reflection steps</strong>
      <p>Confirmations before the timer can end early.</p>
    </div>
    <div class="stepper">
      <button
        aria-label="Fewer unlock steps"
        disabled={locked || policy.protection.steps === 0}
        on:click={() => set('steps', policy.protection.steps - 1)}>−</button
      ><span>{policy.protection.steps}</span><button
        aria-label="More unlock steps"
        disabled={locked || policy.protection.steps === 10}
        on:click={() => set('steps', policy.protection.steps + 1)}>+</button
      >
    </div>
  </div>
  <div class="setting-inline">
    <div>
      <strong>Waiting period</strong>
      <p>A mandatory pause before reflection begins.</p>
    </div>
    <select
      class="select-input"
      aria-label="Unlock waiting period"
      value={policy.protection.waitMinutes}
      disabled={locked}
      on:change={(e) => set('waitMinutes', Number(e.currentTarget.value))}
      >{#each [0, 1, 2, 5, 10, 15, 30] as minutes}<option value={minutes}
          >{minutes ? `${minutes} min` : 'No waiting'}</option
        >{/each}</select
    >
  </div>
  <p class="field-hint">
    Test timers can end immediately. Strict timers run to their natural
    deadline. Other timers and schedules keep their own locks when you unlock
    one timer.
  </p>
</section>
