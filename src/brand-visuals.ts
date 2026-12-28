import { button, icon, onboarding } from './ui';
import { pages } from './content/pages';
export const portraitFaces = () =>
  `<div class="support-faces" aria-hidden="true">${['anna', 'marco', 'sara'].map((name) => `<img src="/assets/generated/portrait-${name}.jpg" alt="" width="64" height="64" loading="lazy">`).join('')}</div>`;
export function businessHeroContent() {
  const page = pages.business;
  return `<div class="business-atmosphere" aria-hidden="true"></div><div class="container hero-grid"><div class="hero-copy"><div class="business-mobile-switch"></div><h1 id="hero-title">${page.headline}</h1><p class="hero-description">${page.description.replace(' Al cambio pensiamo noi.', ' <span class="hero-choice">Al cambio pensiamo noi.</span>')}</p><div class="hero-buttons">${button(page.cta, onboarding('business', 'hero'))}<a class="text-button" href="#come-funziona">Come funziona ${icon('arrow-down')}</a></div></div></div>
    <div class="business-hero-sculpture" aria-hidden="true">
      <div class="business-sculpture-glow"></div>
      <div class="business-sculpture-tilt"><img src="/assets/billding-monogram-sculpture.svg?v=metallic-motion" alt="" width="294" height="206" draggable="false"></div>
      <div class="business-sculpture-ground"></div>
    </div>`;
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
