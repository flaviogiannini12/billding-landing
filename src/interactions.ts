import { compactMobileMedia } from './media';
import { sitePath } from './site-path';
import { leaveMobileAudience } from './mobile-audience-transition';

import type { Audience } from './content/pages';

export function initAudienceDrag(audience: Audience) {
  document.querySelectorAll<HTMLElement>('[data-audience-switch]').forEach((track) => {
    initAudienceSwitch(track, audience);
  });
}

function initAudienceSwitch(track: HTMLElement, audience: Audience) {
  const control = track.querySelector<HTMLButtonElement>('.audience-drag');
  if (!control) return;
  const current = audience === 'business' ? 1 : 0;
  let startX = 0;
  let position = current;
  let dragged = false;
  let navigating = false;
  control.hidden = false;
  track.classList.add('is-draggable');
  track.querySelectorAll('a').forEach((link) => {
    link.tabIndex = -1;
    link.setAttribute('aria-hidden', 'true');
  });
  const setPosition = (value: number) => {
    position = Math.max(0, Math.min(1, value));
    track.style.setProperty('--audience-position', String(position));
  };
  const navigate = (next: number) => {
    setPosition(next);
    control.setAttribute('aria-checked', String(next === 1));
    if (next === current || navigating) return;
    navigating = true;
    if (
      matchMedia(compactMobileMedia).matches &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      void leaveMobileAudience(next, sitePath(next ? 'business/' : '')).catch(() => {
        location.assign(sitePath(next ? 'business/' : ''));
      });
      return;
    }
    try {
      sessionStorage.setItem(
        'billding-audience-transition',
        JSON.stringify({ next, at: Date.now() }),
      );
    } catch {
      /* Navigation still works when storage is unavailable. */
    }
    document.documentElement.classList.add('audience-leaving');
    setTimeout(
      () => location.assign(sitePath(next ? 'business/' : '')),
      matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 0
        : matchMedia(compactMobileMedia).matches
          ? 180
          : 230,
    );
  };
  control.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || navigating) return;
    startX = event.clientX;
    dragged = false;
    control.setPointerCapture(event.pointerId);
    track.classList.add('is-grabbing');
  });
  control.addEventListener('pointermove', (event) => {
    if (!control.hasPointerCapture(event.pointerId)) return;
    const delta = event.clientX - startX;
    if (Math.abs(delta) > 5) dragged = true;
    if (dragged) setPosition(current + delta / ((track.clientWidth - 10) / 2));
  });
  control.addEventListener('pointerup', (event) => {
    if (!control.hasPointerCapture(event.pointerId)) return;
    control.releasePointerCapture(event.pointerId);
    track.classList.remove('is-grabbing');
    const bounds = track.getBoundingClientRect();
    navigate(
      dragged ? Number(position > 0.5) : Number(event.clientX >= bounds.left + bounds.width / 2),
    );
  });
  control.addEventListener('pointercancel', () => {
    track.classList.remove('is-grabbing');
    setPosition(current);
  });
  control.addEventListener('click', (event) => {
    event.preventDefault();
    // Pointer activation is handled above; keyboard activation toggles the switch.
    if (event.detail === 0) navigate(1 - current);
  });
  control.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    navigate(event.key === 'ArrowRight' || event.key === 'End' ? 1 : 0);
  });
}

/** The original open sequence, connected by progress that follows the document scroll. */
export function initServiceJourney() {
  const root = document.querySelector<HTMLElement>('[data-service-journey]');
  if (!root) return;
  const steps = [...root.querySelectorAll<HTMLElement>('[data-journey-step]')];
  if (!steps.length) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let centers: number[] = [];
  let nearby = false;
  let queued = false;
  const draw = () => {
    queued = false;
    if (!centers.length) return;
    const position = innerHeight * 0.53 - root.getBoundingClientRect().top;
    const first = centers[0];
    const distance = Math.max(1, centers[centers.length - 1] - first);
    const progress = motion.matches ? 1 : Math.max(0, Math.min(1, (position - first) / distance));
    root.style.setProperty('--journey-progress', String(progress));
    const active = centers.reduce(
      (closest, center, i) =>
        Math.abs(center - position) < Math.abs(centers[closest] - position) ? i : closest,
      0,
    );
    steps.forEach((step, i) => {
      step.classList.toggle('is-current', i === active);
      step.classList.toggle('is-complete', i < active);
    });
  };
  const measure = () => {
    const mobile = matchMedia(compactMobileMedia).matches;
    centers = steps.map((step) => {
      const marker = step.querySelector<HTMLElement>('.journey-number');
      return (
        step.offsetTop +
        (mobile && marker ? marker.offsetTop + marker.offsetHeight / 2 : step.offsetHeight / 2)
      );
    });
    root.style.setProperty('--journey-start', `${centers[0]}px`);
    root.style.setProperty('--journey-length', `${centers[centers.length - 1] - centers[0]}px`);
    draw();
  };
  const requestDraw = () => {
    if (queued || !nearby || motion.matches) return;
    queued = true;
    requestAnimationFrame(draw);
  };
  new IntersectionObserver(
    ([entry]) => {
      nearby = entry.isIntersecting;
      if (nearby) draw();
    },
    { rootMargin: '100px 0px' },
  ).observe(root);
  new ResizeObserver(measure).observe(root);
  addEventListener('scroll', requestDraw, { passive: true });
  addEventListener('resize', measure, { passive: true });
  motion.addEventListener('change', measure);
  measure();
}

export function initButtonMaterials() {
  let frame = 0;
  let active: HTMLElement | null = null;
  let x = 0;
  let y = 0;
  document.querySelectorAll<HTMLElement>('.action').forEach((action) => {
    action.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch') return;
      active = action;
      x = event.clientX;
      y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!active?.isConnected) return;
        const rect = active.getBoundingClientRect();
        active.style.setProperty('--action-x', `${x - rect.left}px`);
        active.style.setProperty('--action-y', `${y - rect.top}px`);
      });
    });
  });
}

/** Use the existing underline to keep orientation while reading long sections. */
export function initSectionNavigation() {
  const links = [...document.querySelectorAll<HTMLAnchorElement>('.nav-links a[href^="#"]')];
  const visible = new Set<string>();
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visible.add(entry.target.id);
        else visible.delete(entry.target.id);
      });
      const active = links.find((link) => visible.has(link.hash.slice(1)));
      links.forEach((link) => {
        if (link === active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    },
    { rootMargin: '-20% 0px -65% 0px' },
  );
  links.forEach((link) => {
    const section = document.getElementById(link.hash.slice(1));
    if (section) observer.observe(section);
  });
}
