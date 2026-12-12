import { sitePath } from './site-path';

/** Business brand sting. Private opens directly. Always releasable and bounded. */
export async function initBrandIntro() {
  if (document.documentElement.dataset.audience !== 'business' || location.hash) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const replay = new URLSearchParams(location.search).has('intro');
  try {
    if (!replay && sessionStorage.getItem('billding-business-intro-v2')) return;
  } catch {
    /* Optional storage. */
  }
  const app = document.querySelector<HTMLElement>('#app');
  if (!app) return;
  const root = document.documentElement;
  const previous = {
    inert: app.inert,
    overflow: root.style.overflow,
    gutter: root.style.scrollbarGutter,
    body: document.body.style.overflow,
    y: scrollY,
  };
  const overlay = document.createElement('div');
  overlay.className = 'brand-intro business-sting';
  overlay.setAttribute('aria-label', 'Billding Business');
  overlay.innerHTML = `<div class="intro-logo"><img src="${sitePath('assets/billding-brand-light.svg')}" alt="Billding" width="280" height="75"></div><svg class="intro-ribbon" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><path id="billding-service-ribbon" d="M-900 650 C-200 180 250 860 800 520 S1650 220 2450 560"/></defs><use href="#billding-service-ribbon" class="intro-ribbon-band"/><text class="intro-ribbon-type" dy="18"><textPath href="#billding-service-ribbon" startOffset="42%">LUCE · GAS · INTERNET · ASSICURAZIONI · LUCE · GAS · INTERNET · ASSICURAZIONI</textPath></text></svg><button class="intro-skip" type="button">Vai al sito</button>`;
  document.body.append(overlay);
  app.inert = true;
  root.style.scrollbarGutter = 'stable';
  root.style.overflow = 'hidden';
  document.body.style.overflow = 'hidden';
  let done = false;
  let timeline: gsap.core.Timeline | undefined;
  let safety = 0;
  let release: () => void = () => {};
  const finished = new Promise<void>((resolve) => {
    release = resolve;
  });
  const skip = overlay.querySelector<HTMLButtonElement>('.intro-skip')!;
  const finish = (deliberate = false) => {
    if (done) return;
    done = true;
    clearTimeout(safety);
    timeline?.kill();
    root.style.overflow = previous.overflow;
    root.style.scrollbarGutter = previous.gutter;
    document.body.style.overflow = previous.body;
    const behavior = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    scrollTo(0, previous.y);
    root.style.scrollBehavior = behavior;
    overlay.remove();
    app.inert = previous.inert;
    document.querySelectorAll<HTMLElement>('.hero-copy > *').forEach((el) => {
      el.style.removeProperty('opacity');
      el.style.removeProperty('transform');
    });
    document.querySelector('.hero')?.classList.add('is-entered');
    document.removeEventListener('keydown', keys);
    reduced.removeEventListener('change', motion);
    removeEventListener('pagehide', leave);
    try {
      sessionStorage.setItem('billding-business-intro-v2', '1');
    } catch {
      /* Optional. */
    }
    if (deliberate)
      document.querySelector<HTMLElement>('.hero-buttons .action')?.focus({ preventScroll: true });
    release();
  };
  const keys = (event: KeyboardEvent) => {
    if (event.key === 'Escape') finish(true);
    else if (
      [
        'ArrowDown',
        'ArrowUp',
        'ArrowLeft',
        'ArrowRight',
        'PageDown',
        'PageUp',
        'Home',
        'End',
        ' ',
      ].includes(event.key) &&
      !(event.key === ' ' && event.target === skip)
    )
      event.preventDefault();
  };
  const motion = () => {
    if (reduced.matches) finish();
  };
  const leave = () => finish();
  skip.addEventListener('click', () => finish(true));
  overlay.addEventListener('wheel', (event) => event.preventDefault(), { passive: false });
  overlay.addEventListener('touchmove', (event) => event.preventDefault(), { passive: false });
  document.addEventListener('keydown', keys);
  reduced.addEventListener('change', motion);
  addEventListener('pagehide', leave);
  safety = window.setTimeout(() => finish(), 6500);
  if (reduced.matches) {
    overlay.classList.add('intro-reduced');
    window.setTimeout(() => finish(), 300);
    return finished;
  }
  try {
    const { gsap } = await import('gsap');
    if (done) return finished;
    timeline = gsap.timeline({ defaults: { ease: 'power3.inOut' }, onComplete: () => finish() });
    timeline
      .fromTo(
        overlay.querySelector('.intro-logo'),
        { scale: 0.88, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.7, ease: 'power3.out' },
        0,
      )
      .to(
        overlay.querySelector('.intro-logo'),
        { scale: 0.72, y: -95, opacity: 0, duration: 0.6 },
        0.95,
      )
      .fromTo(
        overlay.querySelector('.intro-ribbon'),
        { y: 140, rotate: 8, opacity: 0 },
        { y: 0, rotate: -3, opacity: 1, duration: 1.05 },
        0.8,
      )
      .to(
        overlay.querySelector('textPath'),
        { attr: { startOffset: '-8%' }, duration: 2.55, ease: 'power1.inOut' },
        1,
      )
      .to(
        overlay.querySelector('.intro-ribbon'),
        { y: -95, rotate: -9, duration: 2.4, ease: 'sine.inOut' },
        1.1,
      )
      .to(
        overlay,
        { clipPath: 'inset(0 0 100% 0 round 0 0 35% 35%)', duration: 1.05, ease: 'power4.inOut' },
        3.35,
      )
      .fromTo(
        document.querySelectorAll('.hero-copy > *'),
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'opacity,transform',
        },
        3.6,
      );
  } catch {
    finish();
  }
  return finished;
}

/** CSS wave loops pause whenever the hero is outside the viewport. */
export function initBusinessWaves() {
  const hero = document.querySelector<HTMLElement>('.hero-business');
  if (!hero) return;
  new IntersectionObserver(([entry]) =>
    hero.classList.toggle('waves-paused', !entry.isIntersecting),
  ).observe(hero);
  document.addEventListener('visibilitychange', () =>
    hero.classList.toggle('waves-hidden', document.hidden),
  );
}
