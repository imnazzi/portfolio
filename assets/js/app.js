/* ============================================================
   Iman Firdaus Portfolio — Main Application Entry Point
   Orchestrates: Preloader → Lenis → Canvas → GSAP → Terminal
   ============================================================ */
import './lenis-scroll.js';
import './gsap-motion.js';
import './canvas-particles.js';
import './ai-terminal.js';

// CSS imports (Vite handles these)
import '../css/main.css';
import '../css/animations.css';
import '../css/services.css';

// Module imports
import { initLenis, stopLenis, startLenis } from './lenis-scroll.js';
import { initGSAPAnimations, scrollTriggerUpdate } from './gsap-motion.js';
import { initParticles } from './canvas-particles.js';
import { initTerminal } from './ai-terminal.js';

/* ─── DOM References ─── */
const preloader = document.getElementById('preloader');
const preloaderCounter = document.querySelector('.preloader__counter');
const preloaderBarFill = document.querySelector('.preloader__bar-fill');

/* ──────────────────────────────────────────────
   § PRELOADER
   ────────────────────────────────────────────── */

/**
 * Animate preloader from 0% → 100%, then reveal the site.
 */
function runPreloader() {
  // Prevent scroll during preload
  stopLenis();
  document.body.style.overflow = 'hidden';

  let progress = 0;
  const totalDuration = 2200; // ms
  const interval = 20;        // update every 20ms
  const steps = totalDuration / interval;
  const increment = 100 / steps;

  const timer = setInterval(() => {
    progress = Math.min(progress + increment + Math.random() * 0.5, 100);
    const rounded = Math.floor(progress);

    if (preloaderCounter) {
      preloaderCounter.textContent = String(rounded).padStart(2, '0') + '%';
    }
    if (preloaderBarFill) {
      preloaderBarFill.style.width = rounded + '%';
    }

    if (rounded >= 100) {
      clearInterval(timer);
      // Small delay before revealing
      setTimeout(() => {
        revealSite();
      }, 400);
    }
  }, interval);
}

/**
 * Fade out preloader and start all systems.
 */
function revealSite() {
  if (preloader) {
    preloader.classList.add('loaded');
  }

  document.body.style.overflow = '';

  // Start Lenis smooth scroll
  startLenis();

  // Initialize GSAP animations after a brief delay
  setTimeout(() => {
    initGSAPAnimations();
  }, 100);
}


/* ──────────────────────────────────────────────
   § TAB SWITCHING — "The Architect" Section
   ────────────────────────────────────────────── */

function initTabs() {
  const tabs = document.querySelectorAll('.architect__tab');
  const panels = document.querySelectorAll('.architect__panel');

  if (!tabs.length || !panels.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      // Deactivate all tabs and panels
      tabs.forEach((t) => t.classList.remove('active'));
      panels.forEach((p) => p.classList.remove('active'));

      // Activate clicked tab and its panel
      tab.classList.add('active');
      const panel = document.getElementById(`panel-${target}`);
      if (panel) panel.classList.add('active');
    });
  });
}


/* ──────────────────────────────────────────────
   § SCROLL INDICATOR
   ────────────────────────────────────────────── */

function initScrollIndicator() {
  const indicator = document.querySelector('.hero__scroll-indicator');
  if (!indicator) return;

  indicator.addEventListener('click', () => {
    const nextSection = document.querySelector('#marquee-section');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
}


/* ──────────────────────────────────────────────
   § INITIALIZATION
   ────────────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Lenis (with GSAP ScrollTrigger sync)
  initLenis(scrollTriggerUpdate);

  // 2. Initialize Canvas Particles
  initParticles('#particles-canvas');

  // 3. Initialize Tab System
  initTabs();

  // 4. Initialize Scroll Indicator
  initScrollIndicator();

  // 5. Initialize AI Terminal
  initTerminal({
    output: '#terminal-output',
    input: '#terminal-input',
    body: '.terminal__body',
  });

  // 6. Run Preloader (this triggers GSAP after completion)
  runPreloader();
});
