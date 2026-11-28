import { loadImageModel, predictImage } from '../lib/imageModel';
import type { LayersModel } from '@tensorflow/tfjs-layers';
import {
  activePluginConfigs,
  imageIsSensitive,
  strongestStyle,
  pluginApplies,
} from '../../extension/plugin-rules.js';
function startContent() {
  const api: any = (globalThis as any).browser || (globalThis as any).chrome;
  const imageOptions = () =>
    configs.find((c) => c.runtime === 'nsfw-image-v1') || {};
  const models = new Map<string, Promise<LayersModel>>();
  const records = new Map<Element, Record<string, any>>(),
    roots = new Set<Document | ShadowRoot>();
  const ownedStyles = new WeakMap<Element, string | null>();
  let configs: any[] = [],
    signature = '',
    generation = 0,
    working = false,
    scanTimer: any,
    reportTimer: any,
    refreshing = false,
    lastReport = 0;
  const pending: Element[] = [];
  const predictions = new Map<string, any[]>();
  const playedVideos = new WeakSet<HTMLVideoElement>();
  let pointer: { x: number; y: number } | null = null;
  let hoverFrame = 0;
  let hoverGeometry = new WeakMap<Element, DOMRect>();
  let hoverGeometryAt = 0;
  const observed = new Set<Element>(),
    visible = new Set<Element>();
  let viewport = new IntersectionObserver(
    (changes) => {
      for (const change of changes) {
        if (!observed.has(change.target)) continue;
        if (change.isIntersecting) {
          visible.add(change.target);
          inspect(change.target);
        } else {
          visible.delete(change.target);
          records.get(change.target)?.endHover?.();
        }
      }
      queueHoverCheck();
      void process();
    },
    { rootMargin: '120px' },
  );
  function watch(node: Element) {
    if (!configs.some((c) => c.runtime === 'nsfw-image-v1')) return;
    if (node.shadowRoot) attach(node.shadowRoot);
    if (
      (node instanceof HTMLVideoElement || node.closest('video')) &&
      !imageOptions().scanPosters
    )
      return;
    if (imageOptions().scanScope === 'page') {
      inspect(node);
      if (!records.has(node) || records.get(node)?.type === 'rule') return;
      if (!observed.has(node)) {
        observed.add(node);
        viewport.observe(node);
      }
    } else if (!observed.has(node)) {
      observed.add(node);
      viewport.observe(node);
    } else if (visible.has(node)) inspect(node);
  }
  const idle = () =>
    new Promise<void>((resolve) => {
      const idleCallback = (globalThis as any).requestIdleCallback;
      if (idleCallback) idleCallback(() => resolve(), { timeout: 250 });
      else setTimeout(resolve, 16);
    });
  let stats = {
    scanned: 0,
    inferences: 0,
    cacheHits: 0,
    covered: 0,
    unreadable: 0,
    error: '',
  };
  const request = async (message: any) => {
    const response = await api.runtime.sendMessage(message);
    if (response?.error) throw Error(response.error);
    return response;
  };
  const bytes = (text: string) =>
    Uint8Array.from(atob(text), (c) => c.charCodeAt(0));
  async function model(pkg: any) {
    const key =
      (imageOptions().backend || 'auto') +
      '/' +
      pkg.id +
      '/' +
      pkg.version +
      '/' +
      pkg.assets.map((a: any) => a.sha256).join(':');
    if (!models.has(key))
      models.set(
        key,
        (async () => {
          const data = await request({
            type: 'plugin_model',
            id: pkg.id,
            version: pkg.version,
          });
          return loadImageModel(
            Object.fromEntries(
              Object.entries(data.files).map(([name, data]) => [
                name,
                bytes(data as string),
              ]),
            ),
            imageOptions().backend,
          );
        })().catch((error) => {
          models.delete(key);
          throw error;
        }),
      );
    return models.get(key)!;
  }
  async function pixels(entry: any): Promise<HTMLCanvasElement> {
    const canvas = document.createElement('canvas');
    canvas.width = 224;
    canvas.height = 224;
    const context = canvas.getContext('2d', { willReadFrequently: true })!;
    if (
      entry.type === 'image' &&
      entry.node instanceof HTMLImageElement &&
      entry.node.complete &&
      entry.node.naturalWidth
    ) {
      try {
        context.drawImage(entry.node, 0, 0, 224, 224);
        context.getImageData(0, 0, 1, 1);
        return canvas;
      } catch {
        canvas.width = 224;
        canvas.height = 224;
      }
    }
    let blob: Blob;
    if (/^(data:|blob:)/.test(entry.url)) {
      const response = await fetch(entry.url);
      blob = await response.blob();
    } else {
      const data = await request({ type: 'plugin_image', url: entry.url });
      blob = new Blob([bytes(data.data)], { type: data.mime });
    }
    if (blob.size > 12 * 1024 * 1024)
      throw Error('This image is too large to scan.');
    try {
      const bitmap = await createImageBitmap(blob);
      context.drawImage(bitmap, 0, 0, 224, 224);
      bitmap.close();
    } catch {
      // Some browser bitmap decoders exclude SVG. Rasterize it through an image element locally.
      const url = URL.createObjectURL(blob);
      try {
        const image = new Image();
        image.src = url;
        await image.decode();
        context.drawImage(image, 0, 0, 224, 224);
      } finally {
        URL.revokeObjectURL(url);
      }
    }
    return canvas;
  }
  async function classify(canvas: HTMLCanvasElement, pkg: any) {
    const classifier = await model(pkg);
    return predictImage(classifier, canvas);
  }

  function styleFor() {
    return strongestStyle(configs.filter((c) => c.runtime === 'nsfw-image-v1'));
  }
  function property(
    entry: any,
    name: string,
    value: string,
    priority = 'important',
  ) {
    const node = entry.node as HTMLElement;
    if (!entry.original[name])
      entry.original[name] = {
        value: node.style.getPropertyValue(name),
        priority: node.style.getPropertyPriority(name),
      };
    if (
      node.style.getPropertyValue(name) !== value ||
      node.style.getPropertyPriority(name) !== priority
    ) {
      node.style.setProperty(name, value, priority);
      ownedStyles.set(node, node.getAttribute('style'));
    }
    entry.applied[name] = value;
  }
  function restore(entry: any, revealing = false) {
    if (!revealing) {
      entry.hoverCleanup?.();
      entry.revealed = false;
      entry.masked = false;
    }
    for (const [name, saved] of Object.entries(entry.original) as any) {
      if (
        revealing &&
        ![
          'filter',
          'visibility',
          'opacity',
          'content',
          'background-image',
        ].includes(name)
      )
        continue;
      if (
        (entry.node as HTMLElement).style.getPropertyValue(name) ===
        entry.applied[name]
      ) {
        if (saved.value)
          (entry.node as HTMLElement).style.setProperty(
            name,
            saved.value,
            saved.priority,
          );
        else (entry.node as HTMLElement).style.removeProperty(name);
      }
      delete entry.original[name];
      delete entry.applied[name];
    }
    entry.node.removeAttribute('data-lockin-image');
    ownedStyles.set(entry.node, entry.node.getAttribute('style'));
  }
  function hoverDelay() {
    const active = configs.filter((c) => c.runtime === 'nsfw-image-v1');
    if (!active.length || active.some((c) => !c.hoverReveal)) return null;
    return (
      Math.max(
        ...active.map((c) =>
          Math.max(0.1, Math.min(60, Number(c.hoverRevealSeconds) || 2)),
        ),
      ) * 1000
    );
  }
  function pointerOver(
    node: Element,
    targets = new Map<Document | ShadowRoot, Element | null>(),
    geometry?: WeakMap<Element, DOMRect>,
  ) {
    if (!pointer) return false;
    const bounds = geometry?.get(node) || node.getBoundingClientRect();
    geometry?.set(node, bounds);
    if (
      pointer.x < bounds.left ||
      pointer.x >= bounds.right ||
      pointer.y < bounds.top ||
      pointer.y >= bounds.bottom
    )
      return false;
    const root = node.getRootNode();
    if (!(root instanceof Document || root instanceof ShadowRoot)) return false;
    if (!targets.has(root))
      targets.set(root, root.elementFromPoint(pointer.x, pointer.y));
    const target = targets.get(root);
    if (!target) return false;
    if (target === node || node.contains(target) || target.contains(node))
      return true;
    // Media viewers often put a clickable sibling over a pointer-events:none image.
    // Accept a shared media-sized wrapper, while excluding unrelated page overlays.
    for (
      let wrapper = target.parentElement;
      wrapper;
      wrapper = wrapper.parentElement
    ) {
      if (wrapper === document.body || wrapper === document.documentElement)
        return false;
      if (!wrapper.contains(node)) continue;
      const area = wrapper.getBoundingClientRect();
      return (
        area.width <= bounds.width * 1.5 + 16 &&
        area.height <= bounds.height * 1.5 + 16
      );
    }
    return false;
  }
  function queueHoverCheck(invalidate: unknown = true) {
    const now = performance.now();
    if (invalidate || now - hoverGeometryAt > 100) {
      hoverGeometry = new WeakMap();
      hoverGeometryAt = now;
    }
    if (hoverFrame || !pointer || hoverDelay() === null) return;
    hoverFrame = requestAnimationFrame(() => {
      hoverFrame = 0;
      const targets = new Map<Document | ShadowRoot, Element | null>();
      const matches: [Record<string, any>, boolean][] = [];
      // Measure before changing styles, and only consider media near the viewport.
      for (const node of visible) {
        const entry = records.get(node);
        if (entry?.hoverCleanup)
          matches.push([
            entry,
            !document.hidden &&
              node.isConnected &&
              pointerOver(node, targets, hoverGeometry),
          ]);
      }
      for (const [entry, over] of matches)
        if (over) entry.beginHover?.();
        else entry.endHover?.();
    });
  }
  function enableHover(entry: any) {
    const delay = hoverDelay();
    if (delay === null || entry.hoverCleanup) return;
    const node = entry.node as Element;
    let timer: ReturnType<typeof setTimeout> | undefined;
    function cancel() {
      clearTimeout(timer);
      timer = undefined;
    }
    function leave() {
      entry.pointerInside = false;
      cancel();
      if (!entry.revealed) return;
      entry.revealed = false;
      if (node.isConnected && records.get(node) === entry) {
        mask(entry, entry.maskPending, entry.canvas);
        report();
      }
    }
    function enter() {
      entry.pointerInside = true;
      if (
        entry.revealed ||
        timer !== undefined ||
        !entry.masked ||
        document.hidden
      )
        return;
      timer = setTimeout(() => {
        timer = undefined;
        if (
          !node.isConnected ||
          records.get(node) !== entry ||
          document.hidden ||
          hoverDelay() === null ||
          !entry.pointerInside ||
          !pointerOver(node)
        )
          return;
        entry.revealed = true;
        restore(entry, true);
        node.setAttribute('data-lockin-image', 'revealed');
        report();
      }, delay!);
    }
    entry.beginHover = enter;
    entry.endHover = leave;
    entry.hoverCleanup = () => {
      cancel();
      entry.hoverCleanup = null;
      entry.beginHover = null;
      entry.endHover = null;
    };
    if (visible.has(node) && pointerOver(node)) enter();
  }
  function mask(entry: any, _pendingImage = false, canvas?: HTMLCanvasElement) {
    const pendingImage = _pendingImage;
    entry.masked = true;
    entry.maskPending = pendingImage;
    if (entry.revealed) return;
    enableHover(entry);
    const style = styleFor(),
      strength = Number(style.strength) || 24;
    const maskKey = `${generation}/${pendingImage ? 'pending' : 'covered'}/${style.style}/${strength}/${!!canvas}`;
    if (
      entry.maskKey === maskKey &&
      entry.node.getAttribute('data-lockin-image') ===
        (pendingImage ? 'pending' : 'covered') &&
      Object.entries(entry.applied).every(
        ([name, value]) => entry.node.style.getPropertyValue(name) === value,
      )
    )
      return;
    entry.maskKey = maskKey;

    entry.node.setAttribute(
      'data-lockin-image',
      pendingImage ? 'pending' : 'covered',
    );
    if (entry.type === 'background') {
      if (!canvas || style.style === 'cover') {
        property(entry, 'background-image', 'linear-gradient(#171b18,#171b18)');
        return;
      }
      const out = document.createElement('canvas');
      out.width = 224;
      out.height = 224;
      const context = out.getContext('2d')!;
      if (style.style === 'pixelate') {
        const tiny = document.createElement('canvas');
        tiny.width = tiny.height = Math.max(3, Math.round(224 / strength));
        tiny.getContext('2d')!.drawImage(canvas, 0, 0, tiny.width, tiny.height);
        context.imageSmoothingEnabled = false;
        context.drawImage(tiny, 0, 0, 224, 224);
      } else {
        context.filter = `blur(${style.style === 'soft' ? strength / 2 : strength}px)`;
        context.drawImage(
          canvas,
          -strength,
          -strength,
          224 + 2 * strength,
          224 + 2 * strength,
        );
      }
      property(entry, 'background-image', `url("${out.toDataURL()}")`);
      return;
    }
    if (style.style === 'cover') {
      // Transparent media can still receive hover; visibility:hidden cannot.
      if (hoverDelay() !== null) property(entry, 'opacity', '0');
      else property(entry, 'visibility', 'hidden');
    } else {
      property(
        entry,
        'filter',
        `blur(${style.style === 'soft' ? strength / 2 : strength}px)`,
      );
      if (
        style.style === 'pixelate' &&
        canvas &&
        entry.node instanceof HTMLImageElement
      ) {
        const tiny = document.createElement('canvas');
        tiny.width = tiny.height = Math.max(3, Math.round(224 / strength));
        tiny.getContext('2d')!.drawImage(canvas, 0, 0, tiny.width, tiny.height);
        const out = document.createElement('canvas');
        out.width = 224;
        out.height = Math.max(
          1,
          Math.round(
            (224 * (entry.node.naturalHeight || 224)) /
              (entry.node.naturalWidth || 224),
          ),
        );
        const context = out.getContext('2d')!;
        context.imageSmoothingEnabled = false;
        context.drawImage(tiny, 0, 0, out.width, out.height);
        // CSS image replacement preserves the site's src/srcset and is removed when focus ends.
        const mosaic = out.toDataURL();
        property(entry, 'content', `url("${mosaic}")`);
        const preview = new Image(),
          token = generation;
        preview.src = mosaic;
        preview
          .decode()
          .then(() => {
            if (
              token === generation &&
              records.get(entry.node) === entry &&
              entry.sensitive &&
              !entry.revealed &&
              entry.maskKey === maskKey &&
              styleFor().style === 'pixelate' &&
              getComputedStyle(entry.node).content.startsWith('url(')
            )
              property(entry, 'filter', 'none');
          })
          .catch(() => {});
      }
    }
  }
  function report() {
    clearTimeout(reportTimer);
    reportTimer = setTimeout(() => {
      stats.unreadable = [...records.values()].filter(
        (entry) => entry.failed,
      ).length;
      stats.covered = [...records.values()].filter(
        (entry) => entry.sensitive && !entry.revealed,
      ).length;
      request({
        type: 'plugin_report',
        report: {
          ...stats,
          runtimeVersion: api.runtime.getManifest().version,
          pluginIds: configs.map((c) => c.pluginId),
          active: configs.length > 0,
          imageActive: configs.some((c) => c.runtime === 'nsfw-image-v1'),
          categories: [...new Set(configs.map((c) => c.categoryName))],
        },
      }).catch(() => {});
    }, 350);
  }
  async function process() {
    if (working || (document.hidden && imageOptions().pauseHidden)) return;
    working = true;
    try {
      while (
        pending.length &&
        configs.length &&
        !(document.hidden && imageOptions().pauseHidden)
      ) {
        await idle();
        const node = pending.shift()!,
          entry = records.get(node),
          token = generation;
        if (!entry) continue;
        entry.queued = false;
        if (
          !node.isConnected ||
          (imageOptions().scanScope !== 'page' && !visible.has(node)) ||
          entry.processing ||
          entry.done ||
          entry.failed
        )
          continue;
        entry.processing = true;
        entry.attempts = (entry.attempts || 0) + 1;
        try {
          const active = configs.filter((c) => c.runtime === 'nsfw-image-v1');
          if (active.some((c) => !c.package))
            throw Error('Install the assigned image plugin in LockIN.');
          let canvas: HTMLCanvasElement | undefined,
            sensitive = false;
          for (const config of active) {
            const pkg = config.package;
            const key = JSON.stringify([
              entry.url,
              pkg.id,
              pkg.version,
              pkg.assets.map((a: any) => a.sha256),
            ]);
            let scores = imageOptions().cacheSize
              ? predictions.get(key)
              : undefined;
            if (!scores) {
              canvas ||= await pixels(entry);
              if (token !== generation) break;
              scores = await classify(canvas, pkg);
              stats.inferences++;
              if (token !== generation) break;
              predictions.set(key, scores);
              while (predictions.size > (imageOptions().cacheSize ?? 256))
                predictions.delete(predictions.keys().next().value!);
            } else stats.cacheHits++;
            if (imageIsSensitive(scores, config)) sensitive = true;
          }
          if (token !== generation || records.get(node) !== entry) continue;
          if (
            sensitive &&
            (entry.type === 'background' || styleFor().style === 'pixelate')
          )
            canvas ||= await pixels(entry);
          if (token !== generation || records.get(node) !== entry) continue;
          stats.scanned++;
          entry.canvas = sensitive ? canvas : null;
          entry.sensitive = sensitive;
          entry.done = true;
          if (sensitive) mask(entry, false, canvas);
          else {
            restore(entry);
            node.setAttribute('data-lockin-image', 'safe');
          }
        } catch (error) {
          if (token === generation && records.get(node) === entry) {
            stats.error = String(
              error instanceof Error ? error.message : error,
            );
            entry.failed = true;
            entry.failedAt = Date.now();
            restore(entry);
            if (imageOptions().failureBehavior === 'blur') mask(entry, true);
            else node.setAttribute('data-lockin-image', 'unreadable');
          }
        } finally {
          entry.processing = false;
          report();
        }
        if (imageOptions().scanDelayMs)
          await new Promise((r) => setTimeout(r, imageOptions().scanDelayMs));
      }
    } finally {
      working = false;
    }
  }
  function source(node: Element) {
    if (node instanceof HTMLVideoElement)
      return imageOptions().scanPosters &&
        !playedVideos.has(node) &&
        node.poster
        ? { url: node.poster, type: 'image' }
        : null;
    if (node instanceof HTMLImageElement)
      return imageOptions().scanImages
        ? { url: node.currentSrc || node.src, type: 'image' }
        : null;
    if (node instanceof SVGImageElement)
      return imageOptions().scanImages
        ? {
            url: node.href.baseVal
              ? new URL(node.href.baseVal, document.baseURI).href
              : '',
            type: 'image',
          }
        : null;
    if (!imageOptions().scanBackgrounds) return null;
    const existing = records.get(node);
    if (
      existing?.type === 'background' &&
      (node as HTMLElement).style.getPropertyValue('background-image') ===
        existing.applied['background-image']
    )
      return { url: existing.url, type: 'background' };
    const background = getComputedStyle(node).backgroundImage;
    if (background === 'none') return null;
    // Multi-layer backgrounds are skipped, rather than concealing unclassified content.
    const urls = [...background.matchAll(/url\(["']?(.*?)["']?\)/g)].map(
      (m) => m[1],
    );
    return urls.length
      ? {
          url: new URL(urls[0], document.baseURI).href,
          type: 'background',
          multiple: urls.length > 1,
        }
      : null;
  }
  function inspect(node: Element) {
    if (
      !configs.some((c) => c.runtime === 'nsfw-image-v1') ||
      (imageOptions().scanScope !== 'page' && !visible.has(node))
    )
      return;
    if (
      (node instanceof HTMLVideoElement || node.closest('video')) &&
      !imageOptions().scanPosters
    )
      return;
    if (
      node instanceof HTMLImageElement &&
      (!node.complete || !node.naturalWidth)
    )
      return;
    if (!(node instanceof HTMLElement) && !(node instanceof SVGImageElement))
      return;
    if (
      ['SCRIPT', 'STYLE', 'LINK', 'META', 'SOURCE', 'NOSCRIPT'].includes(
        node.tagName,
      )
    )
      return;
    let found;
    try {
      found = source(node);
    } catch {
      return;
    }
    const old = records.get(node);
    if (!found?.url) {
      if (old && old.type !== 'rule') {
        restore(old);
        records.delete(node);
      }
      if (observed.delete(node)) {
        viewport.unobserve(node);
        visible.delete(node);
      }
      return;
    }
    const bounds = node.getBoundingClientRect();
    if (
      bounds.width < imageOptions().minSize ||
      bounds.height < imageOptions().minSize
    )
      return;
    if (old && old.url === found.url) {
      if (old.sensitive) mask(old, false, old.canvas);
      else if (!old.done && !old.failed && !old.processing && !old.queued) {
        old.queued = true;
        pending.push(node);
      }
      return;
    }
    if (old) restore(old);
    const entry: Record<string, any> = {
      node,
      ...found,
      original: {},
      applied: {},
      processing: false,
      done: false,
    };
    records.set(node, entry);
    if (found.multiple) {
      entry.failed = true;
      entry.permanent = true;
      stats.unreadable++;
      stats.error = 'A multi-layer background was skipped.';
      report();
      return;
    }
    if (imageOptions().pendingBehavior === 'blur') mask(entry, true);
    entry.queued = true;
    pending.push(node);
  }
  function visit(root: Document | ShadowRoot | Element) {
    if (!imageOptions().cacheSize) predictions.clear();
    const imageActive = configs.some((c) => c.runtime === 'nsfw-image-v1');
    if (imageActive) {
      if (root instanceof Element) watch(root);
      for (const node of root.querySelectorAll(
        'img,svg image,video[poster],[style*="background"],[class]',
      ))
        watch(node);
    }
    // Discover open shadow roots once per added subtree, without reading layout/styles.
    for (const node of root.querySelectorAll('*'))
      if (node.shadowRoot) attach(node.shadowRoot);
    for (const config of configs.filter(
      (c) => c.runtime === 'page-rules-v1' && c.package,
    ))
      for (const selector of config.package.selectors || []) {
        try {
          const matches = [...root.querySelectorAll(selector)];
          if (root instanceof Element && root.matches(selector))
            matches.unshift(root);
          for (const node of matches) {
            let entry = records.get(node);
            if (!entry) {
              entry = {
                node,
                url: 'page-rule',
                type: 'rule',
                original: {},
                applied: {},
              };
              records.set(node, entry);
            }
            property(entry, 'display', 'none');
          }
        } catch {
          stats.error = 'A page plugin contains an unsupported selector.';
          report();
        }
      }
    void process();
  }
  const dirty = new Set<Element | Document | ShadowRoot>();
  function scheduleScan(target?: any) {
    if (!configs.length) return;
    const node = target instanceof Event ? target.target : target;
    if (node instanceof Element && !['STYLE', 'LINK'].includes(node.tagName))
      dirty.add(node);
    else if (node instanceof Document || node instanceof ShadowRoot)
      dirty.add(node);
    else for (const root of roots) dirty.add(root);
    if (scanTimer) return;
    scanTimer = setTimeout(() => {
      scanTimer = null;
      const work = new Set(dirty);
      dirty.clear();
      if (configs.length)
        for (const root of work)
          if (
            !(root instanceof Element) ||
            (root.isConnected &&
              !work.has(root.getRootNode() as Document | ShadowRoot) &&
              !hasDirtyAncestor(root, work))
          )
            visit(root);
    }, 80);
  }
  function hasDirtyAncestor(
    node: Element,
    work: Set<Element | Document | ShadowRoot>,
  ) {
    for (let parent = node.parentElement; parent; parent = parent.parentElement)
      if (work.has(parent)) return true;
    return false;
  }
  function attach(root: Document | ShadowRoot) {
    if (roots.has(root)) return;
    roots.add(root);
    const observer = new MutationObserver((changes) => {
      if (!configs.length) return;
      const changed = new Set<Element>();
      for (const change of changes) {
        if (change.type === 'attributes' && change.target instanceof Element) {
          if (
            change.attributeName !== 'style' ||
            !ownedStyles.has(change.target) ||
            ownedStyles.get(change.target) !==
              change.target.getAttribute('style')
          )
            changed.add(change.target);
        } else if (change.target instanceof HTMLStyleElement)
          scheduleScan(root);
        else
          for (const node of change.addedNodes)
            if (node instanceof Element) scheduleScan(node);
      }
      for (const node of changed) {
        watch(node);
        if (configs.some((c) => c.runtime === 'page-rules-v1'))
          scheduleScan(node);
      }
      if (changed.size) void process();
      queueHoverCheck();
    });
    observer.observe(root, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['src', 'srcset', 'poster', 'href', 'style', 'class'],
    });
    root.addEventListener('load', scheduleScan, true);
    root.addEventListener(
      'play',
      (event) => {
        if (event.target instanceof HTMLVideoElement) {
          playedVideos.add(event.target);
          const entry = records.get(event.target);
          if (entry) {
            restore(entry);
            records.delete(event.target);
          }
        }
      },
      true,
    );
    root.addEventListener(
      'emptied',
      (event) => {
        if (event.target instanceof HTMLVideoElement) {
          playedVideos.delete(event.target);
          watch(event.target);
        }
      },
      true,
    );
    if (configs.length) visit(root);
  }
  function apply(next: any[]) {
    if (
      document.documentElement?.getAttribute('data-lockin-filter-ready') !==
      'true'
    )
      document.documentElement?.setAttribute(
        'data-lockin-filter-ready',
        'true',
      );
    next = next.filter(
      (c) =>
        (c.runtime === 'nsfw-image-v1' || c.runtime === 'page-rules-v1') &&
        pluginApplies(c.package, location.hostname) &&
        !(c.excludedHosts || []).some(
          (h: string) =>
            location.hostname === h || location.hostname.endsWith('.' + h),
        ),
    );
    const key = JSON.stringify(next);
    if (key === signature) return;
    signature = key;
    generation++;
    for (const entry of records.values()) restore(entry);
    records.clear();
    viewport.disconnect();
    observed.clear();
    visible.clear();
    pending.length = 0;
    configs = next;
    viewport = new IntersectionObserver(
      (changes) => {
        for (const c of changes) {
          if (!observed.has(c.target)) continue;
          if (c.isIntersecting) {
            visible.add(c.target);
            inspect(c.target);
          } else {
            visible.delete(c.target);
            records.get(c.target)?.endHover?.();
          }
        }
        queueHoverCheck();
        void process();
      },
      { rootMargin: `${imageOptions().viewportMargin || 0}px` },
    );
    const imageActive = configs.some((c) => c.runtime === 'nsfw-image-v1');
    document.documentElement?.toggleAttribute(
      'data-lockin-image-active',
      imageActive,
    );
    document.documentElement?.style.setProperty(
      '--lockin-image-blur',
      `${styleFor().strength || 24}px`,
    );
    stats = {
      scanned: 0,
      inferences: 0,
      cacheHits: 0,
      covered: 0,
      unreadable: 0,
      error: '',
    };
    if (!imageActive) {
      for (const promise of models.values())
        promise.then((m) => m.dispose()).catch(() => {});
      models.clear();
      predictions.clear();
    }
    document.documentElement?.removeAttribute('data-lockin-bootstrap');
    if (configs.length) {
      for (const root of roots) visit(root);
    }
    report();
  }
  async function refresh() {
    const live = configs.filter((c) => c.endsAt > Date.now());
    if (live.length !== configs.length) apply(live);
    if (refreshing) return;
    refreshing = true;
    try {
      const response = await request({ type: 'plugin_config' });
      apply(response.configs || []);
      const options = imageOptions();
      if (response.connected && options.retrySeconds && options.retryLimit)
        for (const [node, entry] of records) {
          if (
            entry.failed &&
            !entry.permanent &&
            (options.scanScope === 'page' || visible.has(node)) &&
            entry.attempts <= options.retryLimit &&
            Date.now() - entry.failedAt >= options.retrySeconds * 1000
          ) {
            entry.failed = false;
            entry.queued = true;
            pending.push(node);
          }
        }
      void process();
      if (Date.now() - lastReport > 5000) {
        lastReport = Date.now();
        report();
      }
    } catch {
      if (!configs.length)
        document.documentElement?.setAttribute(
          'data-lockin-filter-ready',
          'true',
        );
    } finally {
      refreshing = false;
    }
  }
  attach(document);
  api.storage.onChanged.addListener((changes: any, area: string) => {
    if (area === 'local' && changes.snapshot) void refresh();
  });
  setInterval(() => {
    void refresh();
    for (const [node, entry] of records)
      if (!node.isConnected) {
        restore(entry);
        records.delete(node);
      }
    for (const node of observed)
      if (!node.isConnected) {
        viewport.unobserve(node);
        observed.delete(node);
        visible.delete(node);
      }
  }, 1000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) void process();
    else for (const entry of records.values()) entry.endHover?.();
  });
  document.addEventListener(
    'pointermove',
    (event) => {
      if (event.isTrusted && event.pointerType !== 'touch') {
        pointer = { x: event.clientX, y: event.clientY };
        queueHoverCheck(false);
      }
    },
    true,
  );
  document.addEventListener('pointerleave', () => {
    pointer = null;
    for (const entry of records.values()) entry.endHover?.();
  });
  document.addEventListener('pointercancel', () => {
    pointer = null;
    for (const entry of records.values()) entry.endHover?.();
  });
  document.addEventListener('scroll', queueHoverCheck, true);
  document.addEventListener('transitionend', queueHoverCheck, true);
  document.addEventListener('animationend', queueHoverCheck, true);
  window.addEventListener('resize', queueHoverCheck);
  window.addEventListener('blur', () => {
    pointer = null;
    for (const entry of records.values()) entry.endHover?.();
  });
  void refresh();

  api.runtime.onMessage.addListener(
    (message: any, _sender: any, respond: any) => {
      if (message.type === 'plugin_ping') {
        respond({
          alive: true,
          runtimeVersion: api.runtime.getManifest().version,
        });
        return false;
      }
    },
  );
}
if (!(globalThis as any).__lockinContentActive) {
  (globalThis as any).__lockinContentActive = true;
  try {
    startContent();
  } catch (error) {
    (globalThis as any).__lockinContentActive = false;
    document.documentElement?.setAttribute('data-lockin-filter-ready', 'true');
    console.error('LockIN image plugin could not start', error);
  }
}
