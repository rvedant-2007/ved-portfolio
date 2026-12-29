import { useEffect } from 'react';
import { gsap, ScrollTrigger, SplitText } from './gsapConfig';

/**
 * Splits elements inside `scopeRef` matched by `selector` into masked lines
 * after fonts finish loading, and animates each line up once on scroll.
 *
 * Uses GSAP 3.13 SplitText `autoSplit` + `onSplit` for responsive re-splitting
 * and proper cleanup on unmount / React StrictMode double-mounts.
 */
export function useSplitLineReveal(
  scopeRef,
  selector,
  { start = 'top 85%', stagger = 0.1, duration = 0.85, ease = 'power4.out' } = {}
) {
  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    const mm = gsap.matchMedia();
    let cancelled = false;
    const instances = [];
    const triggers = [];

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const setup = () => {
        if (cancelled) return;
        const elements = scope.querySelectorAll(selector);
        elements.forEach((el) => {
          const split = SplitText.create(el, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'split-line',
            autoSplit: true,
            onSplit(self) {
              const tween = gsap.from(self.lines, {
                yPercent: 110,
                duration,
                stagger,
                ease,
                scrollTrigger: {
                  trigger: el,
                  start,
                  once: true,
                },
              });
              if (tween.scrollTrigger) {
                triggers.push(tween.scrollTrigger);
              }
              return tween;
            },
          });
          instances.push(split);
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
      instances.forEach((split) => split.revert());
      mm.revert();
    };
  }, [scopeRef, selector, start, stagger, duration, ease]);
}
