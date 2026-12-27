import type { Audience } from './content/pages';
import { icon, onboarding } from './ui';

const offerSavings = [502, 438, 371, 305, 248, 192, 145, 100];
const providerImages = [
  'enel.jI6XDgNT.svg',
  'eon.haC3O3VG.png',
  'a2a.n02uKt5K.png',
  'nen.Cj0lX3zB.png',
  'octopus.B_ULow5f.png',
  'duferco.DgOIkqh4.svg',
  'enel.jI6XDgNT.svg',
  'eon.haC3O3VG.png',
];

// Resolution-independent HTML/SVG, rather than a screenshot of the app.
export function offerPhone(audience: Audience) {
  return `<div class="phone" aria-label="Anteprima illustrativa Billding: otto offerte migliorative, da 502 a 100 euro di risparmio annuo, con fornitori sfocati">
    <div class="phone-hardware"><div class="phone-island"></div><div class="phone-screen ios-screen app-frame">
      <div class="ios-app-header"><span>${icon('chevron-right')}</span><img src="/assets/billding-brand.svg" alt="Billding" width="92" height="27"><span>${icon('message-circle')}</span></div>
      <div class="ios-progress" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
      <div class="ios-title"><span class="ios-utility">${icon('zap')} Luce</span><h2>8 offerte migliorative</h2></div>
      <div class="ios-filters" aria-hidden="true"><span class="selected">Tutte</span><span>Prezzo fisso</span><span>Indicizzate</span>${icon('sliders-horizontal')}</div>
      <div class="ios-offers" tabindex="0" aria-label="Scorri le otto offerte migliorative">${offerSavings.map((saving, index) => `<div class="ios-offer ${index === 0 ? 'ios-offer-best' : ''}"><div class="ios-offer-top"><div class="ios-provider" aria-hidden="true"><img src="/assets/${providerImages[index]}" alt="" width="58" height="19"><span>Energia per te</span></div><div class="ios-saving"><strong>${saving}<span>€</span></strong><small>di risparmio /anno</small></div></div><div class="ios-offer-meta"><span>${index % 3 === 1 ? 'Indicizzata' : 'Prezzo fisso'}</span><span>IBAN / Bollettino</span></div><div class="ios-offer-actions" aria-hidden="true"><span>Dettagli ${icon('chevron-right')}</span><span>Attiva offerta</span></div></div>`).join('')}</div>
      <div class="ios-footer"><span>${icon('shield-check')} Confrontate sui tuoi consumi</span><a href="${onboarding(audience, 'phone')}" aria-label="Scopri le otto offerte con Billding">Scopri le 8 offerte</a></div>
    </div></div><div class="phone-home"></div></div>`;
}
