import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';

// Both audiences have their own complete HTML document in the production output.
// Content and links remain available before JavaScript initializes the interactions.
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
try {
  const { renderPage } = await server.ssrLoadModule('/src/components.ts');
  const { pages } = await server.ssrLoadModule('/src/content/pages.ts');
  const template = await readFile('dist/index.html', 'utf8');
  await writeFile('dist/.nojekyll', '');
  for (const audience of ['private', 'business']) {
    const directory = audience === 'business' ? 'dist/business' : 'dist';
    await mkdir(directory, { recursive: true });
    const html = template
      .replace('<html lang="it"', `<html lang="it" data-audience="${audience}"`)
      .replace(/<title>.*?<\/title>/, `<title>${pages[audience].title}</title>`)
      .replace(
        /(<meta\s+name="theme-color"\s+content=")[^"]*(")/,
        `$1${audience === 'business' ? '#141414' : '#ffffff'}$2`,
      )
      .replace(
        /(<meta\s+name="description"\s+content=")[^"]*(")/,
        `$1${pages[audience].description.replaceAll('"', '&quot;')}$2`,
      )
      .replace(
        /(<meta\s+property="og:title"\s+content=")[^"]*(")/,
        '$1' + pages[audience].title + '$2',
      )
      .replace(
        /(<meta\s+property="og:description"\s+content=")[^"]*(")/,
        '$1' + pages[audience].description + '$2',
      )
      .replace(
        '/assets/share-private.jpg',
        audience === 'business' ? '/assets/share-business.jpg' : '/assets/share-private.jpg',
      )
      .replace('<div id="app"></div>', `<div id="app">${renderPage(audience)}</div>`);
    await writeFile(`${directory}/index.html`, html);
    console.log(`Prerendered ${audience === 'private' ? '/' : '/business'}`);
  }
} finally {
  await server.close();
}
