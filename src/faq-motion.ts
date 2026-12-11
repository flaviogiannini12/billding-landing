type Gsap = (typeof import('gsap'))['gsap'];

/** Native disclosures stay usable before the optional motion engine has loaded. */
export function initFaqMotion() {
  const root = document.querySelector<HTMLElement>('.faq-list');
  if (!root) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const items = [...root.querySelectorAll<HTMLDetailsElement>('.faq-item')].map((detail) => ({
    detail,
    summary: detail.querySelector<HTMLElement>('summary')!,
    answer: detail.querySelector<HTMLElement>('.faq-answer')!,
    expanded: detail.open,
    animating: false,
  }));
  let engine: Gsap | undefined;
  let requested = false;
  const prepare = () => {
    if (requested || motion.matches) return;
    requested = true;
    void import('gsap')
      .then(({ gsap }) => {
        engine = gsap;
      })
      .catch(() => {
        // Loading failure leaves the native details interaction in place.
      });
  };
  const settle = (item: (typeof items)[number]) => {
    engine?.killTweensOf([item.detail, item.answer]);
    item.detail.open = item.expanded;
    item.detail.style.removeProperty('height');
    item.detail.style.removeProperty('overflow');
    item.answer.style.removeProperty('opacity');
    item.answer.inert = !item.expanded;
    item.animating = false;
  };
  const change = (item: (typeof items)[number], expanded: boolean) => {
    item.expanded = expanded;
    if (!engine || motion.matches) {
      settle(item);
      return;
    }
    engine.killTweensOf([item.detail, item.answer]);
    const height = item.detail.getBoundingClientRect().height;
    const wasOpen = item.detail.open;
    item.animating = true;
    item.detail.open = true;
    item.detail.style.height = 'auto';
    const naturalHeight = item.detail.getBoundingClientRect().height;
    const border = item.detail.offsetHeight - item.detail.clientHeight;
    const targetHeight = expanded
      ? naturalHeight
      : item.summary.getBoundingClientRect().height + border;
    item.detail.style.height = `${height}px`;
    item.detail.style.overflow = 'clip';
    item.answer.inert = !expanded;
    if (!wasOpen && expanded) engine.set(item.answer, { opacity: 0 });
    engine.to(item.answer, {
      opacity: expanded ? 1 : 0,
      duration: expanded ? 0.2 : 0.14,
      overwrite: true,
    });
    engine.to(item.detail, {
      height: targetHeight,
      duration: expanded ? 0.28 : 0.22,
      ease: 'power2.out',
      overwrite: true,
      onComplete: () => settle(item),
    });
  };
  items.forEach((item) => {
    item.summary.addEventListener('click', (event) => {
      if (!engine || motion.matches) {
        prepare();
        return;
      }
      event.preventDefault();
      const expanded = !item.expanded;
      if (expanded)
        items.forEach((other) => {
          if (other !== item && other.expanded) change(other, false);
        });
      change(item, expanded);
    });
    item.detail.addEventListener('toggle', () => {
      if (item.animating) return;
      item.expanded = item.detail.open;
      item.answer.inert = !item.expanded;
      if (item.expanded)
        items.forEach((other) => {
          if (other !== item && other.expanded) change(other, false);
        });
    });
  });
  const nearby = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        prepare();
        nearby.disconnect();
      }
    },
    { rootMargin: '400px' },
  );
  nearby.observe(root);
  root.addEventListener('focusin', prepare);
  motion.addEventListener('change', () => {
    items.forEach(settle);
    if (!motion.matches) prepare();
  });
  addEventListener('pagehide', () => {
    items.forEach(settle);
    nearby.disconnect();
  });
}
