import { compactMobileMedia } from './media';

/** Use the approved phone as a product illustration; restore its desktop DOM and interaction. */
export function initMobileProductHero() {
  const stage = document.querySelector<HTMLElement>('.hero .product-stage');
  const device = stage?.querySelector<HTMLElement>('.device-float');
  const proof = document.querySelector<HTMLElement>('.mobile-proof-line');
  const offers = stage?.querySelector<HTMLElement>('.ios-offers');
  if (!stage || !device || !proof || !offers) return;
  const compact = matchMedia(compactMobileMedia);
  const origin = document.createComment('desktop proof position');
  proof.before(origin);
  const originalRole = stage.getAttribute('role');
  const originalLabel = stage.getAttribute('aria-label');
  const originalHidden = device.getAttribute('aria-hidden');
  const originalInert = device.inert;
  let mounted = false;
  let desktopScroll = 0;
  const restore = (element: HTMLElement, name: string, value: string | null) => {
    if (value === null) element.removeAttribute(name);
    else element.setAttribute(name, value);
  };
  const update = () => {
    if (mounted === compact.matches) return;
    mounted = compact.matches;
    if (mounted) {
      if (device.contains(document.activeElement))
        document
          .querySelector<HTMLAnchorElement>('.hero-buttons .action')
          ?.focus({ preventScroll: true });
      desktopScroll = offers.scrollTop;
      offers.scrollTop = 0;
      device.inert = true;
      device.setAttribute('aria-hidden', 'true');
      stage.setAttribute('role', 'img');
      stage.setAttribute(
        'aria-label',
        'Anteprima illustrativa dell’app Billding su iPhone: confronto di otto offerte sui tuoi consumi.',
      );
      stage.after(proof);
    } else {
      origin.after(proof);
      device.inert = originalInert;
      restore(device, 'aria-hidden', originalHidden);
      restore(stage, 'role', originalRole);
      restore(stage, 'aria-label', originalLabel);
      offers.scrollTop = desktopScroll;
    }
  };
  compact.addEventListener('change', update);
  update();
}
