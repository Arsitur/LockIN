# LockIN 1.4.0 verification

Validated locally on Windows on 2026-11-08.

- Svelte/TypeScript: 0 errors, 0 warnings.
- Full Playwright UI and real Chrome suite: 41 passed, including the native messaging bridge regression.
- Final targeted run after the last changes: 8 passed (1.4 UI/data behavior, real path/exception/encoded keyword requests, and Chrome-to-Rust blocking canary).
- Rust: 21 passed; the separate harmless process fixture is intentionally ignored by the unit-test runner and exercised by guard integration checks.
- Isolated native desktop: profile starts are atomic, category deadlines remain independent, backup/restore preserves timers and unlock progress, failed component verification recovers the previous bundle in the background, executable guard closes the owned fixture, and the tray countdown ticks.
- Final packaged executable: native messaging framing, versioned applied-policy acknowledgement, bundled companion contents, and downgrade refusal passed.
- Production Vite build and Windows NSIS installer build succeeded. Executable and installer product versions are 1.4.0.
- New screens visually inspected; timeline alignment and overlapping lanes checked; minimum desktop width of 800 pixels has no page overflow.

The native checks used temporary state and browser profiles. The user's running LockIN processes, configuration, browser extension, and optional Windows firewall service were not changed. The installer was built, not installed on this computer. GitHub's latest-release endpoint currently returns 404; no installer release was published by this work. The release workflow and SHA-256-checked desktop update flow are prepared locally.

Use `SHA256SUMS-1.4.0.txt` to verify the installer, portable executable, and companion ZIP. See `README-1.4.0.md` for installation and feature locations.
