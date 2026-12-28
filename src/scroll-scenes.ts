/** The Italy image expands with the document scroll; the page never captures the wheel. */
export function initItalyScene() {
  const section = document.querySelector<HTMLElement>('.italy-cta');
  if (!section) return;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(min-width: 1024px)');
  let queued = false;
  let inView = false;
  let focusWithin = false;

  const clamp = (value: number) => Math.max(0, Math.min(1, value));
  const smooth = (value: number) => value * value * (3 - 2 * value);

  const draw = () => {
    queued = false;
    const enabled = desktop.matches && !motion.matches;
    section.classList.toggle('is-scroll-ready', enabled);
    if (!enabled) return;

    const rect = section.getBoundingClientRect();
    const distance = Math.max(1, rect.height - innerHeight);
    const progress = clamp(-rect.top / distance);
    const expand = focusWithin ? 1 : smooth(clamp(progress / 0.62));
    const text = focusWithin ? 1 : smooth(clamp((progress - 0.32) / 0.35));
    section.classList.toggle('is-cta-ready', text > 0.95);
    section.style.setProperty('--italy-inset-x', `${(1 - expand) * 5}%`);
    section.style.setProperty('--italy-inset-y', `${(1 - expand) * 5}%`);
    section.style.setProperty('--italy-radius', `${(1 - expand) * 32}px`);
    section.style.setProperty('--italy-image-scale', '1');
    section.style.setProperty('--italy-text', text.toFixed(3));
    section.style.setProperty('--italy-text-y', `${(1 - text) * 28}px`);
    section.style.setProperty('--italy-shade', `${0.12 + text * 0.76}`);
    section.style.setProperty('--italy-cue', `${1 - clamp(progress / 0.2)}`);
  };

  const requestDraw = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(draw);
  };

  // Only measure on scroll while this scene is near the viewport.
  new IntersectionObserver(
    ([entry]) => {
      inView = entry.isIntersecting;
      requestDraw();
    },
    { rootMargin: '100px 0px' },
  ).observe(section);

  addEventListener(
    'scroll',
    () => {
      if (inView) requestDraw();
    },
    { passive: true },
  );
  addEventListener('resize', requestDraw, { passive: true });
  motion.addEventListener('change', requestDraw);
  desktop.addEventListener('change', requestDraw);
  // Keyboard navigation can reveal and operate the CTA before the scroll animation ends.
  section.addEventListener('focusin', (event) => {
    if (!desktop.matches || motion.matches) return;
    focusWithin = true;
    const control = event.target as HTMLElement;
    const rect = control.getBoundingClientRect();
    if (rect.top < 100 || rect.bottom > innerHeight) {
      // Native focus scrolling can miss a control inside a pinned frame.
      const sceneTop = section.getBoundingClientRect().top + scrollY;
      const revealAt = Math.max(0, section.offsetHeight - innerHeight) * 0.75;
      scrollTo({ top: sceneTop + revealAt, behavior: 'instant' });
    }
    draw();
  });
  section.addEventListener('focusout', (event) => {
    if (!section.contains(event.relatedTarget as Node | null)) {
      focusWithin = false;
      requestDraw();
    }
  });
  draw();
}

/** Animate the illustrative graphics on entry, keeping every price steady. */
export function initProductDemos() {
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.35) continue;
        entry.target.classList.add('is-demo-active');
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.35 },
  );
  document.querySelectorAll('.product-demo, .monitor-card.monitor-usp').forEach((demo) => {
    demo.classList.add('is-demo-observed');
    observer.observe(demo);
  });
}
