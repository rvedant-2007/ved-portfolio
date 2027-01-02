import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import BrandMark from './BrandMark';
import { siteConfig } from '../config/siteConfig';

const navLinks = [
  { id: 'home', label: 'HOME', path: '/', hash: null },
  { id: 'work', label: 'WORK', path: '/work', hash: null },
  { id: 'about', label: 'ABOUT', path: '/', hash: 'about' },
  { id: 'contact', label: 'CONTACT', path: null, hash: 'contact' },
];

export default function Navbar({ currentPath, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleLinkClick = (e, link) => {
    e.preventDefault();
    setMenuOpen(false);
    const targetPath = link.path ?? currentPath;
    onNavigate(targetPath, link.hash);
  };

  const isLinkActive = (link) => {
    if (link.id === 'work') return currentPath === '/work';
    if (link.id === 'home') return currentPath === '/';
    return false;
  };

  return (
    <header
      id="site-header"
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-rule/80 bg-bg/92 backdrop-blur-md shadow-[0_4px_20px_rgba(30,27,24,0.04)]'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="site-container flex h-20 items-center justify-between gap-6">
        {/* Left: Brand mark + subtle name */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setMenuOpen(false);
            onNavigate('/', null);
          }}
          className="group inline-flex items-center gap-3 text-ink transition-opacity duration-200 hover:opacity-80"
          aria-label={`${siteConfig.preferredName} — Home`}
        >
          <BrandMark className="h-6 w-auto transition-transform duration-300 group-hover:scale-105" />
          <span className="font-display text-2xl font-bold tracking-tight text-ink">
            VED<span className="text-accent">.</span>
          </span>
        </a>

        {/* Right: Desktop uppercase condensed nav links */}
        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul className="flex items-center gap-9 lg:gap-11">
            {navLinks.map((link) => {
              const active = isLinkActive(link);
              const href = link.hash
                ? `${link.path ?? currentPath}#${link.hash}`
                : link.path;

              return (
                <li key={link.id}>
                  <a
                    href={href}
                    onClick={(e) => handleLinkClick(e, link)}
                    aria-current={active ? 'page' : undefined}
                    className={`group relative font-display text-[1.25rem] font-bold tracking-[0.02em] transition-colors duration-200 ${
                      active ? 'text-accent-text' : 'text-ink hover:text-accent-text'
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute inset-x-0 -bottom-1 h-[2px] origin-left bg-accent transition-transform duration-300 ease-out ${
                        active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-rule-strong text-ink transition-colors hover:bg-surface md:hidden cursor-pointer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
        >
          {menuOpen ? <X size={20} strokeWidth={1.75} /> : <Menu size={20} strokeWidth={1.75} />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen ? (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-rule bg-bg px-6 py-6 shadow-[0_12px_32px_rgba(30,27,24,0.08)] md:hidden"
        >
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => {
              const active = isLinkActive(link);
              const href = link.hash
                ? `${link.path ?? currentPath}#${link.hash}`
                : link.path;
              return (
                <li key={link.id}>
                  <a
                    href={href}
                    onClick={(e) => handleLinkClick(e, link)}
                    aria-current={active ? 'page' : undefined}
                    className={`block font-display text-3xl font-bold tracking-[0.015em] transition-colors ${
                      active ? 'text-accent-text' : 'text-ink hover:text-accent-text'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 border-t border-rule pt-4 text-xs text-muted">
            {siteConfig.availabilityText} · {siteConfig.location}
          </p>
        </nav>
      ) : null}
    </header>
  );
}
