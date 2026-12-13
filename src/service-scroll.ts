let completedInMemory = false;

/** First descent per page opening, then an ordinary section for the rest of that visit. */
export async function initServiceScroll() {
  const scene = document.querySelector<HTMLElement>('.service-scroll');
  if (!scene) return;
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
          const ink = [...scene.querySelectorAll<HTMLElement>('.service-word-ink')];
          const stage = scene.querySelector<HTMLElement>('.service-scroll-stage')!;
          const reading = gsap.timeline({ paused: true });
          const initialTarget = location.hash
            ? document.getElementById(location.hash.slice(1))
            : null;
          const initialSkip =
            initialTarget &&
            Boolean(
              scene.compareDocumentPosition(initialTarget) & Node.DOCUMENT_POSITION_FOLLOWING,
            );
          const alreadyRead = completedInMemory || Boolean(initialSkip);
          if (alreadyRead) completedInMemory = true;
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
          const skipReading = (event: MouseEvent) => {
            if (
              settled ||
              event.defaultPrevented ||
              event.button ||
              event.metaKey ||
              event.ctrlKey ||
              event.shiftKey ||
              event.altKey
            )
              return;
            const link = (event.target as Element | null)?.closest<HTMLAnchorElement>(
              'a[href^="#"]',
            );
            const target = link?.hash ? document.getElementById(link.hash.slice(1)) : null;
            if (
              !target ||
              !(scene.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING)
            )
              return;
            // Finish before the browser measures an anchor below the chapter.
            // Normal scrolling still reveals every word in sequence.
            advance.tween.pause();
            driver.value = reached = 1;
            reading.progress(1);
            settle();
          };
          document.addEventListener('click', skipReading, true);
          ScrollTrigger.refresh();
          return () => {
            progress?.kill();
            advance.tween.kill();
            document.removeEventListener('click', skipReading, true);
            scene.classList.remove('service-scroll-active');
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
