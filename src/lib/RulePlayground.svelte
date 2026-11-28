<script lang="ts">
  import { testCategoryUrl } from './experience';
  import type { AppState } from './model';
  export let state: AppState;
  export let categoryId: string;
  let input = '';
  $: result = testCategoryUrl(state, categoryId, input);
</script>

<section class="settings-card rule-playground">
  <h3>Try a URL</h3>
  <p class="muted">
    Preview this category’s rules without opening the website or changing
    protection.
  </p>
  <label class="field-label" for="rule-test-url">Website or search URL</label
  ><input
    id="rule-test-url"
    class="text-input"
    placeholder="https://example.com/page"
    bind:value={input}
  />{#if input}<div class="rule-result" aria-live="polite">
      <strong
        >{!result.valid
          ? 'Check the address'
          : result.blocked
            ? 'Would be blocked'
            : 'Would be allowed'}</strong
      >
      <p class="field-hint">
        When this category is active. Other categories can apply additional
        locks.
      </p>
      {#each result.reasons as reason}<p>{reason}</p>{/each}
    </div>{/if}
</section>
