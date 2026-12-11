/** Keep the same routes at the domain root or inside a GitHub Pages project. */
export function sitePath(path: string) {
  return import.meta.env.BASE_URL + path.replace(/^\//, '');
}

export function localizeMarkup(html: string) {
  const base = import.meta.env.BASE_URL;
  if (base === '/') return html;
  return html
    .replace(/\b(src|href|srcset)="\/(?!\/)/g, (_, attribute: string) => `${attribute}="${base}`)
    .replace(/(,\s*)\/assets\//g, `$1${base}assets/`);
}
