import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Preloader, { shouldShowPreloader } from './components/Preloader';
import { preloadEssentialAssets } from './utils/assetLoader';
import Hero from './sections/Hero';
import SelectedWork from './sections/SelectedWork';
import AboutServices from './sections/AboutServices';
import Contact from './sections/Contact';
import Footer from './components/Footer';

export default function App() {
  const [showPreloader, setShowPreloader] = useState(() => shouldShowPreloader());
  const [heroReady, setHeroReady] = useState(() => !shouldShowPreloader());

  // On repeat visits in the same session, skip the curtain animation but still verify essential assets silently
  useEffect(() => {
    if (!showPreloader) {
      preloadEssentialAssets({ timeoutMs: 4000 });
    }
  }, [showPreloader]);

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
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-bg"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero ready={heroReady} />
        <SelectedWork />
        <AboutServices />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
