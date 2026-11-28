# LockIN 1.7.1 Firefox signing

Submit `LockIN-Firefox-1.7.1-unsigned.xpi` for unlisted signing in Mozilla Add-ons. Provide `LockIN-Firefox-1.7.1-source.zip` when Mozilla requests source. The add-on ID stays `lockin@arsitur.github.io`, so an existing desktop pairing can be reused.

Run `npm ci` and `npm run build:extension` with Node 22.13 or later. Copy `extension/` into a staging folder and replace its `manifest.json` with `manifest.firefox.json` to reproduce the Firefox bundle.

Install the signed XPI in Firefox and open the browser to reconnect. A temporary installation through `about:debugging` lasts until Firefox closes.

[Mozilla signing and distribution instructions](https://extensionworkshop.com/documentation/publish/signing-and-distribution-overview/)
