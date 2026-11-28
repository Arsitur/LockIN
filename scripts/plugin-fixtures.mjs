import { readFile, writeFile, mkdir, rename } from 'node:fs/promises';
import { createHash, randomUUID } from 'node:crypto';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
export async function ensurePluginModel() {
  const pkg = JSON.parse(
    await readFile(resolve('plugins/nsfw-guard.lockin-plugin.json'), 'utf8'),
  );
  const folder = resolve('tests/.cache/nsfw-guard');
  await mkdir(folder, { recursive: true });
  for (const asset of pkg.assets) {
    const path = join(folder, asset.name);
    let bytes;
    try {
      bytes = await readFile(path);
    } catch {}
    const valid = () =>
      bytes?.length === asset.bytes &&
      createHash('sha256').update(bytes).digest('hex') === asset.sha256;
    if (!valid()) {
      const response = await fetch(asset.url, {
        signal: AbortSignal.timeout(60000),
      });
      if (!response.ok)
        throw Error('Could not download the pinned image model fixture.');
      bytes = Buffer.from(await response.arrayBuffer());
      if (!valid()) throw Error('The pinned model checksum does not match.');
      const temporary = path + '.' + randomUUID() + '.tmp';
      await writeFile(temporary, bytes);
      await rename(temporary, path);
    }
  }
  const manifest = join(folder, 'nsfw-guard.lockin-plugin.json');
  await writeFile(manifest, JSON.stringify(pkg, null, 2) + '\n');
  return { pkg, folder, manifest };
}
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  await ensurePluginModel();
  console.log('Verified local model fixtures and independent plugin package.');
}
