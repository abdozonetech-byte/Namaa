(function(){
  'use strict';

  var REDUCED = false;
  try { REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch(e) {}

  var I18N = {
    fr: { chat: 'Ouvrir l’assistant Namaa', top: 'Retour en haut' },
    en: { chat: 'Open Namaa assistant', top: 'Back to top' },
    ar: { chat: 'افتح مساعد نماء', top: 'العودة إلى الأعلى' }
  };

  function getLang(){
    try {
      return localStorage.getItem('namaa_lang') || localStorage.getItem('namaa_language') || document.documentElement.lang || 'fr';
    } catch(e) { return document.documentElement.lang || 'fr'; }
  }

  function t(key){
    var lang = (getLang() || 'fr').slice(0,2).toLowerCase();
    return (I18N[lang] || I18N.fr)[key];
  }

  function forceTopOnReload(){
    try {
      if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    } catch(e) {}
    // Run twice because some mobile browsers restore scroll after DOMContentLoaded.
    window.scrollTo(0, 0);
    window.setTimeout(function(){ window.scrollTo(0, 0); }, 80);
  }

  function animateIn(el){
    if(!el) return;
    if(window.gsap && !REDUCED){
      gsap.fromTo(el, {autoAlpha:0, y:14, scale:.92}, {autoAlpha:1, y:0, scale:1, duration:.46, ease:'power3.out', delay:.18});
    }
  }

  function smoothTop(){
    if(window.gsap && !REDUCED && window.ScrollToPlugin){
      gsap.to(window, {duration:.9, scrollTo:{y:0}, ease:'power3.inOut'});
      return;
    }
    window.scrollTo({top:0, behavior: REDUCED ? 'auto' : 'smooth'});
  }

  function mount(){
    forceTopOnReload();

    var chatBtn = document.getElementById('namaaChatFloat');
    var backBtn = document.getElementById('namaaBackToTop');
    var hero = document.querySelector('.hero-section, .hero-area, header, main');

    if(chatBtn){
      chatBtn.setAttribute('aria-label', t('chat'));
      chatBtn.setAttribute('title', t('chat'));
      chatBtn.classList.add('namaa-assistant-avatar-only');
      // Keep the accessible text only; visual label is hidden by CSS.
      var span = chatBtn.querySelector('span');
      if(span) span.classList.add('sr-only');
      animateIn(chatBtn);
    }

    if(backBtn){
      backBtn.setAttribute('aria-label', t('top'));
      backBtn.setAttribute('title', t('top'));
      backBtn.addEventListener('click', function(ev){
        ev.preventDefault();
        smoothTop();
      });
      animateIn(backBtn);
    }

    var ticking = false;
    function syncBackButton(){
      ticking = false;
      if(!backBtn) return;
      var threshold = Math.max(420, (window.innerHeight || 800) * .55);
      var visible = (window.scrollY || document.documentElement.scrollTop || 0) > threshold;
      backBtn.classList.toggle('is-visible', visible);
    }
    function onScroll(){
      if(!ticking){
        ticking = true;
        window.requestAnimationFrame(syncBackButton);
      }
    }
    window.addEventListener('scroll', onScroll, {passive:true});
    window.addEventListener('resize', onScroll, {passive:true});
    syncBackButton();

    // Keep floating controls away from final CTA/footer on very small viewports.
    if(hero && 'IntersectionObserver' in window && backBtn && chatBtn){
      var observer = new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
          document.body.classList.toggle('namaa-hero-in-view', entry.isIntersecting);
        });
      }, {threshold:.18});
      observer.observe(hero);
    }
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
  window.addEventListener('namaa:language-change', function(){
    var chatBtn = document.getElementById('namaaChatFloat');
    var backBtn = document.getElementById('namaaBackToTop');
    if(chatBtn){ chatBtn.setAttribute('aria-label', t('chat')); chatBtn.setAttribute('title', t('chat')); }
    if(backBtn){ backBtn.setAttribute('aria-label', t('top')); backBtn.setAttribute('title', t('top')); }
  });
})();
