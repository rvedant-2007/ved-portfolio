import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../animations/gsapConfig';
import { useSplitLineReveal } from '../animations/useSplitReveal';
import { useScrollWordReveal } from '../animations/useScrollTextReveal';
import { siteConfig } from '../config/siteConfig';
import { approachSteps, services } from '../data/services';

export default function AboutServices() {
  const sectionRef = useRef(null);

  useSplitLineReveal(sectionRef, '.about-split-heading', {
    start: 'top 85%',
    stagger: 0.1,
    duration: 0.85,
  });

  // Scroll-driven word color reveal on the main About editorial statement
  useScrollWordReveal(sectionRef, '.about-scroll-statement', {
    fromColor: '#A3A096',
    toColor: '#292B28',
    start: 'top 84%',
    end: 'bottom 58%',
  });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Small section label subtle reveals
        gsap.utils.toArray('.about-label-reveal').forEach((el) => {
          gsap.from(el, {
            y: 12,
            opacity: 0,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          });
        });

        // Expanding divider lines
        gsap.utils.toArray('.about-divider-reveal').forEach((el) => {
          gsap.from(el, {
            scaleX: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          });
        });

        // Sequential editorial service rows
        const rows = gsap.utils.toArray('.service-row-wrap');
        rows.forEach((row, i) => {
          const divider = row.querySelector('.service-divider');
          const content = row.querySelector('.service-row-content');

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: row,
              start: 'top 88%',
              once: true,
            },
          });

          if (divider) {
            tl.from(divider, {
              scaleX: 0,
              duration: 0.72,
              ease: 'power3.out',
              delay: i * 0.04,
            });
          }

          if (content) {
            tl.from(
              content,
              {
                y: 20,
                opacity: 0,
                duration: 0.65,
                ease: 'power3.out',
              },
              '-=0.5'
            );
          }
        });

        // Approach items
        gsap.from('.approach-item', {
          y: 16,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.approach-list',
            start: 'top 88%',
            once: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-rule bg-bg py-24 md:py-32 lg:py-36"
      aria-labelledby="about-heading"
    >
      <div className="site-container">
        {/* About — asymmetric editorial 2-column composition */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="about-label-reveal text-xs font-medium uppercase tracking-[0.12em] text-muted">
              01 / About
            </p>
            <h2
              id="about-heading"
              className="about-split-heading mt-3 text-[clamp(2rem,3.4vw,2.9rem)] font-semibold leading-[1.08] tracking-[-0.028em] text-ink"
            >
              A little about me.
            </h2>

            {siteConfig.portrait.src ? (
              <figure className="mt-8 max-w-[280px] overflow-hidden rounded-[6px] bg-surface">
                <img
                  src={siteConfig.portrait.src}
                  alt={siteConfig.portrait.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover"
                />
              </figure>
            ) : (
              <p className="about-label-reveal mt-5 max-w-[26ch] text-xs leading-relaxed text-muted">
                {siteConfig.location} · {siteConfig.education.institution}
              </p>
            )}
          </div>

          <div className="lg:col-span-8">
            {/* Scroll-driven word color reveal statement */}
            <p className="about-scroll-statement max-w-[24ch] text-[clamp(1.65rem,3vw,2.65rem)] font-medium leading-[1.24] tracking-[-0.028em] text-ink sm:max-w-[26ch]">
              Hey, I&apos;m {siteConfig.fullName}, but you can call me {siteConfig.preferredName}.
              I&apos;m a freelance frontend and website developer based in {siteConfig.location}.
            </p>

            <div className="mt-8 max-w-[60ch] space-y-5 text-base leading-[1.7] text-muted md:text-[1.04rem]">
              <p>
                I enjoy building websites that feel alive without compromising usability. My work
                combines frontend development, thoughtful design and interactive animations.
              </p>
              <p>
                I&apos;m currently pursuing a {siteConfig.education.degree} at{' '}
                {siteConfig.education.institution}. I&apos;ve previously worked as a developer
                intern at {siteConfig.experience.company}, where I gained experience working on real
                business websites, including {siteConfig.experience.highlight}. I&apos;m now taking
                on independent freelance projects across Tamil Nadu and beyond for businesses,
                brands and creators who want to build something meaningful.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link-underline group text-sm font-medium text-ink"
              >
                <span>View GitHub profile</span>
                <ArrowUpRight
                  size={14}
                  strokeWidth={1.75}
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link group text-sm font-medium text-muted hover:text-ink"
              >
                <span>Instagram ({siteConfig.contact.instagramHandle})</span>
                <ArrowUpRight
                  size={14}
                  strokeWidth={1.75}
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Services — large interactive editorial rows (Khanh Nguyen inspired) */}
        <div className="mt-24 pt-14 md:mt-28 md:pt-16">
          <div className="about-divider-reveal service-divider mb-14 md:mb-16" aria-hidden="true" />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="about-label-reveal text-xs font-medium uppercase tracking-[0.12em] text-muted">
                02 / Services
              </p>
              <h2 className="about-split-heading mt-3 text-[clamp(1.75rem,2.8vw,2.4rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-ink">
                Services
              </h2>
              <p className="mt-3 max-w-[30ch] text-sm leading-relaxed text-muted">
                Clear, dependable frontend development for small businesses, startups, creators and
                digital agencies.
              </p>
            </div>

            <div className="lg:col-span-8">
              <ul className="services-editorial-list">
                {services.map((service, index) => (
                  <li key={service.number} className="service-row-wrap service-row-item">
                    {index > 0 ? (
                      <div className="relative" aria-hidden="true">
                        <div className="service-divider" />
                        <div className="service-row-divider-active absolute inset-0 h-px bg-ink" />
                      </div>
                    ) : null}
                    <div
                      className={`service-row-content grid grid-cols-1 gap-3 py-8 sm:grid-cols-12 sm:items-baseline sm:gap-6 md:py-10 ${
                        index === 0 ? 'pt-0 md:pt-0' : ''
                      }`}
                    >
                      <div className="sm:col-span-6">
                        <span className="text-xs font-medium text-accent-text tabular-nums">
                          {service.number} /
                        </span>
                        <h3 className="service-row-title mt-1.5 text-[clamp(1.5rem,2.4vw,2.15rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-ink">
                          {service.title}
                        </h3>
                      </div>
                      <p className="text-sm leading-relaxed text-muted sm:col-span-6 md:text-[0.95rem]">
                        {service.description}
                      </p>
                    </div>
                  </li>
                ))}
                <li className="service-row-wrap" aria-hidden="true">
                  <div className="service-divider" />
                </li>
              </ul>

              {/* Concise skills line */}
              <div className="mt-10 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <span className="text-xs font-medium uppercase tracking-[0.12em] text-muted">
                  Core stack
                </span>
                <p className="text-sm font-medium text-ink">
                  {siteConfig.skillsLine}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Approach */}
        <div className="mt-20 pt-12 md:mt-24">
          <div className="about-divider-reveal service-divider mb-12" aria-hidden="true" />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="about-label-reveal text-xs font-medium uppercase tracking-[0.12em] text-muted">
                03 / Approach
              </p>
              <h3 className="mt-2 text-base font-semibold tracking-tight text-ink">
                How we&apos;ll work together
              </h3>
            </div>
            <ol className="approach-list grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-8">
              {approachSteps.map((step) => (
                <li key={step.number} className="approach-item flex flex-col gap-2">
                  <span className="text-xs font-medium text-accent-text tabular-nums">
                    {step.number}
                  </span>
                  <p className="text-sm font-medium leading-relaxed text-ink">
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
