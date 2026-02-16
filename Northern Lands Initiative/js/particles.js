// particles.js - lightweight particles representing semi-arid dust
(function() {
  function createCanvas() {
    const canvas = document.createElement('canvas');
    canvas.className = 'particle-canvas';
    canvas.style.position = 'fixed';
    canvas.style.inset = '0';
    canvas.style.zIndex = '2';
    canvas.style.pointerEvents = 'none';
    document.body.appendChild(canvas);
    return canvas;
  }

  function initParticles() {
    const canvas = createCanvas();
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    const isMobile = /Mobi|Android/i.test(navigator.userAgent);
      // Moderate density so particles are visible but performant
      let particleCount = isMobile ? Math.min(30, Math.floor((width * height) / 140000)) : Math.min(80, Math.floor((width * height) / 90000));
      particleCount = Math.max(12, particleCount);

    // Build palette from CSS theme variables for cohesion
    const css = getComputedStyle(document.documentElement);
      const hexToRgbText = (hex) => {
          if (!hex) return '230, 180, 120';
          hex = hex.trim();
          if (hex.startsWith('rgb')) {
            const nums = hex.replace(/rgba?\(/, '').replace(/\)/, '').split(',').map(s => s.trim());
            return `${nums[0]}, ${nums[1]}, ${nums[2]}`;
          }
          if (hex[0] === '#') hex = hex.slice(1);
          if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
          const bigint = parseInt(hex, 16);
          const r = (bigint >> 16) & 255;
          const g = (bigint >> 8) & 255;
          const b = bigint & 255;
          return `${r}, ${g}, ${b}`;
        };

      const burnt = css.getPropertyValue('--burnt-orange') || '#CC5500';
      const green = css.getPropertyValue('--forest-green') || '#228B22';
      const light = css.getPropertyValue('--light-gray') || '#F5F5F5';
      const sand = '#E7CBA6';

      const palette = [
          hexToRgbText(sand),
          hexToRgbText(burnt),
          hexToRgbText(green),
          hexToRgbText(light)
        ];

    const particles = [];

    function rand(min, max) { return Math.random() * (max - min) + min; }

    function createParticle() {
      const size = rand(isMobile ? 1.5 : 2.5, isMobile ? 5 : 7.5);
      const life = rand(10, 30);
        return {
          x: rand(-50, width + 50),
          // start slightly above for falling effect
          y: rand(-200, height),
          // gentle horizontal drift, stronger downward velocity for falling
          vx: rand(-0.18, 0.18),
          vy: rand(isMobile ? 0.4 : 0.6, isMobile ? 1.0 : 1.6),
        size,
        alpha: rand(0.35, 0.95),
        color: palette[Math.floor(rand(0, palette.length))],
        life,
        ttl: life
      };
    }

    for (let i = 0; i < particleCount; i++) particles.push(createParticle());

    let rafId;
    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      // recalc particle count conservatively
      const newCount = isMobile ? Math.min(30, Math.floor((width * height) / 140000)) : Math.min(80, Math.floor((width * height) / 90000));
      if (newCount > particles.length) {
        for (let i = particles.length; i < newCount; i++) particles.push(createParticle());
      }
    }

    function step() {
      ctx.clearRect(0, 0, width, height);

      // gentle background gradient overlay to give semi-arid feel
      const g = ctx.createLinearGradient(0, 0, 0, height);
      g.addColorStop(0, 'rgba(255,250,244,0.02)');
      g.addColorStop(1, 'rgba(245,235,220,0.02)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.ttl -= 0.02;

        // horizontal wrap
        if (p.x > width + 50) p.x = -50;
        if (p.x < -50) p.x = width + 50;
        // when particle falls beyond bottom, respawn above for continuous falling
        if (p.y > height + 50) {
          p.y = rand(-200, -10);
          p.x = rand(-50, width + 50);
        }

        // draw particle as soft circle with stronger inner color for visibility
        ctx.beginPath();
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, Math.max(12, p.size * 4));
        const inner = `rgba(${p.color}, ${p.alpha})`;
        const mid = `rgba(${p.color}, ${Math.max(0.25, p.alpha * 0.45)})`;
        grad.addColorStop(0, inner);
        grad.addColorStop(0.5, mid);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.arc(p.x, p.y, Math.max(6, p.size * 3), 0, Math.PI * 2);
        ctx.fill();

        // recycle if life ended
        if (p.ttl <= 0) {
          particles[i] = createParticle();
        }
      }

      rafId = requestAnimationFrame(step);
    }

    // pause when not visible
    function handleVisibility() {
      if (document.hidden) {
        if (rafId) cancelAnimationFrame(rafId);
      } else {
        if (!rafId) step();
      }
    }

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', handleVisibility);
    step();
  }

  // initialize on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initParticles);
  } else {
    initParticles();
  }
})();
