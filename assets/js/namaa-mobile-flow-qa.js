/* Upgrade 28 — Full Mobile Flow QA
   Defensive coordinator for mobile menu/chat/voice/language/scroll flow. */
(function(){
  'use strict';
  const MOBILE = '(max-width: 991px)';
  const mql = window.matchMedia ? window.matchMedia(MOBILE) : {matches:false};
  const $ = (sel, root=document) => root.querySelector(sel);
  const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));

  function lang(){
    try{return (localStorage.getItem('namaa_lang') || localStorage.getItem('namaa_language') || document.documentElement.lang || 'fr').slice(0,2).toLowerCase();}
    catch(e){return 'fr';}
  }
  function isMobile(){return !!mql.matches;}
  function setDir(){
    const l = lang();
    document.documentElement.lang = l;
    document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
    document.body.classList.toggle('is-arabic-ui', l === 'ar');
  }
  function closeMobileMenu(){
    document.body.classList.remove('nav-open','namaa-mobile-menu-open');
    const toggle = $('#navToggle');
    const menu = $('#navMenu');
    if(toggle) toggle.setAttribute('aria-expanded','false');
    if(menu) menu.setAttribute('aria-hidden','true');
  }
  function closeChat(){
    const panel = $('#namaaChatPanel');
    const float = $('#namaaChatFloat');
    if(panel){ panel.classList.remove('is-open'); panel.setAttribute('aria-hidden','true'); }
    if(float){ float.classList.remove('is-hidden'); }
    document.body.classList.remove('namaa-chat-open');
  }
  function closeVoice(){
    const overlay = $('#namaaVoiceOverlay');
    if(overlay){ overlay.classList.remove('is-open'); overlay.setAttribute('aria-hidden','true'); }
    document.body.classList.remove('voice-open');
    try{ window.speechSynthesis && window.speechSynthesis.cancel(); }catch(e){}
  }
  function syncModalState(){
    const open = document.body.classList.contains('nav-open') || document.body.classList.contains('namaa-chat-open') || document.body.classList.contains('voice-open');
    document.body.classList.toggle('namaa-flow-modal-open', !!open && isMobile());
  }
  function ensureOneOverlay(active){
    if(active !== 'menu') closeMobileMenu();
    if(active !== 'chat') closeChat();
    if(active !== 'voice') closeVoice();
    window.setTimeout(syncModalState, 0);
  }
  function bindOverlayCoordinator(){
    const navToggle = $('#navToggle');
    const chatBtn = $('#namaaChatFloat');
    const voiceBtn = $('#openNamaaVoice');
    if(navToggle && !navToggle.dataset.namaaFlowQa){
      navToggle.dataset.namaaFlowQa = 'true';
      navToggle.addEventListener('click', function(){ if(isMobile()) window.setTimeout(function(){ ensureOneOverlay(document.body.classList.contains('nav-open') ? 'menu' : null); }, 20); }, true);
    }
    if(chatBtn && !chatBtn.dataset.namaaFlowQa){
      chatBtn.dataset.namaaFlowQa = 'true';
      chatBtn.addEventListener('click', function(){ if(isMobile()) window.setTimeout(function(){ ensureOneOverlay('chat'); document.body.classList.add('namaa-chat-open'); syncModalState(); }, 20); }, true);
    }
    if(voiceBtn && !voiceBtn.dataset.namaaFlowQa){
      voiceBtn.dataset.namaaFlowQa = 'true';
      voiceBtn.addEventListener('click', function(){ if(isMobile()) window.setTimeout(function(){ ensureOneOverlay('voice'); document.body.classList.add('voice-open'); syncModalState(); }, 20); }, true);
    }
    $$('[data-voice-close], .namaa-voice-close, #namaaChatClose').forEach(function(btn){
      if(btn.dataset.namaaFlowClose) return;
      btn.dataset.namaaFlowClose = 'true';
      btn.addEventListener('click', function(){ window.setTimeout(syncModalState, 40); }, true);
    });
  }
  function bindLinkFlow(){
    $$('a[href^="#"]').forEach(function(link){
      if(link.dataset.namaaFlowLink) return;
      link.dataset.namaaFlowLink = 'true';
      link.addEventListener('click', function(){
        if(isMobile()) closeMobileMenu();
        window.setTimeout(syncModalState, 80);
      }, true);
    });
  }
  function protectViewport(){
    document.documentElement.style.setProperty('--namaa-vh', (window.innerHeight * 0.01) + 'px');
  }
  function runChecks(){
    setDir();
    bindOverlayCoordinator();
    bindLinkFlow();
    protectViewport();
    document.body.classList.add('upgrade-28-mobile-flow-qa');
    syncModalState();
  }
  function ready(fn){
    if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn, {once:true});
    else fn();
  }
  ready(runChecks);
  ['resize','orientationchange'].forEach(function(evt){ window.addEventListener(evt, function(){ protectViewport(); if(!isMobile()){ closeMobileMenu(); document.body.classList.remove('namaa-flow-modal-open'); } }, {passive:true}); });
  window.addEventListener('namaa:language-change', function(){ window.setTimeout(runChecks,0); });
  window.addEventListener('namaa:language-changed', function(){ window.setTimeout(runChecks,0); });
})();
