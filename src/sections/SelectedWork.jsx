import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '../animations/gsapConfig';
import { useSplitLineReveal } from '../animations/useSplitReveal';
import { projects } from '../data/projects';

function ProjectCard({ project, index, isDesktop = false, onCardFocus }) {
  return (
    <article
      className={`project-item flex flex-col ${
        isDesktop
          ? 'w-[clamp(340px,min(42vw,calc((100svh-395px)*1.6)),620px)] shrink-0'
          : 'w-full'
      }`}
    >
      {/* Card top metadata bar */}
      <div className="mb-2.5 flex items-baseline justify-between gap-4 border-b border-rule pb-2">
        <span className="text-xs font-medium tracking-wider text-muted tabular-nums">
          {project.number} / 0{projects.length}
        </span>
        <span className="text-xs font-medium text-muted">
          {project.conceptLabel}
        </span>
      </div>

      {/* Interactive image link with Awwwards-inspired hover & focus overlay */}
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        onFocus={isDesktop ? () => onCardFocus?.(index) : undefined}
        className={`project-card-link relative block aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-surface focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent-text ${
          isDesktop ? 'desktop-media-reveal' : 'mobile-media-reveal'
        }`}
        aria-label={`Open live ${project.title} website in a new tab`}
      >
        <img
          src={project.image}
          alt={project.alt}
          width={1280}
          height={800}
          loading="lazy"
          decoding="async"
          className="project-media-img h-full w-full object-cover"
        />

        {/* Hover / keyboard focus overlay */}
        <div
          className="project-overlay pointer-events-none absolute inset-0 flex items-end justify-between gap-4 p-5 sm:p-6"
          style={{
            background:
              'linear-gradient(to top, rgba(18, 18, 16, 0.78) 0%, rgba(18, 18, 16, 0.28) 46%, rgba(18, 18, 16, 0.12) 100%)',
          }}
          aria-hidden="true"
        >
          <div className="flex flex-col items-start">
            <span className="block overflow-hidden">
              <span className="project-overlay-text block text-[0.68rem] font-semibold tracking-[0.14em] text-white/85 uppercase">
                Website
              </span>
            </span>
            <span className="mt-1 block overflow-hidden">
              <span className="project-overlay-text block text-lg font-semibold leading-tight tracking-[-0.02em] text-white sm:text-xl">
                {project.title}
              </span>
            </span>
          </div>

          <span className="project-overlay-arrow flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/35 text-white">
            <ArrowUpRight size={18} strokeWidth={1.75} />
          </span>
        </div>
      </a>

      {/* Card details below image */}
      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0 max-w-[48ch]">
          <p className="text-xs font-medium text-accent-text">
            {project.category}
          </p>
          <h3 className="mt-1 text-xl font-semibold leading-snug tracking-[-0.02em] text-ink xl:text-2xl">
            {project.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted line-clamp-2 2xl:line-clamp-3">
            {project.description}
          </p>
        </div>

        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          onFocus={isDesktop ? () => onCardFocus?.(index) : undefined}
          className="editorial-link group/gh mt-1 shrink-0 text-xs font-medium text-muted hover:text-ink"
          aria-label={`View ${project.title} source code on GitHub (opens in a new tab)`}
        >
          <span>GitHub</span>
          <ArrowUpRight
            size={13}
            strokeWidth={1.75}
            className="transition-transform duration-200 group-hover/gh:-translate-y-0.5 group-hover/gh:translate-x-0.5"
            aria-hidden="true"
          />
        </a>
      </div>

      {/* Permanently visible live link for mobile & touch users */}
      {!isDesktop ? (
        <div className="mt-4 pt-1">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link-underline group/mob inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-ink"
          >
            <span>View website</span>
            <ArrowUpRight
              size={15}
              strokeWidth={1.75}
              className="transition-transform duration-200 group-hover/mob:-translate-y-0.5 group-hover/mob:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      ) : null}
    </article>
  );
}

export default function SelectedWork() {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const stRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(1);

  useSplitLineReveal(sectionRef, '.work-split-heading', {
    start: 'top 85%',
    stagger: 0.1,
    duration: 0.85,
  });

  useSplitLineReveal(sectionRef, '.work-split-copy', {
    start: 'top 88%',
    stagger: 0.06,
    duration: 0.72,
  });

  // Scroll the pinned section smoothly to bring a keyboard-focused card into view
  const handleCardFocus = (index) => {
    const st = stRef.current;
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!st || !track || !viewport) return;

    const cards = track.querySelectorAll('.project-item');
    const card = cards[index];
    if (!card) return;

    const maxTravel = Math.max(0, track.scrollWidth - viewport.clientWidth);
    if (maxTravel === 0) return;

    const desiredOffset = Math.min(maxTravel, Math.max(0, card.offsetLeft));
    const ratio = desiredOffset / maxTravel;
    const targetScrollY = st.start + (st.end - st.start) * ratio;

    window.scrollTo({ top: targetScrollY, behavior: 'auto' });
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop pinned horizontal showcase
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const pinContainer = pinRef.current;
        const viewport = viewportRef.current;
        const track = trackRef.current;
        if (!pinContainer || !viewport || !track) return;

        // Restrained initial clip-path reveal when the section enters view
        gsap.from('.desktop-media-reveal', {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'clipPath',
          scrollTrigger: {
            trigger: pinContainer,
            start: 'top 82%',
            once: true,
          },
        });

        const getTravel = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

        const tween = gsap.to(track, {
          x: () => -getTravel(),
          ease: 'none',
          scrollTrigger: {
            trigger: pinContainer,
            start: 'top top',
            end: () => `+=${getTravel()}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              setProgress(self.progress);
              const idx = Math.min(
                projects.length,
                Math.max(1, Math.round(self.progress * (projects.length - 1)) + 1)
              );
              setActiveIndex(idx);
            },
          },
        });

        stRef.current = tween.scrollTrigger;

        // Refresh after fonts, images, and viewport resizes
        const refresh = () => ScrollTrigger.refresh();
        const imgs = Array.from(track.querySelectorAll('img'));
        const pendingImgs = imgs.filter((img) => !img.complete);
        pendingImgs.forEach((img) => img.addEventListener('load', refresh, { once: true }));
        if (document.fonts?.ready) {
          document.fonts.ready.then(refresh);
        }
        window.addEventListener('load', refresh, { once: true });
        window.addEventListener('resize', refresh);

        return () => {
          pendingImgs.forEach((img) => img.removeEventListener('load', refresh));
          window.removeEventListener('load', refresh);
          window.removeEventListener('resize', refresh);
          stRef.current = null;
          tween.kill();
        };
      });

      // Mobile / tablet vertical reveals
      mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('.mobile-project-reveal').forEach((el) => {
          const media = el.querySelector('.mobile-media-reveal');
          if (media) {
            gsap.from(media, {
              clipPath: 'inset(0% 0% 100% 0%)',
              duration: 0.85,
              ease: 'power3.out',
              clearProps: 'clipPath',
              scrollTrigger: {
                trigger: el,
                start: 'top 86%',
                once: true,
              },
            });
          }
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
      className="section-rule bg-surface/55"
      aria-labelledby="work-heading"
    >
      {/* Desktop pinned horizontal showcase — full viewport with bottom clearance for floating dock */}
      <div
        ref={pinRef}
        className="hidden lg:flex lg:h-[100svh] lg:flex-col lg:justify-between lg:overflow-hidden lg:pt-8 lg:pb-24 xl:pt-10 xl:pb-26"
      >
        {/* Stationary section header */}
        <div className="site-container flex shrink-0 items-end justify-between gap-8">
          <div>
            <h2
              id="work-heading"
              className="work-split-heading text-[clamp(1.85rem,3vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.028em] text-ink"
            >
              Selected work.
            </h2>
            <p className="work-split-copy mt-2 max-w-[54ch] text-sm leading-relaxed text-muted xl:text-base">
              A few projects I&apos;ve built while exploring the possibilities of design, animation
              and creative development.
            </p>
          </div>
          <p className="max-w-[30ch] text-right text-xs leading-relaxed text-muted">
            Personal and unofficial concept projects. Not commissioned or endorsed by the referenced brands.
          </p>
        </div>

        {/* Inner horizontal track viewport — exact content-width clip so first & last cards align flush */}
        <div className="site-container my-auto">
          <div ref={viewportRef} className="overflow-hidden py-2">
            <div
              ref={trackRef}
              className="flex flex-nowrap items-start gap-7 xl:gap-10"
              style={{ width: 'max-content' }}
            >
              {projects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  isDesktop
                  onCardFocus={handleCardFocus}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Minimal horizontal progress indicator */}
        <div className="site-container flex shrink-0 items-center gap-5">
          <span className="shrink-0 text-xs font-medium text-ink tabular-nums">
            0{activeIndex} / 0{projects.length}
          </span>
          <div className="relative h-px w-full bg-rule">
            <div
              className="absolute inset-y-0 left-0 w-full origin-left bg-ink"
              style={{
                transform: `scaleX(${Math.max(0.06, progress)})`,
              }}
            />
          </div>
          <span className="shrink-0 text-xs font-medium text-muted">
            Scroll to explore
          </span>
        </div>
      </div>

      {/* Mobile / tablet natural vertical stack */}
      <div className="site-container py-20 lg:hidden">
        <div className="mb-12">
          <h2 className="work-split-heading text-[clamp(2rem,5.2vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.028em] text-ink">
            Selected work.
          </h2>
          <p className="work-split-copy mt-3 max-w-[52ch] text-base leading-relaxed text-muted">
            A few projects I&apos;ve built while exploring the possibilities of design, animation
            and creative development.
          </p>
          <p className="mt-3 text-xs leading-relaxed text-muted">
            Personal and unofficial concept projects. Not commissioned or endorsed by the referenced brands.
          </p>
        </div>

        <div className="flex flex-col gap-14">
          {projects.map((project, index) => (
            <div key={project.id} className="mobile-project-reveal">
              <ProjectCard project={project} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
