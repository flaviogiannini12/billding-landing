import { compactMobileMedia } from './media';

/** A continuous, mobile-only press strip; desktop restores the original items. */
export function initMobilePress() {
  const section = document.querySelector<HTMLElement>('.press-v2');
  const wall = section?.querySelector<HTMLElement>('.press-logo-wall');
  if (!section || !wall) return;
  const links = [...wall.querySelectorAll<HTMLElement>(':scope > .press-logo-item')];
  if (!links.length) return;
  const compact = matchMedia(compactMobileMedia);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const track = document.createElement('div');
  track.className = 'mobile-press-track';
  const first = document.createElement('div');
  first.className = 'mobile-press-group';
  const second = document.createElement('div');
  second.className = 'mobile-press-group mobile-press-repeat';
  second.setAttribute('aria-hidden', 'true');
  links.forEach((link) => {
    const clone = link.cloneNode(true) as HTMLElement;
    if (clone instanceof HTMLAnchorElement) clone.tabIndex = -1;
    second.append(clone);
  });
  track.append(first, second);
  let visible = false;
  let mounted = false;
  const playback = () => {
    wall.classList.toggle(
      'is-press-playing',
      mounted && !reduced.matches && visible && !document.hidden,
    );
  };
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    playback();
  }).observe(wall);
  const sync = () => {
    if (compact.matches && !mounted) {
      mounted = true;
      first.append(...links);
      wall.append(track);
      wall.classList.add('has-mobile-press');
    } else if (!compact.matches && mounted) {
      mounted = false;
      wall.append(...links);
      track.remove();
      wall.classList.remove('has-mobile-press');
    }
    playback();
  };
  compact.addEventListener('change', sync);
  reduced.addEventListener('change', playback);
  document.addEventListener('visibilitychange', playback);
  sync();
}
