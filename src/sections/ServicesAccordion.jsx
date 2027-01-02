import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../animations/gsapConfig';
import { services } from '../data/services';

export default function ServicesAccordion() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.service-accordion-row', {
          y: 20,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.service-accordion-list',
            start: 'top 86%',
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
      id="services"
      ref={sectionRef}
      className="section-rule bg-surface/45 py-24 md:py-32"
      aria-labelledby="services-heading"
    >
      <div className="site-container">
        {/* Eyebrow + bold condensed heading matching screenshot 3 */}
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
          What I do
        </p>
        <h2
          id="services-heading"
          className="font-display-tight mt-2 text-[clamp(2.8rem,6.5vw,4.75rem)] font-bold text-ink"
        >
          SERVICES
        </h2>

        {/* Accordion list matching screenshot 3 using semantic <details> */}
        <div className="service-accordion-list mt-12 border-t border-rule-strong/75 md:mt-14">
          {services.map((service, index) => (
            <details
              key={service.number}
              name="services-accordion"
              open={index === 0}
              className="service-accordion-item service-accordion-row group border-b border-rule-strong/75 transition-colors duration-200 open:bg-surface-elevated/70"
            >
              <summary className="flex w-full cursor-pointer items-center justify-between gap-4 px-2 py-7 md:px-6 md:py-9">
                <div className="flex items-baseline gap-6 md:gap-12">
                  <span className="font-display text-lg font-semibold text-muted tabular-nums md:text-xl">
                    {service.number}
                  </span>
                  <span className="font-display-tight text-[clamp(1.75rem,3.8vw,2.9rem)] font-bold text-ink transition-colors duration-200 group-hover:text-accent-text">
                    {service.title}
                  </span>
                </div>

                {/* Minimal + / - icon morph */}
                <span
                  className="relative flex h-8 w-8 shrink-0 items-center justify-center text-ink"
                  aria-hidden="true"
                >
                  <span className="absolute h-[1.75px] w-5 bg-current" />
                  <span className="accordion-icon-vertical absolute h-5 w-[1.75px] bg-current" />
                </span>
              </summary>

              {/* Expanded content matching screenshot 3 */}
              <div className="grid grid-cols-1 items-center gap-8 px-2 pb-9 pt-1 md:grid-cols-12 md:px-6 md:pb-11">
                <div className="md:col-span-7 md:pl-16">
                  <p className="max-w-[52ch] text-base leading-[1.7] text-body md:text-[1.03rem]">
                    {service.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-rule-strong/80 bg-bg px-3.5 py-1.5 text-xs font-medium text-body"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right-side thumbnail preview */}
                <div className="md:col-span-5 md:flex md:justify-end">
                  <div className="w-full max-w-[260px] overflow-hidden rounded-xl border border-rule bg-surface shadow-[0_14px_32px_rgba(30,27,24,0.08)]">
                    <img
                      src={service.previewImage}
                      alt={service.previewAlt}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
