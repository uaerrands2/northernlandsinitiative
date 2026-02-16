// Home page specific JavaScript

// Intersection Observer for fade-in-up animations
const observerOptions = {
  threshold: 0.2,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Optionally unobserve after animation
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all elements with .fade-in-up class
document.addEventListener('DOMContentLoaded', () => {
  const elements = document.querySelectorAll('.fade-in-up');
  elements.forEach(el => observer.observe(el));
});

// Parallax for hero media (video or background)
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

// Initialize parallax on load
window.addEventListener('load', initParallax);

// Simplify video playback: use proven reliable source and fallback to user-initiated play
function attemptHeroVideoPlayback() {
  const video = document.querySelector('.hero-media');
  if (!video) return;

  // Clear existing sources
  const sources = video.querySelectorAll('source');
  sources.forEach(src => src.remove());

  // Use reliable MDN hosted video (proven to work)
  const src = document.createElement('source');
  src.src = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';
  src.type = 'video/mp4';
  video.appendChild(src);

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

// Kick off attempts once DOM ready
document.addEventListener('DOMContentLoaded', attemptHeroVideoPlayback);