import { sitePath } from './site-path';

/** A bounded brand entrance, once per tab. The page never depends on it loading. */
export async function initBrandIntro() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const replay = new URLSearchParams(location.search).has('intro');
  try {
    if ((!replay && sessionStorage.getItem('billding-brand-intro-v1')) || location.hash) return;
  } catch {
    /* The entrance also works without storage. */
  }
  const app = document.querySelector<HTMLElement>('#app');
  if (!app) return;
  const previousInert = app.inert;
  const overlay = document.createElement('div');
  overlay.className = 'brand-intro';
  overlay.setAttribute('aria-label', 'Benvenuto in Billding');
  overlay.innerHTML = `<div class="intro-paper"></div><svg class="intro-wave" viewBox="0 0 1440 1000" preserveAspectRatio="none" aria-hidden="true"><path d="M0,1100 C240,1100 480,1100 720,1100 C960,1100 1200,1100 1440,1100 L1440,1300 C1200,1300 960,1300 720,1300 C480,1300 240,1300 0,1300 Z"/></svg><div class="intro-logo"><img src="${sitePath('assets/billding-brand.svg')}" alt="Billding" width="320" height="85"></div><div class="intro-words" aria-hidden="true">${['Luce', 'Gas', 'Internet', 'Assicurazioni'].map((word) => `<div><span>${word}</span></div>`).join('')}</div><button type="button" class="intro-skip">Vai al sito <span aria-hidden="true">↗</span></button>`;
  document.body.append(overlay);
  app.inert = true;
  const root = document.documentElement;
  const scrollLock = {
    overflow: root.style.overflow,
    gutter: root.style.scrollbarGutter,
    bodyOverflow: document.body.style.overflow,
    y: scrollY,
  };
  root.style.scrollbarGutter = 'stable';
  root.style.overflow = 'hidden';
  document.body.style.overflow = 'hidden';
  const skip = overlay.querySelector<HTMLButtonElement>('.intro-skip')!;
  let done = false;
  let timeline: gsap.core.Timeline | undefined;
  let safety = 0;
  let resolveFinished: () => void = () => {};
  const finished = new Promise<void>((resolve) => {
    resolveFinished = resolve;
  });
  const prevent = (event: Event) => event.preventDefault();
  const finish = (deliberate = false) => {
    if (done) return;
    done = true;
    clearTimeout(safety);
    timeline?.kill();
    root.style.overflow = scrollLock.overflow;
    root.style.scrollbarGutter = scrollLock.gutter;
    document.body.style.overflow = scrollLock.bodyOverflow;
    const scrollBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, scrollLock.y);
    root.style.scrollBehavior = scrollBehavior;
    overlay.remove();
    app.inert = previousInert;
    document.removeEventListener('keydown', onKey);
    reduced.removeEventListener('change', onReduced);
    removeEventListener('pagehide', onPageHide);
    document.querySelector('.hero')?.classList.add('is-entered');
    try {
      sessionStorage.setItem('billding-brand-intro-v1', '1');
    } catch {
      /* Optional. */
    }
    if (deliberate)
      document.querySelector<HTMLElement>('.hero-buttons .action')?.focus({ preventScroll: true });
    resolveFinished();
  };
  const onKey = (event: KeyboardEvent) => {
    if (event.key === 'Escape') finish(true);
    else if (
      [
        'ArrowUp',
        'ArrowDown',
        'ArrowLeft',
        'ArrowRight',
        'PageUp',
        'PageDown',
        'Home',
        'End',
        ' ',
      ].includes(event.key) &&
      !(event.key === ' ' && event.target === skip)
    )
      event.preventDefault();
  };
  const onReduced = () => {
    if (reduced.matches) finish();
  };
  const onPageHide = () => finish();
  skip.addEventListener('click', () => finish(true));
  overlay.addEventListener('wheel', prevent, { passive: false });
  overlay.addEventListener('touchmove', prevent, { passive: false });
  document.addEventListener('keydown', onKey);
  reduced.addEventListener('change', onReduced);
  addEventListener('pagehide', onPageHide);
  safety = window.setTimeout(() => finish(), 6000);
  if (reduced.matches) {
    overlay.classList.add('intro-reduced');
    window.setTimeout(() => finish(), 350);
    return finished;
  }
  try {
    const { gsap } = await import('gsap');
    if (done) return finished;
    const path = overlay.querySelector('path');
    timeline = gsap.timeline({ defaults: { ease: 'power3.inOut' }, onComplete: () => finish() });
    timeline
      .fromTo(
        '.intro-logo',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out' },
        0,
      )
      .to('.intro-logo', { y: -70, opacity: 0, duration: 0.5 }, 0.8)
      .to(
        path,
        {
          attr: {
            d: 'M0,650 C240,310 480,770 720,500 C960,230 1200,600 1440,350 L1440,1300 C1200,1300 960,1300 720,1300 C480,1300 240,1300 0,1300 Z',
          },
          duration: 1,
        },
        0.6,
      )
      .to(
        path,
        {
          attr: {
            d: 'M0,-250 C240,-100 480,-350 720,-200 C960,-50 1200,-250 1440,-180 L1440,1300 C1200,1300 960,1300 720,1300 C480,1300 240,1300 0,1300 Z',
          },
          duration: 0.8,
        },
        1.35,
      )
      .call(() => overlay.classList.add('is-violet'), [], 1.4)
      .fromTo(
        '.intro-words span',
        { xPercent: 112, rotate: 5 },
        { xPercent: 0, rotate: 0, duration: 0.75, stagger: 0.11, ease: 'power4.out' },
        1.35,
      )
      .to(
        '.intro-words span',
        { xPercent: -125, rotate: -3, duration: 0.65, stagger: 0.07, ease: 'power3.in' },
        2.75,
      )
      .set('.intro-paper', { opacity: 0 }, 2.75)
      .to(
        path,
        {
          attr: {
            d: 'M0,-1400 C240,-1400 480,-1400 720,-1400 C960,-1400 1200,-1400 1440,-1400 L1440,-150 C1200,120 960,-200 720,-90 C480,80 240,-160 0,-50 Z',
          },
          duration: 1.05,
        },
        3.05,
      )
      .to(skip, { opacity: 0, duration: 0.18 }, 3.1);
  } catch {
    finish();
  }
  return finished;
}

/** Zoom through the 3 into the real press section. Sticky positioning keeps native scroll. */
export function initImpactChapter() {
  const section = document.querySelector<HTMLElement>('.impact-chapter');
  const press = document.querySelector<HTMLElement>('#parlano-di-noi');
  const destination = section?.querySelector<HTMLElement>('.impact-destination');
  if (!section || !press || !destination) return;
  const desktop = matchMedia('(min-width:1024px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let trigger: import('gsap/ScrollTrigger').ScrollTrigger | undefined;
  let timeline: gsap.core.Timeline | undefined;
  let version = 0;
  let near = false;
  const cleanup = () => {
    const focused = press.contains(document.activeElement)
      ? (document.activeElement as HTMLElement)
      : null;
    trigger?.kill();
    timeline?.kill();
    trigger = undefined;
    timeline = undefined;
    section.classList.remove('impact-ready', 'impact-force', 'impact-revealed');
    section
      .querySelectorAll<HTMLElement | SVGElement>(
        '.impact-aperture,.impact-ink,.impact-caption,.impact-scroll-hint',
      )
      .forEach((el) => el.removeAttribute('style'));
    if (press.parentElement === destination) section.after(press);
    focused?.focus({ preventScroll: true });
  };
  const setup = async () => {
    const current = ++version;
    cleanup();
    if (!near || !desktop.matches || reduced.matches || location.hash === '#parlano-di-noi') return;
    try {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      if (current !== version || !desktop.matches || reduced.matches) return;
      gsap.registerPlugin(ScrollTrigger);
      const focused = press.contains(document.activeElement)
        ? (document.activeElement as HTMLElement)
        : null;
      section.classList.add('impact-ready');
      destination.append(press);
      focused?.focus({ preventScroll: true });
      if (press.contains(document.activeElement)) section.classList.add('impact-force');
      timeline = gsap
        .timeline({
          defaults: { ease: 'none' },
          onUpdate: () =>
            section.classList.toggle('impact-revealed', (timeline?.progress() || 0) >= 0.999),
        })
        .to(section.querySelector('.impact-caption'), { opacity: 0, y: -35, duration: 0.18 }, 0.13)
        .to(section.querySelector('.impact-scroll-hint'), { opacity: 0, duration: 0.1 }, 0.08)
        .to(
          section.querySelector('.impact-aperture'),
          { scale: 45, transformOrigin: '54% 46%', duration: 0.66, ease: 'power2.in' },
          0.25,
        )
        .to(section.querySelector('.impact-ink'), { opacity: 0, duration: 0.14 }, 0.3)
        .to(section.querySelector('.impact-aperture'), { opacity: 0, duration: 0.12 }, 0.8);
      trigger = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.6,
        animation: timeline,
        invalidateOnRefresh: true,
      });
      ScrollTrigger.refresh();
    } catch {
      cleanup();
    }
  };
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && !near) {
        near = true;
        void setup();
      }
    },
    { rootMargin: '700px 0px' },
  );
  observer.observe(section);
  desktop.addEventListener('change', () => void setup());
  reduced.addEventListener('change', () => void setup());
  press.addEventListener('focusin', () => {
    if (section.classList.contains('impact-ready')) section.classList.add('impact-force');
  });
  press.addEventListener('focusout', () => {
    if (!press.contains(document.activeElement)) section.classList.remove('impact-force');
  });
  addEventListener('pagehide', () => {
    version++;
    cleanup();
    observer.disconnect();
  });
  addEventListener('pageshow', (event) => {
    if (event.persisted) {
      observer.observe(section);
      void setup();
    }
  });
}
