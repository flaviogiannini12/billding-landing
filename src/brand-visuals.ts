import { button, icon, onboarding } from './ui';
import { pages } from './content/pages';
export const portraitFaces = () =>
  `<div class="support-faces" aria-hidden="true">${['anna', 'marco', 'sara'].map((name) => `<img src="/assets/generated/portrait-${name}.jpg" alt="" width="64" height="64" loading="lazy">`).join('')}</div>`;
export function businessHeroContent() {
  const page = pages.business;
  return `<div class="business-atmosphere" aria-hidden="true"></div><div class="container hero-grid"><div class="hero-copy"><div class="business-mobile-switch"></div><h1 id="hero-title">${page.headline}</h1><p class="hero-description">${page.description.replace(' Tu scegli, noi gestiamo il cambio.', ' <span class="hero-choice">Tu scegli, noi gestiamo il cambio.</span>')}</p><div class="hero-buttons">${button(page.cta, onboarding('business', 'hero'))}<a class="text-button" href="#come-funziona">Come funziona ${icon('arrow-down')}</a></div></div></div>
    <figure class="mobile-business-preview" aria-label="Esempio illustrativo di risparmio sulla bolletta">
      <div class="business-preview-head">
        <div><span>Risparmio stimato</span><strong>480 €<small>/anno</small></strong></div>
        <span class="business-preview-trend">${icon('trending-down')}</span>
      </div>
      <div class="business-preview-chart">
        <div><span>La tua offerta</span><b>1.080 €</b><i class="business-preview-bar"></i></div>
        <div><span>Nuova offerta</span><b>600 €</b><i class="business-preview-bar is-new"></i></div>
      </div>
      <figcaption>Esempio illustrativo</figcaption>
    </figure>`;
}
export function impactChapter() {
  const services = [
    ['luce', 'Luce'],
    ['gas', 'Gas'],
    ['internet', 'Internet'],
    ['wifi', 'Wi-Fi'],
    ['assicurazioni', 'Assicurazioni'],
    ['tv', 'TV'],
  ];
  const line = (items: string[][]) =>
    `<div class="service-line" role="presentation">${items.map(([key, label], index) => `<div class="service-word service-word--${key}" role="listitem" aria-label="${label}"><span class="service-word-ink" aria-hidden="true">${index ? '<span class="service-word-separator"></span>' : ''}<span>${label}</span></span></div>`).join('')}</div>`;
  return `<section class="service-scroll" id="impatto" aria-labelledby="impact-title"><div class="service-scroll-frame"><div class="container service-scroll-stage"><h2 id="impact-title">Risparmia su</h2><div class="service-wordboard" role="list" aria-label="I servizi Billding">${line(services.slice(0, 3))}${line(services.slice(3))}</div></div></div></section>`;
}
