/* ===================================================
   DUCINO COFFEE — ALL ANIMATIONS & INTERACTIONS
   =================================================== */
document.addEventListener('DOMContentLoaded', () => {

  /* ──────────────────────────────────────────────────
     10. NAVBAR — LIQUID MORPH ON SCROLL
     ────────────────────────────────────────────────── */
  const navbar = document.getElementById('navbar');
  const shimmer = document.querySelector('.nav-shimmer');
  let lastScroll = 0, shimmerFired = false;

  function updateNavbar() {
    const sy = window.scrollY;
    const progress = Math.min(sy / 100, 1);
    navbar.style.background = `rgba(61,31,10,${progress * 0.97})`;
    navbar.style.padding = `${18 - 8 * progress}px 0`;
    navbar.style.backdropFilter = `blur(${progress * 12}px)`;
    navbar.style.boxShadow = sy > 50 ? '0 4px 30px rgba(0,0,0,.25)' : 'none';
    const logo = navbar.querySelector('.logo');
    if (logo) logo.style.fontSize = `${1.8 - 0.3 * progress}rem`;

    if (sy > 10 && !shimmerFired) {
      shimmerFired = true;
      shimmer.classList.add('active');
      setTimeout(() => { shimmer.classList.remove('active'); shimmerFired = false; }, 700);
    }
    if (sy === 0) shimmerFired = false;
    lastScroll = sy;
  }

  /* ──────────────────────────────────────────────────
     1. HAMBURGER MENU
     ────────────────────────────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('active');
  });
  navLinks.querySelectorAll('a').forEach(l => l.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
  }));

  /* ──────────────────────────────────────────────────
     SMOOTH SCROLL FOR NAV LINKS
     ────────────────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const t = document.querySelector(anchor.getAttribute('href'));
      if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });

  /* ──────────────────────────────────────────────────
     2. HERO ANTIGRAVITY PARTICLES
     ────────────────────────────────────────────────── */
  const hero = document.querySelector('.hero');
  if (hero) {
    const colors = ['#C8860A', '#E8A020', 'rgba(255,248,238,0.6)', '#8B4513'];
    for (let i = 0; i < 20; i++) {
      const p = document.createElement('div');
      p.className = 'hero-particle';
      const sz = 3 + Math.random() * 8;
      p.style.cssText = `
        position:absolute;
        left:${Math.random() * 100}%;
        top:${Math.random() * 100}%;
        width:${sz}px;
        height:${sz * (Math.random() > 0.5 ? 1 : 1.4)}px;
        background:${colors[Math.floor(Math.random() * 4)]};
        border-radius:${Math.random() > 0.5 ? '50%' : '40% 60% 60% 40%'};
        opacity:${0.3 + Math.random() * 0.5};
        animation:particleFloat${i % 4} ${2 + Math.random() * 5}s ease-in-out infinite ${Math.random() * 3}s;
        z-index:2;
        pointer-events:none;
      `;
      hero.appendChild(p);
    }
  }

  /* ──────────────────────────────────────────────────
     3. SECTION REVEALS — IntersectionObserver
     ────────────────────────────────────────────────── */

  // General fade-in
  const fadeObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        fadeObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.fade-in').forEach(el => fadeObs.observe(el));

  // Tagline clip reveal
  const clipObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('clip-visible');
        clipObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.reveal-clip').forEach(el => clipObs.observe(el));

  // Feature icons bounce-in
  const featObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const delay = e.target.dataset.featDelay || '0';
        e.target.style.transitionDelay = delay + 's';
        e.target.classList.add('feat-visible');
        featObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });
  document.querySelectorAll('.feat-reveal').forEach(el => featObs.observe(el));

  // Review cards directional reveal
  const revObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('review-visible');
        revObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.review-card').forEach(el => revObs.observe(el));

  // Quote marks bounce
  const quoteObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('quote-bounce');
        quoteObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.quote-mark').forEach(el => quoteObs.observe(el));

  /* ──────────────────────────────────────────────────
     4. PARALLAX SCROLLING (rAF for 60fps)
     ────────────────────────────────────────────────── */
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  const heroVideo = document.querySelector('.hero-video');

  function updateParallax() {
    const sy = window.scrollY;
    if (heroVideo) heroVideo.style.transform = `translateY(${sy * 0.4}px)`;
    parallaxEls.forEach(el => {
      const factor = parseFloat(el.dataset.parallax);
      el.style.transform = `translateY(${sy * factor}px)`;
    });
  }

  /* ──────────────────────────────────────────────────
     6. PRODUCT CARD — HOVER 3D TILT
     ────────────────────────────────────────────────── */
  document.querySelectorAll('.op-card').forEach(card => {
    card.style.perspective = '800px';
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      const rotX = ((y - r.height / 2) / (r.height / 2)) * -8;
      const rotY = ((x - r.width / 2) / (r.width / 2)) * 8;
      card.style.transform = `translateY(-12px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
      card.style.transition = 'transform 0.15s ease';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s cubic-bezier(0.34,1.56,0.64,1)';
    });
  });

  /* ──────────────────────────────────────────────────
     7. SCROLL PROGRESS RIVER
     ────────────────────────────────────────────────── */
  const scrollFill = document.getElementById('scrollFill');
  const scrollDot = document.getElementById('scrollDot');

  function updateScrollProgress() {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? (window.scrollY / docH) : 0;
    const vh = window.innerHeight;
    if (scrollFill) scrollFill.style.height = `${pct * 100}%`;
    if (scrollDot) scrollDot.style.top = `${pct * (vh - 30)}px`;
  }

  /* ──────────────────────────────────────────────────
     8. FEATURE ICONS — CONTINUOUS FLOAT (after reveal)
     ────────────────────────────────────────────────── */
  const featureIcons = document.querySelectorAll('.feature-icon');
  const floatParams = [
    { dist: 10, dur: 3.2, delay: 0, rot: 0 },
    { dist: 14, dur: 2.8, delay: 0.4, rot: 0 },
    { dist: 8, dur: 3.6, delay: 0.8, rot: 5 },
    { dist: 12, dur: 3.0, delay: 1.2, rot: 0 },
  ];
  const iconFloatObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        featureIcons.forEach((icon, i) => {
          const fp = floatParams[i] || floatParams[0];
          icon.style.animation = `iconFloat${i} ${fp.dur}s ease-in-out ${fp.delay}s infinite`;
        });
        iconFloatObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  const featSection = document.querySelector('.features');
  if (featSection) iconFloatObs.observe(featSection);

  /* ──────────────────────────────────────────────────
     UNIFIED SCROLL HANDLER (rAF throttled)
     ────────────────────────────────────────────────── */
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        updateNavbar();
        updateParallax();
        updateScrollProgress();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  // Initial calls
  updateNavbar();
  updateScrollProgress();

});
