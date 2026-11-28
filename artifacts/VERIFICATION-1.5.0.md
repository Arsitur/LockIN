# LockIN 1.5.0 verification

Validated locally on Windows, 2026-11-09.

- Svelte/TypeScript: 0 errors, 0 warnings.
- Final complete Playwright suite: **65 passed**, including the gated real native bridge/Chrome case. That case verifies the old bridge is rejected, normal category timers block real requests after reconnecting, both new schedule types block their individual targets, unselected domains remain accessible, and Protection Center's real control/block probe succeeds.
- New schedule coverage includes half-open one-time deadlines, independent profile durations, allowed windows and blocked complements, unselected weekdays, overnight periods, Chisinau DST gaps/repeated hours, timeline clipping, reference pruning without altering active legacy rules, and per-target category keyword activation.
- The real cached-companion boundary/membership cases also passed in three consecutive targeted runs after making the fixture wait for extension initialization. They verify activation/expiry without a desktop connection, no network request reaching the blocked test endpoint, duplicate category buttons, live membership changes, shortcut settings access, and an unassigned shortcut.
- Final Rust suite: **27 passed, 1 intentionally ignored process fixture**. Coverage includes direct site/application schedules, policy locks, the next availability opening, finite weekly strict leases, and readiness checks when leaving Test mode or moving future targets into a strict category. The executable fixture is exercised by integration tests.
- Isolated verification desktop smoke passed: app termination/restoration, independent timers and policies, unlock protection, native quick add, managed companion contents, state persistence, and tray countdown. It uses a separate application identity and temporary data.
- The final production executable passed framed native protocol 4, applied-rule acknowledgement, exact embedded-companion file checks (including schedules.js), component preparation, and downgrade rejection.
- Production Vite and Windows NSIS builds succeeded. Installer and executable product versions are **1.5.0**. All companion ZIP files match the extension source byte for byte; final release SHA-256 digests were recomputed and verified.
- Schedule creation and Today were visually inspected. At 800×650 the form's submit remains reachable by scrolling and the document has no horizontal overflow. Captures are in previews-1.5.0.
- The inherited mri lockfile version/URL mismatch was corrected against its installed package metadata and matching integrity digest; the resolved package is 1.2.0.

No installer was run, no GitHub release was published, and no real browser profile, active user timer, system clipboard, completion sound, or optional Windows firewall service was changed by verification.

See README-1.5.0.md for usage and SHA256SUMS-1.5.0.txt for package integrity.
