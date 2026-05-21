/* Upgrade — Floating Chatbot Avatar + Scroll Button Interaction Fix
   Scope: landing floating chatbot/avatar + back-to-top interaction only. */
(function(){
  'use strict';

  function $(selector, root){ return (root || document).querySelector(selector); }

  function reduceMotion(){
    try { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
    catch(e){ return false; }
  }

  function isChatOpen(panel){
    return !!(panel && panel.classList.contains('is-open') && panel.getAttribute('aria-hidden') !== 'true');
  }

  function showAvatar(floatBtn){
    if(!floatBtn) return;
    floatBtn.classList.remove('is-hidden');
    floatBtn.removeAttribute('hidden');
    floatBtn.setAttribute('aria-hidden', 'false');
    floatBtn.style.visibility = 'visible';
    floatBtn.style.opacity = '1';
    floatBtn.style.pointerEvents = 'auto';
  }

  function syncBackToTop(backBtn, panel){
    if(!backBtn) return;
    var open = isChatOpen(panel);
    backBtn.classList.toggle('is-chat-disabled', open);
    backBtn.setAttribute('aria-disabled', open ? 'true' : 'false');
    if(open){
      backBtn.dataset.namaaWasVisible = backBtn.classList.contains('is-visible') ? 'true' : 'false';
      backBtn.classList.remove('is-visible');
      backBtn.setAttribute('tabindex', '-1');
    }else{
      backBtn.removeAttribute('tabindex');
      if(backBtn.dataset.namaaWasVisible === 'true') backBtn.classList.add('is-visible');
      delete backBtn.dataset.namaaWasVisible;
    }
  }

  function syncState(){
    var panel = $('#namaaChatPanel');
    var floatBtn = $('#namaaChatFloat');
    var backBtn = $('#namaaBackToTop');
    if(!panel || !floatBtn) return;
    var open = isChatOpen(panel);

    document.body.classList.toggle('namaa-chat-open', open);
    if(open || !document.body.classList.contains('voice-open')) showAvatar(floatBtn);
    syncBackToTop(backBtn, panel);

    if(open){
      panel.setAttribute('aria-hidden', 'false');
      panel.setAttribute('aria-modal', 'false');
    }
  }

  function openChat(event){
    var panel = $('#namaaChatPanel');
    var floatBtn = $('#namaaChatFloat');
    var input = $('#namaaChatMiniInput');
    if(!panel || !floatBtn) return;
    if(event){ event.preventDefault(); }

    panel.classList.add('is-open');
    panel.setAttribute('aria-hidden', 'false');
    document.body.classList.add('namaa-chat-open');
    showAvatar(floatBtn);
    syncBackToTop($('#namaaBackToTop'), panel);

    window.setTimeout(function(){
      showAvatar(floatBtn);
      syncState();
      try { input && input.focus({preventScroll:true}); }
      catch(e){ input && input.focus(); }
    }, 0);
    window.setTimeout(syncState, 80);
  }

  function closeChat(event){
    var panel = $('#namaaChatPanel');
    var floatBtn = $('#namaaChatFloat');
    if(!panel) return;
    if(event){ event.preventDefault(); event.stopPropagation(); }

    panel.classList.remove('is-open');
    panel.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('namaa-chat-open');
    showAvatar(floatBtn);
    syncBackToTop($('#namaaBackToTop'), panel);

    if(window.gsap && !reduceMotion()){
      try { window.gsap.set(panel, {clearProps:'autoAlpha,visibility,opacity,transform'}); } catch(e) {}
    }
    window.setTimeout(syncState, 40);
  }

  function bind(){
    var panel = $('#namaaChatPanel');
    var floatBtn = $('#namaaChatFloat');
    var closeBtn = $('#namaaChatClose');
    var backBtn = $('#namaaBackToTop');
    if(!panel || !floatBtn) return;

    document.body.classList.add('upgrade-chatbot-avatar-scroll-final');

    if(!floatBtn.dataset.namaaAvatarFinalBound){
      floatBtn.dataset.namaaAvatarFinalBound = 'true';
      floatBtn.addEventListener('click', function(event){
        openChat(event);
        window.setTimeout(syncState, 0);
        window.setTimeout(syncState, 120);
      });
    }

    if(closeBtn && !closeBtn.dataset.namaaAvatarFinalCloseBound){
      closeBtn.dataset.namaaAvatarFinalCloseBound = 'true';
      closeBtn.addEventListener('click', closeChat, true);
      closeBtn.addEventListener('click', closeChat);
    }

    if(backBtn && !backBtn.dataset.namaaAvatarFinalBackBound){
      backBtn.dataset.namaaAvatarFinalBackBound = 'true';
      backBtn.addEventListener('click', function(event){
        if(isChatOpen(panel)){
          event.preventDefault();
          event.stopPropagation();
          return false;
        }
      }, true);
    }

    if(!panel.dataset.namaaAvatarFinalObserved && window.MutationObserver){
      panel.dataset.namaaAvatarFinalObserved = 'true';
      var observer = new MutationObserver(function(){ syncState(); });
      observer.observe(panel, {attributes:true, attributeFilter:['class','aria-hidden']});
    }

    showAvatar(floatBtn);
    syncState();
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();

  window.addEventListener('pageshow', bind);
  window.addEventListener('resize', function(){ window.setTimeout(syncState, 0); }, {passive:true});
  window.addEventListener('scroll', function(){ window.setTimeout(syncState, 0); }, {passive:true});
})();
