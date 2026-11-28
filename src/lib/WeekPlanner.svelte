<script lang="ts">
  import { scheduleWindows } from '../../extension/schedules.js';
  import { scheduleActive, type AppState, type Schedule } from './model';
  import Icon from './Icon.svelte';
  export let state: AppState;
  export let now = Date.now();
  export let offset = 0;
  export let onEdit: (schedule: Schedule) => void = () => {};
  export let onSave: (schedule: Schedule) => void = () => {};
  let drag: any = null,
    proposal: { schedule: Schedule; start: number; end: number } | null = null,
    error = '',
    moved = false;
  $: base = new Date(new Date(now).setDate(new Date(now).getDate() + offset));
  $: monday = new Date(
    new Date(base).setDate(base.getDate() - ((base.getDay() + 6) % 7)),
  );
  $: days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(d.getDate() + i);
    d.setHours(0, 0, 0, 0);
    const e = new Date(d);
    e.setDate(e.getDate() + 1);
    return { date: d, start: +d, end: +e };
  });
  $: columns = days.map((day) => {
    const ends: number[] = [];
    const entries = state.schedules
      .filter((s) => s.enabled)
      .flatMap((schedule) =>
        scheduleWindows(schedule, day.date, 0)
          .filter((w: any) => w.start < day.end && w.end > day.start)
          .map((w: any) => ({ ...w, schedule })),
      )
      .sort((a: any, b: any) => a.start - b.start)
      .map((w: any) => {
        let lane = ends.findIndex((t) => t <= w.start);
        if (lane < 0) lane = ends.length;
        ends[lane] = Math.max(
          w.end,
          Math.max(w.start, day.start) + ((day.end - day.start) * 28) / 720,
        );
        return { ...w, lane };
      });
    return { ...day, entries, lanes: Math.max(1, ends.length) };
  });
  const clock = (n: number) =>
    new Date(n).toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
    });
  const protectedRule = (s: Schedule) =>
    !state.settings.testMode && scheduleActive(s, new Date(now));
  function begin(e: PointerEvent, w: any, index: number, mode = 'move') {
    if (e.button !== 0 || protectedRule(w.schedule)) return;
    e.preventDefault();
    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    drag = {
      w,
      index,
      mode,
      x: e.clientX,
      y: e.clientY,
      track: document
        .querySelector(`[data-weekday="${index}"]`)!
        .getBoundingClientRect(),
    };
    moved = false;
    error = '';
  }
  function propose(
    w: any,
    index: number,
    minutes: number,
    dayDelta: number,
    mode = 'move',
  ) {
    if (w.schedule.allDay && mode === 'move') minutes = 0;
    const start = new Date(w.start),
      end = new Date(w.end);
    if (mode !== 'end') {
      start.setDate(start.getDate() + dayDelta);
      start.setMinutes(start.getMinutes() + minutes);
    }
    if (mode !== 'start') {
      end.setDate(end.getDate() + dayDelta);
      end.setMinutes(end.getMinutes() + minutes);
    }
    const nextDay = new Date(start);
    nextDay.setDate(nextDay.getDate() + 1);
    const fullDay = start.getHours() === 0 && start.getMinutes() === 0 && +end === +nextDay;
    if (+end <= +start || (+end - +start > 86400000 && !(fullDay && w.schedule.mode !== 'once'))) {
      error = 'Choose an interval from 1 minute to 24 hours.';
      return;
    }
    const schedule: Schedule = structuredClone(w.schedule);
    if (schedule.mode === 'once') {
      if (+start <= now) {
        error = 'Move this one-time plan to a future start.';
        return;
      }
      schedule.startsAt = +start;
      schedule.endsAt = +end;
    } else {
      schedule.start = clock(+start);
      schedule.end = clock(+end);
      schedule.allDay = fullDay;
      if (!schedule.allDay && schedule.start === schedule.end) {
        error = 'Repeating start and end times must differ.';
        return;
      }
      if (start.getDay() !== new Date(w.start).getDay())
        schedule.days = [
          ...new Set(
            schedule.days.map((d) =>
              d === new Date(w.start).getDay() ? start.getDay() : d,
            ),
          ),
        ].sort();
    }
    if (schedule.activeUntil && schedule.activeUntil <= +start) {
      error = 'Move this interval before its deactivation date, or edit that date first.';
      return;
    }
    error = '';
    proposal = { schedule, start: +start, end: +end };
  }
  function move(e: PointerEvent) {
    if (!drag) return;
    const delta =
      Math.round(
        (((e.clientY - drag.y) / drag.track.height) *
          ((days[drag.index].end - days[drag.index].start) / 60000)) /
          15,
      ) * 15;
    let dayDelta = 0;
    if (drag.mode === 'move') {
      const cell = document
        .elementFromPoint(e.clientX, e.clientY)
        ?.closest('[data-weekday]');
      if (cell)
        dayDelta = Number(cell.getAttribute('data-weekday')) - drag.index;
    }
    if (delta || dayDelta) {
      moved = true;
      propose(drag.w, drag.index, delta, dayDelta, drag.mode);
    }
  }
  function keyboard(e: KeyboardEvent, w: any, index: number) {
    if (protectedRule(w.schedule)) return;
    const values: Record<string, [number, number]> = {
      ArrowUp: [-15, 0],
      ArrowDown: [15, 0],
      ArrowLeft: [0, -1],
      ArrowRight: [0, 1],
    };
    if (values[e.key]) {
      e.preventDefault();
      propose(w, index, ...values[e.key]);
    }
  }
</script>

<svelte:window
  on:pointermove={move}
  on:pointerup={() => (drag = null)}
  on:pointercancel={() => (drag = null)}
/>
<p class="field-hint">
  Drag to move · use the top/bottom handles to resize · 15-minute snapping.
  Arrow keys move a focused interval. Repeating time edits affect every selected
  weekday. Available-only windows are shown as permitted hours.
</p>
{#if error}<p role="alert" class="form-error">{error}</p>{/if}
{#if proposal}<div class="week-proposal" aria-live="polite">
    <div>
      <strong>{proposal.schedule.name}</strong>
      <p>
        {new Date(proposal.start).toLocaleString('en')} → {new Date(
          proposal.end,
        ).toLocaleString('en')}
      </p>
      {#if proposal.schedule.mode !== 'once'}<small
          >Repeats on {proposal.schedule.days
            .map((d) => ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d])
            .join(', ')} · updates this recurring rule</small
        >{/if}
    </div>
    <button class="secondary-button" on:click={() => (proposal = null)}
      >Cancel change</button
    ><button
      class="primary-button"
      on:click={() => {
        if (proposal) {
          onSave(proposal.schedule);
          proposal = null;
        }
      }}>Apply change</button
    >
  </div>{/if}
<div class="week-scroll">
  <div class="week-grid">
    {#each columns as day, index}<section class="week-day">
        <h4>
          {day.date.toLocaleDateString('en', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
          })}
        </h4>
        <div class="week-track" data-weekday={index}>
          {#each [0, 4, 8, 12, 16, 20] as hour}<span
              class="week-hour"
              style={`top:${(hour / 24) * 100}%`}
              >{String(hour).padStart(2, '0')}:00</span
            >{/each}{#each day.entries as w}{@const locked = protectedRule(
              w.schedule,
            )}
            <div
              class="week-window"
              class:available={w.schedule.mode === 'allow'}
              class:protected={locked}
              style={`top:${Math.max(0, (w.start - day.start) / (day.end - day.start)) * 100}%;height:${Math.max(2, ((Math.min(day.end, w.end) - Math.max(day.start, w.start)) / (day.end - day.start)) * 100)}%;left:${(w.lane / day.lanes) * 100}%;width:${100 / day.lanes}%`}
            >
              <button
                class="week-resize start"
                aria-label={`Resize start of ${w.schedule.name}`}
                disabled={locked}
                on:pointerdown={(e) => begin(e, w, index, 'start')}
              ></button>
              <button
                class="week-window-main"
                aria-label={`${w.schedule.name}, ${clock(w.start)} to ${clock(w.end)}${locked ? ', protected' : ''}`}
                title={locked
                  ? 'Active rule protected until its current lock ends'
                  : `${w.schedule.name} · ${clock(w.start)}–${clock(w.end)}`}
                on:pointerdown={(e) => begin(e, w, index)}
                on:keydown={(e) => keyboard(e, w, index)}
                on:click={() => {
                  if (!moved) onEdit(w.schedule);
                  moved = false;
                }}
                ><strong>{w.schedule.name}</strong><small
                  >{clock(w.start)}–{clock(w.end)}</small
                >{#if locked}<Icon name="lock" size={12} />{/if}</button
              >
              <button
                class="week-resize end"
                aria-label={`Resize end of ${w.schedule.name}`}
                disabled={locked}
                on:pointerdown={(e) => begin(e, w, index, 'end')}
              ></button>
            </div>{/each}
        </div>
      </section>{/each}
  </div>
</div>
