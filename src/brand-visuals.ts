import { button, icon, onboarding } from './ui';
import { pages } from './content/pages';
export const portraitFaces = () =>
  `<div class="support-faces" aria-hidden="true">${['anna', 'marco', 'sara'].map((name) => `<img src="/assets/generated/portrait-${name}.jpg" alt="" width="64" height="64" loading="lazy">`).join('')}</div>`;
export function businessHeroContent() {
  const page = pages.business;
  return `<div class="business-waves" aria-hidden="true">${Array.from({ length: 6 }, (_, i) => `<i style="--wave:${i}"></i>`).join('')}</div><div class="container hero-grid"><div class="hero-copy"><div class="business-mobile-switch"></div><h1 id="hero-title">${page.headline}</h1><p class="hero-description">${page.description}</p><div class="hero-buttons">${button(page.cta, onboarding('business', 'hero'))}<a class="text-button" href="#come-funziona">Come funziona ${icon('arrow-down')}</a></div><div class="hero-assurances"><span>${icon('check')} Bastano 2 minuti</span><span>${icon('check')} Decidi tu se cambiare</span></div></div></div>`;
}
export function impactChapter() {
  return `<section class="italy-impact" id="impatto" aria-labelledby="impact-title"><div class="container italy-impact-layout"><div class="italy-impact-visual"><canvas class="italy-lights-canvas" aria-hidden="true"></canvas></div><div class="italy-impact-copy"><h2 id="impact-title">3 milioni di euro</h2><p>risparmiati dagli italiani.</p><span>Un’app, le tue utenze.</span></div></div></section>`;
}
