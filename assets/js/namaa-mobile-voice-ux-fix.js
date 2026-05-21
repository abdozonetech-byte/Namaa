(function(){
  'use strict';
  const BODY_CLASS = 'upgrade-27-mobile-voice-ux';
  const LANG_KEY = 'namaa_lang';
  const copy = {
    fr:{open:'Mode vocal compact', close:'Fermer le mode vocal', fallback:'La voix n’est pas disponible ici. Vous pouvez écrire votre question.', mic:'Si le micro est bloqué, utilisez le mode écrit.', type:'Écrire', voice:'Voix', start:'Démarrer un projet', founder:'Contacter le fondateur'},
    en:{open:'Compact voice mode', close:'Close voice mode', fallback:'Voice is not available here. You can type your question.', mic:'If the microphone is blocked, use typed mode.', type:'Type', voice:'Voice', start:'Start a project', founder:'Contact founder'},
    ar:{open:'وضع صوتي مختصر', close:'إغلاق الوضع الصوتي', fallback:'الصوت غير متاح هنا. يمكنك كتابة سؤالك.', mic:'إذا كان الميكروفون محظوراً، استعمل الكتابة.', type:'اكتب', voice:'الصوت', start:'ابدأ مشروعاً', founder:'تواصل مع المؤسس'}
  };
  function lang(){
    try{return localStorage.getItem(LANG_KEY) || localStorage.getItem('namaa_language') || document.documentElement.lang || 'fr';}
    catch(e){return 'fr';}
  }
  function dict(){return copy[lang()] || copy.fr;}
  function qs(sel, root){return (root || document).querySelector(sel);}
  function qsa(sel, root){return Array.prototype.slice.call((root || document).querySelectorAll(sel));}
  function reduceMotion(){return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;}
  function setOpen(open){
    const overlay = qs('#namaaVoiceOverlay');
    if(!overlay) return;
    overlay.classList.toggle('is-open', !!open);
    overlay.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.classList.toggle('voice-open', !!open);
    if(open){
      overlay.classList.add('namaa-voice-nextgen');
      if(window.gsap && !reduceMotion()){
        const panel = qs('.namaa-voice-panel', overlay);
        window.gsap.fromTo(panel, {autoAlpha:0, y:26, scale:.98}, {autoAlpha:1, y:0, scale:1, duration:.34, ease:'power3.out'});
      }
      const main = qs('#namaaVoiceListen');
      window.setTimeout(function(){ main && main.focus({preventScroll:true}); }, 80);
    } else {
      try{ window.stopListening && window.stopListening(); window.speechSynthesis && window.speechSynthesis.cancel(); }catch(e){}
    }
  }
  function fallbackOpen(event){
    if(event){event.preventDefault(); event.stopPropagation();}
    if(typeof window.openVoiceOverlay === 'function'){
      window.openVoiceOverlay(event);
      const overlay = qs('#namaaVoiceOverlay');
      overlay && overlay.classList.add('namaa-voice-nextgen');
      document.body.classList.add('voice-open');
      return;
    }
    const chatPanel = qs('#namaaChatPanel');
    const chatFloat = qs('#namaaChatFloat');
    if(chatPanel){ chatPanel.classList.remove('is-open'); chatPanel.setAttribute('aria-hidden','true'); }
    if(chatFloat) chatFloat.classList.add('is-hidden');
    setOpen(true);
  }
  function closeVoice(event){
    if(event){event.preventDefault();}
    if(typeof window.closeVoiceOverlay === 'function') window.closeVoiceOverlay();
    else setOpen(false);
    document.body.classList.remove('voice-open');
    const chatFloat = qs('#namaaChatFloat');
    const chatPanel = qs('#namaaChatPanel');
    if(chatFloat && !chatPanel?.classList.contains('is-open')) chatFloat.classList.remove('is-hidden');
  }
  function syncLabels(){
    const d = dict();
    const overlay = qs('#namaaVoiceOverlay');
    const open = qs('#openNamaaVoice');
    if(open){
      const span = qs('span', open); if(span) span.textContent = d.open;
      open.setAttribute('aria-label', d.open);
    }
    if(!overlay) return;
    overlay.classList.add('namaa-voice-nextgen');
    overlay.setAttribute('dir', lang() === 'ar' ? 'rtl' : 'ltr');
    const close = qs('.namaa-voice-close', overlay); if(close) close.setAttribute('aria-label', d.close);
    const type = qs('#namaaVoiceTypeToggle', overlay); if(type && !type.dataset.namaaTouched) type.textContent = d.type;
    const founder = qs('.voice-founder-cta', overlay); if(founder) founder.textContent = d.founder;
    const start = qs('#namaaVoiceStartProject', overlay); if(start) start.textContent = d.start;
    const hint = qs('#namaaVoiceHint', overlay);
    if(hint && /permission|autorisation|إذن|micro|microphone|ميكروفون/i.test(hint.textContent || '')) hint.textContent = d.mic;
  }
  function ensureTypeFallback(){
    const overlay = qs('#namaaVoiceOverlay');
    if(!overlay) return;
    const recognitionSupported = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
    const typeForm = qs('#namaaVoiceTypeForm', overlay);
    const hint = qs('#namaaVoiceHint', overlay);
    if(!recognitionSupported && typeForm){
      typeForm.hidden = false;
      if(hint) hint.textContent = dict().fallback;
    }
  }
  function bind(){
    document.body.classList.add(BODY_CLASS);
    const open = qs('#openNamaaVoice');
    if(open && !open.dataset.namaaVoiceUxBound){
      open.dataset.namaaVoiceUxBound = 'true';
      open.addEventListener('click', fallbackOpen, true);
    }
    qsa('[data-voice-close], .namaa-voice-close').forEach(function(btn){
      if(btn.dataset.namaaVoiceCloseBound) return;
      btn.dataset.namaaVoiceCloseBound = 'true';
      btn.addEventListener('click', closeVoice, true);
    });
    const overlay = qs('#namaaVoiceOverlay');
    if(overlay && !overlay.dataset.namaaVoiceKeyBound){
      overlay.dataset.namaaVoiceKeyBound = 'true';
      document.addEventListener('keydown', function(event){
        if(event.key === 'Escape' && overlay.classList.contains('is-open')) closeVoice(event);
      });
    }
    syncLabels();
    ensureTypeFallback();
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind); else bind();
  window.addEventListener('namaa:language-change', function(){ window.setTimeout(bind, 0); });
  window.addEventListener('namaa:language-changed', function(){ window.setTimeout(bind, 0); });
})();
