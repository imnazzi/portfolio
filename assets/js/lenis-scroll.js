/* ============================================================
   Lenis Smooth Scroll — Ultra-smooth inertia scrolling
   ============================================================ */
import Lenis from 'lenis';

let lenisInstance = null;

/**
 * Initialize Lenis smooth scroll with tuned parameters.
 * Syncs with GSAP ScrollTrigger via the provided callback.
 * @param {Function} [onScroll] - Optional callback on every scroll frame
 * @returns {Lenis} The Lenis instance
 */
export function initLenis(onScroll) {
  lenisInstance = new Lenis({
    duration: 1.2,             // Scroll animation duration (seconds)
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Expo easeOut
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 2,
    infinite: false,
  });

  // Optional scroll listener (used for GSAP ScrollTrigger sync)
  if (onScroll) {
    lenisInstance.on('scroll', onScroll);
  }

  // Animation frame loop
  function raf(time) {
    lenisInstance.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  return lenisInstance;
}

/**
 * Get the current Lenis instance
 * @returns {Lenis|null}
 */
export function getLenis() {
  return lenisInstance;
}

/**
 * Stop Lenis scrolling (e.g., during preloader)
 */
export function stopLenis() {
  if (lenisInstance) lenisInstance.stop();
}

/**
 * Start Lenis scrolling
 */
export function startLenis() {
  if (lenisInstance) lenisInstance.start();
}
