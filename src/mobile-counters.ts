import { compactMobileMedia } from './media';
import type { Audience } from './content/pages';
import { button, onboarding } from './ui';

/** One horizontal band, counted once on entry and retained when scrolling back. */
export function initMobileCounters(audience: Audience) {
  const hero = document.querySelector<HTMLElement>('.hero');
  if (!hero) return;
  const compact = matchMedia(compactMobileMedia);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const integers = new Intl.NumberFormat('it-IT');
  const millions = new Intl.NumberFormat('it-IT', { maximumFractionDigits: 1 });
  const metrics = [
    {
      value: 250000,
      label: 'Bollette analizzate',
      readable: '250.000',
      format: (n: number) => integers.format(Math.round(n)),
    },
    {
      value: 30000,
      label: 'Aziende che usano Billding',
      readable: '30.000',
      format: (n: number) => integers.format(Math.round(n)),
    },
    {
      value: 3000000,
      label: 'Risparmiati dagli italiani',
      readable: '3 milioni di euro',
      format: (n: number) => millions.format(n / 1000000) + 'M €',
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
          '<div class="mobile-metric" data-counting="waiting"><dt>' +
          metric.label +
          '</dt><dd><span class="mobile-counter-value" data-counter="' +
          i +
          '" aria-hidden="true">' +
          metric.format(metric.value) +
          '</span><span class="mobile-counter-sr">' +
          metric.readable +
          '</span></dd></div>',
      )
      .join('') +
    '</dl><div class="mobile-counter-action">' +
    button(
      audience === 'private' ? 'Inizia ora, è gratis' : 'Analizza la bolletta',
      onboarding(audience, 'mobile-numeri'),
    ) +
    '</div></div>';
  const rows = [...section.querySelectorAll<HTMLElement>('.mobile-metric')];
  const numbers = [...section.querySelectorAll<HTMLElement>('[data-counter]')];
  if (!reduced.matches)
    numbers.forEach((number, i) => {
      number.textContent = metrics[i].format(0);
    });
  const frames = [0, 0, 0];
  const played = [false, false, false];
  const countDuration = 2800;
  let lastScroll = scrollY;
  let hasScrolled = scrollY > 8;
  let checkFrame = 0;
  const finish = (i: number) => {
    cancelAnimationFrame(frames[i]);
    frames[i] = 0;
    numbers[i].textContent = metrics[i].format(metrics[i].value);
    rows[i].dataset.counting = 'complete';
  };
  const start = (i: number) => {
    if (
      played[i] ||
      !compact.matches ||
      (!hasScrolled && !reduced.matches) ||
      document.querySelector<HTMLDialogElement>('#mobile-navigation')?.open
    )
      return;
    played[i] = true;
    if (reduced.matches) {
      finish(i);
      return;
    }
    numbers[i].textContent = metrics[i].format(0);
    rows[i].dataset.counting = 'running';
    const began = performance.now();
    const tick = (now: number) => {
      const progress = Math.max(0, Math.min(1, (now - began) / countDuration));
      // Linear to two thirds, then a cubic tail with matching velocity at the join.
      // The final third takes 60% of the time and comes to rest with zero velocity.
      const ratio = progress < 0.4 ? progress * (5 / 3) : 1 - (1 / 3) * ((1 - progress) / 0.6) ** 3;
      const value = metrics[i].value * ratio;
      const step = i === 2 ? 100000 : 1;
      numbers[i].textContent = metrics[i].format(
        progress < 1 ? Math.min(metrics[i].value - step, Math.floor(value / step) * step) : value,
      );
      if (progress === 1 || document.visibilityState === 'hidden') finish(i);
      else frames[i] = requestAnimationFrame(tick);
    };
    frames[i] = requestAnimationFrame(tick);
  };
  const check = () => {
    checkFrame = 0;
    if (
      !compact.matches ||
      !section.isConnected ||
      document.querySelector<HTMLDialogElement>('#mobile-navigation')?.open
    )
      return;
    rows.forEach((row, i) => {
      const rect = row.getBoundingClientRect();
      if (rect.top < innerHeight * 0.72 && rect.bottom > 0) start(i);
    });
  };
  const schedule = () => {
    if (!checkFrame && !played.every(Boolean)) checkFrame = requestAnimationFrame(check);
  };
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) start(rows.indexOf(entry.target as HTMLElement));
      });
    },
    { threshold: 0.45, rootMargin: '0px 0px -20% 0px' },
  );
  const sync = () => {
    observer.disconnect();
    if (compact.matches) {
      (document.querySelector('#impatto') || hero).after(section);
      rows.forEach((row) => observer.observe(row));
      schedule();
    } else {
      section.remove();
      frames.forEach((frame, i) => {
        if (frame) finish(i);
      });
    }
  };
  compact.addEventListener('change', sync);
  reduced.addEventListener('change', () => {
    if (reduced.matches) {
      metrics.forEach((_, i) => {
        played[i] = true;
        finish(i);
      });
    }
  });
  document.querySelector('#mobile-navigation')?.addEventListener('close', schedule);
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
    metrics.forEach((_, i) => {
      played[i] = true;
      finish(i);
    });
    observer.disconnect();
    cancelAnimationFrame(checkFrame);
    checkFrame = 0;
  });
  addEventListener('pageshow', (event) => {
    if (event.persisted) sync();
  });
  sync();
}
