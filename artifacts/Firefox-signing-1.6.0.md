# Firefox private signing package — LockIN 1.6.0

Prepared files: LockIN-Firefox-1.6.0-unsigned.xpi and LockIN-Firefox-1.6.0-source.zip. Add-on ID: lockin@arsitur.github.io. Target: Firefox desktop 142+ on Windows with the LockIN desktop application. No browser signature checks were disabled.

The owner chose to prepare these packages for later signing and does not currently have a Mozilla Add-ons account available. No signing credentials were requested or used, no package was uploaded, and no public listing was created.

For permanent installation, create/sign into Mozilla Add-ons Developer Hub, submit this XPI with the self-distributed/unlisted option, and provide the source ZIP when requested. Download Mozilla's signed XPI after approval and install that signed file in Firefox. Keep the same add-on ID for future updates; native pairing uses that stable ID. Do not change the signature preferences in normal Firefox profiles.

Official signing instructions: https://extensionworkshop.com/documentation/publish/signing-and-distribution-overview/ and https://extensionworkshop.com/documentation/publish/self-distribution/ .

Reproduce the browser bundles from source:

1. Use Node 22.13 or newer in the Node 22 line, then npm ci.
2. Run npm run build:extension. This bundles src/extension/content.ts with TensorFlow.js 4.22.0 and bundles extension/background.js into firefox-background.js. No remote executable code is loaded.
3. Copy extension to a clean folder and replace its root manifest.json with manifest.firefox.json. That is the Firefox add-on. The source ZIP also includes the native host implementation for review/context.
4. npm exec web-ext -- lint --source-dir <Firefox folder>. The prepared package passed with zero errors, notices, and warnings.

The image detector is the NSFWJS MobileNetV2 model pinned by HTTPS URL, byte count, and SHA-256 in plugins/nsfw-guard.lockin-plugin.json. Models are separately installed by the native desktop app, transferred locally in bounded native messages, verified, and cached in the companion. They are model data, not JavaScript. The shipped model's MIT license and TensorFlow's Apache license/notices are retained. No image or prediction is uploaded to a remote analysis service. The manifest declares no user-data collection.

Temporary testing is already supported: extract the unsigned XPI or use the desktop-prepared Firefox folder, then load manifest.json with about:debugging's Load Temporary Add-on. The developer install is removed when Firefox closes.

The prepared manifest has no automatic Firefox update feed. Future signed XPI versions can be installed manually through Firefox. A self-hosted update manifest/update_url can be added before signing once a distribution URL is chosen.
