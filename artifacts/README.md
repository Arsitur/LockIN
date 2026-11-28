# LockIN 1.7.0

Install LockIN_1.7.0_x64-setup.exe after finishing protected locks and quitting the previous app from its tray. Existing configuration is retained. Then open Settings → Updates → Update & verify for Chrome/Edge, and reload already-open web pages. For Firefox, prepare the new companion and reload the temporary add-on. Permanent Firefox installation still requires signing.

## Overview and daily use

- Overview adapts to active timers and schedule occurrences, showing the next release and the final current release. The decorative orb is hidden during focus.
- The Overview **Duration / until a time / after a delay** action opens the same three-mode composer for all selected categories. Each category still gets its own authoritative timer.
- Settings → Appearance adds Comfortable/Compact list density, 100/110/125% secondary text scaling, and higher contrast. Selection checkboxes prepare quick starts; clock badges show future schedules; lock badges show actual active coverage.
- A persistent header status opens Protection Center. It distinguishes browser preview, disconnected protection, verified coverage, partial coverage, and image-filter warnings, including missing packages and old scanners needing a page reload.
- Click an element's state/lock badge to inspect applicable timers and schedules, captured unlock steps/wait/phrase requirements, and when current overlapping locks all release.
- In a category or element timer, choose the timing and **Pin this setup to Overview**. Profiles also offer **Pin to Overview**. Pinned actions start their configured timer/plan; application closing retains confirmation. Recent setups can be repeated. Profile recents capture individual category durations so subsequent profile edits do not change the repeated setup.
- Element sorting includes Manual, Name, Recently added, Category, and Next unlock. Manual order is retained and the selected sort view is remembered. Older elements without creation timestamps retain their prior stable order for that sort.
- Group dragging shows a visible Move/Copy count and destination, identifies duplicates/protection conflicts before dropping, and retains atomic transfer/undo. Use Manual order for row rearrangement; other views still permit category transfers.

## Schedules, testing and setup

- Auto Lights Out → Today & schedules adds a **Week** view. Drag future intervals or resize their ends with 15-minute snapping, then review and Apply change. Arrow keys move a focused interval. Clicking opens the exact-time editor. Active regular rules stay protected. Repeating time changes affect every selected weekday and are described before applying; dragging an occurrence to another day updates that weekday. Available-only rules show their permitted windows.
- Settings → General & connection → Advance warning optionally enables reminders 1–60 minutes before scheduled blocking. Windows notifications include a Review plan action; the application also shows an in-app warning. The app must remain running in its tray. Windows notification delivery follows the user's OS settings; onscreen actions open the relevant plan.
- Category → Filtering & protection → Try a URL previews domain/path matching, exceptions and keyword priority locally without opening that website or changing live protection.
- Help → Open setup walkthrough guides adding elements, pairing a browser, and running the real Protection Center test. It is optional and dismissible.

## Global NSFW Image Guard settings

Open **Plugins → NSFW Image Guard → Settings & preview**. Categories now assign the plugin and link to that global configuration; they have no per-category blur/sensitivity controls. The same settings apply to every assigned category. Global changes remain protected while any assigned regular category lock is active; Test mode retains editing.

The hidden 99% confidence floor from 1.6.1 is removed. **Balanced** starts at 65% combined Porn/Hentai scoring. **Selective** uses 95% individual explicit scores; **Strict coverage** uses lower explicit thresholds and includes suggestive content. These are model scores, not certainty: lower thresholds catch more content and can blur safe images.

Controls include global enable/disable, individual/combined scoring, separate Porn/Hentai/Sexy thresholds, optional hentai/suggestive classes, blur/pixelation/cover and strength, pending/unreadable behavior, images/backgrounds/video posters, viewport/full-page scope, preload distance, minimum image size, scan pacing, hidden-tab pause, bounded result cache, processing backend, excluded domains, and bounded retries after unreadable results. Video streams are not analyzed. Poster filtering releases when playback starts. Multilayer CSS backgrounds and restricted/closed-shadow content remain outside complete coverage.

**Try an image locally** runs the real installed model inside the desktop app before activating a category. It displays five class scores, local processing time and the selected visual treatment. Images are never uploaded or saved as part of configuration. The preview's heavy model runtime is loaded on demand.

Keep the existing NSFW model installed; its verified 1.0.0 weight package remains compatible. Update the companion and reload pages to change the scanner runtime. Use Balanced first; choose Strict coverage or lower thresholds if explicit images are missed. Enable suggestive detection if you also want that model class filtered. Adjust pending/failure behavior to choose between immediate visibility and provisional blur. Entire-page scanning and a larger preload distance require more work; viewport scanning, GPU/Auto and result caching are the lighter defaults.

Browser packages: LockIN-Chrome-extension-1.7.0.zip; LockIN-Firefox-1.7.0-unsigned.xpi; LockIN-Firefox-1.7.0-source.zip. Firefox signing is prepared only; see Firefox-signing-1.7.0.md. No release was published or installer run on this computer by the verification process.
