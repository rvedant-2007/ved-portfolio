import { projects } from '../data/projects';

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.src = src;

    const done = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(() => resolve(src)).catch(() => resolve(src));
      } else {
        resolve(src);
      }
    };

    if (img.complete && img.naturalWidth > 0) {
      done();
      return;
    }

    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', () => reject(new Error(`Failed to load ${src}`)), { once: true });
  });
}

function loadFonts() {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    return document.fonts.ready;
  }
  return Promise.resolve();
}

function loadAppReady() {
  if (typeof document === 'undefined' || document.readyState !== 'loading') {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    document.addEventListener('DOMContentLoaded', resolve, { once: true });
  });
}

/**
 * Centralized asset-loading manager.
 * Tracks actual readiness of essential fonts, project preview images,
 * critical local SVG assets, and initial document readiness.
 * Uses Promise.allSettled + timeout so a failed asset can never block the site.
 */
export function preloadEssentialAssets({ onProgress, timeoutMs = 4500 } = {}) {
  const tasks = [
    { name: 'app-ready', run: loadAppReady },
    { name: 'fonts', run: loadFonts },
    { name: 'favicon', run: () => loadImage('/favicon.svg') },
    ...projects.map((p) => ({
      name: `project-${p.id}`,
      run: () => loadImage(p.image),
    })),
  ];

  const total = tasks.length;
  let completed = 0;

  const report = () => {
    const ratio = total > 0 ? completed / total : 1;
    onProgress?.(ratio, completed, total);
  };

  report();

  const settledPromises = tasks.map((task) =>
    Promise.resolve()
      .then(() => task.run())
      .catch(() => null)
      .finally(() => {
        completed += 1;
        report();
      })
  );

  const allSettled = Promise.allSettled(settledPromises);
  const timeoutPromise = new Promise((resolve) => setTimeout(resolve, timeoutMs));

  return Promise.race([allSettled, timeoutPromise]).then((result) => {
    if (completed < total) {
      completed = total;
      report();
    }
    return result;
  });
}
