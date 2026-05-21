(function(){
  'use strict';
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function initButtonFeedback(){
    var buttons = document.querySelectorAll('a, button');
    buttons.forEach(function(btn){
      if(btn.closest('.project-builder-modal, .project-popup')) return;
      if(btn.dataset.motionBound) return;
      btn.dataset.motionBound = '1';
      btn.addEventListener('pointerdown', function(){ btn.classList.add('namaa-pressing'); }, { passive: true });
      btn.addEventListener('pointerup', function(){ btn.classList.remove('namaa-pressing'); }, { passive: true });
      btn.addEventListener('pointerleave', function(){ btn.classList.remove('namaa-pressing'); }, { passive: true });
    });
  }
  document.addEventListener('DOMContentLoaded', function(){
    document.documentElement.classList.add('namaa-motion-ready', 'namaa-motion-v45');
    if(!reducedMotion) document.body.classList.add('namaa-page-entered');
    initButtonFeedback();
  });
})();
