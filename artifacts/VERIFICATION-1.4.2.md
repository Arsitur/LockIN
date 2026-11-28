# LockIN 1.4.2 verification

Validated locally on Windows, 2026-11-08.

- Svelte/TypeScript: 0 errors, 0 warnings.
- UI/Chrome coverage: 55 distinct cases passed across full and targeted runs. The gated real native bridge case passed separately against the 1.4.2 verification executable.
- Final comfort/native bridge run: 9 passed. This includes right-click editing, Backspace/Delete with text-field and hidden-tab protection, Ctrl+N category selection, Escape/search counts, view/tab/scroll restoration, plain-text clipboard values, friendly timer/preset/profile durations, exact deadline tooltips, explicit save failures/recovery, and opt-in chime persistence.
- Rust: 23 passed; the separate process fixture is intentionally ignored by the unit runner and exercised by guard integration checks. Completion sound transitions cover remaining timers, the final natural expiry, silence after early ending, disabled sound, and duplicate suppression.
- Isolated native desktop smoke passed, including registration/validation of the clipboard and Explorer commands, opt-in sound defaults, app copy/undo, executable guard, session/profile/unlock persistence, update recovery, and tray countdown.
- Production Vite and Windows NSIS builds succeeded. The final packaged executable passed the native protocol, current companion contents, and downgrade-refusal checks. Installer/executable product versions are 1.4.2. Companion ZIP contents and all release SHA-256 digests were verified.
- New controls visually inspected; the preview has no horizontal page overflow at 430 pixels.

Clipboard values were tested through a browser stub; tests did not replace the user's system clipboard. Explorer was not opened and no completion sound was played during checks. Native integration used temporary state and a separate application identity. The user's running application, settings, browser profile, and optional firewall service were not changed. The installer was built and packaged, not installed.

See `README-1.4.2.md` for the feature locations and `SHA256SUMS-1.4.2.txt` for package integrity.
