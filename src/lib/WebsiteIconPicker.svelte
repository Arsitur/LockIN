<script lang="ts">
  import Icon from './Icon.svelte';
  import { categoryIcons } from './model';

  export let value: string;
  let expanded = false;
  let trigger: HTMLElement;

  function label(icon: string) {
    return icon.charAt(0).toUpperCase() + icon.slice(1);
  }

  function close() {
    expanded = false;
    trigger.focus();
  }

  function escape(event: KeyboardEvent) {
    if (!expanded || event.key !== 'Escape') return;
    event.preventDefault();
    event.stopPropagation();
    close();
  }
</script>

<span class="field-label">Custom website icon</span>
<details bind:open={expanded} class="website-icon-picker">
  <summary
    bind:this={trigger}
    class="text-input"
    aria-label={'Custom website icon, ' + label(value)}
    on:keydown={escape}
  >
    <span class="selection"><Icon name={value} size={19} />{label(value)}</span>
    <span class="disclosure">
      {expanded ? 'Show less' : 'Show more'}
      <span class:expanded><Icon name="down" size={15} /></span>
    </span>
  </summary>
  {#if expanded}
    <div class="icon-options" role="group" aria-label="Website icon options">
      {#each categoryIcons as icon}
        <button
          type="button"
          class:chosen={value === icon}
          aria-pressed={value === icon}
          aria-label={label(icon)}
          title={label(icon)}
          on:keydown={escape}
          on:click={() => {
            value = icon;
            close();
          }}><Icon name={icon} size={19} /></button
        >
      {/each}
    </div>
  {/if}
</details>

<style>
  summary,
  .selection,
  .disclosure,
  .disclosure > span {
    display: flex;
    align-items: center;
  }
  summary {
    justify-content: space-between;
    gap: 10px;
    cursor: pointer;
    list-style: none;
  }
  summary::-webkit-details-marker {
    display: none;
  }
  .selection {
    gap: 9px;
  }
  .disclosure {
    gap: 6px;
    color: var(--muted);
    flex-shrink: 0;
  }
  .expanded {
    transform: rotate(180deg);
  }
  .icon-options {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(36px, 1fr));
    max-height: 168px;
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 4px;
    margin-top: 8px;
  }
  .icon-options > button {
    width: 100%;
  }
  .icon-options > button:hover {
    color: var(--accent-ink);
    border-color: var(--accent);
  }
</style>
