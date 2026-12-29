import { useRef } from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../animations/gsapConfig';
import MagneticButton from '../components/MagneticButton';
import { siteConfig } from '../config/siteConfig';

export default function Hero({ ready = true }) {
  const sectionRef = useRef(null);
  const hasPlayedRef = useRef(false);

  useGSAP(
    () => {
      if (!ready || hasPlayedRef.current) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        hasPlayedRef.current = true;

        const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

        tl.fromTo(
          '.hero-availability, .hero-intro',
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, stagger: 0.08 }
        )
          .fromTo(
            '.hero-line-inner',
            { yPercent: 112 },
            {
              yPercent: 0,
              duration: 0.95,
              stagger: 0.12,
              ease: 'power4.out',
            },
            '-=0.35'
          )
          .fromTo(
            '.hero-copy',
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7 },
            '-=0.52'
          )
          .fromTo(
            '.hero-cta-item',
            { y: 16, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, stagger: 0.09 },
            '-=0.45'
          )
          .fromTo(
            '.hero-meta',
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.55, stagger: 0.06 },
            '-=0.38'
          );
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [ready] }
  );

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between bg-bg pt-8 pb-24 sm:pt-10 sm:pb-28"
    >
      {/* Subtle architectural edge frame — quiet editorial framing, zero clutter */}
      <div
        className="pointer-events-none absolute inset-x-[clamp(1rem,3vw,2.5rem)] top-5 bottom-22 hidden border-x border-t border-rule/55 md:block"
        aria-hidden="true"
      />

      {/* Minimal top corner index markers */}
      <div className="site-container relative z-10 flex items-center justify-between text-xs font-medium text-muted">
        <span className="hero-meta font-semibold tracking-tight text-ink">
          {siteConfig.preferredName}
          <span className="text-accent">.</span>
        </span>
        <span
          className="hero-availability inline-flex items-center gap-2 tracking-wide"
          style={ready ? undefined : { opacity: 0 }}
        >
          <span className="availability-dot" aria-hidden="true" />
          <span>{siteConfig.availabilityText}</span>
        </span>
      </div>

      {/* Centered typography-driven composition */}
      <div className="site-container relative z-10 my-auto flex flex-col items-center py-8 text-center md:py-10">
        <p
          className="hero-intro mb-5 text-sm font-medium tracking-[-0.01em] text-muted md:mb-6 md:text-base"
          style={ready ? undefined : { opacity: 0 }}
        >
          Hey, I&apos;m {siteConfig.fullName}.
        </p>

        <h1 className="max-w-[16ch] text-[clamp(3.1rem,9vw,8.75rem)] font-semibold leading-[0.96] tracking-[-0.044em] text-ink sm:max-w-none">
          <span className="line-mask">
            <span
              className="line-mask-inner hero-line-inner"
              style={ready ? undefined : { transform: 'translateY(112%)' }}
            >
              Good websites.
            </span>
          </span>
          <span className="line-mask">
            <span
              className="line-mask-inner hero-line-inner"
              style={ready ? undefined : { transform: 'translateY(112%)' }}
            >
              Better experiences.
            </span>
          </span>
        </h1>

        <p
          className="hero-copy mt-7 max-w-[54ch] text-base leading-[1.65] text-muted md:mt-9 md:text-lg"
          style={ready ? undefined : { opacity: 0 }}
        >
          Independent frontend developer building thoughtful, interactive websites for businesses,
          brands and people.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-6 md:mt-11">
          <div className="hero-cta-item" style={ready ? undefined : { opacity: 0 }}>
            <MagneticButton
              href="#contact"
              className="rounded-[4px] bg-ink px-7 py-3.5 text-sm font-medium text-bg transition-colors duration-200 hover:bg-accent-text"
              icon={<ArrowRight size={16} strokeWidth={1.75} />}
            >
              Let&apos;s work together
            </MagneticButton>
          </div>

          <a
            href="#work"
            className="hero-cta-item editorial-link-underline group text-sm font-medium text-ink"
            style={ready ? undefined : { opacity: 0 }}
          >
            <span>Explore my work</span>
            <ArrowDownRight
              size={15}
              strokeWidth={1.75}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>

      {/* Bottom metadata row above floating dock */}
      <div className="site-container relative z-10">
        <div className="grid grid-cols-1 items-end gap-3 border-t border-rule pt-4 text-xs font-medium text-muted sm:grid-cols-3">
          <p
            className="hero-meta text-center sm:text-left"
            style={ready ? undefined : { opacity: 0 }}
          >
            Based in {siteConfig.location}
          </p>

          <div
            className="hero-meta hidden flex-col items-center gap-2 sm:flex"
            aria-hidden="true"
            style={ready ? undefined : { opacity: 0 }}
          >
            <span className="scroll-indicator-line" />
          </div>

          <p
            className="hero-meta text-center sm:text-right"
            style={ready ? undefined : { opacity: 0 }}
          >
            Design · Development · Interaction
          </p>
        </div>
      </div>
    </section>
  );
}
