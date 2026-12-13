/** Desktop reading sequence: services first, then the original press links. */
export async function initServiceScroll() {
  const scene = document.querySelector<HTMLElement>('.service-scroll');
  const press = document.querySelector<HTMLElement>('#parlano-di-noi');
  if (!scene || !press) return;
  try {
    const [{ gsap }, { ScrollTrigger }] = await Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
    ]);
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    const setup = () =>
      media.add(
        '(min-width:1024px) and (min-height:640px) and (prefers-reduced-motion:no-preference)',
        () => {
          scene.classList.add('service-scroll-active');
          press.classList.add('press-scroll-active');
          const ink = [...scene.querySelectorAll<HTMLElement>('.service-word-ink')];
          const heading = press.querySelector<HTMLElement>('.section-heading')!;
          const logos = [...press.querySelectorAll<HTMLAnchorElement>('.press-logo-wall > a')];
          const reading = gsap.timeline({ paused: true });
          gsap.set(ink, { yPercent: 110, opacity: 0, rotate: 2, transformOrigin: '0 100%' });
          ink.forEach((word, index) =>
            reading.to(
              word,
              { yPercent: 0, opacity: 1, rotate: 0, duration: 0.28, ease: 'power3.out' },
              index * 0.32,
            ),
          );
          reading
            .fromTo(
              scene.querySelector('.service-brand-object'),
              { x: 28, y: 58, scale: 0.88, rotationY: -28, rotationZ: 16 },
              {
                x: 0,
                y: 0,
                scale: 1,
                rotationY: -12,
                rotationZ: 8,
                duration: 0.92,
                ease: 'power2.out',
              },
              0,
            )
            .to({}, { duration: 0.01 }, 0.99);
          const driver = { value: 0 };
          let reached = 0;
          const advance = gsap.quickTo(driver, 'value', {
            duration: 0.7,
            ease: 'power3.out',
            onUpdate: () => reading.progress(driver.value),
          });
          const revealFor = (value: number) => {
            const next = value >= 0.64 ? 0.99 : value >= 0.34 ? 0.6 : value >= 0.04 ? 0.28 : 0;
            if (next > reached) {
              reached = next;
              advance(next);
            }
          };
          const progress = ScrollTrigger.create({
            trigger: scene,
            start: 'top top',
            end: 'bottom bottom',
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              revealFor(self.progress);
            },
          });
          // Reversing within the chapter never hides completed words. A new visit
          // starts only after the entire section has left the viewport.
          const visibility = new IntersectionObserver(
            ([entry]) => {
              if (entry.isIntersecting) {
                revealFor(progress.progress);
              } else if (
                entry.boundingClientRect.top >= innerHeight ||
                entry.boundingClientRect.bottom <= 0
              ) {
                advance.tween.pause();
                reached = 0;
                driver.value = 0;
                reading.progress(0);
              }
            },
            { threshold: 0 },
          );
          visibility.observe(scene);
          const editorial = gsap
            .timeline({
              scrollTrigger: {
                trigger: press,
                start: 'top 85%',
                end: 'bottom 75%',
                scrub: 0.5,
                invalidateOnRefresh: true,
              },
            })
            .fromTo(
              heading,
              { y: 48, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' },
            )
            .fromTo(
              logos,
              { y: 22, opacity: 0, clipPath: 'inset(100% 0 0 0)' },
              {
                y: 0,
                opacity: 1,
                clipPath: 'inset(0% 0 0 0)',
                duration: 0.45,
                stagger: 0.07,
                ease: 'power3.out',
              },
              0.3,
            );
          const revealLinks = () => {
            editorial.scrollTrigger?.disable(false);
            editorial.progress(1);
          };
          press.addEventListener('focusin', revealLinks);
          ScrollTrigger.refresh();
          return () => {
            visibility.disconnect();
            advance.tween.kill();
            press.removeEventListener('focusin', revealLinks);
            scene.classList.remove('service-scroll-active');
            press.classList.remove('press-scroll-active');
          };
        },
      );
    setup();
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    addEventListener('pagehide', () => media.revert());
    addEventListener('pageshow', (event) => {
      if (event.persisted) setup();
    });
  } catch {
    /* All original content remains readable without the enhancement. */
  }
}
