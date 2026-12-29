import { compactMobileMedia } from './media';

/** A continuous, mobile-only press strip; desktop restores the original items. */
export function initMobilePress() {
  const section = document.querySelector<HTMLElement>('.press-v2');
  const wall = section?.querySelector<HTMLElement>('.press-logo-wall');
  if (!section || !wall) return;
  const links = [...wall.querySelectorAll<HTMLElement>(':scope > .press-logo-item')];
  if (!links.length) return;
  const compact = matchMedia(compactMobileMedia);
  wall.addEventListener('click', (event) => {
    if (!compact.matches || !(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>('a[href]');
    if (!link || !wall.contains(link)) return;
    // Empty space inside a logo slot is not a navigation target on touch screens.
    if (event.detail !== 0 && !event.target.closest('img')) {
      event.preventDefault();
      return;
    }
    const publication = link.querySelector('img')?.alt;
    const message = publication
      ? `Vuoi aprire l’articolo su ${publication}?`
      : 'Vuoi aprire l’articolo?';
    if (!window.confirm(message)) event.preventDefault();
  });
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


/** Keep the supplier rail decorative and moving only while visible on compact screens. */
export function initMobileProviders() {
  const wall = document.querySelector<HTMLElement>('.providers-section .provider-logos');
  if (!wall) return;
  const logos = [...wall.querySelectorAll<HTMLImageElement>(':scope > img')];
  if (!logos.length) return;

  const compact = matchMedia(compactMobileMedia);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const track = document.createElement('div');
  track.className = 'mobile-provider-track';
  const first = document.createElement('div');
  first.className = 'mobile-provider-group';
  const second = document.createElement('div');
  second.className = 'mobile-provider-group mobile-provider-repeat';
  second.setAttribute('aria-hidden', 'true');
  const slot = (logo: HTMLImageElement) => {
    const item = document.createElement('span');
    item.className = 'mobile-provider-item';
    item.append(logo);
    return item;
  };
  logos.forEach((logo) => second.append(slot(logo.cloneNode(true) as HTMLImageElement)));
  track.append(first, second);

  let visible = false;
  let mounted = false;
  const playback = () => {
    wall.classList.toggle(
      'is-provider-playing',
      mounted && !reduced.matches && visible && !document.hidden,
    );
    if (mounted && reduced.matches) {
      wall.tabIndex = 0;
      wall.setAttribute('aria-label', 'Loghi dei fornitori selezionati');
    } else {
      wall.removeAttribute('tabindex');
      wall.removeAttribute('aria-label');
    }
  };
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    playback();
  }).observe(wall);
  const sync = () => {
    if (compact.matches && !mounted) {
      mounted = true;
      logos.forEach((logo) => first.append(slot(logo)));
      wall.append(track);
      wall.classList.add('has-mobile-providers');
    } else if (!compact.matches && mounted) {
      mounted = false;
      wall.append(...logos);
      first.replaceChildren();
      track.remove();
      wall.classList.remove('has-mobile-providers');
    }
    playback();
  };
  compact.addEventListener('change', sync);
  reduced.addEventListener('change', playback);
  document.addEventListener('visibilitychange', playback);
  sync();
}
