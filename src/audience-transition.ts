import { sitePath } from './site-path';

/** Only called after a deliberate audience switch on desktop/tablet. */
export async function initAudienceArrival() {
  if (innerWidth < 768) return;
  const target = document.querySelector<HTMLImageElement>('.site-header .wordmark img');
  const app = document.querySelector<HTMLElement>('#app');
  if (!target || !app) {
    delete document.documentElement.dataset.switchCover;
    return;
  }
  const business = document.documentElement.dataset.audience === 'business';
  const overlay = document.createElement('div');
  overlay.className = `audience-brand-transition ${business ? 'audience-brand-transition--business' : ''}`;
  overlay.setAttribute('aria-hidden', 'true');
  overlay.innerHTML = `<img src="${sitePath(`assets/billding-brand${business ? '-light' : ''}.svg`)}" alt="" width="360" height="96">`;
  document.body.append(overlay);
  delete document.documentElement.dataset.switchCover;
  const image = overlay.querySelector('img')!;
  const root = document.documentElement;
  const previous = {
    inert: app.inert,
    visibility: target.style.visibility,
    opacity: target.style.opacity,
  };
  const targetOpacity = getComputedStyle(target).opacity;
  const behavior = root.style.scrollBehavior;
  root.style.scrollBehavior = 'auto';
  scrollTo(0, 0);
  root.style.scrollBehavior = behavior;
  // The switch is the page entrance: keep the underlying hero at its final size.
  document.querySelector('.hero')?.classList.add('is-still', 'is-entered');
  image.style.opacity = '0';
  target.style.visibility = 'hidden';
  app.inert = true;
  overlay.addEventListener('wheel', (event) => event.preventDefault(), { passive: false });
  overlay.addEventListener('touchmove', (event) => event.preventDefault(), { passive: false });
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
    app.inert = previous.inert;
    target.style.visibility = previous.visibility;
    target.style.opacity = previous.opacity;
    delete root.dataset.switchCover;
    document.removeEventListener('keydown', onKey);
    reduced.removeEventListener('change', finish);
    removeEventListener('pagehide', finish);
    removeEventListener('resize', finish);
    release();
  };
  const onKey = (event: KeyboardEvent) => {
    if (event.key === 'Escape') finish();
    else if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key))
      event.preventDefault();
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
    await document.fonts.ready;
    if (done) return finished;
    const box = target.getBoundingClientRect();
    const width = Math.min(380, innerWidth * 0.4);
    const height = (width * box.height) / box.width;
    Object.assign(image.style, {
      width: `${width}px`,
      height: `${height}px`,
      left: `${(innerWidth - width) / 2}px`,
      top: `${(innerHeight - height) / 2}px`,
    });
    timeline = gsap
      .timeline({ onComplete: finish })
      .to(overlay, { '--arrival-blend': 1, duration: 0.38, ease: 'power2.inOut' }, 0)
      .set(overlay, { '--arrival-ground': 0 }, 0.38)
      .fromTo(image, { opacity: 0 }, { opacity: 1, duration: 0.18 }, 0)
      .to(
        image,
        {
          left: box.left,
          top: box.top,
          width: box.width,
          height: box.height,
          autoRound: false,
          duration: 0.9,
          ease: 'power3.inOut',
        },
        0.18,
      )
      .to(overlay, { '--arrival-blend': 0, duration: 0.44, ease: 'power2.inOut' }, 0.58)
      .call(
        () => {
          const finalBox = target.getBoundingClientRect();
          Object.assign(image.style, {
            left: `${finalBox.left}px`,
            top: `${finalBox.top}px`,
            width: `${finalBox.width}px`,
            height: `${finalBox.height}px`,
          });
          target.style.opacity = '0';
          target.style.visibility = previous.visibility;
        },
        [],
        1.08,
      )
      .to(target, { opacity: Number(targetOpacity), duration: 0.14, ease: 'none' }, 1.08)
      .to(image, { opacity: 0, duration: 0.14, ease: 'none' }, 1.08);
  } catch {
    finish();
  }
  return finished;
}
