/* ============================================================
   Canvas Particles — Ambient floating particles with connections
   HTML5 Canvas 2D system for the Architect section background
   ============================================================ */

/** @type {HTMLCanvasElement} */
let canvas = null;
/** @type {CanvasRenderingContext2D} */
let ctx = null;
/** @type {Particle[]} */
let particles = [];
let animFrameId = null;
let mouse = { x: -9999, y: -9999 };

/* ─── Configuration ─── */
const CONFIG = {
  particleCount: 80,
  particleColor: 'rgba(168, 85, 247, 0.5)',   // Violet accent
  connectionColor: 'rgba(6, 182, 212, 0.08)',   // Cyan accent
  particleMinRadius: 1,
  particleMaxRadius: 3,
  connectionDistance: 140,
  mouseRepelDistance: 120,
  mouseRepelStrength: 0.03,
  speedFactor: 0.3,
  dpr: 1,
};

/* ─── Particle Class ─── */
class Particle {
  constructor(canvasW, canvasH) {
    this.x = Math.random() * canvasW;
    this.y = Math.random() * canvasH;
    this.radius = CONFIG.particleMinRadius + Math.random() * (CONFIG.particleMaxRadius - CONFIG.particleMinRadius);
    this.vx = (Math.random() - 0.5) * CONFIG.speedFactor;
    this.vy = (Math.random() - 0.5) * CONFIG.speedFactor;
    this.alpha = 0.3 + Math.random() * 0.5;
    this.canvasW = canvasW;
    this.canvasH = canvasH;
  }

  update() {
    // Mouse repulsion
    const dx = this.x - mouse.x;
    const dy = this.y - mouse.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < CONFIG.mouseRepelDistance && dist > 0) {
      const force = (CONFIG.mouseRepelDistance - dist) / CONFIG.mouseRepelDistance;
      this.vx += (dx / dist) * force * CONFIG.mouseRepelStrength;
      this.vy += (dy / dist) * force * CONFIG.mouseRepelStrength;
    }

    // Apply velocity
    this.x += this.vx;
    this.y += this.vy;

    // Dampen velocity slightly
    this.vx *= 0.998;
    this.vy *= 0.998;

    // Wrap around edges
    if (this.x < -10) this.x = this.canvasW + 10;
    if (this.x > this.canvasW + 10) this.x = -10;
    if (this.y < -10) this.y = this.canvasH + 10;
    if (this.y > this.canvasH + 10) this.y = -10;
  }

  draw(context) {
    context.beginPath();
    context.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    context.fillStyle = CONFIG.particleColor;
    context.globalAlpha = this.alpha;
    context.fill();
    context.globalAlpha = 1;
  }
}

/* ─── Draw Connections ─── */
function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < CONFIG.connectionDistance) {
        const alpha = 1 - dist / CONFIG.connectionDistance;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = CONFIG.connectionColor;
        ctx.globalAlpha = alpha * 0.6;
        ctx.lineWidth = 0.5;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }
  }
}

/* ─── Animation Loop ─── */
function animate() {
  if (!ctx || !canvas) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p) => {
    p.update();
    p.draw(ctx);
  });

  drawConnections();
  animFrameId = requestAnimationFrame(animate);
}

/* ─── Resize Handler ─── */
function handleResize() {
  if (!canvas) return;
  const rect = canvas.parentElement.getBoundingClientRect();
  CONFIG.dpr = window.devicePixelRatio || 1;

  canvas.width = rect.width * CONFIG.dpr;
  canvas.height = rect.height * CONFIG.dpr;
  canvas.style.width = rect.width + 'px';
  canvas.style.height = rect.height + 'px';
  ctx.scale(CONFIG.dpr, CONFIG.dpr);

  // Recreate particles for new canvas size
  const w = rect.width;
  const h = rect.height;
  particles = [];
  const count = Math.min(CONFIG.particleCount, Math.floor((w * h) / 8000));
  for (let i = 0; i < count; i++) {
    particles.push(new Particle(w, h));
  }
}

/* ─── Mouse Tracking ─── */
function handleMouseMove(e) {
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  mouse.x = e.clientX - rect.left;
  mouse.y = e.clientY - rect.top;
}

function handleMouseLeave() {
  mouse.x = -9999;
  mouse.y = -9999;
}

/* ─── Public API ─── */

/**
 * Initialize the particle canvas system.
 * @param {string} canvasSelector - CSS selector for the canvas element
 */
export function initParticles(canvasSelector = '#particles-canvas') {
  canvas = document.querySelector(canvasSelector);
  if (!canvas) {
    console.warn('[Canvas Particles] Canvas element not found:', canvasSelector);
    return;
  }

  ctx = canvas.getContext('2d');
  handleResize();

  // Event listeners
  window.addEventListener('resize', debounce(handleResize, 200));
  canvas.parentElement.addEventListener('mousemove', handleMouseMove);
  canvas.parentElement.addEventListener('mouseleave', handleMouseLeave);

  // Start animation
  animate();
}

/**
 * Destroy the particle system and clean up.
 */
export function destroyParticles() {
  if (animFrameId) {
    cancelAnimationFrame(animFrameId);
    animFrameId = null;
  }
  particles = [];
  window.removeEventListener('resize', handleResize);
}

/* ─── Utility: Debounce ─── */
function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}
