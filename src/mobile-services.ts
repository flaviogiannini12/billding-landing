import { compactMobileMedia } from './media';

/** A softly damped scroll timeline, fully reversible without changing page height. */
export function initMobileServices() {
  const section = document.querySelector<HTMLElement>('#impatto');
  const frame = section?.querySelector<HTMLElement>('.service-scroll-frame');
  const board = section?.querySelector<HTMLElement>('.service-wordboard');
  if (!section || !frame || !board) return;
  const originalLines = [...board.children];
  const originalGroups = originalLines.map((line) => [...line.children]);
  const words = [...section.querySelectorAll<HTMLElement>('.service-word')];
  const ink = words.map((word) => word.querySelector<HTMLElement>('.service-word-ink')!);
  const pairs = [0, 2, 4].map((start) => {
    const pair = document.createElement('div');
    pair.className = 'mobile-service-pair';
    pair.setAttribute('role', 'presentation');
    return { pair, items: words.slice(start, start + 2) };
  });
  const compact = matchMedia(compactMobileMedia);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let mounted = false;
  let active = false;
  let current = 0;
  let target = 0;
  let raf = 0;
  let previousTime = 0;
  const clamp = (n: number) => Math.max(0, Math.min(1, n));
  const clear = () =>
    ink.forEach((word) => {
      word.style.removeProperty('transform');
      word.style.removeProperty('opacity');
    });
  const fitPairs = () => {
    if (!mounted) return;
    const available = board.clientWidth * 0.98;
    pairs.forEach(({ pair }) => {
      pair.style.fontSize = '64px';
    });
    const sizes = pairs.map(({ pair }) =>
      Math.min(84, (64 * available) / Math.max(1, pair.getBoundingClientRect().width)),
    );
    pairs.forEach(({ pair }, i) => {
      pair.style.fontSize = `${sizes[i]}px`;
    });
  };
  const measure = () => {
    // Reveal while the compact block enters the viewport, without a pinned empty canvas.
    const distance = Math.max(180, frame.offsetHeight * 0.78);
    target = clamp((innerHeight * 0.78 - section.getBoundingClientRect().top) / distance);
  };
  const paint = () =>
    ink.forEach((word, i) => {
      const local = clamp((current - i * 0.13) / 0.22);
      const eased = local * local * (3 - 2 * local);
      word.style.transform = `translateY(${(1 - eased) * 18}px)`;
      word.style.opacity = String(eased);
    });
  const draw = (now: number) => {
    raf = 0;
    if (!active || document.querySelector<HTMLDialogElement>('#mobile-navigation')?.open) return;
    const dt = previousTime ? Math.min(64, now - previousTime) : 16;
    previousTime = now;
    current += (target - current) * (1 - Math.exp(-dt / 110));
    if (Math.abs(target - current) < 0.0001) current = target;
    paint();
    if (current !== target) raf = requestAnimationFrame(draw);
    else previousTime = 0;
  };
  const schedule = () => {
    if (!active) return;
    measure();
    if (!raf) raf = requestAnimationFrame(draw);
  };
  const sync = () => {
    const wasActive = active;
    cancelAnimationFrame(raf);
    raf = previousTime = 0;
    if (compact.matches && !mounted) {
      pairs.forEach(({ pair, items }) => {
        pair.append(...items);
      });
      board.replaceChildren(...pairs.map(({ pair }) => pair));
      mounted = true;
    } else if (!compact.matches && mounted) {
      originalLines.forEach((line, i) => line.replaceChildren(...originalGroups[i]));
      board.replaceChildren(...originalLines);
      mounted = false;
    }
    active = compact.matches && !reduced.matches && innerHeight >= 600;
    section.classList.toggle('mobile-services-active', active);
    fitPairs();
    if (active) {
      measure();
      if (!wasActive) current = target;
      paint();
      schedule();
    } else if (wasActive || compact.matches) clear();
  };
  compact.addEventListener('change', sync);
  reduced.addEventListener('change', sync);
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', sync, { passive: true });
  document.fonts.ready.then(() => {
    fitPairs();
    schedule();
  });
  document.querySelector('#mobile-navigation')?.addEventListener('close', schedule);
  addEventListener('pagehide', () => cancelAnimationFrame(raf));
  addEventListener('pageshow', sync);
  sync();
}
