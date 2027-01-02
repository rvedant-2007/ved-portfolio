import { useEffect, useRef } from 'react';
import { gsap } from '../animations/gsapConfig';
import { preloadEssentialAssets } from '../utils/assetLoader';

export function shouldShowPreloader() {
  if (typeof window === 'undefined') return false;
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function Preloader({ onHeroStart, onComplete }) {
  const containerRef = useRef(null);
  const percentRef = useRef(null);
  const barRef = useRef(null);
  const logoRef = useRef(null);
  const statusRef = useRef(null);
  const onHeroStartRef = useRef(onHeroStart);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onHeroStartRef.current = onHeroStart;
    onCompleteRef.current = onComplete;
  }, [onHeroStart, onComplete]);

  useEffect(() => {
    const container = containerRef.current;
    const logo = logoRef.current;
    const percentEl = percentRef.current;
    const barEl = barRef.current;
    const statusEl = statusRef.current;
    if (!container) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      document.body.style.overflow = prevOverflow;
      onHeroStartRef.current?.();
      onCompleteRef.current?.();
      return;
    }

    let cancelled = false;
    let hasExited = false;
    let exitTimer = null;
    let enterTween = null;
    let progressTween = null;
    let exitTl = null;
    const proxy = { value: 0 };

    const paint = () => {
      const v = Math.min(100, Math.max(0, Math.round(proxy.value)));
      if (percentEl) percentEl.textContent = `${v}%`;
      if (barEl) barEl.style.transform = `scaleX(${proxy.value / 100})`;
    };

    const animateTo = (targetPercent, duration = 0.3, onDone) => {
      if (cancelled) return;
      progressTween?.kill();
      progressTween = gsap.to(proxy, {
        value: targetPercent,
        duration,
        ease: 'power2.out',
        onUpdate: paint,
        onComplete: onDone,
      });
    };

    const runExit = () => {
      if (cancelled || hasExited) return;
      hasExited = true;

      exitTl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = prevOverflow;
          onCompleteRef.current?.();
        },
      });

      exitTl
        .to(logo, {
          yPercent: -115,
          duration: 0.48,
          ease: 'power4.inOut',
        })
        .to(
          [percentEl, barEl?.parentElement, statusEl].filter(Boolean),
          {
            opacity: 0,
            duration: 0.24,
            ease: 'power2.out',
          },
          '<0.05'
        )
        .call(
          () => {
            onHeroStartRef.current?.();
          },
          null,
          '<0.14'
        )
        .to(
          container,
          {
            yPercent: -100,
            duration: 0.65,
            ease: 'power4.inOut',
          },
          '<0.04'
        );
    };

    // Start wordmark reveal immediately
    paint();
    enterTween = gsap.fromTo(
      logo,
      { yPercent: 112 },
      { yPercent: 0, duration: 0.52, ease: 'power4.out' }
    );

    // Ensure the logo reveal is readable even when assets are cached locally
    const minBeat = new Promise((resolve) => setTimeout(resolve, 360));
    const assetsReady = preloadEssentialAssets({
      timeoutMs: 4500,
      onProgress: (ratio) => {
        if (cancelled || hasExited) return;
        const pct = Math.round(ratio * 100);
        // Never show 100% until all loading tasks settle
        animateTo(Math.min(92, pct), 0.28);
      },
    });

    Promise.all([assetsReady, minBeat]).then(() => {
      if (cancelled || hasExited) return;
      animateTo(100, 0.28, () => {
        if (cancelled) return;
        exitTimer = setTimeout(runExit, 80);
      });
    });

    return () => {
      cancelled = true;
      if (exitTimer) clearTimeout(exitTimer);
      enterTween?.kill();
      progressTween?.kill();
      exitTl?.kill();
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg text-ink"
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio assets"
    >
      <div className="overflow-hidden px-4 pb-2">
        <span
          ref={logoRef}
          className="font-display block text-[clamp(3.6rem,9vw,7rem)] font-bold leading-none tracking-[-0.02em]"
          style={{ transform: 'translateY(112%)' }}
        >
          VED<span className="text-accent">.</span>
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 px-[clamp(1.25rem,4vw,3.5rem)] pb-7">
        <div className="mb-3 flex items-baseline justify-between gap-4">
          <span
            ref={statusRef}
            className="text-xs font-medium tracking-wide text-muted"
          >
            Preparing the experience.
          </span>
          <span
            ref={percentRef}
            className="text-xs font-medium tracking-wider text-ink tabular-nums"
          >
            0%
          </span>
        </div>
        <div className="h-px w-full bg-rule">
          <div
            ref={barRef}
            className="h-px w-full origin-left bg-accent"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </div>
    </div>
  );
}
