import { readFile, writeFile } from 'node:fs/promises';

const clean = (s) =>
  s
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .replaceAll('&#39;', "'")
    .replaceAll('&amp;', '&')
    .replaceAll('&nbsp;', ' ')
    .trim();
const result = {};
for (const name of ['private', 'business']) {
  const html = await readFile(`reference/${name}.html`, 'utf8');
  const faq = [...html.matchAll(/<details\b[\s\S]*?<\/details>/g)].map(([fragment]) => ({
    question: clean(fragment.match(/<summary\b[\s\S]*?<\/summary>/)[0]),
    answer: clean(fragment.match(/<div class="faq-answer"[^>]*>([\s\S]*?)<\/div>/)[1]),
  }));
  result[name] = { faq };
  if (name === 'private') {
    const guide = html.match(/<section class="guida-offerte"[\s\S]*?<\/section>/)[0];
    await writeFile(
      'src/guide.html',
      guide
        .replace(/\sdata-astro-[\w-]+(?:="[^"]*")?/g, '')
        .replace(/\sdata-reveal/g, '')
        .replace(/\breveal\b/g, '')
        .replace(/\bhref="\/(?!\/)/g, 'href="https://billding.it/'),
    );
    for (const [source, destination] of [
      ['home-offerte', 'offers'],
      ['home-featured', 'articles'],
    ]) {
      const section = html.match(new RegExp(`<section class="${source}"[\\s\\S]*?<\\/section>`))[0];
      result[name][destination] = [
        ...section.matchAll(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g),
      ].map(([, href, content]) => ({
        href: new URL(href, 'https://billding.it').href,
        title: clean(content.match(/<h3[^>]*>([\s\S]*?)<\/h3>/)?.[1] ?? ''),
        text: clean(content.match(/<p[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? ''),
      }));
    }
  }
}
await writeFile('src/content/live-copy.json', JSON.stringify(result, null, 2));
console.log('Copy extracted: FAQs, complete private guide, offer and article cards.');
