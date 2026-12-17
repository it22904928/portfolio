/* ==========================================================================
   A. A. M. FAHAD — PORTFOLIO INTERACTIONS
   ========================================================================== */

(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     0. CINEMATIC PRELOADER, TERMINAL TYPING & HERO METRIC COUNT-UP
     ------------------------------------------------------------------------ */
  const preloader = document.getElementById('preloader');
  const codeLines = document.querySelectorAll('.qa-terminal-card .code-line');

  function runCountUp(el) {
    const target = Number(el.dataset.target || 0);
    const suffix = el.dataset.suffix || '';
    if (prefersReducedMotion) {
      el.textContent = target + suffix;
      return;
    }
    const duration = 1100;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  function startHeroSequence() {
    document.body.classList.add('loaded');
    // Terminal lines reveal sequentially
    codeLines.forEach((line, idx) => {
      setTimeout(() => line.classList.add('typed'), 260 + idx * 110);
    });
    // Hero metrics count up
    document.querySelectorAll('.count-up').forEach((el, idx) => {
      setTimeout(() => runCountUp(el), 380 + idx * 140);
    });
  }

  if (preloader && !prefersReducedMotion) {
    setTimeout(() => {
      preloader.classList.add('done');
      startHeroSequence();
    }, 820);
  } else {
    preloader?.classList.add('done');
    startHeroSequence();
  }

  /* ------------------------------------------------------------------------
     0B. CUSTOM MAGNETIC CURSOR & MAGNETIC BUTTONS (lauren-waller inspired)
     ------------------------------------------------------------------------ */
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (isFinePointer && !prefersReducedMotion) {
    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    const label = document.getElementById('cursorLabel');

    let cx = -100, cy = -100;
    let rx = -100, ry = -100;

    window.addEventListener('mousemove', (e) => {
      cx = e.clientX;
      cy = e.clientY;
      if (dot) dot.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    }, { passive: true });

    const animateRing = () => {
      rx += (cx - rx) * 0.16;
      ry += (cy - ry) * 0.16;
      if (ring) ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      requestAnimationFrame(animateRing);
    };
    requestAnimationFrame(animateRing);

    // Interactive cursor expansion
    const interactiveEls = document.querySelectorAll('a, button, .project-card, .accordion-trigger');
    interactiveEls.forEach((el) => {
      el.addEventListener('mouseenter', () => {
        ring?.classList.add('active');
        const txt = el.dataset.cursor || (el.classList.contains('project-card') ? 'OPEN' : '');
        if (txt && label) {
          label.textContent = txt;
          ring?.classList.add('has-label');
        }
      });
      el.addEventListener('mouseleave', () => {
        ring?.classList.remove('active', 'has-label');
        if (label) label.textContent = '';
      });
    });

    // Subtle magnetic pull on CTA buttons
    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
        btn.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     0C. SPOTLIGHT SHEEN & 3D TILT ON CARDS
     ------------------------------------------------------------------------ */
  if (isFinePointer && !prefersReducedMotion) {
    document.querySelectorAll('.project-card, .expertise-card, .cert-flagship, .featured-project').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      }, { passive: true });
    });

    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-py * 8).toFixed(2)}deg) rotateY(${(px * 10).toFixed(2)}deg) translateY(-2px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     1. THEME INVERSION TOGGLE (Dark Obsidian <-> Warm Editorial Stone)
     ------------------------------------------------------------------------ */
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeLabel = document.getElementById('themeLabel');

  const applyTheme = (theme) => {
    htmlEl.setAttribute('data-theme', theme);
    if (themeLabel) themeLabel.textContent = theme === 'dark' ? 'STONE' : 'OBSIDIAN';
    try { localStorage.setItem('fahad-theme', theme); } catch (_) {}
  };

  try {
    const saved = localStorage.getItem('fahad-theme');
    if (saved === 'light' || saved === 'dark') applyTheme(saved);
  } catch (_) {}

  themeToggle?.addEventListener('click', () => {
    const next = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });

  /* ------------------------------------------------------------------------
     2. MOBILE MENU TOGGLE
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');

  menuToggle?.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });

  mainNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  /* ------------------------------------------------------------------------
     3. KINETIC GLYPH-DECODE EFFECT (andrevv.com inspired)
     ------------------------------------------------------------------------ */
  const GLYPHS = '✧◦·+*#01';

  function decodeElement(el, duration = 620) {
    if (prefersReducedMotion || !el) return;
    const target = el.getAttribute('data-text') || el.textContent;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const locked = Math.floor(progress * target.length);
      let out = '';
      for (let i = 0; i < target.length; i++) {
        if (i < locked || target[i] === ' ') {
          out += target[i];
        } else {
          out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }
      el.textContent = out;
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    };

    requestAnimationFrame(step);
  }

  document.querySelectorAll('.decode-text').forEach((el, idx) => {
    setTimeout(() => decodeElement(el, 650), idx * 180);
  });

  document.querySelectorAll('.decode-hover').forEach((el) => {
    el.addEventListener('mouseenter', () => decodeElement(el, 380));
  });

  /* ------------------------------------------------------------------------
     4. KINETIC REACTIVE SYMBOL FIELD CANVAS (andrevv.com inspired)
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('symbolCanvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    const symbols = ['·', '◦', '✧', '+', '✿', '☆', '·', '❁'];
    let mouse = { x: -999, y: -999 };
    let ripple = { x: -999, y: -999, r: 0, active: false };
    let width = 0;
    let height = 0;
    const spacing = 56;

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });
    window.addEventListener('click', (e) => {
      ripple = { x: e.clientX, y: e.clientY, r: 0, active: true };
    }, { passive: true });

    const draw = (time) => {
      ctx.clearRect(0, 0, width, height);
      const isLight = htmlEl.getAttribute('data-theme') === 'light';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      if (ripple.active) {
        ripple.r += 11;
        if (ripple.r > Math.max(width, height) * 0.85) ripple.active = false;
      }

      const t = time * 0.0012;
      let idx = 0;
      for (let y = spacing / 2; y < height; y += spacing) {
        for (let x = spacing / 2; x < width; x += spacing) {
          const dist = Math.hypot(x - mouse.x, y - mouse.y);
          const near = Math.max(0, 1 - dist / 210);

          let waveBoost = 0;
          if (ripple.active) {
            const rDist = Math.abs(Math.hypot(x - ripple.x, y - ripple.y) - ripple.r);
            if (rDist < 55) waveBoost = 1 - rDist / 55;
          }

          const energy = Math.min(1, near + waveBoost * 0.85);
          const drift = Math.sin(t + x * 0.012 + y * 0.012) * 2.2;
          const size = Math.round(11 + energy * 7);

          ctx.font = `${size}px "JetBrains Mono", monospace`;

          if (energy > 0.08) {
            ctx.fillStyle = isLight
              ? `rgba(124, 58, 237, ${0.18 + energy * 0.55})`
              : `rgba(196, 118, 255, ${0.18 + energy * 0.65})`;
          } else {
            ctx.fillStyle = isLight
              ? 'rgba(24, 24, 28, 0.14)'
              : 'rgba(255, 255, 255, 0.11)';
          }

          ctx.fillText(symbols[idx % symbols.length], x, y + drift);
          idx++;
        }
      }
      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  }

  /* ------------------------------------------------------------------------
     5. CUSTOM DASHED SCROLL RULER & ACTIVE NAV SPY
     ------------------------------------------------------------------------ */
  const rulerTicks = document.getElementById('rulerTicks');
  const rulerIndicator = document.getElementById('rulerIndicator');
  const rulerPercent = document.getElementById('rulerPercent');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = navLinks
    .map((l) => document.getElementById(l.dataset.section))
    .filter(Boolean);

  const TICK_COUNT = 21;
  const tickEls = [];
  if (rulerTicks) {
    for (let i = 0; i < TICK_COUNT; i++) {
      const t = document.createElement('span');
      t.className = 'ruler-tick' + (i % 5 === 0 ? ' major' : '');
      rulerTicks.appendChild(t);
      tickEls.push(t);
    }
  }

  const onScroll = () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0;

    if (rulerIndicator) {
      rulerIndicator.style.transform = `translateY(${ratio * 178}px)`;
    }
    if (rulerPercent) {
      rulerPercent.textContent = String(Math.round(ratio * 100)).padStart(2, '0') + '%';
    }
    const activeTick = Math.round(ratio * (TICK_COUNT - 1));
    tickEls.forEach((t, i) => t.classList.toggle('active', i === activeTick));

    // Active section highlight
    let current = sections[0]?.id || 'home';
    const offset = window.scrollY + 140;
    for (const sec of sections) {
      if (sec.offsetTop <= offset) current = sec.id;
    }
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === current);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------------
     6. INTERACTIVE PROJECT FILTERING
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });

      projectCards.forEach((card) => {
        const cats = (card.dataset.categories || '').split(' ');
        const show = filter === 'all' || cats.includes(filter);
        card.classList.toggle('hidden', !show);
      });
    });
  });

  /* ------------------------------------------------------------------------
     7. EXPERIENCE ACCORDIONS
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.accordion-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.accordion-item');
      const isOpen = item.classList.toggle('open');
      trigger.setAttribute('aria-expanded', String(isOpen));
      const plus = trigger.querySelector('.acc-plus');
      if (plus) plus.textContent = isOpen ? '−' : '+';
    });
  });

  /* ------------------------------------------------------------------------
     8. CASE STUDY MODAL
     ------------------------------------------------------------------------ */
  const PROJECT_DATA = {
    visage: {
      kicker: 'FEATURED INDUSTRY CASE STUDY · SRI LANKA TELECOM (SLT)',
      title: 'Visage Face Recognition-Based Attendance Marking System',
      summary:
        'Enterprise biometric attendance platform validated across functional, API, performance, security, and environmental dimensions during my QA Internship at Sri Lanka Telecom.',
      bullets: [
        'Authored comprehensive Test Plans and Test Cases covering functional, non-functional, location-based, and environmental conditions — reducing developer clarification emails by ~40%.',
        'Simulated 50 concurrent users with Apache JMeter, isolating an API bottleneck at 40 users and enabling a 30% improvement in API response time.',
        'Created and maintained Postman REST API collections verifying payload schemas, error handling, and response accuracy.',
        'Executed security & anti-spoofing tests including printed photo attacks, 3D mask rejection, rate limiting, and GPS location spoofing.',
        'Built Python (Jupyter Notebook & Matplotlib) scripts to compare automated recognition outputs against manual Excel datasets, discovering a 35% accuracy drop in backlit conditions that led the team to add a pre-processing filter.'
      ],
      tools: ['Apache JMeter', 'Postman', 'Python', 'Jupyter Notebook', 'Matplotlib', 'Excel', 'Security Testing']
    },
    'iot-lock': {
      kicker: 'INDUSTRY HARDWARE & SECURITY QA · SRI LANKA TELECOM (SLT)',
      title: 'IoT-Based Door Lock System',
      summary:
        'Hardware, firmware, and security quality assurance for a connected smart door lock solution built at Sri Lanka Telecom.',
      bullets: [
        'Validated fail-secure behavior under sudden power-loss and recovery scenarios.',
        'Measured door-lock actuation latency across repeated access requests to verify responsiveness.',
        'Executed endurance and repeated load-cycle testing to confirm long-term mechanical and electronic reliability.',
        'Tested security boundaries including unauthorized access attempts and rate limiting.'
      ],
      tools: ['IoT Hardware QA', 'Security Testing', 'Endurance Testing', 'Load-Cycle Validation', 'Test Plans']
    },
    'sqa-web': {
      kicker: '4TH YEAR SQA PROJECT · SLIIT',
      title: 'Website Testing — Selenium WebDriver Suite',
      summary:
        'Structured functional testing and browser automation project designed to validate critical web application workflows.',
      bullets: [
        'Designed end-to-end functional test cases covering core user journeys, edge cases, and form validations.',
        'Implemented automated browser tests using Selenium WebDriver to ensure repeatable regression coverage.',
        'Logged and tracked defects with clear reproduction steps and expected vs. actual outcomes.'
      ],
      tools: ['Selenium WebDriver', 'Selenium IDE', 'Java', 'Functional Testing', 'Test Case Design']
    },
    'ai-math': {
      kicker: 'RESEARCH PROJECT · SLIIT',
      title: 'AI-Powered Mathematics Learning System',
      summary:
        'Undergraduate research project combining REST API quality assurance with machine learning model development and evaluation.',
      bullets: [
        'Conducted REST API testing using Postman to validate learning endpoints and backend responses.',
        'Prepared structured test cases verifying system functionality and edge-case inputs.',
        'Contributed to machine learning model development and quantitative evaluation of prediction performance.'
      ],
      tools: ['Postman', 'Python', 'Machine Learning', 'API Testing', 'Test Cases']
    },
    'fish-mgmt': {
      kicker: 'GROUP PROJECT (2ND YEAR, SEM 2) · SLIIT',
      title: 'Online Fish Management System',
      summary:
        'Web-based supply management application where I built the transportation module and authored formal test documentation.',
      bullets: [
        'Developed the fish transportation module in Java with full MySQL CRUD operations.',
        'Prepared structured test documentation and validated end-to-end module functionality.'
      ],
      tools: ['Java', 'MySQL', 'CRUD', 'Test Documentation']
    },
    snake: {
      kicker: 'INDIVIDUAL PROJECT (2ND YEAR, SEM 2) · SLIIT',
      title: 'Classic Snake Game (Android)',
      summary:
        'Native Android mobile game built from scratch to deepen mobile lifecycle understanding and UI responsiveness.',
      bullets: [
        'Implemented core game loop, collision detection, scoring, and responsive touch controls in Android Studio.',
        'Tested gameplay stability and user interaction edge cases across screen states.'
      ],
      tools: ['Android Studio', 'Java', 'Mobile Development', 'UI Design']
    },
    bringmaalu: {
      kicker: 'HUMAN-COMPUTER INTERACTION PROJECT (3RD YEAR, SEM 1) · SLIIT',
      title: 'Bringmaalu.lk — UX & Wireframing',
      summary:
        'Usability-first interface design project focused on simplifying online seafood shopping journeys.',
      bullets: [
        'Designed complete website wireframes and user interface flows grounded in HCI usability principles.',
        'Evaluated navigation clarity, visual hierarchy, and user experience friction points.'
      ],
      tools: ['HCI', 'Wireframing', 'UI/UX Design', 'Usability']
    },
    property: {
      kicker: 'GROUP PROJECT (2ND YEAR, SEM 1) · SLIIT',
      title: 'Property Prosper — Online Property Management System',
      summary:
        'Full-stack Java web application for property listings and management paired with functional QA validation.',
      bullets: [
        'Developed property management modules in Java implementing complete CRUD operations.',
        'Prepared and executed functional test cases validating data persistence and form handling.'
      ],
      tools: ['Java', 'CRUD', 'Functional Test Cases', 'Web Development']
    }
  };

  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalKicker = document.getElementById('modalKicker');
  const modalTitle = document.getElementById('modalTitle');
  const modalSummary = document.getElementById('modalSummary');
  const modalBullets = document.getElementById('modalBullets');
  const modalPills = document.getElementById('modalPills');

  const openModal = (key) => {
    const data = PROJECT_DATA[key];
    if (!data || !modal) return;
    modalKicker.textContent = data.kicker;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalBullets.innerHTML = data.bullets.map((b) => `<li>${b}</li>`).join('');
    modalPills.innerHTML = data.tools.map((t) => `<span class="pill">${t}</span>`).join('');
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose?.focus();
  };

  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.open-modal-btn').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.project));
  });

  modalClose?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
  });

  /* ------------------------------------------------------------------------
     9. COPY EMAIL BUTTON
     ------------------------------------------------------------------------ */
  const copyBtn = document.getElementById('copyEmailBtn');
  copyBtn?.addEventListener('click', async () => {
    const email = copyBtn.dataset.email;
    const span = copyBtn.querySelector('span');
    try {
      await navigator.clipboard.writeText(email);
      if (span) span.textContent = 'Copied ✓';
      setTimeout(() => { if (span) span.textContent = 'Copy Email'; }, 2000);
    } catch (_) {
      window.location.href = `mailto:${email}`;
    }
  });

  /* ------------------------------------------------------------------------
     10. STAGGERED SCROLL REVEAL & TELEMETRY BAR ANIMATIONS
     ------------------------------------------------------------------------ */
  const reveals = document.querySelectorAll('.reveal');
  const animateBarsIn = (container) => {
    container.querySelectorAll('.bar-fill[data-width]').forEach((bar, i) => {
      setTimeout(() => {
        bar.style.width = bar.dataset.width;
      }, i * 120);
    });
  };

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const siblings = Array.from(entry.target.parentElement?.children || []).filter((c) => c.classList.contains('reveal'));
            const staggerIdx = Math.max(0, siblings.indexOf(entry.target));
            entry.target.style.transitionDelay = `${Math.min(staggerIdx * 70, 280)}ms`;
            entry.target.classList.add('visible');
            animateBarsIn(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => {
      el.classList.add('visible');
      animateBarsIn(el);
    });
  }

  /* ------------------------------------------------------------------------
     11. DEVONSTANK.COM .pre-flex -> .flex-in REVEAL & HORIZONTAL CAROUSEL
     ------------------------------------------------------------------------ */
  const flexEls = document.querySelectorAll('.pre-flex');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const flexIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('flex-in');
            flexIo.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    flexEls.forEach((el) => flexIo.observe(el));
  } else {
    flexEls.forEach((el) => el.classList.add('flex-in'));
  }

  // Horizontal Sliding Carousel (translate3d + Arrow Controls + Mouse/Touch Drag)
  const viewport = document.getElementById('insightsViewport');
  const track = document.getElementById('insightsTrack');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');

  if (viewport && track) {
    const slides = Array.from(track.querySelectorAll('.insight-slide'));
    let currentIndex = 0;

    const getVisibleCount = () => {
      if (window.innerWidth <= 700) return 1;
      if (window.innerWidth <= 1080) return 2;
      return 3;
    };

    const getStepPx = () => {
      const first = slides[0];
      if (!first) return 0;
      const gap = parseFloat(getComputedStyle(track).gap) || 28;
      return first.getBoundingClientRect().width + gap;
    };

    const updateCarousel = () => {
      const maxIndex = Math.max(0, slides.length - getVisibleCount());
      currentIndex = Math.min(Math.max(currentIndex, 0), maxIndex);
      const offset = currentIndex * getStepPx();
      track.style.transform = `translate3d(-${offset}px, 0, 0)`;
      if (prevBtn) prevBtn.disabled = currentIndex === 0;
      if (nextBtn) nextBtn.disabled = currentIndex >= maxIndex;
    };

    prevBtn?.addEventListener('click', () => {
      currentIndex--;
      updateCarousel();
    });

    nextBtn?.addEventListener('click', () => {
      currentIndex++;
      updateCarousel();
    });

    // Pointer drag support (like devonstank.com)
    let isDragging = false;
    let startX = 0;
    let baseOffset = 0;

    viewport.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button, a')) return;
      isDragging = true;
      startX = e.clientX;
      baseOffset = currentIndex * getStepPx();
      viewport.classList.add('dragging');
      viewport.setPointerCapture(e.pointerId);
    });

    viewport.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const delta = e.clientX - startX;
      track.style.transform = `translate3d(${-(baseOffset - delta)}px, 0, 0)`;
    });

    const endDrag = (e) => {
      if (!isDragging) return;
      isDragging = false;
      viewport.classList.remove('dragging');
      const delta = e.clientX - startX;
      if (delta < -50) currentIndex++;
      else if (delta > 50) currentIndex--;
      updateCarousel();
    };

    viewport.addEventListener('pointerup', endDrag);
    viewport.addEventListener('pointercancel', endDrag);
    window.addEventListener('resize', updateCarousel, { passive: true });
    updateCarousel();
  }
})();
