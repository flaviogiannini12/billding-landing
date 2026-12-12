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
          const reading = gsap.timeline({
            scrollTrigger: {
              trigger: scene,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.35,
              invalidateOnRefresh: true,
            },
          });
          ink.forEach((word, index) =>
            reading.fromTo(
              word,
              { y: 24, clipPath: 'inset(100% 0 0 0)' },
              { y: 0, clipPath: 'inset(0% 0 0 0)', duration: 0.2, ease: 'power2.out' },
              index * 0.27,
            ),
          );
          reading.to({}, { duration: 0.18 });
          const editorial = gsap
            .timeline({
              scrollTrigger: {
                trigger: press,
                start: 'top 85%',
                end: 'bottom 75%',
                scrub: 0.3,
                invalidateOnRefresh: true,
              },
            })
            .fromTo(
              heading,
              { y: 30, opacity: 0.2 },
              { y: 0, opacity: 1, duration: 0.3, ease: 'none' },
            )
            .fromTo(
              logos,
              { y: 32, opacity: 0, clipPath: 'inset(100% 0 0 0)' },
              {
                y: 0,
                opacity: 1,
                clipPath: 'inset(0% 0 0 0)',
                duration: 0.35,
                stagger: 0.13,
                ease: 'power2.out',
              },
              0.18,
            );
          const revealLinks = () => {
            editorial.scrollTrigger?.disable(false);
            editorial.progress(1);
          };
          press.addEventListener('focusin', revealLinks);
          ScrollTrigger.refresh();
          return () => {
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
