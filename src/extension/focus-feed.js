const adapters = {
  reddit: {
    root: 'shreddit-feed, [data-testid="post-container"]:not(article) > main, main, #siteTable',
    items:
      'shreddit-post, shreddit-ad-post, shreddit-ad, [data-testid="post-container"], [data-testid="ad-post"], .Post, .thing.link, .promotedlink',
  },
  x: {
    root: '[data-testid="primaryColumn"], main',
    items:
      '[data-testid="cellInnerDiv"]:has(article, [data-testid="tweet"], [data-testid*="placement"]), article[data-testid="tweet"]',
  },
  youtube: {
    root: (path) =>
      path === '/watch'
        ? '#related'
        : path === '/results'
          ? 'ytd-search'
          : 'ytd-browse, ytm-browse',
    items:
      'ytd-rich-item-renderer, ytd-video-renderer, ytd-grid-video-renderer, ytd-compact-video-renderer, ytd-playlist-renderer, ytd-promoted-sparkles-web-renderer, ytd-ad-slot-renderer, yt-lockup-view-model, ytm-video-with-context-renderer, ytm-compact-video-renderer',
  },
  instagram: {
    root: 'main',
    items: 'article',
  },
};

export function feedAdapter(hostname) {
  const domain = (suffix) =>
    hostname === suffix || hostname.endsWith('.' + suffix);
  if (domain('reddit.com')) return adapters.reddit;
  if (domain('x.com') || domain('twitter.com')) return adapters.x;
  if (domain('youtube.com')) return adapters.youtube;
  if (domain('instagram.com')) return adapters.instagram;
  return null;
}

const itemLink =
  'a[href*="/comments/"], a[href*="/status/"], a[href*="/watch?v="], a[href*="/shorts/"], a[href*="/p/"], a[href*="/reel/"]';
const hiddenAttribute = 'data-lockin-feed-hidden';

export function feedGate(adapter, newButton) {
  let observer, root, more, scanTimer, route, limit, batch;
  const hidden = new Set();
  const ranks = new Map();

  function clear() {
    clearTimeout(scanTimer);
    scanTimer = undefined;
    observer?.disconnect();
    observer = undefined;
    more?.remove();
    more = undefined;
    for (const node of hidden) node.removeAttribute(hiddenAttribute);
    hidden.clear();
    ranks.clear();
    root = undefined;
    route = undefined;
  }

  function rank(item) {
    const link = item.querySelector(itemLink);
    const key =
      item.getAttribute('post-id') ||
      item.getAttribute('thingid') ||
      (link &&
        (link.pathname === '/watch'
          ? new URL(link.href).searchParams.get('v')
          : link.pathname)) ||
      item;
    if (!ranks.has(key)) ranks.set(key, ranks.size);
    return ranks.get(key);
  }

  function scan() {
    scanTimer = undefined;
    const rootSelector =
      typeof adapter.root === 'function'
        ? adapter.root(location.pathname)
        : adapter.root;
    const roots = [...document.querySelectorAll(rootSelector)];
    const candidate = roots.find(
      (node) =>
        node.getClientRects().length && node.querySelector(adapter.items),
    );
    if (!candidate) return;
    root = candidate;
    const items = [...root.querySelectorAll(adapter.items)].filter(
      (item) => !root.contains(item.parentElement?.closest(adapter.items)),
    );
    const index = items.findIndex((item) => rank(item) >= limit);
    const anchor =
      index >= 0 ? items[index] : ranks.size >= limit ? items.at(-1) : null;
    const next = new Set();
    if (anchor) {
      // Clip the rest of the feed, including ads, placeholders, and pagination
      // sentinels that are siblings of posts or sit in another wrapper.
      if (index >= 0) next.add(anchor);
      for (let node = anchor; node && node !== root; node = node.parentElement)
        for (
          let sibling = node.nextElementSibling;
          sibling;
          sibling = sibling.nextElementSibling
        )
          if (sibling !== more) next.add(sibling);

      more ||= newButton('Load more', () => {
        limit += batch;
        scan();
      });
      more.setAttribute('data-lockin-feed-button', '');
      if (index >= 0 && anchor.previousSibling !== more) anchor.before(more);
      if (index < 0 && anchor.nextSibling !== more) anchor.after(more);
    } else {
      more?.remove();
    }
    for (const node of hidden) {
      if (!next.has(node)) {
        node.removeAttribute(hiddenAttribute);
        hidden.delete(node);
      }
    }
    for (const node of next) {
      if (!hidden.has(node)) {
        node.setAttribute(hiddenAttribute, '');
        hidden.add(node);
      }
    }
  }

  return (options, routeKey) => {
    if (!adapter || !options || !document.body) {
      if (observer) clear();
      return;
    }
    if (observer && route === routeKey && batch === options.batch) return;
    clear();
    route = routeKey;
    batch = limit = options.batch;
    observer = new MutationObserver(() => {
      if (!scanTimer) scanTimer = setTimeout(scan, 25);
    });
    observer.observe(document.body, { subtree: true, childList: true });
    scan();
  };
}
