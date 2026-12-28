// Illustrative annual prices: a tariff rises at renewal, Billding finds a cheaper alternative.
export const monitoringExample = { current: 780, alternative: 600, saving: 180 };

// Inline so the same icon is rendered in the dynamically inserted mobile scene.
export const monitoringSavingsSymbol = `<span class="monitor-saving-symbol"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 7 6 6 4-4 8 8"/><path d="M15 17h6v-6"/></svg></span>`;

export function monitoringComparison() {
  const { current, alternative, saving } = monitoringExample;
  return `<div class="renewal-comparison">
    <div class="renewal-prices"><div class="renewal-price renewal-current"><span>Dopo il rincaro</span><strong data-demo-count="${current}">${current} €<small>/anno</small></strong></div><span class="renewal-arrow" aria-hidden="true">→</span><div class="renewal-price renewal-alternative"><span>Nuova offerta</span><strong data-demo-count="${alternative}" data-demo-delay="180">${alternative} €<small>/anno</small></strong></div></div>
    <div class="renewal-saving"><div><span>Risparmio stimato</span><strong data-demo-count="${saving}" data-demo-delay="330">${saving} €<small>/anno</small></strong></div>${monitoringSavingsSymbol}</div>
  </div>`;
}
