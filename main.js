/* ============================================
   Main JavaScript
   - Mobile navigation toggle
   - Scroll reveal animations (IntersectionObserver)
   - Contact form validation
   - Video placeholder interaction
   - Header scroll state
   ============================================ */

(function () {
  'use strict';

  // ---- Mobile Navigation ----
  const mobileToggle = document.getElementById('mobile-toggle');
  const mainNav = document.getElementById('main-nav');

  if (mobileToggle && mainNav) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-expanded', String(!isOpen));
      mainNav.classList.toggle('is-open', !isOpen);
    });

    // Close nav when a link is clicked
    mainNav.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        mobileToggle.setAttribute('aria-expanded', 'false');
        mainNav.classList.remove('is-open');
      });
    });
  }


  // ---- Header scroll state ----
  const header = document.getElementById('site-header');

  if (header) {
    let lastScroll = 0;

    const onScroll = () => {
      const y = window.scrollY;
      if (y > 80) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
      lastScroll = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }


  // ---- Scroll Reveal (IntersectionObserver) ----
  const revealElements = document.querySelectorAll(
    '.section-header, .about-text, .about-details, .detail-card, ' +
    '.leadflow-intro, .leadflow-block, .leadflow-status, ' +
    '.service-card, .process-step, .contact-form, .contact-card, ' +
    '.hero-content, .hero-visual'
  );

  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal', 'is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach((el, i) => {
      el.classList.add('reveal');
      // Add stagger delay based on position within its parent section
      el.style.transitionDelay = `${Math.min(i % 4, 3) * 60}ms`;
      revealObserver.observe(el);
    });
  }

  // Staggered grids
  const staggerContainers = document.querySelectorAll(
    '.workflow-diagram, .tech-grid, .benefits-grid, .problem-grid'
  );

  if ('IntersectionObserver' in window && staggerContainers.length > 0) {
    const staggerObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-stagger', 'is-visible');
            staggerObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -20px 0px',
      }
    );

    staggerContainers.forEach((el) => {
      el.classList.add('reveal-stagger');
      staggerObserver.observe(el);
    });
  }


  // ---- Video Placeholder ----
  const videoPlaceholder = document.getElementById('video-placeholder');
  const demoVideo = document.getElementById('demo-video');

  if (videoPlaceholder && demoVideo) {
    const startVideo = () => {
      videoPlaceholder.style.display = 'none';
      demoVideo.style.display = 'block';
      demoVideo.play().catch(() => {
        // If autoplay fails, still show the video with controls
      });
    };

    videoPlaceholder.addEventListener('click', startVideo);
    videoPlaceholder.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        startVideo();
      }
    });
  }


  // ---- Contact Form Validation ----
  const contactForm = document.getElementById('contact-form');

  if (contactForm) {
    const fields = {
      name: {
        input: document.getElementById('name'),
        error: document.getElementById('name-error'),
        validate: (v) => (v.trim().length >= 2 ? '' : 'Please enter your name.'),
      },
      email: {
        input: document.getElementById('email'),
        error: document.getElementById('email-error'),
        validate: (v) => {
          if (!v.trim()) return 'Please enter your email.';
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())) return 'Please enter a valid email.';
          return '';
        },
      },
      message: {
        input: document.getElementById('message'),
        error: document.getElementById('message-error'),
        validate: (v) => (v.trim().length >= 10 ? '' : 'Please enter a message (at least 10 characters).'),
      },
    };

    const formStatus = document.getElementById('form-status');

    // Validate on blur (reward early)
    Object.values(fields).forEach(({ input, error, validate }) => {
      if (!input || !error) return;

      input.addEventListener('blur', () => {
        const msg = validate(input.value);
        error.textContent = msg;
        input.classList.toggle('has-error', !!msg);
      });

      // Clear error on input (punish late)
      input.addEventListener('input', () => {
        if (input.classList.contains('has-error')) {
          const msg = validate(input.value);
          if (!msg) {
            error.textContent = '';
            input.classList.remove('has-error');
          }
        }
      });
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let hasError = false;

      Object.values(fields).forEach(({ input, error, validate }) => {
        if (!input || !error) return;
        const msg = validate(input.value);
        error.textContent = msg;
        input.classList.toggle('has-error', !!msg);
        if (msg) hasError = true;
      });

      if (hasError) {
        // Focus the first field with error
        const firstError = contactForm.querySelector('.has-error');
        if (firstError) firstError.focus();
        return;
      }

      // Send data to Make.com webhook
      const submitBtn = contactForm.querySelector('.btn-submit');
      if (submitBtn) {
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
      }

      const payload = {
        name: fields.name.input.value.trim(),
        email: fields.email.input.value.trim(),
        company: document.getElementById('company').value.trim(),
        message: fields.message.input.value.trim(),
      };

      fetch('https://hook.eu1.make.com/sbw3tmg94yrfw4tp0i60n7bkl8mpp1mh', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
        .then((res) => {
          if (res.ok) {
            if (formStatus) {
              formStatus.textContent = 'Message sent successfully! I\'ll get back to you soon.';
              formStatus.className = 'form-status success';
            }
            contactForm.reset();
            // Clear any lingering error styles
            Object.values(fields).forEach(({ input, error }) => {
              if (input) input.classList.remove('has-error');
              if (error) error.textContent = '';
            });
            if (submitBtn) {
              submitBtn.textContent = 'Sent ✓';
              setTimeout(() => {
                submitBtn.textContent = 'Send Message';
                submitBtn.disabled = false;
              }, 4000);
            }
          } else {
            throw new Error('Server responded with ' + res.status);
          }
        })
        .catch(() => {
          if (formStatus) {
            formStatus.textContent = 'Something went wrong. Please try again or email me directly.';
            formStatus.className = 'form-status error';
          }
          if (submitBtn) {
            submitBtn.textContent = 'Send Message';
            submitBtn.disabled = false;
          }
        });
    });
  }


  // ---- Smooth scroll for anchor links ----
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

})();
