import { appearance } from '../../extension/appearance.js';
import { focusPageKey } from '../../extension/focus-navigation.js';
import { feedAdapter, feedGate } from './focus-feed.js';
import uiCss from './focus-ui.css';

(() => {
  const api = globalThis.browser || globalThis.chrome;
  if (globalThis.lockinFocusTools) return;
  globalThis.lockinFocusTools = true;
  const id = Array.from(crypto.getRandomValues(new Uint32Array(4)), (n) =>
    n.toString(16),
  ).join('-');
  const minute = 60000;
  const colorScheme = matchMedia('(prefers-color-scheme: dark)');
  const expiry = 'session-expiry';
  const rabbit = 'rabbit-hole-breaker';
  const fade = 'attention-fade';
  const reality = 'time-reality-check';
  const scroll = 'infinite-scroll-killer';
  const search = 'search-only';
  const isYouTube = /(^|\.)youtube\.com$/.test(location.hostname);
  const isReddit = /(^|\.)reddit\.com$/.test(location.hostname);
  let options = new Map(),
    state = {},
    panel = '',
    lastUrl = '',
    host,
    shadow,
    overlay,
    timer,
    restoreButton,
    inertBody,
    oldInert,
    polling = false,
    pending = false,
    nextAction,
    lastPoll = 0,
    lastProbe = 0,
    theme = {};

  function applyTheme() {
    const root = document.documentElement;
    if (!root) return;
    root.toggleAttribute('data-lockin-tools', options.size > 0);
    if (!options.size) {
      root.style.removeProperty('--lockin-tool-accent');
      root.style.removeProperty('--lockin-tool-ink');
      return;
    }
    const { accent, contrast, light } = appearance(theme, colorScheme.matches);
    root.style.setProperty('--lockin-tool-accent', accent);
    root.style.setProperty('--lockin-tool-ink', contrast);
    if (host) {
      host.setAttribute('data-lockin-theme', light ? 'light' : 'dark');
      host.style.setProperty('--lockin-tool-accent', accent);
      host.style.setProperty('--lockin-tool-ink', contrast);
    }
  }

  function button(label, action) {
    const node = document.createElement('button');
    node.type = 'button';
    node.textContent = label;
    node.addEventListener('click', action);
    return node;
  }

  function ui() {
    if (host?.isConnected) return;
    host = document.createElement('div');
    host.style.cssText =
      'position:fixed!important;inset:0!important;z-index:2147483647!important;pointer-events:none!important;display:block!important';
    shadow = host.attachShadow({ mode: 'closed' });
    const style = new CSSStyleSheet();
    style.replaceSync(uiCss);
    shadow.adoptedStyleSheets = [style];
    overlay = document.createElement('div');
    overlay.className = 'veil';
    overlay.hidden = true;
    const corner = document.createElement('div');
    corner.className = 'corner';
    restoreButton = button('Restore color', () => void send('restore'));
    restoreButton.className = 'restore';
    restoreButton.hidden = true;
    timer = document.createElement('div');
    timer.className = 'timer';
    timer.setAttribute('role', 'timer');
    timer.setAttribute(
      'aria-label',
      'LockIN active time on ' + location.hostname,
    );
    timer.hidden = true;
    corner.append(restoreButton, timer);
    shadow.append(overlay, corner);
    document.documentElement.append(host);
    applyTheme();
  }

  function setInert(active) {
    if (inertBody && (!active || inertBody !== document.body)) {
      inertBody.inert = oldInert;
      inertBody = null;
    }
    if (active && document.body && !inertBody) {
      inertBody = document.body;
      oldInert = inertBody.inert;
      inertBody.inert = true;
    }
  }

  const leave = () => location.replace('about:blank');
  function showPanel(kind, seconds) {
    if (!kind) {
      if (overlay) overlay.hidden = true;
      setInert(false);
      panel = '';
      return;
    }
    ui();
    setInert(true);
    if (kind !== panel || overlay.hidden) {
      panel = kind;
      overlay.hidden = false;
      const card = document.createElement('div');
      card.className = 'card';
      card.setAttribute('role', 'dialog');
      card.setAttribute('aria-modal', 'true');
      card.setAttribute('aria-label', 'LockIN focus tools');
      const brand = document.createElement('small');
      brand.textContent = 'LockIN';
      const heading = document.createElement('h2');
      const description = document.createElement('p');
      card.append(brand, heading, description);
      if (kind === 'delay') {
        heading.textContent = 'Take a moment';
        card.append(button('Leave', leave));
      } else if (kind === expiry) {
        heading.textContent = 'Your session has ended';
        description.textContent =
          'Choose whether you want to spend more time here.';
        card.append(
          button('Leave', leave),
          button('Extend ' + options.get(expiry).extend + ' min', () =>
            send('extend'),
          ),
        );
      } else if (kind === rabbit) {
        heading.textContent = 'Still looking for the same thing?';
        description.textContent =
          "You've opened " + state.pages + ' pages on this site.';
        card.append(
          button('Leave', leave),
          button('Continue', () => send('continue')),
        );
      } else {
        heading.textContent = 'Search ' + (isYouTube ? 'YouTube' : 'Reddit');
        description.textContent = 'Search-Only Mode is active.';
        const form = document.createElement('form');
        const input = document.createElement('input');
        input.type = 'search';
        input.required = true;
        input.setAttribute('aria-label', 'Search query');
        const submit = document.createElement('button');
        submit.textContent = 'Search';
        form.append(input, submit);
        form.addEventListener('submit', (event) => {
          event.preventDefault();
          const query = input.value.trim();
          if (query)
            location.assign(
              (isYouTube ? '/results?search_query=' : '/search/?q=') +
                encodeURIComponent(query),
            );
        });
        card.append(form, button('Leave', leave));
      }
      overlay.replaceChildren(card);
      (card.querySelector('input') || card.querySelector('button'))?.focus({
        preventScroll: true,
      });
    }
    if (kind === 'delay')
      overlay.querySelector('p').textContent =
        'Opening in ' + seconds + (seconds === 1 ? ' second.' : ' seconds.');
  }

  const feed = feedGate(feedAdapter(location.hostname), button);

  function pageStyles(activeSearch, fadeAmount) {
    const root = document.documentElement;
    if (activeSearch)
      root.setAttribute('data-lockin-search', isYouTube ? 'youtube' : 'reddit');
    else root.removeAttribute('data-lockin-search');
    root.toggleAttribute('data-lockin-fade', fadeAmount > 0);
    if (fadeAmount > 0) {
      root.style.setProperty('--lockin-fade', fadeAmount);
    } else {
      root.style.removeProperty('--lockin-fade');
    }
  }

  function render() {
    if (!document.documentElement) return;
    const now = Date.now();
    const searchActive = options.has(search) && (isYouTube || isReddit);
    const searchHome =
      searchActive &&
      (location.pathname === '/' ||
        (isReddit && /^\/r\/(popular|all)\/?$/.test(location.pathname)));
    const remaining = Math.ceil((state.waitUntil - now) / 1000);
    const kind =
      remaining > 0 &&
      (options.has('distraction-delay') || options.has('progressive-friction'))
        ? 'delay'
        : options.has(expiry) && state.active >= state.expireAt
          ? expiry
          : options.has(rabbit) && state.pages >= options.get(rabbit).pages
            ? rabbit
            : searchHome
              ? search
              : '';
    feed(options.get(scroll), focusPageKey(new URL(location.href)));
    lastUrl = location.href;
    const fadeSettings = options.get(fade);
    // Each level removes a fifth of the configured color over the chosen time.
    const fadeProgress = Math.max(
      0,
      (state.active - state.fadeFrom) / (fadeSettings?.minutes * minute),
    );
    const level =
      fadeSettings && now >= (state.restoreUntil || 0)
        ? Math.min(5, Math.floor((fadeProgress || 0) * 5))
        : 0;
    const fadeAmount = fadeSettings
      ? ((level / 5) * fadeSettings.strength) / 100
      : 0;
    applyTheme();
    pageStyles(searchActive, fadeAmount);
    showPanel(kind, remaining);
    if (fadeAmount > 0 || options.has(reality)) ui();
    if (restoreButton) restoreButton.hidden = fadeAmount <= 0;
    if (timer) {
      timer.hidden = !options.has(reality);
      if (!timer.hidden) {
        const seconds = Math.floor(Math.max(0, state.domainActive || 0) / 1000);
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor(seconds / 60) % 60;
        timer.textContent =
          (hours ? hours + ':' + String(minutes).padStart(2, '0') : minutes) +
          ':' +
          String(seconds % 60).padStart(2, '0');
      }
    }
    if (!options.size) {
      host?.remove();
      host = null;
    }
  }

  async function send(action) {
    if (action) nextAction = action;
    if (polling) {
      pending = true;
      return;
    }
    polling = true;
    lastPoll = Date.now();
    try {
      const live = !document.hidden && document.hasFocus();
      const action = nextAction;
      nextAction = undefined;
      const configOnly = !options.size && !action;
      const response = await api.runtime.sendMessage(
        configOnly
          ? { type: 'focus_config', href: location.href }
          : {
              type: 'focus_activity',
              document: id,
              href: location.href,
              active: live && !panel,
              foreground: live,
              action,
            },
      );
      if (response?.theme) theme = response.theme;
      options = new Map(response?.options || []);
      state = response?.state || (options.size ? state : {});
      if (configOnly && options.size) pending = true;
      render();
    } catch {
      // A companion reload invalidates the old messaging context.
      options.clear();
      render();
    } finally {
      polling = false;
      if (pending) {
        pending = false;
        void send();
      }
    }
  }
  api.runtime.onMessage.addListener((message, _, respond) => {
    if (message.type === 'focus_navigation') void send();
    if (message.type === 'focus_ping')
      respond({ ready: true, version: api.runtime.getManifest().version });
  });
  document.addEventListener('visibilitychange', () => void send());
  window.addEventListener('pageshow', () => void send());
  const wake = () => {
    if (!document.hidden && Date.now() - lastPoll > 700) void send();
  };
  window.addEventListener('popstate', () => void send());
  document.addEventListener('yt-navigate-finish', () => void send());
  window.addEventListener('focus', () => void send());
  window.addEventListener('blur', () => void send());
  colorScheme.addEventListener('change', applyTheme);
  api.storage.onChanged.addListener((changes, area) => {
    if (area === 'local' && changes.snapshot) wake();
  });
  setInterval(() => {
    const now = Date.now();
    if (
      !document.hidden &&
      (location.href !== lastUrl ||
        now - lastPoll >
          (options.has(reality) ? 850 : options.size ? 1900 : 10000))
    )
      void send();
    if (options.size && now - lastProbe > 950) {
      lastProbe = now;
      render();
    }
  }, 1000);
  void send();
})();
