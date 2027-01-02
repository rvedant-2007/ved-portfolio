import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Preloader, { shouldShowPreloader } from './components/Preloader';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import AboutStatement from './sections/AboutStatement';
import ServicesAccordion from './sections/ServicesAccordion';
import FeaturedWorkSection from './sections/FeaturedWorkSection';
import WorkPage from './pages/WorkPage';
import { preloadEssentialAssets } from './utils/assetLoader';

function normalizePath(pathname) {
  if (pathname === '/work' || pathname === '/work/') return '/work';
  return '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );
  const [showPreloader, setShowPreloader] = useState(() => shouldShowPreloader());
  const [heroReady, setHeroReady] = useState(() => !shouldShowPreloader());

  // Sync browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Update document title per page
  useEffect(() => {
    if (currentPath === '/work') {
      document.title = 'Work | Vethantha Vel (Ved)';
    } else {
      document.title = 'Vethantha Vel (Ved) | Freelance Frontend & Web Developer in Tamil Nadu';
    }
  }, [currentPath]);

  useEffect(() => {
    if (!showPreloader) {
      preloadEssentialAssets({ timeoutMs: 3500 });
    }
  }, [showPreloader]);

  const handleNavigate = useCallback((targetPath, hash = null) => {
    const nextPath = normalizePath(targetPath);
    const samePage = nextPath === currentPath;

    const scrollToTarget = () => {
      if (hash) {
        const targetEl = document.getElementById(hash);
        if (targetEl) {
          targetEl.scrollIntoView({
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
              ? 'auto'
              : 'smooth',
          });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    if (samePage) {
      scrollToTarget();
      return;
    }

    const performSwitch = () => {
      window.history.pushState({}, '', hash ? `${nextPath}#${hash}` : nextPath);
      setCurrentPath(nextPath);
      // Let React render the target route before scrolling
      requestAnimationFrame(() => {
        requestAnimationFrame(scrollToTarget);
      });
    };

    if (
      typeof document.startViewTransition === 'function' &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      document.startViewTransition(performSwitch);
    } else {
      performSwitch();
    }
  }, [currentPath]);

  const handleHeroStart = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setShowPreloader(false);
    setHeroReady(true);
  }, []);

  return (
    <div className="min-h-screen bg-bg text-ink">
      {showPreloader ? (
        <Preloader
          onHeroStart={handleHeroStart}
          onComplete={handlePreloaderComplete}
        />
      ) : null}

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-bg"
      >
        Skip to content
      </a>

      <Navbar currentPath={currentPath} onNavigate={handleNavigate} />

      <main id="main-content">
        {currentPath === '/work' ? (
          <WorkPage onNavigate={handleNavigate} />
        ) : (
          <div className="page-enter">
            <Hero ready={heroReady} onNavigate={handleNavigate} />
            <AboutStatement />
            <ServicesAccordion />
            <FeaturedWorkSection onNavigate={handleNavigate} />
          </div>
        )}
      </main>

      <Footer currentPath={currentPath} onNavigate={handleNavigate} />
    </div>
  );
}
