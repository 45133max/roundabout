/* ============================================================
   THE ROUNDABOUT — MAASTRICHT
   Main JavaScript
   ============================================================ */

(function () {
  'use strict';

  /* ============================================================
     NAV SCROLL BEHAVIOR
     ============================================================ */

  const nav = document.querySelector('.nav');

  function handleNavScroll() {
    if (!nav) return;
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  /* ============================================================
     MOBILE NAV
     ============================================================ */

  const hamburger = document.querySelector('.nav__hamburger');
  const mobileNav = document.querySelector('.nav__mobile');
  const mobileClose = document.querySelector('.nav__mobile__close');
  const overlay = document.querySelector('.nav__overlay');

  function openMobileNav() {
    if (!mobileNav) return;
    mobileNav.classList.add('open');
    overlay && overlay.classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileNav() {
    if (!mobileNav) return;
    mobileNav.classList.remove('open');
    overlay && overlay.classList.remove('show');
    document.body.style.overflow = '';
  }

  hamburger && hamburger.addEventListener('click', openMobileNav);
  mobileClose && mobileClose.addEventListener('click', closeMobileNav);
  overlay && overlay.addEventListener('click', closeMobileNav);

  /* ============================================================
     ACTIVE NAV LINK
     ============================================================ */

  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const allNavLinks = document.querySelectorAll('.nav__links a, .nav__mobile a');

  allNavLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ============================================================
     HERO IMAGE ZOOM
     ============================================================ */

  const heroImg = document.querySelector('.hero__image img');
  if (heroImg) {
    setTimeout(() => {
      heroImg.style.transform = 'scale(1)';
    }, 100);
  }

  /* ============================================================
     REVEAL ANIMATIONS (INTERSECTION OBSERVER)
     ============================================================ */

  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );

    revealEls.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback for older browsers
    revealEls.forEach(el => el.classList.add('visible'));
  }

  /* ============================================================
     LAZY LOADING IMAGES
     ============================================================ */

  const lazyImages = document.querySelectorAll('img[data-src]');

  if ('IntersectionObserver' in window && lazyImages.length) {
    const imageObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            imageObserver.unobserve(img);
          }
        });
      },
      { rootMargin: '200px 0px' }
    );

    lazyImages.forEach(img => imageObserver.observe(img));
  }

  /* ============================================================
     CONTACT FORM
     ============================================================ */

  const contactForm = document.getElementById('contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const btn = contactForm.querySelector('button[type="submit"]');
      const originalText = btn ? btn.textContent : '';

      if (btn) {
        btn.textContent = btn.dataset.sending || 'Verzenden…';
        btn.disabled = true;
      }

      // Simulate send (replace with real backend/Formspree)
      setTimeout(() => {
        const successMsg = document.getElementById('form-success');
        if (successMsg) {
          successMsg.style.display = 'block';
          contactForm.style.display = 'none';
        } else {
          alert(btn ? btn.dataset.success || 'Bericht verzonden!' : 'Verzonden!');
        }
        if (btn) {
          btn.textContent = originalText;
          btn.disabled = false;
        }
      }, 1200);
    });
  }

  /* ============================================================
     SMOOTH ANCHOR SCROLL
     ============================================================ */

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ============================================================
     GALLERY LIGHTBOX (simple)
     ============================================================ */

  const galleryItems = document.querySelectorAll('.gallery-masonry__item img');

  if (galleryItems.length) {
    // Create lightbox
    const lb = document.createElement('div');
    lb.id = 'lightbox';
    lb.style.cssText = `
      position:fixed; inset:0; z-index:9998;
      background:rgba(11,11,11,0.97);
      display:none; align-items:center; justify-content:center;
      cursor:zoom-out;
    `;

    const lbImg = document.createElement('img');
    lbImg.style.cssText = `
      max-width:90vw; max-height:90vh;
      width:auto; height:auto;
      object-fit:contain;
      box-shadow:0 0 80px rgba(0,0,0,0.8);
    `;

    const lbClose = document.createElement('button');
    lbClose.textContent = '×';
    lbClose.style.cssText = `
      position:absolute; top:24px; right:32px;
      background:none; border:none; color:#f1ede5;
      font-size:2.5rem; cursor:pointer; opacity:0.6;
      line-height:1; padding:0;
    `;
    lbClose.onmouseover = () => lbClose.style.opacity = '1';
    lbClose.onmouseout = () => lbClose.style.opacity = '0.6';

    lb.appendChild(lbClose);
    lb.appendChild(lbImg);
    document.body.appendChild(lb);

    function openLightbox(src) {
      lbImg.src = src;
      lb.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      lb.style.display = 'none';
      document.body.style.overflow = '';
    }

    galleryItems.forEach(img => {
      img.style.cursor = 'zoom-in';
      img.addEventListener('click', () => openLightbox(img.src));
    });

    lbClose.addEventListener('click', closeLightbox);
    lb.addEventListener('click', (e) => {
      if (e.target === lb) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });
  }

  /* ============================================================
     PLACEHOLDER IMAGE FALLBACK
     Each image placeholder shows its label if the img fails to load
     ============================================================ */

  document.querySelectorAll('.img-placeholder img').forEach(img => {
    img.addEventListener('error', function () {
      this.style.display = 'none';
    });
    img.addEventListener('load', function () {
      // Hide label overlay when real image loads
      const label = this.parentElement.querySelector('.img-placeholder__label');
      if (label) {
        // Keep label visible so owner sees filename reference
        // Remove this if you want labels hidden on real images:
        // label.style.display = 'none';
      }
    });
  });

  /* ============================================================
     AGE GATE
     ============================================================ */

  var ageGate = document.getElementById('age-gate');
  var ageYesBtn = document.getElementById('age-gate-yes');
  var ageNoBtn = document.getElementById('age-gate-no');

  ageYesBtn && ageYesBtn.addEventListener('click', function () {
    localStorage.setItem('rb_age_verified', 'true');
    ageGate.setAttribute('hidden', '');
    document.body.classList.remove('age-gate-active');
    // Reveal cookie banner shortly after, if consent not yet decided
    setTimeout(maybeShowCookieBanner, 300);
  });

  ageNoBtn && ageNoBtn.addEventListener('click', function () {
    window.location.href = 'https://www.google.com';
  });

  /* ============================================================
     COOKIE CONSENT
     ============================================================ */

  var COOKIE_CONSENT_KEY = 'rb_cookie_consent'; // 'accepted' | 'declined'
  var cookieBanner = document.getElementById('cookie-banner');
  var cookieAcceptBtn = document.getElementById('cookie-accept');
  var cookieDeclineBtn = document.getElementById('cookie-decline');

  function loadMaps() {
    document.querySelectorAll('iframe[data-src]').forEach(function (frame) {
      frame.src = frame.dataset.src;
      frame.removeAttribute('data-src');
      frame.removeAttribute('hidden');
    });
    document.querySelectorAll('.maps-placeholder').forEach(function (el) {
      el.setAttribute('hidden', '');
    });
  }

  function maybeShowCookieBanner() {
    var consent = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (consent === 'accepted') {
      loadMaps();
      return;
    }
    if (consent === 'declined') {
      return;
    }
    cookieBanner && cookieBanner.removeAttribute('hidden');
  }

  // If age already verified on load, check cookie consent right away
  if (localStorage.getItem('rb_age_verified') === 'true') {
    maybeShowCookieBanner();
  }

  cookieAcceptBtn && cookieAcceptBtn.addEventListener('click', function () {
    localStorage.setItem(COOKIE_CONSENT_KEY, 'accepted');
    loadMaps();
    cookieBanner.setAttribute('hidden', '');
  });

  cookieDeclineBtn && cookieDeclineBtn.addEventListener('click', function () {
    localStorage.setItem(COOKIE_CONSENT_KEY, 'declined');
    cookieBanner.setAttribute('hidden', '');
  });

  document.querySelectorAll('.maps-placeholder__btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      localStorage.setItem(COOKIE_CONSENT_KEY, 'accepted');
      loadMaps();
      cookieBanner && cookieBanner.setAttribute('hidden', '');
    });
  });

  var cookieSettingsLink = document.getElementById('cookie-settings-link');
  cookieSettingsLink && cookieSettingsLink.addEventListener('click', function (e) {
    e.preventDefault();
    cookieBanner && cookieBanner.removeAttribute('hidden');
  });

})();
