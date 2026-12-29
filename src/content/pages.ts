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
      'Billding è il primo comparatore etico in Italia. Se risparmi, attivi la nuova offerta in pochi clic e a tutto il resto ci pensa Billding.',
    cta: 'Verifica ora, è gratis',
    howTitle: 'Dalla bolletta al risparmio,<br><span>in 3 semplici passaggi</span>',
    howDescription: '',
    steps: [
      {
        title: 'Analisi della bolletta',
        body: 'L’IA di Billding confronta le offerte dei fornitori partner in base ai dati tecnici della bolletta e ti dice se puoi risparmiare.',
        cta: 'Verifica ora, è gratis',
        icon: 'scan-line',
      },
      {
        title: 'Scegli se cambiare',
        body: 'Se c’è un’offerta migliore, scegli tra le proposte. Attivi la nuova offerta in pochi clic. Al cambio ci pensiamo noi, senza costi aggiuntivi, senza burocrazia o penali.',
        cta: 'Confronta le offerte',
        icon: 'arrow-left-right',
      },
      {
        title: 'Continua a risparmiare',
        body: 'Il monitoraggio Billding tiene d’occhio le tariffe. Ti inviamo una notifica quando troviamo un’offerta più conveniente. Decidi tu se cambiare.',
        cta: 'Attiva il monitoraggio',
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
    description: 'Riduci i costi, senza burocrazia.',
    cta: 'Scopri quanto puoi risparmiare',
    howTitle: 'Dalla bolletta al risparmio,<br><span>in 3 semplici passaggi</span>',
    howDescription: '',
    steps: [
      {
        title: 'Analisi della bolletta',
        body: 'L’IA di Billding confronta le offerte dei fornitori partner in base ai dati tecnici della bolletta e ti dice se puoi risparmiare.',
        cta: 'Verifica ora, è gratis',
        icon: 'scan-line',
      },
      {
        title: 'Scegli se cambiare',
        body: 'Se c’è un’offerta migliore, scegli tra le proposte. Attivi la nuova offerta in pochi clic. Al cambio ci pensiamo noi, senza costi aggiuntivi, senza burocrazia o penali.',
        cta: 'Confronta le offerte',
        icon: 'arrow-left-right',
      },
      {
        title: 'Continua a risparmiare',
        body: 'Il monitoraggio del piano Pro e Premium tiene d’occhio le tariffe e ti avvisa se trova un’offerta migliore, anche in caso di rincari. Decidi tu se cambiare.',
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
  { name: 'Enel', image: 'supplier-enel.svg', width: 400, height: 144, displayWidth: 96 },
  { name: 'E.ON', image: 'supplier-eon.svg', width: 508, height: 148, displayWidth: 90 },
  { name: 'A2A', image: 'supplier-a2a.svg', width: 589, height: 305, displayWidth: 75 },
  { name: 'NeN', image: 'supplier-nen.svg', width: 118, height: 70, displayWidth: 68 },
  { name: 'Illumia', image: 'supplier-illumia.svg', width: 1000, height: 520, displayWidth: 80 },
  { name: 'Duferco Energia', image: 'supplier-duferco.svg', width: 600, height: 175, displayWidth: 106 },
  { name: 'Fastweb', image: 'supplier-fastweb.svg', width: 180, height: 30, displayWidth: 118 },
  { name: 'Plenitude', image: 'supplier-plenitude.svg', width: 124, height: 40, displayWidth: 112 },
  { name: 'TIM', image: 'supplier-tim.svg', width: 119, height: 32, displayWidth: 91 },
];

export const offers = live.private.offers;
export const articles = live.private.articles;
