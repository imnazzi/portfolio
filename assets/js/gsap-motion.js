/* ============================================================
   GSAP Motion — Scroll-driven animations & section reveals
   Uses GSAP + ScrollTrigger for performant, GPU-accelerated motion
   ============================================================ */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugin
gsap.registerPlugin(ScrollTrigger);

/**
 * Initialize all GSAP ScrollTrigger animations.
 * Call after DOM is ready and Lenis is initialized.
 */
export function initGSAPAnimations() {
  // Ensure ScrollTrigger uses Lenis-compatible scroller
  ScrollTrigger.defaults({
    toggleActions: 'play none none reverse',
  });

  animateHero();
  animateMarquee();
  animateArchitectSection();
  animateTerminalSection();
  animateServicesSection();
  animateGenericReveals();
}

/**
 * Sync ScrollTrigger with Lenis scroll position.
 * Pass this as the onScroll callback to Lenis.
 */
export function scrollTriggerUpdate() {
  ScrollTrigger.update();
}

/* ─── Hero Section ─── */
function animateHero() {
  const hero = document.querySelector('#hero-section-clean');
  if (!hero) return;

  const badge = hero.querySelector('.hero__badge');
  const title = hero.querySelector('.hero__title');
  const subtitle = hero.querySelector('.hero__subtitle');
  const scrollIndicator = hero.querySelector('.hero__scroll-indicator');

  // Entrance timeline
  const tl = gsap.timeline({ delay: 0.3 });

  if (badge) {
    tl.from(badge.children, {
      y: 30,
      opacity: 0,
      stagger: 0.08,
      duration: 0.8,
      ease: 'power3.out',
    });
  }

  if (title) {
    tl.from(title, {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
    }, '-=0.5');
  }

  if (subtitle) {
    tl.from(subtitle, {
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
    }, '-=0.6');
  }

  if (scrollIndicator) {
    tl.from(scrollIndicator, {
      opacity: 0,
      y: 20,
      duration: 0.6,
      ease: 'power2.out',
    }, '-=0.3');
  }

  // Parallax on scroll — push hero content up faster
  gsap.to('.hero__content', {
    y: -100,
    opacity: 0.3,
    ease: 'none',
    scrollTrigger: {
      trigger: hero,
      start: 'top top',
      end: 'bottom top',
      scrub: 1.5,
    },
  });

  // Video parallax — slight zoom on scroll
  gsap.to('.hero__video', {
    scale: 1.15,
    ease: 'none',
    scrollTrigger: {
      trigger: hero,
      start: 'top top',
      end: 'bottom top',
      scrub: 2,
    },
  });
}

/* ─── Marquee Trigger ─── */
function animateMarquee() {
  const marquee = document.querySelector('#marquee-section');
  if (!marquee) return;

  gsap.from(marquee, {
    opacity: 0,
    y: 20,
    duration: 0.6,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: marquee,
      start: 'top 90%',
    },
  });
}

/* ─── Architect / Scrapbook Section ─── */
function animateArchitectSection() {
  const section = document.querySelector('#duality-scrapbook-sequence');
  if (!section) return;

  // Section heading reveal
  gsap.from('.architect__section-label', {
    opacity: 0,
    x: -30,
    duration: 0.6,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: section,
      start: 'top 75%',
    },
  });

  gsap.from('.architect__section-title', {
    opacity: 0,
    y: 40,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: section,
      start: 'top 70%',
    },
  });

  // Window reveal
  gsap.from('.architect__window', {
    opacity: 0,
    y: 60,
    scale: 0.97,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.architect__window',
      start: 'top 80%',
    },
  });

  // Profile card stagger
  gsap.from('.profile-card', {
    opacity: 0,
    y: 30,
    duration: 0.7,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.profile-card',
      start: 'top 85%',
    },
  });

  // Journey cards stagger
  gsap.from('.journey-card', {
    opacity: 0,
    y: 40,
    stagger: 0.15,
    duration: 0.7,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.journey-card',
      start: 'top 85%',
    },
  });

  // Skill meter fills
  const meters = document.querySelectorAll('.skill-meter__fill');
  meters.forEach((fill) => {
    const target = fill.dataset.value || '0';
    gsap.to(fill, {
      width: target + '%',
      duration: 1.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: fill,
        start: 'top 90%',
      },
    });
  });

  // Sticker parallax
  gsap.to('.sticker--id-card', {
    y: -30,
    rotation: -1,
    ease: 'none',
    scrollTrigger: {
      trigger: section,
      start: 'top bottom',
      end: 'bottom top',
      scrub: 2,
    },
  });

  gsap.to('.sticker--receipt', {
    y: 25,
    rotation: 2,
    ease: 'none',
    scrollTrigger: {
      trigger: section,
      start: 'top bottom',
      end: 'bottom top',
      scrub: 2,
    },
  });

  // Software grid items stagger
  gsap.from('.software-grid__item', {
    opacity: 0,
    y: 20,
    scale: 0.9,
    stagger: 0.05,
    duration: 0.5,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.software-grid',
      start: 'top 85%',
    },
  });
}

/* ─── AI Terminal Section ─── */
function animateTerminalSection() {
  const section = document.querySelector('#ai-terminal-section');
  if (!section) return;

  gsap.from('.terminal__header-label', {
    opacity: 0,
    x: -20,
    duration: 0.5,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: section,
      start: 'top 75%',
    },
  });

  gsap.from('.terminal__header-title', {
    opacity: 0,
    y: 40,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: section,
      start: 'top 70%',
    },
  });

  gsap.from('.terminal__window', {
    opacity: 0,
    y: 60,
    scale: 0.97,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.terminal__window',
      start: 'top 80%',
    },
  });
}


/* ─── Generic Reveal Animations ─── */
function animateGenericReveals() {
  // Any element with .gsap-reveal gets a fade-up on scroll
  const reveals = document.querySelectorAll('.gsap-reveal');
  reveals.forEach((el) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
      },
    });
  });
}
