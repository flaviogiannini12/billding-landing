import { compactMobileMedia } from './media';

/** A reversible reading scene: the document position is the only animation clock. */
export function initMobileServices() {
  const section = document.querySelector<HTMLElement>('#impatto');
  const frame = section?.querySelector<HTMLElement>('.service-scroll-frame');
  if (!section || !frame) return;
  const words = [...section.querySelectorAll<HTMLElement>('.service-word-ink')];
  const compact = matchMedia(compactMobileMedia);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let active = false;
  let raf = 0;
  const clear = () => {
    words.forEach((word) => {
      word.style.removeProperty('transform');
      word.style.removeProperty('opacity');
    });
  };
  const draw = () => {
    raf = 0;
    if (!active || document.querySelector<HTMLDialogElement>('#mobile-navigation')?.open) return;
    const height = frame.offsetHeight;
    const top = section.getBoundingClientRect().top;
    const distance = Math.max(1, section.offsetHeight - height);
    // Begin as the chapter arrives; leave a short reading pause after the last word.
    const progress = (height * 0.12 - top) / (distance + height * 0.12);
    words.forEach((word, i) => {
      const local = Math.max(0, Math.min(1, (progress - i * 0.14) / 0.1));
      word.style.transform = `translateY(${(1 - local) * 105}%)`;
      word.style.opacity = String(local);
    });
  };
  const schedule = () => {
    if (active && !raf) raf = requestAnimationFrame(draw);
  };
  const sync = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    if (!compact.matches) {
      if (active) clear();
      active = false;
      section.classList.remove('mobile-services-active');
      return;
    }
    active = compact.matches && !reduced.matches && innerHeight >= 600;
    section.classList.toggle('mobile-services-active', active);
    clear();
    if (active) draw();
  };
  compact.addEventListener('change', sync);
  reduced.addEventListener('change', sync);
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', sync, { passive: true });
  document.fonts.ready.then(schedule);
  document.querySelector('#mobile-navigation')?.addEventListener('close', schedule);
  addEventListener('pagehide', () => cancelAnimationFrame(raf));
  addEventListener('pageshow', sync);
  sync();
}
