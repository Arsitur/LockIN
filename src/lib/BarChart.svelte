<script lang="ts">
  export let values: { label: string; value: number }[] = [];
  export let label = 'Activity';
  $: max = Math.max(1, ...values.map((v) => v.value));
  $: width = 640 / Math.max(1, values.length);
</script>

<svg class="feature-chart" viewBox="0 0 700 180" role="img" aria-label={label}>
  <title>{label}</title>
  {#each [0, 1, 2] as line}<line
      x1="30"
      x2="675"
      y1={130 - line * 52}
      y2={130 - line * 52}
      stroke="var(--border)"
      stroke-dasharray="3 5"
    />{/each}
  {#each values as item, i}<g
      ><rect
        x={30 + i * width + width * 0.22}
        y={130 - (item.value / max) * 105}
        width={width * 0.56}
        height={Math.max(2, (item.value / max) * 105)}
        rx="5"
        fill="var(--accent)"
        opacity={item.value ? 0.85 : 0.15}
        ><title>{item.label}: {item.value}</title></rect
      ><text
        x={30 + i * width + width / 2}
        y="156"
        text-anchor="middle"
        fill="var(--muted)"
        font-size="12">{item.label}</text
      >{#if item.value}<text
          x={30 + i * width + width / 2}
          y={120 - (item.value / max) * 105}
          text-anchor="middle"
          fill="var(--secondary)"
          font-size="11">{item.value}</text
        >{/if}</g
    >{/each}
</svg>
