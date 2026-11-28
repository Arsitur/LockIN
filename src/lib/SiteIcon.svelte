<script lang="ts">
  import {
    siInstagram,
    siX,
    siReddit,
    siTiktok,
    siYoutube,
    siNetflix,
    siTwitch,
  } from 'simple-icons';
  import Icon from './Icon.svelte';
  import type { Site } from './model';
  import { websiteFavicon } from './websiteIcons';
  export let site: Site;
  export let style: 'svg' | 'custom' = 'svg';
  export let favicon = false;
  const brands: Record<string, { path: string }> = {
    'instagram.com': siInstagram,
    'x.com': siX,
    'twitter.com': siX,
    'reddit.com': siReddit,
    'tiktok.com': siTiktok,
    'youtube.com': siYoutube,
    'netflix.com': siNetflix,
    'twitch.tv': siTwitch,
  };
  $: brand = brands[site.domain];
  let visible = false;
  let source: string | null = null;
  let request = 0;

  function watchVisibility(node: HTMLElement, enabled: boolean) {
    let observer: IntersectionObserver | undefined;
    function observe(active: boolean) {
      observer?.disconnect();
      visible = false;
      if (!active) return;
      if (!('IntersectionObserver' in window)) {
        visible = true;
        return;
      }
      observer = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          visible = true;
          observer?.disconnect();
        }
      });
      observer.observe(node);
    }
    observe(enabled);
    return { update: observe, destroy: () => observer?.disconnect() };
  }

  async function load(address: string, active: boolean) {
    const current = ++request;
    source = null;
    if (!active) return;
    const icon = await websiteFavicon(address);
    if (current === request) source = icon;
  }

  $: void load(site.domain, favicon && visible);
</script>

<span use:watchVisibility={favicon}>
  {#if favicon && source}
    <img
      src={source}
      width="18"
      height="18"
      alt=""
      referrerpolicy="no-referrer"
      data-site-icon="favicon"
      on:error={() => (source = null)}
    />
  {:else if style === 'svg' && brand}<svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      data-site-icon="brand"><path d={brand.path} /></svg
    >{:else}<span data-site-icon="custom"
      ><Icon
        name={style === 'custom'
          ? site.customIcon || 'globe'
          : site.domain === 'amazon.com'
            ? 'bag'
            : 'globe'}
        size={19}
      /></span
    >{/if}
</span>

<style>
  [data-site-icon='custom'] {
    display: grid;
  }
  img {
    object-fit: contain;
    border-radius: 3px;
  }
</style>
