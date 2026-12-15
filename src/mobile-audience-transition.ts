import { compactMobileMedia } from './media';
import { sitePath } from './site-path';

const colors = { private: '#ffffff', business: '#141414' };
type Theme = keyof typeof colors;
const logo = (theme: Theme) =>
  sitePath(`assets/billding-brand${theme === 'business' ? '-light' : ''}.svg`);

function cover(from: Theme, to: Theme) {
  const overlay = document.createElement('div');
  overlay.className = 'mobile-brand-bridge';
  overlay.setAttribute('aria-hidden', 'true');
  overlay.style.backgroundColor = colors[from];
  overlay.innerHTML = `<img class="mobile-bridge-source" src="${logo(from)}" alt="" width="144" height="38"><img class="mobile-bridge-target" src="${logo(to)}" alt="" width="144" height="38">`;
  document.body.append(overlay);
  return overlay;
}

/** Close over the old document before navigating; the head recreates this exact cover. */
export async function leaveMobileAudience(next: number, href: string) {
  document.dispatchEvent(new Event('mobile-audience-switch'));
  const from: Theme = next ? 'private' : 'business';
  const to: Theme = next ? 'business' : 'private';
  const overlay = cover(from, to);
  const ease = getComputedStyle(document.documentElement).getPropertyValue('--ease').trim();
  const entering = overlay.animate([{ opacity: 0 }, { opacity: 1 }], {
    duration: 280,
    easing: ease,
    fill: 'both',
  });
  overlay.querySelector('.mobile-bridge-source')!.animate(
    [
      { opacity: 0, transform: 'translateY(4px)' },
      { opacity: 1, transform: 'none' },
    ],
    { duration: 240, delay: 80, easing: ease, fill: 'both' },
  );
  await Promise.race([
    entering.finished.catch(() => {}),
    new Promise((resolve) => setTimeout(resolve, 600)),
  ]);
  try {
    sessionStorage.setItem(
      'billding-audience-transition',
      JSON.stringify({ next, from, mobileBridge: true, at: Date.now() }),
    );
  } catch {
    /* Standard navigation remains available. */
  }
  location.assign(href);
}

/** The brand remains continuous across the document load; the palette blends underneath it. */
export async function arriveMobileAudience() {
  const root = document.documentElement;
  const from = root.dataset.mobileSwitchFrom as Theme | undefined;
  if (!from) return;
  const compact = matchMedia(compactMobileMedia);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (!compact.matches || reduced.matches) {
    delete root.dataset.mobileSwitchFrom;
    return;
  }
  const to = root.dataset.audience as Theme;
  const overlay = cover(from, to);
  // The early cover is removed only after its replacement is in the document.
  delete root.dataset.mobileSwitchFrom;
  const app = document.querySelector<HTMLElement>('#app');
  const wasInert = app?.inert ?? false;
  if (app) app.inert = true;
  const motions: Animation[] = [];
  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    clearTimeout(safety);
    motions.forEach((motion) => motion.cancel());
    overlay.remove();
    if (app) app.inert = wasInert;
    delete root.dataset.mobileSwitchFrom;
    removeEventListener('pagehide', finish);
    compact.removeEventListener('change', finish);
    reduced.removeEventListener('change', finish);
  };
  const safety = window.setTimeout(finish, 2000);
  addEventListener('pagehide', finish, { once: true });
  compact.addEventListener('change', finish);
  reduced.addEventListener('change', finish);
  try {
    await Promise.race([document.fonts.ready, new Promise((resolve) => setTimeout(resolve, 250))]);
    if (done) return;
    const ease = getComputedStyle(root).getPropertyValue('--ease').trim();
    motions.push(
      overlay.animate([{ backgroundColor: colors[from] }, { backgroundColor: colors[to] }], {
        duration: 560,
        easing: 'cubic-bezier(0.77, 0, 0.175, 1)',
        fill: 'forwards',
      }),
    );
    motions.push(
      overlay.querySelector('.mobile-bridge-source')!.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 280,
        delay: 150,
        easing: ease,
        fill: 'forwards',
      }),
    );
    motions.push(
      overlay.querySelector('.mobile-bridge-target')!.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 280,
        delay: 150,
        easing: ease,
        fill: 'forwards',
      }),
    );
    const exit = overlay.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 320,
      delay: 520,
      easing: ease,
      fill: 'forwards',
    });
    motions.push(exit);
    await exit.finished.catch(() => {});
  } finally {
    finish();
  }
}
