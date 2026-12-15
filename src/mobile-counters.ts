import { compactMobileMedia } from './media';
import type { Audience } from './content/pages';
import { button, onboarding } from './ui';

/** A vertical editorial sequence. Each figure rises and counts when reached by scrolling. */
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
  const labels = [...section.querySelectorAll<HTMLElement>('dt')];
  const frames = [0, 0, 0];
  const played = [false, false, false];
  const motions: Animation[][] = metrics.map(() => []);
  const countDuration = 3600;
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
    const easing = getComputedStyle(section).getPropertyValue('--ease').trim();
    rows[i].dataset.counting = 'running';
    motions[i] = [
      numbers[i].animate(
        [
          { transform: 'translateY(110%)', opacity: 0 },
          { transform: 'translateY(0)', opacity: 1 },
        ],
        { duration: 800, easing },
      ),
      labels[i].animate(
        [
          { transform: 'translateY(8px)', opacity: 0 },
          { transform: 'translateY(0)', opacity: 1 },
        ],
        { duration: 500, delay: 160, easing, fill: 'backwards' },
      ),
    ];
    const began = performance.now() + 120;
    const tick = (now: number) => {
      const progress = Math.max(0, Math.min(1, (now - began) / countDuration));
      // sine.out: a gradual count with a gentle deceleration over 3.6 seconds.
      numbers[i].textContent = metrics[i].format(
        metrics[i].value * Math.sin((progress * Math.PI) / 2),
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
      motions.flat().forEach((motion) => motion.cancel());
    }
  };
  compact.addEventListener('change', sync);
  reduced.addEventListener('change', () => {
    if (reduced.matches) {
      metrics.forEach((_, i) => {
        played[i] = true;
        finish(i);
        motions[i].forEach((motion) => motion.cancel());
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
    motions.flat().forEach((motion) => motion.cancel());
    observer.disconnect();
    cancelAnimationFrame(checkFrame);
    checkFrame = 0;
  });
  addEventListener('pageshow', (event) => {
    if (event.persisted) sync();
  });
  sync();
}
