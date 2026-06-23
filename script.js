/* ============================================
   ANGELA — EA PORTFOLIO
   script.js
   ============================================ */

(function () {
  'use strict';

  /* ==========================================
     1. SCROLL REVEAL
     ========================================== */
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  revealElements.forEach(function (el) {
    revealObserver.observe(el);
  });

  /* ==========================================
     2. NAV SCROLL SHADOW
     ========================================== */
  var nav = document.getElementById('nav');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 20) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }, { passive: true });

  /* ==========================================
     3. SMOOTH NAV LINK ACTIVE STATE
     ========================================== */
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.nav-links a');

  var sectionObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.getAttribute('id');
          navLinks.forEach(function (link) {
            link.style.opacity = link.getAttribute('href') === '#' + id ? '1' : '';
            link.style.fontWeight = link.getAttribute('href') === '#' + id ? '500' : '';
          });
        }
      });
    },
    {
      threshold: 0.35,
    }
  );

  sections.forEach(function (section) {
    sectionObserver.observe(section);
  });

  /* ==========================================
     4. BOTTOM TICKER BAND (infinite scroll)
     ========================================== */
  var bottomBand = document.querySelector('.perf-band--bottom .perf-band__inner');

  if (bottomBand) {
    var tickerItems = [
      'Philippines',
      'Remote-Ready',
      'B.S. Information Technology',
      'University of San Carlos, Cebu',
      'Open to Opportunities',
      'mryangelaworks@gmail.com',
      'Executive Assistant',
      'HubSpot · ZoomInfo · Asana',
      'Detail-Oriented',
      'Proactive & Organized',
    ];

    var tickerContent = tickerItems
      .map(function (item) {
        return '<span class="band-item"><strong>' + item + '</strong></span>';
      })
      .join('');

    // Duplicate for seamless loop
    var ticker = document.createElement('div');
    ticker.className = 'band-ticker';
    ticker.innerHTML = tickerContent + tickerContent;
    bottomBand.appendChild(ticker);
  }

  /* ==========================================
     5. HERO NAME — LETTER STAGGER ON LOAD
     ========================================== */
  var heroName = document.querySelector('.hero-name');

  if (heroName) {
    var letters = heroName.textContent.split('');
    heroName.textContent = '';
    heroName.style.opacity = '1';

    letters.forEach(function (letter, i) {
      var span = document.createElement('span');
      span.textContent = letter === ' ' ? '\u00A0' : letter;
      span.style.cssText = [
        'display: inline-block',
        'opacity: 0',
        'transform: translateY(18px)',
        'transition: opacity 0.5s ease ' + (0.08 + i * 0.06) + 's, transform 0.5s ease ' + (0.08 + i * 0.06) + 's',
      ].join(';');
      heroName.appendChild(span);
    });

    // Trigger after a short delay
    setTimeout(function () {
      heroName.querySelectorAll('span').forEach(function (span) {
        span.style.opacity = '1';
        span.style.transform = 'translateY(0)';
      });
    }, 120);
  }

  /* ==========================================
     6. HERO EYEBROW & TAGLINE FADE-IN
     ========================================== */
  var heroEls = document.querySelectorAll(
    '.hero-eyebrow, .hero-subtitle, .hero-tagline, .hero-para'
  );
  heroEls.forEach(function (el, i) {
    el.style.cssText += [
      'opacity: 0',
      'transform: translateY(12px)',
      'transition: opacity 0.55s ease ' + (0.4 + i * 0.12) + 's, transform 0.55s ease ' + (0.4 + i * 0.12) + 's',
    ].join(';');
  });

  setTimeout(function () {
    heroEls.forEach(function (el) {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    });
  }, 100);

  /* ==========================================
     7. SKILL CARD HOVER — SUBTLE LIFT
     ========================================== */
  var skillCards = document.querySelectorAll('.skill-card, .proj-card, .ach-card');

  skillCards.forEach(function (card) {
    card.addEventListener('mouseenter', function () {
      this.style.transform = 'translateY(-2px)';
      this.style.transition = 'transform 0.2s ease, filter 0.2s ease';
    });
    card.addEventListener('mouseleave', function () {
      this.style.transform = 'translateY(0)';
    });
  });

  /* ==========================================
     8. TAG INTERACTION FEEDBACK
     ========================================== */
  var tags = document.querySelectorAll('.tag');
  tags.forEach(function (tag) {
    tag.style.cursor = 'default';
    tag.style.transition = 'background 0.18s ease, color 0.18s ease';
  });

  /* ==========================================
     9. PERF BAND TOP — SUBTLE PARALLAX
     ========================================== */
  var topBand = document.querySelector('.perf-band--top');

  if (topBand && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    window.addEventListener('scroll', function () {
      var scrolled = window.scrollY;
      var bandTop = topBand.offsetTop;
      if (scrolled < bandTop + 200) {
        var inner = topBand.querySelector('.perf-band__inner');
        if (inner) {
          inner.style.transform = 'translateX(' + scrolled * 0.04 + 'px)';
        }
      }
    }, { passive: true });
  }

  /* ==========================================
     10. RESPECT REDUCED MOTION
     ========================================== */
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revealElements.forEach(function (el) {
      el.style.opacity = '1';
      el.style.transform = 'none';
      el.style.transition = 'none';
      el.classList.add('visible');
    });

    heroEls.forEach(function (el) {
      el.style.opacity = '1';
      el.style.transform = 'none';
      el.style.transition = 'none';
    });

    if (heroName) {
      heroName.querySelectorAll('span').forEach(function (span) {
        span.style.opacity = '1';
        span.style.transform = 'none';
        span.style.transition = 'none';
      });
    }

    var ticker2 = document.querySelector('.band-ticker');
    if (ticker2) {
      ticker2.style.animationPlayState = 'paused';
    }
  }

})();
