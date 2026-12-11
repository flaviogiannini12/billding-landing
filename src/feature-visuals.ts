import { icon } from './ui';
import type { Audience } from './content/pages';

const demoHeader = (title: string, status: string) =>
  `<div class="demo-header"><span class="demo-status">${icon('circle-check')} ${status}</span></div><div class="demo-title">${title}</div>`;

// These are illustrative product views; all amounts belong to the same €1,080 → €600 example.
export function analysisVisual() {
  return `<div class="product-demo analysis-demo" role="img" aria-label="Esempio di analisi: 2.700 kWh, da 1.080 a 600 euro l’anno, risparmio di 480 euro">
    ${demoHeader('La tua bolletta, più chiara.', 'Analisi completata')}
    <div class="demo-file"><span class="demo-file-icon">${icon('file-text')}</span><div><b>bolletta-luce.pdf</b><small>Dati della fornitura acquisiti</small></div>${icon('check')}</div>
    <div class="demo-reading"><div><span>Consumi annui</span><strong>2.700 <small>kWh</small></strong></div><div><span>La tua spesa annua</span><strong>1.080 <small>€</small></strong></div></div>
    <div class="demo-costs"><div><span>La tua offerta</span><div class="demo-bar demo-bar-old"></div><b>1.080 €</b></div><div><span>Con Billding</span><div class="demo-bar demo-bar-new"></div><b>600 €</b></div></div>
    <div class="demo-savings"><div><span>Il tuo risparmio stimato</span><strong>480 €<small>/anno</small></strong></div><span class="demo-savings-symbol">${icon('trending-down')}</span></div>
    <span class="demo-disclaimer">Esempio illustrativo · sui tuoi consumi reali</span>
  </div>`;
}

export function activationVisual() {
  return `<div class="product-demo activation-demo" role="img" aria-label="Esempio di cambio fornitore: offerta scelta, contratto e pratiche gestiti da Billding, nuova fornitura attiva senza interruzioni">
    ${demoHeader('Al cambio pensiamo noi.', 'Fornitura attiva')}
    <div class="activation-summary"><span class="activation-energy">${icon('zap')}</span><div><small>La tua nuova offerta luce</small><strong>600 €<span>/anno</span></strong></div><span class="activation-saving">−480 € /anno</span></div>
    <ol class="activation-timeline"><li><span>${icon('check')}</span><div><b>Hai scelto la tua offerta</b><small>Confrontata sui tuoi consumi</small></div></li><li><span>${icon('check')}</span><div><b>Contratto e pratiche gestiti</b><small>Ci occupiamo noi della burocrazia</small></div></li><li><span>${icon('check')}</span><div><b>La nuova fornitura è attiva</b><small>Stessa energia, meno pensieri</small></div></li></ol>
    <div class="activation-continuity">${icon('plug-zap')}<span>Nessuna interruzione di servizio</span>${icon('shield-check')}</div>
    <span class="demo-disclaimer">Esempio illustrativo di attivazione</span>
  </div>`;
}

export function protectionVisual(audience: Audience) {
  return `<div class="product-demo protection-demo" role="img" aria-label="Esempio di monitoraggio Billding: controllo annuale delle tariffe luce e gas e avviso di una nuova offerta">
    ${demoHeader('Le tue utenze, sotto controllo.', 'Monitoraggio attivo')}
    <div class="protection-supply"><span class="activation-energy">${icon('zap')}</span><div><b>Luce · ${audience === 'business' ? 'La tua azienda' : 'Casa'}</b><small>La tua tariffa è monitorata</small></div><span class="protection-shield">${icon('shield-check')}</span></div>
    <div class="protection-year"><div><span>Un anno di monitoraggio</span><b>24/7</b></div><div class="protection-months" aria-hidden="true">${Array.from({ length: 12 }, (_, i) => `<span style="--month:${i}"></span>`).join('')}</div><div class="protection-year-labels"><span>Gennaio</span><span>Dicembre</span></div></div>
    <div class="protection-notification"><span class="protection-bell">${icon('bell-ring')}</span><div><small>Billding ti avvisa</small><b>La tua tariffa sta per cambiare.</b><span>Una nuova offerta più conveniente è disponibile.</span></div></div>
    <div class="protection-choice">${icon('circle-check')} Decidi tu se cambiare offerta</div>
    <span class="demo-disclaimer">Esempio illustrativo di monitoraggio</span>
  </div>`;
}
