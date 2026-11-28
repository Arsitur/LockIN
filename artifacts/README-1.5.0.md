# LockIN 1.5.0

Install `LockIN_1.5.0_x64-setup.exe` after finishing protected locks and quitting the previous desktop app from its tray. Open LockIN, then use **Settings → Updates → Update & verify** for the matching companion. Configuration and existing deadlines are preserved. If Chrome is connected to an older host, use **Reconnect to desktop** in the popup.

## Extension

- The current website shows **Already in …** with its categories. Already-added category buttons are disabled, and parent-domain coverage is identified separately.
- **Edit shortcut** opens Chrome/Edge's extension shortcuts page. Set the LockIN action shortcut there; the popup displays its current assignment when reopened or focused.

## Start once, later

- Open a category or element's timer and choose **Start later**. Alternatively choose **Auto Lights Out → New schedule → Start later · one time**.
- Choose **After a delay** with `1h`, then **Block for** `20m`; or choose **At a specific time** and enter a date/time.
- In **Profiles**, **Schedule [profile]** plans all its categories together. Each category keeps its saved duration. The plans capture these durations and can be managed separately under Auto Lights Out.
- Edit, pause, or delete before the start. Active blocking periods stay protected until their release time, except in Test mode. Completed plans remain visible until removed.

## Available only

Choose **Auto Lights Out → New schedule → Available only · recurring**. Select categories, websites, or applications, the available hours, and their starting weekdays.

For example, Monday–Friday 18:00–19:00 permits use only during those weekday windows. It blocks all other hours and the whole weekend. A 22:00–06:00 Monday window stays available through Tuesday at 06:00. Independent timers and other rules still apply during an available window.

If the new rule blocks right now, **Accept** starts it, **Next time** skips this current blocking period, and **Close** discards the changes. The review shows the actual release date/time. Test mode allows editing active rules. Today displays both blocked periods and available windows.

Category rules include every category element regardless of its Overview inclusion switch. Individual rules include only their selected elements and activate the associated category's filtering/protection while blocked. Configure exceptions before a regular blocking period begins.

Keep LockIN running in the tray to enforce application rules. The companion can apply saved website schedules without its desktop connection. If you use the optional strict Windows service, update it through its existing setup before using new rules; a disconnected strict lease retains a finite, recorded release deadline.

These packages were built locally; the installer was not installed and no GitHub release was published automatically.
