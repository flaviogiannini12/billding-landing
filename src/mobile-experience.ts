import { compactMobileMedia } from './media';
import { button } from './ui';
import { portraitFaces } from './brand-visuals';
import { localizeMarkup } from './site-path';

/** A shorter reading order, kept in the DOM so keyboard and visual order agree. */
export function initMobileExperience() {
  const main = document.querySelector<HTMLElement>('main#main');
  if (!main) return;
  const compact = matchMedia(compactMobileMedia);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const presses = new WeakMap<HTMLElement, Animation>();
  document.addEventListener('click', (event) => {
    if (!compact.matches || reduced.matches || !(event.target instanceof Element)) return;
    const control = event.target.closest<HTMLElement>(
      ':is(button, .action, a.text-button, .mobile-plan-protection > summary):not(:disabled, [aria-disabled="true"])',
    );
    if (!control || typeof control.animate !== 'function') return;
    presses.get(control)?.cancel();
    presses.set(
      control,
      control.animate([{ scale: 0.96 }, { scale: 1 }], {
        duration: 200,
        easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
      }),
    );
  });
  const original = [...main.children];
  const priorities = [
    '.hero',
    '#impatto',
    '#parlano-di-noi',
    '#come-funziona',
    '#prezzi',
    '#recensioni',
    '#faq',
  ];
  const selected = priorities
    .map((selector) => main.querySelector(selector))
    .filter((element): element is Element => Boolean(element));
  const mobile = [...selected, ...original.filter((element) => !selected.includes(element))];
  const advisor = main.querySelector('#assistenza');
  if (advisor && mobile.includes(advisor))
    mobile.push(...mobile.splice(mobile.indexOf(advisor), 1));
  const support = main.querySelector<HTMLElement>('.faq-intro .support-link');
  const faqGrid = main.querySelector<HTMLElement>('.faq-grid');
  const supportOrigin = document.createComment('support-original-position');
  support?.before(supportOrigin);
  const supportPanel = document.createElement('div');
  supportPanel.className = 'mobile-support';
  supportPanel.innerHTML = localizeMarkup(
    portraitFaces() +
      '<h3>Hai ancora dubbi?</h3><p>Parla con un esperto Billding.</p>' +
      button('Contatta Billding', support?.getAttribute('href') || 'mailto:support@billding.it') +
      '<small class="portrait-disclosure">Ritratti illustrativi</small>',
  );
  supportPanel.querySelector('.action-arrow')?.remove();
  let lastFocused: HTMLElement | null = null;
  document.addEventListener('focusin', (event) => {
    const target = event.target;
    if (target instanceof HTMLElement && target !== document.body) lastFocused = target;
  });
  let compactMode: boolean | undefined;
  const update = () => {
    if (compactMode === compact.matches) return;
    compactMode = compact.matches;
    const current = document.activeElement as HTMLElement | null;
    // A media query can hide a focused summary before its change event is dispatched.
    const active =
      (current === document.body || current?.id === 'mobile-navigation') &&
      lastFocused &&
      !lastFocused.getClientRects().length
        ? lastFocused
        : current;
    const wasInside = active && main.contains(active);
    const fragment = document.createDocumentFragment();
    (compactMode ? mobile : original).forEach((element) => fragment.append(element));
    main.append(fragment);
    let restoredSupportFocus = false;
    if (support && faqGrid) {
      if (compactMode) {
        support.remove();
        faqGrid.append(supportPanel);
      } else {
        const restoreSupportFocus = supportPanel.contains(active);
        supportPanel.remove();
        supportOrigin.after(support);
        if (restoreSupportFocus) {
          support.focus({ preventScroll: true });
          restoredSupportFocus = true;
        }
      }
    }
    if (!restoredSupportFocus && wasInside && active.getClientRects().length)
      active.focus({ preventScroll: true });
    else if (!restoredSupportFocus && wasInside && active) {
      const planAction = active
        .closest('[data-plan-features]')
        ?.closest('.price-card')
        ?.querySelector<HTMLElement>('.action');
      const fallback = document.querySelector<HTMLElement>(
        compactMode ? '[data-menu-open]' : '.nav-glass .audience-drag',
      );
      (planAction || fallback)?.focus({ preventScroll: true });
    } else if (!compactMode && active?.closest('.mobile-menu-audience'))
      document.querySelector<HTMLElement>('[data-menu-close]')?.focus({ preventScroll: true });
    else if (compactMode && active?.closest('.nav-glass [data-audience-switch]'))
      document
        .querySelector<HTMLElement>('.hero .mobile-audience-slot .audience-drag')
        ?.focus({ preventScroll: true });
    main.dataset.mobileFlow = String(compactMode);
    // Mobile copy and the product illustration are immediately visible, without a vendor entrance.
    const hero = main.querySelector<HTMLElement>('.hero');
    if (hero) {
      if (compactMode) hero.setAttribute('data-enter', 'off');
      else hero.setAttribute('data-enter', '');
    }
  };
  compact.addEventListener('change', update);
  update();
}
