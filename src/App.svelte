<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { listen } from '@tauri-apps/api/event';
  import { flip } from 'svelte/animate';
  import { fade, fly } from 'svelte/transition';
  import Icon from './lib/Icon.svelte';
  import SiteIcon from './lib/SiteIcon.svelte';
  import FilteringSettings from './lib/FilteringSettings.svelte';
  import UnlockEditor from './lib/UnlockEditor.svelte';
  import Profiles from './lib/Profiles.svelte';
  import Plugins from './lib/Plugins.svelte';
  import FocusActions from './lib/FocusActions.svelte';
  import Walkthrough from './lib/Walkthrough.svelte';
  import {
    lockReasons,
    upcomingSchedules,
    sortedElements,
    recipeKey,
    type SortMode,
  } from './lib/experience';
  import { pluginLocked } from './lib/plugins';
  import type { FocusAction } from './lib/model';
  import BackupsPanel from './lib/BackupsPanel.svelte';
  import TodayTimeline from './lib/TodayTimeline.svelte';
  import FocusStats from './lib/FocusStats.svelte';
  import RuleDefaults from './lib/RuleDefaults.svelte';
  import ProtectionCenter from './lib/ProtectionCenter.svelte';
  import UpdateCenter from './lib/UpdateCenter.svelte';
  import StartupSettings from './lib/StartupSettings.svelte';
  import WebsiteIconPicker from './lib/WebsiteIconPicker.svelte';
  import { siteAddressParts } from '../extension/site-address.js';
  import {
    planOnce,
    localDateTime,
    scheduleTargetsLabel,
    nextClockTime,
  } from './lib/planning';
  import { appVersion, focusStats, parsePaths, sessionCategories } from './lib/features';
  import {
    accents,
    defaultState,
    uid,
    normalizeDomain,
    scheduleActive,
    scheduledSites,
    scheduledApps,
    scheduleCategoryIds,
    pruneScheduleTargets,
    blockedDomains,
    formatTime,
    nextScheduleLabel,
    scheduleOccurrenceEnd,
    blockedAppPaths,
    frequentDurations,
    accentContrast,
    categoryColors,
    categoryIcons,
    inheritActiveCategories,
    categoryLockedUntil,
    activeSessions,
    categoryPolicy,
    categoryPolicyLocked,
    type Application,
    type AppState,
    type Site,
    type Category,
    type Schedule,
    type UnlockProgress,
  } from './lib/model';
  import * as storage from './lib/storage';
  import {
    parseDuration,
    endsAtTitle,
    readView,
    writeView,
    viewKey,
    type ViewState,
  } from './lib/comfort';
  import {
    elements,
    elementData,
    elementKey,
    reconcileElementOrder,
    selectRange,
    transferElements,
    type ElementData,
    type ElementEntry,
  } from './lib/elements';

  let state: AppState = structuredClone(defaultState);
  let loaded = false,
    busy = false,
    now = Date.now();
  let saveStatus: 'saving' | 'saved' | 'error' = 'saved',
    saveError = '';
  let viewReady = false,
    activeViewKey = '',
    restoringScroll = false,
    restoreToken = 0,
    lastScroll = 0;
  let scrollPositions: Record<string, number> = {},
    currentView: ViewState | null = null;
  let viewSaveTimer: ReturnType<typeof setTimeout>;
  let route = 'dashboard',
    categoryFilter = 'all',
    search = '',
    settingsTab = 'appearance';
  let overviewSelection = new Set<string>();
  let categoryTab = 'websites',
    autoTab = 'today';
  let sitePathsText = '',
    siteExceptionsText = '';
  let duration = 25,
    customDuration = '25',
    selectedKeys: string[] = [],
    selectionAnchor: string | null = null;
  let timerMode: 'duration' | 'until' | 'delay' = 'duration',
    timerClock = '',
    timerDelay = '1h',
    timerDeadline: number | undefined;
  $: clockDeadline = nextClockTime(timerClock, now);
  let modal:
    | 'inspect'
    | 'timer'
    | 'site'
    | 'category'
    | 'schedule'
    | 'schedule-start'
    | 'application'
    | 'start-apps'
    | 'unlock'
    | 'extension'
    | 'help'
    | 'guard-setup'
    | 'strict-lock'
    | null = null;
  let toast = '',
    toastTimer: ReturnType<typeof setTimeout>;
  let undoStack: AppState[] = [],
    redoStack: AppState[] = [];
  let clipboard: { items: ElementData[]; cut: boolean } | null = null,
    draggedId = '',
    draggedKeys: string[] = [],
    dragOver = '';
  let siteName = '',
    siteDomain = '',
    siteCategory = 'social',
    editingId = '',
    formError = '';
  let categoryName = '',
    categoryColor = '#c6b7f5',
    categoryIcon = 'social';
  let scheduleName = '',
    scheduleStart = '09:00',
    scheduleEnd = '12:00',
    scheduleDays = [1, 2, 3, 4, 5],
    scheduleCategories: string[] = ['social'];
  let unlockProgress: UnlockProgress | null = null,
    unlockPhrase = '',
    extensionId = '',
    bridgeConnected = false;
  let bridgeError = '';
  let extensionBrowser = 'chrome';
  let unlockSessionId = '';
  let policyCategoryId = 'social';
  let pendingApps: Application[] = [];
  let timerTarget: {
    kind: 'category' | 'site' | 'app' | 'selection';
    categoryIds?: string[];
    siteIds?: string[];
    appIds?: string[];
    id: string;
    label: string;
  } | null = null;
  let inspector: ElementEntry | null = null,
    sortMode: SortMode = 'manual',
    dragFeedback = '',
    dragPreviewKey = '',
    dragPreviewValid = true,
    pluginToConfigure = '',
    guideOpen = false;
  let bridgeDetails: Awaited<ReturnType<typeof storage.bridgeStatus>> = {
    connected: false,
    lastSeen: 0,
  };
  let lastProtectionTest: storage.ProtectionTest | null = null;
  $: upcoming = upcomingSchedules(state, now);
  $: effectiveLocks = [
    ...sessions.map((x) => ({ label: x.label || 'Timer', end: x.endsAt })),
    ...activeSchedules.map((x) => ({
      label: x.name,
      end: scheduleOccurrenceEnd(x, new Date(now)),
    })),
  ].sort((a, b) => a.end - b.end);
  $: inspectorReasons = inspector ? lockReasons(state, inspector, now) : [];
  $: protectionHealthy =
    bridgeDetails.connected &&
    bridgeDetails.coverageVerified &&
    !bridgeDetails.warnings?.length &&
    !bridgeDetails.pluginWarnings?.length &&
    !runtime.guardErrors.length &&
    (!guard.blocked || !guard.error);
  let rowMenu: string | null = null,
    systemDark = true;
  let customAccent: string | null = null;
  let pendingSchedule: Schedule | null = null;
  let pendingScheduleBatch: Schedule[] = [];
  let scheduleMode: 'block' | 'allow' | 'once' = 'block';
  let scheduleAllDay = false,
    scheduleHasExpiry = false,
    scheduleExpiry = '';
  let scheduleTarget: 'category' | 'site' | 'app' | 'profile' = 'category';
  let scheduleSites: string[] = [],
    scheduleApps: string[] = [],
    scheduleProfile = '';
  let scheduleWhen: 'after' | 'at' = 'after',
    scheduleDelay = '1h',
    scheduleDate = '',
    scheduleDuration = '20m';
  let appName = '',
    appPath = '',
    appCategory = 'social';
  let runtime: storage.RuntimeStatus = {
    tray: false,
    tooltip: '',
    blockedApps: 0,
    guardErrors: [],
  };
  let presetInput = '90';
  let siteCustomIcon = 'globe',
    iconSearch = '';
  let backendDirty = false;
  let extensionBundle: storage.ExtensionBundle | null = null;
  let guard: storage.NetworkGuardStatus = {
    installed: false,
    running: false,
    blocked: false,
    lockedUntil: 0,
    updatedAt: 0,
    error: '',
    dataPath: '',
  };
  $: filteredCategoryIcons = categoryIcons.filter((icon) =>
    icon.includes(iconSearch.toLowerCase()),
  );
  $: effectiveAccent =
    route === 'settings' &&
    settingsTab === 'appearance' &&
    customAccent &&
    /^#[\da-f]{6}$/i.test(customAccent)
      ? customAccent
      : state.settings.accent;
  $: savedColors = [...new Set([...accents, ...state.settings.savedAccents])];
  $: durationTags = frequentDurations(state);
  $: blockedApps = blockedAppPaths(state, now);

  $: sessions = activeSessions(state, now);
  $: session = sessions.find((s) => s.id === unlockSessionId) || null;
  $: selectedPolicy = categoryPolicy(state, policyCategoryId);
  $: policyLocked = categoryPolicyLocked(state, policyCategoryId, now);
  $: if (loaded && !state.categories.some((c) => c.id === policyCategoryId))
    policyCategoryId = state.categories[0]?.id || '';
  $: if (route !== 'dashboard' || categoryFilter !== 'all')
    overviewSelection = new Set<string>();
  $: overviewElements = allElements.filter((e) => !e.categoryDisabled && overviewSelection.has(e.key));
  $: overviewCategoryIds = new Set(overviewElements.map((e) => e.categoryId));
  $: startCategories = state.categories.filter(
    (c) =>
      (categoryFilter === 'all'
        ? overviewCategoryIds.has(c.id)
        : c.id === categoryFilter) &&
      !sessions.some((s) => s.categoryIds?.includes(c.id)),
  );
  $: blocked = blockedDomains(state, now);
  $: allElements = elements(state);
  $: filteredElements = sortedElements(
    allElements.filter(
      (e) =>
        (categoryFilter === 'all' || e.categoryId === categoryFilter) &&
        `${e.name} ${e.address}`.toLowerCase().includes(search.toLowerCase()),
    ),
    sortMode,
    state,
    now,
  );
  $: visibleSelection = filteredElements
    .filter((e) => selectedKeys.includes(e.key))
    .map((e) => e.key);
  $: activeSchedules = state.schedules.filter((s) =>
    scheduleActive(s, new Date(now)),
  );
  $: currentCategory = state.categories.find((c) => c.id === categoryFilter);
  $: visibleSessions = currentCategory
    ? sessions.filter((s) => sessionCategories(s).includes(currentCategory!.id))
    : sessions;
  $: siteRuleLocked =
    !!editingId &&
    categoryPolicyLocked(
      state,
      state.sites.find((s) => s.id === editingId)?.categoryId || '',
      now,
    );
  $: remaining = session ? Math.max(0, session.endsAt - now) : duration * 60000;
  $: dark =
    state.settings.theme === 'dark' ||
    (state.settings.theme === 'system' && systemDark);
  $: focusMinutes = focusStats(state, now).minutes;
  $: completedSessions = state.history.filter(
    (s) => s.completed && !s.testMode,
  ).length;
  $: protectedNow =
    sessions.some((s) => !s.testMode) ||
    (activeSchedules.length > 0 && !state.settings.testMode);
  $: if (loaded) updateFavicon(effectiveAccent);

  $: if (loaded && viewReady)
    rememberView({
      route,
      categoryFilter,
      categoryTab,
      settingsTab,
      autoTab,
      search,
      sortMode,
    });
  function persistView() {
    if (!currentView) return;
    if (!restoringScroll && activeViewKey)
      scrollPositions[activeViewKey] = window.scrollY;
    writeView(currentView, scrollPositions);
  }
  function rememberView(view: ViewState) {
    const next = viewKey(view);
    if (next !== activeViewKey) {
      if (activeViewKey) scrollPositions[activeViewKey] = lastScroll;
      activeViewKey = next;
      restoringScroll = true;
      const token = ++restoreToken;
      tick().then(() =>
        requestAnimationFrame(() => {
          if (token !== restoreToken) return;
          window.scrollTo(0, scrollPositions[next] || 0);
          lastScroll = window.scrollY;
          requestAnimationFrame(() => {
            if (token === restoreToken) restoringScroll = false;
          });
        }),
      );
    }
    currentView = view;
    writeView(view, scrollPositions);
  }
  function rememberScroll() {
    if (!viewReady || restoringScroll) return;
    lastScroll = window.scrollY;
    if (activeViewKey) scrollPositions[activeViewKey] = lastScroll;
    clearTimeout(viewSaveTimer);
    viewSaveTimer = setTimeout(persistView, 150);
  }
  function restoreView() {
    const saved = readView();
    scrollPositions = saved.scroll;
    route = saved.view.route || 'dashboard';
    categoryFilter = state.categories.some(
      (c) => c.id === saved.view.categoryFilter,
    )
      ? saved.view.categoryFilter!
      : 'all';
    categoryTab = saved.view.categoryTab || 'websites';
    settingsTab = saved.view.settingsTab || 'appearance';
    autoTab = saved.view.autoTab || 'today';
    search = saved.view.search || '';
    sortMode = (saved.view.sortMode || 'manual') as SortMode;
    viewReady = true;
  }
  function saved() {
    saveStatus = 'saved';
    saveError = '';
  }
  function failedSave(error: unknown) {
    saveStatus = 'error';
    saveError = String(error);
  }
  function updateDuration(text: string) {
    customDuration = text;
    duration = parseDuration(text) ?? NaN;
  }
  function editElement(entry: ElementEntry) {
    selectedKeys = [entry.key];
    selectionAnchor = entry.key;
    if (entry.kind === 'site')
      openSite(state.sites.find((s) => s.id === entry.id));
    else openApplication(state.apps.find((a) => a.id === entry.id));
  }
  async function copyAddress(entry: ElementEntry) {
    rowMenu = null;
    try {
      await storage.copyElementAddress(entry.key, entry.address);
      notify(
        entry.kind === 'site'
          ? 'Website address copied to clipboard.'
          : 'Application path copied to clipboard.',
      );
    } catch (e) {
      notify(`Could not copy: ${String(e)}`);
    }
  }
  async function revealApp(entry: ElementEntry) {
    rowMenu = null;
    try {
      await storage.revealApplication(entry.id);
    } catch (e) {
      notify(String(e));
    }
  }
  function elementEnds(entry: ElementEntry) {
    const manual = sessions
      .filter((s) =>
        entry.kind === 'site'
          ? s.domains.includes(entry.address)
          : s.appPaths?.includes(entry.address),
      )
      .map((s) => s.endsAt);
    const scheduled = activeSchedules
      .filter((schedule) =>
        entry.kind === 'site'
          ? state.sites.some(
              (s) =>
                s.domain === entry.address &&
                scheduledSites(state, schedule).some((x) => x.id === s.id),
            )
          : state.apps.some(
              (a) =>
                a.path === entry.address &&
                scheduledApps(state, schedule).some((x) => x.id === a.id),
            ),
      )
      .map((s) => scheduleOccurrenceEnd(s, new Date(now)));
    return Math.max(0, ...manual, ...scheduled);
  }
  onMount(() => {
    const previousRestoration = history.scrollRestoration;
    history.scrollRestoration = 'manual';
    const query = matchMedia('(prefers-color-scheme: dark)');
    systemDark = query.matches;
    const themeChange = () => (systemDark = query.matches);
    query.addEventListener('change', themeChange);
    storage
      .loadState()
      .then((s) => {
        state = s;
        guideOpen =
          !s.settings.experience.onboardingDismissed && !(s.revision || 0);
        loaded = true;
        restoreView();
      })
      .catch((e) => {
        notify(String(e));
        failedSave(e);
        loaded = true;
        restoreView();
      });
    const interval = setInterval(async () => {
      now = Date.now();
      if (backendDirty && !busy) {
        backendDirty = false;
        try {
          state = await storage.loadState();
        } catch (e) {
          notify(String(e));
        }
      }
      if (state.sessions.some((s) => s.endsAt <= now)) {
        try {
          state = await storage.loadState();
          notify('Session complete. A little more room for what matters.');
        } catch (e) {
          notify(String(e));
        }
      }
    }, 1000);
    const checkBridge = async () => {
      try {
        const bridge = await storage.bridgeStatus();
        bridgeDetails = bridge;
        bridgeConnected = bridge.connected;
        if (storage.desktop)
          lastProtectionTest = await storage.protectionTestStatus();
        bridgeError = bridge.error || '';
        if (storage.desktop) runtime = await storage.runtimeStatus();
        if (storage.desktop) guard = await storage.networkGuardStatus();
      } catch {
        bridgeConnected = false;
      }
    };
    checkBridge();
    const bridgeInterval = setInterval(checkBridge, 4000);
    const unlockListener = storage.desktop
      ? listen('show-unlock', () => {
          if (sessions.length) {
            route = 'dashboard';
            if (sessions.length === 1) openUnlock(sessions[0].id);
          } else route = 'schedules';
        })
      : Promise.resolve(() => {});
    const warningListener = storage.desktop
      ? listen<string>('review-schedule', (e) => reviewSchedule(e.payload))
      : Promise.resolve(() => {});
    const stateListener = storage.desktop
      ? listen('state-updated', () => (backendDirty = true))
      : Promise.resolve(() => {});
    return () => {
      persistView();
      clearTimeout(viewSaveTimer);
      history.scrollRestoration = previousRestoration;
      clearInterval(interval);
      clearInterval(bridgeInterval);
      clearTimeout(toastTimer);
      query.removeEventListener('change', themeChange);
      unlockListener.then((unlisten) => unlisten());
      stateListener.then((unlisten) => unlisten());
      warningListener.then((unlisten) => unlisten());
    };
  });

  function notify(message: string) {
    toast = message;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (toast = ''), 4500);
  }
  async function change(
    fn: (next: AppState) => void,
    message = '',
    record = true,
  ) {
    if (busy) return false;
    const before = structuredClone(state),
      next = structuredClone(state);
    try {
      fn(next);
      pruneScheduleTargets(next);
      reconcileElementOrder(next);
      inheritActiveCategories(before, next);
    } catch (e) {
      notify((e as Error).message);
      return false;
    }
    const protectionError = checkProtection(next);
    if (protectionError) {
      notify(protectionError);
      return false;
    }
    const afterBlocked = blockedDomains(next);
    for (const domain of state.settings.testMode
      ? sessions.flatMap((s) => s.domains)
      : blocked)
      if (!afterBlocked.has(domain)) {
        notify(
          'This website is protected. Finish Lights Out before changing it.',
        );
        return false;
      }
    for (const path of state.settings.testMode
      ? sessions.flatMap((s) => s.appPaths || [])
      : blockedApps)
      if (!blockedAppPaths(next).has(path)) {
        notify('This application is protected until Lights Out ends.');
        return false;
      }
    busy = true;
    saveStatus = 'saving';
    state = next;
    try {
      state = await storage.saveState(next);
      saved();
      if (record) {
        undoStack = [...undoStack.slice(-39), before];
        redoStack = [];
      }
      if (message) notify(message);
      return true;
    } catch (e) {
      state = before;
      failedSave(e);
      if (String(e).includes('companion')) {
        try {
          state = await storage.loadState();
        } catch {}
      }
      notify(String(e));
      return false;
    } finally {
      busy = false;
    }
  }
  function checkProtection(next: AppState): string | null {
    for (const id of new Set(
      state.categories.flatMap((c) => (c.plugins || []).map((p) => p.pluginId)),
    ))
      if (
        pluginLocked(state, id, now) &&
        JSON.stringify(state.settings.pluginSettings[id]) !==
          JSON.stringify(next.settings.pluginSettings[id])
      )
        return 'Global plugin settings stay protected until assigned category locks end.';
    if (
      protectedNow &&
      JSON.stringify(next.settings.ruleDefaults) !==
        JSON.stringify(state.settings.ruleDefaults)
    )
      return 'Default matching rules stay protected while regular Lights Out is active.';
    for (const old of state.apps) {
      if (
        !state.settings.testMode &&
        activeSchedules.some((schedule) =>
          scheduledApps(state, schedule).some((x) => x.id === old.id),
        ) &&
        !next.apps.some(
          (app) =>
            app.id === old.id &&
            app.path === old.path &&
            !!app.categoryDisabled === !!old.categoryDisabled &&
            app.categoryId === old.categoryId,
        )
      )
        return 'An active schedule keeps this application in its protected category until its end time.';
    }
    for (const old of state.sites)
      if (
        !state.settings.testMode &&
        activeSchedules.some((schedule) =>
          scheduledSites(state, schedule).some((x) => x.id === old.id),
        )
      ) {
        const nextSite = next.sites.find((n) => n.id === old.id);
        if (
          !nextSite ||
          nextSite.domain !== old.domain ||
          nextSite.categoryId !== old.categoryId ||
          !!nextSite.categoryDisabled !== !!old.categoryDisabled ||
          JSON.stringify(nextSite.paths || []) !==
            JSON.stringify(old.paths || []) ||
          JSON.stringify(nextSite.exceptions || []) !==
            JSON.stringify(old.exceptions || [])
        )
          return 'An active schedule keeps this website and its paths protected until its end time.';
      }
    for (const old of state.sites)
      if (categoryPolicyLocked(state, old.categoryId, now)) {
        const updated = next.sites.find((x) => x.id === old.id);
        if (
          updated &&
          (JSON.stringify(updated.paths || []) !==
            JSON.stringify(old.paths || []) ||
            JSON.stringify(updated.exceptions || []) !==
              JSON.stringify(old.exceptions || []))
        )
          return 'Configure paths and exceptions before this category locks.';
      }
    for (const c of state.categories) {
      if (
        categoryPolicyLocked(state, c.id, now) &&
        (!next.categories.some((x) => x.id === c.id) ||
          JSON.stringify(
            next.categories.find((x) => x.id === c.id)?.plugins || [],
          ) !== JSON.stringify(c.plugins || []) ||
          JSON.stringify(categoryPolicy(next, c.id)) !==
            JSON.stringify(categoryPolicy(state, c.id)))
      )
        return "This category's filtering and protection stay locked until its timers and schedules end.";
    }
    if (
      (sessions.some((s) => !s.testMode) ||
        (!state.settings.testMode &&
          activeSchedules.some((s) =>
            scheduleCategoryIds(state, s).some(
              (id) => categoryPolicy(state, id).strictNetworkGuard,
            ),
          ))) &&
      next.settings.testMode !== state.settings.testMode
    )
      return 'Test mode stays locked during active Lights Out.';
    for (const schedule of state.settings.testMode ? [] : activeSchedules)
      if (
        !next.schedules.some(
          (s) => JSON.stringify(s) === JSON.stringify(schedule),
        )
      )
        return 'An active schedule stays locked until its end time.';
    return null;
  }
  async function undo(redo = false) {
    const stack = redo ? redoStack : undoStack;
    if (!stack.length || busy) return;
    const target = structuredClone(stack[stack.length - 1]);
    const current = structuredClone(state);
    target.session = null;
    target.sessions = state.sessions;
    target.history = state.history;
    target.revision = state.revision;
    target.settings = {
      ...target.settings,
      experience: state.settings.experience,
      theme: state.settings.theme,
      accent: state.settings.accent,
      savedAccents: state.settings.savedAccents,
      durationPresets: state.settings.durationPresets,
      durationUsage: state.settings.durationUsage,
      websiteIcons: state.settings.websiteIcons,
      websiteFavicons: state.settings.websiteFavicons,
      completionChime: state.settings.completionChime,
      appBlockSound: state.settings.appBlockSound,
    };
    const protectionError = checkProtection(target);
    if (protectionError) {
      notify(protectionError);
      return;
    }
    for (const domain of state.settings.testMode
      ? sessions.flatMap((s) => s.domains)
      : blocked)
      if (!blockedDomains(target).has(domain)) {
        notify('That change is protected until Lights Out ends.');
        return;
      }
    busy = true;
    saveStatus = 'saving';
    try {
      state = await storage.saveState(target);
      saved();
      if (redo) {
        redoStack = redoStack.slice(0, -1);
        undoStack = [...undoStack, current];
      } else {
        undoStack = undoStack.slice(0, -1);
        redoStack = [...redoStack, current];
      }
      if (!state.categories.some((c) => c.id === categoryFilter))
        categoryFilter = 'all';
      notify(redo ? 'Change redone' : 'Change undone');
    } catch (e) {
      failedSave(e);
      notify(String(e));
    } finally {
      busy = false;
    }
  }
  function selectElement(event: MouseEvent, key: string) {
    if (event.shiftKey) {
      const range = selectRange(
        filteredElements.map((e) => e.key),
        selectionAnchor,
        key,
      );
      selectedKeys =
        event.ctrlKey || event.metaKey
          ? [...new Set([...visibleSelection, ...range])]
          : range;
      selectionAnchor ??= key;
    } else if (event.ctrlKey || event.metaKey) {
      selectedKeys = visibleSelection.includes(key)
        ? visibleSelection.filter((k) => k !== key)
        : [...visibleSelection, key];
      selectionAnchor = key;
    } else {
      selectedKeys =
        visibleSelection.length === 1 && visibleSelection[0] === key
          ? []
          : [key];
      selectionAnchor = key;
    }
  }
  function actionKeys(key: string) {
    if (!visibleSelection.includes(key)) {
      selectedKeys = [key];
      selectionAnchor = key;
    }
    return visibleSelection.includes(key) ? [...visibleSelection] : [key];
  }
  function handleKey(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      event.preventDefault();
      if (modal) {
        closeModal();
        return;
      }
      if (rowMenu) {
        rowMenu = null;
        return;
      }
      if (search) {
        search = '';
        selectedKeys = [];
        selectionAnchor = null;
        return;
      }
      selectedKeys = [];
      selectionAnchor = null;
      return;
    }
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'n') {
      event.preventDefault();
      if (!modal) openSite();
      return;
    }
    const target = event.target as HTMLElement;
    if (
      target.closest('input, textarea, select, [contenteditable="true"]') ||
      modal
    )
      return;
    if (event.ctrlKey || event.metaKey) {
      const key = event.key.toLowerCase();
      if (key === '1') {
        event.preventDefault();
        showDashboard();
      }
      if (key === 'z') {
        event.preventDefault();
        undo(event.shiftKey);
      }
      if (key === 'y') {
        event.preventDefault();
        undo(true);
      }
      if (route === 'dashboard' && categoryTab === 'websites') {
        if (key === 'a') {
          event.preventDefault();
          selectedKeys = filteredElements.map((e) => e.key);
          selectionAnchor = selectedKeys[0] || null;
        }
        if ((key === 'c' || key === 'x') && visibleSelection.length) {
          event.preventDefault();
          copyElements(visibleSelection, key === 'x');
        }
        if (key === 'v' && clipboard) {
          event.preventDefault();
          pasteElements();
        }
      }
      if (key === 'k') {
        event.preventDefault();
        document.querySelector<HTMLInputElement>('#site-search')?.focus();
      }
    }
    if (
      (event.key === 'Delete' || event.key === 'Backspace') &&
      route === 'dashboard' &&
      categoryTab === 'websites' &&
      visibleSelection.length
    ) {
      event.preventDefault();
      removeElements(visibleSelection);
    }
  }
  function copyElements(keys: string[], cut = false) {
    const items = keys
      .map((key) => elementData(state, key))
      .filter((e): e is ElementData => !!e);
    if (!items.length) return;
    clipboard = { items: structuredClone(items), cut };
    rowMenu = null;
    notify(
      `${items.length === 1 ? items[0].item.name : `${items.length} elements`} ${cut ? 'cut' : 'copied'}. Choose a category and press Ctrl+V.`,
    );
  }
  async function pasteElements(targetCategory = categoryFilter) {
    if (!clipboard) return;
    if (targetCategory === 'all') {
      notify('Choose a category in the sidebar to paste here.');
      return;
    }
    const { items, cut } = clipboard;
    const saved = await change(
      (s) => {
        transferElements(s, items, targetCategory, !cut);
      },
      `${items.length} ${items.length === 1 ? 'element' : 'elements'} ${cut ? 'moved' : 'pasted'}`,
    );
    if (saved && cut) clipboard = null;
  }
  async function removeElements(keys: string[]) {
    const saved = await change(
      (s) => {
        s.sites = s.sites.filter((x) => !keys.includes(`site:${x.id}`));
        s.apps = s.apps.filter((x) => !keys.includes(`app:${x.id}`));
      },
      `${keys.length} ${keys.length === 1 ? 'element' : 'elements'} removed. Ctrl+Z to undo.`,
    );
    if (saved) selectedKeys = selectedKeys.filter((key) => !keys.includes(key));
    rowMenu = null;
  }
  function toggleElement(entry: ElementEntry) {
    if (categoryFilter === 'all') {
      toggleOverviewElements([entry]);
      return;
    }
    change((s) => {
      const data = elementData(s, entry.key);
      if (data) data.item.enabled = !data.item.enabled;
    });
  }
  async function toggleCategoryMembership(entry: ElementEntry) {
    rowMenu = null;
    const saved = await change((s) => {
      const data = elementData(s, entry.key);
      if (data) data.item.categoryDisabled = !data.item.categoryDisabled;
    }, entry.categoryDisabled
      ? `${entry.name} activated in its category.`
      : `${entry.name} deactivated in its category. Existing timers finish as planned.`);
    if (saved) {
      const next = new Set(overviewSelection);
      next.delete(entry.key);
      overviewSelection = next;
    }
  }
  function toggleOverviewElements(entries: ElementEntry[]) {
    entries = entries.filter((entry) => !entry.categoryDisabled);
    const next = new Set(overviewSelection);
    const selected = entries.some((e) => next.has(e.key));
    for (const entry of entries) {
      if (selected) next.delete(entry.key);
      else next.add(entry.key);
    }
    overviewSelection = next;
  }
  function startDrag(event: DragEvent, key: string) {
    draggedKeys = visibleSelection.includes(key)
      ? [...visibleSelection]
      : [key];
    draggedId = key;
    dragPreviewKey = '';
    event.dataTransfer?.setData('text/plain', key);
    if (event.dataTransfer) event.dataTransfer.effectAllowed = 'copyMove';
    dragFeedback = `Moving ${draggedKeys.length} elements · hold Ctrl to copy`;
  }
  function dropElement(
    event: DragEvent,
    targetCategory: string,
    beforeKey?: string,
  ) {
    event.preventDefault();
    event.stopPropagation();
    dragOver = '';
    dragFeedback = '';
    if (beforeKey && sortMode !== 'manual') {
      notify('Switch to Manual order to rearrange rows.');
      return;
    }
    let key = event.dataTransfer?.getData('text/plain') || draggedId;
    // Accept the previous single-website payload too.
    if (!elementData(state, key) && state.sites.some((s) => s.id === key))
      key = `site:${key}`;
    const keys = draggedKeys.includes(key) ? draggedKeys : [key];
    if (!elementData(state, key) || (beforeKey && keys.includes(beforeKey)))
      return;
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    const after = !!beforeKey && event.clientY >= rect.top + rect.height / 2;
    const copy = event.ctrlKey || event.metaKey;
    const source = keys
      .map((k) => elementData(state, k))
      .filter((e): e is ElementData => !!e);
    change(
      (s) => {
        transferElements(s, source, targetCategory, copy, beforeKey, after);
      },
      copy ? 'Elements copied' : 'Elements moved',
    );
    draggedId = '';
    draggedKeys = [];
  }
  function moveElements(keys: string[], categoryId: string) {
    change((s) => {
      transferElements(
        s,
        keys.map((key) => elementData(s, key)!).filter(Boolean),
        categoryId,
        false,
      );
    }, 'Elements moved');
    rowMenu = null;
  }
  function openSite(site?: Site) {
    sitePathsText = (site?.paths || []).join('\n');
    siteExceptionsText = (site?.exceptions || []).join('\n');
    siteCustomIcon = site?.customIcon || 'globe';
    editingId = site?.id || '';
    siteName = site?.name || '';
    siteDomain = site?.domain || '';
    siteCategory =
      site?.categoryId ||
      (categoryFilter !== 'all'
        ? categoryFilter
        : state.categories[0]?.id || '');
    formError = '';
    rowMenu = null;
    modal = 'site';
  }
  async function submitSite(event: SubmitEvent) {
    event.preventDefault();
    formError = '';
    try {
      const domain = normalizeDomain(siteDomain);
      if (!siteCategory) throw new Error('Create a category first.');
      if (
        state.sites.some(
          (s) =>
            s.domain === domain &&
            s.categoryId === siteCategory &&
            s.id !== editingId,
        )
      )
        throw new Error('This website is already in that category.');
      const site: Site = {
        ...state.sites.find((s) => s.id === editingId),
        customIcon: siteCustomIcon,
        id: editingId || uid(),
        createdAt: editingId
          ? state.sites.find((x) => x.id === editingId)?.createdAt || 0
          : Date.now(),
        name:
          siteName.trim() ||
          (siteAddressParts(domain)?.local
            ? domain
            : domain.split('.')[0].replace(/^./, (c) => c.toUpperCase())),
        domain,
        paths: parsePaths(sitePathsText),
        exceptions: parsePaths(siteExceptionsText),
        categoryId: siteCategory,
        enabled: editingId
          ? state.sites.find((s) => s.id === editingId)!.enabled
          : true,
      };
      const saved = await change(
        (s) => {
          if (editingId)
            s.sites = s.sites.map((x) => (x.id === editingId ? site : x));
          else s.sites.push(site);
        },
        editingId ? 'Website updated' : `${site.name} added to your space`,
      );
      if (saved) closeModal();
    } catch (e) {
      formError = (e as Error).message;
    }
  }
  function openCategory(category?: Category) {
    iconSearch = '';
    editingId = category?.id || '';
    categoryName = category?.name || '';
    categoryColor = category?.color || accents[1];
    categoryIcon = category?.icon || 'social';
    formError = '';
    modal = 'category';
  }
  async function submitCategory(event: SubmitEvent) {
    event.preventDefault();
    if (!/^#[\da-f]{6}$/i.test(categoryColor)) {
      formError = 'Choose a six-digit hex color, like #a78bfa.';
      return;
    }
    const name = categoryName.trim();
    if (!name) {
      formError = 'Give your category a name.';
      return;
    }
    if (
      state.categories.some(
        (c) =>
          c.name.toLowerCase() === name.toLowerCase() && c.id !== editingId,
      )
    ) {
      formError = 'There is already a category with that name.';
      return;
    }
    const category: Category = {
      ...(state.categories.find((c) => c.id === editingId) || {
        policy: structuredClone(categoryPolicy(state, '')),
      }),
      id: editingId || uid(),
      name,
      color: categoryColor,
      icon: categoryIcon,
    };
    const saved = await change((s) => {
      if (editingId)
        s.categories = s.categories.map((c) =>
          c.id === editingId ? category : c,
        );
      else s.categories.push(category);
    }, 'Category saved');
    if (saved) closeModal();
  }
  async function deleteCategory() {
    const id = editingId;
    if (
      state.sites.some((s) => s.categoryId === id) ||
      state.apps.some((a) => a.categoryId === id)
    ) {
      formError =
        'Move or remove the websites and applications in this category first.';
      return;
    }
    const saved = await change((s) => {
      s.categories = s.categories.filter((c) => c.id !== id);
      s.profiles = s.profiles
        .map((p) => ({
          ...p,
          entries: p.entries.filter((e) => e.categoryId !== id),
        }))
        .filter((p) => p.entries.length);
    }, 'Category removed');
    if (!saved) return;
    categoryFilter = 'all';
    closeModal();
  }
  function openSchedule(schedule?: Schedule) {
    editingId = schedule?.id || '';
    scheduleMode = schedule?.mode || 'block';
    scheduleAllDay = !!schedule?.allDay;
    scheduleHasExpiry = !!schedule?.activeUntil;
    scheduleExpiry = localDateTime(schedule?.activeUntil || Date.now() + 86400000);
    scheduleTarget = schedule?.siteIds?.length
      ? 'site'
      : schedule?.appIds?.length
        ? 'app'
        : 'category';
    scheduleSites = [...(schedule?.siteIds || [])];
    scheduleApps = [...(schedule?.appIds || [])];
    scheduleProfile = state.profiles[0]?.id || '';
    scheduleWhen = schedule ? 'at' : 'after';
    scheduleDelay = '1h';
    scheduleDate = localDateTime(schedule?.startsAt || Date.now() + 3600000);
    scheduleDuration = String(
      schedule?.startsAt && schedule?.endsAt
        ? (schedule.endsAt - schedule.startsAt) / 60000
        : 20,
    );
    scheduleName = schedule?.name || '';
    scheduleStart = schedule?.start || '09:00';
    scheduleEnd = schedule?.end || '12:00';
    scheduleDays = [...(schedule?.days || [1, 2, 3, 4, 5])];
    scheduleCategories = [
      ...(schedule?.categoryIds ||
        (currentCategory
          ? [currentCategory.id]
          : state.categories.map((c) => c.id))),
    ];
    formError = '';
    modal = 'schedule';
  }
  function planProfile(id: string) {
    openSchedule();
    scheduleMode = 'once';
    scheduleTarget = 'profile';
    scheduleProfile = id;
    scheduleName = state.profiles.find((p) => p.id === id)?.name || '';
  }
  async function submitSchedule(event: SubmitEvent) {
    event.preventDefault();
    try {
      const base: Schedule = {
        id: editingId || uid(),
        name:
          scheduleName.trim() ||
          (scheduleMode === 'allow'
            ? 'Available hours'
            : scheduleMode === 'once'
              ? 'Planned focus'
              : 'Focus hours'),
        mode: scheduleMode,
        start: scheduleStart,
        end: scheduleEnd,
        days: [...scheduleDays],
        categoryIds:
          scheduleTarget === 'category' ? [...scheduleCategories] : [],
        siteIds: scheduleTarget === 'site' ? [...scheduleSites] : [],
        appIds: scheduleTarget === 'app' ? [...scheduleApps] : [],
        enabled: true,
        allDay: scheduleMode !== 'once' && scheduleAllDay,
        activeUntil: scheduleHasExpiry ? new Date(scheduleExpiry).getTime() : 0,
      };
      if (scheduleHasExpiry && (!Number.isFinite(base.activeUntil) || base.activeUntil! <= Date.now()))
        throw Error('Choose a deactivation date and time in the future.');
      if (scheduleMode === 'once') {
        const delay = parseDuration(scheduleDelay),
          minutes = parseDuration(scheduleDuration);
        if (scheduleWhen === 'after' && !delay)
          throw Error('Enter a delay from 1 to 1,440 minutes, such as 1h.');
        const startsAt =
          scheduleWhen === 'after'
            ? Date.now() + delay! * 60000
            : new Date(scheduleDate).getTime();
        if (
          !Number.isFinite(startsAt) ||
          (startsAt <= Date.now() &&
            !(
              editingId &&
              state.settings.testMode &&
              startsAt + (minutes || 20) * 60000 > Date.now()
            ))
        )
          throw Error('Choose a start time in the future.');
        if (scheduleTarget !== 'profile' && !minutes)
          throw Error('Enter a duration from 1 to 1,440 minutes.');
        if (base.activeUntil && base.activeUntil <= startsAt)
          throw Error('The deactivation time must be after the planned start.');
        await proposeSchedules(
          planOnce(
            state,
            base,
            startsAt,
            minutes || 20,
            scheduleTarget === 'profile' ? scheduleProfile : undefined,
          ),
        );
      } else {
        if (!scheduleDays.length || (!scheduleAllDay && scheduleStart === scheduleEnd))
          throw Error(
            'Choose at least one day, and use different times or choose All day.',
          );
        if (
          !base.categoryIds.length &&
          !base.siteIds?.length &&
          !base.appIds?.length
        )
          throw Error('Choose at least one target.');
        await proposeSchedules([base]);
      }
    } catch (error) {
      formError = String(error instanceof Error ? error.message : error);
    }
  }
  function openTimer(
    kind: 'category' | 'site' | 'app',
    id: string,
    label: string,
  ) {
    timerTarget = { kind, id, label };
    duration =
      (kind === 'category'
        ? state.categories.find((c) => c.id === id)?.durationMinutes
        : kind === 'app'
          ? state.apps.find((a) => a.id === id)?.durationMinutes
          : state.sites.find((s) => s.id === id)?.durationMinutes) || 25;
    customDuration = String(duration);
    rowMenu = null;
    timerMode = 'duration';
    timerClock = localDateTime(Date.now() + duration * 60000).slice(-5);
    timerDelay = '1h';
    timerDeadline = undefined;
    formError = '';
    modal = 'timer';
  }
  function openSelectionTimer() {
    const ids = startCategories.map((c) => c.id);
    if (!ids.length) {
      notify('Select a category first.');
      return;
    }
    timerTarget = {
      kind: 'selection',
      id: 'selection',
      label:
        ids.length === 1
          ? state.categories.find((c) => c.id === ids[0])!.name
          : 'Selected categories',
      categoryIds: ids,
    };
    timerMode = 'duration';
    timerClock = localDateTime(Date.now() + duration * 60000).slice(-5);
    timerDelay = '1h';
    formError = '';
    modal = 'timer';
  }
  function currentAction(): FocusAction {
    return {
      id: uid(),
      label: timerTarget?.label || 'Selected categories',
      categoryIds:
        timerTarget?.kind === 'selection'
          ? timerTarget.categoryIds || []
          : timerTarget?.kind === 'category'
            ? [timerTarget.id]
            : !timerTarget
              ? startCategories.map((c) => c.id)
              : [],
      siteIds:
        timerTarget?.kind === 'site'
          ? [timerTarget.id]
          : timerTarget?.siteIds || [],
      appIds:
        timerTarget?.kind === 'app'
          ? [timerTarget.id]
          : timerTarget?.appIds || [],
      mode: timerTarget ? timerMode : 'duration',
      durationMinutes: Number.isInteger(duration) ? duration : 25,
      clock: timerClock,
      delayMinutes: parseDuration(timerDelay) || 60,
    };
  }
  async function pinAction(action = currentAction()) {
    await change(
      (s) => {
        if (
          !s.settings.experience.pins.some(
            (a) => recipeKey(a) === recipeKey(action),
          )
        )
          s.settings.experience.pins = [
            ...s.settings.experience.pins,
            { ...action, id: uid() },
          ].slice(-30);
      },
      'Shortcut pinned',
      false,
    );
  }
  async function rememberAction(action: FocusAction) {
    const wasBusy = busy;
    busy = true;
    const next = structuredClone(state);
    next.settings.experience.recents = [
      action,
      ...next.settings.experience.recents.filter(
        (a) => recipeKey(a) !== recipeKey(action),
      ),
    ].slice(0, 12);
    try {
      state = await storage.saveState(next);
    } catch (e) {
      notify(`Timer started, but the recent setup could not be saved: ${e}`);
    } finally {
      busy = wasBusy;
    }
  }
  async function runAction(action: FocusAction) {
    if (action.profileId) {
      const p =
        state.profiles.find((p) => p.id === action.profileId) ||
        (action.profileEntries
          ? {
              id: action.profileId,
              name: action.label,
              icon: 'layers',
              color: state.settings.accent,
              entries: action.profileEntries,
            }
          : undefined);
      if (!p) {
        notify('This profile was removed. Unpin this shortcut.');
        return;
      }
      route = 'profiles';
      profileToStart = action.profileId;
      profileStartRecipe = action.profileEntries
        ? { ...p, name: action.label, entries: action.profileEntries }
        : undefined;
      return;
    }
    if (
      action.categoryIds.some(
        (id) => !state.categories.some((c) => c.id === id),
      ) ||
      action.siteIds.some((id) => !state.sites.some((s) => s.id === id)) ||
      action.appIds.some((id) => !state.apps.some((a) => a.id === id))
    ) {
      notify('A shortcut target was removed. Update or unpin it.');
      return;
    }
    timerTarget = {
      kind: 'selection',
      id: action.id,
      label: action.label,
      categoryIds: action.categoryIds,
      siteIds: action.siteIds,
      appIds: action.appIds,
    };
    duration = action.durationMinutes;
    customDuration = String(duration);
    timerMode = action.mode;
    timerClock =
      action.clock || localDateTime(Date.now() + duration * 60000).slice(-5);
    timerDelay = String(action.delayMinutes || 60);
    modal = 'timer';
    await tick();
    await startFocus();
  }
  let reviewScheduleId = '';
  async function reviewSchedule(id: string) {
    reviewScheduleId = id;
    route = 'schedules';
    autoTab = 'today';
    if (!busy) closeModal();
    await tick();
    document
      .querySelector(`[data-schedule-id="${CSS.escape(id)}"]`)
      ?.scrollIntoView({ block: 'center' });
  }
  let profileToStart = '';
  let profileStartRecipe: import('./lib/model').FocusProfile | undefined;
  function showProtection() {
    route = 'settings';
    settingsTab = 'protection';
  }
  function configurePlugin(id: string) {
    pluginToConfigure = id;
    route = 'plugins';
  }
  function inspectElement(entry: ElementEntry) {
    inspector = entry;
    modal = 'inspect';
  }
  function dragPreview(event: DragEvent, category: string, beforeKey?: string) {
    event.preventDefault();
    dragOver = category;
    if (!draggedKeys.length) return;
    if (beforeKey && sortMode !== 'manual') {
      dragFeedback = 'Switch to Manual order to rearrange rows.';
      if (event.dataTransfer) event.dataTransfer.dropEffect = 'none';
      return;
    }
    const copy = event.ctrlKey || event.metaKey;
    const key = JSON.stringify([
      category,
      beforeKey,
      copy,
      draggedKeys,
      state.revision,
    ]);
    if (key === dragPreviewKey) {
      if (event.dataTransfer)
        event.dataTransfer.dropEffect = dragPreviewValid
          ? copy
            ? 'copy'
            : 'move'
          : 'none';
      return;
    }
    dragPreviewKey = key;
    try {
      const candidate = structuredClone(state);
      transferElements(
        candidate,
        draggedKeys.map((k) => elementData(state, k)!).filter(Boolean),
        category,
        copy,
        beforeKey,
      );
      const error = checkProtection(candidate);
      if (error) throw Error(error);
      dragPreviewValid = true;
      dragFeedback = `${copy ? 'Copying' : 'Moving'} ${draggedKeys.length} element${draggedKeys.length === 1 ? '' : 's'} → ${state.categories.find((c) => c.id === category)?.name || 'Manual order'}`;
      if (event.dataTransfer)
        event.dataTransfer.dropEffect = copy ? 'copy' : 'move';
    } catch (error) {
      dragPreviewValid = false;
      dragFeedback = String(error instanceof Error ? error.message : error);
      if (event.dataTransfer) event.dataTransfer.dropEffect = 'none';
    }
  }
  async function startFocus(confirmed = false) {
    if (busy) return;
    const mode = timerTarget ? timerMode : 'duration';
    if (mode === 'until' && !confirmed)
      timerDeadline = nextClockTime(timerClock) ?? undefined;
    if (mode === 'until' && (!timerDeadline || timerDeadline <= Date.now())) {
      formError = 'Choose an end time within the next 24 hours.';
      modal = 'timer';
      return;
    }
    const minutes =
      mode === 'until'
        ? Math.max(1, Math.ceil((timerDeadline! - Date.now()) / 60000))
        : duration;
    if (!Number.isInteger(minutes) || minutes < 1 || minutes > 1440) {
      notify('Choose between 1 and 1,440 whole minutes.');
      return;
    }
    const delay = parseDuration(timerDelay);
    if (mode === 'delay' && !delay) {
      formError = 'Enter a delay from 1 to 1,440 minutes, such as 1h.';
      return;
    }
    const action = currentAction();
    const categories =
      timerTarget?.kind === 'selection'
        ? timerTarget.categoryIds || []
        : timerTarget
          ? timerTarget.kind === 'category'
            ? [timerTarget.id]
            : []
          : startCategories.map((c) => c.id);
    const sites =
      timerTarget?.kind === 'site'
        ? [timerTarget.id]
        : timerTarget?.siteIds || [];
    const apps =
      timerTarget?.kind === 'app'
        ? [timerTarget.id]
        : timerTarget?.appIds || [];
    const affectedApps = state.apps.filter(
      (a) => apps.includes(a.id) || (!a.categoryDisabled && categories.includes(a.categoryId)),
    );
    if (!categories.length && !sites.length && !apps.length) {
      notify('Choose another category or website to start a timer.');
      return;
    }
    busy = true;
    try {
      if (mode !== 'delay' && confirmed !== true) {
        pendingApps = await storage.runningApplications(affectedApps);
        if (pendingApps.length) {
          modal = 'start-apps';
          return;
        }
      }
      // Saving a plan goes through change(), which owns its own saving lock.
      busy = mode !== 'delay';
      if (mode === 'delay') {
        const base: Schedule = {
          id: uid(),
          name: timerTarget!.label,
          mode: 'once',
          enabled: true,
          categoryIds: categories,
          siteIds: sites,
          appIds: apps,
          start: '00:00',
          end: '00:01',
          days: [],
        };
        await saveSchedules(
          planOnce(state, base, Date.now() + delay! * 60000, minutes),
        );
        if (!modal) await rememberAction(action);
        return;
      }
      state = await storage.startSession(
        sites,
        minutes,
        state.settings.testMode,
        apps,
        categories,
        mode === 'until' ? timerDeadline : undefined,
      );
      await rememberAction(action);
      now = Date.now();
      customDuration = String(duration);
      modal = null;
      timerTarget = null;
      notify(
        storage.desktop
          ? 'Your timers are running. Each boundary has its own time.'
          : 'Preview timers started. Connect the desktop app and extension to block websites.',
      );
    } catch (e) {
      notify(String(e));
    } finally {
      busy = false;
    }
  }
  async function openUnlock(id: string) {
    unlockSessionId = id;
    const target = sessions.find((s) => s.id === id);
    if (!target) return;
    if (target.strictNetworkGuard && !target.testMode) {
      modal = 'strict-lock';
      return;
    }
    try {
      unlockProgress = await storage.beginUnlock(id);
      unlockPhrase = '';
      formError = '';
      modal = 'unlock';
    } catch (e) {
      notify(String(e));
    }
  }
  async function nextUnlockStep() {
    busy = true;
    try {
      unlockProgress = await storage.advanceUnlock(unlockSessionId);
    } catch (e) {
      formError = String(e);
    } finally {
      busy = false;
    }
  }
  async function endFocus() {
    busy = true;
    try {
      state = await storage.finishUnlock(unlockPhrase, unlockSessionId);
      closeModal();
      notify('Lights are back on. Come back when you are ready.');
    } catch (e) {
      formError = String(e);
    } finally {
      busy = false;
    }
  }
  async function proposeSchedule(schedule: Schedule) {
    await proposeSchedules([schedule]);
  }
  async function proposeSchedules(schedules: Schedule[]) {
    const proposed = schedules.map((s) => ({ ...s, skipUntil: 0 }));
    const active = proposed.find((s) => scheduleActive(s));
    if (active) {
      pendingSchedule = active;
      pendingScheduleBatch = proposed;
      modal = 'schedule-start';
      return;
    }
    await saveSchedules(proposed);
  }
  async function saveSchedules(schedules: Schedule[]) {
    const saved = await change((s) => {
      for (const schedule of schedules) {
        const index = s.schedules.findIndex((x) => x.id === schedule.id);
        if (index >= 0) s.schedules[index] = schedule;
        else s.schedules.push(schedule);
      }
    }, 'Your schedule is saved');
    if (saved) {
      pendingSchedule = null;
      pendingScheduleBatch = [];
      closeModal();
    }
  }
  async function decideSchedule(nextTime: boolean) {
    await saveSchedules(
      pendingScheduleBatch.map((s) => ({
        ...s,
        skipUntil: nextTime && scheduleActive(s) ? scheduleOccurrenceEnd(s) : 0,
      })),
    );
  }
  async function toggleSchedule(schedule: Schedule) {
    if (schedule.enabled)
      await change(
        (s) => (s.schedules.find((x) => x.id === schedule.id)!.enabled = false),
        'Schedule paused',
      );
    else await proposeSchedule({ ...schedule, enabled: true, skipUntil: 0 });
  }
  async function saveCustomAccent() {
    if (!customAccent || !/^#[\da-f]{6}$/i.test(customAccent)) {
      notify('Enter a six-digit hex color, like #a78bfa.');
      return;
    }
    const color = customAccent.toLowerCase();
    if (
      await change(
        (s) => {
          s.settings.savedAccents = [
            ...new Set([...s.settings.savedAccents, color]),
          ].slice(-20);
          s.settings.accent = color;
        },
        'Custom accent saved',
        false,
      )
    )
      customAccent = null;
  }
  async function saveDuration(value = parseDuration(customDuration) ?? NaN) {
    if (!Number.isInteger(value) || value < 1 || value > 1440) {
      notify('Choose a whole number from 1 to 1,440 minutes.');
      return;
    }
    if (state.settings.durationPresets.includes(value)) {
      duration = value;
      customDuration = String(value);
      notify('That duration is already saved.');
      return;
    }
    if (state.settings.durationPresets.length >= 12) {
      notify(
        'You can save 12 durations. Remove one in Settings → General first.',
      );
      return;
    }
    if (
      await change(
        (s) => s.settings.durationPresets.push(value),
        'Duration saved',
        false,
      )
    ) {
      duration = value;
      customDuration = String(value);
    }
  }
  function chooseElementType(kind: 'site' | 'app') {
    const category = modal === 'site' ? siteCategory : appCategory;
    if (kind === 'app') {
      openApplication();
      appCategory = category;
    } else {
      openSite();
      siteCategory = category;
    }
  }
  function openApplication(app?: Application) {
    editingId = app?.id || '';
    appName = app?.name || '';
    appPath = app?.path || '';
    appCategory =
      app?.categoryId ||
      (categoryFilter !== 'all'
        ? categoryFilter
        : state.categories[0]?.id || '');
    formError = '';
    rowMenu = null;
    modal = 'application';
  }
  async function browseApplication() {
    try {
      const path = await storage.pickApplication();
      if (path) {
        appPath = path;
        if (!appName)
          appName = path
            .split(/[\\/]/)
            .pop()!
            .replace(/\.exe$/i, '');
      }
    } catch (e) {
      formError = String(e);
    }
  }
  async function submitApplication(event: SubmitEvent) {
    event.preventDefault();
    const path = appPath.trim();
    if (!/^(?:[a-z]:[\\/]|\\\\).+\.exe$/i.test(path)) {
      formError = 'Choose a Windows application with an absolute .exe path.';
      return;
    }
    if (!appCategory) {
      formError = 'Create a category first.';
      return;
    }
    if (
      state.apps.some(
        (a) =>
          a.id !== editingId &&
          a.categoryId === appCategory &&
          a.path.toLowerCase() === path.toLowerCase(),
      )
    ) {
      formError = 'This application is already in that category.';
      return;
    }
    const app: Application = {
      ...state.apps.find((a) => a.id === editingId),
      id: editingId || uid(),
      createdAt: editingId
        ? state.apps.find((x) => x.id === editingId)?.createdAt || 0
        : Date.now(),
      name:
        appName.trim() ||
        path
          .split(/[\\/]/)
          .pop()!
          .replace(/\.exe$/i, ''),
      path,
      categoryId: appCategory,
      enabled: editingId
        ? state.apps.find((a) => a.id === editingId)!.enabled
        : true,
    };
    if (
      await change((s) => {
        if (editingId)
          s.apps = s.apps.map((a) => (a.id === editingId ? app : a));
        else s.apps.push(app);
      }, 'Application saved')
    )
      closeModal();
  }
  function updateFavicon(accent: string) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="18" fill="${accent}"/><path d="M23 16v24h20v8H15V16zm10 0h16v16h-8v-8h-8z" fill="${accentContrast(accent)}"/></svg>`;
    const link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (link) link.href = `data:image/svg+xml,${encodeURIComponent(svg)}`;
  }
  function closeModal() {
    modal = null;
    pendingSchedule = null;
    pendingScheduleBatch = [];
    timerTarget = null;
    formError = '';
  }
  async function updateCompanion() {
    try {
      extensionBundle = await storage.prepareExtension();
      notify(
        'Extension files updated. Your loaded managed companion reloads automatically.',
      );
    } catch (e) {
      notify(String(e));
    }
  }
  async function setupGuard() {
    try {
      await storage.installNetworkGuard();
      closeModal();
      notify(
        'Approve the Windows administrator prompt to install the network guard. Enable strict protection after its status is ready.',
      );
    } catch (e) {
      formError = String(e);
    }
  }
  function lockLabel(end: number) {
    return new Date(end).toLocaleString('en', {
      weekday:
        new Date(end).getDate() !== new Date(now).getDate()
          ? 'short'
          : undefined,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
  }
  function focusDialog(node: HTMLElement) {
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() =>
      (
        node.querySelector<HTMLElement>('input, textarea, select') || node
      ).focus(),
    );
    function trap(event: KeyboardEvent) {
      if (event.key !== 'Tab') return;
      const controls = [
        ...node.querySelectorAll<HTMLElement>(
          'button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [href]',
        ),
      ];
      const first = controls[0],
        last = controls.at(-1);
      if (
        event.shiftKey &&
        (document.activeElement === first || document.activeElement === node)
      ) {
        event.preventDefault();
        last?.focus();
      } else if (
        !event.shiftKey &&
        (document.activeElement === last || document.activeElement === node)
      ) {
        event.preventDefault();
        first?.focus();
      }
    }
    node.addEventListener('keydown', trap);
    return {
      destroy() {
        document.body.style.overflow = overflow;
        node.removeEventListener('keydown', trap);
        previous?.focus();
      },
    };
  }
  function positionRowMenu(node: HTMLElement) {
    const anchor = node.previousElementSibling as HTMLElement;
    const inset = 8;
    const gap = 4;
    function position() {
      const rect = anchor.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const viewportWidth = window.innerWidth;
      const below = viewportHeight - rect.bottom - gap - inset;
      const above = rect.top - gap - inset;
      const naturalHeight =
        node.scrollHeight + node.offsetHeight - node.clientHeight;
      const openAbove = naturalHeight > below && above > below;
      const availableHeight = Math.min(
        viewportHeight - inset * 2,
        openAbove ? above : below,
      );
      node.style.maxHeight = `${Math.max(0, availableHeight)}px`;
      const menu = node.getBoundingClientRect();
      const preferredTop = openAbove
        ? rect.top - gap - menu.height
        : rect.bottom + gap;
      const top = Math.max(
        inset,
        Math.min(preferredTop, viewportHeight - menu.height - inset),
      );
      const left = Math.max(
        inset,
        Math.min(rect.right - menu.width, viewportWidth - menu.width - inset),
      );
      node.style.top = `${top}px`;
      node.style.left = `${left}px`;
    }
    position();
    const observer = new ResizeObserver(position);
    observer.observe(node);
    observer.observe(anchor);
    window.addEventListener('resize', position);
    window.addEventListener('scroll', position, true);
    return {
      destroy() {
        observer.disconnect();
        window.removeEventListener('resize', position);
        window.removeEventListener('scroll', position, true);
      },
    };
  }
  function brandColor(domain: string) {
    return (
      (
        {
          'instagram.com': '#dc87bb',
          'x.com': '#d4d5d4',
          'reddit.com': '#ee9471',
          'tiktok.com': '#9bd6cf',
          'youtube.com': '#ee8f8c',
          'netflix.com': '#e07b86',
          'twitch.tv': '#c0a5ef',
          'amazon.com': '#e9c48b',
        } as Record<string, string>
      )[domain] || state.settings.accent
    );
  }
  function brandLetter(site: Site) {
    return (
      (
        {
          'instagram.com': '◎',
          'x.com': '𝕏',
          'reddit.com': 'r',
          'tiktok.com': '♪',
          'youtube.com': '▶',
          'netflix.com': 'N',
          'twitch.tv': '▣',
          'amazon.com': 'a',
        } as Record<string, string>
      )[site.domain] || site.name[0].toUpperCase()
    );
  }
  function showDashboard(category = 'all') {
    if (category === 'all') overviewSelection = new Set<string>();
    selectedKeys = [];
    selectionAnchor = null;
    categoryFilter = category;
    route = 'dashboard';
    categoryTab = 'websites';
    search = '';
  }
  function receiveState(next: AppState) {
    state = next;
    saved();
    undoStack = [];
    redoStack = [];
    backendDirty = false;
    if (!state.categories.some((c) => c.id === categoryFilter))
      categoryFilter = 'all';
  }
  function showCategoryRules(id: string) {
    showDashboard(id);
    categoryTab = 'rules';
  }
  async function connectExtension() {
    formError = '';
    if (!/^[a-p]{32}$/.test(extensionId.trim())) {
      formError = 'Paste the 32-letter extension ID from chrome://extensions.';
      return;
    }
    busy = true;
    try {
      const message = await storage.installBridge(extensionId.trim());
      bridgeDetails = await storage.bridgeStatus();
      notify(message);
      closeModal();
    } catch (e) {
      formError = String(e);
    } finally {
      busy = false;
    }
  }
  function openExtension() {
    extensionId = bridgeDetails.extensionIds?.at(-1) || '';
    modal = 'extension';
    formError = '';
  }
</script>

<svelte:window
  on:scroll={rememberScroll}
  on:pagehide={persistView}
  on:beforeunload={persistView}
  on:keydown={handleKey}
  on:click={() => (rowMenu = null)}
/>

<div
  class="app-shell"
  class:light={!dark}
  class:compact={state.settings.experience.density === 'compact'}
  class:high-contrast={state.settings.experience.highContrast}
  style={`--accent: ${effectiveAccent}; --on-accent:${accentContrast(effectiveAccent)};--text-scale:${state.settings.experience.textScale / 100}`}
>
  <aside class="sidebar" inert={!!modal}>
    <a
      class="brand"
      href="/"
      on:click|preventDefault={() => showDashboard()}
      aria-label="LockIN home"
      ><span class="brand-mark"><span></span><i></i></span><span
        >lock<span class="brand-in">in</span><span class="brand-period">.</span
        ></span
      ></a
    >
    <div class="workspace-label">
      <span class="tiny-dot"></span> YOUR PERSONAL SPACE
    </div>
    <nav class="main-nav" aria-label="Main navigation">
      <button
        title="Overview · Ctrl+1"
        class:active={route === 'dashboard'}
        on:click={() => showDashboard()}
        ><Icon name="grid" size={19} /><span>Overview</span><span
          class="nav-shortcut">Ctrl 1</span
        ></button
      >
      <button
        class:active={route === 'schedules'}
        on:click={() => (route = 'schedules')}
        ><Icon name="clock" size={19} /><span>Auto Lights Out</span
        >{#if state.schedules.length}<span class="nav-count"
            >{state.schedules.length}</span
          >{/if}</button
      >
      <button
        class:active={route === 'profiles'}
        on:click={() => (route = 'profiles')}
        ><Icon name="layers" size={19} /><span>Profiles</span></button
      >
      <button
        class:active={route === 'plugins'}
        on:click={() => (route = 'plugins')}
        ><Icon name="plugins" size={19} /><span>Plugins</span></button
      >
    </nav>
    <div class="nav-section-title">
      <span>YOUR CATEGORIES</span><button
        class="icon-button small"
        aria-label="Add category"
        on:click={() => openCategory()}><Icon name="plus" size={16} /></button
      >
    </div>
    <div class="category-nav">
      {#each state.categories as category (category.id)}
        <button
          class:selected={route === 'dashboard' &&
            categoryFilter === category.id}
          class:drop-target={dragOver === category.id}
          on:click={() => showDashboard(category.id)}
          on:dragover={(e) => {
            e.preventDefault();
            dragOver = category.id;
          }}
          on:dragleave={() => (dragOver = '')}
          on:drop={(e) => dropElement(e, category.id)}
          ><span class="category-dot" style={`background:${category.color}`}
          ></span><span>{category.name}</span><span class="category-count"
            >{allElements.filter((e) => e.categoryId === category.id)
              .length}</span
          ></button
        >
      {/each}
      <button class="new-category" on:click={() => openCategory()}
        ><Icon name="plus" size={16} /><span>New category</span></button
      >
    </div>
    <button
      class="extension-card"
      on:click={openExtension}
      ><span class="extension-card-icon"><Icon name="link" size={18} /></span
      ><span
        ><strong>Browser extension</strong><small
          ><span class:connected={bridgeConnected} class="status-dot"
          ></span>{bridgeConnected
            ? 'Connected & ready'
            : 'Connect your browser'}</small
        ></span
      ><Icon name="up" size={15} /></button
    >
    <nav class="bottom-nav" aria-label="Preferences">
      <button
        class:active={route === 'settings'}
        on:click={() => (route = 'settings')}
        ><Icon name="settings" size={19} /><span>Settings</span></button
      ><button on:click={() => (modal = 'help')}
        ><Icon name="help" size={19} /><span>A little help</span><span
          class="help-shortcut">?</span
        ></button
      >
    </nav>
  </aside>

  <div class="main-shell" inert={!!modal}>
    <header class="topbar">
      <div class="breadcrumbs">
        <span>Your space</span><Icon name="right" size={13} /><strong
          >{route === 'dashboard'
            ? currentCategory?.name || 'Overview'
            : route === 'schedules'
              ? 'Auto Lights Out'
              : route === 'plugins'
                ? 'Plugins'
                : route === 'profiles'
                  ? 'Profiles'
                  : 'Settings'}</strong
        >
      </div>
      <div class="topbar-right">
        <button
          class="protection-status"
          class:verified={protectionHealthy}
          aria-label="Protection status"
          title={bridgeDetails.error || 'Open Protection Center'}
          on:click={showProtection}
          ><Icon name={protectionHealthy ? 'shield' : 'link'} size={14} /><span
            >{!storage.desktop
              ? 'Preview · no enforcement'
              : protectionHealthy
                ? `Protection verified · ${bridgeDetails.browser || 'Browser'}`
                : bridgeConnected
                  ? 'Partially protected'
                  : 'Protection needs attention'}</span
          ></button
        >
        <span
          class="save-indicator"
          class:save-failed={saveStatus === 'error'}
          aria-label="Save status"
          aria-live="polite"
          title={saveStatus === 'error'
            ? `Changes were not saved: ${saveError}. Your last saved data is kept.`
            : saveStatus === 'saving'
              ? 'Writing your changes to local storage'
              : 'Your configuration is saved locally'}
          ><Icon
            name={saveStatus === 'error'
              ? 'shield'
              : saveStatus === 'saving'
                ? 'clock'
                : 'check'}
            size={12}
          />{saveStatus === 'error'
            ? 'Not saved'
            : saveStatus === 'saving'
              ? 'Saving…'
              : 'Saved'}</span
        >
        {#if storage.desktop}<button
            class="icon-button"
            aria-label="Minimize to tray"
            title="Minimize to tray"
            on:click={() =>
              storage.hideToTray().catch((e) => notify(String(e)))}
            ><Icon name="down" size={18} /></button
          >{/if}
        {#if state.settings.testMode}<span class="test-badge"
            ><Icon name="coffee" size={13} /> Test mode</span
          >{/if}<span class="local-label"
          ><span class="tiny-dot"></span>Local. Private. Yours.</span
        ><button
          class="icon-button"
          aria-label="Toggle color theme"
          on:click={() =>
            change(
              (s) => (s.settings.theme = dark ? 'light' : 'dark'),
              '',
              false,
            )}><Icon name={dark ? 'sun' : 'moon'} size={18} /></button
        >
      </div>
    </header>
    <main>
      {#if route === 'dashboard'}
        <div class="page-heading">
          <div>
            <div class="eyebrow">A LITTLE INTENTION GOES A LONG WAY</div>
            <h1>Make room for focus<span class="accent-text">.</span></h1>
            <p>Your attention is yours. Let’s keep it that way.</p>
          </div>
          <div class="date-label">
            <Icon name="calendar" size={16} />{new Date(now).toLocaleDateString(
              'en',
              { month: 'short', day: 'numeric', weekday: 'short' },
            )}
          </div>
        </div>

        {#if currentCategory}
          <section class="category-context settings-card">
            <div class="feature-heading">
              <div class="category-context-title">
                <span class="setting-icon"
                  ><Icon name={currentCategory.icon} size={25} /></span
                >
                <div>
                  <span class="eyebrow">YOUR CATEGORY</span>
                  <h2>{currentCategory.name}</h2>
                </div>
              </div>
              <div class="feature-actions">
                {#if categoryLockedUntil(state, currentCategory.id, now)}<span
                    class="subtle-badge"
                    ><Icon name="lock" size={13} />Locked until {lockLabel(
                      categoryLockedUntil(state, currentCategory.id, now)!,
                    )}</span
                  >{/if}<button
                  class="secondary-button compact"
                  on:click={() => openCategory(currentCategory)}
                  ><Icon name="edit" size={14} />Edit category</button
                >
              </div>
            </div>
            <div class="category-workspace-tabs" aria-label="Category settings">
              {#each [['websites', 'layers', 'Elements'], ['timers', 'timer', 'Timer'], ['rules', 'shield', 'Filtering & protection'], ['schedules', 'clock', 'Schedules'], ['plugins', 'plugins', 'Plugins']] as [id, icon, label]}<button
                  class:active={categoryTab === id}
                  on:click={() => (categoryTab = id)}
                  ><Icon name={icon} size={15} />{label}</button
                >{/each}
            </div>
          </section>
        {/if}
        {#if currentCategory && categoryTab === 'plugins'}
          <Plugins
            {configurePlugin}
            initialPlugin={pluginToConfigure}
            {state}
            {now}
            {change}
            {notify}
            categoryId={currentCategory.id}
            openCategory={(id) => {
              showDashboard(id);
              categoryTab = 'plugins';
            }}
          />
        {:else if currentCategory && categoryTab === 'rules'}
          <FilteringSettings
            {state}
            {protectedNow}
            desktop={storage.desktop}
            {guard}
            {now}
            {change}
            categoryId={currentCategory.id}
            showCategoryPicker={false}
            setup={() => {
              formError = '';
              modal = 'guard-setup';
            }}
          />
          <UnlockEditor
            {state}
            {now}
            {change}
            categoryId={currentCategory.id}
          />
        {:else if currentCategory && categoryTab === 'schedules'}
          <section class="settings-card">
            <div class="feature-heading">
              <div>
                <h3>Focus hours for {currentCategory.name}</h3>
                <p>
                  Category rules include all its elements. Individual rules show
                  their selected targets.
                </p>
              </div>
              <button
                class="secondary-button"
                on:click={() => {
                  openSchedule();
                  scheduleCategories = [currentCategory!.id];
                }}><Icon name="plus" size={15} />New category schedule</button
              >
            </div>
            <div class="category-schedule-list">
              {#each state.schedules.filter( (s) => scheduleCategoryIds(state, s).includes(currentCategory!.id) ) as schedule}<article
                >
                  <div>
                    <strong>{schedule.name}</strong><small
                      >{schedule.mode === 'once'
                        ? new Date(schedule.startsAt!).toLocaleString('en')
                        : `${schedule.mode === 'allow' ? 'Available only: ' : ''}${schedule.start} — ${schedule.end}`}
                      · {scheduleTargetsLabel(state, schedule)}</small
                    >
                  </div>
                  <span class="subtle-badge"
                    >{scheduleActive(schedule, new Date(now))
                      ? 'Active now'
                      : schedule.enabled
                        ? 'Scheduled'
                        : 'Paused'}</span
                  ><button
                    class="icon-button"
                    aria-label={`Edit ${schedule.name}`}
                    disabled={!state.settings.testMode &&
                      scheduleActive(schedule, new Date(now))}
                    on:click={() => openSchedule(schedule)}
                    ><Icon name="edit" size={16} /></button
                  ><button
                    class="toggle"
                    class:on={schedule.enabled}
                    role="switch"
                    aria-label={`Enable ${schedule.name}`}
                    aria-checked={schedule.enabled}
                    disabled={!state.settings.testMode &&
                      scheduleActive(schedule, new Date(now))}
                    on:click={() => toggleSchedule(schedule)}
                    ><span></span></button
                  >
                  <button
                    class="icon-button danger-icon"
                    aria-label={`Delete ${schedule.name}`}
                    disabled={!state.settings.testMode &&
                      scheduleActive(schedule, new Date(now))}
                    on:click={() =>
                      change((s) => {
                        s.schedules = s.schedules.filter(
                          (x) => x.id !== schedule.id,
                        );
                      }, 'Schedule removed')}
                    ><Icon name="trash" size={16} /></button
                  >
                </article>{:else}<p class="field-hint">
                  No schedules include this category yet.
                </p>{/each}
            </div>
          </section>
        {:else}
          {#if !currentCategory && guideOpen}<Walkthrough
              {state}
              connected={bridgeConnected}
              verified={!!lastProtectionTest?.passed}
              add={() => openSite()}
              connect={openExtension}
              test={showProtection}
              dismiss={() => {
                guideOpen = false;
                change(
                  (s) => {
                    s.settings.experience.onboardingDismissed = true;
                  },
                  '',
                  false,
                );
              }}
            />{/if}
          {#if !currentCategory}<FocusActions
              {state}
              run={runAction}
              pin={pinAction}
              remove={(id) =>
                change(
                  (s) => {
                    s.settings.experience.pins =
                      s.settings.experience.pins.filter((a) => a.id !== id);
                  },
                  'Shortcut removed',
                  false,
                )}
            />{/if}
          {#if state.settings.experience.warningMinutes && upcoming[0] && upcoming[0].start - now <= state.settings.experience.warningMinutes * 60000}<div
              class="info-banner"
              role="status"
            >
              <Icon name="clock" size={18} /><span
                ><strong>{upcoming[0].schedule.name}</strong> starts in {Math.max(
                  1,
                  Math.ceil((upcoming[0].start - now) / 60000),
                )} min.{upcoming[0].apps.length
                  ? ` ${upcoming[0].apps.length} apps will close. Save your work.`
                  : ''}</span
              ><button
                class="text-button"
                on:click={() => {
                  route = 'schedules';
                  autoTab = 'today';
                }}>Review plan</button
              >
            </div>{/if}
          <section
            class="focus-hero"
            class:session-active={effectiveLocks.length > 0}
            aria-label="Focus session"
          >
            <div class="hero-copy">
              <div class="hero-pill">
                <span class="pulse-dot"></span>YOUR TIME. YOUR BOUNDARIES.
              </div>
              <h2>
                {#if effectiveLocks.length}Your boundaries are active<span
                    class="accent-text">.</span
                  >{:else if upcoming.length}Your next quiet time is planned<span
                    class="accent-text">.</span
                  >{:else}One less distraction.<br /><span
                    >A little more you.</span
                  >{/if}
              </h2>
              <p>
                {#if effectiveLocks.length}{effectiveLocks.length} active timers and
                  schedule occurrences. Next release:
                  <strong
                    >{effectiveLocks[0].label} at {lockLabel(
                      effectiveLocks[0].end,
                    )}</strong
                  >. All current locks finish by {lockLabel(
                    Math.max(...effectiveLocks.map((x) => x.end)),
                  )}.{:else if upcoming.length}{upcoming[0].schedule.name} starts
                  at {lockLabel(upcoming[0].start)}. Your elements remain
                  available until their own locks begin.{:else}Choose a shortcut
                  or give your categories a little quiet time.{/if}
              </p>
              <div class="hero-bottom">
                <Icon name="layers" size={15} /><span
                  >{sessions.length
                    ? `${sessions.length} independent timers running`
                    : 'Choose a category below, or start your selected categories.'}</span
                >
              </div>
            </div>
            <div
              class="orb-art"
              class:hidden={effectiveLocks.length > 0}
              aria-hidden="true"
            >
              <div class="orbit orbit-one"></div>
              <div class="orbit orbit-two"></div>
              <div class="orb">
                <div class="orb-shine"></div>
                <span class="orb-logo"><span></span><i></i></span>
              </div>
              <span class="star star-one">✦</span>
            </div>
            <div class="focus-controls">
              <div class="focus-control-header">
                <span><Icon name="timer" size={16} />START CATEGORY TIMERS</span
                >
              </div>
              <div class="timer">
                {Number.isInteger(duration)
                  ? formatTime(duration * 60000)
                  : '—'}<span>minutes for each category</span>
              </div>
              <div class="duration-options" aria-label="Session duration">
                {#each durationTags as minutes}<button
                    class:chosen={duration === minutes}
                    on:click={() => {
                      duration = minutes;
                      customDuration = String(minutes);
                    }}>{minutes} min</button
                  >{/each}
                <label class="custom-duration"
                  ><input
                    type="text"
                    maxlength="24"
                    title="90m, 2h, or 1h 30m · 1–1,440 minutes"
                    aria-invalid={!Number.isInteger(duration)}
                    aria-label="Custom duration in minutes"
                    bind:value={customDuration}
                    on:input={(e) => updateDuration(e.currentTarget.value)}
                  /><span>{customDuration.match(/[a-z]/i) ? '' : 'min'}</span
                  ><button
                    type="button"
                    class="save-time-button"
                    aria-label="Save custom duration"
                    on:click={() => saveDuration()}
                    ><Icon name="plus" size={12} /></button
                  ></label
                >
              </div>
              <button
                class="lights-out-button"
                disabled={busy ||
                  !startCategories.length ||
                  !Number.isInteger(duration)}
                on:click={() => {
                  timerTarget = null;
                  timerMode = 'duration';
                  startFocus();
                }}
                ><Icon name="power" size={19} />Lights Out<Icon
                  name="right"
                  size={17}
                /></button
              >
              <button
                class="text-button"
                disabled={!startCategories.length}
                on:click={openSelectionTimer}
                ><Icon name="clock" size={14} />Duration / until a time / after
                a delay</button
              >
              <div class="focus-footnote">
                <Icon name="layers" size={12} />{startCategories.length}
                {startCategories.length === 1 ? 'category' : 'categories'}
                · all their websites & apps
              </div>
            </div>
          </section>
          {#if visibleSessions.length}
            <div class="section-heading">
              <h3>Active timers <span>{visibleSessions.length}</span></h3>
              <span class="field-hint">Each timer ends independently</span>
            </div>
            <div class="active-timers">
              {#each visibleSessions as timer (timer.id)}
                <article
                  class="active-timer"
                  data-testid="active-timer"
                  data-session-id={timer.id}
                >
                  <span class="setting-icon"
                    ><Icon
                      name={timer.categoryIds?.length
                        ? 'layers'
                        : timer.appPaths?.length
                          ? 'monitor'
                          : 'globe'}
                      size={20}
                    /></span
                  >
                  <div class="active-timer-info">
                    <strong>{timer.label || 'Focus timer'}</strong><small
                      >{timer.categoryIds?.length
                        ? 'Whole category'
                        : 'Individual target'}{timer.testMode
                        ? ' · Test mode'
                        : ''}{timer.strictNetworkGuard
                        ? ' · Strict'
                        : ''}</small
                    >
                  </div>
                  <div
                    class="active-timer-clock"
                    title={endsAtTitle(timer.endsAt)}
                  >
                    <strong>{formatTime(timer.endsAt - now)}</strong><small
                      >until {lockLabel(timer.endsAt)}</small
                    >
                  </div>
                  <button
                    class="secondary-button compact"
                    aria-label={`End ${timer.label || 'focus'} timer`}
                    on:click={() => openUnlock(timer.id)}
                    ><Icon name="lock" size={14} />{timer.testMode
                      ? 'End test session'
                      : 'End early'}</button
                  >
                  <div class="active-timer-progress">
                    <span
                      style={`width:${Math.max(0, Math.min(100, ((timer.endsAt - now) / (timer.endsAt - timer.startedAt)) * 100))}%`}
                    ></span>
                  </div>
                </article>
              {/each}
            </div>
          {/if}

          {#if !currentCategory}
            <div class="section-heading">
              <h3>Your categories <span>{state.categories.length}</span></h3>
              <button class="text-button" on:click={() => openCategory()}
                ><Icon name="plus" size={15} />New category</button
              >
            </div>
            <div class="category-cards">
              {#each state.categories as category (category.id)}{@const entries =
                  allElements.filter((e) => e.categoryId === category.id)}
                {@const selectedCount = entries.filter((e) =>
                  !e.categoryDisabled && overviewSelection.has(e.key),
                ).length}
                {@const lockedUntil = categoryLockedUntil(
                  state,
                  category.id,
                  now,
                )}
                <div
                  class="category-card"
                  class:category-selected={selectedCount > 0}
                  class:category-locked={!!lockedUntil}
                  style={`--category-color:color-mix(in srgb,${category.color} 25%,var(--accent))`}
                  role="presentation"
                  on:dragover={(e) => {
                    e.preventDefault();
                    dragPreview(e, category.id);
                  }}
                  on:dragleave={() => (dragOver = '')}
                  on:drop={(e) => dropElement(e, category.id)}
                  class:drop-target={dragOver === category.id}
                >
                  <div class="category-card-top">
                    <button
                      class="category-icon"
                      aria-label={`View ${category.name}`}
                      on:click={() => showDashboard(category.id)}
                      ><Icon name={category.icon} size={21} /></button
                    ><button
                      class="include-checkbox"
                      class:on={selectedCount > 0}
                      role="checkbox"
                      aria-checked={selectedCount > 0}
                      aria-label={`Include ${category.name} in next start`}
                      disabled={!entries.some((e) => !e.categoryDisabled)}
                      on:click={() => toggleOverviewElements(entries)}
                      ><span></span></button
                    >
                  </div>
                  <button
                    class="category-title-button"
                    on:click={() => showDashboard(category.id)}
                    ><strong>{category.name}</strong><Icon
                      name={lockedUntil ? 'lock' : 'up'}
                      size={16}
                    /></button
                  >
                  <div class="category-card-bottom">
                    <span
                      >{entries.length} elements <span class="middot">·</span>
                      {selectedCount} selected</span
                    ><button
                      class="icon-button small"
                      aria-label={`Edit ${category.name}`}
                      on:click={() => openCategory(category)}
                      ><Icon name="more" size={17} /></button
                    >
                  </div>
                  <div class="category-timer-actions">
                    <button
                      class="text-button"
                      title={lockedUntil
                        ? endsAtTitle(lockedUntil)
                        : `Start a timer for ${category.name}`}
                      aria-label={`Timer for ${category.name}`}
                      on:click={() =>
                        openTimer('category', category.id, category.name)}
                      ><Icon name="timer" size={14} />{sessions.some((s) =>
                        s.categoryIds?.includes(category.id),
                      )
                        ? 'Timer running'
                        : `${category.durationMinutes || 25} min · Start`}</button
                    ><button
                      class="icon-button small"
                      aria-label={`Protection for ${category.name}`}
                      on:click={() => {
                        showCategoryRules(category.id);
                      }}><Icon name="shield" size={14} /></button
                    >
                  </div>
                  {#if lockedUntil}<div class="category-lock-status">
                      <Icon name="lock" size={11} /><span
                        >Locked until {lockLabel(lockedUntil)}</span
                      >
                    </div>{/if}
                </div>{/each}
            </div>
          {/if}
          {#if !currentCategory || categoryTab === 'websites'}
            <div class="content-columns">
              <section class="websites-panel">
                <div class="section-heading website-heading">
                  <div>
                    <h3>
                      {currentCategory?.name || 'Your elements'}
                      <span>{filteredElements.length}</span>
                    </h3>
                    <p>
                      Websites and apps, in one place. Middle-click to activate
                      or deactivate an item in its category.
                    </p>
                  </div>
                  <button
                    class="secondary-button compact"
                    on:click={() => openSite()}
                    title="Add element · Ctrl+N"
                    ><Icon name="plus" size={16} />Add element</button
                  >
                </div>
                <div class="table-toolbar">
                  <div class="table-tabs">
                    <button
                      class:active={categoryFilter === 'all'}
                      on:click={() => (categoryFilter = 'all')}
                      >All elements</button
                    >{#if currentCategory}<button
                        class="active"
                        on:click={() => (categoryFilter = currentCategory!.id)}
                        >{currentCategory.name}</button
                      >{:else}<span class="selected-count"
                        >{overviewElements.length} included</span
                      >{/if}
                  </div>
                  <label class="sort-elements"
                    ><span class="sr-only">Sort elements</span><select
                      class="select-input"
                      aria-label="Sort elements"
                      bind:value={sortMode}
                      ><option value="manual">Manual order</option><option
                        value="name">Name</option
                      ><option value="added">Recently added</option><option
                        value="category">Category</option
                      ><option value="unlock">Next unlock</option></select
                    ></label
                  >
                  <div class="search-box">
                    <Icon name="search" size={15} /><input
                      id="site-search"
                      title="Search elements · Ctrl+K · Escape clears search"
                      aria-label="Search elements"
                      placeholder="Find a website or app..."
                      bind:value={search}
                    /><kbd>Ctrl K</kbd>
                  </div>
                </div>
                <p class="element-result-count" aria-live="polite">
                  {filteredElements.length} of {allElements.filter(
                    (e) =>
                      categoryFilter === 'all' ||
                      e.categoryId === categoryFilter,
                  ).length} elements
                </p>
                {#if visibleSelection.length}<div
                    class="element-selection-bar"
                    aria-label="Selected elements"
                  >
                    <strong>{visibleSelection.length} selected</strong>
                    <button
                      class="text-button"
                      aria-label="Copy selected elements"
                      title="Copy selected elements · Ctrl+C"
                      on:click={() => copyElements(visibleSelection)}
                      ><Icon name="copy" size={13} />Copy</button
                    >
                    <button
                      class="text-button"
                      aria-label="Cut selected elements"
                      title="Cut selected elements · Ctrl+X"
                      on:click={() => copyElements(visibleSelection, true)}
                      ><Icon name="cut" size={13} />Cut</button
                    >
                    <select
                      class="select-input"
                      aria-label="Move selected elements to category"
                      value=""
                      on:change={(e) => {
                        moveElements(visibleSelection, e.currentTarget.value);
                        e.currentTarget.value = '';
                      }}
                      ><option value="" disabled>Move to…</option
                      >{#each state.categories as c}<option value={c.id}
                          >{c.name}</option
                        >{/each}</select
                    >
                    <button
                      class="text-button"
                      aria-label="Remove selected elements"
                      title="Remove selected elements · Backspace or Delete · Ctrl+Z to undo"
                      on:click={() => removeElements(visibleSelection)}
                      ><Icon name="trash" size={13} />Remove</button
                    >
                    <button
                      class="icon-button small"
                      aria-label="Clear selection"
                      title="Clear selection · Escape"
                      on:click={() => {
                        selectedKeys = [];
                        selectionAnchor = null;
                      }}><Icon name="x" size={14} /></button
                    >
                  </div>{/if}
                {#each runtime.guardErrors as error}<p
                    class="form-error"
                    role="alert"
                  >
                    {error}
                  </p>{/each}
                <div
                  class="website-table"
                  role="presentation"
                  on:dragover|preventDefault
                  on:drop={(e) => dropElement(e, categoryFilter)}
                >
                  <div class="table-header">
                    <span>ELEMENT</span><span>CATEGORY</span><span>INCLUDE</span
                    >
                  </div>
                  {#each filteredElements as entry (entry.key)}
                    {@const included = !entry.categoryDisabled && (currentCategory
                      ? entry.enabled
                      : overviewSelection.has(entry.key))}
                    {@const category = state.categories.find(
                      (c) => c.id === entry.categoryId,
                    )}
                    {@const locked =
                      entry.kind === 'site'
                        ? blocked.has(entry.address)
                        : blockedApps.has(entry.address)}
                    {@const deadline = elementEnds(entry)}
                    {@const timers = sessions.filter((s) =>
                      entry.kind === 'site'
                        ? s.siteIds.includes(entry.id)
                        : s.appIds?.includes(entry.id),
                    )}
                    {@const reasons = lockReasons(
                      state,
                      entry,
                      now,
                    )}{@const planned = upcoming.find((x) =>
                      entry.kind === 'site'
                        ? scheduledSites(state, x.schedule).some(
                            (s) => s.id === entry.id,
                          )
                        : scheduledApps(state, x.schedule).some(
                            (a) => a.id === entry.id,
                          ),
                    )}
                    <div
                      class="website-row element-row"
                      class:application-element={entry.kind === 'app'}
                      class:row-selected={selectedKeys.includes(entry.key)}
                      class:is-cut={clipboard?.cut &&
                        clipboard.items.some(
                          (data) => elementKey(data) === entry.key,
                        )}
                      class:blocked-row={locked}
                      class:category-inactive={entry.categoryDisabled}
                      data-element-key={entry.key}
                      draggable="true"
                      role="presentation"
                      on:mousedown={(e) => { if (e.button === 1) e.preventDefault(); }}
                      on:auxclick={(e) => {
                        if (e.button === 1) {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleCategoryMembership(entry);
                        }
                      }}
                      on:contextmenu|preventDefault|stopPropagation={() =>
                        editElement(entry)}
                      on:dragstart={(e) => startDrag(e, entry.key)}
                      on:dragend={() => {
                        draggedId = '';
                        draggedKeys = [];
                        dragOver = '';
                      }}
                      on:dragover={(e) =>
                        dragPreview(e, entry.categoryId, entry.key)}
                      on:drop={(e) =>
                        dropElement(e, entry.categoryId, entry.key)}
                      animate:flip={{ duration: 220 }}
                    >
                      <div class="website-main">
                        <span class="drag-handle"
                          ><Icon name="grip" size={15} /></span
                        >
                        <button
                          class="website-select"
                          on:click={(e) => selectElement(e, entry.key)}
                          title="Select · Middle-click to activate or deactivate in category · Right-click to edit"
                          aria-label={`Select ${entry.name}`}
                          aria-pressed={selectedKeys.includes(entry.key)}
                        >
                          <span
                            class="site-avatar"
                            style={`--site-color:color-mix(in srgb,${entry.kind === 'site' ? brandColor(entry.address) : effectiveAccent} 30%,var(--accent))`}
                          >
                            {#if entry.site}<SiteIcon
                                site={entry.site}
                                style={state.settings.websiteIcons}
                                favicon={state.settings.websiteFavicons}
                              />{:else}<Icon name="monitor" size={20} />{/if}
                          </span><span class="website-name"
                            ><strong>{entry.name}{#if entry.categoryDisabled}<span class="inactive-label">Inactive in category</span>{/if}</strong><small
                              title={entry.address}>{entry.address}</small
                            ></span
                          >
                        </button>
                      </div>
                      <button
                        class="category-tag"
                        style={`--tag-color:color-mix(in srgb,${category?.color || '#999'} 25%,var(--accent))`}
                        on:click={() => showDashboard(entry.categoryId)}
                        ><span></span>{category?.name}</button
                      >
                      <div class="website-actions">
                        <button
                          class="element-state"
                          class:blocked={reasons.length > 0}
                          aria-label={`Why ${entry.name} is ${reasons.length ? 'blocked' : planned ? 'scheduled' : 'available'}`}
                          on:click={() => inspectElement(entry)}
                          title={reasons.length
                            ? 'Explain all active locks'
                            : planned
                              ? `Starts ${lockLabel(planned.start)}`
                              : 'No active lock'}
                          ><Icon
                            name={reasons.length
                              ? 'lock'
                              : planned
                                ? 'clock'
                                : included
                                  ? 'check'
                                  : 'circle'}
                            size={12}
                          />{reasons.length
                            ? 'Blocked'
                            : planned
                              ? 'Scheduled'
                              : included
                                ? 'Selected'
                                : 'Available'}</button
                        >
                        <button
                          class="site-timer-button"
                          title={deadline
                            ? endsAtTitle(deadline)
                            : `Start a timer for ${entry.name}`}
                          aria-label={`Timer for ${entry.name}`}
                          on:click={() =>
                            openTimer(entry.kind, entry.id, entry.name)}
                          ><Icon name="timer" size={14} /><span
                            >{deadline
                              ? formatTime(deadline - now)
                              : `${entry.durationMinutes || 25}m`}</span
                          ></button
                        >
                        <button
                          class="include-checkbox"
                          class:on={included}
                          role="checkbox"
                          aria-checked={included}
                          aria-label={`Include ${entry.name}`}
                          disabled={entry.categoryDisabled}
                          title={currentCategory
                            ? 'Category timers and schedules include active elements. Middle-click a row to activate or deactivate it.'
                            : 'Select this category for the next Overview start.'}
                          on:click={() => toggleElement(entry)}
                          ><Icon
                            name={included ? 'check' : 'circle'}
                            size={14}
                          /></button
                        >
                        <div class="row-menu-wrapper">
                          <button
                            class="icon-button row-menu-button"
                            aria-label={`Actions for ${entry.name}`}
                            on:click|stopPropagation={() => {
                              actionKeys(entry.key);
                              rowMenu =
                                rowMenu === entry.key ? null : entry.key;
                            }}><Icon name="more" size={17} /></button
                          >
                          {#if rowMenu === entry.key}<div
                              class="context-menu"
                              use:positionRowMenu
                              role="presentation"
                              on:click|stopPropagation
                            >
                              <button
                                title="Edit · Right-click the element"
                                on:click={() => editElement(entry)}
                                ><Icon name="edit" size={14} />Edit {entry.kind ===
                                'site'
                                  ? 'website'
                                  : 'application'}</button
                              >
                              <button
                                title="Copy elements · Ctrl+C"
                                on:click={() =>
                                  copyElements(actionKeys(entry.key))}
                                ><Icon name="copy" size={14} />Copy<span
                                  >Ctrl C</span
                                ></button
                              >
                              <button
                                title="Cut elements · Ctrl+X"
                                on:click={() =>
                                  copyElements(actionKeys(entry.key), true)}
                                ><Icon name="cut" size={14} />Cut<span
                                  >Ctrl X</span
                                ></button
                              >
                              <button
                                title="Copy plain text to the system clipboard"
                                on:click={() => copyAddress(entry)}
                                ><Icon name="copy" size={14} />{entry.kind ===
                                'site'
                                  ? 'Copy address'
                                  : 'Copy path'}</button
                              >
                              {#if entry.kind === 'app'}<button
                                  disabled={!storage.desktop}
                                  title={storage.desktop
                                    ? 'Select the executable in Explorer'
                                    : 'Available in the desktop app'}
                                  on:click={() => revealApp(entry)}
                                  ><Icon name="folder" size={14} />Reveal in
                                  Explorer</button
                                >{/if}
                              <button
                                title="Middle-click the element"
                                on:click={() => toggleCategoryMembership(entry)}
                                ><Icon name="power" size={14} />{entry.categoryDisabled ? 'Activate in category' : 'Deactivate in category'}</button
                              >
                              <div class="menu-divider"></div>
                              {#each state.categories.filter((c) => c.id !== entry.categoryId) as c}<button
                                  on:click={() =>
                                    moveElements(actionKeys(entry.key), c.id)}
                                  ><span
                                    class="category-dot"
                                    style={`background:${c.color}`}
                                  ></span>Move to {c.name}</button
                                >{/each}
                              <div class="menu-divider"></div>
                              <button
                                class="danger-text"
                                title="Remove · Backspace or Delete · Ctrl+Z to undo"
                                on:click={() =>
                                  removeElements(actionKeys(entry.key))}
                                ><Icon name="trash" size={14} />Remove</button
                              >
                            </div>{/if}
                        </div>
                      </div>
                    </div>
                  {:else}<div class="empty-list">
                      <Icon name="search" size={25} /><strong
                        >{search
                          ? 'No elements found'
                          : 'A little quiet in here'}</strong
                      >
                      <p>
                        {search
                          ? 'Try a different name, domain, or application path.'
                          : 'Add a website or application to start building your focus space.'}
                      </p>
                      <button
                        class="text-button"
                        on:click={() => (search ? (search = '') : openSite())}
                        >{search
                          ? 'Clear search'
                          : 'Add your first element'}<Icon
                          name="right"
                          size={14}
                        /></button
                      >
                    </div>{/each}
                </div>
                {#if draggedKeys.length && dragFeedback}<div
                    class="drag-feedback"
                    role="status"
                  >
                    {dragFeedback}
                  </div>{/if}
                <div class="table-footer">
                  <span
                    ><Icon name="grip" size={13} />Drag to reorder or move to a
                    category · Shift+click to select a range</span
                  >
                  <div>
                    {#if clipboard}<button
                        class="text-button"
                        title="Paste elements · Ctrl+V"
                        on:click={() => pasteElements()}
                        ><Icon name="copy" size={13} />Paste</button
                      >{/if}<button
                      class="icon-button small"
                      disabled={!undoStack.length}
                      aria-label="Undo last change"
                      title="Undo · Ctrl+Z"
                      on:click={() => undo()}
                      ><Icon name="undo" size={15} /></button
                    ><kbd>Ctrl Z</kbd>
                  </div>
                </div>
              </section>
              <aside class="right-column">
                <section class="rhythm-card">
                  <div class="card-eyebrow">
                    <Icon name="clock" size={17} /><span>ON YOUR TERMS</span
                    ><span class="mini-badge">AUTO</span>
                  </div>
                  <h3>Find your rhythm.</h3>
                  <p>
                    Let focus become part of your day.<br />Set it once. Show up
                    for yourself.
                  </p>
                  <div class="week-visual" aria-hidden="true">
                    {#each ['M', 'T', 'W', 'T', 'F', 'S', 'S'] as day, i}<div
                        class:weekend={i > 4}
                      >
                        <div
                          class="day-bar"
                          style={`--bar-height:${[66, 83, 58, 92, 74, 27, 35][i]}%`}
                        >
                          <span></span>
                        </div>
                        <span>{day}</span>
                      </div>{/each}
                  </div>
                  <div class="rhythm-caption">
                    <span class="tiny-dot"></span>{nextScheduleLabel(
                      state.schedules,
                      new Date(now),
                    )}
                  </div>
                  <button
                    class="secondary-button full-width"
                    on:click={() => {
                      route = 'schedules';
                      if (!state.schedules.length) openSchedule();
                    }}
                    ><Icon name="plus" size={16} />{state.schedules.length
                      ? 'Manage schedules'
                      : 'Create a schedule'}<Icon
                      name="right"
                      size={15}
                    /></button
                  >
                </section>
                <section class="thought-card">
                  <span class="thought-icon">✳</span>
                  <div>
                    <span>A GENTLE REMINDER</span>
                    <p>
                      You don’t need more time.<br />Just a little less
                      distraction.
                    </p>
                  </div>
                  <span class="thought-line"></span>
                </section>
                <div class="mini-stats">
                  <div>
                    <span class="stat-icon"
                      ><Icon name="timer" size={15} /></span
                    ><strong>{focusMinutes}<small>min</small></strong><span
                      >time reclaimed</span
                    >
                  </div>
                  <div>
                    <span class="stat-icon"
                      ><Icon name="checks" size={15} /></span
                    ><strong>{completedSessions}</strong><span
                      >sessions completed</span
                    >
                  </div>
                </div>
              </aside>
            </div>
            <footer class="page-footer">
              <span
                ><Icon name="shield" size={13} />Your data stays on your device.
                Always.</span
              ><span
                >A little less noise. A lot more you.<span class="footer-star"
                  >✦</span
                ></span
              >
            </footer>
          {/if}
        {/if}
        {#if !currentCategory}<FocusStats {state} {now} compact={true} />{/if}
      {:else if route === 'schedules'}
        <div class="page-heading">
          <div>
            <div class="eyebrow">BUILD A LITTLE CONSISTENCY</div>
            <h1>Focus, on autopilot<span class="accent-text">.</span></h1>
            <p>Your best hours deserve a place in your calendar.</p>
          </div>
          <button class="primary-button" on:click={() => openSchedule()}
            ><Icon name="plus" size={17} />New schedule</button
          >
        </div>
        <div class="info-banner">
          <Icon name="shield" size={22} />
          <div>
            <strong>Set the boundary. Let LockIN keep it.</strong>
            <p>
              Schedules run in your local time, even when the desktop window is
              hidden in the tray. Active items in a category are included,
              regardless of Overview toggles. Middle-click an item to deactivate it in its category. {state.settings.testMode
                ? 'Test mode: active schedules can be edited, paused, and deleted.'
                : 'Active schedules stay locked until their end time.'}
            </p>
          </div>
          <span class="timezone-label"
            >{Intl.DateTimeFormat().resolvedOptions().timeZone}</span
          >
        </div>
        <div class="category-workspace-tabs">
          <button
            class:active={autoTab === 'today'}
            on:click={() => (autoTab = 'today')}
            ><Icon name="clock" size={15} />Today & schedules</button
          ><button
            class:active={autoTab === 'backups'}
            on:click={() => (autoTab = 'backups')}
            ><Icon name="shield" size={15} />Backups & data</button
          ><button
            class:active={autoTab === 'statistics'}
            on:click={() => (autoTab = 'statistics')}
            ><Icon name="sparkles" size={15} />Statistics</button
          >
        </div>
        {#if autoTab === 'backups'}<BackupsPanel
            {state}
            {now}
            {change}
            onState={receiveState}
          />
        {:else if autoTab === 'statistics'}<FocusStats {state} {now} />
        {:else}<TodayTimeline
            {state}
            {now}
            openCategory={showDashboard}
            onEdit={openSchedule}
            onSave={proposeSchedule}
          />
          <div class="schedules-list">
            {#each state.schedules as schedule (schedule.id)}{@const active =
                scheduleActive(schedule, new Date(now))}
              <article
                class="schedule-card"
                data-schedule-id={schedule.id}
                class:review-highlight={reviewScheduleId === schedule.id}
              >
                <div class="schedule-card-icon">
                  <Icon name="clock" size={25} />
                </div>
                <div class="schedule-info">
                  <div class="schedule-title">
                    <h3>{schedule.name}</h3>
                    <span class="subtle-badge"
                      >{schedule.mode === 'allow'
                        ? 'Available only'
                        : schedule.mode === 'once'
                          ? 'One time'
                          : 'Lights Out'}</span
                    >
                    {#if active}<span class="active-badge">Active now</span
                      >{/if}
                    {#if schedule.activeUntil && schedule.activeUntil <= now}<span class="subtle-badge">Expired</span>{/if}
                    {#if schedule.skipUntil && schedule.skipUntil > now}<span
                        class="subtle-badge">This occurrence skipped</span
                      >{/if}
                  </div>
                  <p class="schedule-time">
                    {#if schedule.mode === 'once'}{new Date(
                        schedule.startsAt!,
                      ).toLocaleString('en', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}<span>—</span>{new Date(
                        Math.min(schedule.endsAt!, schedule.activeUntil || Infinity),
                      ).toLocaleTimeString('en', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}{:else if schedule.allDay}All day{:else}{schedule.start}<span>—</span
                      >{schedule.end}{/if}{#if schedule.mode !== 'once' && !schedule.allDay && schedule.start > schedule.end}<small
                        >next day</small
                      >{/if}
                  </p>
                  <div class="schedule-category-tags">
                    {#each state.categories.filter( (c) => schedule.categoryIds.includes(c.id) ) as c}<span
                        class="category-tag"
                        style={`--tag-color:color-mix(in srgb,${c.color} 25%,var(--accent))`}
                        ><span></span>{c.name}</span
                      >{/each}
                  </div>
                  {#if schedule.siteIds?.length || schedule.appIds?.length}<p
                      class="field-hint"
                    >
                      {scheduleTargetsLabel(state, schedule)}
                    </p>{/if}
                  <p class="field-hint">
                    {schedule.activeUntil && schedule.activeUntil <= now ? 'Automatically deactivated.' : active
                      ? `Blocked until ${new Date(scheduleOccurrenceEnd(schedule, new Date(now))).toLocaleString('en')}`
                      : schedule.mode === 'once'
                        ? schedule.endsAt! <= now
                          ? 'Completed'
                          : schedule.skipUntil && schedule.skipUntil > now
                            ? 'Skipped'
                            : schedule.enabled
                              ? `Starts in ${formatTime(schedule.startsAt! - now)}`
                              : 'Paused'
                        : schedule.skipUntil && schedule.skipUntil > now
                          ? 'Current blocking period skipped.'
                          : schedule.mode === 'allow' && schedule.enabled
                            ? 'Inside an allowed window. Other locks may still apply.'
                            : ''}
                  </p>
                  {#if schedule.activeUntil}<p class="field-hint">Deactivate on {new Date(schedule.activeUntil).toLocaleString('en')}</p>
                  {:else if schedule.mode !== 'once'}<p class="field-hint">Active until you deactivate it.</p>{/if}
                  {#if schedule.mode !== 'once'}
                    <div class="day-chips">
                      {#each ['S', 'M', 'T', 'W', 'T', 'F', 'S'] as day, i}<span
                          class:chosen={schedule.days.includes(i)}>{day}</span
                        >{/each}
                    </div>{/if}
                </div>
                <div class="schedule-actions">
                  <button
                    class="toggle"
                    class:on={schedule.enabled && !(schedule.activeUntil && schedule.activeUntil <= now)}
                    disabled={active && !state.settings.testMode}
                    role="switch"
                    aria-checked={!!schedule.enabled && !(schedule.activeUntil && schedule.activeUntil <= now)}
                    aria-label={`Enable ${schedule.name}`}
                    on:click={() => schedule.activeUntil && schedule.activeUntil <= now ? openSchedule(schedule) : toggleSchedule(schedule)}
                    ><span></span></button
                  ><button
                    class="icon-button"
                    aria-label={`Edit ${schedule.name}`}
                    disabled={active && !state.settings.testMode}
                    on:click={() => openSchedule(schedule)}
                    ><Icon name="edit" size={18} /></button
                  ><button
                    class="icon-button"
                    aria-label={`Delete ${schedule.name}`}
                    disabled={active && !state.settings.testMode}
                    on:click={() =>
                      change(
                        (s) =>
                          (s.schedules = s.schedules.filter(
                            (x) => x.id !== schedule.id,
                          )),
                        'Schedule removed. Ctrl+Z to undo.',
                      )}><Icon name="trash" size={18} /></button
                  >
                </div>
              </article>{:else}<div class="large-empty-state">
                <div class="empty-illustration">
                  <Icon name="clock" size={45} /><span>✦</span>
                </div>
                <span class="eyebrow">A HABIT STARTS HERE</span>
                <h2>Make space. Every day.</h2>
                <p>
                  A quiet morning. A distraction-free afternoon.<br />Choose
                  when the noise fades into the background.
                </p>
                <button class="primary-button" on:click={() => openSchedule()}
                  ><Icon name="plus" size={17} />Create your first schedule</button
                ><span class="empty-note"
                  >Daily or weekly · Multiple categories · Overnight support</span
                >
              </div>{/each}
          </div>
        {/if}
      {:else if route === 'profiles'}
        <Profiles
          onPin={(profile) =>
            pinAction({
              id: uid(),
              label: profile.name,
              profileId: profile.id,
              categoryIds: [],
              siteIds: [],
              appIds: [],
              mode: 'duration',
              durationMinutes: 25,
            })}
          startId={profileToStart}
          startRecipe={profileStartRecipe}
          onStarted={(profile) => {
            profileToStart = '';
            rememberAction({
              id: uid(),
              label: profile.name,
              profileId: profile.id,
              profileEntries: structuredClone(profile.entries),
              categoryIds: [],
              siteIds: [],
              appIds: [],
              mode: 'duration',
              durationMinutes: 25,
            });
          }}
          {state}
          {now}
          {change}
          onState={receiveState}
          {notify}
          onPlan={planProfile}
        />
      {:else if route === 'plugins'}<Plugins
          {configurePlugin}
          initialPlugin={pluginToConfigure}
          {state}
          {now}
          {change}
          {notify}
          openCategory={(id) => {
            showDashboard(id);
            categoryTab = 'plugins';
          }}
        />
      {:else if route === 'settings'}
        <div class="page-heading">
          <div>
            <div class="eyebrow">MAKE YOURSELF AT HOME</div>
            <h1>Your space, your way<span class="accent-text">.</span></h1>
            <p>A few little things that make LockIN feel like you.</p>
          </div>
        </div>
        <div class="settings-tabs">
          <button
            class:active={settingsTab === 'appearance'}
            on:click={() => (settingsTab = 'appearance')}
            ><Icon name="sun" size={17} />Appearance</button
          ><button
            class:active={settingsTab === 'general'}
            on:click={() => (settingsTab = 'general')}
            ><Icon name="settings" size={17} />General & connection</button
          ><button
            class:active={settingsTab === 'rules'}
            on:click={() => (settingsTab = 'rules')}
            ><Icon name="search" size={17} />Rules & matching</button
          >
          <button
            class:active={settingsTab === 'protection'}
            on:click={() => (settingsTab = 'protection')}
            ><Icon name="shield" size={17} />Protection Center</button
          >
          <button
            class:active={settingsTab === 'updates'}
            on:click={() => (settingsTab = 'updates')}
            ><Icon name="download" size={17} />Updates</button
          >
        </div>
        {#if settingsTab === 'appearance'}<div
            class="settings-card appearance-card"
          >
            <h3>A change of atmosphere</h3>
            <p class="muted">Choose the light that feels right.</p>
            <div class="theme-options">
              {#each [{ id: 'light', name: 'Daylight', icon: 'sun' }, { id: 'dark', name: 'After hours', icon: 'moon' }, { id: 'system', name: 'With your system', icon: 'monitor' }] as theme}<button
                  class:chosen={state.settings.theme === theme.id}
                  on:click={() =>
                    change(
                      (s) =>
                        (s.settings.theme = theme.id as
                          'light' | 'dark' | 'system'),
                      'Appearance updated',
                      false,
                    )}
                  ><div
                    class="theme-preview"
                    class:preview-light={theme.id === 'light'}
                    class:preview-system={theme.id === 'system'}
                  >
                    <div class="preview-sidebar"><i></i><i></i><i></i></div>
                    <div class="preview-content">
                      <i></i><b></b>
                      <div><i></i><i></i><i></i></div>
                    </div>
                  </div>
                  <div class="theme-label">
                    <Icon name={theme.icon} size={17} /><span>{theme.name}</span
                    ><span class="radio-dot"
                      >{#if state.settings.theme === theme.id}<Icon
                          name="check"
                          size={10}
                        />{/if}</span
                    >
                  </div></button
                >{/each}
            </div>
            <div class="settings-divider"></div>
            <h3>Readability</h3>
            <div class="feature-form-row">
              <label
                >List density<select
                  class="select-input"
                  aria-label="List density"
                  value={state.settings.experience.density}
                  on:change={(e) =>
                    change(
                      (s) => {
                        s.settings.experience.density = e.currentTarget
                          .value as 'comfortable' | 'compact';
                      },
                      'Density updated',
                      false,
                    )}
                  ><option value="comfortable">Comfortable</option><option
                    value="compact">Compact</option
                  ></select
                ></label
              ><label
                >Text size<select
                  class="select-input"
                  aria-label="Text size"
                  value={String(state.settings.experience.textScale)}
                  on:change={(e) =>
                    change(
                      (s) => {
                        s.settings.experience.textScale = Number(
                          e.currentTarget.value,
                        );
                      },
                      'Text size updated',
                      false,
                    )}
                  ><option value="100">100%</option><option value="110"
                    >110%</option
                  ><option value="125">125%</option></select
                ></label
              ><label class="plugin-checkbox"
                ><input
                  type="checkbox"
                  aria-label="Higher contrast"
                  checked={state.settings.experience.highContrast}
                  on:change={(e) =>
                    change(
                      (s) => {
                        s.settings.experience.highContrast =
                          e.currentTarget.checked;
                      },
                      'Contrast updated',
                      false,
                    )}
                />Higher contrast</label
              >
            </div>
            <div class="settings-divider"></div>
            <div class="setting-inline">
              <div>
                <h3>Your signature color</h3>
                <p class="muted">A small splash of personality.</p>
              </div>
              <div class="accent-options">
                {#each savedColors as accent}<button
                    style={`--swatch:${accent}`}
                    class:chosen={state.settings.accent === accent}
                    aria-label={`Accent color ${accent}`}
                    on:click={() => {
                      customAccent = null;
                      change(
                        (s) => (s.settings.accent = accent),
                        'A fresh little touch',
                        false,
                      );
                    }}
                    >{#if state.settings.accent === accent}<Icon
                        name="check"
                        size={19}
                      />{/if}</button
                  >{/each}<label
                  class="custom-color"
                  title="Choose a custom accent"
                  ><Icon name="plus" size={19} /><input
                    type="color"
                    aria-label="Custom accent color"
                    value={customAccent || state.settings.accent}
                    on:input={(e) => (customAccent = e.currentTarget.value)}
                    on:change={(e) => (customAccent = e.currentTarget.value)}
                  /></label
                >
              </div>
            </div>
            {#if customAccent !== null}<div class="custom-accent-editor">
                <div>
                  <strong>Preview your color</strong>
                  <p>Save it to keep this accent in your palette.</p>
                </div>
                <input
                  class="text-input mono"
                  aria-label="Custom accent hex"
                  maxlength="7"
                  bind:value={customAccent}
                /><button
                  class="secondary-button"
                  on:click={() => (customAccent = null)}>Cancel</button
                ><button class="primary-button" on:click={saveCustomAccent}
                  >Save accent<Icon name="check" size={15} /></button
                >
              </div>{/if}
            <div class="settings-divider"></div>
            <div class="setting-inline">
              <div>
                <h3>Website icons</h3>
                <p class="muted">
                  {state.settings.websiteFavicons
                    ? 'Choose a fallback for sites without a favicon.'
                    : 'Choose brand SVG logos or a custom icon for each website.'}
                </p>
              </div>
              <select
                class="select-input"
                aria-label="Website icon style"
                value={state.settings.websiteIcons}
                on:change={(e) =>
                  change(
                    (s) =>
                      (s.settings.websiteIcons = e.currentTarget.value as
                        'svg' | 'custom'),
                    'Website icons updated',
                    false,
                  )}
                ><option value="svg">Brand SVG logos</option><option
                  value="custom">Custom icons</option
                ></select
              >
            </div>
            <div class="settings-divider"></div>
            <div class="setting-inline">
              <div>
                <h3>Use website favicons</h3>
                <p class="muted">Load icons directly from your saved websites.</p>
              </div>
              <button
                class="toggle"
                class:on={state.settings.websiteFavicons}
                role="switch"
                aria-label="Use website favicons"
                aria-checked={state.settings.websiteFavicons}
                on:click={() =>
                  change(
                    (s) => (s.settings.websiteFavicons = !s.settings.websiteFavicons),
                    'Website icons updated',
                    false,
                  )}
              ></button>
            </div>
          </div>{:else if settingsTab === 'rules'}<RuleDefaults
            {state}
            {protectedNow}
            {change}
            openCategories={() => showDashboard()}
          />
        {:else if settingsTab === 'protection'}<ProtectionCenter
            {state}
            {now}
          />
        {:else if settingsTab === 'updates'}<UpdateCenter {state} {now} />
        {:else}<div class="settings-panels">
            <StartupSettings />
            <section class="settings-card">
              <div class="settings-card-heading">
                <span class="setting-icon"><Icon name="timer" size={21} /></span
                >
                <div>
                  <h3>Your go-to durations</h3>
                  <p>Most-used times move to the front automatically.</p>
                </div>
              </div>
              <div class="saved-duration-tags">
                {#each durationTags as min}<span
                    ><button
                      on:click={() => {
                        duration = min;
                        customDuration = String(min);
                        showDashboard(categoryFilter);
                      }}>{min} min</button
                    ><button
                      class="remove-duration"
                      aria-label={`Remove ${min} minute preset`}
                      disabled={durationTags.length === 1}
                      on:click={() =>
                        change(
                          (s) =>
                            (s.settings.durationPresets =
                              s.settings.durationPresets.filter(
                                (n) => n !== min,
                              )),
                          'Duration removed',
                          false,
                        )}><Icon name="x" size={12} /></button
                    ><small
                      >{state.settings.durationUsage[String(min)] || 0} uses</small
                    ></span
                  >{/each}
              </div>
              <div class="add-duration-field">
                <input
                  class="text-input"
                  type="text"
                  maxlength="24"
                  title="90m, 2h, or 1h 30m"
                  aria-label="New duration in minutes"
                  bind:value={presetInput}
                /><span>{presetInput.match(/[a-z]/i) ? '' : 'minutes'}</span
                ><button
                  class="secondary-button"
                  on:click={() =>
                    saveDuration(parseDuration(presetInput) ?? NaN)}
                  ><Icon name="plus" size={15} />Save time</button
                >
              </div>
            </section>
            <section class="settings-card">
              <div class="setting-inline">
                <div>
                  <h3>A quiet finish</h3>
                  <p class="muted">
                    Play the LockIN chime when the last active timer or schedule
                    finishes naturally.
                  </p>
                </div>
                <button
                  class="toggle"
                  class:on={state.settings.completionChime}
                  role="switch"
                  aria-label="Completion chime"
                  aria-checked={state.settings.completionChime}
                  on:click={() =>
                    change(
                      (s) => {
                        s.settings.completionChime =
                          !s.settings.completionChime;
                      },
                      'Completion sound updated',
                      false,
                    )}><span></span></button
                >
              </div>
              <p class="field-hint">
                Optional and off by default. Works while the desktop app is in
                the tray and uses LockIN’s volume in the Windows mixer. Ending a
                timer early stays silent.
              </p>
              <button
                class="secondary-button"
                on:click={async () => {
                  try {
                    await storage.testCompletionSound();
                  } catch (e) {
                    notify(String(e));
                  }
                }}>Test sound</button
              >
            </section>
            <section class="settings-card">
              <div class="setting-inline">
                <div>
                  <h3>App block sound</h3>
                  <p class="muted">Play a short ding when LockIN closes a blocked application.</p>
                </div>
                <button
                  class="toggle"
                  class:on={state.settings.appBlockSound}
                  role="switch"
                  aria-label="App block sound"
                  aria-checked={state.settings.appBlockSound}
                  on:click={() => change(
                    (s) => (s.settings.appBlockSound = !s.settings.appBlockSound),
                    'App block sound updated',
                    false,
                  )}><span></span></button
                >
              </div>
            </section>
            <section class="settings-card">
              <h3>Before your next boundary</h3>
              <p class="muted">
                Get a Windows notification and an in-app warning before
                scheduled blocking starts, including applications that will
                close.
              </p>
              <label class="field-label" for="warning-minutes"
                >Advance warning</label
              ><select
                id="warning-minutes"
                class="select-input"
                value={String(state.settings.experience.warningMinutes)}
                on:change={(e) =>
                  change(
                    (s) => {
                      s.settings.experience.warningMinutes = Number(
                        e.currentTarget.value,
                      );
                    },
                    'Schedule reminders updated',
                    false,
                  )}
                ><option value="0">Off</option><option value="1"
                  >1 minute before</option
                ><option value="5">5 minutes before</option><option value="10"
                  >10 minutes before</option
                ><option value="15">15 minutes before</option><option value="30"
                  >30 minutes before</option
                ><option value="60">1 hour before</option></select
              >
              <p class="field-hint">
                Click Review plan on the notification to open Auto Lights Out.
                LockIN must stay running in your tray.
              </p>
            </section>
            <section class="settings-card">
              <div class="setting-inline">
                <div>
                  <h3>Focus in your system tray</h3>
                  <p class="muted">
                    Close the window to keep LockIN running. Click its tray icon
                    to return.
                  </p>
                </div>
                <Icon name="timer" size={23} />
              </div>
              <p class="field-hint">
                {storage.desktop
                  ? runtime.tooltip ||
                    'The tray shows a live countdown in its icon, tooltip, and menu.'
                  : 'Open the Windows desktop app to use the tray and application guard.'}
              </p>
            </section>
            <section class="settings-card">
              <div class="settings-card-heading">
                <span class="setting-icon"
                  ><Icon name="coffee" size={21} /></span
                >
                <div>
                  <h3>A little test drive</h3>
                  <p>Try your setup without the unlock routine.</p>
                </div>
                <button
                  class="toggle"
                  class:on={state.settings.testMode}
                  disabled={sessions.some((s) => !s.testMode) ||
                    (!state.settings.testMode &&
                      activeSchedules.some((s) =>
                        scheduleCategoryIds(state, s).some(
                          (id) => categoryPolicy(state, id).strictNetworkGuard,
                        ),
                      ))}
                  role="switch"
                  aria-checked={state.settings.testMode}
                  aria-label="Enable test mode"
                  on:click={() =>
                    change(
                      (s) => (s.settings.testMode = !s.settings.testMode),
                      'Test mode updated',
                    )}><span></span></button
                >
              </div>
              <p class="field-hint">
                Test sessions block websites normally, but can be ended
                immediately. Active schedules can also be edited, paused, or
                deleted while test mode is on.
              </p>
            </section>
            <section class="settings-card">
              <div class="settings-card-heading">
                <span class="setting-icon"><Icon name="link" size={21} /></span>
                <div>
                  <h3>Your browser, connected</h3>
                  <p>
                    {bridgeConnected
                      ? 'The extension is listening to your desktop app.'
                      : 'The desktop app decides. The extension follows.'}
                  </p>
                </div>
                <span class="connection-label" class:connected={bridgeConnected}
                  ><span class="status-dot" class:connected={bridgeConnected}
                  ></span>{bridgeConnected
                    ? 'Connected'
                    : 'Not connected'}</span
                >
              </div>
              <button
                class="secondary-button"
                on:click={openExtension}>Connect browser<Icon name="up" size={16} /></button
              >
            </section>
            <section class="settings-card">
              <div class="setting-inline">
                <div>
                  <h3>Language</h3>
                  <p class="muted">A familiar experience, wherever you are.</p>
                </div>
                <span class="subtle-badge">English</span>
              </div>
            </section>
            <section class="settings-card">
              <div class="setting-inline">
                <div>
                  <h3>Built for your peace of mind</h3>
                  <p class="muted">LockIN {appVersion} · Svelte + Tauri + Rust</p>
                </div>
                <Icon name="shield" size={23} />
              </div>
              <p class="field-hint">
                Everything is stored locally. No accounts, analytics, or cloud
                sync.
              </p>
            </section>
          </div>{/if}
      {/if}
    </main>
  </div>
  {#if toast}<div
      class="toast"
      role="status"
      transition:fly={{ y: 12, duration: 180 }}
    >
      <span class="toast-icon"><Icon name="check" size={16} /></span
      >{toast}<button
        class="icon-button small"
        aria-label="Dismiss notification"
        on:click={() => (toast = '')}><Icon name="x" size={15} /></button
      >
    </div>{/if}

  {#if modal}<div
      class="modal-backdrop"
      role="presentation"
      on:click={(e) => {
        if (e.target === e.currentTarget) closeModal();
      }}
      transition:fade={{ duration: 130 }}
    >
      <div
        class="modal"
        use:focusDialog
        class:wide-modal={modal === 'extension' || modal === 'help'}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        tabindex="-1"
        transition:fly={{ y: 15, duration: 180 }}
      >
        <button
          class="modal-close icon-button"
          aria-label="Close dialog"
          on:click={closeModal}><Icon name="x" size={20} /></button
        >
        {#if (modal === 'site' || modal === 'application') && !editingId}<div
            class="element-type-picker"
            aria-label="Element type"
          >
            <button
              class:active={modal === 'site'}
              aria-pressed={modal === 'site'}
              on:click={() => chooseElementType('site')}
              ><Icon name="globe" size={16} />Website</button
            >
            <button
              class:active={modal === 'application'}
              aria-pressed={modal === 'application'}
              on:click={() => chooseElementType('app')}
              ><Icon name="monitor" size={16} />Application</button
            >
          </div>{/if}
        {#if modal === 'inspect' && inspector}<div class="modal-heading-icon">
            <Icon name="shield" size={24} />
          </div>
          <h2 id="modal-title">
            Why {inspector.name} is {inspectorReasons.length
              ? 'blocked'
              : 'available'}.
          </h2>

          <p class="modal-description">{inspector.address}</p>
          {#each inspectorReasons as reason}<article class="lock-reason">
              <span class="subtle-badge">{reason.kind}</span>
              <h3>{reason.label}</h3>
              <p>{reason.details}</p>
              <strong>Until {new Date(reason.end).toLocaleString('en')}</strong>
            </article>{:else}<p>
              No current timer or schedule blocks this element. Selecting an
              element prepares a future start.
            </p>{/each}{#if inspectorReasons.length}<p class="info-banner">
              All current locks release at {new Date(
                Math.max(...inspectorReasons.map((r) => r.end)),
              ).toLocaleString('en')}. Future schedules may start another lock.
            </p>{/if}<button
            class="secondary-button full-width"
            on:click={closeModal}>Close</button
          >
        {:else if modal === 'timer' && timerTarget}
          <div class="modal-heading-icon"><Icon name="timer" size={25} /></div>
          <h2 id="modal-title">Quiet time for {timerTarget.label}.</h2>
          <p class="modal-description">
            {timerTarget.kind === 'category'
              ? 'Active websites and applications in this category will be blocked, including active items added while its timer is running.'
              : 'Only this target will be blocked. Other timers keep their own deadlines.'}
          </p>
          <div class="timer-modes" role="group" aria-label="Lights Out timing">
            <button
              class:active={timerMode === 'duration'}
              aria-pressed={timerMode === 'duration'}
              on:click={() => {
                timerMode = 'duration';
                formError = '';
              }}>For a duration</button
            >
            <button
              class:active={timerMode === 'until'}
              aria-pressed={timerMode === 'until'}
              on:click={() => {
                timerMode = 'until';
                formError = '';
              }}>Until a time</button
            >
            <button
              class:active={timerMode === 'delay'}
              aria-pressed={timerMode === 'delay'}
              on:click={() => {
                timerMode = 'delay';
                formError = '';
              }}>After a delay</button
            >
          </div>
          {#if timerMode === 'until'}
            <label class="field-label" for="timer-until">Block until</label>
            <input
              id="timer-until"
              class="text-input"
              type="time"
              bind:value={timerClock}
            />
            <p class="field-hint">
              Starts now. {#if clockDeadline}Ends {new Date(
                  clockDeadline,
                ).toLocaleDateString('en') ===
                new Date(now).toLocaleDateString('en')
                  ? 'today'
                  : 'tomorrow'} at {new Date(clockDeadline).toLocaleTimeString(
                  'en-GB',
                  { hour: '2-digit', minute: '2-digit' },
                )}.{:else}Choose a time within the next 24 hours.{/if}
            </p>
          {:else}
            {#if timerMode === 'delay'}
              <label class="field-label" for="timer-delay">Start after</label>
              <input
                id="timer-delay"
                class="text-input"
                type="text"
                maxlength="24"
                bind:value={timerDelay}
                placeholder="1h"
              />
              <p class="field-hint">
                A one-time plan. Keep LockIN running in your tray. Manage or
                cancel it in Auto Lights Out before it starts.
              </p>
            {/if}
            <div class="duration-options">
              {#each durationTags as minutes}<button
                  class:chosen={duration === minutes}
                  on:click={() => {
                    duration = minutes;
                    customDuration = String(minutes);
                  }}>{minutes} min</button
                >{/each}
            </div>
            <label class="field-label" for="target-duration"
              >Duration in minutes</label
            ><input
              id="target-duration"
              class="text-input"
              type="text"
              maxlength="24"
              title="90m, 2h, or 1h 30m · 1–1,440 minutes"
              aria-invalid={!Number.isInteger(duration)}
              bind:value={customDuration}
              on:input={(e) => updateDuration(e.currentTarget.value)}
            />
            <p class="field-hint">
              Enter minutes or hours: 90m, 2h, or 1h 30m. This duration is
              remembered for this target. Its category’s filtering and
              protection apply only while locked.
            </p>
          {/if}
          {#if formError}<p class="form-error" role="alert">{formError}</p>{/if}
          {#if timerTarget.kind !== 'selection' && timerMode !== 'delay' && sessions.some( (s) => (timerTarget!.kind === 'category' ? s.categoryIds?.includes(timerTarget!.id) : !s.categoryIds?.length && (s.siteIds.includes(timerTarget!.id) || s.appIds?.includes(timerTarget!.id))) )}<div
              class="info-banner"
            >
              <Icon name="lock" size={18} /><span
                >This target already has a timer. Manage it in Active timers.</span
              >
            </div>{:else}<button
              class="primary-button full-width"
              disabled={busy ||
                (timerMode === 'until'
                  ? !clockDeadline
                  : !Number.isInteger(duration)) ||
                (timerMode === 'delay' && !parseDuration(timerDelay))}
              on:click={() => startFocus()}
              ><Icon name="power" size={17} />{timerMode === 'delay'
                ? 'Plan Lights Out'
                : 'Start timer'}</button
            >{/if}
          <button
            class="text-button plan-later-button"
            on:click={() => pinAction()}>Pin this setup to Overview</button
          >
        {:else if modal === 'schedule-start' && pendingSchedule}
          <div class="modal-heading-icon"><Icon name="clock" size={25} /></div>
          <h2 id="modal-title">Your focus hours are already here.</h2>
          <p class="modal-description">
            <strong>{pendingSchedule.name}</strong> includes the current time. Start
            this occurrence now, or let it begin next time?
          </p>
          <div class="schedule-activation-summary">
            <strong
              >Blocked until {new Date(
                scheduleOccurrenceEnd(pendingSchedule),
              ).toLocaleString('en')}</strong
            >
            <p>
              {scheduleTargetsLabel(state, pendingSchedule)}
            </p>
            <span>Other active timers and schedules continue to apply.</span>
            {#if scheduledApps(state, pendingSchedule).length}<p
                class="activation-warning"
              >
                Selected apps will be closed. Save your work before accepting.
              </p>{/if}
          </div>
          <div class="activation-actions">
            <button class="secondary-button" on:click={closeModal}>Close</button
            ><button
              class="secondary-button"
              disabled={busy}
              on:click={() => decideSchedule(true)}>Next time</button
            ><button
              class="primary-button"
              disabled={busy}
              on:click={() => decideSchedule(false)}
              >Accept<Icon name="check" size={15} /></button
            >
          </div>
          <p class="field-hint">
            Close discards these changes. Next time saves the schedule and skips
            only the current occurrence.
          </p>
        {:else if modal === 'start-apps'}
          <div class="modal-heading-icon">
            <Icon name="monitor" size={25} />
          </div>
          <h2 id="modal-title">Ready to give these apps a pause?</h2>
          <p class="modal-description">
            {#if timerTarget && timerMode === 'until'}These apps will be
              closed until {new Date(timerDeadline!).toLocaleString('en')}. Save
              your work before continuing.
            {:else}These apps will be closed for the next {duration} minutes, including
              new launch attempts. Save any work in them before continuing.{/if}
          </p>
          <div class="apps-confirm-list">
            {#each pendingApps as app}<span
                ><Icon name="monitor" size={16} />{app.name}</span
              >{/each}
          </div>
          <p class="field-hint">
            Every selected element follows its own timer or category lock.
            LockIN keeps running in your tray.
          </p>
          <div class="modal-actions">
            <button class="secondary-button" on:click={closeModal}
              >Cancel</button
            ><button
              class="primary-button"
              disabled={busy}
              on:click={() => startFocus(true)}
              >Start Lights Out<Icon name="power" size={16} /></button
            >
          </div>
        {:else if modal === 'application'}
          <div class="modal-heading-icon">
            <Icon name="monitor" size={24} />
          </div>
          <h2 id="modal-title">
            {editingId
              ? 'Fine-tune this application.'
              : 'One less app to reach for.'}
          </h2>
          <p class="modal-description">
            Choose a Windows application to include in Lights Out.
          </p>
          <form on:submit={submitApplication}>
            <label class="field-label" for="application-path"
              >Application executable</label
            >
            <div class="application-path-input">
              <input
                id="application-path"
                class="text-input mono"
                placeholder="C:\Apps\MyApp\MyApp.exe"
                bind:value={appPath}
                required
              /><button
                type="button"
                class="secondary-button"
                disabled={!storage.desktop}
                on:click={browseApplication}
                >Browse<Icon name="folder" size={16} /></button
              >
            </div>
            <p class="field-hint">
              Select the app’s actual .exe file. Windows system executables and
              LockIN are excluded.
            </p>
            <label class="field-label" for="application-name"
              >Display name</label
            ><input
              id="application-name"
              class="text-input"
              placeholder="e.g. Discord"
              bind:value={appName}
              maxlength="60"
            /><label class="field-label" for="application-category"
              >Make it part of</label
            ><select
              id="application-category"
              class="text-input"
              bind:value={appCategory}
              >{#each state.categories as c}<option value={c.id}
                  >{c.name}</option
                >{/each}</select
            >{#if !storage.desktop}<p class="field-hint">
                Browser preview saves your list. Launch the desktop app to
                enforce application blocking.
              </p>{/if}{#if formError}<p class="form-error" role="alert">
                {formError}
              </p>{/if}
            <div class="modal-actions">
              <button
                type="button"
                class="secondary-button"
                on:click={closeModal}>Cancel</button
              ><button type="submit" class="primary-button" disabled={busy}
                >Save application<Icon name="check" size={16} /></button
              >
            </div>
          </form>
        {:else if modal === 'site'}<div class="modal-heading-icon">
            <Icon name="plus" size={24} />
          </div>
          <h2 id="modal-title">
            {editingId ? 'A little adjustment.' : 'One less distraction.'}
          </h2>
          <p class="modal-description">
            {editingId
              ? 'Make this website feel at home.'
              : 'Add a website you’d like a little space from.'}
          </p>
          <form on:submit={submitSite}>
            <label class="field-label" for="site-domain"
              >Website address <span>*</span></label
            ><input
              class="text-input"
              id="site-domain"
              placeholder="e.g. youtube.com or http://127.0.0.1:8787/"
              bind:value={siteDomain}
              required
              maxlength="2048"
            />
            <p class="field-hint">
              Public domains include subdomains. For local sites, add a port to target just that service.
            </p>
            <label class="field-label" for="site-name"
              >Display name <span class="optional">optional</span></label
            ><input
              class="text-input"
              id="site-name"
              placeholder="e.g. YouTube"
              bind:value={siteName}
              maxlength="60"
            /><label class="field-label" for="site-category"
              >Make it part of</label
            ><select
              class="text-input"
              id="site-category"
              bind:value={siteCategory}
              >{#each state.categories as c}<option value={c.id}
                  >{c.name}</option
                >{/each}</select
            >
            <WebsiteIconPicker bind:value={siteCustomIcon} />
            <p class="field-hint">
              Used when Appearance → Website icons is set to Custom icons.
            </p>
            {#if formError}<p class="form-error" role="alert">
                {formError}
              </p>{/if}
            <details class="site-rule-editor">
              <summary>Paths & exceptions</summary>
              <p class="field-hint">
                Leave paths empty to block the whole website. Values are URL
                prefixes beginning with /. Keyword rules still apply to allowed
                pages.
              </p>
              <label class="field-label" for="site-paths"
                >Only block these paths (optional)</label
              ><textarea
                id="site-paths"
                class="text-input feature-textarea"
                placeholder="/shorts&#10;/feed"
                bind:value={sitePathsText}
                disabled={siteRuleLocked}></textarea><label
                class="field-label"
                for="site-exceptions">Except these paths (optional)</label
              ><textarea
                id="site-exceptions"
                class="text-input feature-textarea"
                placeholder="/courses&#10;/work"
                bind:value={siteExceptionsText}
                disabled={siteRuleLocked}></textarea>{#if siteRuleLocked}<p
                  class="field-hint"
                >
                  Paths and exceptions are protected until this category
                  unlocks.
                </p>{/if}
            </details>
            <div class="modal-actions">
              <button
                class="secondary-button"
                type="button"
                on:click={closeModal}>Cancel</button
              ><button class="primary-button" type="submit" disabled={busy}
                ><Icon
                  name={editingId ? 'check' : 'plus'}
                  size={17}
                />{editingId ? 'Save changes' : 'Add website'}</button
              >
            </div>
          </form>
        {:else if modal === 'category'}<div
            class="modal-heading-icon"
            style={`color:${categoryColor}`}
          >
            <Icon name={categoryIcon} size={24} />
          </div>
          <h2 id="modal-title">
            {editingId
              ? 'Fine-tune your category.'
              : 'Everything in its place.'}
          </h2>
          <p class="modal-description">
            Group your distractions. Find your calm.
          </p>
          <form on:submit={submitCategory}>
            <label class="field-label" for="category-name">Category name</label
            ><input
              class="text-input"
              id="category-name"
              placeholder="e.g. News & rabbit holes"
              bind:value={categoryName}
              maxlength="40"
              required
            />
            <div class="field-label">Pick a color</div>
            <div class="accent-options modal-swatches">
              {#each [...new Set( [...categoryColors, ...state.settings.savedAccents] )] as color}<button
                  type="button"
                  style={`--swatch:${color}`}
                  class:chosen={categoryColor === color}
                  aria-label={`Category color ${color}`}
                  on:click={() => (categoryColor = color)}
                  >{#if categoryColor === color}<Icon
                      name="check"
                      size={18}
                    />{/if}</button
                >{/each}
            </div>
            <div class="field-label">And a little personality</div>
            <div class="category-custom-color">
              <label class="custom-color" title="Custom category color"
                ><Icon name="plus" size={17} /><input
                  type="color"
                  aria-label="Custom category color"
                  bind:value={categoryColor}
                /></label
              ><input
                class="text-input mono"
                aria-label="Category color hex"
                maxlength="7"
                bind:value={categoryColor}
              /><span>Any color you like.</span>
            </div>
            <input
              class="text-input icon-search-input"
              aria-label="Search category icons"
              placeholder="Find an icon..."
              bind:value={iconSearch}
            />
            <div class="icon-options">
              {#each filteredCategoryIcons as icon}<button
                  type="button"
                  class:chosen={categoryIcon === icon}
                  aria-label={`${icon} category icon`}
                  on:click={() => (categoryIcon = icon)}
                  ><Icon name={icon} size={21} /></button
                >{/each}
            </div>
            {#if formError}<p class="form-error" role="alert">
                {formError}
              </p>{/if}
            <div class="modal-actions">
              {#if editingId}<button
                  class="text-button danger-text"
                  type="button"
                  on:click={deleteCategory}
                  ><Icon name="trash" size={16} />Delete</button
                >{:else}<button
                  class="secondary-button"
                  type="button"
                  on:click={closeModal}>Cancel</button
                >{/if}<button
                class="primary-button"
                type="submit"
                disabled={busy}
                >{editingId ? 'Save category' : 'Create category'}<Icon
                  name="right"
                  size={16}
                /></button
              >
            </div>
          </form>
        {:else if modal === 'schedule'}<div class="modal-heading-icon">
            <Icon name="clock" size={24} />
          </div>
          <h2 id="modal-title">Give focus a time slot.</h2>
          <p class="modal-description">
            A small appointment with what matters.
          </p>
          <form class="schedule-editor" on:submit={submitSchedule}>
            <label class="field-label" for="schedule-mode">Schedule type</label>
            <select
              id="schedule-mode"
              class="select-input"
              bind:value={scheduleMode}
              on:change={() => {
                if (scheduleMode !== 'once' && scheduleTarget === 'profile')
                  scheduleTarget = 'category';
              }}
            >
              <option value="block">Lights Out · recurring</option><option
                value="allow">Available only · recurring</option
              ><option value="once">Start later · one time</option>
            </select>
            <p class="field-hint">
              {scheduleMode === 'allow'
                ? 'Accessible only during the chosen windows. Blocked at all other times, including days you do not select. Other locks still apply.'
                : scheduleMode === 'once'
                  ? 'One start, one finish. Cancel or edit before it starts; no weekly repeat.'
                  : 'Block during these hours on the selected days.'}
            </p>
            <label class="field-label" for="schedule-name">Schedule name</label
            ><input
              class="text-input"
              id="schedule-name"
              placeholder="e.g. Morning deep work"
              bind:value={scheduleName}
              maxlength="60"
            />
            {#if scheduleMode === 'once'}
              <label class="field-label" for="schedule-when">Start</label
              ><select
                id="schedule-when"
                class="select-input"
                bind:value={scheduleWhen}
                ><option value="after">After a delay</option><option value="at"
                  >At a specific time</option
                ></select
              >
              {#if scheduleWhen === 'after'}<label
                  class="field-label"
                  for="schedule-delay">Start after</label
                ><input
                  id="schedule-delay"
                  class="text-input"
                  bind:value={scheduleDelay}
                  placeholder="1h"
                  required
                />
                <p class="field-hint">
                  Minutes or hours: 30m, 1h, 1h 30m. Up to 24 hours.
                </p>
              {:else}<label class="field-label" for="schedule-date"
                  >Start date and time</label
                ><input
                  id="schedule-date"
                  class="text-input"
                  type="datetime-local"
                  bind:value={scheduleDate}
                  required
                />{/if}
              {#if scheduleTarget !== 'profile'}<label
                  class="field-label"
                  for="schedule-duration">Block for</label
                ><input
                  id="schedule-duration"
                  class="text-input"
                  bind:value={scheduleDuration}
                  placeholder="20m"
                  required
                />
                <p class="field-hint">From 1 minute to 24 hours.</p>{/if}
            {:else}
              <label class="schedule-option"><input type="checkbox" bind:checked={scheduleAllDay} />All day (24 hours)</label>
              {#if scheduleAllDay}<p class="field-hint">From midnight to midnight on the selected days.</p>{:else}
              <div class="form-columns">
                <div>
                  <label class="field-label" for="schedule-start"
                    >{scheduleMode === 'allow'
                      ? 'Available from'
                      : 'Lights out at'}</label
                  ><input
                    class="text-input"
                    id="schedule-start"
                    type="time"
                    bind:value={scheduleStart}
                    required
                  />
                </div>
                <div>
                  <label class="field-label" for="schedule-end"
                    >{scheduleMode === 'allow'
                      ? 'Available until'
                      : 'Lights back at'}</label
                  ><input
                    class="text-input"
                    id="schedule-end"
                    type="time"
                    bind:value={scheduleEnd}
                    required
                  />
                </div>
              </div>
              {#if scheduleStart > scheduleEnd}<p class="field-hint">
                  The end time falls on the following day.
                </p>{/if}
              {/if}
              <div class="field-label">
                {scheduleMode === 'allow' ? 'Allowed days' : 'Make it a habit'}
              </div>
              <div class="day-picker">
                {#each [{ l: 'M', d: 1 }, { l: 'T', d: 2 }, { l: 'W', d: 3 }, { l: 'T', d: 4 }, { l: 'F', d: 5 }, { l: 'S', d: 6 }, { l: 'S', d: 0 }] as day}<button
                    class:chosen={scheduleDays.includes(day.d)}
                    aria-label={[
                      'Sunday',
                      'Monday',
                      'Tuesday',
                      'Wednesday',
                      'Thursday',
                      'Friday',
                      'Saturday',
                    ][day.d]}
                    aria-pressed={scheduleDays.includes(day.d)}
                    type="button"
                    on:click={() =>
                      (scheduleDays = scheduleDays.includes(day.d)
                        ? scheduleDays.filter((d) => d !== day.d)
                        : [...scheduleDays, day.d])}>{day.l}</button
                  >{/each}
              </div>
              <button type="button" class="text-button" on:click={() => scheduleDays = [0, 1, 2, 3, 4, 5, 6]}>Every day</button>
            {/if}
            <label class="schedule-option"><input type="checkbox" bind:checked={scheduleHasExpiry} />Automatically deactivate</label>
            {#if scheduleHasExpiry}
              <label class="field-label" for="schedule-expiry">Deactivate on</label>
              <input id="schedule-expiry" class="text-input" type="datetime-local" bind:value={scheduleExpiry} required />
            {:else}<p class="field-hint">{scheduleMode === 'once' ? 'This plan ends after its block duration.' : 'Stays active until you deactivate it. No automatic end date.'}</p>{/if}
            <label class="field-label" for="schedule-target">Apply to</label
            ><select
              id="schedule-target"
              class="select-input"
              bind:value={scheduleTarget}
              ><option value="category">Categories</option><option value="site"
                >Websites</option
              ><option value="app">Applications</option
              >{#if scheduleMode === 'once'}<option value="profile"
                  >A profile</option
                >{/if}</select
            >
            {#if scheduleTarget === 'profile'}
              <label class="field-label" for="schedule-profile">Profile</label
              ><select
                id="schedule-profile"
                class="select-input"
                bind:value={scheduleProfile}
                >{#each state.profiles as profile}<option value={profile.id}
                    >{profile.name}</option
                  >{/each}</select
              >
              <div class="profile-summary">
                {#each state.profiles.find((p) => p.id === scheduleProfile)?.entries || [] as entry}<div
                  >
                    <span
                      >{state.categories.find((c) => c.id === entry.categoryId)
                        ?.name}</span
                    ><strong>{entry.durationMinutes} min</strong>
                  </div>{/each}
              </div>
              <p class="field-hint">
                All categories start together, each for its own duration. These
                durations are saved with this plan.
              </p>
              {#if !state.profiles.length}<p class="field-hint">
                  Create a profile in Profiles first.
                </p>{/if}
            {:else if scheduleTarget === 'category'}
              <div class="field-label">
                {scheduleMode === 'allow'
                  ? 'Allow these categories during the window'
                  : 'Put these categories on pause'}
              </div>
              <div class="schedule-category-picker">
                {#each state.categories as category}<button
                    type="button"
                    class:chosen={scheduleCategories.includes(category.id)}
                    on:click={() =>
                      (scheduleCategories = scheduleCategories.includes(
                        category.id,
                      )
                        ? scheduleCategories.filter((id) => id !== category.id)
                        : [...scheduleCategories, category.id])}
                    ><span
                      class="category-dot"
                      style={`background:${category.color}`}
                    ></span>{category.name}<span class="checkbox"
                      >{#if scheduleCategories.includes(category.id)}<Icon
                          name="check"
                          size={13}
                        />{/if}</span
                    ></button
                  >{/each}
              </div>
            {:else}
              <div class="schedule-category-picker target-picker">
                {#each allElements.filter((e) => e.kind === scheduleTarget) as element}<button
                    type="button"
                    class:chosen={(scheduleTarget === 'site'
                      ? scheduleSites
                      : scheduleApps
                    ).includes(element.id)}
                    on:click={() => {
                      if (scheduleTarget === 'site')
                        scheduleSites = scheduleSites.includes(element.id)
                          ? scheduleSites.filter((id) => id !== element.id)
                          : [...scheduleSites, element.id];
                      else
                        scheduleApps = scheduleApps.includes(element.id)
                          ? scheduleApps.filter((id) => id !== element.id)
                          : [...scheduleApps, element.id];
                    }}
                    ><Icon
                      name={element.kind === 'app' ? 'monitor' : 'globe'}
                      size={15}
                    /><span class="target-label"
                      >{element.name}<small
                        >{state.categories.find(
                          (c) => c.id === element.categoryId,
                        )?.name} · {element.address}</small
                      ></span
                    ><span class="checkbox"
                      >{#if (scheduleTarget === 'site' ? scheduleSites : scheduleApps).includes(element.id)}<Icon
                          name="check"
                          size={13}
                        />{/if}</span
                    ></button
                  >{:else}<p class="field-hint">
                    Add an element to a category first.
                  </p>{/each}
              </div>
            {/if}
            <p class="field-hint">
              <Icon name="lock" size={12} />Active blocking periods stay locked
              until their release time. Test mode allows editing. Times follow
              this device’s local timezone. Keep LockIN running in the tray for
              applications.
            </p>
            {#if formError}<p class="form-error" role="alert">
                {formError}
              </p>{/if}
            <div class="modal-actions">
              <button
                class="secondary-button"
                type="button"
                on:click={closeModal}>Cancel</button
              ><button class="primary-button" disabled={busy} type="submit"
                >{editingId ? 'Save changes' : 'Create schedule'}<Icon
                  name="right"
                  size={16}
                /></button
              >
            </div>
          </form>
        {:else if modal === 'unlock'}<div class="modal-heading-icon">
            <Icon name="shield" size={25} />
          </div>
          <h2 id="modal-title">A moment of intention.</h2>
          <p class="modal-description">
            Unlock {session?.label || 'this timer'}. Other timers and schedules
            remain active.
          </p>
          {#if !session}<p class="modal-description">
              Your session has finished. You’re all set.
            </p>
            <button class="primary-button full-width" on:click={closeModal}
              >Back to my space</button
            >{:else if session.testMode}<p class="modal-description">
              This is a test session. Skip the steps and bring the lights back
              on.
            </p>
            <button
              class="primary-button full-width"
              on:click={endFocus}
              disabled={busy}
              >End test session<Icon name="power" size={17} /></button
            >{:else if unlockProgress && now < unlockProgress.readyAt}<p
              class="modal-description"
            >
              The urge can wait. Give yourself a little breathing room before
              deciding.
            </p>
            <div class="unlock-wait">
              <div class="waiting-ring"><Icon name="coffee" size={34} /></div>
              <strong>{formatTime(unlockProgress.readyAt - now)}</strong><span
                >A little patience. A clearer choice.</span
              >
            </div>
            <button class="secondary-button full-width" on:click={closeModal}
              >Actually, I’ll keep focusing<Icon
                name="right"
                size={17}
              /></button
            >{:else if unlockProgress && unlockProgress.step < unlockProgress.total}<p
              class="modal-description"
            >
              Step {unlockProgress.step + 1} of {unlockProgress.total}. Take a
              breath and ask yourself:
            </p>
            <div class="reflection-card">
              <Icon name="sparkles" size={26} />
              <h3>
                {[
                  'Is this what I want to spend my time on?',
                  'Can this wait until my focus time is over?',
                  'What was I hoping to finish today?',
                  'Will this choice bring me closer to my goals?',
                  'Am I acting with intention, or on impulse?',
                ][unlockProgress.step % 5]}
              </h3>
              <p>There’s no rush. Your focus is still protected.</p>
            </div>
            <div class="modal-actions">
              <button class="secondary-button" on:click={closeModal}
                >Keep focusing</button
              ><button
                class="primary-button"
                disabled={busy}
                on:click={nextUnlockStep}
                >I’ve thought about it<Icon name="right" size={16} /></button
              >
            </div>{:else}<p class="modal-description">
              {session.protection.phraseEnabled
                ? 'One last conscious choice. Type the phrase below exactly.'
                : 'Your focus time is still running. Are you ready to end it?'}
            </p>
            {#if session.protection.phraseEnabled}<div class="phrase-to-type">
                {session.protection.phrase}
              </div>
              <textarea
                class="text-input"
                aria-label="Type your unlock phrase"
                placeholder="Type your phrase here..."
                rows="3"
                bind:value={unlockPhrase}
                on:paste|preventDefault
                on:drop|preventDefault></textarea>{/if}
            <div class="modal-actions">
              <button class="secondary-button" on:click={closeModal}
                >Keep focusing</button
              ><button
                class="primary-button"
                disabled={busy ||
                  (session.protection.phraseEnabled &&
                    unlockPhrase !== session.protection.phrase)}
                on:click={endFocus}
                >End session<Icon name="power" size={16} /></button
              >
            </div>{/if}{#if formError}<p class="form-error" role="alert">
              {formError}
            </p>{/if}
        {:else if modal === 'extension'}<div class="modal-heading-icon">
            <Icon name="link" size={25} />
          </div>
          <h2 id="modal-title">Meet your quiet companion.</h2>
          <p class="modal-description">
            LockIN is the control room. The browser companion puts your
            boundaries into action.
          </p>
          <div class="connection-callout">
            <span class="status-dot" class:connected={bridgeConnected}
            ></span><strong
              >{bridgeConnected
                ? 'Your browser is connected'
                : bridgeDetails.extensionIds?.length
                  ? 'Waiting for your browser'
                  : 'Let’s connect your browser'}</strong
            ><span>{storage.desktop ? 'Desktop app' : 'Browser preview'}</span>
          </div>
          <label class="field-label" for="extension-browser">Browser</label
          ><select
            class="select-input full-width"
            id="extension-browser"
            bind:value={extensionBrowser}
            ><option value="chrome">Chrome / Edge</option><option
              value="firefox">Firefox</option
            ></select
          >
          {#if extensionBrowser === 'firefox'}
            <ol class="setup-steps">
              <li>
                <span>1</span>
                <div>
                  <strong>Prepare and pair Firefox</strong>
                  <p>
                    The desktop app prepares the Firefox companion and registers
                    its connection automatically. No extension ID to copy.
                  </p>
                </div>
              </li>
              <li>
                <span>2</span>
                <div>
                  <strong>Load the Firefox companion</strong>
                  <p>
                    For a developer installation, open <code
                      >about:debugging#/runtime/this-firefox</code
                    >, choose <b>Load Temporary Add-on</b>, and select
                    <code>manifest.json</code> in the prepared folder.
                  </p>
                </div>
              </li>
              <li>
                <span>3</span>
                <div>
                  <strong>Check the connection</strong>
                  <p>
                    Open the LockIN Firefox popup. Its desktop connection should
                    turn green after the rules are applied.
                  </p>
                </div>
              </li>
            </ol>
            <p class="field-hint">
              A temporary add-on lasts until Firefox closes. Permanent
              installation in standard Firefox requires a Mozilla-signed Firefox
              package.
            </p>
            <div class="feature-actions">
              <button
                class="primary-button"
                disabled={!storage.desktop || busy}
                on:click={async () => {
                  busy = true;
                  try {
                    extensionBundle = await storage.prepareFirefoxExtension();
                    notify('Firefox companion prepared and paired');
                  } catch (e) {
                    formError = String(e);
                  } finally {
                    busy = false;
                  }
                }}
                ><Icon name="download" size={15} />Prepare Firefox companion</button
              ><button
                class="secondary-button"
                disabled={!storage.desktop}
                on:click={() =>
                  storage.openFirefoxFolder().catch((e) => notify(String(e)))}
                >Open Firefox folder</button
              >
            </div>
            {#if extensionBundle}<p class="field-hint">
                <code>{extensionBundle.path}</code>
              </p>{/if}
            {#if formError}<p class="form-error" role="alert">
                {formError}
              </p>{/if}
          {:else}
            <ol class="setup-steps">
              <li>
                <span>1</span>
                <div>
                  <strong>Load the Chrome extension</strong>
                  <p>
                    Open <code>chrome://extensions</code>, enable
                    <b>Developer mode</b>, choose <b>Load unpacked</b>, and
                    select this project’s <code>extension</code> folder.
                  </p>
                </div>
              </li>
              <li>
                <span>2</span>
                <div>
                  <strong>Copy the extension ID</strong>
                  <p>
                    Find the 32-letter ID beneath LockIN in your extensions
                    list.
                  </p>
                </div>
              </li>
              <li>
                <span>3</span>
                <div>
                  <strong>Pair with the desktop app</strong>
                  <p>
                    Paste that ID below. Pairing registers a local native
                    messaging connection for Chrome and Edge.
                  </p>
                </div>
              </li>
            </ol>
            <div class="managed-extension">
              {#if bridgeError}<div class="info-banner" role="status">
                  <Icon name="link" size={18} /><span>{bridgeError}</span>
                </div>{/if}
              <strong>One setup. Easier updates.</strong>
              <p>
                Prepare the companion below, then load this managed folder once
                through Chrome’s “Load unpacked”. Future versions update from
                here and reload automatically.
              </p>
              <div>
                <button
                  class="secondary-button"
                  disabled={!storage.desktop ||
                    sessions.some((s) => s.strictNetworkGuard && !s.testMode) ||
                    (!state.settings.testMode &&
                      activeSchedules.some((s) =>
                        scheduleCategoryIds(state, s).some(
                          (id) => categoryPolicy(state, id).strictNetworkGuard,
                        ),
                      ))}
                  on:click={updateCompanion}
                  ><Icon name="download" size={15} />Prepare / update companion</button
                ><button
                  class="text-button"
                  disabled={!storage.desktop}
                  on:click={() =>
                    storage
                      .openExtensionFolder()
                      .catch((e) => notify(String(e)))}
                  >Open folder<Icon name="up" size={14} /></button
                >
              </div>
              {#if extensionBundle}<code>{extensionBundle.path}</code
                >{/if}<small
                >Quick add: open the Chrome popup, then choose a category.
                Customize its shortcut with Edit shortcut.</small
              >
            </div>
            <label class="field-label" for="extension-id"
              >Chrome extension ID</label
            ><input
              class="text-input mono"
              id="extension-id"
              placeholder="abcdefghijklmnopqrstuvwxyzabcdef"
              bind:value={extensionId}
              maxlength="32"
            />{#if !storage.desktop}<div class="preview-notice">
                <Icon name="monitor" size={17} /><span
                  >You’re viewing the browser preview. Launch the desktop app
                  with <code>npm run tauri dev</code> to pair your extension and enable
                  real network blocking.</span
                >
              </div>{:else if bridgeDetails.extensionIds?.length}<p class="field-hint">
                Saved IDs: {bridgeDetails.extensionIds.join(', ')}. Paired browsers reconnect automatically.
              </p>{/if}{#if formError}<p class="form-error" role="alert">
                {formError}
              </p>{/if}
            <div class="modal-actions">
              <button class="secondary-button" on:click={closeModal}
                >Maybe later</button
              ><button
                class="primary-button"
                disabled={!storage.desktop || busy}
                on:click={connectExtension}
                ><Icon name="link" size={17} />Connect extension</button
              >
            </div>
            <p class="field-hint">
              Blocks network requests in paired Chrome, Edge, and Firefox
              profiles, including subdomains. Application blocking is managed by
              the desktop app.
            </p>
          {/if}
        {:else if modal === 'strict-lock'}<div class="modal-heading-icon">
            <Icon name="shield" size={25} />
          </div>
          <h2 id="modal-title">This time is already yours.</h2>
          <p class="modal-description">
            Strict network protection keeps this session running until its timer
            ends. Early unlock is unavailable.
          </p>
          <div class="unlock-wait">
            <strong>{formatTime(remaining)}</strong><span
              >Your strict session’s remaining time</span
            >
          </div>
          <button class="primary-button full-width" on:click={closeModal}
            >Keep focusing<Icon name="right" size={16} /></button
          >
        {:else if modal === 'guard-setup'}<div class="modal-heading-icon">
            <Icon name="shield" size={25} />
          </div>
          <h2 id="modal-title">A boundary that survives the browser.</h2>
          <p class="modal-description">
            Install a separate Windows service with administrator permission. It
            can block all outgoing network traffic if your extension stops
            responding during strict Lights Out.
          </p>
          <div class="schedule-activation-summary">
            <strong>Until your timer ends.</strong>
            <p>
              Once a strict network block is triggered, reconnecting the
              extension or closing LockIN does not end it. Strict sessions
              cannot be ended early. Save your work before using it.
            </p>
            <span
              >Setup alone does not block traffic. Turn on Strict network
              protection after the service reports ready.</span
            >
          </div>
          {#if formError}<p class="form-error">{formError}</p>{/if}
          <div class="modal-actions">
            <button class="secondary-button" on:click={closeModal}
              >Cancel</button
            ><button class="primary-button" on:click={setupGuard}
              ><Icon name="shield" size={16} />Install with administrator
              permission</button
            >
          </div>
        {:else if modal === 'help'}<div class="modal-heading-icon">
            <Icon name="sparkles" size={25} />
          </div>
          <h2 id="modal-title">A little less noise.</h2>
          <button
            class="secondary-button"
            on:click={() => {
              closeModal();
              route = 'dashboard';
              categoryFilter = 'all';
              guideOpen = true;
            }}>Open setup walkthrough</button
          >
          <p class="modal-description">
            Your quick guide to a quieter corner of the internet.
          </p>
          <div class="help-items">
            <div>
              <Icon name="power" size={22} />
              <div>
                <strong>Pick. Pause. Focus.</strong>
                <p>
                  Add websites and apps, switch on the ones to include, choose
                  your duration, and press Lights Out. Choose a category to
                  focus on just that group.
                </p>
              </div>
            </div>
            <div>
              <Icon name="pointer" size={22} />
              <div>
                <strong>Everything has its place.</strong>
                <p>
                  Drag elements to reorder them or drop them on a category. Hold
                  Ctrl while dragging to copy. Shift+click selects a range;
                  Ctrl+click adds or removes an element from the selection.
                </p>
              </div>
            </div>
            <div>
              <Icon name="keyboard" size={22} />
              <div>
                <strong>A few familiar shortcuts.</strong>
                <p>
                  <kbd>Ctrl C</kbd> copy · <kbd>Ctrl X</kbd> cut ·
                  <kbd>Ctrl V</kbd>
                  paste into the selected category · <kbd>Ctrl Z</kbd> undo ·
                  <kbd>Ctrl Shift Z</kbd> redo.
                </p>
              </div>
            </div>
            <div>
              <Icon name="coffee" size={22} />
              <div>
                <strong>Try it without the ritual.</strong>
                <p>
                  Enable Test mode in Settings → General. New manual sessions
                  can be stopped immediately. Active schedules can also be
                  edited, paused, or removed in test mode.
                </p>
              </div>
            </div>
            <div>
              <Icon name="shield" size={22} />
              <div>
                <strong>Real requests. Real boundaries.</strong>
                <p>
                  The extension blocks requests to your domains and requests
                  made by their pages. Your browser will show its own blocked
                  connection page. Install and pair the extension to enable
                  this.
                </p>
              </div>
            </div>
          </div>
          <button class="primary-button full-width" on:click={closeModal}
            >A little more focus. Let’s go.<Icon
              name="right"
              size={17}
            /></button
          >{/if}
      </div>
    </div>{/if}
</div>
