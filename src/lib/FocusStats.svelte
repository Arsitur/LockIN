<script lang="ts">
  import type { AppState } from './model';
  import { focusStats } from './features';
  import Icon from './Icon.svelte';
  import BarChart from './BarChart.svelte';
  export let state: AppState;
  export let now = Date.now();
  export let compact = false;
  $: stats = focusStats(state, now);
  $: ranked = [...stats.categories].sort((a, b) => b.minutes - a.minutes);
  $: maximum = Math.max(1, ...ranked.map((c) => c.minutes));
</script>

<section class="settings-card focus-stats">
  <div class="feature-heading">
    <div>
      <span class="eyebrow">YOUR ATTENTION, GIVEN BACK</span>
      <h3>Focus, measured honestly.</h3>
      <p>Overlapping timers count once toward real focus time.</p>
    </div>
    <Icon name="sparkles" size={23} />
  </div>
  <div class="feature-metrics">
    <div>
      <strong>{stats.minutes}<small> min</small></strong><span
        >Real focus time</span
      >
    </div>
    <div>
      <strong>{stats.categoryMinutes}<small> min</small></strong><span
        >Sum across categories</span
      >
    </div>
    <div><strong>{stats.completed}</strong><span>Completed timers</span></div>
  </div>
  <BarChart
    values={stats.days.map((d) => ({ label: d.label, value: d.minutes }))}
    label="Real focus minutes over the last seven days"
  />
  {#if !compact}<div class="feature-rankings">
      {#each ranked as category}<div>
          <span><Icon name={category.icon} size={15} />{category.name}</span
          ><strong>{category.minutes} min</strong><i
            ><b style={`width:${(category.minutes / maximum) * 100}%`}></b></i
          >
        </div>{/each}
    </div>
    <p class="field-hint">
      Category totals merge overlapping timers within that category. Older
      sessions without category information contribute only to real focus time.
      Test mode is excluded.
    </p>{/if}
</section>
