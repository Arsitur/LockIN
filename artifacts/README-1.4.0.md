# LockIN 1.4.0

## Install

1. Finish regular protected timers/schedules and quit the old LockIN from the tray.
2. Run `LockIN_1.4.0_x64-setup.exe`, then open the installed app. Existing configuration, active timer deadlines, and unlock progress are migrated in place.
3. Open **Settings → Updates → Update & verify**. The managed companion reloads, reconnects, and runs an actual local blocking test. If an older native connection remains, click **Reconnect to desktop** in the popup.
4. Check **Settings → Protection Center** for App, Bridge, and Companion **1.4.0**, current coverage, warnings, and a successful **Test protection**.

If Chrome was loaded from another folder, use **Chrome extension → Open folder**, load `%LOCALAPPDATA%\LockIN\chrome-extension` once at `chrome://extensions`, and pair its ID. Future component updates use the same folder.

## Find the new features

- Click a **category**: websites, applications, timers, filtering/matching, unlock protection, and schedules together.
- **Profiles** in the sidebar: review Study/Work/Sleep templates or create a preset with independent category durations.
- **Settings → Rules & matching**: whole words or substrings, search queries or full URLs. Category overrides are in the category panel. Website editors contain path prefixes and exceptions.
- **Auto Lights Out → Today & schedules**: a local-day timeline with overnight intervals and separate lanes for overlaps.
- **Auto Lights Out → Backups & data**: automatic/manual snapshots, restore review, JSON import/export, snapshot chart, and bulk website paste. Newly active imported schedules skip this occurrence by default; you can explicitly start them during review. Existing locks remain protected.
- **Auto Lights Out → Statistics**: unique focus time, category totals, and the past seven days. Simultaneous timers count once in real focus time. Test mode is excluded.
- **Settings → Protection Center**: actual applied rule counts, policy acknowledgement, versions, warnings, and a real loopback blocking test.
- **Settings → Updates**: backup, prepare, reconnect, test, and companion rollback after failed verification. Desktop updates use GitHub Releases from Arsitur/LockIN, with a checked SHA-256 digest and an explicit install/restart action.

A public repository needs a published installer release before desktop updates become available. `.github/workflows/release.yml` prepares verified release assets when a matching version tag is pushed or the workflow is manually run. No release was published by this local build.

Chrome can reject complex encoded keyword expressions. The companion uses supported simpler rules and reports partial encoded-resource coverage, while decoded navigation checks continue to apply. Domain/path blocking remains independent of this limitation. Browser previews simulate the UI and do not claim successful native blocking tests.

The optional Windows service was not installed or armed during verification. Its behavior and administrator setup remain explicit in each category. See the main README for the scope of extension, application, and strict network protection.
