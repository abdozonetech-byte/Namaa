(function(){
  'use strict';

  var initialized = false;
  var reduced = false;
  try { reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch(e) {}

  function qs(sel){ return document.querySelector(sel); }
  function getLang(){
    try { return (localStorage.getItem('namaa_lang') || localStorage.getItem('namaa_language') || document.documentElement.lang || 'fr').slice(0,2).toLowerCase(); }
    catch(e){ return 'fr'; }
  }
  var labels = {
    fr: { chat:'Ouvrir l’assistant Namaa', close:'Fermer l’assistant Namaa', send:'Envoyer', voice:'Mode vocal Namaa' },
    en: { chat:'Open Namaa assistant', close:'Close Namaa assistant', send:'Send', voice:'Namaa voice mode' },
    ar: { chat:'افتح مساعد نماء', close:'إغلاق مساعد نماء', send:'إرسال', voice:'الوضع الصوتي لنماء' }
  };
  function t(key){ return (labels[getLang()] || labels.fr)[key]; }

  function animatePanel(panel, open){
    if(!panel || reduced || !window.gsap) return;
    if(open){
      gsap.fromTo(panel, {autoAlpha:0, y:18, scale:.97}, {autoAlpha:1, y:0, scale:1, duration:.32, ease:'power3.out'});
    } else {
      gsap.to(panel, {autoAlpha:0, y:10, scale:.98, duration:.18, ease:'power2.in'});
    }
  }

  function mount(){
    if(initialized) return;
    var panel = qs('#namaaChatPanel');
    var floatBtn = qs('#namaaChatFloat');
    var closeBtn = qs('#namaaChatClose');
    var input = qs('#namaaChatMiniInput');
    var voiceBtn = qs('#openNamaaVoice');
    if(!panel || !floatBtn) return;
    initialized = true;
    document.body.classList.add('upgrade-26-mobile-chatbot-stability');
    panel.classList.add('namaa-chat-nextgen');
    panel.setAttribute('aria-modal', 'false');
    panel.setAttribute('tabindex', '-1');

    function setLabels(){
      floatBtn.setAttribute('aria-label', t('chat'));
      floatBtn.setAttribute('title', t('chat'));
      if(closeBtn) closeBtn.setAttribute('aria-label', t('close'));
      var send = qs('#namaaChatMiniForm button[type="submit"]');
      if(send) send.setAttribute('aria-label', t('send'));
      if(voiceBtn) voiceBtn.setAttribute('aria-label', t('voice'));
    }

    function openChat(ev){
      if(ev){ ev.preventDefault(); ev.stopPropagation(); }
      panel.classList.add('is-open');
      panel.setAttribute('aria-hidden', 'false');
      document.body.classList.add('namaa-chat-open');
      floatBtn.classList.add('is-hidden');
      animatePanel(panel, true);
      window.setTimeout(function(){ try{ input && input.focus({preventScroll:true}); }catch(e){ input && input.focus(); } }, 80);
    }
    function closeChat(ev){
      if(ev){ ev.preventDefault(); ev.stopPropagation(); }
      panel.classList.remove('is-open');
      panel.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('namaa-chat-open');
      floatBtn.classList.remove('is-hidden');
      animatePanel(panel, false);
    }

    // Capture phase makes this resilient if older handlers exist.
    floatBtn.addEventListener('click', openChat, true);
    closeBtn && closeBtn.addEventListener('click', closeChat, true);
    document.addEventListener('keydown', function(ev){
      if(ev.key === 'Escape' && panel.classList.contains('is-open')) closeChat(ev);
    });
    document.addEventListener('click', function(ev){
      if(!panel.classList.contains('is-open')) return;
      var target = ev.target;
      if(panel.contains(target) || floatBtn.contains(target)) return;
      closeChat(ev);
    }, true);

    // Keep panel in viewport after mobile browser chrome changes or orientation changes.
    ['resize','orientationchange'].forEach(function(type){
      window.addEventListener(type, function(){
        if(panel.classList.contains('is-open')){
          panel.style.maxHeight = 'min(76dvh, 620px)';
        }
      }, {passive:true});
    });

    setLabels();
    window.addEventListener('namaa:language-change', setLabels);
    window.addEventListener('namaa:language-changed', setLabels);
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
