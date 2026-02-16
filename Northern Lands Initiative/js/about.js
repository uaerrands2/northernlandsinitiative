// About page specific JavaScript

// Intersection Observer for fade-in-up animations (same as index)
const observerOptions = {
  threshold: 0.2,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // animate once
    }
  });
}, observerOptions);

// Observe all .fade-in-up elements
function initScrollAnimations() {
  const elements = document.querySelectorAll('.fade-in-up');
  elements.forEach(el => observer.observe(el));
}

// Parallax effect for hero video (copy from index.js)
function initParallax() {
  const heroMedia = document.querySelector('.hero-media');
  const heroBg = document.querySelector('.hero-background');
  const target = heroMedia || heroBg;
  if (!target) return;

  let ticking = false;
  window.addEventListener('scroll', function() {
    const scrollY = window.scrollY || window.pageYOffset;
    if (!ticking) {
      window.requestAnimationFrame(function() {
        const translateY = Math.round(scrollY * 0.25);
        if (heroMedia) {
          // heroMedia is centered with translate(-50%,-50%); add vertical offset
          target.style.transform = `translate(-50%, calc(-50% + ${translateY}px))`;
        } else {
          target.style.transform = `translateY(${translateY}px)`;
        }
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

// Simplify video playback: use proven reliable source and fallback to user-initiated play
function attemptHeroVideoPlayback() {
  const video = document.querySelector('.hero-media');
  if (!video) return;

  // Set attributes for autoplay compatibility
  video.muted = true;
  video.playsInline = true;
  video.preload = 'auto';
  video.setAttribute('muted', 'muted');
  video.setAttribute('playsinline', 'playsinline');

  // Attempt autoplay
  video.load();
  const playPromise = video.play();
  if (playPromise !== undefined) {
    playPromise
      .then(() => console.log('Hero video autoplaying'))
      .catch((err) => {
        // Autoplay blocked by browser (expected behavior)
        console.warn('Autoplay blocked, showing play button:', err.message);
        const btn = document.getElementById('hero-play-btn');
        if (btn) {
          btn.hidden = false;
          btn.addEventListener('click', () => {
            video.play().catch(e => console.warn('Play button click failed:', e));
            btn.hidden = true;
          }, { once: true });
        }
      });
  }
}

// Initialize everything on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
  attemptHeroVideoPlayback();
  // Parallax relies on window load to ensure dimensions are stable
  window.addEventListener('load', initParallax);
});