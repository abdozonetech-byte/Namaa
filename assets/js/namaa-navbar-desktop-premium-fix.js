(function(){
  const header = document.getElementById('siteHeader');
  if(!header) return;
  const mql = window.matchMedia('(min-width: 992px)');
  let ticking = false;
  function update(){
    ticking = false;
    if(!mql.matches){
      header.classList.remove('is-scrolled');
      return;
    }
    header.classList.toggle('is-scrolled', window.scrollY > 18);
  }
  function onScroll(){
    if(!ticking){
      ticking = true;
      requestAnimationFrame(update);
    }
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  window.addEventListener('resize', onScroll, {passive:true});
  if(mql.addEventListener) mql.addEventListener('change', update);
  update();
})();
