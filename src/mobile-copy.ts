import { compactMobileMedia } from './media';
import type { Audience } from './content/pages';

const mobileSteps = [
  [
    'Carica una bolletta.',
    'Un PDF o una foto. Leggiamo i dati e confrontiamo le offerte sui tuoi consumi.',
  ],
  [
    'Scegli se cambiare.',
    'Vedi quanto puoi risparmiare in un anno. Se approvi, gestiamo noi il passaggio.',
  ],
  [
    'Il risparmio continua.',
    'Monitoriamo la tariffa e ti avvisiamo prima dei rincari. Nessun cambio senza il tuo sì.',
  ],
];

/** Mobile has its own reading rhythm. Original nodes and desktop HTML are restored exactly. */
export function initMobileCopy(audience: Audience) {
  const compact = matchMedia(compactMobileMedia);
  const replacements: { element: HTMLElement; desktop: string; mobile: string }[] = [];
  const replace = (selector: string, mobile: string) => {
    const element = document.querySelector<HTMLElement>(selector);
    if (element) replacements.push({ element, desktop: element.innerHTML, mobile });
  };

  replace(
    '#hero-title',
    audience === 'private'
      ? 'Risparmia fino a <em>500 €</em><br>sulle tue bollette.'
      : 'Il comparatore etico<br>per la tua <em>azienda.</em>',
  );
  replace(
    '.hero-description',
    audience === 'private'
      ? 'Luce, gas e internet. Carichi una bolletta, confrontiamo le offerte sui tuoi consumi e al cambio pensiamo noi.'
      : 'Confrontiamo le offerte dei fornitori partner sui tuoi consumi. Se approvi, al cambio pensiamo noi.',
  );
  replace(
    '.hero-buttons .action-label',
    audience === 'private' ? 'Inizia ora, è gratis' : 'Analizza la bolletta',
  );
  replace(
    '.hero-assurances',
    '<span><svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m4 10 4 4 8-8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>Analisi gratuita. Decidi tu se cambiare.</span>',
  );
  replace('#journey-title', 'Dalla bolletta<br><span>al risparmio.</span>');
  document.querySelectorAll<HTMLElement>('.journey-step').forEach((step, index) => {
    const [title, body] = mobileSteps[index];
    step.dataset.mobileTitle = title;
    step.dataset.mobileBody = body;
    replace(`#journey-step-${index}`, title);
    replace(`[data-journey-step]:nth-child(${index + 1}) .feature-copy > p`, body);
  });
  replace('.pricing-section .section-heading h2', 'Scegli il tuo piano.');
  replace('.client-copy h2', 'Chi ha scelto<br>Billding.');
  // A verbatim excerpt of the original review; attribution is preserved.
  replace(
    '.client-copy > p',
    '«Mi hanno seguito passo passo con attenzione, pazienza e competenza.»',
  );
  replace('.faq-intro h2', 'Domande frequenti.');
  const faqCopy: [number, string, string][] =
    audience === 'private'
      ? [
          [
            0,
            'Come funziona?',
            'Carichi una bolletta. Confrontiamo le offerte dei fornitori partner sui tuoi consumi e ti mostriamo il risparmio annuo stimato. Se vuoi cambiare, alle pratiche pensiamo noi.',
          ],
          [
            3,
            'È davvero gratis?',
            'Sì. Non paghi Billding per l’analisi o il cambio. Riceviamo una commissione dal fornitore solo se attivi una nuova offerta.',
          ],
          [
            6,
            'Devo cambiare per forza?',
            'No. Puoi fare solo il confronto. Il cambio parte soltanto dopo la tua conferma.',
          ],
        ]
      : [
          [
            0,
            'È adatto alla mia azienda?',
            'Sì, per imprese, professionisti e partite IVA. Confrontiamo le offerte dei fornitori partner per luce, gas, internet e telefonia sui tuoi consumi.',
          ],
          [
            1,
            'Quanto costa?',
            'Analisi e piano Basic sono gratuiti. Pro e Premium sono a pagamento: trovi prezzi e fatturazione nei piani. Riceviamo anche una commissione dal fornitore quando attivi una nuova offerta; prezzo e condizioni li stabilisce il fornitore.',
          ],
          [
            3,
            'Ci saranno interruzioni?',
            'No: la fornitura continua e il contatore resta lo stesso. Gestiamo noi il passaggio con il vecchio e il nuovo fornitore.',
          ],
        ];
  faqCopy.forEach(([index, question, answer]) => {
    replace(`.faq-item:nth-child(${index + 1}) summary > span:nth-child(2)`, question);
    replace(`.faq-item:nth-child(${index + 1}) .faq-answer p`, answer);
  });
  replace('.final-content h2', 'Inizia a risparmiare<br><span>sulle tue bollette.</span>');
  replace(
    '.final-content > p',
    'Carica una bolletta e scopri quanto puoi risparmiare sui tuoi consumi reali. Gratis, senza impegno.',
  );
  replace(
    '.final-content .action-label',
    audience === 'private' ? 'Inizia ora, è gratis' : 'Analizza la bolletta',
  );

  const update = () => {
    replacements.forEach(({ element, desktop, mobile }) => {
      element.innerHTML = compact.matches ? mobile : desktop;
    });
    document.documentElement.dataset.mobileCopy = String(compact.matches);
  };
  compact.addEventListener('change', update);
  update();

  // The desktop entrance temporarily owns the headline's nodes. If the viewport
  // becomes mobile during that entrance, its final restore must not undo the copy.
  const hero = document.querySelector<HTMLElement>('.hero');
  const headline = replacements.find(({ element }) => element.id === 'hero-title');
  if (hero && headline) {
    new MutationObserver(() => {
      if (
        compact.matches &&
        hero.classList.contains('is-entered') &&
        headline.element.innerHTML !== headline.mobile
      )
        headline.element.innerHTML = headline.mobile;
    }).observe(hero, { attributes: true, attributeFilter: ['class'] });
  }
}
