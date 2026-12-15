import { compactMobileMedia } from './media';

const arrow =
  '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/** Attributed customer words, with native swipe and explicit controls. No autoplay. */
export function initMobileReview() {
  const section = document.querySelector<HTMLElement>('.client-section');
  const wall = section?.querySelector<HTMLElement>('.client-wall');
  if (!section || !wall) return;
  const compact = matchMedia(compactMobileMedia);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const tiles = [...wall.querySelectorAll<HTMLAnchorElement>('.client-tile')];
  const original = ['role', 'aria-label', 'tabindex'].map((name) => ({
    name,
    value: wall.getAttribute(name),
  }));
  const controls = document.createElement('div');
  controls.className = 'mobile-review-controls';
  controls.innerHTML = `<a href="https://it.trustpilot.com/review/billding.it" target="_blank" rel="noopener noreferrer">Scopri tutte le recensioni</a><div class="mobile-review-paging"><span class="mobile-review-count" aria-live="polite" aria-atomic="true">1 / ${tiles.length}</span><button type="button" class="mobile-review-prev" aria-label="Recensione precedente">${arrow}</button><button type="button" class="mobile-review-next" aria-label="Recensione successiva">${arrow}</button></div>`;
  const previous = controls.querySelector<HTMLButtonElement>('.mobile-review-prev')!;
  const next = controls.querySelector<HTMLButtonElement>('.mobile-review-next')!;
  const count = controls.querySelector<HTMLElement>('.mobile-review-count')!;
  let index = 0;
  let frame = 0;
  const reflect = () => {
    frame = 0;
    if (!compact.matches) return;
    const origin = wall.getBoundingClientRect().left;
    index = tiles.reduce(
      (closest, tile, i) =>
        Math.abs(tile.getBoundingClientRect().left - origin) <
        Math.abs(tiles[closest].getBoundingClientRect().left - origin)
          ? i
          : closest,
      0,
    );
    count.textContent = `${index + 1} / ${tiles.length}`;
    previous.disabled = index === 0;
    next.disabled = index === tiles.length - 1;
  };
  const go = (target: number) => {
    const tile = tiles[Math.max(0, Math.min(tiles.length - 1, target))];
    const left =
      wall.scrollLeft + tile.getBoundingClientRect().left - wall.getBoundingClientRect().left;
    wall.scrollTo({ left, behavior: reduced.matches ? 'instant' : 'smooth' });
  };
  previous.addEventListener('click', () => go(index - 1));
  next.addEventListener('click', () => go(index + 1));
  wall.addEventListener(
    'scroll',
    () => {
      if (!frame) frame = requestAnimationFrame(reflect);
    },
    { passive: true },
  );
  wall.addEventListener('keydown', (event) => {
    if (
      !compact.matches ||
      event.target !== wall ||
      !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)
    )
      return;
    event.preventDefault();
    go(
      event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? tiles.length - 1
          : index + (event.key === 'ArrowRight' ? 1 : -1),
    );
  });
  const update = () => {
    const focusInControls = controls.contains(document.activeElement);
    section.classList.toggle('has-mobile-review-rail', compact.matches);
    if (compact.matches) {
      wall.setAttribute('role', 'region');
      wall.setAttribute('aria-label', 'Recensioni dei clienti, scorri per leggerle');
      wall.tabIndex = 0;
      wall.after(controls);
      reflect();
    } else {
      controls.remove();
      original.forEach(({ name, value }) => {
        if (value === null) wall.removeAttribute(name);
        else wall.setAttribute(name, value);
      });
      if (focusInControls) tiles[index].focus({ preventScroll: true });
    }
  };
  compact.addEventListener('change', update);
  update();
}
