<script lang="ts">
  import Icon from './Icon.svelte';
  import type { AppState } from './model';
  export let state: AppState;
  export let connected = false;
  export let add: () => void;
  export let connect: () => void;
  export let test: () => void;
  export let dismiss: () => void;
  export let verified = false;
</script>

<section class="settings-card setup-guide" aria-label="Setup walkthrough">
  <div class="feature-heading">
    <div>
      <span class="eyebrow">A SMALL START</span>
      <h3>Make LockIN yours</h3>
      <p>Three steps to protection you can verify.</p>
    </div>
    <button class="text-button" on:click={dismiss}>Dismiss</button>
  </div>
  <div class="setup-steps">
    <button on:click={add}
      ><Icon
        name={state.sites.length || state.apps.length ? 'check' : 'plus'}
        size={18}
      /><strong>1 · Add your elements</strong><span
        >Choose a category, then add a website or app.</span
      ></button
    ><button on:click={connect}
      ><Icon name={connected ? 'check' : 'link'} size={18} /><strong
        >2 · Connect your browser</strong
      ><span
        >{connected
          ? 'Current companion connected'
          : 'Prepare and pair Chrome, Edge, or Firefox.'}</span
      ></button
    ><button on:click={test}
      ><Icon name={verified ? 'check' : 'shield'} size={18} /><strong
        >3 · Verify protection</strong
      ><span
        >{verified
          ? 'Current network rules verified'
          : 'Run the real test in Protection Center.'}</span
      ></button
    >
  </div>
</section>
