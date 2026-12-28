import { compactMobileMedia } from './media';
import { localizeMarkup } from './site-path';
import { button, onboarding, italyFlag } from './ui';
import type { Audience } from './content/pages';

/** A mobile-only Business chapter; desktop keeps its original Italy scene and metrics. */
export function initMobileBusinessItaly(audience: Audience) {
  if (audience !== 'business') return;
  const services = document.querySelector<HTMLElement>('#impatto');
  if (!services) return;
  const compact = matchMedia(compactMobileMedia);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const scene = document.createElement('section');
  scene.className = 'mobile-business-italy';
  scene.id = 'mobile-business-italy';
  scene.setAttribute('aria-labelledby', 'mobile-italy-title');
  const tryNow = button(
    'Verifica anche tu gratuitamente',
    onboarding(audience, 'mobile-italy'),
    'button-outline',
  );
  scene.innerHTML = localizeMarkup(
    `<div class="mobile-italy-sticky"><figure class="mobile-italy-frame"><div class="mobile-italy-atmosphere" aria-hidden="true"></div><picture><source srcset="/assets/italy-night-1080.jpg 1080w, /assets/italy-night-1920.jpg 1920w" sizes="150vw"><img class="mobile-italy-photo" src="/assets/italy-night-1920.jpg" alt="Vista satellitare notturna dell’Italia, dalle Alpi alla Sicilia" width="1920" height="1280" loading="lazy" decoding="async"></picture><figcaption><h2 id="mobile-italy-title">Unisciti anche tu alle <strong class="community-count">oltre 30.000 imprese</strong> che utilizzano Billding in ${italyFlag}.</h2>${tryNow}</figcaption></figure></div>`,
  );
  const sticky = scene.querySelector<HTMLElement>('.mobile-italy-sticky')!;
  const frame = scene.querySelector<HTMLElement>('.mobile-italy-frame')!;
  const photo = scene.querySelector<HTMLElement>('.mobile-italy-photo')!;
  const caption = scene.querySelector<HTMLElement>('figcaption')!;
  const action = caption.querySelector<HTMLAnchorElement>('.action')!;
  let active = false;
  let nearby = false;
  let raf = 0;
  let previousTime = 0;
  let current = 0;
  let target = 0;
  const clamp = (n: number) => Math.max(0, Math.min(1, n));
  const smooth = (n: number) => n * n * (3 - 2 * n);
  const measure = () => {
    target = clamp(
      -scene.getBoundingClientRect().top / Math.max(1, scene.offsetHeight - sticky.offsetHeight),
    );
  };
  const paint = () => {
    const opening = smooth(clamp(current / 0.34));
    const closingStart = 0.70;
    const closing = smooth(clamp((current - closingStart) / (1 - closingStart)));
    const expansion = opening * (1 - closing);
    const side = 20 * (1 - expansion);
    const top = sticky.offsetHeight * (0.075 * (1 - opening) + 0.12 * closing);
    const bottom = sticky.offsetHeight * 0.12 * (1 - expansion);
    frame.style.clipPath = `inset(${top}px ${side}px ${bottom}px round ${24 * (1 - expansion)}px)`;
    photo.style.transform = `scale(${1 + expansion * 0.06})`;
    const text =
      smooth(clamp((current - 0.04) / 0.18)) * (1 - smooth(clamp((current - 0.84) / 0.16)));
    caption.style.opacity = String(text);
    caption.style.transform = `translateY(${(1 - text) * 14}px)`;
    action.style.visibility = text > 0.1 ? 'visible' : 'hidden';
    scene.dataset.phase = current < 0.34 ? 'opening' : current < closingStart ? 'full' : 'closing';
  };
  const draw = (now: number) => {
    raf = 0;
    if (!active || document.querySelector<HTMLDialogElement>('#mobile-navigation')?.open) return;
    const dt = previousTime ? Math.min(64, now - previousTime) : 16;
    previousTime = now;
    current += (target - current) * (1 - Math.exp(-dt / 90));
    if (Math.abs(current - target) < 0.0001) current = target;
    paint();
    if (current !== target) raf = requestAnimationFrame(draw);
    else previousTime = 0;
  };
  const schedule = () => {
    if (!active || !nearby) return;
    measure();
    if (!raf) raf = requestAnimationFrame(draw);
  };
  const observer = new IntersectionObserver(
    ([entry]) => {
      nearby = entry.isIntersecting;
      if (nearby) schedule();
    },
    { rootMargin: '200px 0px' },
  );
  const sync = () => {
    cancelAnimationFrame(raf);
    raf = previousTime = 0;
    observer.disconnect();
    if (compact.matches) services.after(scene);
    else scene.remove();
    active = compact.matches && !reduced.matches && innerHeight >= 600;
    scene.classList.toggle('is-scroll-scene', active);
    if (active) {
      measure();
      current = target;
      paint();
      observer.observe(scene);
    } else {
      frame.style.removeProperty('clip-path');
      photo.style.removeProperty('transform');
      caption.style.removeProperty('opacity');
      caption.style.removeProperty('transform');
      action.style.removeProperty('visibility');
      delete scene.dataset.phase;
    }
  };
  compact.addEventListener('change', sync);
  reduced.addEventListener('change', sync);
  addEventListener('resize', sync, { passive: true });
  addEventListener('scroll', schedule, { passive: true });
  document.querySelector('#mobile-navigation')?.addEventListener('close', schedule);
  addEventListener('pagehide', () => {
    observer.disconnect();
    cancelAnimationFrame(raf);
  });
  addEventListener('pageshow', (event) => {
    if (event.persisted) sync();
  });
  sync();
}
