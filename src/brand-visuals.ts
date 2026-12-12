import { button, icon, onboarding } from './ui';
import { pages } from './content/pages';
export const portraitFaces = () =>
  `<div class="support-faces" aria-hidden="true">${['anna', 'marco', 'sara'].map((name) => `<img src="/assets/generated/portrait-${name}.jpg" alt="" width="64" height="64" loading="lazy">`).join('')}</div>`;
export function businessHeroContent() {
  const page = pages.business;
  return `<div class="business-waves" aria-hidden="true">${Array.from({ length: 6 }, (_, i) => `<i style="--wave:${i}"></i>`).join('')}</div><div class="container hero-grid"><div class="hero-copy"><div class="business-mobile-switch"></div><h1 id="hero-title">${page.headline}</h1><p class="hero-description">${page.description}</p><div class="hero-buttons">${button(page.cta, onboarding('business', 'hero'))}<a class="text-button" href="#come-funziona">Come funziona ${icon('arrow-down')}</a></div><div class="hero-assurances"><span>${icon('check')} Bastano 2 minuti</span><span>${icon('check')} Decidi tu se cambiare</span></div></div></div>`;
}
export function impactChapter() {
  return `<section class="impact-metrics" id="impatto" aria-labelledby="impact-title"><div class="container"><h2 id="impact-title">Il risparmio, in numeri.</h2><dl>${[
    { value: 250000, suffix: '', text: '250.000', label: 'Bollette analizzate' },
    { value: 30000, suffix: '', text: '30.000', label: 'Aziende che usano Billding' },
    { value: 3, suffix: 'M €', text: '3M €', label: 'Risparmiati dagli italiani' },
  ]
    .map(
      (item) =>
        `<div class="impact-metric"><dt>${item.label}</dt><dd><strong data-metric data-count="${item.value}" data-suffix="${item.suffix}">${item.text}</strong></dd></div>`,
    )
    .join('')}</dl></div></section>`;
}
