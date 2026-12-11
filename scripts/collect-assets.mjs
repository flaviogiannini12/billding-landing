import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { basename } from 'node:path';

await mkdir('public/assets', { recursive: true });
const html = await readFile('reference/private.html', 'utf8');
const business = await readFile('reference/business.html', 'utf8');
const paths = [
  ...new Set(
    [...`${html}${business}`.matchAll(/(?:src|href)="([^"]+\.(?:woff2|webp|png|svg)[^"]*)"/g)].map(
      (m) => m[1],
    ),
  ),
];
const manifest = {};
for (const path of paths) {
  const name = path.endsWith('.woff2') ? 'geist.woff2' : basename(path);
  const response = await fetch(new URL(path, 'https://billding.it'));
  if (!response.ok) throw new Error(`${response.status}: ${path}`);
  await writeFile(`public/assets/${name}`, new Uint8Array(await response.arrayBuffer()));
  manifest[path] = `/assets/${name}`;
}
await writeFile('reference/assets.json', JSON.stringify(manifest, null, 2));
const footer = html.match(/<footer[\s\S]*?<\/footer>/)?.[0];
if (footer) {
  const cleaned = footer
    .replace(/\sdata-astro-[\w-]+(?:="[^"]*")?/g, '')
    .replace(/\b(src|href)="([^"]*)"/g, (match, attr, value) => {
      if (manifest[value]) return `${attr}="${manifest[value]}"`;
      return value.startsWith('/') ? `${attr}="https://billding.it${value}"` : match;
    });
  await writeFile('src/footer.html', cleaned);
}
const apple = await (await fetch('https://apps.apple.com/it/app/billding/id6738417214')).text();
await writeFile('reference/app-store.html', apple);
const screenshots = [
  ...new Set(
    [
      ...apple.matchAll(
        /https:\/\/is\d+-ssl\.mzstatic\.com\/image\/thumb\/PurpleSource[^"\s<>]+?\.(?:webp|png|jpg)/g,
      ),
    ].map((m) => m[0].replaceAll('&amp;', '&')),
  ),
];
console.log('Billding assets:', paths.length);
console.log('App screenshots:', screenshots.slice(0, 8));
await writeFile('reference/app-screenshot-urls.json', JSON.stringify(screenshots, null, 2));
const earth = await fetch(
  'https://www.esa.int/var/esa/storage/images/esa_multimedia/images/2016/04/italy_at_night/15926221-1-eng-GB/Italy_at_night.jpg',
);
if (earth.ok)
  await writeFile('public/assets/italy-night.jpg', new Uint8Array(await earth.arrayBuffer()));
