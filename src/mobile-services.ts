import { compactMobileMedia } from './media';

/** A first-pass scroll composition; once built, it becomes ordinary page content. */
export function initMobileServices() {
  const section = document.querySelector<HTMLElement>('#impatto');
  const frame = section?.querySelector<HTMLElement>('.service-scroll-frame');
  const board = section?.querySelector<HTMLElement>('.service-wordboard');
  if (!section || !frame || !board) return;
  const words = [...section.querySelectorAll<HTMLElement>('.service-word')];
  const compact = matchMedia(compactMobileMedia);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let completed = false;
  let active = false;
  let revealed = 0;
  let raf = 0;
  let finishTimer = 0;

  const menuOpen = () => document.querySelector<HTMLDialogElement>('#mobile-navigation')?.open;
  const settle = (preservePosition = true) => {
    if (!active) return;
    const before = board.getBoundingClientRect().top;
    const inView =
      frame.getBoundingClientRect().bottom > 0 && section.getBoundingClientRect().top < 0;
    active = false;
    completed = true;
    clearTimeout(finishTimer);
    section.classList.remove('mobile-services-active');
    words.forEach((word) => word.classList.add('mobile-service-visible'));
    if (preservePosition && inView) {
      const shift = board.getBoundingClientRect().top - before;
      const behavior = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = 'auto';
      window.scrollBy({ top: shift, behavior: 'instant' });
      document.documentElement.style.scrollBehavior = behavior;
    }
  };
  const check = () => {
    raf = 0;
    if (!active || menuOpen()) return;
    const height = frame.offsetHeight;
    const top = section.getBoundingClientRect().top;
    // The first voice arrives as the composition enters; each following voice stays.
    const progress = Math.max(0, Math.min(1, (height * 0.28 - top) / (height * 0.84)));
    const next = Math.min(words.length, Math.ceil(progress * words.length));
    while (revealed < next) words[revealed++].classList.add('mobile-service-visible');
    if (revealed === words.length && !finishTimer) {
      finishTimer = window.setTimeout(() => {
        finishTimer = 0;
        if (!menuOpen()) settle();
      }, 720);
    }
  };
  const schedule = () => {
    if (active && !raf) raf = requestAnimationFrame(check);
  };
  const targetAfterSection = (hash: string) => {
    if (!hash || hash === '#') return false;
    let target: Element | null = null;
    try {
      target = document.getElementById(decodeURIComponent(hash.slice(1)));
    } catch {
      return false;
    }
    return Boolean(
      target && section.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING,
    );
  };
  const sync = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    clearTimeout(finishTimer);
    finishTimer = 0;
    if (!compact.matches) {
      active = false;
      section.classList.remove('mobile-services-active', 'mobile-services-ready');
      words.forEach((word) => word.classList.remove('mobile-service-visible'));
      return;
    }
    if (reduced.matches || innerHeight < 640 || targetAfterSection(location.hash)) completed = true;
    section.classList.add('mobile-services-ready');
    active = !completed;
    section.classList.toggle('mobile-services-active', active);
    words.forEach((word, i) =>
      word.classList.toggle('mobile-service-visible', completed || i < revealed),
    );
    schedule();
  };
  document.addEventListener(
    'click',
    (event) => {
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href]');
      if (!active || !link || event.defaultPrevented) return;
      if (
        link.origin === location.origin &&
        link.pathname === location.pathname &&
        targetAfterSection(link.hash)
      ) {
        settle(false);
      }
    },
    { capture: true },
  );
  compact.addEventListener('change', sync);
  reduced.addEventListener('change', () => {
    if (reduced.matches && active) settle();
    sync();
  });
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule, { passive: true });
  document.querySelector('#mobile-navigation')?.addEventListener('close', schedule);
  addEventListener('pagehide', () => {
    settle(false);
    cancelAnimationFrame(raf);
    clearTimeout(finishTimer);
  });
  sync();
}
