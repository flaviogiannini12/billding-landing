import { icon } from './ui';
import type { Audience } from './content/pages';
import { monitoringComparison } from './monitoring-example';

const demoHeader = (title: string, status: string) =>
  `<div class="demo-header"><span class="demo-status">${icon('circle-check')} ${status}</span></div><div class="demo-title">${title}</div>`;

// Illustrative product views: analysis and activation share the €1,080 → €600 example.
export function analysisVisual(audience: Audience = 'private') {
  return `<div class="product-demo analysis-demo" role="img" aria-label="Esempio di analisi: 2.700 kWh, da 1.080 a 600 euro l’anno, risparmio di 480 euro">
    ${demoHeader(audience === 'business' ? 'Analisi bolletta aziendale' : 'Analisi bolletta', 'Analisi completata')}
    <div class="demo-file"><span class="demo-file-icon">${icon('file-text')}</span><div><b>bolletta-luce.pdf</b></div>${icon('check')}</div>
    <div class="demo-reading"><div><span>Consumi annui</span><strong data-demo-count="2700">2.700 <small>kWh</small></strong></div><div><span>${audience === 'business' ? 'Spesa annua aziendale' : 'La tua spesa annua'}</span><strong data-demo-count="1080">1.080 <small>€</small></strong></div></div>
    <div class="demo-costs"><div><span>La tua offerta</span><div class="demo-bar demo-bar-old"></div><b data-demo-count="1080">1.080 €</b></div><div><span>Nuova offerta</span><div class="demo-bar demo-bar-new"></div><b data-demo-count="600" data-demo-delay="180">600 €</b></div></div>
    <div class="demo-savings"><div><span>Risparmio stimato grazie a Billding</span><strong data-demo-count="480" data-demo-delay="330">480 €<small>/anno</small></strong></div><span class="demo-savings-symbol">${icon('trending-down')}</span></div>
    <span class="demo-disclaimer">Esempio illustrativo</span>
  </div>`;
}

export function activationVisual(audience: Audience = 'private') {
  return `<div class="product-demo activation-demo" role="img" aria-label="Esempio di cambio fornitore: offerta scelta, contratto e pratiche gestiti da Billding, nuova fornitura attiva senza interruzioni">
    ${demoHeader('Cambio fornitore', 'Fornitura attiva')}
    <div class="activation-summary"><span class="activation-energy">${icon('zap')}</span><div><small>${audience === 'business' ? 'Nuova offerta luce Business' : 'Nuova offerta luce'}</small><strong data-demo-count="600">600 €<span>/anno</span></strong></div><span class="activation-saving" data-demo-count="480" data-demo-delay="180">−480 € /anno</span></div>
    <ol class="activation-timeline"><li><span>${icon('check')}</span><div><b>Offerta scelta</b></div></li><li><span>${icon('check')}</span><div><b>Pratiche completate</b></div></li><li><span>${icon('check')}</span><div><b>Fornitura attiva</b></div></li></ol>
    <div class="activation-continuity">${icon('plug-zap')}<span>Nessuna interruzione di servizio</span>${icon('shield-check')}</div>
    <span class="demo-disclaimer">Esempio illustrativo di attivazione</span>
  </div>`;
}

export function protectionVisual(audience: Audience) {
  return `<div class="product-demo protection-demo renewal-demo" role="img" aria-label="Esempio di monitoraggio: la tariffa sale a 780 euro all’anno. Billding trova un’offerta da 600 euro, per un risparmio stimato di 180 euro l’anno. Decidi tu se cambiare.">
    <div class="renewal-heading"><span class="renewal-bell">${icon('bell-ring')}</span><div><span>Luce · ${audience === 'business' ? 'Azienda' : 'Casa'}</span><h3>${audience === 'business' ? 'La tariffa della tua attività è aumentata.' : 'La tua tariffa è aumentata.'}</h3></div></div>
    ${monitoringComparison()}
    <div class="renewal-choice">${icon('circle-check')} Decidi tu se cambiare offerta.</div>
    <span class="renewal-disclaimer">Esempio illustrativo</span>
  </div>`;
}
