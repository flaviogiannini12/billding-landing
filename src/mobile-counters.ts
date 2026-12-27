import { compactMobileMedia } from './media';
import type { Audience } from './content/pages';
import { button, onboarding } from './ui';

/** A visible, pausable count. Its clock only runs while the whole band can be read. */
export function initMobileCounters(audience: Audience) {
  if (audience === 'business') return;
  const hero = document.querySelector<HTMLElement>('.hero');
  if (!hero) return;
  const compact = matchMedia(compactMobileMedia);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const integers = new Intl.NumberFormat('it-IT');
  const millions = new Intl.NumberFormat('it-IT', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const metrics = [
    {
      value: 20000,
      label: 'Privati che usano Billding',
      readable: 'Più di 20.000',
      format: (n: number) => integers.format(Math.floor(n)),
    },
    {
      value: 3000000,
      label: 'Di risparmio generato',
      readable: 'Più di 3 milioni di euro',
      format: (n: number) =>
        n === 3000000 ? '€3M' : '€' + millions.format(Math.floor(n / 10000) / 100) + 'M',
    },
    {
      value: 250000,
      label: 'Bollette analizzate',
      readable: 'Più di 250.000',
      format: (n: number) => integers.format(Math.floor(n)),
    },
  ];
  const section = document.createElement('section');
  section.className = 'mobile-counters';
  section.setAttribute('aria-labelledby', 'mobile-counters-title');
  section.innerHTML =
    '<div class="container"><h2 id="mobile-counters-title" class="mobile-counter-sr">Billding in numeri</h2><dl>' +
    metrics
      .map(
        (metric, i) =>
          `<div class="mobile-metric" data-counting="waiting"><dt>${metric.label}</dt><dd><span class="mobile-counter-value" aria-hidden="true"><span data-counter="${i}">${reduced.matches ? metric.format(metric.value) : metric.format(0)}</span><b class="metric-plus">+</b></span><span class="mobile-counter-sr">${metric.readable}</span></dd></div>`,
      )
      .join('') +
    '</dl><div class="mobile-counter-action">' +
    button(
      audience === 'private' ? 'Inizia ora, è gratis' : 'Analizza la bolletta',
      onboarding(audience, 'mobile-numeri'),
    ) +
    '</div></div>';
  const band = section.querySelector<HTMLElement>('dl')!;
  const rows = [...section.querySelectorAll<HTMLElement>('.mobile-metric')];
  const numbers = [...section.querySelectorAll<HTMLElement>('[data-counter]')];
  const duration = 4400;
  let elapsed = 0;
  let lastTime = 0;
  let dwell = 0;
  let raf = 0;
  let complete = reduced.matches;
  let hasScrolled = scrollY > 8;
  let lastScroll = scrollY;
  const readable = () => {
    if (
      !compact.matches ||
      !section.isConnected ||
      document.visibilityState === 'hidden' ||
      document.querySelector<HTMLDialogElement>('#mobile-navigation')?.open
    )
      return false;
    const rect = band.getBoundingClientRect();
    return rect.top >= 84 && rect.bottom <= innerHeight * 0.84;
  };
  const render = (ratio: number) =>
    numbers.forEach((number, i) => {
      number.textContent = metrics[i].format(
        ratio === 1 ? metrics[i].value : Math.min(metrics[i].value - 1, metrics[i].value * ratio),
      );
    });
  const finish = () => {
    complete = true;
    cancelAnimationFrame(raf);
    raf = 0;
    render(1);
    rows.forEach((row) => {
      row.dataset.counting = 'complete';
    });
  };
  const tick = (now: number) => {
    raf = 0;
    if (complete || !readable()) {
      lastTime = dwell = 0;
      return;
    }
    if (!lastTime) lastTime = now;
    const dt = Math.min(64, now - lastTime);
    lastTime = now;
    dwell += dt;
    if (dwell >= 220) {
      elapsed += dt;
      rows.forEach((row) => {
        row.dataset.counting = 'running';
      });
      const p = Math.min(1, elapsed / duration);
      // A brisk linear start, then a long cubic deceleration with continuous velocity.
      const ratio = p < 0.4 ? p * (5 / 3) : 1 - (1 / 3) * ((1 - p) / 0.6) ** 3;
      render(ratio);
      if (p === 1) {
        finish();
        return;
      }
    }
    raf = requestAnimationFrame(tick);
  };
  const schedule = () => {
    if (!complete && hasScrolled && !raf && readable()) raf = requestAnimationFrame(tick);
  };
  const observer = new IntersectionObserver(schedule, {
    threshold: [0, 0.5, 1],
    rootMargin: '0px 0px -16% 0px',
  });
  const sync = () => {
    observer.disconnect();
    cancelAnimationFrame(raf);
    raf = lastTime = dwell = 0;
    if (compact.matches) {
      (document.querySelector('#impatto') || hero).after(section);
      observer.observe(band);
      if (reduced.matches) finish();
      else schedule();
    } else section.remove();
  };
  compact.addEventListener('change', sync);
  reduced.addEventListener('change', () => {
    if (reduced.matches) finish();
  });
  document.querySelector('#mobile-navigation')?.addEventListener('close', schedule);
  document.addEventListener('visibilitychange', schedule);
  addEventListener(
    'scroll',
    () => {
      if (scrollY > lastScroll && scrollY > 8) hasScrolled = true;
      lastScroll = scrollY;
      schedule();
    },
    { passive: true },
  );
  addEventListener('resize', schedule, { passive: true });
  document.fonts.ready.then(schedule);
  addEventListener('pagehide', () => {
    cancelAnimationFrame(raf);
    raf = lastTime = dwell = 0;
    observer.disconnect();
  });
  addEventListener('pageshow', (event) => {
    if (event.persisted) sync();
  });
  sync();
}
