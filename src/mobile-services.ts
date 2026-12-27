import { compactMobileMedia } from './media';
import type { Audience } from './content/pages';

export function initMobileServices(audience: Audience) {
  if (audience !== 'private') return;
  const section = document.querySelector<HTMLElement>('#impatto');
  const board = section?.querySelector<HTMLElement>('.service-wordboard');
  if (section && board) initMobileServiceWheel(section, board);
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
  const row = document.createElement('div');
  row.className = 'mobile-hero-service-row';
  const mount = () => {
    if (compact.matches && !row.isConnected) {
      heading.before(row);
      row.append(heading, wheel);
    } else if (!compact.matches && row.isConnected) {
      row.before(heading);
      row.remove();
    }
    section.classList.toggle('has-mobile-service-wheel', compact.matches);
  };
  compact.addEventListener('change', mount);
  mount();
  if (typeof track.animate !== 'function') return;

  const step = 100 / track.childElementCount;
  const position = (index: number) => `translateY(${-index * step}%)`;
  const stepDuration = 1500;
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
