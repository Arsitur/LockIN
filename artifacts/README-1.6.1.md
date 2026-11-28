# LockIN 1.6.1

Install LockIN_1.6.1_x64-setup.exe after finishing protected locks and quitting the previous app from its tray. Existing configuration is retained. Then use Settings → Updates → Update & verify for Chrome/Edge. Reload already-open web pages so their image scanner uses the new runtime. For Firefox, prepare the companion and reload the temporary add-on; permanent installation still needs a signed XPI.

## Three ways to start Lights Out

Open a category/element timer and choose:

- **For a duration**: start now for 20m, 90m, 2h, etc.
- **Until a time**: start now until an exact local clock time. Earlier times mean tomorrow; the dialog shows which day. Deadlines remain exact to the selected minute and do not overwrite your usual duration preset. The next actual occurrence is selected across repeated daylight-saving hours; deadlines are bounded to the next 24 hours.
- **After a delay**: for example, start after 1h and block for 20m. This creates a one-time plan in Auto Lights Out. It can be edited/canceled before starting; normal active-lock protections apply after it starts. Keep LockIN running in the tray. Apps require confirmation before the plan is saved and are closed at the planned start.

The category Timer panel includes a link to these timing options. Category plans include all websites/apps, regardless of their overview selection switches.

## Completion sound

Settings → General & connection → Completion chime. The app now plays an included 0.9-second WAV instead of relying on Windows' default notification event. **Test sound** uses the same audio path and displays a concrete playback error when Windows cannot start it. Check LockIN’s volume/output in the Windows mixer if it is muted. The chime is opt-in and plays only when the last active timer/schedule finishes naturally, including in the tray; early cancellation stays silent.

## Selective, lighter image filtering

- Only a single **Porn** or **Hentai** score of at least **99%** triggers concealment. You can raise the minimum confidence to **99.9%** in category → Plugins. Old aggressive settings automatically receive the 99% runtime floor. Suggestive scores are ignored and ambiguous scores are never added together.
- Images remain visible during analysis and when unreadable. Videos and their posters are excluded. This deliberately favors fewer false positives, so some explicit images may remain visible. A model score is not a guarantee of certainty.
- Work is limited to visible/near-viewport images, paused in hidden tabs, and scheduled during idle time. A bounded per-page URL/model cache avoids repeated inference for duplicate images and style changes. Periodic full-page rescans are removed. Images smaller than 48px in either rendered dimension and multilayer CSS backgrounds are skipped.
- Models and classification remain local. Existing independent plugin model packages remain compatible; you do not need to download the same weights again. Update the companion and reload open pages to change its scanner runtime.

Chrome companion: LockIN-Chrome-extension-1.6.1.zip. Firefox: LockIN-Firefox-1.6.1-unsigned.xpi and LockIN-Firefox-1.6.1-source.zip; see Firefox-signing-1.6.1.md for later private signing. No store upload or signing was performed.
