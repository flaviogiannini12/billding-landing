import { icon, button, onboarding } from './ui';

export function clientWall() {
  const clients = [
    { name: 'Rossana C.', initials: 'RC', quote: 'L’app è geniale e ti aiuta a risparmiare!' },
    {
      name: 'Michela D.',
      initials: 'MD',
      quote: 'Zero pressioni, solo informazioni chiare e precise.',
    },
    { name: 'Gianluca', initials: 'G', quote: 'Molto disponibile e chiaro nella spiegazione.' },
    { name: 'Simona G.', initials: 'SG', quote: 'Mi hanno seguito passo passo con attenzione.' },
    { name: 'Riccardo R.', initials: 'RR', quote: 'Professionale e informale.' },
    { name: 'Valentina S.', initials: 'VS', quote: 'Offerta attivata in modo chiaro e veloce.' },
  ];
  return `<section class="client-section section-space" id="recensioni"><div class="container client-layout"><div class="client-copy reveal"><span class="eyebrow">Si affidano a Billding</span><h2>Dicono di noi</h2><p>Mi hanno seguito passo passo con attenzione, pazienza e competenza.</p><span class="client-attribution">Simona G. · Giugno 2026</span><a class="text-button" href="https://it.trustpilot.com/review/billding.it" target="_blank" rel="noopener noreferrer">Leggi le recensioni ${icon('arrow-right')}</a></div><div class="client-wall">${clients.map((client, i) => `<a href="https://it.trustpilot.com/review/billding.it" target="_blank" rel="noopener noreferrer" class="client-tile card reveal" style="--delay:${i * 35}ms"><span class="client-monogram"><img src="/assets/generated/portrait-${['sara', 'anna', 'marco', 'anna', 'marco', 'sara'][i]}.jpg" alt="" width="48" height="48" loading="lazy"></span><strong>${client.name}</strong><span>“${client.quote}”</span></a>`).join('')}</div><small class="review-portrait-disclosure">Ritratti illustrativi · recensioni originali dei clienti</small></div></section>`;
}

export function expertBanner() {
  const faces = ['nicolo-sozzi.webp', 'alessandro-ferraro.webp', 'pino-surace.webp'];
  return `<section class="expert-section advisor-section" id="assistenza"><div class="container advisor-layout"><div class="advisor-copy"><h2>Un esperto per<br><span>le tue utenze.</span></h2><p>Hai dubbi? Siamo qui per aiutarti.</p></div><div class="advisor-contact"><div class="advisor-contact-faces" aria-hidden="true">${faces.map((file) => `<img src="/assets/${file}" alt="" loading="lazy" width="64" height="64">`).join('')}</div>${button('Parla con un consulente Billding', 'mailto:support@billding.it')}</div></div></section>`;
}
