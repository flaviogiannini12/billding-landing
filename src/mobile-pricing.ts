import { compactMobileMedia } from './media';

/** The entire compact plan is a native link; restore the original article and CTA on desktop. */
export function initMobilePricing() {
  const grid = document.querySelector<HTMLElement>('.pricing-grid');
  const cards = [...document.querySelectorAll<HTMLElement>('.price-card')];
  if (!grid || !cards.length) return;
  const compact = matchMedia(compactMobileMedia);
  const plans = cards.map((card) => {
    const action = card.querySelector<HTMLAnchorElement>('.action')!;
    const original = [...card.childNodes];
    const link = document.createElement('a');
    link.className = card.className + ' is-mobile-card';
    link.href = action.href;
    const target = action.getAttribute('target');
    if (target) link.setAttribute('target', target);
    const rel = action.getAttribute('rel');
    if (rel) link.setAttribute('rel', rel);
    const cue = document.createElement('span');
    cue.className = 'mobile-plan-cue';
    cue.setAttribute('aria-hidden', 'true');
    const arrow = document
      .querySelector<SVGElement>('.mobile-menu-links .lucide-chevron-right')
      ?.cloneNode(true);
    if (arrow) cue.append(arrow);
    return { card, action, original, link, cue, mounted: false };
  });
  const billing = document.createElement('p');
  billing.className = 'mobile-plan-billing';
  billing.id = 'mobile-plan-billing';
  const update = () => {
    const active = document.activeElement;
    plans.forEach((plan, i) => {
      if (compact.matches && !plan.mounted) {
        const focused = Boolean(active && plan.card.contains(active));
        plan.link.replaceChildren(
          ...plan.original.filter((node) => node !== plan.action),
          plan.cue,
        );
        plan.card.replaceWith(plan.link);
        if (i === 1) plan.link.setAttribute('aria-describedby', billing.id);
        plan.mounted = true;
        if (focused) plan.link.focus({ preventScroll: true });
      } else if (!compact.matches && plan.mounted) {
        const focused = active === plan.link;
        plan.card.replaceChildren(...plan.original);
        plan.link.replaceWith(plan.card);
        plan.mounted = false;
        if (focused) plan.action.focus({ preventScroll: true });
      }
      (plan.mounted ? plan.link : plan.card).querySelector<HTMLDetailsElement>('details')!.open =
        true;
    });
    if (compact.matches) {
      billing.textContent =
        'Pro: ' + plans[1].link.querySelector('.plan-note')!.textContent!.trim() + '.';
      grid.after(billing);
    } else billing.remove();
  };
  compact.addEventListener('change', update);
  update();
}
