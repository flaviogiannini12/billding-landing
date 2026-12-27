import { compactMobileMedia } from './media';
import type { Audience } from './content/pages';

const services = [
  ['Luce', '<path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z"/>'],
  ['Gas', '<path d="M12 3c2 4 5 5 5 9a5 5 0 1 1-10 0c0-2 2-5 3-6 0 3 2 4 2 4 1-2 1-5 0-7Z"/>'],
  [
    'Internet',
    '<path d="M3 9a14 14 0 0 1 18 0M6 13a9 9 0 0 1 12 0m-9 4a4 4 0 0 1 6 0"/><circle cx="12" cy="20" r=".7"/>',
  ],
  ['Telefonia', '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 17h2"/>'],
];

/** A quiet, readable service strip in place of the revolving mobile headline. */
export function initMobileServices(audience: Audience) {
  if (audience !== 'private') return;
  const section = document.querySelector<HTMLElement>('#impatto');
  const heading = document.querySelector<HTMLElement>('#hero-title');
  if (!section || !heading) return;
  const compact = matchMedia(compactMobileMedia);
  const strip = document.createElement('ul');
  strip.className = 'mobile-service-strip';
  strip.setAttribute('aria-label', 'Servizi Billding');
  strip.innerHTML = services
    .map(
      ([label, shape]) =>
        `<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shape}</svg><span>${label}</span></li>`,
    )
    .join('');
  const mount = () => {
    if (compact.matches) heading.after(strip);
    else strip.remove();
    section.classList.toggle('has-mobile-service-wheel', compact.matches);
  };
  compact.addEventListener('change', mount);
  mount();
}
