/** Figures are readable by default. Motion only enhances a visible desktop row. */
export function initMetricCounters() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const figures = [...document.querySelectorAll<HTMLElement>('[data-metric]')];
  const format = new Intl.NumberFormat('it-IT', { maximumFractionDigits: 0 });
  const active = new Map<HTMLElement, number>();
  const text = (el: HTMLElement, value: number) =>
    `${el.dataset.prefix || ''}${format.format(value)}${el.dataset.suffix || ''}`;
  const render = (el: HTMLElement, value: number) => {
    const formatted = text(el, value);
    if (el.querySelector('.metric-plus') && el.firstChild)
      el.firstChild.textContent = formatted.slice(0, -1);
    else el.textContent = formatted;
  };
  const complete = (el: HTMLElement) => {
    cancelAnimationFrame(active.get(el) || 0);
    active.delete(el);
    render(el, Number(el.dataset.count));
  };
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        observer.unobserve(el);
        const target = Number(el.dataset.count);
        el.setAttribute('aria-label', text(el, target));
        if (el.dataset.prefix === '€' || reduced.matches || document.hidden) return;
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / 3600);
          // Millions remain a meaningful figure while the other numbers count slowly.
          const value =
            target < 100 ? target : Math.round(target * Math.sin((progress * Math.PI) / 2));
          render(el, value);
          if (progress === 1 || document.hidden) complete(el);
          else active.set(el, requestAnimationFrame(tick));
        };
        active.set(el, requestAnimationFrame(tick));
      });
    },
    { threshold: 0.6 },
  );
  figures.forEach((el) => observer.observe(el));
  const finish = () => active.forEach((_, el) => complete(el));
  reduced.addEventListener('change', () => {
    if (reduced.matches) finish();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) finish();
  });
  addEventListener('pagehide', () => {
    observer.disconnect();
    finish();
  });
}
