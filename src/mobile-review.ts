import { compactMobileMedia } from './media';

/** A continuous native scroll rail: six reviews repeat without a visible end. */
export function initMobileReview() {
  const section = document.querySelector<HTMLElement>('.client-section');
  const wall = section?.querySelector<HTMLElement>('.client-wall');
  if (!section || !wall) return;
  const compact = matchMedia(compactMobileMedia);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const tiles = [...wall.querySelectorAll<HTMLAnchorElement>('.client-tile')];
  if (!tiles.length) return;
  const original = ['role', 'aria-label', 'tabindex'].map((name) => ({
    name,
    value: wall.getAttribute(name),
  }));
  const copy = () =>
    tiles.map((tile) => {
      const clone = tile.cloneNode(true) as HTMLAnchorElement;
      clone.setAttribute('aria-hidden', 'true');
      clone.tabIndex = -1;
      return clone;
    });
  const before = copy();
  const after = copy();
  const controls = document.createElement('div');
  controls.className = 'mobile-review-controls';
  controls.innerHTML =
    '<a href="https://it.trustpilot.com/review/billding.it" target="_blank" rel="noopener noreferrer">Scopri tutte le recensioni</a>';
  let mounted = false;
  let nearby = false;
  let touching = false;
  let span = 0;
  let raf = 0;
  let lastTime = 0;
  let position = 0;
  let pauseUntil = 0;
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = lastTime = 0;
  };
  const normalize = () => {
    if (!mounted || !span || reduced.matches) return;
    const x = wall.scrollLeft;
    if (x < span || x >= span * 2) wall.scrollLeft = span + ((((x - span) % span) + span) % span);
  };
  const measure = () => {
    if (!mounted || reduced.matches) return;
    const previousSpan = span;
    const offset = previousSpan ? (wall.scrollLeft - previousSpan) / previousSpan : 0;
    span = tiles[0].getBoundingClientRect().left - before[0].getBoundingClientRect().left;
    wall.scrollLeft = span * (1 + offset);
    normalize();
  };
  const canRun = () =>
    mounted &&
    nearby &&
    !reduced.matches &&
    document.visibilityState === 'visible' &&
    !touching &&
    !wall.contains(document.activeElement) &&
    !document.querySelector<HTMLDialogElement>('#mobile-navigation')?.open;
  const draw = (now: number) => {
    raf = 0;
    if (!canRun()) {
      lastTime = 0;
      return;
    }
    if (!lastTime) position = wall.scrollLeft;
    const dt = lastTime ? Math.min(48, now - lastTime) : 0;
    lastTime = now;
    if (now >= pauseUntil) {
      position += dt * 0.028;
      if (span && position >= span * 2) position -= span;
      wall.scrollLeft = position;
    }
    raf = requestAnimationFrame(draw);
  };
  const schedule = () => {
    if (!raf && canRun()) raf = requestAnimationFrame(draw);
  };
  const pause = () => {
    pauseUntil = performance.now() + 2400;
  };
  const observer = new IntersectionObserver(([entry]) => {
    nearby = entry.isIntersecting;
    if (nearby) schedule();
    else stop();
  });
  observer.observe(wall);
  wall.addEventListener('scroll', normalize, { passive: true });
  wall.addEventListener(
    'pointerdown',
    () => {
      touching = true;
      stop();
    },
    { passive: true },
  );
  const release = () => {
    touching = false;
    pause();
    schedule();
  };
  addEventListener('pointerup', release, { passive: true });
  addEventListener('pointercancel', release, { passive: true });
  wall.addEventListener('wheel', pause, { passive: true });
  wall.addEventListener('focusin', stop);
  wall.addEventListener('focusout', () => requestAnimationFrame(schedule));
  wall.addEventListener('keydown', (event) => {
    if (
      !compact.matches ||
      event.target !== wall ||
      !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)
    )
      return;
    event.preventDefault();
    const step = reduced.matches
      ? (tiles[1]?.offsetLeft || 0) - tiles[0].offsetLeft
      : span / tiles.length;
    const index = Math.round((wall.scrollLeft - (reduced.matches ? 0 : span)) / Math.max(1, step));
    const next =
      event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? tiles.length - 1
          : index + (event.key === 'ArrowRight' ? 1 : -1);
    wall.scrollTo({
      left: (reduced.matches ? 0 : span) + next * step,
      behavior: reduced.matches ? 'instant' : 'smooth',
    });
  });
  const sync = () => {
    stop();
    section.classList.toggle('has-mobile-review-rail', compact.matches);
    if (compact.matches) {
      wall.setAttribute('role', 'region');
      wall.setAttribute('aria-label', 'Recensioni dei clienti, scorri per leggerle');
      wall.tabIndex = 0;
      wall.after(controls);
      if (!reduced.matches && !mounted) {
        wall.classList.add('is-looping');
        wall.prepend(...before);
        wall.append(...after);
        mounted = true;
        span = 0;
        measure();
      }
      if (reduced.matches) {
        before.concat(after).forEach((tile) => tile.remove());
        wall.classList.remove('is-looping');
        mounted = false;
        span = 0;
      }
      schedule();
    } else {
      before.concat(after).forEach((tile) => tile.remove());
      mounted = false;
      span = 0;
      wall.classList.remove('is-looping');
      controls.remove();
      original.forEach(({ name, value }) => {
        if (value === null) wall.removeAttribute(name);
        else wall.setAttribute(name, value);
      });
    }
  };
  const resize = new ResizeObserver(() => {
    measure();
    schedule();
  });
  resize.observe(wall);
  compact.addEventListener('change', sync);
  reduced.addEventListener('change', sync);
  document.addEventListener('visibilitychange', () => {
    stop();
    schedule();
  });
  document.querySelector('#mobile-navigation')?.addEventListener('close', schedule);
  document.fonts.ready.then(() => {
    measure();
    schedule();
  });
  addEventListener('pagehide', stop);
  addEventListener('pageshow', schedule);
  sync();
}
