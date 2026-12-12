import { button, icon, onboarding } from './ui';
import { pages } from './content/pages';

export const portraitFaces = () =>
  `<div class="support-faces" aria-hidden="true">${['anna', 'marco', 'sara'].map((name) => `<img src="/assets/generated/portrait-${name}.jpg" alt="" width="64" height="64" loading="lazy">`).join('')}</div>`;

export function businessProduct() {
  return `<figure class="business-product" role="img" aria-label="Esempio di analisi Billding per un’azienda: spesa annuale da 1.080 a 600 euro, risparmio stimato di 480 euro"><div aria-hidden="true"><div class="business-product-top"><span class="business-product-symbol">${icon('building-2')}</span><strong>Le tue forniture, sotto controllo.</strong><span class="business-product-status"><i></i>Analisi completata</span></div><div class="business-product-body"><div class="business-product-document"><div class="business-product-file">${icon('file-text')}<span>bolletta-luce.pdf<small>Dati della fornitura acquisiti</small></span>${icon('check')}</div><div class="business-product-comparison"><span>La tua offerta<strong>1.080 €</strong></span><i></i><span>Con Billding<strong>600 €</strong></span></div><p>Sui tuoi consumi reali.</p></div><div class="business-product-saving"><span>Risparmio annuo stimato</span><strong>480 <small>€</small></strong><p>Il cambio, solo se approvi.</p><span class="business-product-utilities">${icon('zap')}${icon('flame')}${icon('wifi')}</span></div></div></div></figure>`;
}

export function businessHeroContent() {
  const page = pages.business;
  return `<div class="business-architecture" aria-hidden="true"><img src="/assets/generated/business-architecture.jpg" alt="" width="1672" height="941" fetchpriority="high"><div></div></div><div class="container hero-grid"><div class="hero-copy"><div class="business-mobile-switch"></div><h1 id="hero-title">${page.headline}</h1><p class="hero-description">${page.description}</p><div class="hero-buttons">${button(page.cta, onboarding('business', 'hero'))}<a class="text-button" href="#come-funziona">Come funziona ${icon('arrow-down')}</a></div><div class="hero-assurances"><span>${icon('check')} Bastano 2 minuti</span><span>${icon('check')} Decidi tu se cambiare</span></div></div>${businessProduct()}</div>`;
}

export function impactChapter() {
  return `<section class="impact-chapter" id="impatto" aria-labelledby="impact-title"><div class="impact-sticky"><h2 id="impact-title" class="impact-sr">3 milioni di euro risparmiati dagli italiani.</h2><div class="impact-destination"></div><svg class="impact-aperture" viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><mask id="billding-impact-mask" maskUnits="userSpaceOnUse" x="-2000" y="-2000" width="5000" height="5000"><rect x="-2000" y="-2000" width="5000" height="5000" fill="white"/><text x="500" y="435" text-anchor="middle" font-size="360" font-weight="600" fill="black">3</text></mask></defs><rect x="-2000" y="-2000" width="5000" height="5000" class="impact-paper" mask="url(#billding-impact-mask)"/><text class="impact-ink" x="500" y="435" text-anchor="middle" font-size="360" font-weight="600">3</text></svg><div class="impact-caption"><p>milioni di euro</p><span>risparmiati dagli italiani.</span></div><span class="impact-scroll-hint" aria-hidden="true">Il risparmio prende forma. ${icon('arrow-down')}</span></div></section>`;
}
