// contact.js – page specific JavaScript for Contact page

// Intersection Observer for fade-in-up animations (copied from about.js)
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

// Parallax effect disabled for contact page to prevent video shifting
// (video positioned at top: 0, left: 0 doesn't work well with centered parallax)
function initParallax() {
  // Parallax not needed for contact page hero video
  return;
}

// Attempt to autoplay hero video
function attemptHeroVideoPlayback() {
  const video = document.querySelector('.hero-media');
  if (!video || !(video instanceof HTMLVideoElement)) return;

  video.muted = true;
  video.playsInline = true;
  video.preload = 'auto';
  
  video.load();
  
  video.play()
    .then(() => {
      console.log('Video autoplayed successfully');
    })
    .catch(() => {
      console.log('Autoplay blocked, showing play button');
      const playBtn = document.getElementById('hero-play-btn');
      if (playBtn) {
        playBtn.style.display = 'flex';
        playBtn.addEventListener('click', () => {
          video.play().then(() => {
            playBtn.style.display = 'none';
          });
        });
      }
    });
}


// Form validation and submission handling
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  // References to error display spans
  const errorName = document.getElementById('error-name');
  const errorEmail = document.getElementById('error-email');
  const errorSubject = document.getElementById('error-subject');
  const errorMessage = document.getElementById('error-message');
  const formStatus = document.getElementById('form-status');

  // Helper to show field error
  function setFieldError(field, errorSpan, message) {
    field.classList.add('error');
    errorSpan.textContent = message;
  }

  function clearFieldError(field, errorSpan) {
    field.classList.remove('error');
    errorSpan.textContent = '';
  }

  // Validate email format
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // Clear all previous errors
  function clearAllErrors() {
    clearFieldError(form.name, errorName);
    clearFieldError(form.email, errorEmail);
    clearFieldError(form.subject, errorSubject);
    clearFieldError(form.message, errorMessage);
    formStatus.textContent = '';
    formStatus.className = 'form-status';
  }

  // Handle form submission via fetch (prevent default)
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    clearAllErrors();

    // Collect values
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    let hasError = false;

    // Validate each field
    if (!name) {
      setFieldError(form.name, errorName, 'Name is required.');
      hasError = true;
    }
    if (!email) {
      setFieldError(form.email, errorEmail, 'Email is required.');
      hasError = true;
    } else if (!isValidEmail(email)) {
      setFieldError(form.email, errorEmail, 'Please enter a valid email address.');
      hasError = true;
    }
    if (!subject) {
      setFieldError(form.subject, errorSubject, 'Subject is required.');
      hasError = true;
    }
    if (!message) {
      setFieldError(form.message, errorMessage, 'Message is required.');
      hasError = true;
    }

    if (hasError) {
      formStatus.textContent = 'Please correct the errors above.';
      formStatus.className = 'form-status error';
      return;
    }

    // Prepare FormData
    const formData = new FormData(form);

    // Show sending status
    formStatus.textContent = 'Sending...';
    formStatus.className = 'form-status';

    try {
      // Submit to Formspree
      const response = await fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        // Success
        formStatus.textContent = 'Thank you! Your message has been sent. We’ll get back to you soon.';
        formStatus.className = 'form-status success';
        form.reset(); // Clear form
      } else {
        // Error from server
        const data = await response.json();
        if (data.errors) {
          formStatus.textContent = data.errors.map(err => err.message).join(', ');
        } else {
          formStatus.textContent = 'Oops! Something went wrong. Please try again later.';
        }
        formStatus.className = 'form-status error';
      }
    } catch (error) {
      console.error('Form submission error:', error);
      formStatus.textContent = 'Network error. Please check your connection and try again.';
      formStatus.className = 'form-status error';
    }
  });
}

// Initialize everything on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
  attemptHeroVideoPlayback();
  initContactForm();
});

// Initialize parallax after page loads
window.addEventListener('load', () => {
  initParallax();
});