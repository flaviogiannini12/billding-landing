import { sitePath } from './site-path';

/** Only called after a deliberate audience switch on desktop/tablet. */
export async function initAudienceArrival() {
  if (innerWidth < 768) return;
  const target = document.querySelector<HTMLImageElement>('.site-header .wordmark img');
  const app = document.querySelector<HTMLElement>('#app');
  if (!target || !app) return;
  const business = document.documentElement.dataset.audience === 'business';
  const overlay = document.createElement('div');
  overlay.className = `audience-brand-transition ${business ? 'audience-brand-transition--business' : ''}`;
  overlay.setAttribute('aria-hidden', 'true');
  overlay.innerHTML = `<img src="${sitePath(`assets/billding-brand${business ? '-light' : ''}.svg`)}" alt="" width="360" height="96">`;
  document.body.append(overlay);
  const image = overlay.querySelector('img')!;
  const root = document.documentElement;
  const previous = {
    overflow: root.style.overflow,
    gutter: root.style.scrollbarGutter,
    inert: app.inert,
    visibility: target.style.visibility,
  };
  const behavior = root.style.scrollBehavior;
  root.style.scrollBehavior = 'auto';
  scrollTo(0, 0);
  root.style.scrollBehavior = behavior;
  root.style.scrollbarGutter = 'stable';
  const box = target.getBoundingClientRect();
  const width = Math.min(380, innerWidth * 0.4);
  const height = (width * box.height) / box.width;
  Object.assign(image.style, {
    width: `${width}px`,
    height: `${height}px`,
    left: `${(innerWidth - width) / 2}px`,
    top: `${(innerHeight - height) / 2}px`,
  });
  target.style.visibility = 'hidden';
  root.style.overflow = 'hidden';
  app.inert = true;
  let timeline: gsap.core.Timeline | undefined;
  let done = false;
  let safety = 0;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let release = () => {};
  const finished = new Promise<void>((resolve) => {
    release = resolve;
  });
  const finish = () => {
    if (done) return;
    done = true;
    clearTimeout(safety);
    timeline?.kill();
    overlay.remove();
    root.style.overflow = previous.overflow;
    root.style.scrollbarGutter = previous.gutter;
    app.inert = previous.inert;
    target.style.visibility = previous.visibility;
    document.removeEventListener('keydown', onKey);
    reduced.removeEventListener('change', finish);
    removeEventListener('pagehide', finish);
    removeEventListener('resize', finish);
    release();
  };
  const onKey = (event: KeyboardEvent) => {
    if (event.key === 'Escape') finish();
  };
  document.addEventListener('keydown', onKey);
  reduced.addEventListener('change', finish);
  addEventListener('pagehide', finish, { once: true });
  addEventListener('resize', finish, { once: true });
  safety = window.setTimeout(finish, 2400);
  if (reduced.matches) {
    finish();
    return finished;
  }
  try {
    const { gsap } = await import('gsap');
    if (done) return finished;
    timeline = gsap
      .timeline({ onComplete: finish })
      .fromTo(image, { opacity: 0 }, { opacity: 1, duration: 0.18 }, 0)
      .to(
        image,
        {
          x: box.left - (innerWidth - width) / 2,
          y: box.top - (innerHeight - height) / 2,
          scale: box.width / width,
          transformOrigin: '0 0',
          duration: 0.9,
          ease: 'power3.inOut',
        },
        0.18,
      )
      .to(overlay, { '--arrival-ground': 0, duration: 0.48, ease: 'power2.inOut' }, 0.55)
      .to(overlay, { opacity: 0, duration: 0.14 }, 1.06);
  } catch {
    finish();
  }
  return finished;
}
