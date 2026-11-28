<script lang="ts">
  import type { AppState, RuleOptions } from './model';
  import Icon from './Icon.svelte';
  export let state: AppState;
  export let protectedNow: boolean;
  export let change: (
    fn: (s: AppState) => void,
    message?: string,
    record?: boolean,
  ) => Promise<boolean>;
  export let openCategories: () => void;
  const set = (field: keyof RuleOptions, value: string) =>
    change(
      (s) => Object.assign(s.settings.ruleDefaults, { [field]: value }),
      'Default matching rules saved',
    );
</script>

<div class="settings-panels">
  <section class="settings-card">
    <div class="settings-card-heading">
      <span class="setting-icon"><Icon name="search" size={21} /></span>
      <div>
        <h3>Rules that fit your intention</h3>
        <p>Defaults for every category that follows global matching rules.</p>
      </div>
    </div>
    <div class="setting-inline">
      <div>
        <strong>Keyword matching</strong>
        <p>Whole words avoid matching a keyword inside a longer word.</p>
      </div>
      <select
        class="select-input"
        aria-label="Default keyword matching"
        value={state.settings.ruleDefaults.keywordMatch}
        disabled={protectedNow}
        on:change={(e) => set('keywordMatch', e.currentTarget.value)}
        ><option value="substring">Anywhere within text</option><option
          value="word">Whole words</option
        ></select
      >
    </div>
    <div class="setting-inline">
      <div>
        <strong>Where to filter</strong>
        <p>Search mode checks Google, Bing, and DuckDuckGo queries.</p>
      </div>
      <select
        class="select-input"
        aria-label="Default keyword scope"
        value={state.settings.ruleDefaults.keywordScope}
        disabled={protectedNow}
        on:change={(e) => set('keywordScope', e.currentTarget.value)}
        ><option value="url">Entire website address</option><option
          value="search">Search queries only</option
        ></select
      >
    </div>
    <p class="field-hint">
      Categories can use their own overrides. Regular active locks keep these
      defaults protected; running timers retain the rules they started with.
    </p>
  </section>
  <section class="settings-card">
    <div class="settings-card-heading">
      <span class="setting-icon"><Icon name="globe" size={21} /></span>
      <div>
        <h3>A whole website, or just its distractions</h3>
        <p>
          Set paths and exceptions when adding or editing a website inside its
          category.
        </p>
      </div>
    </div>
    <div class="rule-examples">
      <div>
        <strong>Whole website</strong><code>example.com</code><span
          >All pages and subdomains.</span
        >
      </div>
      <div>
        <strong>Only these paths</strong><code>/shorts · /feed</code><span
          >Block matching URL prefixes.</span
        >
      </div>
      <div>
        <strong>Except these paths</strong><code>/courses · /work</code><span
          >Allow these prefixes within this website’s lock.</span
        >
      </div>
    </div>
    <p class="field-hint">
      When several locks cover the same website, a page stays blocked if any
      lock blocks it. Keyword filtering still applies to allowed pages. Path
      settings must be configured before the category locks.
    </p>
    <button class="secondary-button" on:click={openCategories}
      ><Icon name="layers" size={15} />Open your categories</button
    >
  </section>
</div>
