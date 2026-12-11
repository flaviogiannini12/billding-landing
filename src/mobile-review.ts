import { compactMobileMedia } from './media';

/** Native horizontal reading, using the existing attributed reviews without autoplay. */
export function initMobileReview() {
  const section = document.querySelector<HTMLElement>('.client-section');
  const wall = section?.querySelector<HTMLElement>('.client-wall');
  if (!section || !wall) return;
  const compact = matchMedia(compactMobileMedia);
  const original = ['role', 'aria-label', 'tabindex'].map((name) => ({
    name,
    value: wall.getAttribute(name),
  }));
  const update = () => {
    section.classList.toggle('has-mobile-review-rail', compact.matches);
    if (compact.matches) {
      wall.setAttribute('role', 'region');
      wall.setAttribute('aria-label', 'Recensioni dei clienti, scorri per leggerle');
      wall.tabIndex = 0;
    } else
      original.forEach(({ name, value }) => {
        if (value === null) wall.removeAttribute(name);
        else wall.setAttribute(name, value);
      });
  };
  compact.addEventListener('change', update);
  update();
}
