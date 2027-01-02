import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../animations/gsapConfig';
import { siteConfig } from '../config/siteConfig';

export default function Hero({ ready = true, onNavigate }) {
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
          '.hero-line-inner',
          { yPercent: 112 },
          {
            yPercent: 0,
            duration: 0.85,
            stagger: 0.1,
          }
        ).fromTo(
          '.hero-fade-in',
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.62, stagger: 0.08 },
          '-=0.42'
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
      className="warm-ambient-hero relative flex h-[100svh] min-h-[560px] flex-col justify-between overflow-hidden bg-bg pt-20 pb-6 md:pt-24 md:pb-8"
    >
      {/* Centered Hero Content — sized to fit cleanly inside 100svh without scrolling */}
      <div className="site-container my-auto flex flex-col items-center text-center">
        <p
          className="hero-fade-in mb-4 inline-flex items-center gap-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-accent-text md:mb-5"
          style={ready ? undefined : { opacity: 0 }}
        >
          <span className="availability-dot" aria-hidden="true" />
          <span>{siteConfig.availabilityText}</span>
        </p>

        <h1 className="font-display-tight text-[clamp(3.1rem,8.4vw,6.85rem)] font-bold leading-[0.9] text-ink">
          <span className="line-mask">
            <span
              className="line-mask-inner hero-line-inner"
              style={ready ? undefined : { transform: 'translateY(112%)' }}
            >
              FRONTEND DEVELOPER
            </span>
          </span>
          <span className="line-mask">
            <span
              className="line-mask-inner hero-line-inner"
              style={ready ? undefined : { transform: 'translateY(112%)' }}
            >
              CREATIVE BUILDER
            </span>
          </span>
          <span className="line-mask">
            <span
              className="line-mask-inner hero-line-inner text-accent-text"
              style={ready ? undefined : { transform: 'translateY(112%)' }}
            >
              WEB EXPERIENCES
            </span>
          </span>
        </h1>

        <p
          className="hero-fade-in mt-5 max-w-[50ch] text-[0.98rem] leading-[1.65] text-body md:mt-6 md:text-[1.08rem]"
          style={ready ? undefined : { opacity: 0 }}
        >
          Hey, I&apos;m {siteConfig.preferredName} — an independent frontend developer crafting
          fast, responsive, and dependable websites for businesses and brands.
        </p>

        <div
          className="hero-fade-in mt-7 flex flex-wrap items-center justify-center gap-5 md:mt-8"
          style={ready ? undefined : { opacity: 0 }}
        >
          <a
            href="/work"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/work', null);
            }}
            className="magnetic-btn group inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-bg transition-colors duration-200 hover:bg-accent-text"
          >
            <span className="btn-roll-mask">
              <span className="btn-roll-inner">
                <span>Explore work</span>
                <span aria-hidden="true">Explore work</span>
              </span>
            </span>
            <ArrowRight
              size={15}
              strokeWidth={2}
              className="transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/', 'contact');
            }}
            className="editorial-link-underline text-sm font-semibold text-ink"
          >
            Say hello
          </a>
        </div>
      </div>

      {/* Bottom metadata bar — stays visible inside viewport */}
      <div
        className="hero-fade-in site-container flex shrink-0 items-center justify-between border-t border-rule/70 pt-4 text-xs font-medium text-muted"
        style={ready ? undefined : { opacity: 0 }}
      >
        <a
          href={siteConfig.contact.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="editorial-link text-body hover:text-accent-text"
        >
          {siteConfig.contact.instagramHandle}
        </a>
        <span className="hidden sm:inline">{siteConfig.location}</span>
        <span>Scroll down to explore</span>
      </div>
    </section>
  );
}
