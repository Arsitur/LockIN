<script lang="ts">
  import { onDestroy } from 'svelte';
  import {
    defaultPluginOptions,
    type PluginOptions,
    type PluginPackage,
  } from './plugins';
  import { imageIsSensitive } from '../../extension/plugin-rules.js';
  import * as storage from './storage';
  export let plugin: PluginPackage;
  export let options: PluginOptions;
  export let locked = false;
  export let onChange: (options: PluginOptions) => Promise<boolean>;
  let sample = '',
    busy = false,
    error = '',
    configError = '',
    scores: { className: string; probability: number }[] = [],
    elapsed = 0;
  let destroyed = false;
  let originalCanvas: HTMLCanvasElement | undefined;
  let classifier: any,
    modelKey = '';
  $: detected =
    scores.length && options.enabled && options.scanImages
      ? imageIsSensitive(scores, options)
      : false;
  async function edit(patch: Partial<PluginOptions>) {
    configError = '';
    if (!(await onChange({ ...options, ...patch })))
      configError =
        'Settings could not be saved. Review the message above and try again.';
  }
  function preset(name: string) {
    const base = defaultPluginOptions();
    if (name === 'selective')
      Object.assign(base, {
        threshold: 0.95,
        hentaiThreshold: 0.95,
        scoreMode: 'individual',
      });
    if (name === 'strict')
      Object.assign(base, {
        threshold: 0.45,
        hentaiThreshold: 0.45,
        includeSuggestive: true,
        suggestiveThreshold: 0.75,
        scoreMode: 'combined',
      });
    void edit({
      threshold: base.threshold,
      hentaiEnabled: base.hentaiEnabled,
      hentaiThreshold: base.hentaiThreshold,
      includeSuggestive: base.includeSuggestive,
      suggestiveThreshold: base.suggestiveThreshold,
      scoreMode: base.scoreMode,
    });
  }
  async function preview(file?: File) {
    if (!file) return;
    if (file.size > 12 * 1024 * 1024) {
      error = 'Choose an image smaller than 12 MB.';
      return;
    }
    if (sample) URL.revokeObjectURL(sample);
    sample = URL.createObjectURL(file);
    scores = [];
    originalCanvas = undefined;
    busy = true;
    error = '';
    try {
      if (!storage.desktop)
        throw Error(
          'Open the desktop app and install this plugin to run real local inference.',
        );
      const runtime = await import('./imageModel');
      const key = JSON.stringify([plugin.id, plugin.version, options.backend]);
      if (modelKey !== key) {
        classifier?.dispose();
        classifier = await runtime.loadImageModel(
          await storage.previewPluginFiles(plugin),
          options.backend,
        );
        modelKey = key;
        if (destroyed) {
          classifier.dispose();
          return;
        }
      }
      const image = new Image();
      image.src = sample;
      await image.decode();
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 224;
      canvas.getContext('2d')!.drawImage(image, 0, 0, 224, 224);
      originalCanvas = canvas;
      const started = performance.now();
      scores = await runtime.predictImage(classifier, canvas);
      elapsed = Math.round(performance.now() - started);
    } catch (e) {
      error = String(e);
    } finally {
      busy = false;
    }
  }
  function pixelPreview(
    canvas: HTMLCanvasElement | undefined,
    covered: boolean,
    style: string,
    strength: number,
  ) {
    if (!canvas || !covered || style !== 'pixelate') return '';
    const tiny = document.createElement('canvas');
    tiny.width = tiny.height = Math.max(3, Math.round(224 / strength));
    tiny.getContext('2d')!.drawImage(canvas, 0, 0, tiny.width, tiny.height);
    const out = document.createElement('canvas');
    out.width = out.height = 224;
    const ctx = out.getContext('2d')!;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(tiny, 0, 0, 224, 224);
    return out.toDataURL();
  }
  $: pixelSample = pixelPreview(
    originalCanvas,
    detected,
    options.style,
    options.strength,
  );
  const thresholds = [
    ['threshold', 'Explicit photographs'],
    ['hentaiThreshold', 'Explicit illustrations / hentai'],
    ['suggestiveThreshold', 'Suggestive content'],
  ] as const;
  const coverage = [
    ['scanImages', 'Images and SVG images'],
    ['scanBackgrounds', 'CSS backgrounds'],
    ['scanPosters', 'Video posters (does not analyze video streams)'],
    ['pauseHidden', 'Pause new work in hidden tabs'],
  ] as const;
  onDestroy(() => {
    destroyed = true;
    classifier?.dispose();
    if (sample) URL.revokeObjectURL(sample);
  });
</script>

<section
  class="settings-card plugin-options"
  aria-label={`${plugin.name} settings`}
>
  <div class="feature-heading">
    <div>
      <span class="eyebrow">ONE CONFIGURATION · EVERY ASSIGNED CATEGORY</span>
      <h2>{plugin.name} settings</h2>
      <p>Changes apply to every category using this plugin.</p>
    </div>
  </div>
  {#if locked}<p class="info-banner">
      Settings stay protected until assigned regular category locks end. Test
      mode permits editing.
    </p>{/if}
  <div class="feature-actions" aria-label="Detection presets">
    <button
      class="secondary-button"
      disabled={locked}
      on:click={() => preset('selective')}
      >Selective · fewer false positives</button
    ><button
      class="secondary-button"
      disabled={locked}
      on:click={() => preset('balanced')}>Balanced</button
    ><button
      class="secondary-button"
      disabled={locked}
      on:click={() => preset('strict')}>Strict coverage</button
    >
  </div>
  <label class="plugin-checkbox"
    ><input
      type="checkbox"
      aria-label="Enable image filter globally"
      disabled={locked}
      checked={options.enabled}
      on:change={(e) => edit({ enabled: e.currentTarget.checked })}
    />Enable image filter in assigned categories</label
  >
  <h3>Detection</h3>
  <p class="field-hint">
    Lower thresholds catch more images and can blur safe content. Scores are
    estimates, not certainty.
  </p>
  <div class="feature-form-row">
    <label
      >Scoring<select
        class="select-input"
        aria-label="Image scoring"
        disabled={locked}
        value={options.scoreMode}
        on:change={(e) =>
          edit({
            scoreMode: e.currentTarget.value as PluginOptions['scoreMode'],
          })}
        ><option value="individual">Individual class scores</option><option
          value="combined">Combined Porn + Hentai score</option
        ></select
      ></label
    ><label class="plugin-checkbox"
      ><input
        type="checkbox"
        disabled={locked}
        checked={options.hentaiEnabled}
        on:change={(e) => edit({ hentaiEnabled: e.currentTarget.checked })}
      />Detect explicit illustrations</label
    ><label class="plugin-checkbox"
      ><input
        type="checkbox"
        disabled={locked}
        checked={options.includeSuggestive}
        on:change={(e) => edit({ includeSuggestive: e.currentTarget.checked })}
      />Detect suggestive images</label
    >
  </div>
  {#each thresholds as [key, label]}<label class="field-label"
      >{label} · {(options[key] * 100).toFixed(1)}%<input
        type="range"
        aria-label={`${label} threshold`}
        min="10"
        max="99.9"
        step="0.1"
        disabled={locked ||
          (key === 'hentaiThreshold' && !options.hentaiEnabled) ||
          (key === 'suggestiveThreshold' && !options.includeSuggestive)}
        value={options[key] * 100}
        on:change={(e) => edit({ [key]: Number(e.currentTarget.value) / 100 })}
      /></label
    >{/each}
  <h3>Appearance</h3>
  <div class="feature-form-row">
    <label
      >Blur style<select
        class="select-input"
        aria-label="Blur style"
        disabled={locked}
        value={options.style}
        on:change={(e) =>
          edit({ style: e.currentTarget.value as PluginOptions['style'] })}
        ><option value="soft">Soft blur</option><option value="strong"
          >Strong blur</option
        ><option value="pixelate">Pixelate</option><option value="cover"
          >Solid cover</option
        ></select
      ></label
    ><label
      >Blur strength · {options.strength}<input
        aria-label="Blur strength"
        type="range"
        min="4"
        max="60"
        disabled={locked}
        value={options.strength}
        on:change={(e) => edit({ strength: Number(e.currentTarget.value) })}
      /></label
    >
  </div>
  <div class="feature-form-row">
    {#each [['pendingBehavior', 'While analyzing'], ['failureBehavior', 'If an image cannot be read']] as [key, label]}<label
        >{label}<select
          class="select-input"
          aria-label={label}
          disabled={locked}
          value={options[key as 'pendingBehavior']}
          on:change={(e) => edit({ [key]: e.currentTarget.value })}
          ><option value="show">Keep visible</option><option value="blur"
            >Blur until released</option
          ></select
        ></label
      >{/each}
  </div>
  <h3>Reveal on hover</h3>
  <label class="plugin-checkbox"
    ><input
      type="checkbox"
      disabled={locked}
      checked={options.hoverReveal}
      on:change={(e) => edit({ hoverReveal: e.currentTarget.checked })}
    />Reveal originals on hover</label
  >
  <label class="field-label" for="image-hover-delay"
    >Hover delay (seconds)</label
  >
  <input
    id="image-hover-delay"
    class="text-input"
    type="number"
    min="0.1"
    max="60"
    step="0.1"
    disabled={locked || !options.hoverReveal}
    value={options.hoverRevealSeconds}
    on:change={(e) => {
      if (e.currentTarget.value && e.currentTarget.validity.valid)
        edit({ hoverRevealSeconds: Number(e.currentTarget.value) });
    }}
  />
  <p class="field-hint">
    Keep the pointer over a filtered image or video poster for the chosen delay
    to see the original. It is concealed again when the pointer leaves. Video
    posters require poster scanning to be enabled below.
  </p>
  <h3>Coverage & performance</h3>
  <div class="plugin-check-grid">
    {#each coverage as [key, label]}<label class="plugin-checkbox"
        ><input
          type="checkbox"
          disabled={locked}
          checked={options[key]}
          on:change={(e) => edit({ [key]: e.currentTarget.checked })}
        />{label}</label
      >{/each}
  </div>
  <div class="feature-form-row">
    <label
      >Scan area<select
        class="select-input"
        aria-label="Scan area"
        value={options.scanScope}
        disabled={locked}
        on:change={(e) =>
          edit({
            scanScope: e.currentTarget.value as PluginOptions['scanScope'],
          })}
        ><option value="viewport">Visible images and nearby content</option
        ><option value="page">Entire loaded page</option></select
      ></label
    ><label
      >Processing<select
        class="select-input"
        aria-label="Image processing backend"
        disabled={locked}
        value={options.backend}
        on:change={(e) =>
          edit({ backend: e.currentTarget.value as PluginOptions['backend'] })}
        ><option value="auto">Automatic · GPU when available</option><option
          value="webgl">GPU / WebGL</option
        ><option value="cpu">CPU</option></select
      ></label
    >
  </div>
  <div class="feature-form-row">
    {#each [['minSize', 'Minimum rendered image size (px)', 8, 256], ['viewportMargin', 'Preload distance (px)', 0, 2000], ['scanDelayMs', 'Pause between scans (ms)', 0, 1000], ['cacheSize', 'Cached image results', 0, 1024], ['retrySeconds', 'Retry unreadable images after (seconds, 0 = off)', 0, 300], ['retryLimit', 'Retry attempts per image', 0, 5]] as [key, label, min, max]}<label
        >{label}<input
          class="text-input"
          type="number"
          aria-label={String(label)}
          min={Number(min)}
          max={Number(max)}
          disabled={locked}
          value={options[key as 'minSize']}
          on:change={(e) => {
            const v = Number(e.currentTarget.value);
            if (Number.isInteger(v) && v >= Number(min) && v <= Number(max))
              edit({ [key]: v });
            else
              configError = `${label}: enter a whole number from ${min} to ${max}.`;
          }}
        /></label
      >{/each}
  </div>
  <label class="field-label"
    >Excluded domains<textarea
      class="text-input"
      aria-label="Plugin excluded domains"
      disabled={locked}
      placeholder="example.com, another.example"
      value={options.excludedHosts.join(', ')}
      on:change={(e) => {
        const hosts = e.currentTarget.value
          .split(/[,\n]/)
          .map((s) => s.trim().toLowerCase())
          .filter(Boolean);
        if (
          hosts.length <= 100 &&
          hosts.every((h) => /^[a-z0-9.-]+\.[a-z]{2,}$/.test(h))
        )
          edit({ excludedHosts: hosts });
        else
          configError =
            'Use up to 100 domains, separated by commas, without paths.';
      }}></textarea></label
  >
  {#if configError}<p class="form-error" role="alert">{configError}</p>{/if}
  <h3>Try an image locally</h3>
  <p class="field-hint">
    Uses the installed model and current settings. Your image stays on this
    device; this preview never changes live protection.
  </p>
  <input
    type="file"
    aria-label="Plugin preview image"
    accept="image/*"
    disabled={busy}
    on:change={(e) => preview(e.currentTarget.files?.[0])}
  />
  {#if busy}<p role="status">
      Loading the local model and analyzing…
    </p>{/if}{#if error}<p class="form-error" role="alert">{error}</p>{/if}
  {#if sample}<div class="plugin-sample">
      <img
        src={pixelSample || sample}
        alt="Local preview"
        style={`filter:${detected && options.style !== 'cover' && options.style !== 'pixelate' ? `blur(${options.style === 'soft' ? options.strength / 2 : options.strength}px)` : 'none'};visibility:${detected && options.style === 'cover' ? 'hidden' : 'visible'}`}
      />{#if scores.length}<div>
          <strong
            >{detected ? 'Would be filtered' : 'Would remain visible'}</strong
          >
          <p>{elapsed} ms · processed locally</p>
          {#each [...scores].sort((a, b) => b.probability - a.probability) as score}<div
              class="score-row"
            >
              <span>{score.className}</span><meter
                min="0"
                max="1"
                value={score.probability}
              ></meter><strong>{(score.probability * 100).toFixed(1)}%</strong>
            </div>{/each}
        </div>{/if}
    </div>{/if}
</section>
