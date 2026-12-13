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
          gsap.set(ink, {
            y: 12,
            clipPath: 'inset(0% 100% 0% 0%)',
            transformOrigin: '0 50%',
          });
          ink.forEach((word, index) =>
            reading.to(
              word,
              {
                y: 0,
                clipPath: 'inset(0% 0% 0% 0%)',
                duration: 0.28,
                ease: 'power3.out',
              },
              index * 0.32,
            ),
          );
          const driver = { value: 0 };
          let reached = 0;
          const advance = gsap.quickTo(driver, 'value', {
            duration: 0.85,
            ease: 'power3.out',
            onUpdate: () => reading.progress(driver.value),
          });
          const revealFor = (value: number) => {
            const count = Math.min(
              ink.length,
              Math.max(0, Math.floor((value - 0.025) / 0.145) + 1),
            );
            const next = count ? ((count - 1) * 0.32 + 0.28) / reading.duration() : 0;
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
            onRefresh: (self) => revealFor(self.progress),
          });
          // Keep completed words while reversing inside the composition. Observe
          // its content rather than the tall scroll area, so returning to the
          // hero resets the sequence even if blank section padding is in view.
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
          visibility.observe(scene.querySelector('.service-scroll-stage')!);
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
