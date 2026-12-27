// Illustrative annual prices: a tariff rises at renewal, Billding finds a cheaper alternative.
export const monitoringExample = { current: 780, alternative: 600, saving: 180 };

export function monitoringComparison() {
  const { current, alternative, saving } = monitoringExample;
  return `<div class="renewal-comparison">
    <div class="renewal-prices"><div class="renewal-price renewal-current"><span>Dopo il rincaro</span><strong>${current} €<small>/anno</small></strong></div><span class="renewal-arrow" aria-hidden="true">→</span><div class="renewal-price renewal-alternative"><span>Nuova offerta</span><strong>${alternative} €<small>/anno</small></strong></div></div>
    <div class="renewal-saving"><strong>${saving} €<small>/anno</small></strong><span>Risparmio stimato</span></div>
  </div>`;
}
