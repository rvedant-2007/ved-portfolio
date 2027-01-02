import { useState } from 'react';
import { ArrowRight, ArrowUp, Check, Copy } from 'lucide-react';
import BrandMark from './BrandMark';
import { siteConfig } from '../config/siteConfig';

export default function Footer({ currentPath, onNavigate }) {
  const [copied, setCopied] = useState(false);
  const year = new Date().getFullYear();

  const isWorkPage = currentPath === '/work';
  const nextLabel = isWorkPage ? 'HOME' : 'WORK';
  const nextPath = isWorkPage ? '/' : '/work';

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const input = document.createElement('input');
      input.value = siteConfig.contact.email;
      document.body.appendChild(input);
      input.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      } finally {
        document.body.removeChild(input);
      }
    }
  };

  return (
    <footer
      id="contact"
      className="section-rule bg-surface/80 pt-20 pb-10 text-ink md:pt-28 md:pb-12"
      aria-labelledby="footer-cta-heading"
    >
      <div className="site-container">
        {/* Top CTA row matching reference screenshot 4 */}
        <div className="flex flex-col items-start justify-between gap-10 pb-16 md:flex-row md:items-end md:pb-20">
          <div>
            <p className="text-lg font-medium text-body md:text-2xl">
              Have a project, a collab or an idea?{' '}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="font-semibold text-accent-text underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent"
              >
                Say hi.
              </a>
            </p>
            <h2
              id="footer-cta-heading"
              className="font-display-tight mt-4 text-[clamp(4.2rem,12vw,9.5rem)] font-bold text-ink"
            >
              LET&apos;S TALK
            </h2>
          </div>

          {/* Right: Next page trigger */}
          <a
            href={nextPath}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(nextPath, null);
            }}
            className="group flex flex-col items-start md:items-end"
          >
            <span className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted">
              Next page
            </span>
            <span className="font-display-tight mt-1 inline-flex items-center gap-3 text-[clamp(2.4rem,4.5vw,3.6rem)] font-bold text-ink transition-colors duration-200 group-hover:text-accent-text">
              <span>{nextLabel}</span>
              <ArrowRight
                size={30}
                strokeWidth={2.2}
                className="transition-transform duration-300 group-hover:translate-x-1.5"
                aria-hidden="true"
              />
            </span>
          </a>
        </div>

        {/* Hairline divider */}
        <div className="h-px w-full bg-rule-strong/80" aria-hidden="true" />

        {/* Middle 3-column metadata grid matching reference screenshot 4 */}
        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 md:grid-cols-12 md:gap-8 md:py-14">
          {/* Email column */}
          <div className="sm:col-span-2 md:col-span-6">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted">
              Email
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="font-display text-[clamp(1.65rem,3vw,2.35rem)] font-bold uppercase tracking-[0.01em] text-ink transition-colors hover:text-accent-text break-all"
              >
                {siteConfig.contact.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-full border border-rule-strong bg-bg px-3 py-1 text-xs font-medium text-body transition-colors hover:border-accent hover:text-accent-text cursor-pointer"
                aria-live="polite"
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <Check size={12} strokeWidth={2.2} className="text-accent-text" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={12} strokeWidth={1.8} aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <p className="mt-3 text-sm text-body">
              Based in {siteConfig.location} · {siteConfig.availabilityText}
            </p>
          </div>

          {/* Socials column */}
          <div className="md:col-span-3">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted">
              Socials
            </p>
            <ul className="mt-3 flex flex-col gap-2.5 text-[0.95rem] font-medium">
              <li>
                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-ink hover:text-accent-text"
                >
                  Instagram ({siteConfig.contact.instagramHandle})
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-ink hover:text-accent-text"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="editorial-link text-ink hover:text-accent-text"
                >
                  Email
                </a>
              </li>
            </ul>
          </div>

          {/* Menu column */}
          <div className="md:col-span-3">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted">
              Menu
            </p>
            <ul className="mt-3 flex flex-col gap-2.5 text-[0.95rem] font-medium">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', null);
                  }}
                  className="editorial-link text-ink hover:text-accent-text"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/work"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/work', null);
                  }}
                  className="editorial-link text-ink hover:text-accent-text"
                >
                  Work
                </a>
              </li>
              <li>
                <a
                  href="/#about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', 'about');
                  }}
                  className="editorial-link text-ink hover:text-accent-text"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(currentPath, 'contact');
                  }}
                  className="editorial-link text-ink hover:text-accent-text"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-6 text-xs text-muted">
          <div className="flex items-center gap-3">
            <BrandMark className="h-4 w-auto" accent />
            <span>&copy; {year} {siteConfig.fullName}</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="editorial-link group font-semibold text-ink hover:text-accent-text cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp
              size={13}
              strokeWidth={2}
              className="transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
