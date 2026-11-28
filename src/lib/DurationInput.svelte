<script lang="ts">
  import { parseDuration } from './comfort';
  export let value: number;
  export let label: string;
  export let onChange: (value: number) => void = () => {};
  let text = Number.isFinite(value) ? String(value) : '',
    published = value;
  $: if (!Object.is(value, published)) {
    text = Number.isFinite(value) ? String(value) : '';
    published = value;
  }
  function input(event: Event) {
    text = (event.currentTarget as HTMLInputElement).value;
    published = parseDuration(text) ?? NaN;
    value = published;
    onChange(value);
  }
</script>

<input
  class="text-input"
  type="text"
  inputmode="text"
  aria-label={label}
  title="Minutes or hours: 90m, 2h, 1h 30m (1–1,440 minutes)"
  aria-invalid={parseDuration(text) === null}
  maxlength="24"
  value={text}
  on:input={input}
/>

{#if /^\d+$/.test(text)}<span aria-hidden="true">min</span>{/if}
