import { compactMobileMedia } from './media';
import type { Audience } from './content/pages';

// Each outline uses a centered 24 × 24 optical box and the same stroke weight.
const services = [
  ['Luce', '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>'],
  ['Gas', '<path transform="translate(0 -.5)" d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>'],
  ['Internet', '<g transform="translate(0 -.5)"><path d="M2 8.82a15 15 0 0 1 20 0M5 12.859a10 10 0 0 1 14 0M8.5 16.429a5 5 0 0 1 7 0"/><path d="M12 20h.01"/></g>'],
  ['Telefonia', '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>'],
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
        `<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shape}</svg><span>${label}</span></li>`,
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
