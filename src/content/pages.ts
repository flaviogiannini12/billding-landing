import live from './live-copy.json';

export type Audience = 'private' | 'business';
export interface Step {
  title: string;
  body: string;
  cta: string;
  icon: string;
}

export const pages = {
  private: {
    title: 'Billding — comparatore bollette di luce, gas e internet',
    headline: 'Risparmia fino a <em>500 euro</em> sulle bollette di luce, gas e internet.',
    description:
      'Billding è il primo comparatore etico in Italia. Se risparmi attivi la nuova offerta in pochi clic e al resto ci pensa Billding.',
    cta: 'Verifica ora, è gratis',
    howTitle: 'Dalla bolletta al risparmio, <span>in 3 passaggi</span>',
    howDescription: '',
    steps: [
      {
        title: 'Analizza la tua bolletta',
        body: 'Carica una foto o un PDF: l’intelligenza artificiale proprietaria di Billding estrae i dati tecnici della tua bolletta, confronta le offerte dei fornitori partner sui tuoi consumi e calcola quanto potresti risparmiare. Tutto gratuitamente.',
        cta: 'Analizza la bolletta gratis',
        icon: 'scan-line',
      },
      {
        title: 'Scegli se cambiare',
        body: 'Se trovi un’offerta più conveniente, attivala in pochi clic. Gestiamo noi il cambio di fornitore: gratis, senza burocrazia e senza interruzioni del servizio.',
        cta: 'Inizia a risparmiare',
        icon: 'arrow-left-right',
      },
      {
        title: 'Continua a risparmiare',
        body: 'Grazie al monitoraggio Billding, non devi più controllare le tariffe. Quando troviamo un’offerta più conveniente della tua, ti inviamo una notifica: sei tu a decidere se cambiare.',
        cta: 'Attiva il monitoraggio gratis',
        icon: 'shield-check',
      },
    ] satisfies Step[],
    stats: [
      { number: 20000, prefix: '', suffix: '+', label: 'Utenti che risparmiano con Billding' },
      {
        number: 700,
        prefix: '€',
        suffix: '',
        label: 'Risparmio medio annuo per punto di fornitura',
      },
      { number: 17000, prefix: '', suffix: '+', label: 'Bollette analizzate in piattaforma' },
    ],
    faqDescription: 'Tutto quello che vuoi sapere prima di iniziare.',
    faq: live.private.faq,
  },
  business: {
    title: 'Billding — analisi bollette aziendali: luce, gas e internet',
    headline: 'Il comparatore etico a tutela della tua <em>azienda.</em>',
    description:
      'Riduci i costi di luce, gas e internet della tua attività con un confronto basato sui consumi reali. Al cambio pensiamo noi.',
    cta: 'Scopri quanto puoi risparmiare',
    howTitle: 'Dalla bolletta al risparmio, <span>in 3 passaggi</span>',
    howDescription: '',
    steps: [
      {
        title: 'Analizza le bollette aziendali',
        body: 'L’intelligenza artificiale proprietaria di Billding estrae i dati tecnici della bolletta della tua impresa e confronta le offerte dei fornitori partner sui consumi effettivi. Scopri gratuitamente quanto puoi risparmiare.',
        cta: 'Analizza la bolletta gratis',
        icon: 'scan-line',
      },
      {
        title: 'Scegli se cambiare',
        body: 'Attiva l’offerta più conveniente per la tua attività in pochi clic. Gestiamo noi il cambio di fornitore, gratis e senza burocrazia, garantendo la continuità della fornitura.',
        cta: 'Inizia a risparmiare',
        icon: 'arrow-left-right',
      },
      {
        title: 'Continua a risparmiare',
        body: 'Con il monitoraggio dei piani Pro e Premium, Billding controlla le offerte per la tua impresa. Quando trova condizioni più convenienti, ti invia una notifica: sei tu a decidere se cambiare.',
        cta: 'Proteggi la tua azienda',
        icon: 'shield-check',
      },
    ] satisfies Step[],
    stats: [
      { number: 20000, prefix: '', suffix: '+', label: 'Aziende si affidano a noi' },
      { number: 30, prefix: '€', suffix: 'M', label: 'Di risparmio generato' },
      { number: 250000, prefix: '', suffix: '+', label: 'Bollette analizzate' },
    ],
    faqDescription: 'Tutto quello che la tua azienda vuole sapere prima di iniziare.',
    faq: live.business.faq,
  },
} as const;

export const reviews = [
  {
    name: 'Mario M.',
    date: 'Giugno 2026',
    text: "La professionalità dell'operatore e il fatto che Billding operi in maniera quasi predittiva: segnala gli aumenti di tariffa del fornitore in tempo utile per migrare a un'offerta migliore.",
  },
  {
    name: 'Federica',
    date: 'Maggio 2026',
    text: "Ho appena fatto il contratto di luce e gas tramite app. L'operatrice è stata super gentile e competente: la chiamata è stata chiarissima e mi ha aiutato a trovare un'offerta conveniente per risparmiare.",
  },
  {
    name: 'Valentina S.',
    date: 'Giugno 2026',
    text: 'Offerta attivata in modo chiaro e veloce. Ciò che mi piace di più è avere una chat come punto di riferimento per eventuali dubbi o problemi. Grazie per la gentilezza e la cordialità.',
  },
  {
    name: 'Gianluca',
    date: 'Giugno 2026',
    text: 'Mi sono trovato molto bene. Insieme al consulente abbiamo esaminato le mie bollette e analizzato la situazione migliore per me. Molto disponibile e chiaro nella spiegazione.',
  },
  {
    name: 'Michela D.',
    date: 'Giugno 2026',
    text: 'Ottima assistenza, zero pressioni, solo informazioni chiare e precise.',
  },
];

export const press = [
  {
    name: 'Forbes',
    image: 'forbes.BZFFC0td.svg',
    date: 'Settembre 2026',
    title:
      'I founder di Satispay e Sos Tariffe puntano su una startup che vuole cambiare il modo di gestire le bollette',
    href: 'https://forbes.it/2026/09/29/billding-530mila-euro-founder-satispay-sostariffe/',
  },
  {
    name: 'TGCOM24',
    image: 'tgcom24.4OZCbUyJ.png',
    date: 'Aprile 2026',
    title: 'Billding, l’app italiana che analizza le bollette delle piccole imprese',
    href: 'https://www.tgcom24.mediaset.it/tgcomlab/eventi/billding-app-bollette-risparmio-piccole-imprese_111261789-202602k.shtml',
  },
  {
    name: 'Il Sole 24 Ore',
    image: 'ilsole24ore.CbCWqhiH.svg',
    date: 'Dicembre 2023',
    title: 'Dalla sanità digitale all’economia circolare: ecco i vincitori di Switch2Product',
    href: 'https://www.ilsole24ore.com/art/dalla-sanita-digitale-all-economia-circolare-ecco-vincitori-switch2product-AF07eS0B',
  },
  {
    name: 'StartupItalia',
    image: 'startupitalia.CswCRTC5.svg',
    date: 'Giugno 2024',
    title:
      'Chi sono le 11 imprese selezionate al I-Tech Innovation Program di CRIF e Fondazione Golinelli',
    href: 'https://startupitalia.eu/startup/fondazione-golinelli-e-crif/',
  },
];

export const plans = [
  {
    name: 'Basic',
    description: 'Per chi vuole iniziare a risparmiare. Subito, senza costi.',
    price: 'Gratis',
    note: 'Nessun impegno',
    cta: 'Analizza bolletta gratis',
    features: [
      'Analisi bolletta gratuita',
      'Cambio fornitore gestito',
      'Supporto via email e chat',
    ],
  },
  {
    name: 'Pro',
    description: 'Per le aziende che vogliono il massimo, con un esperto al loro fianco.',
    price: '29 €',
    note: 'Con addebito annuale',
    cta: 'Inizia con Pro',
    features: [
      'Include Basic, più:',
      'Consulente dedicato',
      'Offerte business esclusive',
      'Monitoraggio offerte',
    ],
  },
  {
    name: 'Premium',
    description: 'Per chi vuole la massima protezione su consulenza e fornitura.',
    price: '99 €',
    note: 'a partire da 99 € /mese',
    cta: 'Richiedi Premium',
    features: [
      'Include Pro, più:',
      'Assicurazione catastrofale',
      'Conti e Carte Business',
      'Convenzioni dedicate',
    ],
  },
];

export const providers = [
  { name: 'Enel', image: 'enel.jI6XDgNT.svg' },
  { name: 'E.ON', image: 'eon.haC3O3VG.png' },
  { name: 'A2A', image: 'a2a.n02uKt5K.png' },
  { name: 'NeN', image: 'nen.Cj0lX3zB.png' },
  { name: 'Octopus Energy', image: 'octopus.B_ULow5f.png' },
  { name: 'Duferco Energia', image: 'duferco.DgOIkqh4.svg' },
  { name: 'Fastweb', image: 'fast.D0Fn6Ix3.svg' },
  { name: 'WindTre', image: 'w3.vQzozas6.png' },
  { name: 'Europ Assistance', image: 'europ-assistance.BfKsZfv1.svg' },
];

export const offers = live.private.offers;
export const articles = live.private.articles;
