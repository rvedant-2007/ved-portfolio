import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { allWorks, featuredWork, workFilters } from '../data/workContent';

export default function WorkPage({ onNavigate }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const spotlight = featuredWork[0] ?? allWorks[0];

  const filteredWorks = useMemo(() => {
    if (activeFilter === 'All') return allWorks;
    return allWorks.filter((project) => project.filterTag === activeFilter);
  }, [activeFilter]);

  return (
    <div className="page-enter bg-bg pt-28 md:pt-36">
      {/* Top Featured Work Spotlight — matches reference screenshot 5 */}
      <section className="site-container pb-20 md:pb-28" aria-labelledby="spotlight-heading">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/', null);
          }}
          className="editorial-link group mb-10 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-muted hover:text-accent-text"
        >
          <ArrowLeft
            size={14}
            strokeWidth={2}
            className="transition-transform duration-200 group-hover:-translate-x-1"
            aria-hidden="true"
          />
          <span>Back to home</span>
        </a>

        {spotlight ? (
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left column: Eyebrow, huge condensed title, accent role, description, links */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                Featured work
              </p>

              <h1
                id="spotlight-heading"
                className="font-display-tight mt-3 text-[clamp(3.2rem,7vw,5.4rem)] font-bold text-ink"
              >
                {spotlight.title}
              </h1>

              <p className="mt-3 text-base font-semibold text-accent-text md:text-lg">
                {spotlight.role}
              </p>

              <p className="mt-6 max-w-[44ch] text-base leading-[1.72] text-body">
                {spotlight.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {spotlight.highlights.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-rule-strong/75 bg-surface/65 px-3 py-1 text-xs font-medium text-body"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-7">
                <a
                  href={spotlight.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link-underline group inline-flex items-center gap-1.5 text-sm font-semibold text-ink"
                >
                  <span>Visit live site</span>
                  <ArrowUpRight
                    size={15}
                    strokeWidth={2}
                    className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>

                {spotlight.githubUrl ? (
                  <a
                    href={spotlight.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link group inline-flex items-center gap-1.5 text-sm font-semibold text-body hover:text-accent-text"
                  >
                    <span>Source code</span>
                    <ArrowUpRight
                      size={14}
                      strokeWidth={2}
                      className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                ) : null}
              </div>
            </div>

            {/* Right column: Large preview card matching screenshot 5 */}
            <div className="lg:col-span-7">
              <a
                href={spotlight.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="work-media-card relative block aspect-[16/10] overflow-hidden rounded-2xl border border-rule bg-surface shadow-[0_24px_60px_rgba(30,27,24,0.08)]"
                style={{ backgroundColor: spotlight.accentBg }}
                aria-label={`Open live ${spotlight.title} website`}
              >
                <img
                  src={spotlight.image}
                  alt={spotlight.alt}
                  width={1280}
                  height={800}
                  className="work-media-img h-full w-full object-cover"
                />

                <span
                  className="work-view-pill pointer-events-none absolute top-6 left-6 inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-bg shadow-md"
                  aria-hidden="true"
                >
                  <span>View</span>
                  <ArrowUpRight size={13} strokeWidth={2.2} />
                </span>
              </a>
            </div>
          </div>
        ) : null}
      </section>

      {/* All Works Archive with clean filters */}
      <section
        className="section-rule bg-surface/40 py-20 md:py-28"
        aria-labelledby="all-work-heading"
      >
        <div className="site-container">
          <div className="flex flex-col items-start justify-between gap-6 border-b border-rule pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                Complete archive
              </p>
              <h2
                id="all-work-heading"
                className="font-display-tight mt-2 text-[clamp(2.5rem,5.4vw,4rem)] font-bold text-ink"
              >
                ALL WORK ({filteredWorks.length})
              </h2>
            </div>

            {/* Clean filter pills */}
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
              {workFilters.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    aria-pressed={isActive}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-ink text-bg'
                        : 'border border-rule-strong bg-bg text-body hover:border-accent hover:text-accent-text'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Alternating split project showcase */}
          <div className="divide-y divide-rule">
            {filteredWorks.map((project, index) => {
              const reversed = index % 2 === 1;
              return (
                <article
                  key={project.id}
                  className="grid grid-cols-1 items-center gap-8 py-14 md:py-20 lg:grid-cols-12 lg:gap-14"
                >
                  {/* Text column */}
                  <div className={`lg:col-span-5 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                      <span className="tabular-nums">{project.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.conceptLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.year}</span>
                    </div>

                    <h3 className="font-display-tight mt-3 text-[clamp(2.2rem,4vw,3.4rem)] font-bold text-ink">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm font-semibold text-accent-text">
                      {project.role}
                    </p>

                    <p className="mt-4 max-w-[46ch] text-sm leading-[1.72] text-body md:text-[0.98rem]">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-rule-strong/70 bg-bg px-3 py-1 text-xs font-medium text-body"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-6">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link-underline group inline-flex items-center gap-1.5 text-sm font-semibold text-ink"
                      >
                        <span>Visit live</span>
                        <ArrowUpRight
                          size={15}
                          strokeWidth={2}
                          className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </a>

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link group inline-flex items-center gap-1.5 text-sm font-semibold text-body hover:text-accent-text"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight
                            size={14}
                            strokeWidth={2}
                            className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      ) : null}
                    </div>
                  </div>

                  {/* Preview image column */}
                  <div className={`lg:col-span-7 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="work-media-card relative block aspect-[16/10] overflow-hidden rounded-2xl border border-rule bg-surface shadow-[0_16px_42px_rgba(30,27,24,0.06)]"
                      style={{ backgroundColor: project.accentBg }}
                      aria-label={`Open live ${project.title} website`}
                    >
                      <img
                        src={project.image}
                        alt={project.alt}
                        width={1280}
                        height={800}
                        loading="lazy"
                        decoding="async"
                        className="work-media-img h-full w-full object-cover"
                      />

                      <span
                        className="work-view-pill pointer-events-none absolute right-5 bottom-5 inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-bg shadow-md"
                        aria-hidden="true"
                      >
                        <span>View</span>
                        <ArrowUpRight size={13} strokeWidth={2.2} />
                      </span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
