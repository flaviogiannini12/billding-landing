import type { Audience } from './content/pages';
import { button, icon, onboarding } from './ui';
import { monitoringExample, monitoringSavingsSymbol } from './monitoring-example';

export function monitoringSection(audience: Audience) {
  return `<section class="monitoring-section monitoring-story section-space" id="monitoraggio"><div class="container monitoring-layout"><div class="monitoring-copy"><span class="eyebrow">Il monitoraggio Billding</span><h2>Avvisi sui <span>rincari.</span></h2><p>${audience === 'business' ? 'Monitoriamo le offerte per la tua impresa e ti avvisiamo quando la tua tariffa non è più conveniente.' : 'Monitoriamo le offerte per te e ti avvisiamo quando la tua tariffa non è più conveniente. Alle bollette ci pensa Billding.'}</p>${button('Attiva il monitoraggio', onboarding(audience, 'monitoring'))}</div>
    <div class="monitor-card monitor-usp" aria-label="Esempio di notifica del monitoraggio Billding">
      <div class="monitor-preview-header"><span class="monitor-preview-utility">${icon('zap')} Luce · ${audience === 'business' ? 'Azienda' : 'Casa'}</span><span class="monitor-usp-status"><i aria-hidden="true"></i> Monitoraggio attivo</span></div>
      <div class="monitor-preview-notification">
        <div class="monitor-preview-app"><span class="monitor-preview-bell">${icon('bell-ring')}</span><strong>Billding</strong><span>Adesso</span></div>
        <h3>Abbiamo trovato un’offerta migliore!</h3>
        <div class="monitor-preview-saving"><div><span>Risparmio stimato all’anno</span><strong>${monitoringExample.saving} €</strong></div>${monitoringSavingsSymbol}</div>
        <div class="monitor-preview-footer">${icon('arrow-right')} Apri Billding e scegli se cambiare.</div>
      </div>
      <small class="monitor-preview-example">Esempio illustrativo di notifica</small>
    </div></div></section>`;
}
