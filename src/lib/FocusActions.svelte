<script lang="ts">
  import Icon from './Icon.svelte';
  import { actionLabel } from './experience';
  import type { AppState, FocusAction } from './model';
  export let state: AppState;
  export let run: (action: FocusAction) => void;
  export let remove: (id: string) => void;
  function description(action: FocusAction) {
    if (action.profileId) {
      const entries =
        action.profileEntries ||
        state.profiles.find((p) => p.id === action.profileId)?.entries;
      return (
        entries
          ?.map(
            (e) =>
              `${state.categories.find((c) => c.id === e.categoryId)?.name || 'Removed category'} ${e.durationMinutes}m`,
          )
          .join(' · ') || 'Profile unavailable'
      );
    }
    return actionLabel(action);
  }
  export let pin: (action: FocusAction) => void;
</script>

{#if state.settings.experience.pins.length || state.settings.experience.recents.length}<section
    class="focus-shortcuts"
    aria-label="Focus shortcuts"
  >
    <div class="feature-heading">
      <div>
        <span class="eyebrow">READY WHEN YOU ARE</span>
        <h3>Your shortcuts</h3>
      </div>
    </div>
    <div class="shortcut-grid">
      {#each state.settings.experience.pins as action}<article>
          <button class="shortcut-start" on:click={() => run(action)}
            ><Icon name="play" size={17} /><span
              ><strong>{action.label}</strong><small
                >{description(action)}</small
              ></span
            ></button
          ><button
            class="icon-button"
            aria-label={`Unpin ${action.label}`}
            on:click={() => remove(action.id)}
            ><Icon name="x" size={14} /></button
          >
        </article>{/each}
    </div>
    {#if state.settings.experience.recents.length}<details
        class="recent-actions"
      >
        <summary>Recent setups · repeat a previous start</summary>
        <div class="shortcut-grid">
          {#each state.settings.experience.recents.slice(0, 6) as action}<article
            >
              <button
                class="shortcut-start"
                aria-label={`Repeat ${action.label}`}
                on:click={() => run(action)}
                ><Icon name="clock" size={16} /><span
                  ><strong>{action.label}</strong><small
                    >{description(action)}</small
                  ></span
                ></button
              ><button
                class="text-button"
                aria-label={`Pin ${action.label}`}
                on:click={() => pin(action)}>Pin</button
              >
            </article>{/each}
        </div>
      </details>{/if}
  </section>{/if}
