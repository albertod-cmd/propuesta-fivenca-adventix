/* ==========================================================================
   ADVENTIX × FIVENCA — FLUID SCROLL, SMART AUTO-HIDE NAV, SPLINE 3D & STITCH
   ========================================================================== */
(function () {
  'use strict';

  /* 1. Smart Auto-Hide Header: disappears on scroll down, reappears on scroll up */
  const nav = document.querySelector('.nav');
  let lastY = window.scrollY || 0;
  let ticking = false;

  function updateHeader() {
    const y = Math.max(0, window.scrollY || 0);
    const delta = y - lastY;

    if (nav) {
      nav.classList.toggle('is-scrolled', y > 24);
      const mobileSheetOpen = nav.classList.contains('is-open');

      if (!mobileSheetOpen) {
        if (y <= 48) {
          nav.classList.remove('is-hidden');
        } else if (delta > 6 && y > 88) {
          nav.classList.add('is-hidden');
        } else if (delta < -5) {
          nav.classList.remove('is-hidden');
        }
      }
    }

    lastY = y;
    ticking = false;
  }

  window.addEventListener(
    'scroll',
    function () {
      if (!ticking) {
        window.requestAnimationFrame(updateHeader);
        ticking = true;
      }
    },
    { passive: true }
  );
  updateHeader();

  /* 2. Interactive Pointer & Scroll Bridge for 3D Spline Fivenca Hero */
  const heroSection = document.getElementById('inicio');
  const splineFrame = document.getElementById('spline-fivenca-hero');
  let heroPointerX = 0.5;
  let heroPointerY = 0.5;

  function pushSplineState() {
    if (!splineFrame || !splineFrame.contentWindow || !heroSection) return;
    const rect = heroSection.getBoundingClientRect();
    const h = Math.max(rect.height, 1);
    const scrollProgress = Math.max(0, Math.min(1, -rect.top / (h * 0.85)));
    try {
      splineFrame.contentWindow.postMessage(
        {
          type: 'fivenca-spline',
          pointerX: heroPointerX,
          pointerY: heroPointerY,
          scroll: scrollProgress,
        },
        '*'
      );
    } catch (_) {
      /* cross-origin safe */
    }
  }

  window.addEventListener(
    'pointermove',
    function (e) {
      heroPointerX = Math.max(0, Math.min(1, e.clientX / Math.max(window.innerWidth, 1)));
      heroPointerY = Math.max(0, Math.min(1, e.clientY / Math.max(window.innerHeight, 1)));
      pushSplineState();
    },
    { passive: true }
  );

  window.addEventListener('scroll', pushSplineState, { passive: true });
  if (splineFrame) {
    splineFrame.addEventListener('load', function () {
      pushSplineState();
      setTimeout(pushSplineState, 500);
    });
  }

  /* 3. Active Section Highlight in Menu while scrolling */
  const navLinks = Array.from(document.querySelectorAll('.nav__links .nav__link[href^="#"]'));
  const trackedSections = navLinks
    .map(function (a) {
      const id = a.getAttribute('href').slice(1);
      const sec = document.getElementById(id);
      return sec ? { link: a, sec: sec } : null;
    })
    .filter(Boolean);

  function syncActiveNav() {
    const probe = (window.scrollY || 0) + window.innerHeight * 0.32;
    let current = null;
    for (let i = 0; i < trackedSections.length; i++) {
      if (trackedSections[i].sec.offsetTop <= probe) {
        current = trackedSections[i];
      }
    }
    trackedSections.forEach(function (item) {
      item.link.classList.toggle('is-current', item === current);
    });
  }
  window.addEventListener('scroll', syncActiveNav, { passive: true });
  syncActiveNav();

  /* 4. Scroll-driven Workflow Progress Line */
  const wfTimeline = document.querySelector('.workflow-timeline');
  function syncWorkflowLine() {
    if (!wfTimeline) return;
    const rect = wfTimeline.getBoundingClientRect();
    const vh = window.innerHeight || 900;
    const raw = (vh * 0.68 - rect.top) / Math.max(rect.height, 1);
    const pct = Math.max(8, Math.min(100, raw * 100));
    wfTimeline.style.setProperty('--wf-progress', pct.toFixed(1) + '%');
  }
  window.addEventListener('scroll', syncWorkflowLine, { passive: true });
  syncWorkflowLine();

  /* 5. Gentle Editorial Scroll Reveals */
  const revealEls = document.querySelectorAll('.flow-reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.06 }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* 6. Responsive 1440px Desktop Viewport Scaler for Google Stitch Prototypes */
  const rawHeights = {
    'vista-1': 840,
    'vista-2': 880,
    'vista-3': 880,
    'vista-4': 920,
  };

  function layoutStitchViewports() {
    document.querySelectorAll('.stitch-viewport').forEach(function (vp) {
      const vid = vp.getAttribute('data-stitch-id');
      const w = vp.clientWidth || 1200;
      const scale = Math.min(1, w / 1440);
      const rawH = rawHeights[vid] || 860;
      vp.style.setProperty('--scale-factor', scale.toFixed(5));
      vp.style.setProperty('--raw-h', rawH + 'px');
      vp.style.setProperty('--scaled-h', Math.round(rawH * scale) + 'px');
    });
  }

  window.addEventListener('message', function (ev) {
    const d = ev.data;
    if (d && d.type === 'stitch-height' && d.id && typeof d.height === 'number') {
      rawHeights[d.id] = Math.max(720, Math.min(1350, Math.ceil(d.height)));
      layoutStitchViewports();
    }
  });

  window.addEventListener('resize', layoutStitchViewports);
  window.addEventListener('load', layoutStitchViewports);
  layoutStitchViewports();
})();
