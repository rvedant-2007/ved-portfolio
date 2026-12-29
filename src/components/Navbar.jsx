import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import MagneticButton from './MagneticButton';
import { siteConfig } from '../config/siteConfig';

const navLinks = [
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('top');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0);

      // Determine active section cleanly
      const sections = ['contact', 'about', 'work', 'top'];
      const probe = scrollTop + window.innerHeight * 0.42;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) {
          setActiveSection(id);
          break;
        }
      }
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  return (
    <header
      id="site-header"
      className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-3 sm:bottom-5 sm:px-4"
    >
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto relative flex max-w-full items-center gap-1 overflow-hidden rounded-[10px] border border-rule-strong/90 bg-bg/96 px-2 py-1.5 shadow-[0_8px_28px_rgba(41,43,40,0.08)] sm:gap-2 sm:px-2.5 sm:py-2"
      >
        {/* Home / Ved. */}
        <a
          href="#top"
          className={`inline-flex shrink-0 items-center rounded-[7px] px-2.5 py-2 text-sm font-bold tracking-tight transition-colors duration-200 sm:px-3 ${
            activeSection === 'top'
              ? 'text-ink'
              : 'text-ink hover:text-accent-text'
          }`}
          aria-label={`${siteConfig.preferredName} — back to top`}
        >
          <span>{siteConfig.preferredName}</span>
          <span className="text-accent">.</span>
        </a>

        <span className="h-4 w-px bg-rule" aria-hidden="true" />

        {/* Section links with active-state indicator */}
        <ul className="flex items-center gap-0.5 sm:gap-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <a
                  href={link.href}
                  className={`relative inline-flex items-center rounded-[7px] px-2.5 py-2 text-xs font-medium transition-colors duration-200 sm:px-3 sm:text-[0.8125rem] ${
                    isActive
                      ? 'bg-surface text-ink'
                      : 'text-muted hover:text-ink'
                  }`}
                  aria-current={isActive ? 'true' : undefined}
                >
                  {link.label}
                  {isActive ? (
                    <span
                      className="absolute inset-x-2.5 bottom-1 h-[1.5px] rounded-full bg-accent sm:inset-x-3"
                      aria-hidden="true"
                    />
                  ) : null}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Emphasized Magnetic CTA */}
        <MagneticButton
          href="#contact"
          strength={0.2}
          maxOffset={4}
          className="ml-1 hidden shrink-0 rounded-[7px] bg-ink px-4 py-2 text-xs font-medium text-bg transition-colors duration-200 hover:bg-accent-text sm:inline-flex"
          icon={<ArrowRight size={13} strokeWidth={1.75} />}
        >
          Let&apos;s talk
        </MagneticButton>

        {/* Ultra-thin page scroll progress line along bottom edge of dock */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-accent/85"
          style={{ transform: `scaleX(${scrollProgress})` }}
          aria-hidden="true"
        />
      </nav>
    </header>
  );
}
