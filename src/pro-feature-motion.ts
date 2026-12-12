/** Pro's benefits enter in reading order, retaining the completed lines. */
export function initProFeatureMotion() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const motions: Animation[] = [];
  const played = new WeakSet<Element>();
  const finish = () => motions.forEach((animation) => animation.finish());
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || played.has(entry.target)) return;
        played.add(entry.target);
        if (reduced.matches) return;
        const rows = [...entry.target.querySelectorAll<HTMLElement>('li')];
        rows.forEach((row, index) => {
          const animation = row.animate(
            [
              { opacity: 0, transform: 'translateY(14px)', clipPath: 'inset(100% 0 0 0)' },
              { opacity: 1, transform: 'translateY(0)', clipPath: 'inset(0 0 0 0)' },
            ],
            {
              duration: 560,
              delay: index * 230,
              easing: 'cubic-bezier(.16,1,.3,1)',
              fill: 'backwards',
            },
          );
          motions.push(animation);
        });
      });
    },
    { threshold: 0.25 },
  );
  document.querySelectorAll('[data-plan="pro"] ul').forEach((list) => observer.observe(list));
  document.querySelector('#prezzi')?.addEventListener('focusin', finish);
  reduced.addEventListener('change', () => {
    if (reduced.matches) finish();
  });
  addEventListener('pagehide', () => {
    observer.disconnect();
    finish();
  });
}
