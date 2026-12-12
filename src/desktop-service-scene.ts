import { pages, type Audience } from './content/pages';
import { localizeMarkup } from './site-path';
import { onboarding } from './ui';
import type { ScrollTrigger as ScrollTriggerInstance } from 'gsap/ScrollTrigger';
import { compactMobileMedia } from './media';

const check =
  '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m4 10 4 4 8-8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const file =
  '<svg viewBox="0 0 32 40" fill="none" aria-hidden="true"><path d="M5 2h13l9 9v27H5V2Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M18 2v10h9M10 19h12M10 24h12M10 29h8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
const bell =
  '<svg viewBox="0 0 28 28" fill="none" aria-hidden="true"><path d="M21 10a7 7 0 0 0-14 0c0 8-3 8-3 11h20c0-3-3-3-3-11ZM12 25h4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const esc = (text: string) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

function scenes() {
  return [
    `<div class="dss-board dss-upload" role="img" aria-label="Bolletta letta: acquisiti i dati della fornitura, 2.700 kWh di consumi annui e 1.080 euro di spesa annuale"><div class="dss-board-top" aria-hidden="true"><strong>La tua bolletta, più chiara.</strong><span>${check} Dati acquisiti</span></div><div class="dss-upload-layout" aria-hidden="true"><div class="dss-document"><span class="dss-document-icon">${file}</span><strong>bolletta-luce.pdf</strong><span>Il PDF o una foto. Basta questo.</span><div class="dss-document-lines"><i></i><i></i><i></i></div></div><div class="dss-readings"><dl><div><dt>Consumi annui</dt><dd>2.700 <small>kWh</small></dd></div><div><dt>Spesa annua</dt><dd>1.080 <small>€</small></dd></div></dl><p>${check}<span>Leggiamo noi i dati.<br>Il confronto parte dai tuoi consumi.</span></p></div></div><div class="dss-board-foot" aria-hidden="true"><span class="dss-status-light"></span>Bollette chiare. Zero dati da ricopiare.</div></div>`,
    `<div class="dss-board dss-compare" role="img" aria-label="Confronto illustrativo di otto offerte migliorative sui consumi della bolletta. Risparmi annui decrescenti di 502, 438 e 371 euro; cambio solo dopo la tua approvazione"><div class="dss-board-top" aria-hidden="true"><strong>8 offerte migliorative.</strong><span>Sui tuoi consumi reali</span></div><div class="dss-offer-list" aria-hidden="true">${[
      ['enel.jI6XDgNT.svg', '502', 'La più conveniente per te'],
      ['eon.haC3O3VG.png', '438', 'Prezzo indicizzato'],
      ['a2a.n02uKt5K.png', '371', 'Prezzo fisso'],
    ]
      .map(
        ([logo, price, label], index) =>
          `<div class="dss-offer ${index === 0 ? 'dss-offer-selected' : ''}"><div class="dss-offer-provider"><img src="/assets/${logo}" alt="" width="90" height="32"><span>${label}</span></div><div class="dss-offer-saving"><strong>${price} <small>€</small></strong><span>di risparmio /anno</span></div><span class="dss-offer-choice">${index === 0 ? check : '<i></i>'}</span></div>`,
      )
      .join(
        '',
      )}</div><div class="dss-board-foot" aria-hidden="true">${check}Se approvi, al passaggio pensiamo noi.</div></div>`,
    `<div class="dss-board dss-monitor" role="img" aria-label="Monitoraggio della tariffa: controllo attivo, rilevamento del rinnovo e avviso prima del rincaro. Il cambio richiede sempre la tua approvazione"><div class="dss-board-top" aria-hidden="true"><strong>Il risparmio continua.</strong><span><i class="dss-status-light"></i> Monitoraggio attivo</span></div><div class="dss-monitor-layout" aria-hidden="true"><ol class="dss-monitor-track"><li>${check}<span>Controlliamo la tariffa<small>Il servizio continua dopo il cambio.</small></span></li><li class="dss-track-current">${bell}<span>Ti avvisiamo in tempo<small>Un avviso prima dei rincari.</small></span></li><li><i></i><span>Decidi tu<small>Nessun cambio senza il tuo sì.</small></span></li></ol><div class="dss-notification"><span class="dss-notification-symbol">${bell}</span><div><span>Billding ti avvisa</span><strong>La tua tariffa<br>sta cambiando.</strong><p>Ti aiutiamo a valutare<br>una nuova offerta.</p></div></div></div><div class="dss-board-foot" aria-hidden="true">${check}Sempre dalla parte del tuo risparmio.</div></div>`,
  ];
}

/** Desktop's three chapters share one stage; the compact/mobile sequence stays independent. */
export function initDesktopServiceScene() {
  const section = document.querySelector<HTMLElement>('#come-funziona');
  const source = section?.querySelector<HTMLElement>('[data-service-journey]');
  if (!section || !source) return;
  const audience: Audience =
    document.documentElement.dataset.audience === 'business' ? 'business' : 'private';
  const steps = pages[audience].steps;
  const wide = matchMedia('(min-width:1024px) and (min-height:640px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const originalHidden = source.hidden;
  const sourceActions = [...source.querySelectorAll<HTMLAnchorElement>('.feature-copy > .action')];
  const labels = ['Carica', 'Scegli', 'Monitora'];
  const scene = document.createElement('div');
  scene.className = 'desktop-service-scene dss-static';
  const visuals = scenes();
  scene.innerHTML = localizeMarkup(
    `<div class="dss-viewport"><div class="container dss-content"><div class="dss-panels">${steps.map((step, index) => `<article class="dss-panel" id="dss-panel-${index}" role="tabpanel" aria-labelledby="dss-tab-${index}"><div class="dss-copy"><h3>${esc(step.title)}</h3><p>${esc(step.body)}</p><a class="action" href="${onboarding(audience, 'howitworks')}"><span class="action-label">${esc(step.cta)}</span></a></div><div class="dss-visual">${visuals[index]}</div></article>`).join('')}</div><div class="dss-navigation" role="tablist" aria-label="I tre passaggi di Billding">${labels.map((label, index) => `<button id="dss-tab-${index}" type="button" role="tab" aria-selected="${index === 0}" aria-controls="dss-panel-${index}" tabindex="${index === 0 ? 0 : -1}"><span class="dss-dot"><i></i></span><span class="dss-nav-number">0${index + 1}</span><span>${label}</span></button>`).join('')}</div></div></div>`,
  );
  const panels = [...scene.querySelectorAll<HTMLElement>('.dss-panel')];
  const dots = [...scene.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  let engine: (typeof import('gsap'))['gsap'] | undefined;
  let plugin: (typeof import('gsap/ScrollTrigger'))['ScrollTrigger'] | undefined;
  let timeline: gsap.core.Timeline | undefined;
  let trigger: ScrollTriggerInstance | undefined;
  let selected = 0;
  let near = false;
  let generation = 0;
  let lastFocused: HTMLElement | null = null;
  section.addEventListener('focusin', (event) => {
    if (event.target instanceof HTMLElement) lastFocused = event.target;
  });

  const focusSnapshot = () => {
    const active = document.activeElement as HTMLElement | null;
    return active === document.body && lastFocused && !lastFocused.getClientRects().length
      ? lastFocused
      : active;
  };
  const select = (index: number, staticMode = false) => {
    const active = focusSnapshot();
    const activeInOldPanel = panels[selected].contains(active);
    selected = index;
    panels.forEach((panel, i) => {
      panel.inert = !staticMode && i !== index;
      if (staticMode) {
        panel.removeAttribute('aria-hidden');
        panel.setAttribute('role', 'group');
      } else {
        panel.setAttribute('aria-hidden', String(i !== index));
        panel.setAttribute('role', 'tabpanel');
      }
    });
    dots.forEach((dot, i) => {
      dot.setAttribute('aria-selected', String(i === index));
      dot.tabIndex = i === index ? 0 : -1;
    });
    if (activeInOldPanel && !staticMode && !panels[index].contains(active))
      panels[index].querySelector<HTMLElement>('.action')?.focus({ preventScroll: true });
  };
  const stop = () => {
    trigger?.kill();
    trigger = undefined;
    timeline?.kill();
    timeline = undefined;
    engine?.set([...panels, ...scene.querySelectorAll('.dss-copy,.dss-visual')], {
      clearProps: 'transform,opacity,visibility',
    });
  };
  const unmount = () => {
    const active = focusSnapshot();
    const restore = scene.contains(active);
    stop();
    source.hidden = originalHidden;
    section.classList.remove('has-desktop-service-scene');
    scene.remove();
    if (restore) {
      if (matchMedia(compactMobileMedia).matches) {
        const heading = section.querySelector<HTMLElement>('#journey-title');
        if (heading) {
          const previousTabindex = heading.getAttribute('tabindex');
          heading.tabIndex = -1;
          heading.focus({ preventScroll: true });
          heading.addEventListener(
            'blur',
            () => {
              if (previousTabindex === null) heading.removeAttribute('tabindex');
              else heading.setAttribute('tabindex', previousTabindex);
            },
            { once: true },
          );
        }
      } else sourceActions[selected]?.focus({ preventScroll: true });
    }
  };
  const mount = (staticMode: boolean) => {
    const active = focusSnapshot();
    const originalFocused = source.contains(active);
    source.hidden = true;
    section.classList.add('has-desktop-service-scene');
    if (!scene.isConnected) section.append(scene);
    scene.classList.toggle('dss-static', staticMode);
    scene.classList.toggle('dss-animated', !staticMode);
    select(selected, staticMode);
    if (originalFocused)
      (staticMode ? panels[selected].querySelector<HTMLElement>('.action') : dots[selected])?.focus(
        { preventScroll: true },
      );
    else if (staticMode && dots.includes(active as HTMLButtonElement))
      panels[selected].querySelector<HTMLElement>('.action')?.focus({ preventScroll: true });
  };
  const sync = async () => {
    const version = ++generation;
    stop();
    if (!wide.matches) {
      unmount();
      return;
    }
    if (reduced.matches) {
      mount(true);
      return;
    }
    if (!near) return;
    if (!engine || !plugin) {
      try {
        const [{ gsap }, { ScrollTrigger }] = await Promise.all([
          import('gsap'),
          import('gsap/ScrollTrigger'),
        ]);
        if (version !== generation || !wide.matches || reduced.matches) return;
        gsap.registerPlugin(ScrollTrigger);
        engine = gsap;
        plugin = ScrollTrigger;
      } catch {
        unmount();
        return;
      }
    }
    mount(false);
    engine.set(panels, { autoAlpha: 0, y: 0 });
    engine.set(panels[0], { autoAlpha: 1 });
    select(0);
    timeline = engine.timeline({
      paused: true,
      defaults: { ease: 'none' },
      onUpdate: () => {
        const p = timeline?.progress() || 0;
        const index = p >= 0.685 ? 2 : p >= 0.345 ? 1 : 0;
        if (index !== selected) select(index);
      },
    });
    [1, 2].forEach((index) => {
      const at = index === 1 ? 0.3 : 0.64;
      timeline!
        .to(panels[index - 1], { autoAlpha: 0, y: -18, duration: 0.09 }, at)
        .fromTo(panels[index], { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.09 }, at)
        .fromTo(
          panels[index].querySelector('.dss-visual'),
          { scale: 0.95, rotateX: 4 },
          { scale: 1, rotateX: 0, duration: 0.16 },
          at,
        );
    });
    timeline.to({}, { duration: 0.2 }, 0.8);
    trigger = plugin.create({
      trigger: scene,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.45,
      animation: timeline,
      invalidateOnRefresh: true,
    });
    plugin.refresh();
  };
  const go = (index: number) => {
    if (!trigger) return;
    const stops = [0.12, 0.5, 0.88];
    window.scrollTo({
      top: trigger.start + (trigger.end - trigger.start) * stops[index],
      behavior: 'smooth',
    });
  };
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => go(index));
    dot.addEventListener('keydown', (event) => {
      const direction = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
      if (!direction && event.key !== 'Home' && event.key !== 'End') return;
      event.preventDefault();
      const target =
        event.key === 'Home' ? 0 : event.key === 'End' ? 2 : (index + direction + 3) % 3;
      dots[target].focus({ preventScroll: true });
      go(target);
    });
  });
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && !near) {
        near = true;
        void sync();
      }
    },
    { rootMargin: '700px 0px' },
  );
  observer.observe(section);
  wide.addEventListener('change', () => void sync());
  reduced.addEventListener('change', () => void sync());
  document.fonts.ready.then(() => trigger?.refresh());
  addEventListener('pagehide', () => {
    generation++;
    trigger?.kill();
    timeline?.pause();
    observer.disconnect();
  });
  addEventListener('pageshow', (event) => {
    if (event.persisted) {
      observer.observe(section);
      void sync();
    }
  });
  void sync();
}
