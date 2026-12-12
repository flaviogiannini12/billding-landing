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
          const serviceTitle = scene.querySelector<HTMLElement>('h2')!;
          const heading = press.querySelector<HTMLElement>('.section-heading')!;
          const logos = [...press.querySelectorAll<HTMLAnchorElement>('.press-logo-wall > a')];
          const reading = gsap.timeline({
            scrollTrigger: {
              trigger: scene,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.65,
              invalidateOnRefresh: true,
            },
          });
          gsap.set(ink, { yPercent: 115, rotateX: 12, opacity: 0, transformOrigin: '50% 100%' });
          ink.forEach((word, index) => {
            const at = index * 0.33;
            reading
              .to(
                word,
                { yPercent: 0, rotateX: 0, opacity: 1, duration: 0.14, ease: 'power3.out' },
                at,
              )
              .to(
                word,
                { yPercent: -115, rotateX: -8, opacity: 0, duration: 0.08, ease: 'power2.in' },
                index === 2 ? 0.9 : at + 0.25,
              );
          });
          reading
            .to(serviceTitle, { y: -18, opacity: 0, duration: 0.1, ease: 'power2.in' }, 0.9)
            .to({}, { duration: 0.01 }, 0.99);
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
