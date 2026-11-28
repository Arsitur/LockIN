import { activePluginConfigs } from './plugin-rules.js';
import { focusConfigs } from './focus-options.js';
import { focusPageKey } from './focus-navigation.js';

const expiry = 'session-expiry';
const rabbit = 'rabbit-hole-breaker';
const fade = 'attention-fade';
const delay = 'distraction-delay';
const friction = 'progressive-friction';
const reality = 'time-reality-check';
const minute = 60000;

export function trackFocus(previous, options, visit, now) {
  const old = previous || {};
  const newDocument = old.document !== visit.document;
  const newPage = newDocument || old.path !== visit.path || visit.returned;
  const gap = now - (old.seen || 0);
  const continuing =
    gap >= 0 && gap <= Math.max(30, options.get(friction)?.reset || 0) * minute;
  const sameTools = old.tools || [];
  const state = continuing ? { ...old } : { active: 0, pages: 0 };
  const config = (id) => options.get(id);
  const fresh = (id) => !continuing || !sameTools.includes(id);
  state.active +=
    !newPage && visit.active && old.activePage
      ? Math.max(0, Math.min(gap, 4500))
      : 0;
  state.activePage = visit.active;
  state.seen = now;
  state.document = visit.document;
  state.path = visit.path;
  state.tools = [...options.keys()];

  if (!config(delay) && !config(friction)) {
    state.waitUntil = 0;
    state.visits = 0;
  } else if (
    newDocument ||
    visit.returned ||
    (config(delay) && fresh(delay)) ||
    (config(friction) && fresh(friction))
  ) {
    const sequence = config(friction);
    if (sequence) state.visits = visit.visitNumber || 1;
    const progressive = sequence
      ? [0, sequence.second, sequence.third, sequence.later][
          Math.min(state.visits - 1, 3)
        ]
      : 0;
    state.waitUntil =
      now + 1000 * Math.max(config(delay)?.delay || 0, progressive);
  }

  if (config(expiry)) {
    if (fresh(expiry))
      state.expireAt = state.active + config(expiry).minutes * minute;
    if (visit.action === 'extend' && state.active >= state.expireAt)
      state.expireAt = state.active + config(expiry).extend * minute;
  }
  if (config(rabbit)) {
    if (fresh(rabbit) || visit.action === 'continue')
      state.pages = visit.action === 'continue' ? 0 : 1;
    else if (newPage) state.pages++;
  }
  if (config(fade)) {
    if (fresh(fade)) {
      state.fadeFrom = state.active;
      state.restoreUntil = 0;
    }
    if (visit.action === 'restore')
      state.restoreUntil = now + config(fade).restore * minute;
    if (now < state.restoreUntil) state.fadeFrom = state.active;
  }
  return state;
}

export function trackDomain(previous, tabId, foreground, now, until) {
  const old = previous?.until > now ? previous : null;
  const gap =
    old?.tabId === tabId ? Math.max(0, Math.min(now - old.seen, 2500)) : 0;
  return {
    total: (old?.total || 0) + gap,
    tabId: foreground
      ? tabId
      : old?.tabId === tabId
        ? null
        : (old?.tabId ?? null),
    seen: foreground || old?.tabId === tabId ? now : old?.seen || now,
    until,
  };
}

export function focusTracker(api, currentSnapshot) {
  let queue = Promise.resolve();
  const storage = api.storage.session;
  function message(message, sender, respond) {
    if (message.type !== 'focus_activity' && message.type !== 'focus_config')
      return false;
    if (
      sender.id !== api.runtime.id ||
      sender.frameId !== 0 ||
      !Number.isInteger(sender.tab?.id) ||
      !/^https?:\/\//.test(sender.url || '')
    )
      return false;
    const senderUrl = new URL(sender.url);
    // Some single-page navigations leave the sender metadata on the original
    // URL. A content script may provide its live URL within that same origin.
    let url = senderUrl;
    if (typeof message.href === 'string' && message.href.length <= 8192) {
      try {
        const current = new URL(message.href);
        if (current.origin === senderUrl.origin) url = current;
      } catch {}
    }
    const theme = () => {
      const { accent, theme } = currentSnapshot()?.settings || {};
      return { accent, theme };
    };
    if (message.type === 'focus_config') {
      respond({
        options: [
          ...focusConfigs(activePluginConfigs(currentSnapshot()), url.href),
        ],
        theme: theme(),
      });
      return true;
    }
    if (typeof message.document !== 'string' || message.document.length > 64)
      return false;
    const key = 'focus-tab-' + sender.tab.id;
    const run = queue
      .catch(() => {})
      .then(async () => {
        const options = focusConfigs(
          activePluginConfigs(currentSnapshot()),
          url.href,
        );
        const tab = (await storage.get(key))[key] || { origin: '', sites: {} };
        const now = Date.now();
        const origin = url.origin;
        if (!options.size) {
          delete tab.sites[origin];
          await storage.set({ [key]: tab });
          return { options: [], theme: theme() };
        }
        const document = sender.documentId || message.document;
        const previous = tab.sites[origin];
        const active = !!sender.tab.active && message.active === true;
        const sequence = options.get(friction);
        let visits;
        let visitNumber;
        if (sequence) {
          ({ focusVisits: visits = {} } = await storage.get('focusVisits'));
          const last = visits[origin];
          const entry =
            previous?.document !== document ||
            tab.origin !== origin ||
            !previous?.tools.includes(friction);
          const count = entry
            ? (last && now - last.seen < sequence.reset * minute
                ? last.count
                : 0) + 1
            : last?.count || 1;
          if (entry || active || !last) visits[origin] = { count, seen: now };
          visits = Object.fromEntries(
            Object.entries(visits)
              .sort((a, b) => b[1].seen - a[1].seen)
              .slice(0, 100),
          );
          visitNumber = count;
        }
        const state = trackFocus(
          previous,
          options,
          {
            document,
            path: focusPageKey(url),
            returned: tab.origin !== origin,
            active,
            action: message.action,
            visitNumber,
          },
          now,
        );
        let totals;
        if (options.has(reality)) {
          ({ focusDomainTotals: totals = {} } =
            await storage.get('focusDomainTotals'));
          const domain = url.host.replace(/^www\./, '');
          const foreground = !!sender.tab.active && message.foreground === true;
          const total = trackDomain(
            totals[domain],
            sender.tab.id,
            foreground,
            now,
            options.get(reality).endsAt,
          );
          totals[domain] = total;
          state.domainActive = total.total;
          totals = Object.fromEntries(
            Object.entries(totals)
              .filter(([, entry]) => entry.until > now)
              .sort((a, b) => b[1].seen - a[1].seen)
              .slice(0, 100),
          );
        }
        tab.origin = origin;
        tab.sites[origin] = state;
        const entries = Object.entries(tab.sites)
          .sort((a, b) => b[1].seen - a[1].seen)
          .slice(0, 24);
        tab.sites = Object.fromEntries(entries);
        await storage.set({
          [key]: tab,
          ...(visits ? { focusVisits: visits } : {}),
          ...(totals ? { focusDomainTotals: totals } : {}),
        });
        return { options: [...options], state, theme: theme() };
      });
    queue = run.then(respond, () =>
      respond({ error: 'Focus tools could not save this tab session.' }),
    );
    return true;
  }
  return {
    message,
    remove(tabId) {
      const key = 'focus-tab-' + tabId;
      queue = queue
        .catch(() => {})
        .then(() => storage?.remove(key))
        .catch(() => {});
    },
  };
}
