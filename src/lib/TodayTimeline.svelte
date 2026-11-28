<script lang="ts">
  import type { AppState } from './model';
  import { dayPeriods } from './features';
  import Icon from './Icon.svelte';
  import WeekPlanner from './WeekPlanner.svelte';
  import type { Schedule } from './model';
  export let onEdit: (schedule: Schedule) => void = () => {};
  export let onSave: (schedule: Schedule) => void = () => {};
  let period: 'day' | 'week' = 'day';
  export let state: AppState;
  export let now = Date.now();
  export let openCategory: (id: string) => void = () => {};
  let offset = 0;
  $: date = new Date(new Date(now).setDate(new Date(now).getDate() + offset));
  $: start = new Date(new Date(date).setHours(0, 0, 0, 0)).getTime();
  $: end = new Date(new Date(date).setHours(24, 0, 0, 0)).getTime();
  $: periods = dayPeriods(state, date);
  $: lanes = Object.fromEntries(
    state.categories.map((category) => {
      const ends: number[] = [];
      const entries = periods
        .filter((p) => p.categoryId === category.id)
        .map((period) => {
          let lane = ends.findIndex((end) => end <= period.start);
          if (lane < 0) lane = ends.length;
          ends[lane] = period.end;
          return { ...period, lane };
        });
      return [category.id, { entries, count: ends.length }];
    }),
  );
  const time = (value: number) =>
    new Date(value).toLocaleTimeString('en', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
  const shift = (by: number) => (offset += by);
</script>

<section class="settings-card today-timeline">
  <div class="feature-heading">
    <div>
      <span class="eyebrow">YOUR DAY AT A GLANCE</span>
      <h3>
        {offset === 0
          ? 'Today'
          : date.toLocaleDateString('en', { weekday: 'long' })}<span
          class="subtle-badge"
          >{date.toLocaleDateString('en', {
            month: 'short',
            day: 'numeric',
          })}</span
        >
      </h3>
      <p>See category schedules, live timers, and their overlaps.</p>
    </div>
    <div class="feature-actions">
      <button
        class="icon-button"
        aria-label="Previous day"
        on:click={() => shift(-1)}><Icon name="left" size={17} /></button
      ><button class="text-button" on:click={() => (offset = 0)}>Today</button
      ><button
        class="icon-button"
        aria-label="Next day"
        on:click={() => shift(1)}><Icon name="right" size={17} /></button
      >
    </div>
  </div>
  <div class="timer-modes" role="group" aria-label="Calendar view">
    <button
      class:active={period === 'day'}
      aria-pressed={period === 'day'}
      on:click={() => (period = 'day')}>Day</button
    ><button
      class:active={period === 'week'}
      aria-pressed={period === 'week'}
      on:click={() => (period = 'week')}>Week</button
    >
  </div>
  {#if period === 'week'}<WeekPlanner
      {state}
      {now}
      {offset}
      {onEdit}
      {onSave}
    />{:else}
    <div class="timeline-legend">
      <span><i></i>Blocked schedules</span><span
        ><i class="manual"></i>Timers</span
      ><span><i class="available"></i>Available windows</span><span
        class="field-hint"
        >Overlapping periods stay locked until every applicable period ends.</span
      >
    </div>
    <div class="timeline-grid">
      <div class="timeline-axis">
        <span></span>
        <div>
          {#each [0, 4, 8, 12, 16, 20, 24] as hour}<span
              style={`left:${(hour / 24) * 100}%`}
              >{String(hour).padStart(2, '0')}</span
            >{/each}
        </div>
      </div>
      {#each state.categories as category}<div class="timeline-row">
          <button class="text-button" on:click={() => openCategory(category.id)}
            ><Icon name={category.icon} size={14} />{category.name}</button
          >
          <div
            class="timeline-track"
            style={`height:${Math.max(36, lanes[category.id].count * 18 + 12)}px`}
          >
            {#each lanes[category.id].entries as period}<div
                class="timeline-period"
                class:available={period.kind === 'available'}
                class:manual={period.kind === 'timer'}
                class:active={period.active}
                style={`top:${6 + period.lane * 18}px;left:${((period.start - start) / (end - start)) * 100}%;width:${Math.max(0.2, ((period.end - period.start) / (end - start)) * 100)}%`}
                title={`${period.label}: ${time(period.start)}–${time(period.end)} (${period.kind})`}
              >
                <span>{period.label}</span>
              </div>{/each}{#if now >= start && now < end}<i
                class="timeline-now"
                style={`left:${((now - start) / (end - start)) * 100}%`}
              ></i>{/if}
          </div>
        </div>{/each}
    </div>
    {#if !periods.length}<p class="field-hint">
        A little breathing room. No schedules or timers on this day.
      </p>{:else}<div class="timeline-period-list">
        {#each periods as period}<span
            ><Icon
              name={period.kind !== 'timer' ? 'clock' : 'timer'}
              size={12}
            />{state.categories.find((c) => c.id === period.categoryId)?.name} · {period.label}<strong
              >{time(period.start)}–{time(period.end)}</strong
            ></span
          >{/each}
      </div>{/if}
  {/if}
</section>
