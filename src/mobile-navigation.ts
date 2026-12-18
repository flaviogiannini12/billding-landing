import { compactMobileMedia } from './media';
import { sitePath } from './site-path';

/** Native dialog focus and inertness, with a left sidebar on phones. */
export function initMobileNavigation() {
  const trigger = document.querySelector<HTMLButtonElement>('[data-menu-open]');
  const menu = document.querySelector<HTMLDialogElement>('#mobile-navigation');
  const closeButton = menu?.querySelector<HTMLButtonElement>('[data-menu-close]');
  if (!trigger || !menu || !closeButton || typeof menu.showModal !== 'function') return;

  menu.dataset.menuTheme =
    document.documentElement.dataset.audience === 'business' ? 'business' : 'private';

  const mobile = matchMedia('(width < 1024px)');
  const compact = matchMedia(compactMobileMedia);
  const menuLogo = menu.querySelector<HTMLImageElement>('.mobile-menu-top img');
  const originalLogo = menuLogo?.getAttribute('src');
  const triggerOrigin = document.createComment('desktop menu button');
  trigger.before(triggerOrigin);
  const placeTrigger = () => {
    if (compact.matches) document.querySelector('.nav-glass')?.prepend(trigger);
    else triggerOrigin.after(trigger);
    if (menuLogo && originalLogo)
      menuLogo.src = compact.matches
        ? sitePath(
            `assets/billding-brand${document.documentElement.dataset.audience === 'business' ? '-light' : ''}.svg`,
          )
        : originalLogo;
  };
  compact.addEventListener('change', placeTrigger);
  placeTrigger();
  let exit: Animation | undefined;
  let snap: Animation | undefined;
  let gesture:
    { id: number; x: number; y: number; at: number; offset: number; dragging: boolean } | undefined;
  let ignoreClickUntil = 0;
  let locked: { scrollY: number; body: Record<string, string> } | undefined;
  const properties = ['position', 'top', 'left', 'right', 'width', 'overflow'] as const;

  const unlock = () => {
    document.body.classList.remove('has-mobile-menu-open');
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
    snap?.cancel();
    snap = undefined;
    gesture = undefined;
    menu.classList.remove('is-closing');
    menu.style.removeProperty('transform');
    menu.style.removeProperty('animation');
    if (menu.open) menu.close();
    trigger.setAttribute('aria-expanded', 'false');
    unlock();
  };
  const dismiss = (immediate = false, offset = 0) => {
    if (immediate || matchMedia('(prefers-reduced-motion: reduce)').matches || !menu.open) {
      finishClose();
      return;
    }
    if (exit) return;
    menu.classList.add('is-closing');
    snap?.cancel();
    snap = undefined;
    exit = menu.animate(
      [{ transform: `translateX(${offset}px)` }, { transform: 'translateX(-100%)' }],
      {
        duration: 240,
        easing: compact.matches
          ? 'cubic-bezier(0.32, 0.72, 0, 1)'
          : 'cubic-bezier(0.32, 0, 0.67, 0)',
        fill: 'forwards',
      },
    );
    void exit.finished.then(finishClose, () => {});
  };

  trigger.hidden = false;
  trigger.addEventListener('click', () => {
    if (!mobile.matches || menu.open) return;
    const saved = Object.fromEntries(
      properties.map((property) => [property, document.body.style[property]]),
    );
    locked = { scrollY: window.scrollY, body: saved };
    document.body.classList.add('has-mobile-menu-open');
    document.body.style.position = 'fixed';
    document.body.style.top = `-${locked.scrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';
    document.body.style.overflow = 'hidden';
    menu.showModal();
    // Initial focus belongs to the dialog; keyboard Tab still shows focus on controls.
    if (compact.matches) {
      menu.tabIndex = -1;
      menu.focus({ preventScroll: true });
    }
    trigger.setAttribute('aria-expanded', 'true');
  });

  closeButton.addEventListener('click', () => dismiss());
  document.addEventListener('mobile-audience-switch', () => dismiss(true));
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
      dismiss();
  });
  // Keep normal vertical scrolling; take over only an intentional swipe to the left.
  menu.addEventListener('pointerdown', (event) => {
    if (!compact.matches || !event.isPrimary || event.button !== 0 || exit || snap) return;
    const bounds = menu.getBoundingClientRect();
    if (event.clientX > bounds.right || event.clientX < bounds.left) return;
    if ((event.target as Element).closest('.audience-switch')) return;
    gesture = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      at: performance.now(),
      offset: 0,
      dragging: false,
    };
  });
  menu.addEventListener('pointermove', (event) => {
    if (!gesture || event.pointerId !== gesture.id) return;
    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    if (!gesture.dragging) {
      if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) {
        gesture = undefined;
        return;
      }
      if (dx > -10 || Math.abs(dx) < Math.abs(dy) * 1.25) return;
      gesture.dragging = true;
      menu.style.animation = 'none';
      menu.setPointerCapture(event.pointerId);
    }
    gesture.offset = Math.min(0, dx);
    menu.style.transform = `translateX(${gesture.offset}px)`;
  });
  const releaseGesture = (event: PointerEvent) => {
    if (!gesture || event.pointerId !== gesture.id) return;
    const current = gesture;
    gesture = undefined;
    if (!current.dragging) return;
    if (menu.hasPointerCapture(event.pointerId)) menu.releasePointerCapture(event.pointerId);
    ignoreClickUntil = performance.now() + 400;
    const distance = -current.offset;
    const velocity = distance / Math.max(1, performance.now() - current.at);
    if (event.type !== 'pointercancel' && (distance > menu.offsetWidth * 0.25 || velocity > 0.5)) {
      dismiss(false, current.offset);
    } else if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      menu.style.removeProperty('transform');
    } else {
      snap = menu.animate(
        [{ transform: `translateX(${current.offset}px)` }, { transform: 'translateX(0)' }],
        {
          duration: 220,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'forwards',
        },
      );
      void snap.finished.then(
        () => {
          menu.style.removeProperty('transform');
          snap?.cancel();
          snap = undefined;
        },
        () => {},
      );
    }
  };
  menu.addEventListener('pointerup', releaseGesture);
  menu.addEventListener('pointercancel', releaseGesture);
  menu.addEventListener(
    'click',
    (event) => {
      if (performance.now() < ignoreClickUntil) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    },
    { capture: true },
  );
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
