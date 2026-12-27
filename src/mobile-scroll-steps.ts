import { compactMobileMedia } from './media';
import { monitoringComparison } from './monitoring-example';
import { localizeMarkup } from './site-path';
import type { ScrollTrigger as ScrollTriggerInstance } from 'gsap/ScrollTrigger';

const clamp = (value: number) => Math.max(0, Math.min(1, value));
const escapeText = (value: string) =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const documentIcon = `<svg viewBox="0 0 24 28" fill="none" aria-hidden="true"><path d="M5 1h9l5 5v20H5V1Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><path d="M14 1v6h5M8 12h8M8 16h8M8 20h5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>`;
const checkIcon = `<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 10 3.2 3.2L15 6.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const bellIcon = `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function artworks() {
  return [
    `<div class="mss-art mss-file"><div class="mss-document-head"><span class="mss-file-icon">${documentIcon}</span><strong>La tua bolletta</strong><span class="mss-done">${checkIcon}</span></div><dl><div><dt>Consumi annui</dt><dd>2.700 <small>kWh</small></dd></div><div><dt>Spesa annua</dt><dd>1.080 <small>€</small></dd></div></dl></div>`,
    `<div class="mss-art mss-offers"><div class="mss-offers-heading"><strong>3 offerte</strong><span>Risparmio annuo</span></div>${[
      ['enel.jI6XDgNT.svg', 502],
      ['eon.haC3O3VG.png', 438],
      ['a2a.n02uKt5K.png', 371],
    ]
      .map(
        ([provider, value]) =>
          `<div class="mss-offer-row"><img src="/assets/${provider}" alt=""><div><strong>${value} <small>€</small></strong><span>all’anno</span></div></div>`,
      )
      .join('')}</div>`,
    `<div class="mss-art mss-watch renewal-demo"><div class="renewal-heading"><span class="renewal-bell">${bellIcon}</span><div><span>Monitoraggio Billding</span><h3>La tua tariffa è aumentata.</h3></div></div>${monitoringComparison()}<div class="renewal-choice">Decidi tu se cambiare offerta.</div><span class="renewal-disclaimer">Esempio illustrativo</span></div>`,
  ];
}
/** A natural vertical sequence retains previous steps; motion traces its connectors. */
export function initMobileScrollSteps() {
  const section = document.querySelector<HTMLElement>('#come-funziona');
  const container = section?.querySelector<HTMLElement>(':scope > .container');
  const source = section?.querySelector<HTMLElement>('.journey-flow');
  if (!section || !container || !source) return;
  const steps = [...source.querySelectorAll<HTMLElement>('.journey-step')].map((step) => ({
    href: step.querySelector('a')?.getAttribute('href') || '#come-funziona',
    title: step.dataset.mobileTitle || step.querySelector('h3')?.textContent?.trim() || '',
    body:
      step.dataset.mobileBody || step.querySelector('.feature-copy > p')?.textContent?.trim() || '',
  }));
  if (steps.length !== 3) return;
  const scene = document.createElement('div');
  scene.className = 'mobile-scroll-scene';
  scene.setAttribute('aria-hidden', 'true');
  const visuals = artworks();

  scene.innerHTML =
    '<ol class="mss-sequence">' +
    steps
      .map(
        (step, index) =>
          '<li class="mss-step" data-state="upcoming"><span class="mss-connector"><i></i></span><span class="mss-marker"><span>0' +
          (index + 1) +
          '</span>' +
          checkIcon +
          '</span><div class="mss-copy"><h3>' +
          escapeText(step.title) +
          '</h3><p>' +
          escapeText(step.body) +
          '</p></div><div class="mss-stage">' +
          localizeMarkup(visuals[index]) +
          '</div><a class="action action--outline mss-secondary-action" href="' +
          (index === 2 && document.querySelector('#prezzi') ? '#prezzi' : step.href) +
          '"><span class="action-label">' +
          escapeText(
            index === 2 && document.querySelector('#prezzi')
              ? 'Scopri i piani'
              : ['Analizza la tua bolletta', 'Confronta le offerte', 'Attiva il monitoraggio'][
                  index
                ],
          ) +
          '</span></a></li>',
      )
      .join('') +
    '</ol>';
  container.append(scene);

  const items = [...scene.querySelectorAll<HTMLElement>('.mss-step')];
  const controls = [...source.querySelectorAll<HTMLElement>('a,button,[tabindex]')].map(
    (element) => ({ element, tabindex: element.getAttribute('tabindex') }),
  );
  const compact = matchMedia(compactMobileMedia);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let triggers: ScrollTriggerInstance[] = [];
  let engine: (typeof import('gsap'))['gsap'] | undefined;
  let plugin: (typeof import('gsap/ScrollTrigger'))['ScrollTrigger'] | undefined;
  type EntryTimeline = ReturnType<(typeof import('gsap'))['gsap']['timeline']>;
  const entrances = new Map<HTMLElement, EntryTimeline>();
  const entered = new WeakSet<HTMLElement>();
  let requested = false;
  let near = false;
  let frame = 0;
  let mounted = false;
  const animatedParts = (item: HTMLElement) =>
    item.querySelectorAll<HTMLElement | SVGElement>(
      '.mss-marker, .mss-copy > *, .mss-art, .mss-art > *, .mss-done svg',
    );
  const stop = () => {
    triggers.forEach((trigger) => trigger.kill());
    triggers = [];
    entrances.forEach((timeline) => timeline.progress(1).kill());
    entrances.clear();
    items.forEach((item) => {
      engine?.set(animatedParts(item), { clearProps: 'transform,opacity' });
    });
  };
  const enter = (item: HTMLElement) => {
    if (!engine || entered.has(item)) return;
    entered.add(item);
    const art = item.querySelector<HTMLElement>('.mss-art')!;
    const copy = item.querySelectorAll('.mss-copy > *');
    const timeline = engine.timeline({
      defaults: { ease: 'power3.out', duration: 0.6 },
      onComplete: () => entrances.delete(item),
    });
    entrances.set(item, timeline);
    timeline
      .fromTo(
        item.querySelector('.mss-marker'),
        { scale: 0.92, opacity: 0.45 },
        { scale: 1, opacity: 1, duration: 0.45, clearProps: 'transform,opacity' },
        0,
      )
      .fromTo(
        copy,
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.06, clearProps: 'transform,opacity' },
        0,
      )
      .fromTo(
        art,
        { yPercent: 35, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.75, clearProps: 'transform,opacity' },
        0.12,
      );
    if (art.matches('.mss-offers')) {
      // The current offer comes first; the chosen offer follows it.
      timeline.fromTo(
        art.children,
        { y: 6, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.08, duration: 0.4, clearProps: 'transform,opacity' },
        0.26,
      );
    }
    const done = art.querySelector('.mss-done svg');
    if (done) {
      timeline.fromTo(
        done,
        { scale: 0.85, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.3, clearProps: 'transform,opacity' },
        0.5,
      );
    }
  };
  const paint = (item: HTMLElement, progress: number, complete = progress === 1) => {
    const connector = item.querySelector<HTMLElement>('.mss-connector > i');
    if (connector) connector.style.transform = 'scaleY(' + clamp(progress) + ')';
    item.dataset.state = complete ? 'complete' : progress > 0 ? 'current' : 'upcoming';
  };
  const sync = () => {
    // The modal fixes the body; measure the real page only after it has unlocked.
    if (document.querySelector<HTMLDialogElement>('#mobile-navigation')?.open) return;
    const next = compact.matches;
    if (mounted !== next) {
      mounted = next;
      section.classList.toggle('has-mobile-scroll-steps', next);
      controls.forEach(({ element, tabindex }) => {
        if (next) element.setAttribute('tabindex', '-1');
        else if (tabindex === null) element.removeAttribute('tabindex');
        else element.setAttribute('tabindex', tabindex);
      });
    }
    stop();
    if (!next) return;
    if (reduced.matches) {
      items.forEach((item) => paint(item, 1));
      return;
    }
    if (!plugin || !engine) {
      items.forEach((item) => paint(item, 0));
      if (near) prepare();
      return;
    }
    items.forEach((item, index) => {
      if (!entered.has(item) && item.getBoundingClientRect().top > innerHeight * 0.76) {
        engine!.set(item.querySelectorAll('.mss-copy > *'), { y: 10, opacity: 0 });
        engine!.set(item.querySelector('.mss-art'), { yPercent: 35, opacity: 0 });
      } else if (item.getBoundingClientRect().bottom < 0) {
        entered.add(item);
      }
      const card = item.querySelector<HTMLElement>('.mss-stage')!;
      let midpoint = 0;
      const update = (trigger: ScrollTriggerInstance) => {
        paint(item, trigger.progress, trigger.scroll() >= midpoint);
      };
      const trigger = plugin!.create({
        trigger: item,
        start: 'top 76%',
        end: index < items.length - 1 ? 'bottom 76%' : 'bottom 48%',
        onUpdate: update,
        onRefresh: (self) => {
          // Check off the step when its card crosses the middle of the viewport.
          const center = self.start + card.offsetTop + card.offsetHeight / 2 + innerHeight * 0.26;
          midpoint = Math.min(center, self.end);
          update(self);
        },
        onEnter: () => enter(item),
      });
      triggers.push(trigger);
      update(trigger);
      if (trigger.progress > 0) enter(item);
    });
  };
  const schedule = () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      sync();
    });
  };
  const prepare = () => {
    if (requested || reduced.matches || !compact.matches) return;
    requested = true;
    void Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      .then(([{ gsap }, { ScrollTrigger }]) => {
        gsap.registerPlugin(ScrollTrigger);
        engine = gsap;
        plugin = ScrollTrigger;
        sync();
      })
      .catch(() => {
        /* All steps remain readable if the optional engine is unavailable. */
        stop();
      });
  };
  const observer = new IntersectionObserver(
    ([entry]) => {
      near = entry.isIntersecting;
      if (near) prepare();
    },
    { rootMargin: '500px 0px' },
  );
  observer.observe(section);
  document.querySelector('#mobile-navigation')?.addEventListener('close', schedule);
  compact.addEventListener('change', schedule);
  reduced.addEventListener('change', schedule);
  addEventListener('resize', schedule, { passive: true });
  document.fonts.ready.then(schedule);
  addEventListener('pagehide', () => {
    stop();
    observer.disconnect();
    cancelAnimationFrame(frame);
    frame = 0;
  });
  addEventListener('pageshow', (event) => {
    if (event.persisted) {
      observer.observe(section);
      schedule();
    }
  });
  sync();
}
