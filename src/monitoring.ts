import type { Audience } from './content/pages';
import { button, icon, onboarding } from './ui';
import { monitoringExample, monitoringSavingsSymbol } from './monitoring-example';

export function monitoringSection(audience: Audience) {
  return `<section class="monitoring-section monitoring-story section-space" id="monitoraggio"><div class="container monitoring-layout"><div class="monitoring-copy"><span class="eyebrow">Il monitoraggio Billding</span><h2>Il risparmio <span>continua.</span></h2><p>${audience === 'business' ? 'Con il monitoraggio Billding non devi più controllare le offerte ogni volta. Quando troviamo un’alternativa più conveniente per la tua impresa, ti inviamo una notifica. Sei tu a decidere se cambiare.' : 'Non devi più controllare le offerte. Quando troviamo una tariffa più conveniente per te, ti inviamo una notifica. Se vuoi, puoi attivarla in pochi clic, senza costi di gestione.'}</p>${button('Attiva il monitoraggio', onboarding(audience, 'monitoring'))}</div>
    <div class="monitor-card monitor-usp" aria-label="Esempio di notifica del monitoraggio Billding">
      <div class="monitor-preview-header"><span class="monitor-usp-status"><i aria-hidden="true"></i> Monitoraggio attivo</span></div>
      <div class="monitor-preview-notification">
        <div class="monitor-preview-app"><span class="monitor-preview-bell">${icon('bell-ring')}</span><strong>Billding</strong><span>Adesso</span></div>
        <h3>Abbiamo trovato un’offerta migliore!</h3>
        <div class="monitor-preview-saving"><div><span>Risparmio stimato all’anno</span><strong data-demo-count="${monitoringExample.saving}">${monitoringExample.saving} €</strong></div>${monitoringSavingsSymbol}</div>
      </div>
      <small class="monitor-preview-example">Esempio illustrativo di notifica</small>
    </div></div></section>`;
}
