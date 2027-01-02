import { useRef } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../animations/gsapConfig';
import { allWorks, featuredWork } from '../data/workContent';

export default function FeaturedWorkSection({ onNavigate }) {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.featured-work-card', {
          y: 26,
          opacity: 0,
          duration: 0.72,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.featured-work-grid',
            start: 'top 84%',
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
      id="work"
      ref={sectionRef}
      className="section-rule bg-bg py-24 md:py-32"
      aria-labelledby="featured-work-heading"
    >
      <div className="site-container">
        {/* Section header */}
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
              Featured work
            </p>
            <h2
              id="featured-work-heading"
              className="font-display-tight mt-2 text-[clamp(2.8rem,6.2vw,4.5rem)] font-bold text-ink"
            >
              SELECTED PROJECTS
            </h2>
          </div>

          <a
            href="/work"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/work', null);
            }}
            className="editorial-link-underline group font-display text-xl font-bold uppercase tracking-[0.03em] text-ink"
          >
            <span>All work ({allWorks.length})</span>
            <ArrowRight
              size={18}
              strokeWidth={2.2}
              className="transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Strictly 4 featured projects on the main page */}
        <div className="featured-work-grid mt-12 grid grid-cols-1 gap-8 md:mt-14 md:grid-cols-2 md:gap-x-10 md:gap-y-12">
          {featuredWork.map((project, index) => (
            <article key={project.id} className="featured-work-card group flex flex-col">
              {/* Visual preview frame with subtle hover zoom & View pill */}
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="work-media-card relative block aspect-[16/10] overflow-hidden rounded-2xl border border-rule bg-surface shadow-[0_12px_32px_rgba(30,27,24,0.05)]"
                style={{ backgroundColor: project.accentBg }}
                aria-label={`Visit live ${project.title} project`}
              >
                <img
                  src={project.image}
                  alt={project.alt}
                  width={1280}
                  height={800}
                  loading={index < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="work-media-img h-full w-full object-cover"
                />

                {/* Clean floating View pill inspired by screenshot 5 */}
                <span
                  className="work-view-pill pointer-events-none absolute right-5 bottom-5 inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-bg shadow-md"
                  aria-hidden="true"
                >
                  <span>View</span>
                  <ArrowUpRight size={13} strokeWidth={2.2} />
                </span>
              </a>

              {/* Project info below card */}
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-accent-text">
                    {project.role} · {project.year}
                  </p>
                  <h3 className="font-display-tight mt-1.5 text-[clamp(1.7rem,2.6vw,2.2rem)] font-bold text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-2 max-w-[46ch] text-sm leading-relaxed text-body line-clamp-2">
                    {project.description}
                  </p>
                </div>

                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-rule-strong text-ink transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-bg"
                  aria-label={`Open ${project.title} live website`}
                >
                  <ArrowUpRight size={17} strokeWidth={1.9} />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA to view full Work archive */}
        <div className="mt-16 flex justify-center md:mt-20">
          <a
            href="/work"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/work', null);
            }}
            className="magnetic-btn group inline-flex items-center gap-3 rounded-full border border-rule-strong bg-surface-elevated px-8 py-4 text-sm font-semibold text-ink shadow-[0_6px_20px_rgba(30,27,24,0.04)] transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-bg"
          >
            <span className="btn-roll-mask">
              <span className="btn-roll-inner">
                <span>View all {allWorks.length} projects</span>
                <span aria-hidden="true">View all {allWorks.length} projects</span>
              </span>
            </span>
            <ArrowRight
              size={16}
              strokeWidth={2}
              className="transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
