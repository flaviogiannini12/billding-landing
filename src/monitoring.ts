import type { Audience } from './content/pages';
import { button, icon, onboarding } from './ui';

// Annual illustrative totals from the same scenario, shown as a simple comparison.
const annualCost = { without: 1424, withBillding: 944 };
const saving = annualCost.without - annualCost.withBillding;
const euro = (value: number) => new Intl.NumberFormat('it-IT').format(value);

export function monitoringSection(audience: Audience) {
  return `<section class="monitoring-section monitoring-story section-space" id="monitoraggio"><div class="container monitoring-layout"><div class="monitoring-copy"><span class="eyebrow">Il monitoraggio Billding</span><h2>Il mercato cambia.<br><span>Noi lo teniamo d’occhio.</span></h2><p>${audience === 'business' ? 'Monitoriamo le tue tariffe 24/7 e interveniamo prima che un rincaro colpisca la tua azienda. Sempre dalla parte del risparmio.' : 'Il servizio monitora le tue nuove tariffe e ti avvisa in caso di futuri aumenti del fornitore.'}</p>${button('Attiva il monitoraggio', onboarding(audience, 'monitoring'))}</div>
    <div class="monitor-card"><div class="monitor-saving"><span>Il risparmio in un anno</span><strong>${euro(saving)} €<small>/anno</small></strong></div>
      <figure class="monitor-comparison" aria-label="Confronto illustrativo di spesa annuale: senza monitoraggio 1.424 euro, con Billding 944 euro. Risparmio di 480 euro."><figcaption>Spesa annuale stimata</figcaption>
        <div class="monitor-cost"><div><span>Senza monitoraggio</span><strong>${euro(annualCost.without)} €</strong></div><div class="monitor-cost-track" aria-hidden="true"><span style="--cost-ratio:1"></span></div></div>
        <div class="monitor-cost monitor-cost--billding"><div><span>Con Billding</span><strong>${euro(annualCost.withBillding)} €</strong></div><div class="monitor-cost-track" aria-hidden="true"><span style="--cost-ratio:${annualCost.withBillding / annualCost.without}"></span></div></div>
      </figure>
      <div class="monitor-notice">${icon('bell-ring')}<div><strong>Ti avvisiamo prima del rincaro.</strong><span>Il cambio, solo se approvi.</span></div>${icon('check')}</div>
      <p class="monitor-disclaimer">Esempio illustrativo. Il risparmio effettivo dipende dai tuoi consumi e dalla tua offerta.</p>
    </div></div></section>`;
}
