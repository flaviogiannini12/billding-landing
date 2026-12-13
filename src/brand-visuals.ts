import { button, icon, onboarding } from './ui';
import { pages } from './content/pages';
export const portraitFaces = () =>
  `<div class="support-faces" aria-hidden="true">${['anna', 'marco', 'sara'].map((name) => `<img src="/assets/generated/portrait-${name}.jpg" alt="" width="64" height="64" loading="lazy">`).join('')}</div>`;
export function businessHeroContent() {
  const page = pages.business;
  return `<div class="business-atmosphere" aria-hidden="true"></div><div class="container hero-grid"><div class="hero-copy"><div class="business-mobile-switch"></div><h1 id="hero-title">${page.headline}</h1><p class="hero-description">${page.description}</p><div class="hero-buttons">${button(page.cta, onboarding('business', 'hero'))}<a class="text-button" href="#come-funziona">Come funziona ${icon('arrow-down')}</a></div><div class="hero-assurances"><span>${icon('check')} Bastano 2 minuti</span><span>${icon('check')} Decidi tu se cambiare</span></div></div></div>`;
}
export function impactChapter() {
  return `<section class="service-scroll" id="impatto" aria-labelledby="impact-title"><div class="service-scroll-frame"><div class="container service-scroll-stage"><div class="service-scroll-copy"><h2 id="impact-title">Risparmia su</h2><ul class="service-scroll-words" aria-label="I servizi Billding">${['Luce e gas.', 'Internet e TV.', 'Assicurazioni.'].map((label) => `<li aria-label="${label}"><span class="service-word-ink" aria-hidden="true">${label}</span></li>`).join('')}</ul></div><div class="service-artwork" aria-hidden="true"><img class="service-brand-object" src="/assets/billding-sculpture.svg" alt="" width="426" height="618" decoding="async"></div></div></div></section>`;
}
