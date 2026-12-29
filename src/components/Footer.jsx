import { useRef } from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../animations/gsapConfig';
import { siteConfig } from '../config/siteConfig';

export default function Footer() {
  const footerRef = useRef(null);
  const year = new Date().getFullYear();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.footer-wordmark-inner', {
          yPercent: 105,
          duration: 0.95,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.footer-wordmark-wrap',
            start: 'top 92%',
            once: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: footerRef }
  );

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    });
  };

  return (
    <footer
      ref={footerRef}
      className="border-t border-charcoal-rule bg-charcoal pt-14 pb-28 text-charcoal-ink sm:pt-16 sm:pb-32"
    >
      <div className="site-container">
        {/* Aligned editorial footer columns */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 border-b border-charcoal-rule pb-12 md:grid-cols-12">
          <div className="col-span-2 md:col-span-4">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-charcoal-muted">
              Developer
            </p>
            <p className="mt-3 text-base font-medium text-charcoal-ink">
              {siteConfig.fullName} ({siteConfig.preferredName})
            </p>
            <p className="mt-1 text-sm text-charcoal-muted">
              Creative frontend developer
            </p>
            <p className="mt-4 text-sm text-charcoal-muted">
              Designed with intention. Built with curiosity.
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-charcoal-muted">
              Navigation
            </p>
            <ul className="mt-3 flex flex-col gap-2.5 text-sm">
              <li>
                <a href="#top" className="editorial-link text-charcoal-ink hover:text-charcoal-accent">
                  Home
                </a>
              </li>
              <li>
                <a href="#work" className="editorial-link text-charcoal-ink hover:text-charcoal-accent">
                  Work
                </a>
              </li>
              <li>
                <a href="#about" className="editorial-link text-charcoal-ink hover:text-charcoal-accent">
                  About
                </a>
              </li>
              <li>
                <a href="#contact" className="editorial-link text-charcoal-ink hover:text-charcoal-accent">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-charcoal-muted">
              Social
            </p>
            <ul className="mt-3 flex flex-col gap-2.5 text-sm">
              <li>
                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link group text-charcoal-ink hover:text-charcoal-accent"
                >
                  <span>Instagram ({siteConfig.contact.instagramHandle})</span>
                  <ArrowUpRight
                    size={13}
                    strokeWidth={1.75}
                    className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link group text-charcoal-ink hover:text-charcoal-accent"
                >
                  <span>GitHub (@rvedant-2007)</span>
                  <ArrowUpRight
                    size={13}
                    strokeWidth={1.75}
                    className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-3">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-charcoal-muted">
              Contact
            </p>
            <p className="mt-3 text-sm">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="editorial-link text-charcoal-ink hover:text-charcoal-accent"
              >
                {siteConfig.contact.email}
              </a>
            </p>
            <p className="mt-2 text-sm text-charcoal-muted">
              {siteConfig.location}
            </p>
            <button
              type="button"
              onClick={scrollToTop}
              className="editorial-link group mt-5 text-sm font-medium text-charcoal-ink hover:text-charcoal-accent cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp
                size={14}
                strokeWidth={1.75}
                className="transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Oversized personal branding wordmark (Marcus Lorenzet inspired) */}
        <div className="footer-wordmark-wrap mt-10 overflow-hidden pb-2 text-center md:mt-14">
          <span
            className="footer-wordmark-inner block select-none text-[clamp(4.5rem,20vw,17.5rem)] font-semibold leading-[0.86] tracking-[-0.055em] text-charcoal-ink"
            aria-hidden="true"
          >
            VED<span className="text-charcoal-accent">.</span>
          </span>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-charcoal-rule pt-6 text-xs text-charcoal-muted sm:flex-row">
          <p>&copy; {year} {siteConfig.fullName}. All rights reserved.</p>
          <p>{siteConfig.location}</p>
        </div>
      </div>
    </footer>
  );
}
