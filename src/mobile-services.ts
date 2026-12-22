import { compactMobileMedia } from './media';
import type { Audience } from './content/pages';

export function initMobileServices(audience: Audience) {
  const section = document.querySelector<HTMLElement>('#impatto');
  const board = section?.querySelector<HTMLElement>('.service-wordboard');
  if (!section || !board) return;
  if (audience === 'private') {
    initMobileServiceWheel(section, board);
    return;
  }

  const originalLines = [...board.children];
  const originalGroups = originalLines.map((line) => [...line.children]);
  const words = [...section.querySelectorAll<HTMLElement>('.service-word')];
  const ink = words.map((word) => word.querySelector<HTMLElement>('.service-word-ink')!);
  const delayedInk = ink.slice(2);
  const pairs = [0, 2, 4].map((start) => {
    const pair = document.createElement('div');
    pair.className = 'mobile-service-pair';
    pair.setAttribute('role', 'presentation');
    return { pair, items: words.slice(start, start + 2) };
  });
  const compact = matchMedia(compactMobileMedia);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let mounted = false;
  let active = false;
  let current = 0;
  let target = 0;
  let raf = 0;
  let previousTime = 0;
  const clamp = (n: number) => Math.max(0, Math.min(1, n));
  const clear = () =>
    ink.forEach((word) => {
      word.style.removeProperty('transform');
      word.style.removeProperty('opacity');
    });
  const fitPairs = () => {
    if (!mounted) return;
    const available = board.clientWidth * 0.98;
    pairs.forEach(({ pair }) => {
      pair.style.fontSize = '64px';
    });
    const sizes = pairs.map(({ pair }) =>
      Math.min(84, (64 * available) / Math.max(1, pair.getBoundingClientRect().width)),
    );
    pairs.forEach(({ pair }, i) => {
      pair.style.fontSize = `${sizes[i]}px`;
    });
  };
  const measure = () => {
    const start = innerHeight * 0.83;
    const distance = Math.min(380, innerHeight * 0.46);
    target = clamp((start - section.getBoundingClientRect().top) / distance);
  };
  const paint = () =>
    delayedInk.forEach((word, i) => {
      const local = clamp((current - i * 0.15) / 0.48);
      const eased = local * local * (3 - 2 * local);
      word.style.transform = `translateY(${(1 - eased) * 22}px)`;
      word.style.opacity = String(eased);
    });
  const draw = (now: number) => {
    raf = 0;
    if (!active || document.querySelector<HTMLDialogElement>('#mobile-navigation')?.open) return;
    const dt = previousTime ? Math.min(64, now - previousTime) : 16;
    previousTime = now;
    current += (target - current) * (1 - Math.exp(-dt / 110));
    if (Math.abs(target - current) < 0.0001) current = target;
    paint();
    if (current !== target) raf = requestAnimationFrame(draw);
    else previousTime = 0;
  };
  const schedule = () => {
    if (!active) return;
    measure();
    if (!raf) raf = requestAnimationFrame(draw);
  };
  const sync = () => {
    const wasActive = active;
    cancelAnimationFrame(raf);
    raf = previousTime = 0;
    if (compact.matches && !mounted) {
      pairs.forEach(({ pair, items }) => {
        pair.append(...items);
      });
      board.replaceChildren(...pairs.map(({ pair }) => pair));
      mounted = true;
    } else if (!compact.matches && mounted) {
      originalLines.forEach((line, i) => line.replaceChildren(...originalGroups[i]));
      board.replaceChildren(...originalLines);
      mounted = false;
    }
    active = compact.matches && !reduced.matches && innerHeight >= 600;
    section.classList.toggle('mobile-services-active', active);
    fitPairs();
    if (active) {
      measure();
      if (!wasActive) current = target;
      paint();
      schedule();
    } else if (wasActive || compact.matches) clear();
  };
  compact.addEventListener('change', sync);
  reduced.addEventListener('change', sync);
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', sync, { passive: true });
  document.fonts.ready.then(() => {
    fitPairs();
    schedule();
  });
  document.querySelector('#mobile-navigation')?.addEventListener('close', schedule);
  addEventListener('pagehide', () => cancelAnimationFrame(raf));
  addEventListener('pageshow', sync);
  sync();
}

function initMobileServiceWheel(section: HTMLElement, board: HTMLElement) {
  const heading = document.querySelector<HTMLElement>('#hero-title');
  const services = [...board.querySelectorAll('.service-word')]
    .map((word) => word.getAttribute('aria-label'))
    .filter((label): label is string => Boolean(label));
  if (!heading || services.length < 2) return;

  const wheel = document.createElement('div');
  wheel.className = 'mobile-service-wheel';
  wheel.innerHTML = `
    <ul class="mobile-service-wheel-list" aria-label="Servizi Billding" role="list"></ul>
    <button type="button" class="mobile-service-wheel-window"
      aria-label="Pausa rotazione servizi" aria-pressed="false">
      <span class="mobile-service-wheel-mask" aria-hidden="true">
        <span class="mobile-service-wheel-track"></span>
      </span>
    </button>`;
  const list = wheel.querySelector('.mobile-service-wheel-list')!;
  const track = wheel.querySelector<HTMLElement>('.mobile-service-wheel-track')!;
  const toggle = wheel.querySelector<HTMLButtonElement>('.mobile-service-wheel-window')!;
  for (const label of services) {
    const item = document.createElement('li');
    item.textContent = label;
    list.append(item);
  }
  // Repeat the neighboring words at both ends so the loop joins on the same frame.
  for (const label of [services.at(-1), ...services, ...services.slice(0, 2)]) {
    const row = document.createElement('span');
    row.textContent = label ?? '';
    track.append(row);
  }

  const compact = matchMedia(compactMobileMedia);
  const mount = () => {
    if (compact.matches) heading.after(wheel);
    else wheel.remove();
    section.classList.toggle('has-mobile-service-wheel', compact.matches);
  };
  compact.addEventListener('change', mount);
  mount();
  if (typeof track.animate !== 'function') return;

  const step = 100 / track.childElementCount;
  const position = (index: number) => `translateY(${-index * step}%)`;
  const stepDuration = 1600;
  const transitionDuration = 420;
  const holdFraction = 1 - transitionDuration / stepDuration;
  const rotation = track.animate(
    [
      ...services.flatMap((_, index) => [
        { offset: index / services.length, transform: position(index) },
        {
          offset: (index + holdFraction) / services.length,
          transform: position(index),
          easing: 'ease-in-out',
        },
      ]),
      { offset: 1, transform: position(services.length) },
    ],
    { duration: services.length * stepDuration, iterations: Infinity },
  );
  rotation.pause();
  wheel.classList.add('has-rotation');

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  let paused = false;
  const syncPlayback = () => {
    if (compact.matches && visible && !paused && !reduced.matches && !document.hidden)
      rotation.play();
    else rotation.pause();
  };
  new IntersectionObserver(
    ([entry]) => {
      visible = entry.intersectionRatio >= 0.25;
      syncPlayback();
    },
    { threshold: 0.25 },
  ).observe(wheel);
  toggle.addEventListener('click', () => {
    paused = !paused;
    toggle.setAttribute('aria-pressed', String(paused));
    syncPlayback();
  });
  compact.addEventListener('change', syncPlayback);
  reduced.addEventListener('change', syncPlayback);
  document.addEventListener('visibilitychange', syncPlayback);
}
