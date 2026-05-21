(function () {
  'use strict';

  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.querySelector('.namaa-factory-atmosphere');
  if (!root || reduceMotion) return;

  const page = document.querySelector('.namaa-page');
  const sections = document.querySelectorAll('.hero-section, .compact-showcase, .compact-process, .compact-output, .compact-why, .compact-cta-section');

  document.documentElement.classList.add('namaa-factory-bg-ready');

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  let ticking = false;
  function updateFactoryMotion() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = clamp(window.scrollY / maxScroll, 0, 1);
    root.style.setProperty('--factory-grid-x', `${progress * -32}px`);
    root.style.setProperty('--factory-grid-y', `${progress * 48}px`);
    root.style.setProperty('--factory-scan-y', `${progress * 120}px`);

    sections.forEach((section, index) => {
      const rect = section.getBoundingClientRect();
      const center = rect.left + rect.width / 2;
      const viewportCenter = window.innerWidth / 2;
      const offset = clamp((center - viewportCenter) / Math.max(1, window.innerWidth), -0.4, 0.4);
      const x = 50 + offset * 16 + (index % 2 ? 8 : -8);
      section.style.setProperty('--factory-section-x', `${clamp(x, 24, 76)}%`);
    });
    ticking = false;
  }

  function requestUpdate() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateFactoryMotion);
    }
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate, { passive: true });
  updateFactoryMotion();

  if (window.gsap && page) {
    const nodes = root.querySelectorAll('.factory-node-field span');
    window.gsap.fromTo(root, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.1, ease: 'power2.out' });
    window.gsap.to(nodes, {
      y: (i) => (i % 2 ? -12 : 12),
      x: (i) => (i % 3 ? 8 : -8),
      duration: 5.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      stagger: 0.35
    });
  }
})();
