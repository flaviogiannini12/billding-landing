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

/** Animate each visible example once, preserving its final values and accessible label. */
export function initProductDemos() {
  if (!('IntersectionObserver' in window)) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const formatter = new Intl.NumberFormat('it-IT');
  const pending = new Set<() => void>();
  const duration = 1050;

  function count(element: HTMLElement) {
    const target = Number(element.dataset.demoCount);
    const node = Array.from(element.childNodes).find(
      (child) => child.nodeType === Node.TEXT_NODE && /\d/.test(child.nodeValue || ''),
    );
    if (!node || !Number.isFinite(target)) return;
    const original = node.nodeValue || '';
    const pattern = /\d+(?:\.\d{3})*/;
    const delay = Number(element.dataset.demoDelay || 0);
    const start = performance.now() + delay;
    let frame = 0;
    const finish = () => {
      cancelAnimationFrame(frame);
      node.nodeValue = original;
      pending.delete(finish);
    };
    const draw = (time: number) => {
      if (reduced.matches || document.hidden) return finish();
      const progress = Math.max(0, Math.min(1, (time - start) / duration));
      if (progress === 1) return finish();
      const value = Math.round(target * (1 - Math.pow(1 - progress, 3)));
      node.nodeValue = original.replace(pattern, formatter.format(value));
      frame = requestAnimationFrame(draw);
    };
    pending.add(finish);
    node.nodeValue = original.replace(pattern, '0');
    frame = requestAnimationFrame(draw);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.35) continue;
        const demo = entry.target;
        demo.classList.add('is-demo-active');
        observer.unobserve(demo);
        if (!reduced.matches && !document.hidden)
          demo.querySelectorAll<HTMLElement>('[data-demo-count]').forEach(count);
      }
    },
    { threshold: 0.35 },
  );
  document.querySelectorAll('.product-demo, .monitor-card.monitor-usp').forEach((demo) => {
    demo.classList.add('is-demo-observed');
    observer.observe(demo);
  });
  const finishAll = () => [...pending].forEach((finish) => finish());
  reduced.addEventListener('change', () => {
    if (reduced.matches) finishAll();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) finishAll();
  });
  addEventListener('pagehide', finishAll);
}
