import { localizeMarkup } from './site-path';
import { pages, press, plans, providers, offers, articles, type Audience } from './content/pages';
import guide from './guide.html?raw';
import footer from './footer.html?raw';
import { icon, onboarding, button, italyFlag } from './ui';
import { clientWall, expertBanner } from './sections';
import { offerPhone } from './phone';
import { monitoringSection } from './monitoring';
import { analysisVisual, activationVisual, protectionVisual } from './feature-visuals';
import { businessHeroContent, impactChapter, portraitFaces } from './brand-visuals';

function audienceSwitcher(audience: Audience) {
  return `<div class="audience-switch" data-audience-switch style="--audience-position:${audience === 'business' ? 1 : 0}" aria-label="Scegli la versione del sito"><span class="audience-knob" aria-hidden="true"></span><a href="/" ${audience === 'private' ? 'aria-current="page"' : ''}>Privati</a><a href="/business" ${audience === 'business' ? 'aria-current="page"' : ''}>Business</a><button type="button" class="audience-drag" role="switch" aria-checked="${audience === 'business'}" aria-label="Versione Business. Clicca o trascina per cambiare versione, oppure usa i tasti freccia." title="Clicca o trascina per passare da Privati a Business" hidden></button></div>`;
}

function header(audience: Audience) {
  return `<a class="skip-link" href="#main">Vai al contenuto</a>
  <header class="site-header"><nav class="nav-glass container" aria-label="Navigazione principale">
    <div class="nav-brand-group"><a class="wordmark" href="/" aria-label="Billding, homepage"><img src="/assets/${audience === 'business' ? 'billding-brand-light.svg' : 'billding-brand.svg'}" alt="Billding" width="120" height="35"></a>
    <div class="nav-links"><a href="#come-funziona">Come funziona</a>${audience === 'business' ? '<a href="#prezzi">I piani</a>' : '<a href="#recensioni">Le recensioni</a>'}</div></div>
    ${audienceSwitcher(audience)}
    <div class="nav-actions"><a class="login" href="https://app.billding.it/login">Accedi</a>${button('Inizia ora', onboarding(audience, 'nav'), 'button-small button-light')}<button class="mobile-menu-toggle" type="button" aria-label="Apri il menu" aria-expanded="false" aria-controls="mobile-navigation" data-menu-open hidden><span aria-hidden="true"></span><span aria-hidden="true"></span></button></div>
  </nav></header>
  <dialog class="mobile-menu" id="mobile-navigation" aria-label="Navigazione Billding">
    <div class="mobile-menu-top"><a href="/" aria-label="Billding, homepage"><img src="/assets/${audience === 'business' ? 'billding-brand-light.svg' : 'billding-brand.svg'}" alt="Billding" width="105" height="28"></a><button class="mobile-menu-close" type="button" aria-label="Chiudi il menu" data-menu-close autofocus><span aria-hidden="true"></span><span aria-hidden="true"></span></button></div>
    <a class="mobile-menu-start" href="${onboarding(audience, 'mobile-menu')}"><span class="mobile-menu-item-icon">${icon('file-pen-line')}</span><span>Analizza una bolletta</span></a>
    <nav class="mobile-menu-links" aria-label="Sezioni del sito"><a href="#come-funziona"><span class="mobile-menu-item-icon">${icon('scan-line')}</span><span>Come funziona</span></a>${audience === 'business' ? `<a href="#prezzi"><span class="mobile-menu-item-icon">${icon('layers')}</span><span>I piani</span></a>` : ''}<a href="#recensioni"><span class="mobile-menu-item-icon">${icon('quote')}</span><span>Le recensioni</span></a><a href="#faq"><span class="mobile-menu-item-icon">${icon('message-circle')}</span><span>Domande frequenti</span></a></nav>
    <div class="mobile-menu-footer"><div class="mobile-menu-audience mobile-audience-slot">${audienceSwitcher(audience)}</div><a class="mobile-menu-login" href="https://app.billding.it/login"><span class="mobile-menu-item-icon">${icon('smartphone')}</span><span>Accedi al tuo account</span></a></div>
  </dialog>`;
}

function hero(audience: Audience) {
  const page = pages[audience];
  return `<section class="hero dark-section ${audience === 'business' ? 'hero-business' : ''}" data-enter aria-labelledby="hero-title">${
    audience === 'business'
      ? businessHeroContent().replace(
          '<div class="business-mobile-switch"></div>',
          `<div class="mobile-audience-slot">${audienceSwitcher(audience)}</div>`,
        )
      : `
    <div class="hero-light" aria-hidden="true"></div>
    <div class="container hero-grid">
      <div class="hero-copy">
        <div class="mobile-audience-slot">${audienceSwitcher(audience)}</div>
        <h1 id="hero-title">${page.headline}</h1><p class="hero-description">${page.description}</p>
        <div class="hero-buttons">${button(page.cta, onboarding(audience, 'hero'), 'button-light')}<a class="text-button" href="#come-funziona">Come funziona ${icon('arrow-down')}</a></div>
        <p class="mobile-proof-line"><strong>250.000+</strong> Bollette analizzate</p>
      </div>
      <div class="product-stage" data-enter-media>
        <div class="device-float">${offerPhone(audience)}</div>
      </div>
    </div>
    `
  }<div class="container hero-stats metrics-v2" aria-label="Billding in numeri">${(audience ===
  'private'
    ? [
        { number: 20000, prefix: '', suffix: '+', label: 'Privati che usano Billding' },
        { number: 3, prefix: '€', suffix: 'M+', label: 'Di risparmio generato' },
        { number: 250000, prefix: '', suffix: '+', label: 'Bollette analizzate' },
      ]
    : [
        { number: 30000, prefix: '', suffix: '', label: 'Aziende che usano Billding' },
        { number: 3, prefix: '€', suffix: 'M+', label: 'Di risparmio generato' },
        { number: 250000, prefix: '', suffix: '+', label: 'Bollette analizzate' },
      ]
  )
    .map(
      (stat) =>
        `<div class="stat"><strong data-metric data-count="${stat.number}" data-prefix="${stat.prefix}" data-suffix="${stat.suffix}">${stat.prefix}${new Intl.NumberFormat('it-IT').format(stat.number)}${stat.suffix.replace('+', '<b class="metric-plus">+</b>')}</strong><span>${stat.label}</span></div>`,
    )
    .join('')}</div>
  </section>`;
}

function pressSection() {
  const logos = [
    { name: 'Forbes', image: 'press-forbes.webp', width: 446, height: 113, style: 'wordmark', href: press.find((p) => p.name === 'Forbes')?.href },
    { name: 'la Repubblica', image: 'press-repubblica.webp', width: 344, height: 66, style: 'wordmark', href: 'https://www.repubblica.it/economia/2026/11/08/news/bollette_a_prezzo_bloccato_attenzione_alla_trappola_del_rinnovo-425707629/?' },
    { name: 'Il Sole 24 Ore', image: 'ilsole24ore.CbCWqhiH.svg', width: 139, height: 31, style: 'sole', href: press.find((p) => p.name === 'Il Sole 24 Ore')?.href },
    { name: 'Milano Finanza', image: 'press-milano-finanza.webp', width: 416, height: 128, style: 'wordmark' },
    { name: 'TGCOM24 Mediaset', image: 'press-tgcom24.webp', width: 520, height: 193, style: 'tgcom', href: press.find((p) => p.name === 'TGCOM24')?.href },
    { name: 'TGR', image: 'press-tgr.webp', width: 344, height: 174, style: 'tgr', href: 'https://www.rainews.it/tgr/calabria/video/2026/07/forbes-surace-44cef52c-c283-46e1-a43e-88d7cf650c77.html?' },
  ];
  const items = logos.map((p) => {
    const classes = `press-logo-item press-logo-${p.style}`;
    const img = `<img src="/assets/${p.image}" alt="${p.name}" width="${p.width}" height="${p.height}" loading="lazy" decoding="async">`;
    return p.href
      ? `<a class="${classes}" href="${p.href}" aria-label="Leggi di Billding su ${p.name}" target="_blank" rel="noopener noreferrer">${img}${icon('arrow-up-right')}</a>`
      : `<span class="${classes}">${img}</span>`;
  }).join('');
  return `<section class="press-section press-v2 section-space" id="parlano-di-noi"><div class="container"><h2 class="mobile-press-title">Parlano di <span class="press-accent">noi</span></h2><div class="section-heading reveal"><h2>Parlano di <span class="press-accent">noi</span></h2></div><div class="press-logo-wall reveal">${items}</div></div></section>`;
}

function steps(audience: Audience) {
  const p = pages[audience];
  const visuals = [analysisVisual(audience), activationVisual(audience), protectionVisual(audience)];
  const details = [
    [
      ['scan-line', 'Analisi gratuita'],
      ['chart-no-axes-combined', 'Confronto sui consumi reali'],
      ['lock-open', 'Nessun obbligo di cambio'],
    ],
    [
      ['file-pen-line', 'Contratto e pratiche gestiti da Billding'],
      ['plug-zap', 'Fornitura sempre attiva durante il cambio'],
      ['wrench', 'Nessun intervento tecnico'],
    ],
    [
      ['bell-ring', 'Avvisi anche in caso di rincari'],
      ['pause', 'Nessun cambio automatico'],
    ],
  ];
  const responsibilities = ['Parti dai tuoi consumi', 'Cambio fornitore', 'Monitoraggio offerte'];
  return `<section class="how-section service-journey section-space" id="come-funziona" aria-labelledby="journey-title"><div class="container"><div class="section-heading"><h2 id="journey-title">${p.howTitle}</h2>${p.howDescription ? `<p>${p.howDescription}</p>` : ''}</div>
    <div class="journey-flow" data-service-journey><div class="journey-track" aria-hidden="true"><span></span></div><ol class="journey-list" role="list" aria-label="I tre passaggi Billding">${p.steps.map((step, index) => `<li class="journey-step ${index === 0 ? 'is-current' : ''}" data-journey-step><span class="journey-number" aria-hidden="true">0${index + 1}</span><article class="feature-row ${index % 2 ? 'reverse' : ''}" aria-labelledby="journey-step-${index}"><div class="feature-copy"><span class="journey-responsibility"><span class="journey-step-sr">Passaggio ${index + 1} di 3. </span>${responsibilities[index]}</span><h3 id="journey-step-${index}">${step.title}</h3><p>${step.body}</p><ul class="feature-details">${details[index].map(([symbol, detail]) => `<li>${icon(symbol)} ${detail}</li>`).join('')}</ul>${audience === 'business' && index === 2 ? '' : button(step.cta, onboarding(audience, 'howitworks'), 'button-ink')}</div><div class="feature-visual visual-${index}">${visuals[index]}</div></article>${index < 2 ? `<span class="journey-next" aria-hidden="true">${icon('arrow-down')}</span>` : ''}</li>`).join('')}</ol>
  </div></div></section>`;
}

function providersSection(audience: Audience) {
  return `<section class="providers-section"><div class="container"><p>Solo le migliori offerte dei nostri fornitori selezionati</p><div class="provider-logos">${providers.map((provider) => `<img src="/assets/${provider.image}" alt="${provider.name}" width="${provider.width}" height="${provider.height}" style="--provider-logo-width:${provider.displayWidth}px" loading="lazy" decoding="async">`).join('')}</div></div></section>`;
}

function pricing(audience: Audience) {
  return `<section class="pricing-section dark-section section-space" id="prezzi"><div class="container"><div class="section-heading reveal"><span class="eyebrow">I piani Billding</span><h2>Scegli il tuo piano.</h2></div><div class="pricing-grid">${plans.map((plan, index) => `<article class="price-card reveal ${index === 1 ? 'featured-plan' : ''}">${index === 1 ? '<span class="plan-popular">Più popolare</span>' : ''}<span class="plan-icon">${icon(index === 0 ? 'layers' : index === 1 ? 'sparkles' : 'gem')}</span><h3>${plan.name}</h3><div class="plan-price">${index === 2 ? '<small>a partire da</small>' : ''}<strong>${plan.price}</strong>${index ? ' <span>/mese</span>' : ''}</div><p class="plan-note ${index === 2 ? 'plan-note--empty' : ''}">${index === 2 ? '&nbsp;' : plan.note}</p>${button(plan.cta, onboarding(audience, 'pricing'), index === 1 ? 'button-ink' : 'button-outline')}<details class="plan-features" data-plan-features open><summary><span>Cosa include<span class="plan-summary-sr"> il piano ${plan.name}</span></span>${icon('plus')}</summary><ul>${plan.features.map((feature, i) => `<li class="${index && i === 0 ? 'inherit-feature' : ''}">${index && i === 0 ? '' : icon('check')}<span>${feature}</span></li>`).join('')}</ul></details></article>`).join('')}</div>
    <div class="guarantee-card glass reveal"><div class="guarantee-icon">${icon('shield-check')}<span>100%</span></div><div><h3>Se non risparmi, ti rimborsiamo il piano.</h3><p>Se il risparmio stimato nella tua analisi non arriva in bolletta, ti restituiamo quanto hai pagato per Pro o Premium: ci mandi le bollette del periodo e le confrontiamo con la stima.</p><div class="guarantee-benefits"><span>${icon('circle-check')} Nessun mandato esclusivo</span><span>${icon('circle-check')} Analisi della bolletta gratuita</span></div></div></div>
  </div></section>`;
}

function appSection(audience: Audience) {
  return `<section class="app-compact"><div class="container app-compact-inner"><div><span class="app-compact-icon">${icon('smartphone')}</span><div><h2>Scarica l’app Billding.</h2><p>Un’app, le tue utenze.</p></div></div><div class="app-downloads"><a class="download-badge download-badge--apple" href="https://apps.apple.com/it/app/billding/id6738417214" target="_blank" rel="noopener noreferrer"><img src="/assets/store-badges/app-store-it.svg" alt="Scarica su App Store" width="144" height="48" loading="lazy"></a><a class="download-badge download-badge--google" href="https://play.google.com/store/apps/details?id=com.billding&hl=it" target="_blank" rel="noopener noreferrer"><img src="/assets/store-badges/google-play-it.png" alt="Disponibile su Google Play" width="185" height="72" loading="lazy"></a></div></div></section>`;
}

function editorial() {
  return `<div class="editorial-section">${guide}<section class="editorial-cards section-space"><div class="container"><span class="eyebrow">Le offerte</span><h2>Offerte luce e gas per<br><span>la casa e per le aziende.</span></h2><div class="offer-grid">${offers.map((offer, i) => `<a class="offer-card card" href="${offer.href}">${icon(['zap', 'lightbulb', 'flame', 'building-2'][i])}<h3>${offer.title}</h3><p>${offer.text}</p><span>Scopri le offerte ${icon('arrow-up-right')}</span></a>`).join('')}</div><div class="articles-header"><h2>Articoli in evidenza</h2><a class="text-button" href="https://billding.it/blog">Tutti gli articoli ${icon('arrow-up-right')}</a></div><div class="article-grid">${articles.map((article, i) => `<a class="article-card card" href="${article.href}"><span class="article-index">0${i + 1}</span><div><h3>${article.title}</h3><p>${article.text}</p></div>${icon('arrow-up-right')}</a>`).join('')}</div></div></section></div>`;
}

function faq(audience: Audience) {
  const page = pages[audience];
  return `<section class="faq-section section-space" id="faq"><div class="container faq-grid"><div class="faq-intro reveal"><span class="eyebrow">Facciamo chiarezza</span><h2>Domande<br><span>frequenti.</span></h2><p>${page.faqDescription}</p><a class="support-link" href="mailto:support@billding.it">${portraitFaces()}<div><b>Hai ancora dubbi?</b><small>Contatta Billding ${icon('arrow-up-right')}</small><small class="portrait-disclosure">Ritratti illustrativi</small></div></a></div><div class="faq-list">${page.faq.map((item, index) => `<details class="faq-item"><summary><span class="faq-number">${String(index + 1).padStart(2, '0')}</span><span>${item.question}</span><span class="faq-plus">${icon('plus')}</span></summary><div class="faq-answer"><p>${item.answer}</p></div></details>`).join('')}</div></div></section>`;
}

function italyCta(audience: Audience) {
  return `<section class="italy-cta dark-section" id="risparmia" aria-labelledby="italy-title"><div class="italy-sticky"><div class="italy-frame"><figure class="italy-photo"><picture><source media="(min-width: 1024px)" srcset="/assets/italy-lights-desktop.webp" width="3840" height="2560"><img class="earth-image" src="/assets/italy-night-ai.webp" alt="Illustrazione generata con IA dell’Italia illuminata di notte" width="1536" height="1024" loading="lazy" decoding="async"></picture></figure><div class="earth-shade"></div><div class="container final-content">${audience === 'business' ? `<h2 id="italy-title">Unisciti anche tu alle oltre <span class="community-count">30.000 imprese</span> che utilizzano Billding in ${italyFlag}.</h2>` : `<span class="eyebrow">Un’app, le tue utenze.</span><h2 id="italy-title">Inizia a risparmiare<br><span>sulle tue bollette.</span></h2><p>Scopri gratuitamente quanto puoi risparmiare.</p>`}${button(audience === 'business' ? 'Verifica anche tu gratuitamente' : 'Verifica ora, è gratis', onboarding(audience, 'italy'), 'button-light')}<div class="final-assurances"><span>${icon(audience === 'private' ? 'scan-line' : 'clock')} ${audience === 'private' ? 'Analisi imparziale' : 'Bastano 2 minuti'}</span><span>${icon('file-text')} Nessuna burocrazia</span><span>${icon(audience === 'private' ? 'wallet' : 'lock-open')} ${audience === 'private' ? 'Nessuna penale' : 'Decidi tu se cambiare'}</span></div></div></div><span class="italy-scroll-cue" aria-hidden="true">Scorri per scoprire ${icon('arrow-down')}</span></div></section>`;
}

export function renderPage(audience: Audience) {
  const html = `${header(audience)}<main id="main">${hero(audience)}${impactChapter()}${italyCta(audience)}${pressSection()}${monitoringSection(audience)}${providersSection(audience)}${steps(audience)}${audience === 'business' ? pricing(audience) : ''}${appSection(audience)}${clientWall()}${expertBanner()}${faq(audience)}${audience === 'private' ? editorial() : ''}</main>${footer}`;
  return localizeMarkup(html);
}
