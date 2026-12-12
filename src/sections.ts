import { icon, button, onboarding } from './ui';

export function ribbon() {
  const messages = ['LE BOLLETTE CAMBIANO. NOI CI SIAMO.', 'MENO PENSIERI. PIÙ RISPARMIO.'];
  const content = messages
    .map((message) => `<span>${message}</span><span class="ribbon-spark">✦</span>`)
    .join('');
  const group = `<div class="ribbon-group">${content.repeat(2)}</div>`;
  return `<section class="ribbon-section" tabindex="0" aria-label="Meno pensieri. Più risparmio.">
    <div class="ribbon-crossing" aria-hidden="true"><div class="ribbon-strip ribbon-back"><div class="ribbon-track">${group}${group}</div></div><div class="ribbon-strip ribbon-front"><div class="ribbon-track">${group}${group}</div></div></div>
  </section>`;
}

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
  return `<section class="client-section section-space" id="recensioni"><div class="container client-layout"><div class="client-copy reveal"><span class="eyebrow">Si affidano a Billding</span><h2>Le esperienze<br><span>dei clienti Billding.</span></h2><p>Mi hanno seguito passo passo con attenzione, pazienza e competenza. Un servizio consigliatissimo per chi desidera risparmiare sulle utenze aziendali e domestiche.</p><span class="client-attribution">Simona G. · Giugno 2026</span><a class="text-button" href="https://it.trustpilot.com/review/billding.it" target="_blank" rel="noopener noreferrer">Scopri tutte le recensioni ${icon('arrow-right')}</a></div><div class="client-wall">${clients.map((client, i) => `<a href="https://it.trustpilot.com/review/billding.it" target="_blank" rel="noopener noreferrer" class="client-tile card reveal" style="--delay:${i * 35}ms"><span class="client-monogram"><img src="/assets/generated/portrait-${['sara', 'anna', 'marco', 'anna', 'marco', 'sara'][i]}.jpg" alt="" width="48" height="48" loading="lazy"></span><strong>${client.name}</strong><span>“${client.quote}”</span></a>`).join('')}</div><small class="review-portrait-disclosure">Ritratti illustrativi · recensioni originali dei clienti</small></div></section>`;
}

export function expertBanner() {
  const team = [
    ['nicolo-sozzi.webp', 'Nicolò Sozzi'],
    ['alessandro-ferraro.webp', 'Alessandro Ferraro'],
    ['pino-surace.webp', 'Pinò Surace'],
    ['daniele-pareyson.webp', 'Daniele Pareyson'],
  ];
  return `<section class="expert-section advisor-section" id="assistenza"><div class="container advisor-layout"><div class="advisor-copy"><span class="eyebrow">Il team Billding</span><h2>Un esperto per<br><span>le tue utenze.</span></h2><p>Hai dubbi? Il nostro referente dedicato ti segue passo passo.<br>Nessun call center, solo risposte chiare.</p>${button('Contatta Billding', 'mailto:support@billding.it')}<span class="advisor-signoff">Le tue utenze. Le nostre persone.</span></div><div class="advisor-portraits" aria-label="Il team Billding">${team.map(([file, name]) => `<figure class="advisor-person"><img src="/assets/${file}" alt="${name}" loading="lazy" width="260" height="260"><figcaption>${name}</figcaption></figure>`).join('')}</div></div></section>`;
}
