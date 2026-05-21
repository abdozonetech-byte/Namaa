(function(){
  'use strict';

  var root = document.documentElement;
  var body = document.body;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var gsapReady = Boolean(window.gsap);

  root.classList.add('namaa-gsap-foundation');
  if(!gsapReady){
    root.classList.add('namaa-gsap-unavailable');
    return;
  }
  if(reduceMotion){
    root.classList.add('namaa-reduced-motion');
    return;
  }

  var gsap = window.gsap;
  gsap.config({ nullTargetWarn: false, force3D: true });

  function qsa(selector, scope){
    return Array.prototype.slice.call((scope || document).querySelectorAll(selector));
  }

  function safeSet(targets, vars){
    if(!targets || (Array.isArray(targets) && !targets.length)) return;
    gsap.set(targets, vars);
  }

  function safeTo(targets, vars){
    if(!targets || (Array.isArray(targets) && !targets.length)) return;
    gsap.to(targets, vars);
  }

  function revealGroup(targets, opts){
    if(!targets || !targets.length) return;
    opts = opts || {};
    gsap.fromTo(targets,
      { autoAlpha: 0, y: opts.y || 26, scale: opts.scale || 1, filter: opts.blur ? 'blur(' + opts.blur + 'px)' : 'blur(0px)' },
      { autoAlpha: 1, y: 0, scale: 1, filter: 'blur(0px)', duration: opts.duration || .74, stagger: opts.stagger || .07, delay: opts.delay || 0, ease: opts.ease || 'power3.out', clearProps: opts.clear || 'filter,visibility' }
    );
  }

  function revealOnView(selector, opts){
    var targets = qsa(selector).filter(function(el){ return !el.dataset.v45Animated; });
    if(!targets.length) return;
    opts = opts || {};
    targets.forEach(function(el){
      el.dataset.v45Animated = '1';
      safeSet(el, { autoAlpha: 0, y: opts.y || 34, filter: opts.blur ? 'blur(' + opts.blur + 'px)' : 'blur(0px)' });
    });

    if(!('IntersectionObserver' in window)){
      revealGroup(targets, opts);
      return;
    }

    var observer = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(!entry.isIntersecting) return;
        var el = entry.target;
        var inner = qsa('.compact-heading, .preview-copy, .preview-proof-row span, .compact-proof-card, .compact-output-grid article, .why-row > div, .next-flow-steps article, .next-actions, .namaa-dashboard-mockup, .mockup-stage-list span, .mockup-kpi-row span, .mockup-card-grid span', el);
        gsap.to(el, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: .72, ease: 'power3.out', clearProps: 'filter,visibility' });
        if(inner.length){
          gsap.fromTo(inner,
            { autoAlpha: 0, y: 18 },
            { autoAlpha: 1, y: 0, duration: .56, stagger: .055, delay: .08, ease: 'power3.out', clearProps: 'transform,opacity,visibility' }
          );
        }
        observer.unobserve(el);
      });
    }, { threshold: .16, rootMargin: '0px 0px -10% 0px' });
    targets.forEach(function(el){ observer.observe(el); });
  }

  function bindMagneticButtons(){
    if(window.innerWidth < 900) return;
    qsa('.landing-pro-v45 .hero-idea-submit, .landing-pro-v45 .section-main-cta, .landing-pro-v45 .btn-start-project').forEach(function(btn){
      if(btn.dataset.v45Magnet) return;
      btn.dataset.v45Magnet = '1';
      btn.addEventListener('pointermove', function(event){
        var rect = btn.getBoundingClientRect();
        var x = (event.clientX - rect.left - rect.width / 2) * .12;
        var y = (event.clientY - rect.top - rect.height / 2) * .18;
        gsap.to(btn, { x: x, y: y, duration: .28, ease: 'power3.out' });
      }, { passive: true });
      btn.addEventListener('pointerleave', function(){
        gsap.to(btn, { x: 0, y: 0, duration: .45, ease: 'elastic.out(1,.55)' });
      }, { passive: true });
    });
  }

  function initLanding(){
    if(!body.classList.contains('landing-page')) return;

    // Kill legacy landing tweens if another animation file already touched these nodes.
    gsap.killTweensOf('.hero-content > *, .hero-visual, .service-chip, .namaa-dashboard-mockup, [data-v45-section], [data-namaa-flow]');

    var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    safeSet('.site-header', { autoAlpha: 0, y: -14 });
    safeSet('.hero-content > *', { autoAlpha: 0, y: 30 });
    safeSet('.hero-visual', { autoAlpha: 0, y: 28, scale: .965 });
    safeSet('.service-chip', { autoAlpha: 0, scale: .82 });

    tl.to('.site-header', { autoAlpha: 1, y: 0, duration: .48 })
      .to('.hero-content > *', { autoAlpha: 1, y: 0, duration: .68, stagger: .065 }, '-=.18')
      .to('.hero-visual', { autoAlpha: 1, y: 0, scale: 1, duration: .82 }, '-=.48')
      .to('.service-chip', { autoAlpha: 1, scale: 1, duration: .46, stagger: .04 }, '-=.42');

    safeTo('.hero-image', { y: -9, rotate: .35, duration: 4.8, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    safeTo('.hero-orbit-ring', { rotate: 360, duration: 42, repeat: -1, ease: 'none', transformOrigin: '50% 50%' });
    safeTo('.mockup-card-large i', { scaleX: .72, transformOrigin: 'left center', duration: 1.9, repeat: -1, yoyo: true, stagger: .18, ease: 'sine.inOut' });
    safeTo('.mockup-stage-list span', { y: -3, duration: 2.8, repeat: -1, yoyo: true, stagger: .18, ease: 'sine.inOut' });
    safeTo('.mockup-mobile-card', { y: -6, duration: 3.6, repeat: -1, yoyo: true, ease: 'sine.inOut' });

    revealOnView('[data-v45-section], .compact-footer', { y: 32, blur: 2, duration: .78 });
    bindMagneticButtons();
  }

  function initPopupFlow(){
    var modal = document.getElementById('projectBuilderModal');
    if(!modal) return;
    var lastOpen = modal.classList.contains('is-open');
    var observer = new MutationObserver(function(){
      var isOpen = modal.classList.contains('is-open');
      if(isOpen && !lastOpen){
        var panel = modal.querySelector('.project-builder-panel');
        var activeStep = modal.querySelector('.wizard-step.is-active');
        gsap.fromTo(panel, { autoAlpha: 0, y: 22, scale: .975 }, { autoAlpha: 1, y: 0, scale: 1, duration: .42, ease: 'power3.out' });
        if(activeStep) gsap.fromTo(activeStep, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: .32, delay: .06, ease: 'power3.out' });
      }
      lastOpen = isOpen;
    });
    observer.observe(modal, { attributes: true, attributeFilter: ['class'] });
  }

  function initFactory(){
    if(body.dataset.page !== 'factory') return;
    revealGroup(qsa('.factory-mini-header, .factory-panel'), { y: 24, duration: .58, stagger: .07 });
    safeTo('.factory-agent-orb', { y: -10, duration: 2.8, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  }

  function initDashboard(){
    if(body.dataset.page !== 'result') return;
    revealOnView('.v06-card, .v09-slot, .v34-mini-card, .v32-panel-card', { y: 18, duration: .48, stagger: .04 });
  }

  document.addEventListener('DOMContentLoaded', function(){
    root.classList.add('namaa-gsap-ready', 'namaa-gsap-v45');
    initLanding();
    initPopupFlow();
    initFactory();
    initDashboard();
  });
})();

/* Upgrade 54 — extra landing section animation polish */
(function(){
  function runV54(){
    var body=document.body;
    if(!body || !body.classList.contains('landing-ultra-v54')) return;
    body.classList.add('v54-ready');
    var reduce=window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(reduce || !window.gsap) return;
    var gsap=window.gsap;
    gsap.set(['.landing-ultra-v54 [data-v45-section]','.landing-ultra-v54 .compact-output-grid article','.landing-ultra-v54 .why-row > div','.landing-ultra-v54 .next-flow-steps article'], {opacity:0, y:34});
    var reveal=function(el, opts){
      opts=opts||{};
      if(!el) return;
      gsap.to(el, Object.assign({opacity:1,y:0,duration:.85,ease:'power3.out',clearProps:'willChange'}, opts));
    };
    var observer=new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(!entry.isIntersecting) return;
        var target=entry.target;
        if(target.matches('.compact-output-grid,.why-row,.next-flow-steps')){
          gsap.to(target.children,{opacity:1,y:0,duration:.78,stagger:.075,ease:'power3.out',clearProps:'willChange'});
        }else{
          reveal(target);
        }
        observer.unobserve(target);
      });
    },{threshold:.16,rootMargin:'0px 0px -8% 0px'});
    document.querySelectorAll('.landing-ultra-v54 [data-v45-section],.landing-ultra-v54 .compact-output-grid,.landing-ultra-v54 .why-row,.landing-ultra-v54 .next-flow-steps').forEach(function(el){observer.observe(el);});
    gsap.to('.landing-ultra-v54 .compact-avatar-frame',{y:-10,duration:3.6,repeat:-1,yoyo:true,ease:'sine.inOut'});
    gsap.to('.landing-ultra-v54 .service-chip',{y:-5,duration:2.8,repeat:-1,yoyo:true,ease:'sine.inOut',stagger:.18});
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',runV54); else runV54();
})();
