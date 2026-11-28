# LockIN 1.4.1 verification

Validated locally on Windows, 2026-11-08.

- Svelte/TypeScript: 0 errors, 0 warnings.
- Full UI/Chrome suite: 46 passed; the separately gated native bridge test was skipped in that run, then passed against the 1.4.1 verification executable.
- Final element suite: 7 passed, covering shared Overview/category lists, shared creation flow, mixed range selection, Ctrl toggling, group clipboard/move/delete, atomic duplicate rejection, mixed drag order, Ctrl drag, undo/redo, persistence, active scheduled app coverage, and the compact sidebar.
- Rust: 22 passed. The separate process fixture is intentionally ignored by the unit runner and exercised by the owned guard integration checks.
- Native desktop smoke: actual application copy between categories and undo, native drag-and-drop, session/profile persistence, protected unlock progress, update recovery, executable guard enforcement/restoration, and tray countdown passed using temporary data and the verification application identity.
- Real Chrome/native messaging regression: old bridge rejection, current host reconnection, actual domain denial, applied-policy acknowledgement, and local blocking canary passed.
- Final production build and NSIS installer succeeded. The packaged executable passed native messaging, companion content equality, and downgrade-refusal checks. Companion ZIP contents and release SHA-256 checksums were verified.
- Unified list, selection toolbar, element type picker, and the sidebar at 650 pixels were visually inspected. Category scrolling keeps Settings, Help, connection controls, and the footer inside the sidebar.

The user's running LockIN processes, settings, browser profile, and optional Windows firewall service were not changed. The installer was built and packaged, not installed. See `README-1.4.1.md` for installation and gestures; checksums are in `SHA256SUMS-1.4.1.txt`.
