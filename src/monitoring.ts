import type { Audience } from './content/pages';
import { button, icon, onboarding } from './ui';

export function monitoringSection(audience: Audience) {
  return `<section class="monitoring-section monitoring-story section-space" id="monitoraggio"><div class="container monitoring-layout"><div class="monitoring-copy"><span class="eyebrow">Il monitoraggio Billding</span><h2>Avvisi sui <span>rincari.</span></h2><p>${audience === 'business' ? 'Monitoriamo le offerte per la tua impresa e ti avvisiamo quando la tua tariffa non è più conveniente.' : 'Monitoriamo le offerte per te e ti avvisiamo quando la tua tariffa non è più conveniente. Alle bollette ci pensa Billding.'}</p>${button('Attiva il monitoraggio', onboarding(audience, 'monitoring'))}</div>
    <div class="monitor-card monitor-usp" aria-label="Come funziona il monitoraggio Billding">
      <div class="monitor-usp-header"><span class="monitor-usp-icon">${icon('shield-check')}</span><div><h3>La tua offerta, sempre sotto controllo.</h3><span class="monitor-usp-status"><i aria-hidden="true"></i> Monitoraggio attivo</span></div></div>
      <ol class="monitor-usp-flow">
        <li><span class="monitor-usp-step-icon">${icon('scan-line')}</span><div><strong>Controlliamo le tariffe</strong><p>Confrontiamo le offerte sui tuoi consumi.</p></div></li>
        <li class="monitor-usp-alert"><span class="monitor-usp-step-icon">${icon('bell-ring')}</span><div><strong>La tua offerta non è più conveniente</strong><p>Billding ti invia una notifica quando trova un’alternativa migliore.</p></div></li>
        <li><span class="monitor-usp-step-icon">${icon('arrow-left-right')}</span><div><strong>Decidi tu se cambiare</strong><p>Se scegli una nuova offerta, al passaggio pensiamo noi.</p></div></li>
      </ol>
    </div></div></section>`;
}
