import { compactMobileMedia } from './media';

/** Native dialog focus and inertness, with a left sidebar on phones. */
export function initMobileNavigation() {
  const trigger = document.querySelector<HTMLButtonElement>('[data-menu-open]');
  const menu = document.querySelector<HTMLDialogElement>('#mobile-navigation');
  const closeButton = menu?.querySelector<HTMLButtonElement>('[data-menu-close]');
  if (!trigger || !menu || !closeButton || typeof menu.showModal !== 'function') return;

  const mobile = matchMedia('(width < 1024px)');
  const compact = matchMedia(compactMobileMedia);
  const triggerOrigin = document.createComment('desktop menu button');
  trigger.before(triggerOrigin);
  const placeTrigger = () => {
    if (compact.matches) document.querySelector('.nav-glass')?.prepend(trigger);
    else triggerOrigin.after(trigger);
  };
  compact.addEventListener('change', placeTrigger);
  placeTrigger();
  let exit: Animation | undefined;
  let locked: { scrollY: number; body: Record<string, string> } | undefined;
  const properties = ['position', 'top', 'left', 'right', 'width', 'overflow'] as const;

  const unlock = () => {
    if (!locked) return;
    const saved = locked;
    locked = undefined;
    properties.forEach((property) => {
      document.body.style[property] = saved.body[property];
    });
    const behavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo(0, saved.scrollY);
    document.documentElement.style.scrollBehavior = behavior;
  };

  const finishClose = () => {
    exit?.cancel();
    exit = undefined;
    if (menu.open) menu.close();
    trigger.setAttribute('aria-expanded', 'false');
    unlock();
  };
  const dismiss = (immediate = false) => {
    if (immediate || matchMedia('(prefers-reduced-motion: reduce)').matches || !menu.open) {
      finishClose();
      return;
    }
    if (exit) return;
    exit = menu.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-100%)' }], {
      duration: 200,
      easing: getComputedStyle(menu).getPropertyValue('--ease').trim(),
      fill: 'forwards',
    });
    void exit.finished.then(finishClose, () => {});
  };

  trigger.hidden = false;
  trigger.addEventListener('click', () => {
    if (!mobile.matches || menu.open) return;
    const saved = Object.fromEntries(
      properties.map((property) => [property, document.body.style[property]]),
    );
    locked = { scrollY: window.scrollY, body: saved };
    document.body.style.position = 'fixed';
    document.body.style.top = `-${locked.scrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';
    document.body.style.overflow = 'hidden';
    menu.showModal();
    trigger.setAttribute('aria-expanded', 'true');
  });

  closeButton.addEventListener('click', () => dismiss());
  menu.addEventListener('cancel', (event) => {
    event.preventDefault();
    dismiss();
  });
  menu.addEventListener('close', () => {
    if (menu.open) return;
    trigger.setAttribute('aria-expanded', 'false');
    unlock();
  });
  menu.addEventListener('click', (event) => {
    if ((event.target as Element).closest('a')) {
      // Unlock before the anchor's native fragment navigation runs.
      dismiss(true);
      return;
    }
    if (event.target !== menu) return;
    const bounds = menu.getBoundingClientRect();
    if (
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom
    )
      dismiss(true);
  });
  mobile.addEventListener('change', () => {
    if (!mobile.matches) {
      const active = document.activeElement;
      const restoreFocus = menu.open || active === trigger || (active && menu.contains(active));
      dismiss(true);
      if (restoreFocus)
        document
          .querySelector<HTMLAnchorElement>('.nav-actions > .action')
          ?.focus({ preventScroll: true });
    }
  });
  addEventListener('pagehide', finishClose);
}
