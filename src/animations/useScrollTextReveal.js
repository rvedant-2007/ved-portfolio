import { useEffect } from 'react';
import { gsap, ScrollTrigger, SplitText } from './gsapConfig';

/**
 * Scroll-driven word color reveal (Marcus Lorenzet inspired).
 * Progressively transitions each word from a readable muted color to the full
 * primary text color, synchronized with scroll via ScrollTrigger scrub.
 * Reverses smoothly when scrolling upward.
 */
export function useScrollWordReveal(
  scopeRef,
  selector,
  {
    fromColor = '#A3A096',
    toColor = '#292B28',
    start = 'top 84%',
    end = 'bottom 58%',
  } = {}
) {
  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    const mm = gsap.matchMedia();
    let cancelled = false;
    const splits = [];
    const triggers = [];

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const setup = () => {
        if (cancelled) return;
        const elements = scope.querySelectorAll(selector);

        elements.forEach((el) => {
          const split = SplitText.create(el, {
            type: 'words',
            wordsClass: 'scroll-reveal-word',
          });
          splits.push(split);

          gsap.set(split.words, { color: fromColor });

          const tween = gsap.to(split.words, {
            color: toColor,
            ease: 'none',
            stagger: 0.08,
            scrollTrigger: {
              trigger: el,
              start,
              end,
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          });

          if (tween.scrollTrigger) {
            triggers.push(tween.scrollTrigger);
          }
        });

        ScrollTrigger.refresh();
      };

      if (document.fonts?.ready) {
        document.fonts.ready.then(setup);
      } else {
        setup();
      }
    });

    return () => {
      cancelled = true;
      triggers.forEach((st) => st.kill());
      splits.forEach((split) => split.revert());
      mm.revert();
    };
  }, [scopeRef, selector, fromColor, toColor, start, end]);
}
