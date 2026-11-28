# LockIN 1.6.0

Install LockIN_1.6.0_x64-setup.exe after finishing protected locks and quitting the previous app from its tray. Existing configuration is preserved. Open Settings → Updates → Update & verify to refresh the matching Chrome/Edge companion. Real image filtering needs the new companion's site-access permission.

## Plugins

1. Open Plugins below Profiles and install NSFW Image Guard. It downloads its verified 2.6 MB model once. Alternatively extract LockIN-plugin-nsfw-guard-1.0.0.zip, choose Import plugin, and select its .lockin-plugin.json file; sibling model files make this installation offline.
2. Choose Add to category and select your category (including your existing ~! category). Open that category → Plugins.
3. Choose Soft blur, Strong blur, Pixelate, or Hide image; adjust strength and sensitivity. Enable/disable suggestive-image detection before a regular lock starts.
4. Start the category's timer/profile/schedule. The image plugin works across supported web pages only while that category has an effective lock. Other categories do not activate it. Plugin-only categories can start a timer too.

Images stay local. Pending/unreadable images remain concealed. Classification can miss content or cover safe images. Video streams, browser-internal/restricted pages, inaccessible/closed-shadow content, and arbitrary canvas drawings are not scanned. Browser site access must be granted. Pixelation uses a local replacement image and retains strong blur if a page blocks that replacement.

Hide YouTube Shorts is a second small plugin for hiding Shorts links/shelves. Compatible plugin packages can be imported/updated without reinstalling the desktop app. Regular active locks prevent weakening settings, updating, or uninstalling an assigned plugin. Test mode retains its normal editing behavior.

## Firefox desktop

1. Open Browser extension → Browser → Firefox.
2. Click Prepare Firefox companion, then Open Firefox folder. Pairing is automatic; no ID to copy.
3. In Firefox 142+, open about:debugging#/runtime/this-firefox → Load Temporary Add-on → select manifest.json from that folder.
4. Open the popup, confirm the desktop connection, and run Test protection in the app's Protection Center.

This is a temporary developer installation and lasts until Firefox closes. Standard Firefox requires Mozilla signing for permanent installation. LockIN-Firefox-1.6.0-unsigned.xpi and LockIN-Firefox-1.6.0-source.zip are prepared for private/unlisted signing. No Mozilla account, signing request, or public listing was created. See Firefox-signing-1.6.0.md. Firefox add-ons update through Firefox's signed distribution flow; a temporary install must be reloaded from its updated folder. The app prepares that folder and reports this requirement explicitly.

The result-count row below the element toolbar now has its own height, padding, and separator; the text no longer touches or clips into the line.
