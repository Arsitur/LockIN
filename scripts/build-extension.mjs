import { build } from 'esbuild';
import { readFile, writeFile, mkdir, copyFile } from 'node:fs/promises';
const pkg = JSON.parse(await readFile('package.json', 'utf8'));
const chrome = JSON.parse(await readFile('extension/manifest.json', 'utf8'));
chrome.version = pkg.version;
chrome.background = { service_worker: 'chrome-background.js', type: 'module' };
await writeFile(
  'extension/manifest.json',
  JSON.stringify(chrome, null, 2) + '\n',
);
await build({
  entryPoints: ['src/extension/content.ts'],
  bundle: true,
  format: 'iife',
  target: ['chrome128', 'firefox128'],
  outfile: 'extension/content.js',
  minify: true,
  legalComments: 'external',
});
await build({
  entryPoints: ['src/extension/focus-content.js'],
  bundle: true,
  format: 'iife',
  target: ['chrome128', 'firefox128'],
  loader: { '.css': 'text' },
  outfile: 'extension/focus-content.js',
  minify: true,
});
// Bundle the worker imports so Chrome can restore the native bridge on cold starts.
await build({
  entryPoints: ['extension/background.js'],
  bundle: true,
  format: 'esm',
  target: ['chrome128'],
  outfile: 'extension/chrome-background.js',
  minify: false,
  legalComments: 'external',
});
await build({
  entryPoints: ['extension/background.js'],
  bundle: true,
  format: 'iife',
  target: ['firefox128'],
  outfile: 'extension/firefox-background.js',
  minify: false,
  legalComments: 'external',
});
const firefox = structuredClone(chrome);
delete firefox.minimum_chrome_version;
firefox.background = { scripts: ['firefox-background.js'], persistent: false };
firefox.browser_specific_settings = {
  gecko: {
    id: 'lockin@arsitur.github.io',
    strict_min_version: '142.0',
    data_collection_permissions: { required: ['none'] },
  },
};
await writeFile(
  'extension/manifest.firefox.json',
  JSON.stringify(firefox, null, 2) + '\n',
);
await mkdir('extension/licenses', { recursive: true });
await copyFile(
  'plugins/LICENSE-TensorFlow.txt',
  'extension/licenses/TensorFlow.txt',
);
console.log(
  'Built local image runtime and bundled browser backgrounds; both companion manifests are ' +
    pkg.version +
    '.',
);
