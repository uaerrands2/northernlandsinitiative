// Global JavaScript for Northern Lands Initiative

// Load header and footer partials
async function loadHeaderFooter() {
  try {
    // Fetch header
    const headerRes = await fetch('partials/header.html');
    const headerHTML = await headerRes.text();
    document.querySelector('header').innerHTML = headerHTML;

    // Fetch footer
    const footerRes = await fetch('partials/footer.html');
    const footerHTML = await footerRes.text();
    document.querySelector('footer').innerHTML = footerHTML;

    // After insertion, initialize mobile menu and active link
    initMobileMenu();
    setActiveNavLink();
  } catch (error) {
    console.error('Error loading header/footer:', error);
  }
}

// Mobile menu toggle
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const mainNav = document.getElementById('main-nav');
  if (!hamburger || !mainNav) return;

  hamburger.addEventListener('click', () => {
    const expanded = hamburger.getAttribute('aria-expanded') === 'true' ? false : true;
    hamburger.setAttribute('aria-expanded', expanded);
    mainNav.classList.toggle('open');
  });

  // Close menu when a link is clicked (for better UX)
  const navLinks = mainNav.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.setAttribute('aria-expanded', 'false');
      mainNav.classList.remove('open');
    });
  });
}

// Set active nav link based on current page
function setActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage) {
      link.classList.add('active');
    }
  });
}

// Smooth scroll for internal links (if any)
document.addEventListener('click', (e) => {
  const target = e.target.closest('a[href^="#"]');
  if (target) {
    e.preventDefault();
    const id = target.getAttribute('href').slice(1);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
});

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', loadHeaderFooter);

// Dynamically load particles script so background particles run site-wide
function loadParticlesScript() {
  try {
    const s = document.createElement('script');
    s.src = 'js/particles.js';
    s.async = true;
    document.body.appendChild(s);
  } catch (e) {
    console.warn('Could not load particles script', e);
  }
}

document.addEventListener('DOMContentLoaded', loadParticlesScript);