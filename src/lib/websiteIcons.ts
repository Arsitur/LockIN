import { invoke } from '@tauri-apps/api/core';
import { siteAddressParts } from '../../extension/site-address.js';
import { desktop } from './storage';

const cache = new Map<string, Promise<string | null>>();
const pending: (() => Promise<void>)[] = [];
let running = 0;

function drain() {
  while (running < 4 && pending.length) {
    const load = pending.shift()!;
    running++;
    void load().finally(() => {
      running--;
      drain();
    });
  }
}

export function websiteFavicon(address: string): Promise<string | null> {
  if (!desktop) {
    const site = siteAddressParts(address);
    if (!site) return Promise.resolve(null);
    const scheme = site.local && site.port !== 443 ? 'http' : 'https';
    return Promise.resolve(scheme + '://' + address + '/favicon.ico');
  }
  const cached = cache.get(address);
  if (cached) return cached;
  const request = new Promise<string | null>((resolve) => {
    pending.push(async () => {
      try {
        resolve(await invoke<string | null>('website_favicon', { address }));
      } catch {
        resolve(null);
      }
    });
  });
  cache.set(address, request);
  if (cache.size > 256) cache.delete(cache.keys().next().value!);
  drain();
  return request;
}
