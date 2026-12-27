import { compactMobileMedia } from './media';

/** A continuous, mobile-only press strip; desktop restores the original links. */
export function initMobilePress() {
  const section = document.querySelector<HTMLElement>('.press-v2');
  const wall = section?.querySelector<HTMLElement>('.press-logo-wall');
  if (!section || !wall) return;
  const links = [...wall.querySelectorAll<HTMLAnchorElement>(':scope > a')];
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
    const clone = link.cloneNode(true) as HTMLAnchorElement;
    clone.tabIndex = -1;
    second.append(clone);
  });
  track.append(first, second);
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'mobile-press-toggle';
  toggle.setAttribute('aria-label', 'Metti in pausa lo scorrimento dei giornali');
  toggle.setAttribute('aria-pressed', 'false');
  const pauseIcon =
    '<svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M7.5 5.5v9M12.5 5.5v9"/></svg>';
  const playIcon =
    '<svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="m7 4.5 8 5.5-8 5.5Z"/></svg>';
  toggle.innerHTML = pauseIcon;
  let paused = false;
  let visible = false;
  let mounted = false;
  const playback = () => {
    wall.classList.toggle(
      'is-press-playing',
      mounted && !reduced.matches && visible && !paused && !document.hidden,
    );
  };
  toggle.addEventListener('click', () => {
    paused = !paused;
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.setAttribute(
      'aria-label',
      paused
        ? 'Riprendi lo scorrimento dei giornali'
        : 'Metti in pausa lo scorrimento dei giornali',
    );
    toggle.innerHTML = paused ? playIcon : pauseIcon;
    playback();
  });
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
      section.querySelector('.mobile-press-title')?.after(toggle);
    } else if (!compact.matches && mounted) {
      mounted = false;
      wall.append(...links);
      track.remove();
      toggle.remove();
      wall.classList.remove('has-mobile-press');
    }
    playback();
  };
  compact.addEventListener('change', sync);
  reduced.addEventListener('change', playback);
  document.addEventListener('visibilitychange', playback);
  sync();
}
