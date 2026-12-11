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
function iosStatusBar() {
  return `<div class="ios-status" aria-label="9 e 41, segnale e Wi-Fi attivi, batteria in carica"><span>9:41</span><div aria-hidden="true"><svg class="ios-signal" viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx=".6"/><rect x="4.5" y="5.5" width="3" height="6.5" rx=".6"/><rect x="9" y="3" width="3" height="9" rx=".6"/><rect x="13.5" y="0" width="3" height="12" rx=".6"/></svg><svg class="ios-wifi" viewBox="0 0 16 12"><path d="M1 3.2a10.5 10.5 0 0 1 14 0M3.5 6a6.6 6.6 0 0 1 9 0M6 8.7a2.8 2.8 0 0 1 4 0" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="8" cy="11" r=".9"/></svg><svg class="ios-battery" viewBox="0 0 27 13"><rect x=".6" y=".7" width="23" height="11.5" rx="3.2" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="1.2"/><rect x="2.3" y="2.4" width="17.7" height="8.1" rx="1.7"/><path d="M25 4.2v4.5c1.9-.5 1.9-4 0-4.5" opacity=".55"/><path d="m13.5 1.5-5 5.3h3l-1 4.5 5-6h-3l1-3.8Z" fill="#fff"/></svg></div></div>`;
}

export function offerPhone(audience: Audience) {
  return `<div class="phone" aria-label="Anteprima illustrativa Billding: otto offerte migliorative, da 502 a 100 euro di risparmio annuo, con fornitori sfocati">
    <div class="phone-hardware"><div class="phone-island"></div><div class="phone-screen ios-screen app-frame">
      ${iosStatusBar()}
      <div class="ios-app-header"><span>${icon('chevron-right')}</span><img src="/assets/billding-brand.svg" alt="Billding" width="92" height="27"><span>${icon('message-circle')}</span></div>
      <div class="ios-progress" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
      <div class="ios-title"><span class="ios-utility">${icon('zap')} Luce</span><h2>8 offerte migliorative</h2><p>Il risparmio calcolato è garantito.</p></div>
      <div class="ios-filters" aria-hidden="true"><span class="selected">Tutte</span><span>Prezzo fisso</span><span>Indicizzate</span>${icon('sliders-horizontal')}</div>
      <div class="ios-offers" tabindex="0" aria-label="Scorri le otto offerte migliorative">${offerSavings.map((saving, index) => `<div class="ios-offer ${index === 0 ? 'ios-offer-best' : ''}"><div class="ios-offer-top"><div class="ios-provider" aria-hidden="true"><img src="/assets/${providerImages[index]}" alt="" width="58" height="19"><span>Energia per te</span></div><div class="ios-saving"><strong>${saving}<span>€</span></strong><small>di risparmio /anno</small></div></div><div class="ios-offer-meta"><span>${index % 3 === 1 ? 'Indicizzata' : 'Prezzo fisso'}</span><span>IBAN / Bollettino</span></div>${index === 0 ? `<div class="ios-best-label">${icon('circle-check')} La più conveniente per te</div>` : ''}<div class="ios-offer-actions" aria-hidden="true"><span>Dettagli ${icon('chevron-right')}</span><span>Attiva offerta ${icon('chevron-right')}</span></div></div>`).join('')}</div>
      <div class="ios-footer"><span>${icon('shield-check')} Confrontate sui tuoi consumi</span><a href="${onboarding(audience, 'phone')}" aria-label="Scopri le otto offerte con Billding">Scopri le 8 offerte ${icon('arrow-right')}</a></div>
    </div></div><div class="phone-home"></div></div>`;
}
