import {ensurePluginModel} from './plugin-fixtures.mjs';
import webExt from 'web-ext';
import {
  mkdtemp,
  mkdir,
  cp,
  copyFile,
  readFile,
  writeFile,
  rm,
} from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve, relative } from 'node:path';
import { createServer } from 'node:http';
import { execFileSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import assert from 'node:assert/strict';
await ensurePluginModel();
const root = await mkdtemp(join(tmpdir(), 'lockin-firefox-test-')),
  ext = join(root, 'extension'),
  host = join(root, 'host.exe'),
  name = `com.lockin.verification.${randomUUID().replaceAll('-', '')}`;
const registry = String.raw`import winreg,sys
name=sys.argv[1]
assert name.startswith('com.lockin.verification.') and name.replace('.','').isalnum()
path='Software'+chr(92)+'Mozilla'+chr(92)+'NativeMessagingHosts'+chr(92)+name
if len(sys.argv)>2:
 with winreg.CreateKey(winreg.HKEY_CURRENT_USER,path) as key:winreg.SetValueEx(key,'',0,winreg.REG_SZ,sys.argv[2])
else:
 try:winreg.DeleteKey(winreg.HKEY_CURRENT_USER,path)
 except FileNotFoundError:pass
`;
let runner, report;
const hits = [];
const svg =
  '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="64"><rect width="96" height="64" fill="#407ec3"/><circle cx="24" cy="32" r="14" fill="#f9dd87"/></svg>';
const server = createServer((req, res) => {
  hits.push(req.url);
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.url === '/report') {
    let data = '';
    req.on('data', (part) => (data += part));
    req.on('end', () => {
      try {
        report = JSON.parse(data);
      } catch {}
      res.end('ok');
    });
    return;
  }
  if (req.url?.endsWith('.svg')) {
    res.setHeader('Content-Type', 'image/svg+xml');
    res.end(svg);
    return;
  }
  res.setHeader('Content-Type', 'text/html');
  res.end(
    '<html><head><title>Firefox verification</title></head><body><img id="picture" width="96" height="64" src="/safe.svg"></body></html>',
  );
});
await new Promise((done) => server.listen(0, '127.0.0.1', done));
const port = server.address().port;
try {
  await cp('extension', ext, { recursive: true });
  await copyFile('extension/manifest.firefox.json', join(ext, 'manifest.json'));
  await copyFile(
    resolve(process.argv[2] || 'src-tauri/target/debug/lockin.exe'),
    host,
  );
  const background = join(ext, 'firefox-background.js');
  let code = (await readFile(background, 'utf8')).replaceAll(
    '"com.lockin.bridge"',
    JSON.stringify(name),
  );
  // Ask the normal native-host canary to verify Firefox's installed DNR rules.
  code = code.replace(
    'if (message.test && applied) runProbe(message.test);',
    'if (message.test && applied) runProbe(message.test); if(!globalThis.__probeAsked){globalThis.__probeAsked=true;current.postMessage({type:"begin_test"});}',
  );
  assert.ok(
    code.includes('__probeAsked'),
    'Firefox canary hook could not be installed',
  );
  await writeFile(background, code);
  const manifest = JSON.parse(
    await readFile(join(ext, 'manifest.json'), 'utf8'),
  );
  manifest.content_scripts.push({
    matches: [`http://127.0.0.1/*`],
    js: ['firefox-test.js'],
    run_at: 'document_end',
  });
  await writeFile(join(ext, 'manifest.json'), JSON.stringify(manifest));
  await writeFile(
    join(ext, 'firefox-test.js'),
    `(async()=>{let sent=false;const until=Date.now()+90000;while(Date.now()<until&&!sent){const image=document.getElementById('picture');const status=image?.getAttribute('data-lockin-image');if(['safe','covered'].includes(status)){const fetchOk=async(url)=>{try{return (await fetch(url,{cache:'no-store'})).ok;}catch{return false;}};const control=await fetchOk('http://localhost:${port}/check-control');const blocked=await fetchOk('http://localhost:${port}/check-blocked');const keyword=await fetchOk('/casinoFixture');await fetch('/report',{method:'POST',body:JSON.stringify({status,control,blocked,keyword,active:document.documentElement.hasAttribute('data-lockin-image-active')})});sent=true;}await new Promise(r=>setTimeout(r,500));}})();`,
  );
  const pkg = JSON.parse(
    await readFile('plugins/nsfw-guard.lockin-plugin.json', 'utf8'),
  );
  const folder = join(root, 'LockIN', 'plugins', pkg.id);
  await mkdir(join(folder, pkg.version), { recursive: true });
  for (const asset of pkg.assets)
    await copyFile(
      join('tests/.cache/nsfw-guard', asset.name),
      join(folder, pkg.version, asset.name),
    );
  await writeFile(join(folder, 'plugin.json'), JSON.stringify(pkg));
  const state = JSON.parse(
    await readFile('src-tauri/default-state.json', 'utf8'),
  );
  state.settings.testMode = true;
  state.sessions = [
    {
      id: 'firefox-lock',
      categoryIds: ['social'],
      policyCategoryId: 'social',
      siteIds: [],
      domains: ['localhost'],
      siteRules: [
        { domain: 'localhost', paths: [], exceptions: ['/check-control'] },
      ],
      blockedKeywords: ['casinofixture'],
      keywordPolicies: [
        {
          words: ['casinofixture'],
          keywordMatch: 'substring',
          keywordScope: 'url',
        },
      ],
      startedAt: Date.now(),
      endsAt: Date.now() + 150000,
      testMode: true,
      protection: state.settings.protection,
    },
  ];
  state.session = null;
  state.categories[0].plugins = [
    {
      pluginId: 'nsfw-guard',
      runtime: 'nsfw-image-v1',
      enabled: true,
      style: 'strong',
      strength: 24,
      threshold: 0.6,
      includeSuggestive: true,
    },
  ];
  await writeFile(join(root, 'LockIN', 'state.json'), JSON.stringify(state));
  const native = join(root, 'native.json');
  await writeFile(
    native,
    JSON.stringify({
      name,
      description: 'Isolated Firefox verification',
      type: 'stdio',
      path: host,
      allowed_extensions: ['lockin@arsitur.github.io'],
    }),
  );
  execFileSync('python', ['-c', registry, name, native], { windowsHide: true });
  process.env.LOCALAPPDATA = root;
  process.env.MOZ_HEADLESS = '1';
  runner = await webExt.cmd.run(
    {
      sourceDir: ext,
      artifactsDir: join(root, 'webext'),
      firefox:
        process.env.LOCKIN_TEST_FIREFOX ||
        'C:/Program Files/Mozilla Firefox/firefox.exe',
      firefoxProfile: join(root, 'profile'),
      profileCreateIfMissing: true,
      keepProfileChanges: true,
      noReload: true,
      noInput: true,
      startUrl: [`http://127.0.0.1:${port}/fixture`],
      args: ['--headless'],
      pref: {
        'browser.shell.checkDefaultBrowser': false,
        'datareporting.policy.dataSubmissionEnabled': false,
      },
    },
    { shouldExitProgram: false },
  );
  const end = Date.now() + 100000;
  let canary;
  while (Date.now() < end) {
    try {
      canary = JSON.parse(
        await readFile(join(root, 'LockIN', 'protection-test.json'), 'utf8'),
      );
    } catch {}
    if (report && canary) break;
    await new Promise((r) => setTimeout(r, 500));
  }
  assert.ok(
    report,
    'Firefox content script did not finish local image classification',
  );
  assert.equal(report.active, true);
  assert.equal(report.control, true);
  assert.equal(report.blocked, false);
  assert.equal(report.keyword, false);
  assert.ok(!hits.includes('/check-blocked'));
  assert.ok(!hits.includes('/casinoFixture'));
  assert.equal(canary?.passed, true, JSON.stringify(canary));
  console.log(
    'Firefox passed: native pairing, real domain/path and keyword blocking, canary verification, and local NSFW model inference.',
  );
} finally {
  await runner?.exit();
  execFileSync('python', ['-c', registry, name], { windowsHide: true });
  await new Promise((done) => server.close(() => done()));
  const inside = relative(resolve(tmpdir()), resolve(root));
  if (!inside.startsWith('..') && inside.startsWith('lockin-firefox-test-'))
    await rm(root, {
      recursive: true,
      force: true,
      maxRetries: 12,
      retryDelay: 400,
    });
}
