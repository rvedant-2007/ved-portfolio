import { useRef } from 'react';
import { useScrollWordReveal } from '../animations/useScrollTextReveal';
import { siteConfig } from '../config/siteConfig';

export default function AboutStatement() {
  const sectionRef = useRef(null);

  // Smooth scroll-driven word opacity reveal (preserves terracotta accent words)
  useScrollWordReveal(sectionRef, '.statement-reveal-text', {
    fromOpacity: 0.24,
    toOpacity: 1,
    start: 'top 82%',
    end: 'bottom 62%',
  });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-rule bg-bg py-24 md:py-32 lg:py-36"
      aria-labelledby="about-statement-heading"
    >
      <div className="site-container">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
          About
        </p>

        {/* Large editorial statement matching reference screenshot 2 */}
        <h2
          id="about-statement-heading"
          className="statement-reveal-text max-w-[26ch] text-[clamp(2rem,4.6vw,3.95rem)] font-semibold leading-[1.16] tracking-[-0.03em] text-ink"
        >
          I&apos;m {siteConfig.preferredName}. I bring{' '}
          <span className="text-accent-text">ideas, design</span> and{' '}
          <span className="text-accent-text">code</span> together to build websites that feel
          natural to use. Independent frontend work for growing businesses, and clean interfaces
          for teams that care about craft.
        </h2>
      </div>
    </section>
  );
}
