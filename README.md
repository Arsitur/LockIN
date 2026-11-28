# LockIN

**A little less noise. A lot more you.**

A local desktop distraction blocker built with **Svelte 5, TypeScript, Tauri 2, and Rust**, with Chrome/Edge and Firefox companion extensions. The desktop app owns your configuration and sessions; the extension enforces the network rules.

## New in 1.7.0

- Adaptive Overview prioritizes active boundaries and next release; persistent protection health opens Protection Center. Element selection uses checkboxes, scheduled/blocked states use labeled badges, and the lock inspector explains overlapping coverage and captured unlock requirements.
- Appearance includes density, text scaling, and higher contrast. Sort elements without losing manual order; group drag previews show count, destination, copy/move and conflicts before dropping.
- Pin category/element timer setups and profiles to Overview, and repeat recent setups. Profile recents retain captured category durations even after profile edits. Overview supports the shared Duration / Until / After delay composer for selected categories.
- The weekly schedule editor supports future interval drag/resize with 15-minute snapping and review before saving. Protected active rules remain read-only. Optional Windows/in-app advance warnings link to the relevant plan.
- A category URL playground explains paths, exceptions and keyword priority without opening the website. Help includes an optional setup walkthrough and the real protection test.
- **NSFW Image Guard settings now live only in Plugins → Settings & preview.** Categories assign the plugin and use its global configuration. The hidden 99% floor is removed: Balanced uses a 65% combined Porn/Hentai threshold; Selective and Strict coverage presets plus separate class thresholds are available.
- Global image settings include master enable, detection classes/scoring, concealment style/strength, pending/failure behavior, image/background/poster scope, viewport/full-page scanning, pacing, cache/backend, exclusions and bounded retries. **Reveal originals on hover** is optional and off by default. Set its delay from 0.1 to 60 seconds; images, backgrounds, and filtered video posters reveal while hovered and conceal again when the pointer leaves. Video streams are not analyzed; poster filtering releases on playback. A local-image preview uses the real installed model, shows class scores and timing, and never uploads images.
- Global plugin settings are protected during assigned regular locks, including native saves and import/restore. Existing verified model weights remain compatible; update the companion and reload open pages to replace the old scanner.

See [1.7.0 usage notes](artifacts/README-1.7.0.md) and [Firefox signing instructions](artifacts/Firefox-signing-1.7.0.md).

## New in 1.6.1

- Category/element timers offer **For a duration**, **Until a time**, and **After a delay** in one dialog. Clock deadlines use the next exact occurrence of your local time, including midnight and repeated daylight-saving hours. A delayed plan can be canceled in Auto Lights Out before it starts; keep LockIN running in the tray.
- Completion audio now uses a bundled chime instead of relying on the default Windows notification sound. Enable Completion chime and use **Test sound** in Settings → General & connection; adjust LockIN’s volume in the Windows mixer.
- Image filtering is selective: only a single Porn/Hentai model score of 99–99.9% triggers blur. Suggestive/ambiguous scores are excluded, including old aggressive settings. Model scores are estimates, not certainty.
- Pending, unreadable, and safe images remain visible. Videos/posters are excluded. Only images near the viewport are queued, hidden tabs pause new work, duplicate URL/model results are cached, and repeated full-page scans are removed.

## Plugins and Firefox (1.6.0)

- **Plugins**, below Profiles, installs optional tools independently of desktop updates. Add installed plugins to categories globally or through a category's **Plugins** tab. Import `.lockin-plugin.json` packages for independent plugin installation/updates.
- **NSFW Image Guard** uses the pinned NSFWJS MobileNetV2 model and local TensorFlow.js inference. Choose soft blur, strong blur, pixelation, or hiding; adjust strength and minimum confidence. Images never go to an analysis service.
- Plugins follow effective category activation, including manual/individual timers, profiles, recurring schedules, availability rules, and one-time plans. They stop when applicable locks end. A category containing only a plugin can start a timer. Regular category locks protect plugin settings and prevent plugin replacement/removal.
- Static/dynamic images, `srcset`, SVG image resources, CSS background URLs, are inspected on supported web pages. Pending and unreadable images remain visible. Videos and posters are excluded. Video streams, browser-internal/restricted pages, inaccessible frames, closed shadow roots, and arbitrary canvas drawings are outside this image scanner's coverage. Detection can miss content or produce false positives.
- **Hide YouTube Shorts** is a second small plugin using host-scoped page rules. Compatible page-rule/model packages can be imported without reinstalling LockIN; the bundled runtimes do not execute downloaded JavaScript.
- **Firefox desktop 142+** has its own companion manifest/background and native messaging registration, preserving Chrome/Edge pairing. Choose **Browser extension → Browser → Firefox** to prepare/pair it. Real Firefox native messaging, domain/path exceptions, keyword rules, Protection Center's canary, and local model inference are verified.
- Standard Firefox needs a Mozilla-signed add-on for permanent installation. This local release includes an **unsigned XPI and signing source ZIP**. Until signed, load `manifest.json` from the prepared Firefox folder through `about:debugging#/runtime/this-firefox`; it lasts until Firefox closes. No signing or store submission was performed.
- The element result count now has a padded row below its toolbar, fixing the clipped text/separator overlap.

See [plugin package format](plugins/README.md) and the [Firefox signing guide](artifacts/Firefox-signing-1.6.0.md).

## New in 1.5.0

- The companion popup shows which categories already contain the current domain, including parent-domain coverage. Exact duplicates in a category are disabled while other categories remain available.
- **Edit shortcut** in the popup opens Chrome/Edge's extension shortcut settings. The popup displays the actual assigned combination, including **Not assigned** when the shortcut has been cleared.
- **After a delay** in a category/element timer, or **Schedule** on a profile, creates a one-time plan. Choose **After a delay** (for example `1h`) or **At a specific time**, then the blocking duration (for example `20m`). Profiles save one plan per category with that category's own duration; later profile edits do not change these plans.
- **Auto Lights Out → New schedule → Available only** permits selected categories, websites, or applications only within the chosen windows. Every other time, including unselected weekdays, is blocked while the rule is enabled. Overnight windows follow their starting weekday. A permitted window never cancels another timer or schedule.
- Recurring Lights Out schedules can also target individual websites and applications. Category schedules include active category members, and newly added active elements inherit an active category rule immediately.
- Today distinguishes blocked periods from permitted windows and includes one-time plans. Active rule cards and element countdowns show their actual release time. Windows use the device's local timezone; DST gaps advance to the first valid wall minute and repeated end times use the later occurrence.
- One-time plans can be edited or canceled before starting. Active blocking periods remain protected except in Test mode. Creating/enabling a rule that already blocks now retains **Close / Accept / Next time** review; Next time skips the current blocking period (the only occurrence for a one-time plan).
- Use desktop/companion **1.5.0** together (bridge protocol 4). The independent Windows service also needs 1.5 for availability windows if strict protection is enabled. Extension schedules work from the cached configuration when the desktop connection is unavailable; application enforcement requires LockIN running in the tray.

## New in 1.4.2

- Right-click an element to edit it. Backspace and Delete remove the selected elements; Ctrl+Z undoes removal. Shortcuts leave text fields alone.
- **Ctrl+N** adds an element with the current category preselected. **Escape** clears the list search. Rows and action buttons expose shortcut tooltips, and result counts show the filtered and total elements in the current category.
- The last page, category/tab, search, and page scroll are restored after reopening. This view memory is separate from protected configuration and never restores an old timer or unlock state.
- Row menus offer **Copy address** / **Copy path** to the system clipboard and **Reveal in Explorer** for desktop applications. These actions use the selected saved element and do not run the executable.
- Timer countdown tooltips show exact ending times and dates, including overlapping schedule coverage. Duration fields accept plain minutes, `90m`, `2h`, and `1h 30m`, including saved duration tags and profile entries.
- **Settings → General & connection → Completion chime** enables a Windows notification sound after the last natural timer/schedule deadline. It starts off, works from the tray, follows Windows audio settings, and stays silent when a timer is ended early.
- A subtle **Saved** indicator confirms successful local configuration writes. Failed writes keep a persistent **Not saved** state with the error in its tooltip, and the attempted edit is rolled back.

## Unified elements (1.4.1)

- **Overview** and each category share one **Elements** list for websites and Windows applications. There is no separate Applications sidebar page or category tab. **Add element** lets you choose Website or Application in the same dialog.
- Apps use the same rows, menus, timers, drag-and-drop, copy/cut/paste, delete, and undo/redo as websites. Mixed ordering survives restarts. A category's inclusion switch and count cover both types. Copying the same app into different categories is supported.
- **Shift+click** selects a visible range; **Ctrl+click** adds/removes individual elements; **Ctrl+A** selects the visible list. Copy, cut, move, drag, and remove work on mixed groups as one undoable change. Duplicate conflicts reject the entire transfer.
- The sidebar keeps connection controls, Settings, Help, and its footer within the window. Long category lists scroll independently, including at the minimum desktop height.
- Open a category for its **Elements, Timer, Filtering & protection, and Schedules** tabs. Unlock phrases, reflection steps, waiting periods, filters, and strict protection live with the category they control.
- **Profiles** in the sidebar groups independent category durations. Review the Study, Work, and Sleep templates, save a profile, and start it once. Starting is atomic; an invalid target cannot leave half a profile running. Existing category timers retain their deadlines.
- **Settings → Protection Center** shows applied domain/path and keyword rule counts, component versions, warnings, current coverage acknowledgement, and the last real test. **Test protection** checks a temporary loopback control request and a blocked request in Chrome, then verifies that installed rules match the current configuration. Browser previews cannot perform this test.
- **Settings → Rules & matching** sets defaults for whole words versus substrings and search queries versus entire URLs. Categories can override them. Website editors offer URL prefix paths and exceptions. Overlapping locks combine their blocking coverage; one lock's exception cannot bypass another lock.
- **Auto Lights Out → Today & schedules** shows the local day's schedule/timer timeline with separate lanes for overlaps, overnight periods, and day navigation.
- **Auto Lights Out → Backups & data** contains automatic snapshots, manual snapshots, review/restore, JSON import/export, and bulk website paste. Keep up to 30 local snapshots. Imports and restores preserve active timers, history, unlock progress, and protected schedule coverage. Newly active imported schedules skip their current occurrence by default, with an explicit review choice to start immediately.
- **Statistics** separates unique elapsed focus time from per-category totals. Two simultaneous 25-minute category timers contribute 25 real focus minutes and 50 summed category minutes. Test mode is excluded; old history without category IDs remains in the real total.
- **Settings → Updates → Update & verify** checks GitHub Releases, saves configuration and companion backups, refreshes the managed companion, reconnects, and runs a real blocking test. Failed companion verification restores the previous bundle. First-time Chrome installation/pairing remains a one-time manual step.

Desktop release checks use [Arsitur/LockIN](https://github.com/Arsitur/LockIN). A newer installer must be published as `LockIN_VERSION_x64-setup.exe` in a `vVERSION` GitHub Release with GitHub's SHA-256 asset digest or `SHA256SUMS.txt`. LockIN validates the origin, size, and digest before offering installation/restart. Regular active locks must finish before desktop installation. The repository alone does not provide an update until an installer release is published.

The release workflow in `.github/workflows/release.yml` validates and builds a Windows release when a version tag is pushed, or when manually run with a matching tag. It packages the installer, companion ZIP, and checksums. No tags or releases are published by a local build.

## Run

Requirements: Node.js 22.12+ (or Node.js 24+), Rust, Windows C++ Build Tools, and WebView2. Native host pairing is implemented for Windows.

```powershell
npm install
npm run tauri dev
```

For a UI preview, run `npm run dev` and open `http://127.0.0.1:1420`. Browser previews use local storage and simulate the session UI. **Real blocking requires the desktop app and paired extension.**

## Connect Chrome

Version **1.6.0** repairs an existing native-host registration when the desktop starts, preserving paired extension IDs. The companion connects automatically when Chrome starts or a browser window opens, and retries when the bridge is temporarily unavailable. The popup displays companion and bridge versions and refuses companion downgrades. A healthy desktop indicator requires matching versions and current applied-policy coverage.

1. In the desktop app, open **Chrome extension → Prepare / update companion → Open folder**. The managed folder is `%LOCALAPPDATA%\LockIN\chrome-extension`.
2. Open `chrome://extensions`, enable **Developer mode**, select **Load unpacked**, and choose that managed folder. This is a one-time setup. The project's `extension` folder and the versioned ZIP remain available for development/manual installation.
3. Copy the 32-letter extension ID.
4. In the **desktop app**, click **Chrome extension**, paste the ID, and click **Connect extension**.
5. The companion reconnects automatically after pairing. The desktop connection indicator turns green after a successful rule sync.

Pairing registers `com.lockin.bridge` under the current user's Chrome and Edge native messaging registry keys; it does not need administrator access. The host manifest points to the app executable. Pair again if you move/reinstall the executable or switch between development and installed builds.

For future updates, use **Settings → Updates → Update & verify**. Files in the managed folder are refreshed and the loaded extension reloads automatically, including updates within the same version. An extension loaded from a different folder cannot silently switch its installation path; load the managed folder once and pair its new ID. Use companion 1.6 with desktop 1.6. Previous companions retain a read-only compatibility view while you upgrade.

Updating from an older executable previously allowed that executable to overwrite the companion with its own older bundle. The desktop now updates the registered path, checks applied-rule receipts from the current host, and refuses to overwrite newer companion files. The new manifest is published after all companion scripts have been copied.

Press **Alt+Shift+L** in Chrome (or use the page context menu) to open quick add. The current domain is prefilled; choose a category to add it. The desktop app must be running, including in the tray. The native host queues this narrow request to the desktop authority instead of independently rewriting saved configuration.

## What works

- Manually add, edit, remove, search, and toggle websites. URLs are normalized to their domain.
- Create and customize categories, toggle a whole category, and start independent timers for categories, websites, and applications. Overview stays available while other timers run; each target remembers its last duration.
- More than 20 category colors, any custom hex color, and 32 searchable category icons. Appearance → Website icons switches between bundled brand SVG logos and a per-website custom icon.
- Drag to reorder websites or drop them onto sidebar categories. Hold Ctrl while dragging to copy.
- Select elements, then use **Ctrl+C / Ctrl+X / Ctrl+V**, **Delete**, **Ctrl+Z**, and **Ctrl+Shift+Z / Ctrl+Y**. Paste into the category selected in the sidebar. The row menu provides edit, copy, cut, move, and remove actions.
- Choose or save custom duration tags from 1 to 1,440 minutes. Tags are ordered by actual usage. Manage saved times in Settings → General. Sessions survive app restarts.
- Repeat schedules on selected weekdays, including overnight periods. Schedules follow the device's local timezone, including daylight saving transitions.
- Open a category's **Filtering & protection** tab to set its phrase, 0–10 reflection steps, and waiting period up to 30 minutes. Every timer snapshots its own protection. Rust validates each timer independently and persists its unlock progress across restarts.
- Enable **Test mode** in Settings → General for manual sessions that can end immediately and active schedules that can be edited, paused, or deleted. A regular manual session keeps its original unlock protection.
- Preview a custom accent and click **Save accent** to add it to your reusable palette. The theme colors surfaces, borders, illustration, controls, and icons. The extension follows the saved theme/accent, including its toolbar icon and badge. All UI copy is in English.
- Windows tray with a live countdown to the next ending timer, the active timer count, tooltip, and menu. Closing the window hides LockIN in the tray; click its icon to reopen it. Quit from the tray menu after protected Lights Out finishes (or while in test mode).
- Add Windows applications by selecting their `.exe` files. Include them in manual sessions and category schedules. Before an immediate manual start, confirmation lists only matching applications that are currently running and can be closed. If that list is empty, the timer starts directly. Delayed plans save directly.
- Local session totals, offline fonts, local persistence, and no analytics or accounts.
- Overview shows **Locked until** on active categories. New active websites added or moved into a category protected by a manual session inherit its remaining lock; schedules include active category members. Inherited domains remain blocked through the current session even if removed from the list afterward.

## Independent timers (1.3)

- In **Overview**, click the timer on a category card or beside a website, choose its minutes, then **Start timer**. Applications have the same timer action.
- Category timers include active websites/applications in that category, regardless of selection switches, including new active items added during the lock. Middle-click deactivation excludes an item from future category starts. The large **Lights Out** button starts one independent timer for each selected category.
- **Active timers** shows each countdown and unlock action. Start other timers while these run. A website covered by several timers or schedules stays unavailable until all its applicable locks finish.
- Each category and website remembers its last duration. Saved duration tags remain available and sort by usage.
- Open the category's **Filtering & protection** tab to configure its URL filter, matching overrides, strict network guard, and unlock journey. Active regular category policies stay protected; inactive categories remain editable.
- Existing settings are copied into each category on upgrade. An existing single focus session is migrated without resetting its end time or unlock progress.

## URL keyword filtering

Chrome can reject a long keyword's expanded encoded-URL regular expression. Such a rejection no longer cancels website blocking: supported encoded rules are kept, longer words fall back to basic network matching and decoded navigation checks, and the popup explains the fallback. Some encoded resource requests for those longer words rely on navigation filtering rather than a network regex. Domain rules remain applied independently of that limitation.

Open a category's **Filtering & protection** tab to enable its URL filter and edit its words. Starter words are `porn`, `sex`, `hentai`, and `fuck`; the filter is initially off so you can review the list. Its enabled filter applies only while that category has a timer, an individually timed target, or an active schedule. Words from all active categories are combined; an inactive category contributes no words.

Keyword rules block matching page/frame navigation before requests reach the server, including an image or video opened directly as a page. Embedded assets (images, media, scripts, stylesheets, fonts and API requests) are excluded from keyword matching: words inside opaque thumbnail IDs or signed asset URLs do not describe their contents and can break unrelated pages. Use **NSFW Image Guard** for image content filtering. Explicit website/domain locks continue to block all request types. Single-page navigation and URL fragment changes also trigger decoded local navigation checks. Default matching is a substring anywhere in the address: `sex` also matches `essex`. Select **Whole words** to avoid that match, or **Search queries only** for Google, Bing, and DuckDuckGo search pages. Chrome's regex limits can require a simpler encoded or literal network fallback; Protection Center and the popup report affected words. This does not inspect page text or images. Cached/downloaded content is outside network request filtering. Filtering settings stay protected during regular Lights Out.

## Optional strict Windows network guard

An ordinary unpacked Chrome extension cannot make itself impossible to disable or uninstall. Google restricts force installation of off-store extensions to managed environments; see [Google's Windows extension policy documentation](https://support.google.com/chrome/a/answer/7532015?hl=EN). LockIN therefore provides a separate, optional Windows service rather than presenting a browser-only switch as tamper-proof.

1. In the category's **Filtering & protection** tab, select **Set up Windows service**, review the behavior, and approve the Windows administrator/UAC prompt.
2. Wait for **Service ready**. Windows Defender Firewall must be enabled on all profiles; LockIN reports a configuration error instead of claiming protection when it is off.
3. Turn on **Strict network protection**. Connect the Chrome companion before starting a manual strict session.

During strict Lights Out, the service records the current deadline in an administrator-protected folder. If the companion is disabled, removed, closed, or stops responding, after the heartbeat timeout (about six seconds, subject to system load) it enables a named Windows Firewall rule that blocks **all outbound network traffic across the computer**, including other apps and browsers. Once triggered, reconnecting the extension does not release that lock. It ends at the recorded deadline. The service runs independently of the desktop window and starts with Windows; the deadline is persisted across restarts.

Strict sessions cannot end early. Test mode does not arm new strict locks, and strict protection cannot be switched to test mode during an active regular lock. Do companion/service updates while strict Lights Out is inactive. Setup alone does not block traffic, and this feature remains off until explicitly enabled.

This is protection against the simple browser disable/remove bypass, not protection against all local tampering: editing local configuration/heartbeat files or using administrator privileges to change services, firewall rules, or the clock can undermine it. It does not make an unpacked extension itself undeletable. The privileged installer and live firewall enforcement have **not been executed against the development computer**; unit tests cover the watchdog deadline/latch/restart behavior, and normal desktop/extension behavior is exercised separately.

Strict network protection is configured separately for each category and arms only for its active regular timers or schedules. If you already installed the 1.2 service, use **Update Windows service** after existing locks finish; 1.3 requires the updated service to understand independent timers. The service is not installed or activated by building or testing the app.

The service is `LockINNetworkGuard`; its protected executable, configuration, status, and deadline are in Windows' ProgramData known folder under `LockINNetworkGuard`. Only the app's named firewall rule, `LockIN.StrictNetworkGuard.Outbound`, is changed. Other firewall policies are preserved.

Administrator emergency recovery, if needed: run the installed application with `--recover-network-guard` from an **elevated** terminal. This places a protected recovery signal, disables only LockIN's firewall rule, and lets the service stop. Reinstall/update the service through the app to re-arm it afterward. The inactive service can be removed with `sc.exe delete LockINNetworkGuard` from an elevated terminal.

## Blocking behavior

The extension uses Chrome's `declarativeNetRequest` **block** action. Whole-domain locks block requests to that domain and its subdomains, plus requests initiated by pages on those domains, including fetch/XHR, media, and WebSockets. Path-scoped locks apply to matching URL prefixes; exceptions allow their configured prefixes unless another active lock blocks them. Keyword rules still apply to website exceptions. Newly blocked tabs reload to terminate existing connections. Chrome displays its own blocked-request error for domain/path rules.

The extension controls network access **inside the connected Chrome profile**. It does not disable the computer's internet connection or cover unpaired browsers or incognito profiles. Related domains are separate: add `twitter.com` alongside `x.com`, or `youtu.be` alongside `youtube.com`, if you want those covered too. Browser-internal pages and already downloaded local content are outside the extension's scope.

The extension caches the last desktop configuration, keeps rules across browser restarts, and evaluates timer and schedule boundaries locally. A native messaging connection normally syncs every two seconds; Chrome alarms provide reconciliation after service-worker suspension. Sleep or browser suspension can delay a boundary until Chrome resumes.

Middle-click a website or application to deactivate it in its category, or use **Actions → Deactivate in category**. It stays visible and saved, with an **Inactive in category** label. Category timers, profiles, and schedules skip these items. Middle-click again to reactivate. Explicit individual timers and schedule targets still work. Existing manual timers keep their captured coverage, and active regular schedules retain their protection.

Schedules include active websites and applications in the selected categories, regardless of their Overview selection switches. **All day (24 hours)** covers midnight to midnight on the selected weekdays; **Every day** selects the whole week. Recurring schedules have no expiry by default. Optionally enable **Automatically deactivate** and choose a date and time, for any schedule type. The desktop and cached browser companion stop that schedule at the deadline; other overlapping locks still apply. Creating, editing, or enabling a schedule that includes the current time asks for **Close**, **Accept**, or **Next time**. Close discards the proposed change; Accept starts the current occurrence; Next time saves the schedule but skips only this occurrence, including overnight periods.

Outside test mode, active schedules cannot be edited, paused, or removed until their end time, and protected domains/apps cannot be removed from active coverage. Category timers preserve their original domains and paths and extend to newly added items in their protected categories. Individual website/app timers cover only their own targets. Ending one timer never releases another timer or an active schedule. Overlapping schedules and sessions keep an item blocked until all applicable periods finish.

Application blocking uses a Rust guard that inspects matching executable paths every 250 ms and terminates selected processes, including new launches. **Apps can briefly start before the guard closes them.** This is not a Windows policy that denies execution before process creation. Keep LockIN running in the tray. Save work in selected apps before a manual session or scheduled interval; those apps are closed automatically. Windows system executables and LockIN itself are excluded. Elevated applications may require matching administrator privileges; access failures are shown in Applications. Apps with the same filename in a different folder are not targeted.

LockIN is a personal focus tool. Its optional network guard adds an administrator-installed firewall service, but does not make the device tamper-proof.

## Storage and architecture

- `src/`: Svelte UI, typed model, and Tauri/browser storage adapter.
- `src-tauri/`: Rust session authority, validation, atomic JSON persistence, tray countdown, executable guard, Windows bridge registration, and native messaging host.
- `extension/`: Browser companion, URL/domain rules, schedule reconciliation, quick add, and popup.
- `%LOCALAPPDATA%\LockIN\state.json`: Desktop state, independent active timers, category policies, history, and per-timer unlock progress.
- `%LOCALAPPDATA%\LockIN\com.lockin.bridge.json`: Native host manifest.

Chrome starts a separate instance of the same executable in native messaging mode. It reads the saved configuration and can queue a validated quick-add request or refresh the fixed managed-extension folder. The desktop app owns state changes and rejects stale configuration revisions so a browser addition cannot silently disappear under a concurrent edit.

## Build and verify

```powershell
npm run check
npm run build
npx playwright install chromium
npm test
npm run test:rust
npm run tauri build
```

The real Chrome/native bridge regression test uses only a temporary Chrome profile, disposable state, and a uniquely named registry host. After building the verification executable, run `$env:LOCKIN_TEST_NATIVE_EXE = (Resolve-Path 'src-tauri/target/debug/lockin.exe').Path`, then `npx playwright test tests/bridge-native.spec.ts`. It reproduces a 1.2 host, verifies the companion refuses its timer-less snapshot, repairs the test registration, and verifies that Chrome blocks an actual request after connecting to the current executable.

After building, `node scripts/smoke-native.mjs` checks the executable's native messaging protocol in an isolated temporary data folder. `node scripts/smoke-desktop.mjs` launches an isolated WebView2 instance and verifies the actual Rust commands reject premature unlocks and persist progress. Temporary test data is removed afterward.

On Windows, LockIN recreates its interface if its WebView2 renderer crashes or becomes unresponsive, or its browser process exits. Native timers and tray enforcement keep running; a hidden tray window stays hidden. Recovery events and process exit details are recorded locally in `%LOCALAPPDATA%\LockIN\ui-recovery.log` (bounded to 64 KB). After building the verification executable below, `node scripts/smoke-ui-recovery.mjs src-tauri/target/debug/lockin.exe` crashes disposable renderer/browser processes and verifies that the same native process and timer survive, including recovery while hidden in the tray.

If another LockIN instance is open, build the desktop smoke binary with `npm run tauri build -- --debug --no-bundle --config tests/tauri-smoke.conf.json`, then run `node scripts/smoke-desktop.mjs src-tauri/target/debug/lockin.exe`. That configuration uses a separate Windows instance identifier, so verification does not focus or alter your running app. It also verifies native drag-and-drop, a ticking tray countdown, and real executable termination/relaunch protection with a harmless test process.

For the first upgrade to 1.4, finish protected locks, quit the older app from the tray, run the new installer, and open LockIN. Go to **Settings → Updates → Update & verify**, then **Protection Center → Test protection**. If the companion was loaded from a different folder, load the managed folder once and pair its ID. Reconnect replaces an existing native host connection so the new executable is used.

The Windows installer is written to `src-tauri/target/release/bundle/nsis/`. Load the unpacked extension separately; it is not published to the Chrome Web Store.

Fonts are bundled under `public/fonts` with their SIL Open Font License files. Run `python scripts/vendor-fonts.py` to refresh them. The app makes no external network calls for fonts, icons, or analytics.
