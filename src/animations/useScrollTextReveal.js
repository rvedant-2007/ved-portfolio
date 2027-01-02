import { useEffect } from 'react';
import { gsap, ScrollTrigger, SplitText } from './gsapConfig';

/**
 * Scroll-driven word opacity reveal.
 * Preserves existing semantic text colors (including accent highlights) while
 * smoothly illuminating each word as the user scrolls through the statement.
 */
export function useScrollWordReveal(
  scopeRef,
  selector,
  {
    fromOpacity = 0.24,
    toOpacity = 1,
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

          gsap.set(split.words, { opacity: fromOpacity });

          const tween = gsap.to(split.words, {
            opacity: toOpacity,
            ease: 'none',
            stagger: 0.08,
            scrollTrigger: {
              trigger: el,
              start,
              end,
              scrub: 0.45,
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
  }, [scopeRef, selector, fromOpacity, toOpacity, start, end]);
}
