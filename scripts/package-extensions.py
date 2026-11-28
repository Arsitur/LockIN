"""Create Chrome, Firefox signing/source, and independent plugin packages."""
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
import json, sys, hashlib

def put(archive, name, data):
 info=ZipInfo(name,date_time=(2020,1,1,0,0,0))
 info.compress_type=ZIP_DEFLATED
 info.external_attr=0o100644 << 16
 archive.writestr(info,data.read_bytes() if isinstance(data,Path) else data)

base=Path(__file__).resolve().parent.parent
out=(base/(sys.argv[1] if len(sys.argv)>1 else 'artifacts')).resolve()
out.mkdir(parents=True,exist_ok=True)
version=json.loads((base/'package.json').read_text(encoding='utf-8'))['version']
extension=base/'extension'
for browser,name in [('chrome',f'LockIN-Chrome-extension-{version}.zip'),('firefox',f'LockIN-Firefox-{version}-unsigned.xpi')]:
 with ZipFile(out/name,'w',ZIP_DEFLATED) as z:
  for p in sorted(extension.rglob('*')):
   if not p.is_file():continue
   relative=p.relative_to(extension).as_posix()
   if relative=='manifest.json' and browser=='firefox':put(z,relative,(extension/'manifest.firefox.json'))
   else:put(z,relative,p)
with ZipFile(out/f'LockIN-Firefox-{version}-source.zip','w',ZIP_DEFLATED) as z:
 roots=['src','extension','plugins','src-tauri/src','scripts']
 files=['package.json','package-lock.json','svelte.config.js','vite.config.ts','tsconfig.json','index.html','src-tauri/default-state.json','src-tauri/build.rs','src-tauri/Cargo.toml','src-tauri/Cargo.lock','src-tauri/tauri.conf.json','README.md']
 for name in roots:
  for p in sorted((base/name).rglob('*')):
   if p.is_file():put(z,p.relative_to(base).as_posix(),p)
 for name in files:put(z,name,base/name)
 signing=base/f'artifacts/Firefox-signing-{version}.md'
 if signing.is_file():
  put(z,'BUILD-FIREFOX.md',signing)
 else:
  put(z,'BUILD-FIREFOX.md',f"""# Build LockIN {version} for Firefox

Use Node 22.13 or later, run npm ci and npm run build:extension, then copy
extension/ into a staging directory. Replace its manifest.json with
manifest.firefox.json before packaging the contents as an XPI.

For permanent installation, submit the XPI for unlisted signing through
Mozilla Add-ons. Keep the add-on ID lockin@arsitur.github.io to reuse pairing.
""".encode('utf-8'))
for manifest in sorted((base/'plugins').glob('*.lockin-plugin.json')):
 pkg=json.loads(manifest.read_text(encoding='utf-8'))
 with ZipFile(out/f"LockIN-plugin-{pkg['id']}-{pkg['version']}.zip",'w',ZIP_DEFLATED) as z:
  put(z,manifest.name,manifest)
  for asset in pkg.get('assets',[]):
   path=base/'tests/.cache'/pkg['id']/asset['name']
   data=path.read_bytes()
   assert len(data)==asset['bytes'] and hashlib.sha256(data).hexdigest()==asset['sha256']
   put(z,asset['name'],path)
print(f'Packaged Chrome, unsigned Firefox, signing sources, and independent plugins for {version}.')
