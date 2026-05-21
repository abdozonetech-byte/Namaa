/* Upgrade 29 — Mobile Menu Overlay Bug Fix
   Ensures the menu panel and backdrop open/close together on mobile. */
(function(){
  'use strict';
  const MOBILE_QUERY = '(max-width: 991px)';
  const mql = window.matchMedia ? window.matchMedia(MOBILE_QUERY) : {matches:false};

  function ready(fn){
    if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn, {once:true});
    else fn();
  }
  function isMobile(){ return !!mql.matches; }
  function getToggle(){ return document.getElementById('navToggle'); }
  function getMenu(){ return document.getElementById('navMenu'); }

  function ensureBackdrop(){
    let backdrop = document.getElementById('namaaMobileMenuBackdrop');
    if(!backdrop){
      backdrop = document.createElement('button');
      backdrop.type = 'button';
      backdrop.id = 'namaaMobileMenuBackdrop';
      backdrop.className = 'namaa-mobile-menu-backdrop';
      backdrop.setAttribute('aria-label', 'Close navigation');
      document.body.appendChild(backdrop);
    }
    return backdrop;
  }

  function setOpen(open){
    const shouldOpen = !!open && isMobile();
    const toggle = getToggle();
    const menu = getMenu();
    const backdrop = ensureBackdrop();
    document.body.classList.toggle('nav-open', shouldOpen);
    document.body.classList.toggle('namaa-mobile-menu-open', shouldOpen);
    if(toggle) toggle.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
    if(menu){
      menu.setAttribute('aria-hidden', shouldOpen ? 'false' : 'true');
      menu.classList.toggle('is-open', shouldOpen);
      // Inline guard beats older stylesheet display:none conflicts.
      if(shouldOpen){
        menu.style.display = 'grid';
        menu.style.visibility = 'visible';
        menu.style.opacity = '1';
        menu.style.pointerEvents = 'auto';
      }else{
        menu.style.removeProperty('display');
        menu.style.removeProperty('visibility');
        menu.style.removeProperty('opacity');
        menu.style.removeProperty('pointer-events');
      }
    }
    backdrop.setAttribute('aria-hidden', shouldOpen ? 'false' : 'true');
  }

  function close(){ setOpen(false); }
  function normalize(){ setOpen(document.body.classList.contains('nav-open')); }

  function bind(){
    const toggle = getToggle();
    const menu = getMenu();
    const backdrop = ensureBackdrop();
    if(!toggle || !menu) return;

    menu.setAttribute('aria-hidden', document.body.classList.contains('nav-open') ? 'false' : 'true');
    backdrop.addEventListener('click', close, true);

    // Run after legacy handlers so we keep their intended open/close state but fix the visual bug.
    toggle.addEventListener('click', function(){
      if(!isMobile()) return;
      window.setTimeout(normalize, 0);
      window.setTimeout(normalize, 60);
    }, true);

    menu.querySelectorAll('a[href^="#"], a[href], .compact-nav-cta').forEach(function(item){
      if(item.dataset.namaaMenu29) return;
      item.dataset.namaaMenu29 = 'true';
      item.addEventListener('click', function(){ if(isMobile()) window.setTimeout(close, 80); }, true);
    });

    document.addEventListener('keydown', function(event){ if(event.key === 'Escape') close(); }, true);
    window.addEventListener('resize', function(){ if(!isMobile()) close(); }, {passive:true});
    window.addEventListener('orientationchange', function(){ window.setTimeout(normalize, 140); }, {passive:true});
    window.addEventListener('namaa:language-change', close);
    window.addEventListener('namaa:language-changed', close);

    document.body.classList.add('upgrade-29-mobile-menu-overlay-fix');
    normalize();
  }

  ready(bind);
})();
