/* Upgrade 24 — Mobile Navbar & Menu Fix
   Defensive mobile menu behavior that coexists with the legacy navigation script. */
(function(){
  const MOBILE_QUERY = '(max-width: 991px)';
  const mql = window.matchMedia(MOBILE_QUERY);
  let initialized = false;

  function ready(fn){
    if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn, {once:true});
    else fn();
  }

  function isMobile(){ return mql.matches; }
  function getEls(){
    return {
      toggle: document.getElementById('navToggle'),
      menu: document.getElementById('navMenu'),
      header: document.getElementById('siteHeader')
    };
  }
  function setOpen(open){
    const {toggle, menu} = getEls();
    document.body.classList.toggle('nav-open', !!open && isMobile());
    if(toggle) toggle.setAttribute('aria-expanded', (!!open && isMobile()) ? 'true' : 'false');
    if(menu) menu.setAttribute('aria-hidden', (!!open && isMobile()) ? 'false' : 'true');
  }
  function close(){ setOpen(false); }
  function toggleMenu(event){
    if(!isMobile()) return;
    if(event){ event.preventDefault(); event.stopPropagation(); }
    setOpen(!document.body.classList.contains('nav-open'));
  }
  function bind(){
    if(initialized) return;
    initialized = true;
    const {toggle, menu} = getEls();
    if(!toggle || !menu) return;

    menu.setAttribute('aria-hidden', 'true');
    toggle.addEventListener('click', toggleMenu, true);

    menu.querySelectorAll('a').forEach(function(link){
      link.addEventListener('click', function(){
        if(isMobile()) window.setTimeout(close, 80);
      });
    });

    document.addEventListener('click', function(event){
      if(!isMobile() || !document.body.classList.contains('nav-open')) return;
      const {toggle, menu} = getEls();
      if(!menu || !toggle) return;
      if(menu.contains(event.target) || toggle.contains(event.target)) return;
      close();
    }, true);

    document.addEventListener('keydown', function(event){
      if(event.key === 'Escape') close();
    });

    window.addEventListener('resize', function(){
      if(!isMobile()) close();
    }, {passive:true});

    window.addEventListener('namaa:language-changed', close);
    window.addEventListener('namaa:language-change', close);
  }

  ready(bind);
})();
