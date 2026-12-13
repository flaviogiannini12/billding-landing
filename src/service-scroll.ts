const seenKey = 'billding-service-reading-complete-v1';
let completedInMemory = false;
const hasCompleted = () => {
  try {
    return completedInMemory || localStorage.getItem(seenKey) === '1';
  } catch {
    return completedInMemory;
  }
};

/** A first-visit reading sequence that becomes an ordinary section on completion. */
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
          press.classList.add('press-scroll-active');
          const ink = [...scene.querySelectorAll<HTMLElement>('.service-word-ink')];
          const stage = scene.querySelector<HTMLElement>('.service-scroll-stage')!;
          const heading = press.querySelector<HTMLElement>('.section-heading')!;
          const logos = [...press.querySelectorAll<HTMLAnchorElement>('.press-logo-wall > a')];
          const reading = gsap.timeline({ paused: true });
          const alreadyRead = hasCompleted();
          scene.classList.toggle('service-scroll-active', !alreadyRead);
          if (!alreadyRead)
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
          let settled = alreadyRead;
          let progress: ReturnType<typeof ScrollTrigger.create> | undefined;
          const settle = () => {
            if (settled) return;
            settled = true;
            completedInMemory = true;
            try {
              localStorage.setItem(seenKey, '1');
            } catch {
              /* Optional storage. */
            }
            const stageBounds = stage.getBoundingClientRect();
            const anchorElement =
              stageBounds.bottom > 0 && stageBounds.top < innerHeight
                ? stage
                : scene.nextElementSibling || stage;
            const anchor = anchorElement.getBoundingClientRect().top;
            progress?.kill();
            scene.classList.remove('service-scroll-active');
            const root = document.documentElement;
            const behavior = root.style.scrollBehavior;
            root.style.scrollBehavior = 'auto';
            // Preserve the words' position while removing the spent scroll area.
            scrollTo(0, scrollY + anchorElement.getBoundingClientRect().top - anchor);
            root.style.scrollBehavior = behavior;
            ScrollTrigger.refresh();
          };
          const advance = gsap.quickTo(driver, 'value', {
            duration: 0.85,
            ease: 'power3.out',
            onUpdate: () => {
              reading.progress(driver.value);
              if (reached === 1 && driver.value > 0.99999) settle();
            },
          });
          const revealFor = (value: number) => {
            if (settled) return;
            const count = Math.min(
              ink.length,
              Math.max(0, Math.floor((value - 0.025) / 0.145) + 1),
            );
            const next =
              count === ink.length
                ? 1
                : count
                  ? ((count - 1) * 0.32 + 0.28) / reading.duration()
                  : 0;
            if (next > reached) {
              reached = next;
              advance(next);
            }
          };
          if (alreadyRead) reading.progress(1);
          else
            progress = ScrollTrigger.create({
              trigger: scene,
              start: 'top top',
              end: 'bottom bottom',
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                revealFor(self.progress);
              },
              onRefresh: (self) => revealFor(self.progress),
            });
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
            progress?.kill();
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
