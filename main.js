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
    '.project-index-card, .case-study-header, .qf-comparison, .qf-lifecycle, .qf-validation-panel, ' +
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


  // ---- QuoteFlow Interactive Lifecycle Preview ----
  const qfStageButtons = document.querySelectorAll('.qf-stage-btn');
  const qfPreviewPanel = document.getElementById('qf-preview-panel');

  if (qfStageButtons.length > 0 && qfPreviewPanel) {
    const qfStages = [
      {
        pill: 'Stage 01 · Intake',
        recordStatus: 'Received',
        recordStatusTone: '',
        followUpRecord: 'Pending validation',
        badge: 'Incoming Payload',
        stepLabel: 'Step 1 of 6',
        title: 'Custom webhook captures structured quotation data',
        desc: 'When a quotation is submitted from the web form or internal portal, QuoteFlow captures customer name, email, company, quotation title, amount, currency, and the hosted quotation link in one structured payload.',
        details: [
          ['Customer Email', 's.jenkins@northbridgelogistics.com'],
          ['Quotation Link', 'quotes.company.com/q/annual-it-retainer'],
          ['Currency & Amount', 'USD 4,800'],
        ],
      },
      {
        pill: 'Stage 02 · Validation',
        recordStatus: 'Validated',
        recordStatusTone: '',
        followUpRecord: 'Pending logging',
        badge: 'Data Validation Check',
        stepLabel: 'Step 2 of 6',
        title: 'Required fields and quotation amount verified',
        desc: 'Before any customer communication goes out, incoming data is checked to ensure required fields are present and the quotation amount is valid—preventing broken or incomplete quotes from reaching prospects.',
        details: [
          ['Required Fields', 'Name, email, company, title & link present'],
          ['Amount Check', '4,800 > 0 (valid numeric value)'],
          ['Validation Gate', 'Passed · Ready for record keeping'],
        ],
      },
      {
        pill: 'Stage 03 · Record Keeping',
        recordStatus: 'Logged · Pending Send',
        recordStatusTone: '',
        followUpRecord: 'None yet',
        badge: 'Centralized Quotation Ledger',
        stepLabel: 'Step 3 of 6',
        title: 'Stored in Google Sheets with timestamp and initial status',
        desc: 'Validated quotation details are appended to a dedicated Google Sheets workbook with the exact submission timestamp and initial status so the team has one organized source of truth.',
        details: [
          ['Destination', 'Dedicated Quotation Tracking Workbook'],
          ['Submission Timestamp', 'Day 0 · 09:15'],
          ['Initial Status', 'Pending Send'],
        ],
      },
      {
        pill: 'Stage 04 · Delivery',
        recordStatus: 'Dispatching Email',
        recordStatusTone: '',
        followUpRecord: 'None yet',
        badge: 'Customer Email Delivery',
        stepLabel: 'Step 4 of 6',
        title: 'Gmail delivers quotation details and direct view link',
        desc: 'Gmail automatically sends the prospective customer a formatted email containing the quotation summary, amount, and direct link to review the quotation without manual drafting.',
        details: [
          ['Recipient', 'Sarah Jenkins (Northbridge Logistics)'],
          ['Subject', 'Your Quotation: Annual IT Support Retainer'],
          ['Action Included', 'Direct link to view quotation'],
        ],
      },
      {
        pill: 'Stage 05 · Status Sync',
        recordStatus: 'Sent',
        recordStatusTone: 'is-success',
        followUpRecord: 'Monitoring 48h window',
        badge: 'Status Tracking Updated',
        stepLabel: 'Step 5 of 6',
        title: 'Quotation record updated immediately after delivery',
        desc: 'Once the customer email is successfully delivered, QuoteFlow updates the quotation row in Google Sheets to Sent—giving operations clear visibility into which quotes have gone out.',
        details: [
          ['Updated Status', 'Sent'],
          ['Delivery Confirmation', 'Logged after Gmail dispatch'],
          ['Next Automated Check', 'Scheduled 24-hour sweep'],
        ],
      },
      {
        pill: 'Stage 06 · 48h Follow-Up',
        recordStatus: 'Follow-Up Sent',
        recordStatusTone: 'is-warning',
        followUpRecord: 'Day 2 · 09:15 (Logged)',
        badge: 'Scheduled 24h Cadence',
        stepLabel: 'Step 6 of 6',
        title: 'Automatic reminder sent after 48 hours without follow-up',
        desc: 'A separate automation scans quotation records every 24 hours. When a sent quote passes 48 hours with no follow-up record, it sends a polite reminder email via Gmail and logs the follow-up timestamp to prevent repeat reminders.',
        details: [
          ['Schedule Cadence', 'Checks records every 24 hours'],
          ['Trigger Rule', 'Status = Sent, age > 48h, follow-up empty'],
          ['Duplicate Guard', 'Follow-up timestamp recorded after send'],
        ],
      },
    ];

    const consolePill = document.getElementById('qf-console-pill');
    const recordStatus = document.getElementById('qf-record-status');
    const followUpRecord = document.getElementById('qf-followup-record');
    const outputBadge = document.getElementById('qf-output-badge');
    const outputTime = document.getElementById('qf-output-time');
    const outputTitle = document.getElementById('qf-output-title');
    const outputDesc = document.getElementById('qf-output-desc');
    const outputDetails = document.getElementById('qf-output-details');

    const activateStage = (index) => {
      const stage = qfStages[index];
      if (!stage) return;

      qfStageButtons.forEach((btn, i) => {
        const isSelected = i === index;
        btn.classList.toggle('is-active', isSelected);
        btn.setAttribute('aria-selected', String(isSelected));
        btn.setAttribute('tabindex', isSelected ? '0' : '-1');
      });

      const activeBtn = qfStageButtons[index];
      if (activeBtn && activeBtn.id) {
        qfPreviewPanel.setAttribute('aria-labelledby', activeBtn.id);
      }

      if (consolePill) consolePill.textContent = stage.pill;
      if (recordStatus) {
        recordStatus.textContent = stage.recordStatus;
        recordStatus.className = 'qf-record-status' + (stage.recordStatusTone ? ' ' + stage.recordStatusTone : '');
      }
      if (followUpRecord) followUpRecord.textContent = stage.followUpRecord;
      if (outputBadge) outputBadge.textContent = stage.badge;
      if (outputTime) outputTime.textContent = stage.stepLabel;
      if (outputTitle) outputTitle.textContent = stage.title;
      if (outputDesc) outputDesc.textContent = stage.desc;

      if (outputDetails) {
        outputDetails.replaceChildren();
        stage.details.forEach(([label, value]) => {
          const li = document.createElement('li');
          const labelSpan = document.createElement('span');
          const valueSpan = document.createElement('span');
          labelSpan.textContent = label;
          valueSpan.textContent = value;
          li.append(labelSpan, valueSpan);
          outputDetails.appendChild(li);
        });
      }
    };

    qfStageButtons.forEach((btn, index) => {
      btn.setAttribute('tabindex', index === 0 ? '0' : '-1');

      btn.addEventListener('click', () => {
        activateStage(index);
      });

      btn.addEventListener('keydown', (e) => {
        let nextIndex = null;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
          nextIndex = (index + 1) % qfStageButtons.length;
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
          nextIndex = (index - 1 + qfStageButtons.length) % qfStageButtons.length;
        } else if (e.key === 'Home') {
          nextIndex = 0;
        } else if (e.key === 'End') {
          nextIndex = qfStageButtons.length - 1;
        }

        if (nextIndex !== null) {
          e.preventDefault();
          activateStage(nextIndex);
          qfStageButtons[nextIndex].focus();
        }
      });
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
