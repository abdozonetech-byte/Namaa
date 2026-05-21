(function(){
  'use strict';

  const categoryLabelsByLang = {
    en:{health:'Health / Clinic', beauty:'Beauty / Wellness', food:'Restaurant / Food', retail:'Retail / E-commerce', services:'Agency / Services', education:'Education / Training', realestate:'Real Estate', tourism:'Tourism / Hospitality', fitness:'Sports / Fitness', craft:'Craft / Local Product', tech:'Technology / SaaS', media:'Media / Content', agriculture:'Agriculture / Local Product', delivery:'Transport / Delivery', events:'Events / Entertainment', homeServices:'Home Services'},
    fr:{health:'Santé / Clinique', beauty:'Beauté / Bien-être', food:'Restaurant / Food', retail:'Commerce / E-commerce', services:'Agence / Services', education:'Éducation / Formation', realestate:'Immobilier', tourism:'Tourisme / Hôtellerie', fitness:'Sport / Fitness', craft:'Artisanat / Produit local', tech:'Technologie / SaaS', media:'Média / Contenu', agriculture:'Agriculture / Produit local', delivery:'Transport / Livraison', events:'Événements / Divertissement', homeServices:'Services à domicile'},
    ar:{health:'الصحة / عيادة', beauty:'الجمال / العناية', food:'مطعم / أكل', retail:'تجارة / E-commerce', services:'وكالة / خدمات', education:'تعليم / تكوين', realestate:'العقار', tourism:'السياحة / الضيافة', fitness:'رياضة / Fitness', craft:'صناعة تقليدية / منتج محلي', tech:'تكنولوجيا / SaaS', media:'إعلام / محتوى', agriculture:'فلاحة / منتج محلي', delivery:'نقل / توصيل', events:'فعاليات / ترفيه', homeServices:'خدمات منزلية'}
  };
  const languageLabelsByLang = { en:{en:'English', fr:'Français', ar:'Arabic'}, fr:{en:'Anglais', fr:'Français', ar:'Arabe'}, ar:{en:'الإنجليزية', fr:'الفرنسية', ar:'العربية'} };
  const logoMap = { en:'assets/img/Namaa FR.png', fr:'assets/img/Namaa FR.png', ar:'assets/img/namaa arab.png' };
  const factoryCopy = {
    en: {
      home: 'Home',
      back: 'Back to site',
      editBrief: 'Edit brief',
      briefStatus: 'Brief detected',
      statusPreparing: 'Preparing',
      statusBuilding: 'Building',
      statusReady: 'Ready',
      progressLabel: 'Factory progress',
      unlockNote: 'The dashboard unlocks when the Factory reaches 100%.',
      waiting: 'Waiting',
      processing: 'Processing',
      ready: 'Ready',
      cta: 'Enter Dashboard',
      title: 'Preparing {project} for the dashboard',
      runningMessage: 'Namaa is organizing your brief into clear stages.',
      readyMessage: '{project} is ready. Enter the Namaa AI Factory dashboard.',
      bottomTitle: 'Your Namaa AI Factory dashboard is ready.',
      bottomText: 'Open the dashboard to review the project stages.',
      messages: [
        'Reading the project name, category, market, and language...',
        'Project Concept is being prepared as the first decision layer...',
        'Brand Identity and Website Preview are being organized...',
        'Marketing Strategy is being mapped for launch clarity...',
        'Creative Studio is polishing the final dashboard handoff...'
      ]
    },
    fr: {
      home: 'Accueil',
      back: 'Retour au site',
      editBrief: 'Modifier le brief',
      briefStatus: 'Brief détecté',
      statusPreparing: 'Préparation',
      statusBuilding: 'Création',
      statusReady: 'Prêt',
      progressLabel: 'Progression Factory',
      unlockNote: 'Le dashboard se débloque quand la Factory atteint 100%.',
      waiting: 'En attente',
      processing: 'En cours',
      ready: 'Prêt',
      cta: 'Ouvrir le Dashboard',
      title: 'Préparation de {project} pour le dashboard',
      runningMessage: 'Namaa organise votre brief en étapes claires.',
      readyMessage: '{project} est prêt. Ouvrez le dashboard Namaa AI Factory.',
      bottomTitle: 'Votre dashboard Namaa AI Factory est prêt.',
      bottomText: 'Ouvrez le dashboard pour revoir les étapes du projet.',
      messages: [
        'Lecture du nom, de la catégorie, du marché et de la langue...',
        'Le concept projet devient la première couche de décision...',
        'La direction de marque et l’aperçu site sont organisés...',
        'La stratégie marketing est structurée pour le lancement...',
        'Le studio créatif prépare le handoff final du dashboard...'
      ]
    },
    ar: {
      home: 'الرئيسية',
      back: 'العودة للموقع',
      editBrief: 'تعديل الملخص',
      briefStatus: 'تم العثور على الملخص',
      statusPreparing: 'تحضير',
      statusBuilding: 'بناء',
      statusReady: 'جاهز',
      progressLabel: 'تقدم المصنع',
      unlockNote: 'يُفتح الـ Dashboard عندما يصل المصنع إلى 100%.',
      waiting: 'انتظار',
      processing: 'قيد المعالجة',
      ready: 'جاهز',
      cta: 'افتح Dashboard',
      title: 'تحضير {project} للـ Dashboard',
      runningMessage: 'نماء ينظم الـ brief في مراحل واضحة.',
      readyMessage: '{project} جاهز. افتح Dashboard مصنع نماء AI.',
      bottomTitle: 'Dashboard مصنع نماء AI جاهز.',
      bottomText: 'افتح Dashboard لمراجعة مراحل المشروع.',
      messages: [
        'قراءة اسم المشروع، المجال، السوق، واللغة...',
        'يتم تجهيز مفهوم المشروع كأول طبقة قرار...',
        'يتم تنظيم الهوية وتصور الموقع...',
        'يتم بناء استراتيجية التسويق بوضوح...',
        'الاستوديو الإبداعي يجهز التسليم النهائي للـ Dashboard...'
      ]
    }
  };
  const COMPLETED_KEY = 'namaa_factory_completed_signature';
  const COMPLETED_AT_KEY = 'namaa_factory_completed_at';
  const RESULT_STATE_KEY = 'namaa_project_result_state';
  const RESULT_READY_KEY = 'namaa_project_result_ready';
  const RESULT_SIGNATURE_KEY = 'namaa_project_result_signature';
  const RESULT_COMPLETED_AT_KEY = 'namaa_project_result_completed_at';

  function safeGet(key, fallback){
    try{ return localStorage.getItem(key) || fallback || ''; }catch(e){ return fallback || ''; }
  }
  function safeSet(key, value){
    try{ localStorage.setItem(key, value || ''); }catch(e){}
  }
  function getGlobalLang(){
    const value = (window.getNamaaLanguage && window.getNamaaLanguage()) || safeGet('namaa_lang','') || safeGet('namaa_selected_language','') || safeGet('namaa_language','') || safeGet('namaa_ui_language','') || safeGet('namaa_project_language','fr') || 'fr';
    const lang = String(value || 'fr').slice(0,2).toLowerCase();
    return ['en','fr','ar'].includes(lang) ? lang : 'fr';
  }
  function safeSetJson(key, value){
    try{ localStorage.setItem(key, JSON.stringify(value || {})); }catch(e){}
  }
  function readResultState(){
    try{ return JSON.parse(localStorage.getItem(RESULT_STATE_KEY) || '{}') || {}; }catch(e){ return {}; }
  }
  function signatureForBrief(brief){
    return [
      brief.projectName || '',
      brief.category || '',
      brief.market || '',
      brief.city || '',
      brief.language || '',
      brief.idea || ''
    ].join('|').toLowerCase().trim();
  }
  function isFactoryCompleted(brief){
    const signature = signatureForBrief(brief);
    const state = readResultState();
    return Boolean(signature) && (
      safeGet(COMPLETED_KEY,'') === signature ||
      safeGet(RESULT_SIGNATURE_KEY,'') === signature ||
      (state && state.status === 'ready' && state.signature === signature)
    );
  }
  const BUILDER_SCHEMA_VERSION = 'namaa-builder-v2.1';
  const DASHBOARD_ACTIVE_STAGE_KEY = 'namaa_react_dashboard_active_stage';
  const DASHBOARD_STAGE_SIGNATURE_KEY = 'namaa_react_dashboard_stage_signature';
  const DASHBOARD_OPEN_CONCEPT_KEY = 'namaa_dashboard_open_stage01_once';

  function normalizeLang(value){
    const lang = String(value || '').slice(0,2).toLowerCase();
    return ['fr','ar','en'].includes(lang) ? lang : 'fr';
  }

  function buildFullBrief(raw){
    const stored = raw && typeof raw === 'object' ? raw : {};
    const lang = normalizeLang(stored.outputLang || stored.language || getGlobalLang());
    const fallbackProjectName = safeGet('namaa_project_name','Namaa Project');
    const regionLabel = stored.regionLabel || safeGet('namaa_project_region_label','');
    const cityLabel = stored.cityLabel || safeGet('namaa_project_city_label','');
    const marketLabel = stored.marketLabel || safeGet('namaa_project_market_label','') || [regionLabel, cityLabel].filter(Boolean).join(' · ');
    return Object.assign({}, stored, {
      schemaVersion: stored.schemaVersion || BUILDER_SCHEMA_VERSION,
      source: stored.source || 'namaa-builder',
      projectName: stored.projectName || stored.name || fallbackProjectName,
      name: stored.name || stored.projectName || fallbackProjectName,
      idea: stored.idea || safeGet('namaa_project_idea','') || 'A new project idea ready to be organized by Namaa AI.',
      stage: stored.stage || 'idea',
      category: stored.category || safeGet('namaa_project_category',''),
      categoryLabel: stored.categoryLabel || safeGet('namaa_project_category_label',''),
      subcategory: stored.subcategory || safeGet('namaa_project_subcategory',''),
      subcategoryLabel: stored.subcategoryLabel || safeGet('namaa_project_subcategory_label',''),
      niche: stored.niche || safeGet('namaa_project_niche',''),
      nicheLabel: stored.nicheLabel || safeGet('namaa_project_niche_label',''),
      market: stored.market || safeGet('namaa_project_market','morocco'),
      marketScope: stored.marketScope || safeGet('namaa_project_market_scope',''),
      region: stored.region || safeGet('namaa_project_region',''),
      regionLabel,
      city: stored.city || safeGet('namaa_project_city',''),
      cityLabel,
      marketLabel,
      language: lang,
      outputLang: lang,
      goal: stored.goal || safeGet('namaa_project_goal',''),
      createdAt: stored.createdAt || new Date().toISOString()
    });
  }

  function markFactoryCompleted(brief, result){
    const fullBrief = buildFullBrief(brief || readBrief());
    const signature = signatureForBrief(fullBrief);
    const completedAt = new Date().toISOString();
    const normalizedResult = Object.assign({}, normalizeForResult(fullBrief), result || {});
    safeSet(COMPLETED_KEY, signature);
    safeSet(COMPLETED_AT_KEY, String(Date.now()));
    safeSet(RESULT_READY_KEY, 'true');
    safeSet(RESULT_SIGNATURE_KEY, signature);
    safeSet(RESULT_COMPLETED_AT_KEY, completedAt);
    safeSet(DASHBOARD_ACTIVE_STAGE_KEY, 'concept');
    safeSet(DASHBOARD_STAGE_SIGNATURE_KEY, signature);
    try{ sessionStorage.setItem(DASHBOARD_OPEN_CONCEPT_KEY, '1'); }catch(e){}
    safeSetJson(RESULT_STATE_KEY, {
      status: 'ready',
      signature,
      completedAt,
      result: normalizedResult,
      brief: fullBrief,
      dashboardDefaultStage: 'concept'
    });
  }
  function readBrief(){
    let brief = {};
    try{ brief = JSON.parse(localStorage.getItem('namaa_project_brief') || '{}') || {}; }catch(e){ brief = {}; }
    return buildFullBrief(brief);
  }
  function normalizeForResult(brief){
    const fullBrief = buildFullBrief(brief || {});
    const lang = fullBrief.outputLang || fullBrief.language || 'fr';
    const categoryMap = categoryLabelsByLang[lang] || categoryLabelsByLang.en;
    const category = fullBrief.categoryLabel || categoryMap[fullBrief.category] || fullBrief.category || (lang === 'ar' ? 'مشروع' : lang === 'fr' ? 'Projet' : 'Project');
    const marketDisplay = fullBrief.marketLabel || [fullBrief.regionLabel, fullBrief.cityLabel].filter(Boolean).join(' · ') || (fullBrief.market === 'morocco' ? (lang === 'ar' ? 'المغرب' : lang === 'fr' ? 'Maroc' : 'Morocco') : (fullBrief.cityLabel || fullBrief.city || (lang === 'ar' ? 'مدينة محددة' : lang === 'fr' ? 'Ville spécifique' : 'Specific city')));
    return {
      projectName: fullBrief.projectName || 'Namaa Project',
      projectField: category,
      marketDisplay,
      city: fullBrief.city || '',
      cityLabel: fullBrief.cityLabel || '',
      region: fullBrief.region || '',
      regionLabel: fullBrief.regionLabel || '',
      marketLabel: fullBrief.marketLabel || marketDisplay,
      language: ((languageLabelsByLang[lang] || languageLabelsByLang.en)[lang]) || 'English',
      description: fullBrief.idea || '',
      category: fullBrief.category || '',
      subcategory: fullBrief.subcategory || '',
      niche: fullBrief.niche || '',
      market: fullBrief.market || '',
      marketScope: fullBrief.marketScope || '',
      rawLanguage: lang,
      outputLang: lang
    };
  }
  function applyLanguageShell(lang){
    lang = ['en','fr','ar'].includes(String(lang || '').slice(0,2).toLowerCase()) ? String(lang).slice(0,2).toLowerCase() : getGlobalLang();
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.body.classList.toggle('is-rtl', lang === 'ar');
    document.querySelectorAll('[data-factory-logo]').forEach(function(img){ img.src = logoMap[lang] || logoMap.en; });
    const copy = factoryCopy[lang] || factoryCopy.en;
    const edit = document.querySelector('.factory-home-link span');
    const home = document.querySelector('[data-factory-nav="home"]');
    const back = document.querySelector('[data-factory-nav="back"]');
    const briefStatus = document.getElementById('factoryBriefStatus');
    const progressLabel = document.getElementById('factoryProgressLabel');
    const unlockNote = document.getElementById('factoryUnlockNote');
    const ctas = [document.getElementById('exploreBtn'), document.getElementById('factoryCenterCta')].filter(Boolean);
    if(edit) edit.textContent = copy.editBrief;
    if(home) home.textContent = copy.home;
    if(back) back.textContent = copy.back;
    if(briefStatus) briefStatus.textContent = copy.briefStatus;
    if(progressLabel) progressLabel.textContent = copy.progressLabel;
    if(unlockNote) unlockNote.textContent = copy.unlockNote;
    ctas.forEach(function(cta){
      const label = cta.querySelector('span') || cta;
      label.textContent = cta.id === 'factoryCenterCta' && lang === 'fr' ? copy.cta + ' →' : copy.cta;
    });
  }
  function renderBrief(){
    const brief = readBrief();
    applyLanguageShell(brief.language);
    const result = normalizeForResult(brief);
    const map = {
      projectName: result.projectName,
      category: result.projectField,
      market: result.marketDisplay || result.marketLabel || result.cityLabel || result.city,
      language: result.language,
      idea: result.description
    };
    document.querySelectorAll('[data-factory-brief]').forEach(function(el){
      const key = el.getAttribute('data-factory-brief');
      el.textContent = map[key] || '—';
    });
    safeSet('namaaPremiumProject', JSON.stringify(result));
    const state = readResultState();
    const signature = signatureForBrief(brief);
    if(state && state.status === 'ready' && state.signature === signature){
      safeSet(RESULT_READY_KEY, 'true');
      safeSet(RESULT_SIGNATURE_KEY, signature);
      if(state.completedAt) safeSet(RESULT_COMPLETED_AT_KEY, state.completedAt);
    }
    return result;
  }
  function updateStageDots(value, lang){
    const dots = Array.from(document.querySelectorAll('.factory-stage-dots span'));
    const copy = factoryCopy[lang || readBrief().language] || factoryCopy.en;
    const activeIndex = Math.min(dots.length - 1, Math.floor(value / 20));
    dots.forEach(function(dot, index){
      const complete = value >= ((index + 1) * 20);
      const processing = !complete && index === activeIndex;
      dot.classList.toggle('is-active', processing);
      dot.classList.toggle('is-complete', complete);
      dot.classList.toggle('is-waiting', !complete && !processing);
      const status = dot.querySelector('[data-stage-status]');
      if(status) status.textContent = complete ? copy.ready : processing ? copy.processing : copy.waiting;
    });
    const statusPercent = document.getElementById('factoryStatusPercent');
    const statusLabel = document.getElementById('factoryStatusLabel');
    if(statusPercent) statusPercent.textContent = value + '%';
    if(statusLabel) statusLabel.textContent = value >= 100 ? copy.statusReady : value > 0 ? copy.statusBuilding : copy.statusPreparing;
  }
  function setReadyState(data, copy){
    const bottom = document.getElementById('factoryBottomEntry');
    const progress = document.getElementById('generationProgress');
    const percent = document.getElementById('generationPercent');
    const msg = document.getElementById('agentMessage');
    const btn = document.getElementById('exploreBtn');
    const centerCta = document.getElementById('factoryCenterCta');
    const statusLabel = document.getElementById('factoryStatusLabel');
    document.body.classList.remove('factory-running');
    document.body.classList.add('factory-complete');
    if(progress) progress.style.width = '100%';
    if(percent) percent.textContent = '100%';
    if(statusLabel) statusLabel.textContent = copy.statusReady;
    updateStageDots(100, data.rawLanguage);
    if(btn) btn.classList.remove('btn-disabled');
    if(centerCta){
      centerCta.classList.remove('is-locked');
      centerCta.classList.add('is-ready');
      centerCta.removeAttribute('aria-disabled');
    }
    if(bottom){
      bottom.classList.add('active','is-ready');
      const titleEl = bottom.querySelector('strong');
      const textEl = bottom.querySelector('.small');
      if(titleEl) titleEl.textContent = copy.bottomTitle;
      if(textEl) textEl.textContent = copy.bottomText;
    }
    if(msg) msg.textContent = copy.readyMessage.replace('{project}', data.projectName || 'Your project');
  }
  function startGeneration(){
    const brief = readBrief();
    const data = renderBrief();
    const copy = factoryCopy[data.rawLanguage || 'en'] || factoryCopy.en;
    const screen = document.getElementById('factoryGenerationScreen');
    const bottom = document.getElementById('factoryBottomEntry');
    const progress = document.getElementById('generationProgress');
    const percent = document.getElementById('generationPercent');
    const msg = document.getElementById('agentMessage');
    const btn = document.getElementById('exploreBtn');
    const centerCta = document.getElementById('factoryCenterCta');
    const title = document.getElementById('factoryAgentTitle');
    if(screen) screen.classList.add('is-active');
    if(title) title.textContent = copy.title.replace('{project}', data.projectName || 'your project');
    if(isFactoryCompleted(brief)){
      setReadyState(data, copy);
      return;
    }
    document.body.classList.add('factory-running');
    document.body.classList.remove('factory-complete');
    if(btn) btn.classList.add('btn-disabled');
    if(centerCta){
      centerCta.classList.add('is-locked');
      centerCta.classList.remove('is-ready');
      centerCta.setAttribute('aria-disabled','true');
    }
    if(bottom) bottom.classList.remove('active','is-ready');
    if(msg) msg.textContent = copy.runningMessage;
    let value = 0;
    let lastMessageIndex = -1;
    const duration = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 800 : 5200;
    const startedAt = performance.now();
    updateStageDots(value, data.rawLanguage);
    function tick(now){
      const elapsed = now - startedAt;
      const progressValue = Math.min(1, elapsed / duration);
      value = Math.round(progressValue * 100);
      if(value >= 100){
        value = 100;
        markFactoryCompleted(brief, data);
        setReadyState(data, copy);
      }else if(msg){
        const messages = copy.messages || factoryCopy.en.messages;
        const i = Math.min(Math.floor(value / 22), messages.length - 1);
        if(i !== lastMessageIndex){
          lastMessageIndex = i;
          msg.textContent = messages[i] + ' (' + (data.projectField || 'project') + ' · ' + (data.city || 'market') + ')';
        }
      }
      if(progress) progress.style.width = value + '%';
      if(percent) percent.textContent = value + '%';
      updateStageDots(value, data.rawLanguage);
      if(value < 100) window.requestAnimationFrame(tick);
    }
    window.requestAnimationFrame(tick);
  }


  const resultTranslations = {
    en: {
      'top.newBrief':'New brief','top.founderReview':'Founder review','top.startAnother':'Start another project','top.print':'Print preview','presentation.kicker':'PRESENTATION FLOW','presentation.title':'Review it like a premium client presentation','presentation.text':'This layer organizes the dashboard for discussion, printing, and future PDF export without adding heavy tools.','presentation.cover':'Cover brief','presentation.strategy':'Strategy core','presentation.identity':'Identity path','presentation.website':'Website path','presentation.launch':'Launch path','brief.kicker':'STRATEGIC BRIEF','brief.title':'Your project foundation is ready for review','brief.text':'This ribbon keeps the core inputs visible before reviewing the stages, so the dashboard feels like a focused decision workspace.','brief.project':'Project','brief.category':'Category','brief.market':'Market','brief.language':'Language','brief.reviewStages':'Review stages','brief.founder':'Discuss with founder','compass.kicker':'REVIEW COMPASS','compass.title':'Read the dashboard like a decision room','compass.text':'Start with the offer, verify the visual direction, then choose one conversion path before creating campaigns.','compass.step1':'Clarify','compass.step1Text':'Offer and audience','compass.step2':'Shape','compass.step2Text':'Brand and trust','compass.step3':'Build','compass.step3Text':'Website path','compass.step4':'Activate','compass.step4Text':'Marketing channel','status.signal':'Signal','status.concept':'Offer clarity check','status.brand':'Identity direction check','status.website':'Conversion path check','status.marketing':'Launch channel check','status.creative':'Content engine check','cmd.lens':'Business Lens','cmd.lensTitle':'Clarity before execution','cmd.lensText':'The project is organized to support decisions, not just visual presentation.','cmd.identity':'Identity System','cmd.identityTitle':'Luxury Namaa direction','cmd.identityText':'Each stage keeps a black/gold premium visual language.','cmd.action':'Action Ready','cmd.actionTitle':'Founder review path','cmd.actionText':'Use this dashboard as a first structured brief before deeper consulting.',
      'matrix.kicker':'EXECUTIVE MATRIX','matrix.title':'What must be clear before execution','matrix.text':'A compact decision layer that turns the dashboard into a sharper project review space.','matrix.offer':'Offer Clarity','matrix.offerText':'The promise should be simple enough to explain in one sentence.','matrix.identity':'Visual Direction','matrix.identityText':'The brand needs a premium, consistent style before mockups and ads.','matrix.conversion':'Conversion Path','matrix.conversionText':'One clear action should guide website, WhatsApp, and campaign traffic.','matrix.content':'Content Engine','matrix.contentText':'The project needs repeatable story angles for social proof and trust.',
      'decision.kicker':'NEXT DECISION BOARD','decision.title':'Turn the dashboard into a clear next move','decision.text':'A premium review space should help the project owner understand what to validate, what to prepare, and when to speak with the founder.','decision.validate':'Validate first','decision.validateTitle':'Offer + audience','decision.validateText':'Confirm that the project promise is simple, urgent, and connected to a real audience need.','decision.prepare':'Prepare next','decision.prepareTitle':'Brand + website path','decision.prepareText':'Use the brand board and website preview to align the first public impression before campaigns.','decision.discuss':'Discuss with founder','decision.discussTitle':'Strategy review','decision.discussText':'Bring the dashboard to a founder review to sharpen positioning, conversion, and launch priorities.','decision.timeline':'Recommended sequence','decision.stepA':'Clarify','decision.stepB':'Shape','decision.stepC':'Launch','quality.kicker':'QUALITY CHECK','quality.title':'Before using the result, review these four points','quality.point1':'One clear offer','quality.point2':'One primary audience','quality.point3':'One conversion action','quality.point4':'One content angle to test first','launch.kicker':'LAUNCH BLUEPRINT','launch.title':'A cleaner path from preview to execution','launch.text':'Use this dashboard as a decision layer before design, ads, or public launch. Each step keeps the project focused and easier to review.','launch.step1':'Validate the brief','launch.step1Text':'Confirm the name, category, market, audience, and primary promise.','launch.step2':'Shape the public image','launch.step2Text':'Align the brand board, website preview, and core trust elements.','launch.step3':'Test the first channel','launch.step3Text':'Start with one conversion path and one content angle before scaling.','exportReady.kicker':'PRESENTATION READY','exportReady.title':'This result is structured for a future premium PDF','exportReady.text':'The dashboard now separates strategic content, visual direction, marketing logic, and founder review so the PDF phase can be built cleanly later.','exportReady.cover':'Cover','exportReady.stages':'Stages','exportReady.review':'Founder review','exportReady.contact':'Contact CTA','completion.kicker':'FINAL HANDOFF','completion.title':'Everything is ready for the next review','completion.text':'Use this final layer to confirm that each part of the project has a clear role before moving to founder review, AI generation, or PDF export.','completion.item1':'Brief organized','completion.item2':'Stages structured','completion.item3':'Review path clear','completion.item4':'Founder discussion prepared','completion.ready':'Ready','completion.review':'Review stages again','completion.print':'Print preview','completion.founder':'Discuss with founder',
      'control.kicker':'CONTROL CENTER','control.title':'Choose how to review this project','control.text':'Use this quick layer to move through the dashboard without feeling lost. Start with the brief, review the stages, then prepare the founder discussion or PDF preview.','control.summary':'Brief summary','control.stages':'Review stages','control.print':'Print preview','control.edit':'Edit brief','mode.kicker':'REVIEW MODE','mode.title':'Control the dashboard density','mode.text':'Choose a focused reading mode before reviewing the stages. Compact view is useful for quick decisions; full view keeps every detail visible.','mode.full':'Full view','mode.focus':'Focus view','mode.print':'Print flow','intel.read':'Read first','intel.readTitle':'Start with the promise','intel.readText':'Before judging design or channels, verify that the offer is simple, specific, and easy to explain.','intel.compare':'Compare next','intel.compareTitle':'Connect brand and website','intel.compareText':'The visual identity and website preview should tell the same story, with one clear trust direction.','intel.act':'Act last','intel.actTitle':'Choose one launch path','intel.actText':'Pick one first channel and one conversion action before scaling content or ads.','summaryDock.kicker':'STAGE SUMMARY','summaryDock.title':'One clear role for every stage','summaryDock.text':'This compact layer keeps the dashboard organized: each stage has a purpose, a decision signal, and a clear output to review.','summaryDock.concept':'Offer clarity','summaryDock.brand':'Visual trust','summaryDock.website':'Conversion path','summaryDock.marketing':'Launch channel','summaryDock.creative':'Content engine','stageFocus.role':'Review role','stageFocus.output':'Main output','stageFocus.next':'Next action','stageFocus.conceptRole':'Clarify the offer','stageFocus.conceptOutput':'Project DNA','stageFocus.conceptNext':'Validate audience','stageFocus.brandRole':'Shape trust','stageFocus.brandOutput':'Brand board','stageFocus.brandNext':'Choose visual direction','stageFocus.websiteRole':'Build confidence','stageFocus.websiteOutput':'Desktop + mobile path','stageFocus.websiteNext':'Select primary CTA','stageFocus.marketingRole':'Choose first channel','stageFocus.marketingOutput':'Funnel direction','stageFocus.marketingNext':'Test one campaign angle','stageFocus.creativeRole':'Turn strategy into stories','stageFocus.creativeOutput':'Content angles','stageFocus.creativeNext':'Pick first format',
      'side.title':'Factory Dashboard','side.stages':'5 stages','side.concept':'Concept','side.brand':'Brand','side.website':'Website','side.marketing':'Marketing','side.creative':'Creative',
      'hero.badge':'Generated by Namaa AI','hero.liveBrief':'Live brief','hero.defaultBrief':'Strategic project preview ready for review.','hero.readiness':'Readiness',
      'overview.briefStatus':'Brief Status','overview.organized':'Organized','overview.readyReview':'Ready for review','overview.factoryLevel':'Factory Level','overview.premiumV1':'Premium V1','overview.compactStages':'5 compact stages','overview.nextMove':'Next Move','overview.founderReview':'Founder Review','overview.refine':'Refine before execution','overview.export':'Export','overview.printReady':'Print-ready','overview.printNote':'Browser PDF preview enabled',
      'action.kicker':'Client-ready direction','action.title':'Review the essentials, then decide the next strategic move.','action.edit':'Edit brief','action.startReview':'Start review',
      'stage1.kicker':'Stage 01','stage1.title':'Project Concept','stage1.subtitle':'A concise strategic snapshot before execution.','stage1.snapshot':'Snapshot','stage1.summary':'A premium first direction built from your project brief, market context, and selected language.','stage1.point1':'Clarify the offer before design','stage1.point2':'Connect the idea with audience demand','stage1.point3':'Prepare the next brand and website direction','stage1.readinessText':'Good early-stage potential with room for proof and positioning.','stage1.priority':'Priority','stage1.clarifyValue':'Clarify value','stage1.priorityText':'Before ads or design, the offer must be simple enough to explain in one sentence.','stage1.marketSignal':'Market Signal','stage1.needsTrust':'Needs trust','stage1.marketText':'The first digital impression must explain value quickly and build confidence.','stage1.problem':'Problem','stage1.unclear':'Unclear positioning','stage1.problemText':'Many projects start execution before the offer, audience, and visual direction are clear.','stage1.solution':'Solution','stage1.structured':'Structured launch file','stage1.solutionText':'Namaa turns the idea into a compact project file that guides the next decisions.','stage1.finalDecision':'Final Decision','stage1.continue':'Continue','stage1.finalText':'Move to brand identity and website preview with a focused positioning angle.','stage1.audience':'Audience','stage1.audienceTitle':'Define who buys first','stage1.audienceText':'Start with the audience that feels the problem clearly and can act quickly.','stage1.risk':'Risk Control','stage1.riskTitle':'Avoid generic launch','stage1.riskText':'The project needs a sharp promise, clear proof, and one conversion path.',
      'conceptDeep.snapshotKicker':'PROJECT SNAPSHOT','conceptDeep.live':'Live brief','conceptDeep.readiness':'READINESS SCORE','conceptDeep.promising':'Promising','conceptDeep.offer':'Offer clarity','conceptDeep.trust':'Trust direction','conceptDeep.action':'Action path','conceptDeep.audienceTitle':'TARGET AUDIENCE','conceptDeep.primaryAudience':'Primary audience','conceptDeep.primaryText':'People with a clear need and fast decision intent','conceptDeep.need':'Need','conceptDeep.needText':'Trust, clarity, and a simple offer','conceptDeep.trigger':'Buying trigger','conceptDeep.triggerText':'Seeing proof that the project solves a real problem','conceptDeep.objection':'Objection','conceptDeep.objectionText':'Unclear value or weak credibility','conceptDeep.competition':'Competition','conceptDeep.digital':'Digital opportunity','conceptDeep.local':'Local relevance','conceptDeep.differentiation':'DIFFERENTIATION','conceptDeep.angle':'Clear angle','conceptDeep.angleText':'One promise, one audience, one first offer','conceptDeep.trustFactor':'Trust factor','conceptDeep.trustFactorText':'Founder story, proof, process, and simple CTA','conceptDeep.brandOpportunity':'Brand opportunity','conceptDeep.brandOpportunityText':'Premium visual system before ads and content','conceptDeep.riskSignals':'RISK SIGNALS','conceptDeep.risk1':'Weak positioning','conceptDeep.risk2':'Generic offer','conceptDeep.risk3':'Low trust or unclear conversion','conceptDeep.recommendations':'STRATEGIC RECOMMENDATIONS','conceptDeep.reco1':'Clarify the offer in one sentence','conceptDeep.reco2':'Build visual trust before campaigns','conceptDeep.reco3':'Start with one acquisition channel','conceptDeep.founderCta':'Ask founder for deeper review','stage1.readinessText':'Good early potential, but the audience and offer need sharper proof before execution.','stage2.kicker':'Stage 02','stage2.title':'Brand Identity','stage2.subtitle':'First visual direction for a credible brand presence.','stage2.board':'Brand Board','stage2.boardText':'Premium, clear, human, strategic.','stage2.wordmark':'Wordmark','stage2.wordTitle':'Clean name-first direction','stage2.wordText':'Useful for professional service, clinic, education, agency, or local business projects.','stage2.symbol':'Symbol','stage2.symbolTitle':'Simple memorable mark','stage2.symbolText':'A compact icon can support social media, website favicon, and brand applications.','stage2.application':'Application','stage2.applicationTitle':'Mockup-ready identity','stage2.applicationText':'The brand should be easy to place on social visuals, website headers, and printed material.','stage2.application':'Application','stage2.applicationTitle':'Mockup-ready identity','stage2.applicationText':'Prepare the logo to appear naturally on digital cards, website headers, and social visuals.',
      'stage3.kicker':'Stage 03','stage3.title':'Website Preview','stage3.subtitle':'Desktop and mobile direction for trust and conversion.','stage3.desktop':'Desktop','stage3.desktopText':'Hero · Proof · Offer · Contact CTA','stage3.mobile':'Mobile','stage3.mobileText':'Fast CTA, WhatsApp path, trust proof.','stage3.contact':'Contact','stage3.conversionGoal':'Conversion Goal','stage3.qualified':'Qualified action','stage3.conversionText':'Guide visitors toward WhatsApp, form, booking, or founder contact.','stage3.trustElements':'Trust Elements','stage3.proof':'Proof before persuasion','stage3.trustText':'Use testimonials, process, before/after logic, founder credibility, and clear guarantees.','stage3.sections':'Section Blueprint','stage3.sectionsTitle':'Hero → Proof → Offer','stage3.sectionsText':'The first version should guide visitors from problem clarity to action.',
      'stage4.kicker':'Stage 04','stage4.title':'Marketing Strategy','stage4.subtitle':'Compact channel direction before launching campaigns.','stage4.visualTrust':'Visual trust','stage4.instagramText':'Reels, stories, proof, before/after, and founder education.','stage4.localReach':'Local reach','stage4.facebookText':'Community targeting, offers, lead capture, and retargeting.','stage4.discovery':'Discovery','stage4.tiktokText':'Short problem/solution hooks and educational clips.','stage4.highIntent':'High intent','stage4.googleText':'Capture people already searching for a solution.','stage4.whatsappTitle':'Lead conversation','stage4.whatsappText':'Turn interest into qualified conversations with a simple follow-up path.','stage4.funnel':'Funnel','stage4.awareness':'Awareness','stage4.interest':'Interest','stage4.leads':'Leads','stage4.funnelText':'Start simple, measure signals, then scale what converts.',
      'stage5.kicker':'Stage 05','stage5.title':'Creative Studio','stage5.subtitle':'Visual ideas for social media and campaign storytelling.','stage5.instagramPost':'Instagram Post','stage5.problemSolution':'Problem → Solution','stage5.instagramText':'Use a clean before/after message with strong visual hierarchy.','stage5.facebookAd':'Facebook Ad','stage5.localTrust':'Local trust offer','stage5.facebookText':'Lead with credibility, simple benefit, and direct CTA.','stage5.tiktokReel':'TikTok Reel','stage5.fastHook':'Fast hook','stage5.tiktokText':'Open with the pain, show the transformation, close with action.','stage5.storyFlow':'Story Flow','stage5.sequence':'3-frame sequence','stage5.storyText':'Problem, proof, CTA. Simple enough for daily execution.','stage5.carousel':'Carousel','stage5.carouselTitle':'Educate before selling','stage5.carouselText':'Use short slides to explain the problem, solution, process, and next action.',
      'export.kicker':'EXPORT PREVIEW','export.title':'Prepare this dashboard for a presentation-style PDF','export.text':'The full premium PDF generator will be built later. For now, this view is cleaner for browser print/save as PDF testing.',
      'contact.title':'Want to turn this preview into a stronger project direction?','contact.text':'Namaa AI gives the first structure. A founder review can refine the offer, positioning, website path, and marketing priorities before execution.','contact.role':'Digital Marketer & Project Strategy Builder','contact.linkedin':'Contact on LinkedIn'
    },
    fr: {
      'top.newBrief':'Nouveau brief','top.founderReview':'Revue fondateur','top.startAnother':'Démarrer un autre projet','top.print':'Aperçu impression','presentation.kicker':'FLUX DE PRÉSENTATION','presentation.title':'Revoyez le projet comme une présentation client premium','presentation.text':'Cette couche organise le dashboard pour la discussion, l’impression et le futur export PDF sans ajouter d’outils lourds.','presentation.cover':'Brief de couverture','presentation.strategy':'Cœur stratégique','presentation.identity':'Direction identité','presentation.website':'Parcours site web','presentation.launch':'Parcours lancement','brief.kicker':'BRIEF STRATÉGIQUE','brief.title':'La base du projet est prête pour la revue','brief.text':'Ce ruban garde les informations essentielles visibles avant la revue des étapes, pour donner au dashboard une logique de décision claire.','brief.project':'Projet','brief.category':'Catégorie','brief.market':'Marché','brief.language':'Langue','brief.reviewStages':'Voir les étapes','brief.founder':'Discuter avec le fondateur','compass.kicker':'BOUSSOLE DE REVIEW','compass.title':'Lisez le dashboard comme une salle de décision','compass.text':'Commencez par l’offre, vérifiez la direction visuelle, puis choisissez un chemin de conversion avant les campagnes.','compass.step1':'Clarifier','compass.step1Text':'Offre et audience','compass.step2':'Structurer','compass.step2Text':'Marque et confiance','compass.step3':'Construire','compass.step3Text':'Parcours site web','compass.step4':'Activer','compass.step4Text':'Canal marketing','status.signal':'Signal','status.concept':'Vérification de l’offre','status.brand':'Vérification identité','status.website':'Vérification conversion','status.marketing':'Vérification lancement','status.creative':'Vérification contenu','cmd.lens':'Vision business','cmd.lensTitle':'Clarté avant exécution','cmd.lensText':'Le projet est organisé pour aider la décision, pas seulement la présentation visuelle.','cmd.identity':'Système d’identité','cmd.identityTitle':'Direction premium Namaa','cmd.identityText':'Chaque étape garde une identité visuelle noire et dorée.','cmd.action':'Prêt à agir','cmd.actionTitle':'Chemin revue fondateur','cmd.actionText':'Utilisez ce dashboard comme premier brief structuré avant une discussion plus profonde.',
      'decision.kicker':'TABLEAU DE DÉCISION','decision.title':'Transformer le dashboard en prochaine action claire','decision.text':'Un espace premium doit aider le porteur de projet à savoir quoi valider, quoi préparer et quand échanger avec le fondateur.','decision.validate':'Valider d’abord','decision.validateTitle':'Offre + audience','decision.validateText':'Confirmer que la promesse est simple, urgente et liée à un vrai besoin.','decision.prepare':'Préparer ensuite','decision.prepareTitle':'Marque + site web','decision.prepareText':'Utiliser le brand board et l’aperçu du site pour aligner la première impression avant les campagnes.','decision.discuss':'Discuter avec le fondateur','decision.discussTitle':'Revue stratégique','decision.discussText':'Apporter le dashboard à une revue fondateur pour affiner positionnement, conversion et priorités de lancement.','decision.timeline':'Séquence recommandée','decision.stepA':'Clarifier','decision.stepB':'Structurer','decision.stepC':'Lancer','quality.kicker':'CONTRÔLE QUALITÉ','quality.title':'Avant d’utiliser le résultat, vérifiez ces quatre points','quality.point1':'Une offre claire','quality.point2':'Une audience principale','quality.point3':'Une action de conversion','quality.point4':'Un angle de contenu à tester','launch.kicker':'PLAN DE LANCEMENT','launch.title':'Un chemin plus clair entre preview et exécution','launch.text':'Utilisez ce dashboard comme couche de décision avant le design, les publicités ou le lancement public. Chaque étape garde le projet plus focalisé et facile à revoir.','launch.step1':'Valider le brief','launch.step1Text':'Confirmer le nom, la catégorie, le marché, l’audience et la promesse principale.','launch.step2':'Structurer l’image publique','launch.step2Text':'Aligner le brand board, l’aperçu du site et les éléments clés de confiance.','launch.step3':'Tester le premier canal','launch.step3Text':'Commencer avec un chemin de conversion et un angle de contenu avant de scaler.','exportReady.kicker':'PRÊT POUR PRÉSENTATION','exportReady.title':'Ce résultat est structuré pour un futur PDF premium','exportReady.text':'Le dashboard sépare le contenu stratégique, la direction visuelle, la logique marketing et la revue fondateur pour construire le PDF proprement plus tard.','exportReady.cover':'Couverture','exportReady.stages':'Étapes','exportReady.review':'Revue fondateur','exportReady.contact':'CTA contact','completion.kicker':'PASSAGE FINAL','completion.title':'Tout est prêt pour la prochaine revue','completion.text':'Cette dernière couche confirme que chaque partie du projet a un rôle clair avant la revue fondateur, la génération IA ou l’export PDF.','completion.item1':'Brief organisé','completion.item2':'Étapes structurées','completion.item3':'Parcours de revue clair','completion.item4':'Discussion fondateur préparée','completion.ready':'Prêt','completion.review':'Revoir les étapes','completion.print':'Aperçu impression','completion.founder':'Discuter avec le fondateur',
      'control.kicker':'CENTRE DE CONTRÔLE','control.title':'Choisissez comment revoir ce projet','control.text':'Utilisez cette couche rapide pour parcourir le dashboard sans vous perdre. Commencez par le brief, revoyez les étapes, puis préparez la discussion fondateur ou l’aperçu PDF.','control.summary':'Résumé du brief','control.stages':'Voir les étapes','control.print':'Aperçu impression','control.edit':'Modifier le brief','mode.kicker':'MODE DE REVUE','mode.title':'Contrôlez la densité du dashboard','mode.text':'Choisissez un mode de lecture avant de revoir les étapes. Le mode focus aide aux décisions rapides, tandis que la vue complète garde tous les détails visibles.','mode.full':'Vue complète','mode.focus':'Vue focus','mode.print':'Flux impression','intel.read':'Lire d’abord','intel.readTitle':'Commencer par la promesse','intel.readText':'Avant de juger le design ou les canaux, vérifiez que l’offre est simple, spécifique et facile à expliquer.','intel.compare':'Comparer ensuite','intel.compareTitle':'Relier marque et site web','intel.compareText':'L’identité visuelle et l’aperçu du site doivent raconter la même histoire, avec une direction de confiance claire.','intel.act':'Agir enfin','intel.actTitle':'Choisir un chemin de lancement','intel.actText':'Choisissez un premier canal et une action de conversion avant de développer le contenu ou les publicités.','summaryDock.kicker':'RÉSUMÉ DES ÉTAPES','summaryDock.title':'Un rôle clair pour chaque étape','summaryDock.text':'Cette couche compacte garde le dashboard organisé : chaque étape a un objectif, un signal de décision et un résultat clair à revoir.','summaryDock.concept':'Clarté de l’offre','summaryDock.brand':'Confiance visuelle','summaryDock.website':'Chemin de conversion','summaryDock.marketing':'Canal de lancement','summaryDock.creative':'Moteur de contenu','stageFocus.role':'Rôle de revue','stageFocus.output':'Sortie principale','stageFocus.next':'Action suivante','stageFocus.conceptRole':'Clarifier l’offre','stageFocus.conceptOutput':'ADN du projet','stageFocus.conceptNext':'Valider l’audience','stageFocus.brandRole':'Construire la confiance','stageFocus.brandOutput':'Brand board','stageFocus.brandNext':'Choisir la direction visuelle','stageFocus.websiteRole':'Créer la confiance','stageFocus.websiteOutput':'Parcours desktop + mobile','stageFocus.websiteNext':'Choisir le CTA principal','stageFocus.marketingRole':'Choisir le premier canal','stageFocus.marketingOutput':'Direction funnel','stageFocus.marketingNext':'Tester un angle de campagne','stageFocus.creativeRole':'Transformer en histoires','stageFocus.creativeOutput':'Angles de contenu','stageFocus.creativeNext':'Choisir le premier format',
      'side.title':'Dashboard Factory','side.stages':'5 étapes','side.concept':'Concept','side.brand':'Marque','side.website':'Site web','side.marketing':'Marketing','side.creative':'Créatif',
      'hero.badge':'Généré par Namaa AI','hero.liveBrief':'Brief live','hero.defaultBrief':'Aperçu stratégique du projet prêt pour révision.','hero.readiness':'Préparation',
      'overview.briefStatus':'Statut du brief','overview.organized':'Organisé','overview.readyReview':'Prêt pour révision','overview.factoryLevel':'Niveau Factory','overview.premiumV1':'Premium V1','overview.compactStages':'5 étapes compactes','overview.nextMove':'Prochaine étape','overview.founderReview':'Revue fondateur','overview.refine':'Affiner avant exécution','overview.export':'Export','overview.printReady':'Prêt impression','overview.printNote':'Aperçu PDF via navigateur',
      'action.kicker':'Direction prête à présenter','action.title':'Revoyez l’essentiel, puis décidez la prochaine étape stratégique.','action.edit':'Modifier le brief','action.startReview':'Commencer la revue',
      'stage1.kicker':'Étape 01','stage1.title':'Concept du projet','stage1.subtitle':'Un résumé stratégique concis avant l’exécution.','stage1.snapshot':'Snapshot','stage1.summary':'Une première direction premium construite à partir du brief, du contexte marché et de la langue choisie.','stage1.point1':'Clarifier l’offre avant le design','stage1.point2':'Connecter l’idée à la demande audience','stage1.point3':'Préparer la direction marque et site web','stage1.readinessText':'Bon potentiel initial avec besoin de preuve et de positionnement.','stage1.priority':'Priorité','stage1.clarifyValue':'Clarifier la valeur','stage1.priorityText':'Avant les ads ou le design, l’offre doit être assez simple pour être expliquée en une phrase.','stage1.marketSignal':'Signal marché','stage1.needsTrust':'Besoin de confiance','stage1.marketText':'La première impression digitale doit expliquer vite la valeur et construire la confiance.','stage1.problem':'Problème','stage1.unclear':'Positionnement flou','stage1.problemText':'Beaucoup de projets commencent l’exécution avant de clarifier l’offre, l’audience et la direction visuelle.','stage1.solution':'Solution','stage1.structured':'Fichier de lancement structuré','stage1.solutionText':'Namaa transforme l’idée en dossier compact qui guide les prochaines décisions.','stage1.finalDecision':'Décision finale','stage1.continue':'Continuer','stage1.finalText':'Passer à l’identité de marque et à l’aperçu site avec un angle de positionnement clair.','stage1.audience':'Audience','stage1.audienceTitle':'Définir qui achète d’abord','stage1.audienceText':'Commencez par l’audience qui ressent le problème clairement et peut agir vite.','stage1.risk':'Contrôle du risque','stage1.riskTitle':'Éviter un lancement générique','stage1.riskText':'Le projet a besoin d’une promesse précise, de preuves claires et d’un chemin de conversion.',
      'conceptDeep.snapshotKicker':'APERÇU PROJET','conceptDeep.live':'Brief direct','conceptDeep.readiness':'SCORE DE PRÉPARATION','conceptDeep.promising':'Prometteur','conceptDeep.offer':'Clarté de l’offre','conceptDeep.trust':'Direction confiance','conceptDeep.action':'Chemin d’action','conceptDeep.audienceTitle':'AUDIENCE CIBLE','conceptDeep.primaryAudience':'Audience principale','conceptDeep.primaryText':'Des personnes avec un besoin clair et une décision rapide','conceptDeep.need':'Besoin','conceptDeep.needText':'Confiance, clarté et offre simple','conceptDeep.trigger':'Déclencheur d’achat','conceptDeep.triggerText':'Voir une preuve que le projet résout un vrai problème','conceptDeep.objection':'Objection','conceptDeep.objectionText':'Valeur floue ou crédibilité faible','conceptDeep.competition':'Concurrence','conceptDeep.digital':'Opportunité digitale','conceptDeep.local':'Pertinence locale','conceptDeep.differentiation':'DIFFÉRENCIATION','conceptDeep.angle':'Angle clair','conceptDeep.angleText':'Une promesse, une audience, une première offre','conceptDeep.trustFactor':'Facteur de confiance','conceptDeep.trustFactorText':'Histoire du fondateur, preuve, process et CTA simple','conceptDeep.brandOpportunity':'Opportunité de marque','conceptDeep.brandOpportunityText':'Système visuel premium avant les ads et le contenu','conceptDeep.riskSignals':'SIGNAUX DE RISQUE','conceptDeep.risk1':'Positionnement faible','conceptDeep.risk2':'Offre trop générique','conceptDeep.risk3':'Confiance faible ou conversion floue','conceptDeep.recommendations':'RECOMMANDATIONS STRATÉGIQUES','conceptDeep.reco1':'Clarifier l’offre en une seule phrase','conceptDeep.reco2':'Construire la confiance visuelle avant les campagnes','conceptDeep.reco3':'Commencer par un seul canal d’acquisition','conceptDeep.founderCta':'Demander une revue fondateur','stage1.readinessText':'Bon potentiel initial, mais l’audience et l’offre doivent être prouvées plus clairement avant l’exécution.','stage2.kicker':'Étape 02','stage2.title':'Identité de marque','stage2.subtitle':'Première direction visuelle pour une présence crédible.','stage2.board':'Brand Board','stage2.boardText':'Premium, clair, humain, stratégique.','stage2.wordmark':'Wordmark','stage2.wordTitle':'Direction centrée sur le nom','stage2.wordText':'Utile pour les services, cliniques, formations, agences ou commerces locaux.','stage2.symbol':'Symbole','stage2.symbolTitle':'Marque simple et mémorisable','stage2.symbolText':'Une icône compacte peut servir les réseaux sociaux, le favicon et les applications de marque.','stage2.application':'Application','stage2.applicationTitle':'Identité prête pour mockups','stage2.applicationText':'Préparer le logo pour apparaître naturellement sur cartes digitales, headers et visuels sociaux.',
      'stage3.kicker':'Étape 03','stage3.title':'Aperçu du site','stage3.subtitle':'Direction desktop et mobile pour la confiance et la conversion.','stage3.desktop':'Desktop','stage3.desktopText':'Hero · Preuve · Offre · CTA contact','stage3.mobile':'Mobile','stage3.mobileText':'CTA rapide, chemin WhatsApp, preuve de confiance.','stage3.contact':'Contact','stage3.conversionGoal':'Objectif conversion','stage3.qualified':'Action qualifiée','stage3.conversionText':'Guider les visiteurs vers WhatsApp, formulaire, réservation ou contact fondateur.','stage3.trustElements':'Éléments de confiance','stage3.proof':'Preuve avant persuasion','stage3.trustText':'Utiliser témoignages, process, logique avant/après, crédibilité fondateur et garanties claires.',
      'stage4.kicker':'Étape 04','stage4.title':'Stratégie marketing','stage4.subtitle':'Direction canal compacte avant le lancement des campagnes.','stage4.visualTrust':'Confiance visuelle','stage4.instagramText':'Reels, stories, preuves, avant/après et éducation fondateur.','stage4.localReach':'Portée locale','stage4.facebookText':'Ciblage communauté, offres, capture leads et retargeting.','stage4.discovery':'Découverte','stage4.tiktokText':'Hooks courts problème/solution et clips éducatifs.','stage4.highIntent':'Forte intention','stage4.googleText':'Capter les personnes qui cherchent déjà une solution.','stage4.whatsappTitle':'Conversation lead','stage4.whatsappText':'Transformer l’intérêt en conversations qualifiées avec un suivi simple.','stage4.funnel':'Funnel','stage4.awareness':'Notoriété','stage4.interest':'Intérêt','stage4.leads':'Leads','stage4.funnelText':'Commencer simplement, mesurer les signaux, puis scaler ce qui convertit.',
      'stage5.kicker':'Étape 05','stage5.title':'Studio créatif','stage5.subtitle':'Idées visuelles pour réseaux sociaux et storytelling de campagne.','stage5.instagramPost':'Post Instagram','stage5.problemSolution':'Problème → Solution','stage5.instagramText':'Utiliser un message avant/après clair avec une forte hiérarchie visuelle.','stage5.facebookAd':'Ad Facebook','stage5.localTrust':'Offre de confiance locale','stage5.facebookText':'Commencer par la crédibilité, un bénéfice simple et un CTA direct.','stage5.tiktokReel':'Reel TikTok','stage5.fastHook':'Hook rapide','stage5.tiktokText':'Ouvrir avec la douleur, montrer la transformation, finir par l’action.','stage5.storyFlow':'Flux Story','stage5.sequence':'Séquence 3 frames','stage5.storyText':'Problème, preuve, CTA. Simple pour l’exécution quotidienne.',
      'export.kicker':'APERÇU EXPORT','export.title':'Préparer ce dashboard pour un PDF présentation','export.text':'Le générateur PDF premium complet sera construit plus tard. Pour l’instant, cette vue est plus propre pour tester l’impression/enregistrement PDF navigateur.',
      'contact.title':'Vous voulez transformer cet aperçu en direction projet plus forte ?','contact.text':'Namaa AI donne la première structure. Une revue fondateur peut affiner l’offre, le positionnement, le chemin site web et les priorités marketing avant exécution.','contact.role':'Digital Marketer & Project Strategy Builder','contact.linkedin':'Contacter sur LinkedIn'
    },
    ar: {
      'top.newBrief':'Brief جديد','top.founderReview':'مراجعة المؤسس','top.startAnother':'ابدأ مشروعاً آخر','top.print':'معاينة الطباعة','presentation.kicker':'مسار العرض','presentation.title':'راجع المشروع كعرض احترافي للعميل','presentation.text':'هذه الطبقة تنظم الداشبورد للنقاش، الطباعة، وتصدير PDF لاحقاً بدون أدوات ثقيلة.','presentation.cover':'ملخص البداية','presentation.strategy':'جوهر الاستراتيجية','presentation.identity':'مسار الهوية','presentation.website':'مسار الموقع','presentation.launch':'مسار الإطلاق','brief.kicker':'الـ Brief الاستراتيجي','brief.title':'أساس المشروع جاهز للمراجعة','brief.text':'هذا الشريط يحافظ على المعلومات الأساسية واضحة قبل مراجعة المراحل، حتى يصبح الداشبورد مساحة قرار مركزة.','brief.project':'المشروع','brief.category':'المجال','brief.market':'السوق','brief.language':'اللغة','brief.reviewStages':'راجع المراحل','brief.founder':'ناقش مع المؤسس','compass.kicker':'بوصلة المراجعة','compass.title':'اقرأ الداشبورد كغرفة قرار','compass.text':'ابدأ بالعرض، راجع التوجه البصري، ثم اختر مسار تحويل واحد قبل إطلاق الحملات.','compass.step1':'وضّح','compass.step1Text':'العرض والجمهور','compass.step2':'شكّل','compass.step2Text':'الهوية والثقة','compass.step3':'ابنِ','compass.step3Text':'مسار الموقع','compass.step4':'فعّل','compass.step4Text':'قناة التسويق','status.signal':'إشارة','status.concept':'فحص وضوح العرض','status.brand':'فحص توجه الهوية','status.website':'فحص مسار التحويل','status.marketing':'فحص قناة الإطلاق','status.creative':'فحص محرك المحتوى','cmd.lens':'زاوية العمل','cmd.lensTitle':'وضوح قبل التنفيذ','cmd.lensText':'المشروع منظم لدعم القرار، وليس فقط لعرض بصري جميل.','cmd.identity':'نظام الهوية','cmd.identityTitle':'توجه نماء الفاخر','cmd.identityText':'كل مرحلة تحافظ على هوية سوداء وذهبية احترافية.','cmd.action':'جاهز للخطوة القادمة','cmd.actionTitle':'مسار مراجعة المؤسس','cmd.actionText':'استعمل هذا dashboard كـ brief منظم قبل نقاش أعمق.',
      'matrix.kicker':'مصفوفة القرار','matrix.title':'ما الذي يجب أن يكون واضحاً قبل التنفيذ؟','matrix.text':'طبقة قرار مختصرة تجعل اللوحة أكثر فائدة لمراجعة المشروع.','matrix.offer':'وضوح العرض','matrix.offerText':'يجب أن يكون الوعد بسيطاً بما يكفي ليُشرح في جملة واحدة.','matrix.identity':'التوجه البصري','matrix.identityText':'الهوية تحتاج إلى أسلوب فاخر ومتناسق قبل الموكابس والإعلانات.','matrix.conversion':'مسار التحويل','matrix.conversionText':'إجراء واحد واضح يجب أن يوجه الموقع وWhatsApp وحركة الحملات.','matrix.content':'محرك المحتوى','matrix.contentText':'المشروع يحتاج إلى زوايا متكررة لبناء الثقة والإثبات الاجتماعي.',
      'decision.kicker':'لوحة القرار التالية','decision.title':'حوّل الداشبورد إلى خطوة واضحة','decision.text':'مساحة المراجعة الاحترافية يجب أن تساعد صاحب المشروع على معرفة ما يجب تأكيده، ما يجب تحضيره، ومتى يناقش المؤسس.','decision.validate':'تأكيد أولاً','decision.validateTitle':'العرض + الجمهور','decision.validateText':'تأكد أن وعد المشروع بسيط، مهم، ومرتبط بحاجة حقيقية عند الجمهور.','decision.prepare':'التحضير بعد ذلك','decision.prepareTitle':'الهوية + مسار الموقع','decision.prepareText':'استعمل لوحة الهوية وتصور الموقع لتوحيد أول انطباع قبل الحملات.','decision.discuss':'ناقش مع المؤسس','decision.discussTitle':'مراجعة استراتيجية','decision.discussText':'استعمل الداشبورد في مراجعة المؤسس لتقوية التموضع، التحويل، وأولويات الإطلاق.','decision.timeline':'التسلسل المقترح','decision.stepA':'وضّح','decision.stepB':'شكّل','decision.stepC':'أطلق','quality.kicker':'فحص الجودة','quality.title':'قبل استعمال النتيجة، راجع هذه النقاط الأربع','quality.point1':'عرض واضح واحد','quality.point2':'جمهور أساسي واحد','quality.point3':'إجراء تحويل واحد','quality.point4':'زاوية محتوى واحدة للاختبار','launch.kicker':'مخطط الإطلاق','launch.title':'مسار أوضح من المعاينة إلى التنفيذ','launch.text':'استعمل هذا الداشبورد كطبقة قرار قبل التصميم، الإعلانات، أو الإطلاق العام. كل خطوة تحافظ على تركيز المشروع وسهولة مراجعته.','launch.step1':'تأكيد الـ brief','launch.step1Text':'تأكيد الاسم، المجال، السوق، الجمهور، والوعد الأساسي.','launch.step2':'تشكيل الصورة العامة','launch.step2Text':'توحيد لوحة الهوية، تصور الموقع، وعناصر الثقة الأساسية.','launch.step3':'اختبار أول قناة','launch.step3Text':'ابدأ بمسار تحويل واحد وزاوية محتوى واحدة قبل التوسع.','exportReady.kicker':'جاهز للعرض','exportReady.title':'هذه النتيجة منظمة لملف PDF احترافي لاحقاً','exportReady.text':'الداشبورد يفصل المحتوى الاستراتيجي، التوجه البصري، منطق التسويق، ومراجعة المؤسس حتى يتم بناء PDF بشكل منظم لاحقاً.','exportReady.cover':'الغلاف','exportReady.stages':'المراحل','exportReady.review':'مراجعة المؤسس','exportReady.contact':'CTA التواصل','completion.kicker':'التسليم النهائي','completion.title':'كل شيء جاهز للمراجعة التالية','completion.text':'هذه الطبقة الأخيرة تؤكد أن كل جزء في المشروع له دور واضح قبل مراجعة المؤسس، توليد الذكاء الاصطناعي، أو تصدير PDF.','completion.item1':'الـ brief منظم','completion.item2':'المراحل منظمة','completion.item3':'مسار المراجعة واضح','completion.item4':'نقاش المؤسس جاهز','completion.ready':'جاهز','completion.review':'راجع المراحل مرة أخرى','completion.print':'معاينة الطباعة','completion.founder':'ناقش مع المؤسس',
      'control.kicker':'مركز التحكم','control.title':'اختر طريقة مراجعة هذا المشروع','control.text':'هذه الطبقة السريعة تساعدك على التنقل داخل الداشبورد بدون تشتت. ابدأ بالـ brief، راجع المراحل، ثم حضّر نقاش المؤسس أو معاينة PDF.','control.summary':'ملخص الـ brief','control.stages':'مراجعة المراحل','control.print':'معاينة الطباعة','control.edit':'تعديل الـ brief','mode.kicker':'وضع المراجعة','mode.title':'تحكم في كثافة الداشبورد','mode.text':'اختر طريقة قراءة قبل مراجعة المراحل. وضع التركيز مناسب للقرارات السريعة، بينما العرض الكامل يحافظ على كل التفاصيل.','mode.full':'عرض كامل','mode.focus':'وضع التركيز','mode.print':'مسار الطباعة','intel.read':'اقرأ أولاً','intel.readTitle':'ابدأ بالوعد','intel.readText':'قبل الحكم على التصميم أو القنوات، تأكد أن العرض بسيط ومحدد وسهل الشرح.','intel.compare':'قارن بعد ذلك','intel.compareTitle':'اربط الهوية بالموقع','intel.compareText':'الهوية البصرية وتصور الموقع يجب أن يقدما نفس القصة مع اتجاه ثقة واضح.','intel.act':'تحرك أخيراً','intel.actTitle':'اختر مسار إطلاق واحد','intel.actText':'اختر أول قناة وأول إجراء تحويل قبل توسيع المحتوى أو الإعلانات.','summaryDock.kicker':'ملخص المراحل','summaryDock.title':'دور واضح لكل مرحلة','summaryDock.text':'هذه الطبقة المختصرة تحافظ على تنظيم الداشبورد: كل مرحلة لها هدف، إشارة قرار، ومخرج واضح للمراجعة.','summaryDock.concept':'وضوح العرض','summaryDock.brand':'ثقة بصرية','summaryDock.website':'مسار التحويل','summaryDock.marketing':'قناة الإطلاق','summaryDock.creative':'محرك المحتوى','stageFocus.role':'دور المراجعة','stageFocus.output':'المخرج الرئيسي','stageFocus.next':'الخطوة التالية','stageFocus.conceptRole':'توضيح العرض','stageFocus.conceptOutput':'DNA المشروع','stageFocus.conceptNext':'تأكيد الجمهور','stageFocus.brandRole':'بناء الثقة','stageFocus.brandOutput':'Brand board','stageFocus.brandNext':'اختيار التوجه البصري','stageFocus.websiteRole':'بناء الثقة','stageFocus.websiteOutput':'مسار desktop و mobile','stageFocus.websiteNext':'اختيار CTA الرئيسي','stageFocus.marketingRole':'اختيار أول قناة','stageFocus.marketingOutput':'توجه funnel','stageFocus.marketingNext':'اختبار زاوية حملة','stageFocus.creativeRole':'تحويلها إلى قصص','stageFocus.creativeOutput':'زوايا المحتوى','stageFocus.creativeNext':'اختيار أول format',
      'side.title':'لوحة المصنع','side.stages':'5 مراحل','side.concept':'المفهوم','side.brand':'الهوية','side.website':'الموقع','side.marketing':'التسويق','side.creative':'الإبداع',
      'hero.badge':'تم توليده بواسطة نماء AI','hero.liveBrief':'Brief مباشر','hero.defaultBrief':'معاينة استراتيجية جاهزة للمراجعة.','hero.readiness':'الجاهزية',
      'overview.briefStatus':'حالة Brief','overview.organized':'منظم','overview.readyReview':'جاهز للمراجعة','overview.factoryLevel':'مستوى المصنع','overview.premiumV1':'Premium V1','overview.compactStages':'5 مراحل مركزة','overview.nextMove':'الخطوة القادمة','overview.founderReview':'مراجعة المؤسس','overview.refine':'تطوير قبل التنفيذ','overview.export':'التصدير','overview.printReady':'جاهز للطباعة','overview.printNote':'معاينة PDF عبر المتصفح',
      'action.kicker':'توجه جاهز للعرض','action.title':'راجع الأساسيات، ثم قرر الخطوة الاستراتيجية التالية.','action.edit':'تعديل Brief','action.startReview':'ابدأ المراجعة',
      'stage1.kicker':'المرحلة 01','stage1.title':'مفهوم المشروع','stage1.subtitle':'ملخص استراتيجي مركز قبل التنفيذ.','stage1.snapshot':'ملخص','stage1.summary':'توجه أولي Premium مبني على Brief المشروع، سياق السوق، واللغة المختارة.','stage1.point1':'توضيح العرض قبل التصميم','stage1.point2':'ربط الفكرة بطلب الجمهور','stage1.point3':'تحضير توجه الهوية والموقع','stage1.readinessText':'إمكانات أولية جيدة مع حاجة لإثبات وتموضع واضح.','stage1.priority':'الأولوية','stage1.clarifyValue':'توضيح القيمة','stage1.priorityText':'قبل الإعلانات أو التصميم، يجب أن يكون العرض بسيطاً بما يكفي ليُشرح في جملة واحدة.','stage1.marketSignal':'إشارة السوق','stage1.needsTrust':'يحتاج للثقة','stage1.marketText':'أول انطباع رقمي يجب أن يشرح القيمة بسرعة ويبني الثقة.','stage1.problem':'المشكلة','stage1.unclear':'تموضع غير واضح','stage1.problemText':'كثير من المشاريع تبدأ التنفيذ قبل توضيح العرض، الجمهور، والتوجه البصري.','stage1.solution':'الحل','stage1.structured':'ملف إطلاق منظم','stage1.solutionText':'نماء يحول الفكرة إلى ملف مشروع مختصر يساعد على اتخاذ القرارات التالية.','stage1.finalDecision':'القرار النهائي','stage1.continue':'استمر','stage1.finalText':'انتقل إلى الهوية وتصور الموقع بزاوية تموضع مركزة.',
      'conceptDeep.snapshotKicker':'ملخص المشروع','conceptDeep.live':'Brief مباشر','conceptDeep.readiness':'درجة الجاهزية','conceptDeep.promising':'واعد','conceptDeep.offer':'وضوح العرض','conceptDeep.trust':'توجه الثقة','conceptDeep.action':'مسار الإجراء','conceptDeep.audienceTitle':'الجمهور المستهدف','conceptDeep.primaryAudience':'الجمهور الرئيسي','conceptDeep.primaryText':'أشخاص لديهم حاجة واضحة ونية قرار سريعة','conceptDeep.need':'الحاجة','conceptDeep.needText':'الثقة، الوضوح، وعرض بسيط','conceptDeep.trigger':'محفز الشراء','conceptDeep.triggerText':'رؤية دليل أن المشروع يحل مشكلة حقيقية','conceptDeep.objection':'الاعتراض','conceptDeep.objectionText':'قيمة غير واضحة أو مصداقية ضعيفة','conceptDeep.competition':'المنافسة','conceptDeep.digital':'الفرصة الرقمية','conceptDeep.local':'الملاءمة المحلية','conceptDeep.differentiation':'التميّز','conceptDeep.angle':'زاوية واضحة','conceptDeep.angleText':'وعد واحد، جمهور واحد، وعرض أول واضح','conceptDeep.trustFactor':'عامل الثقة','conceptDeep.trustFactorText':'قصة المؤسس، الإثبات، المنهجية، وCTA بسيط','conceptDeep.brandOpportunity':'فرصة الهوية','conceptDeep.brandOpportunityText':'نظام بصري Premium قبل الإعلانات والمحتوى','conceptDeep.riskSignals':'إشارات الخطر','conceptDeep.risk1':'تموضع ضعيف','conceptDeep.risk2':'عرض عام وغير مميز','conceptDeep.risk3':'ثقة ضعيفة أو تحويل غير واضح','conceptDeep.recommendations':'توصيات استراتيجية','conceptDeep.reco1':'توضيح العرض في جملة واحدة','conceptDeep.reco2':'بناء الثقة البصرية قبل الحملات','conceptDeep.reco3':'البدء بقناة اكتساب واحدة','conceptDeep.founderCta':'اطلب مراجعة أعمق من المؤسس','stage1.readinessText':'إمكانات أولية جيدة، لكن الجمهور والعرض يحتاجان إلى إثبات أوضح قبل التنفيذ.','stage2.kicker':'المرحلة 02','stage2.title':'الهوية البصرية','stage2.subtitle':'توجه بصري أولي لبناء حضور موثوق.','stage2.board':'Brand Board','stage2.boardText':'Premium، واضح، إنساني، واستراتيجي.','stage2.wordmark':'الشعار النصي','stage2.wordTitle':'توجه يرتكز على الاسم','stage2.wordText':'مناسب للخدمات المهنية، العيادات، التكوين، الوكالات، أو المشاريع المحلية.','stage2.symbol':'الرمز','stage2.symbolTitle':'علامة بسيطة وسهلة التذكر','stage2.symbolText':'رمز مختصر يدعم السوشيال ميديا، favicon، وتطبيقات الهوية.','stage2.application':'التطبيق','stage2.applicationTitle':'هوية جاهزة للموكابس','stage2.applicationText':'تحضير الشعار ليظهر بشكل طبيعي على البطاقات الرقمية، headers، والمرئيات الاجتماعية.',
      'stage3.kicker':'المرحلة 03','stage3.title':'تصور الموقع','stage3.subtitle':'توجه desktop و mobile لبناء الثقة والتحويل.','stage3.desktop':'Desktop','stage3.desktopText':'Hero · إثبات · عرض · CTA تواصل','stage3.mobile':'Mobile','stage3.mobileText':'CTA سريع، مسار WhatsApp، وإثبات الثقة.','stage3.contact':'تواصل','stage3.conversionGoal':'هدف التحويل','stage3.qualified':'إجراء مؤهل','stage3.conversionText':'توجيه الزائر نحو WhatsApp، form، booking، أو التواصل مع المؤسس.','stage3.trustElements':'عناصر الثقة','stage3.proof':'الإثبات قبل الإقناع','stage3.trustText':'استخدم شهادات، process، منطق قبل/بعد، مصداقية المؤسس، وضمانات واضحة.',
      'stage4.kicker':'المرحلة 04','stage4.title':'استراتيجية التسويق','stage4.subtitle':'توجه قنوات مختصر قبل إطلاق الحملات.','stage4.visualTrust':'ثقة بصرية','stage4.instagramText':'Reels، stories، إثبات، قبل/بعد، وتثقيف من المؤسس.','stage4.localReach':'وصول محلي','stage4.facebookText':'استهداف المجتمع، عروض، جمع leads، وretargeting.','stage4.discovery':'اكتشاف','stage4.tiktokText':'Hooks قصيرة مشكلة/حل ومقاطع تعليمية.','stage4.highIntent':'نية عالية','stage4.googleText':'استهداف الأشخاص الذين يبحثون فعلاً عن حل.','stage4.funnel':'Funnel','stage4.awareness':'الوعي','stage4.interest':'الاهتمام','stage4.leads':'Leads','stage4.funnelText':'ابدأ ببساطة، قِس الإشارات، ثم وسّع ما يحقق التحويل.',
      'stage5.kicker':'المرحلة 05','stage5.title':'الاستوديو الإبداعي','stage5.subtitle':'أفكار بصرية للسوشيال ميديا وحكي الحملات.','stage5.instagramPost':'منشور Instagram','stage5.problemSolution':'مشكلة → حل','stage5.instagramText':'استخدم رسالة قبل/بعد واضحة بهرمية بصرية قوية.','stage5.facebookAd':'إعلان Facebook','stage5.localTrust':'عرض ثقة محلي','stage5.facebookText':'ابدأ بالمصداقية، فائدة بسيطة، وCTA مباشر.','stage5.tiktokReel':'TikTok Reel','stage5.fastHook':'Hook سريع','stage5.tiktokText':'ابدأ بالألم، أظهر التحول، واختم بفعل واضح.','stage5.storyFlow':'تسلسل Story','stage5.sequence':'تسلسل 3 لقطات','stage5.storyText':'مشكلة، إثبات، CTA. بسيط للتنفيذ اليومي.',
      'export.kicker':'معاينة التصدير','export.title':'حضّر هذه اللوحة كعرض PDF','export.text':'مولد PDF النهائي Premium سيُبنى لاحقاً. حالياً هذه النسخة أنظف لتجربة الطباعة أو الحفظ كـ PDF من المتصفح.',
      'contact.title':'هل تريد تحويل هذه المعاينة إلى توجه مشروع أقوى؟','contact.text':'نماء AI يعطي الهيكلة الأولى. مراجعة المؤسس يمكنها تطوير العرض، التموضع، مسار الموقع، وأولويات التسويق قبل التنفيذ.','contact.role':'مسوق رقمي ومنظم استراتيجيات مشاريع','contact.linkedin':'تواصل عبر LinkedIn'
    }
  };


  Object.assign(resultTranslations.en, {
    'brandDeep.boardKicker':'BRAND BOARD','brandDeep.premiumSignal':'Premium signal','brandDeep.logoSample':'Identity direction','brandDeep.typographySample':'Elegant headline system','brandDeep.applicationPreview':'Application preview','brandDeep.personality':'BRAND PERSONALITY','brandDeep.trait1':'Clear','brandDeep.trait2':'Premium','brandDeep.trait3':'Human','brandDeep.trait4':'Strategic','brandDeep.personalityText':'The project should feel professional, useful, and easy to understand before it tries to look decorative.','brandDeep.logoDirections':'LOGO DIRECTIONS','brandDeep.wordmark':'Wordmark','brandDeep.wordmarkText':'A clean name-first direction for trust and clarity.','brandDeep.symbol':'Symbol','brandDeep.symbolText':'A simple mark for social profiles, favicon, and compact use.','brandDeep.combination':'Combination','brandDeep.combinationText':'Name + symbol for website headers and brand applications.','brandDeep.trustSystem':'TRUST SYSTEM','brandDeep.trust1':'One clear promise','brandDeep.trust2':'Consistent visual language','brandDeep.trust3':'Founder or process credibility','brandDeep.usage':'WHERE IT SHOULD WORK','brandDeep.websiteHeader':'Website header','brandDeep.socialProfile':'Social profile','brandDeep.adVisuals':'Ad visuals','brandDeep.printCard':'Print card','brandDeep.finalDirection':'FINAL BRAND DIRECTION','brandDeep.finalTitle':'Build recognition before decoration','brandDeep.finalText':'Start with a clear wordmark, controlled colors, and one premium visual system before expanding into mockups.','brandDeep.founderCta':'Review identity with founder'
  });
  Object.assign(resultTranslations.fr, {
    'brandDeep.boardKicker':'BRAND BOARD','brandDeep.premiumSignal':'Signal premium','brandDeep.logoSample':'Direction identité','brandDeep.typographySample':'Système de titres élégant','brandDeep.applicationPreview':'Aperçu application','brandDeep.personality':'PERSONNALITÉ DE MARQUE','brandDeep.trait1':'Clair','brandDeep.trait2':'Premium','brandDeep.trait3':'Humain','brandDeep.trait4':'Stratégique','brandDeep.personalityText':'Le projet doit paraître professionnel, utile et facile à comprendre avant de chercher l’effet décoratif.','brandDeep.logoDirections':'DIRECTIONS LOGO','brandDeep.wordmark':'Wordmark','brandDeep.wordmarkText':'Une direction centrée sur le nom pour la confiance et la clarté.','brandDeep.symbol':'Symbole','brandDeep.symbolText':'Une marque simple pour les profils sociaux, le favicon et les usages compacts.','brandDeep.combination':'Combinaison','brandDeep.combinationText':'Nom + symbole pour headers web et applications de marque.','brandDeep.trustSystem':'SYSTÈME DE CONFIANCE','brandDeep.trust1':'Une promesse claire','brandDeep.trust2':'Langage visuel cohérent','brandDeep.trust3':'Crédibilité fondateur ou process','brandDeep.usage':'OÙ L’IDENTITÉ DOIT FONCTIONNER','brandDeep.websiteHeader':'Header site web','brandDeep.socialProfile':'Profil social','brandDeep.adVisuals':'Visuels publicitaires','brandDeep.printCard':'Carte imprimée','brandDeep.finalDirection':'DIRECTION DE MARQUE FINALE','brandDeep.finalTitle':'Construire la reconnaissance avant la décoration','brandDeep.finalText':'Commencer par un wordmark clair, des couleurs contrôlées et un système visuel premium avant les mockups.','brandDeep.founderCta':'Revoir l’identité avec le fondateur'
  });
  Object.assign(resultTranslations.ar, {
    'brandDeep.boardKicker':'لوحة الهوية','brandDeep.premiumSignal':'إشارة Premium','brandDeep.logoSample':'توجه الهوية','brandDeep.typographySample':'نظام عناوين أنيق','brandDeep.applicationPreview':'معاينة التطبيق','brandDeep.personality':'شخصية العلامة','brandDeep.trait1':'واضحة','brandDeep.trait2':'Premium','brandDeep.trait3':'إنسانية','brandDeep.trait4':'استراتيجية','brandDeep.personalityText':'يجب أن يظهر المشروع احترافياً، مفيداً، وسهل الفهم قبل البحث عن الزخرفة البصرية.','brandDeep.logoDirections':'اتجاهات الشعار','brandDeep.wordmark':'شعار نصي','brandDeep.wordmarkText':'توجه يرتكز على الاسم لبناء الثقة والوضوح.','brandDeep.symbol':'رمز','brandDeep.symbolText':'علامة بسيطة للصفحات الاجتماعية، favicon، والاستعمالات الصغيرة.','brandDeep.combination':'مزيج','brandDeep.combinationText':'الاسم مع الرمز للـ website headers وتطبيقات الهوية.','brandDeep.trustSystem':'نظام الثقة','brandDeep.trust1':'وعد واضح واحد','brandDeep.trust2':'لغة بصرية موحدة','brandDeep.trust3':'مصداقية المؤسس أو المنهجية','brandDeep.usage':'أين يجب أن تعمل الهوية','brandDeep.websiteHeader':'رأس الموقع','brandDeep.socialProfile':'بروفايل السوشيال','brandDeep.adVisuals':'مرئيات الإعلانات','brandDeep.printCard':'بطاقة مطبوعة','brandDeep.finalDirection':'التوجه النهائي للهوية','brandDeep.finalTitle':'ابنِ التعرّف قبل الزخرفة','brandDeep.finalText':'ابدأ بشعار نصي واضح، ألوان مضبوطة، ونظام بصري Premium قبل التوسع في الموكابس.','brandDeep.founderCta':'راجع الهوية مع المؤسس'
  });


  Object.assign(resultTranslations.en, {
    'stage3.subtitle':'A conversion-ready desktop and mobile direction for trust, clarity, and action.','websiteDeep.desktopLabel':'Desktop experience','websiteDeep.heroBadge':'TRUST-FIRST HERO','websiteDeep.heroText':'A clear promise, proof cue, and primary action above the fold.','websiteDeep.primaryCta':'Primary CTA','websiteDeep.map1':'Problem clarity','websiteDeep.map2':'Offer proof','websiteDeep.map3':'Process trust','websiteDeep.map4':'Contact path','websiteDeep.mobileLabel':'Mobile path','websiteDeep.mobileText':'Fast trust proof, short offer, and direct contact action.','websiteDeep.structure':'STRUCTURE','websiteDeep.structureTitle':'One-page conversion path','websiteDeep.structureText':'Start with a tight homepage before expanding into deeper pages or campaigns.','websiteDeep.section1':'Hero','websiteDeep.section2':'Proof','websiteDeep.section3':'Offer','websiteDeep.section4':'CTA','websiteDeep.trust':'TRUST SYSTEM','websiteDeep.trustTitle':'Proof before persuasion','websiteDeep.trustText':'Use founder credibility, process clarity, testimonials, and visible guarantees.','websiteDeep.conversion':'CONVERSION','websiteDeep.conversionTitle':'One primary action','websiteDeep.conversionText':'Choose WhatsApp, booking, form, or founder contact as the first measurable action.','websiteDeep.seo':'SEO ROLE','websiteDeep.seoTitle':'Local search foundation','websiteDeep.seoText':'Prepare page titles, service words, city signals, and FAQ blocks for future search traffic.','websiteDeep.finalKicker':'FINAL WEBSITE DIRECTION','websiteDeep.finalTitle':'Build trust first, then drive action','websiteDeep.finalText':'The first version should be simple, fast, mobile-friendly, and focused on one conversion path.','websiteDeep.nextCta':'Continue to marketing strategy'
  });
  Object.assign(resultTranslations.fr, {
    'stage3.subtitle':'Une direction desktop et mobile prête pour la conversion, la confiance, la clarté et l’action.','websiteDeep.desktopLabel':'Expérience desktop','websiteDeep.heroBadge':'HERO ORIENTÉ CONFIANCE','websiteDeep.heroText':'Une promesse claire, un signal de preuve et une action principale au premier écran.','websiteDeep.primaryCta':'CTA principal','websiteDeep.map1':'Clarté du problème','websiteDeep.map2':'Preuve de l’offre','websiteDeep.map3':'Confiance du process','websiteDeep.map4':'Chemin contact','websiteDeep.mobileLabel':'Parcours mobile','websiteDeep.mobileText':'Preuve rapide, offre courte et action de contact directe.','websiteDeep.structure':'STRUCTURE','websiteDeep.structureTitle':'Chemin de conversion one-page','websiteDeep.structureText':'Commencer par une homepage serrée avant d’élargir vers des pages ou campagnes plus profondes.','websiteDeep.section1':'Hero','websiteDeep.section2':'Preuve','websiteDeep.section3':'Offre','websiteDeep.section4':'CTA','websiteDeep.trust':'SYSTÈME DE CONFIANCE','websiteDeep.trustTitle':'La preuve avant la persuasion','websiteDeep.trustText':'Utiliser crédibilité fondateur, clarté du process, témoignages et garanties visibles.','websiteDeep.conversion':'CONVERSION','websiteDeep.conversionTitle':'Une action principale','websiteDeep.conversionText':'Choisir WhatsApp, réservation, formulaire ou contact fondateur comme première action mesurable.','websiteDeep.seo':'RÔLE SEO','websiteDeep.seoTitle':'Base de recherche locale','websiteDeep.seoText':'Préparer titres, mots de service, signaux de ville et blocs FAQ pour le trafic futur.','websiteDeep.finalKicker':'DIRECTION SITE FINALE','websiteDeep.finalTitle':'Construire la confiance, puis pousser l’action','websiteDeep.finalText':'La première version doit être simple, rapide, mobile-friendly et centrée sur un seul chemin de conversion.','websiteDeep.nextCta':'Continuer vers la stratégie marketing'
  });
  Object.assign(resultTranslations.ar, {
    'stage3.subtitle':'توجه desktop و mobile جاهز للتحويل، الثقة، الوضوح، والفعل.','websiteDeep.desktopLabel':'تجربة Desktop','websiteDeep.heroBadge':'Hero مبني على الثقة','websiteDeep.heroText':'وعد واضح، إشارة إثبات، وفعل رئيسي في أول شاشة.','websiteDeep.primaryCta':'CTA رئيسي','websiteDeep.map1':'وضوح المشكلة','websiteDeep.map2':'إثبات العرض','websiteDeep.map3':'ثقة المنهجية','websiteDeep.map4':'مسار التواصل','websiteDeep.mobileLabel':'مسار Mobile','websiteDeep.mobileText':'إثبات سريع، عرض مختصر، وفعل تواصل مباشر.','websiteDeep.structure':'البنية','websiteDeep.structureTitle':'مسار تحويل في صفحة واحدة','websiteDeep.structureText':'ابدأ بصفحة رئيسية مركزة قبل التوسع نحو صفحات أو حملات أعمق.','websiteDeep.section1':'Hero','websiteDeep.section2':'إثبات','websiteDeep.section3':'عرض','websiteDeep.section4':'CTA','websiteDeep.trust':'نظام الثقة','websiteDeep.trustTitle':'الإثبات قبل الإقناع','websiteDeep.trustText':'استعمل مصداقية المؤسس، وضوح المنهجية، شهادات، وضمانات ظاهرة.','websiteDeep.conversion':'التحويل','websiteDeep.conversionTitle':'فعل رئيسي واحد','websiteDeep.conversionText':'اختر WhatsApp أو حجز أو form أو تواصل مع المؤسس كأول فعل قابل للقياس.','websiteDeep.seo':'دور SEO','websiteDeep.seoTitle':'أساس البحث المحلي','websiteDeep.seoText':'حضّر عناوين الصفحات، كلمات الخدمة، إشارات المدينة، وFAQ للزيارات المستقبلية.','websiteDeep.finalKicker':'التوجه النهائي للموقع','websiteDeep.finalTitle':'ابنِ الثقة أولاً، ثم وجّه نحو الفعل','websiteDeep.finalText':'النسخة الأولى يجب أن تكون بسيطة، سريعة، مناسبة للموبايل، ومركزة على مسار تحويل واحد.','websiteDeep.nextCta':'تابع إلى استراتيجية التسويق'
  });


  Object.assign(resultTranslations.en, {
    'marketingDeep.subtitle':'A channel-ready launch direction built around one funnel, one first test, and measurable signals.','marketingDeep.status':'Launch direction ready','marketingDeep.role':'Select the first acquisition path','marketingDeep.output':'Channel + funnel map','marketingDeep.next':'Test one campaign angle','marketingDeep.funnelKicker':'LAUNCH FUNNEL','marketingDeep.funnelTitle':'From attention to qualified conversation','marketingDeep.funnelText':'Start with a simple path that moves people from awareness to WhatsApp or contact before scaling paid media.','marketingDeep.awareness':'Awareness','marketingDeep.awarenessText':'Problem hooks','marketingDeep.interest':'Interest','marketingDeep.interestText':'Proof + education','marketingDeep.leads':'Leads','marketingDeep.leadsText':'WhatsApp / form','marketingDeep.conversion':'Conversion','marketingDeep.conversionText':'Follow-up path','marketingDeep.kpi1':'Reach quality','marketingDeep.kpi2':'Lead intent','marketingDeep.kpi3':'Trust signal','marketingDeep.priorityKicker':'FIRST CHANNEL','marketingDeep.priorityTitle':'Start with one channel before scaling','marketingDeep.priorityText':'Choose the channel that can generate trust and conversations fastest for the selected market.','marketingDeep.priorityNote':'Recommended: visual social + direct conversation path.','marketingDeep.instagramRole':'Visual trust engine','marketingDeep.instagramText':'Use reels, stories, proof, and educational posts to make the offer easier to understand.','marketingDeep.facebookRole':'Local reach layer','marketingDeep.facebookText':'Useful for Moroccan local targeting, community proof, lead forms, and retargeting.','marketingDeep.tiktokRole':'Discovery hook','marketingDeep.tiktokText':'Short problem/solution videos can test attention before investing in heavier content.','marketingDeep.googleRole':'High-intent capture','marketingDeep.googleText':'Prepare service keywords, city signals, and landing pages for people already searching.','marketingDeep.whatsappRole':'Lead conversation','marketingDeep.whatsappText':'Convert interest into qualified conversations using a simple first-message and follow-up path.','marketingDeep.pillarKicker':'CONTENT PILLARS','marketingDeep.pillarTitle':'3 angles to test first','marketingDeep.pillar1':'Problem awareness','marketingDeep.pillar2':'Proof and credibility','marketingDeep.pillar3':'Process explanation','marketingDeep.measureKicker':'MEASUREMENT','marketingDeep.measureTitle':'Signals before scale','marketingDeep.measure1':'Profile visits','marketingDeep.measure2':'WhatsApp starts','marketingDeep.measure3':'Qualified conversations','marketingDeep.nextKicker':'FINAL MARKETING DIRECTION','marketingDeep.finalTitle':'Test small, learn fast, then scale','marketingDeep.finalText':'The first launch should validate message, audience, and conversion path before increasing budget.','marketingDeep.nextCta':'Continue to Creative Studio'
  });
  Object.assign(resultTranslations.fr, {
    'marketingDeep.subtitle':'Une direction de lancement prête pour les canaux, construite autour d’un funnel, d’un premier test et de signaux mesurables.','marketingDeep.status':'Direction de lancement prête','marketingDeep.role':'Sélectionner le premier chemin d’acquisition','marketingDeep.output':'Carte canaux + funnel','marketingDeep.next':'Tester un angle de campagne','marketingDeep.funnelKicker':'FUNNEL DE LANCEMENT','marketingDeep.funnelTitle':'De l’attention à la conversation qualifiée','marketingDeep.funnelText':'Commencer avec un chemin simple qui mène de la notoriété vers WhatsApp ou le contact avant de scaler les médias payants.','marketingDeep.awareness':'Notoriété','marketingDeep.awarenessText':'Hooks problème','marketingDeep.interest':'Intérêt','marketingDeep.interestText':'Preuve + éducation','marketingDeep.leads':'Leads','marketingDeep.leadsText':'WhatsApp / formulaire','marketingDeep.conversion':'Conversion','marketingDeep.conversionText':'Chemin de suivi','marketingDeep.kpi1':'Qualité reach','marketingDeep.kpi2':'Intention lead','marketingDeep.kpi3':'Signal confiance','marketingDeep.priorityKicker':'PREMIER CANAL','marketingDeep.priorityTitle':'Commencer avec un canal avant de scaler','marketingDeep.priorityText':'Choisir le canal qui peut générer confiance et conversations le plus rapidement pour le marché sélectionné.','marketingDeep.priorityNote':'Recommandé : social visuel + chemin de conversation direct.','marketingDeep.instagramRole':'Moteur de confiance visuelle','marketingDeep.instagramText':'Utiliser reels, stories, preuves et posts éducatifs pour rendre l’offre plus facile à comprendre.','marketingDeep.facebookRole':'Couche de portée locale','marketingDeep.facebookText':'Utile pour le ciblage local marocain, preuve communautaire, formulaires leads et retargeting.','marketingDeep.tiktokRole':'Hook de découverte','marketingDeep.tiktokText':'Des vidéos courtes problème/solution peuvent tester l’attention avant d’investir dans du contenu lourd.','marketingDeep.googleRole':'Capture forte intention','marketingDeep.googleText':'Préparer mots-clés service, signaux ville et landing pages pour les personnes qui cherchent déjà.','marketingDeep.whatsappRole':'Conversation lead','marketingDeep.whatsappText':'Transformer l’intérêt en conversations qualifiées avec un premier message et un suivi simples.','marketingDeep.pillarKicker':'PILIERS DE CONTENU','marketingDeep.pillarTitle':'3 angles à tester d’abord','marketingDeep.pillar1':'Conscience du problème','marketingDeep.pillar2':'Preuve et crédibilité','marketingDeep.pillar3':'Explication du process','marketingDeep.measureKicker':'MESURE','marketingDeep.measureTitle':'Signaux avant scaling','marketingDeep.measure1':'Visites profil','marketingDeep.measure2':'Démarrages WhatsApp','marketingDeep.measure3':'Conversations qualifiées','marketingDeep.nextKicker':'DIRECTION MARKETING FINALE','marketingDeep.finalTitle':'Tester petit, apprendre vite, puis scaler','marketingDeep.finalText':'Le premier lancement doit valider le message, l’audience et le chemin de conversion avant d’augmenter le budget.','marketingDeep.nextCta':'Continuer vers Creative Studio'
  });
  Object.assign(resultTranslations.ar, {
    'marketingDeep.subtitle':'توجه إطلاق جاهز للقنوات، مبني حول funnel واحد، اختبار أول، وإشارات قابلة للقياس.','marketingDeep.status':'توجه الإطلاق جاهز','marketingDeep.role':'اختيار أول مسار لجلب العملاء','marketingDeep.output':'خريطة القنوات والـ funnel','marketingDeep.next':'اختبار زاوية حملة واحدة','marketingDeep.funnelKicker':'Funnel الإطلاق','marketingDeep.funnelTitle':'من الانتباه إلى محادثة مؤهلة','marketingDeep.funnelText':'ابدأ بمسار بسيط ينقل الناس من الوعي إلى WhatsApp أو التواصل قبل توسيع الإعلانات المدفوعة.','marketingDeep.awareness':'الوعي','marketingDeep.awarenessText':'Hooks المشكلة','marketingDeep.interest':'الاهتمام','marketingDeep.interestText':'إثبات + تثقيف','marketingDeep.leads':'Leads','marketingDeep.leadsText':'WhatsApp / Form','marketingDeep.conversion':'التحويل','marketingDeep.conversionText':'مسار المتابعة','marketingDeep.kpi1':'جودة الوصول','marketingDeep.kpi2':'نية العميل','marketingDeep.kpi3':'إشارة الثقة','marketingDeep.priorityKicker':'القناة الأولى','marketingDeep.priorityTitle':'ابدأ بقناة واحدة قبل التوسع','marketingDeep.priorityText':'اختر القناة التي يمكنها بناء الثقة والمحادثات بسرعة حسب السوق المختار.','marketingDeep.priorityNote':'التوصية: محتوى اجتماعي بصري + مسار محادثة مباشر.','marketingDeep.instagramRole':'محرك الثقة البصرية','marketingDeep.instagramText':'استعمل reels وstories والإثبات والمحتوى التعليمي لتسهيل فهم العرض.','marketingDeep.facebookRole':'طبقة الوصول المحلي','marketingDeep.facebookText':'مفيد للاستهداف المحلي المغربي، إثبات المجتمع، نماذج leads، وإعادة الاستهداف.','marketingDeep.tiktokRole':'Hook الاكتشاف','marketingDeep.tiktokText':'فيديوهات قصيرة مشكلة/حل يمكنها اختبار الانتباه قبل الاستثمار في محتوى أكبر.','marketingDeep.googleRole':'التقاط نية عالية','marketingDeep.googleText':'حضّر كلمات الخدمة، إشارات المدينة، وصفحات الهبوط لمن يبحثون فعلاً.','marketingDeep.whatsappRole':'محادثة lead','marketingDeep.whatsappText':'حوّل الاهتمام إلى محادثات مؤهلة برسالة أولى ومسار متابعة بسيط.','marketingDeep.pillarKicker':'محاور المحتوى','marketingDeep.pillarTitle':'3 زوايا للاختبار أولاً','marketingDeep.pillar1':'وعي بالمشكلة','marketingDeep.pillar2':'إثبات ومصداقية','marketingDeep.pillar3':'شرح المنهجية','marketingDeep.measureKicker':'القياس','marketingDeep.measureTitle':'إشارات قبل التوسع','marketingDeep.measure1':'زيارات البروفايل','marketingDeep.measure2':'بدايات WhatsApp','marketingDeep.measure3':'محادثات مؤهلة','marketingDeep.nextKicker':'التوجه النهائي للتسويق','marketingDeep.finalTitle':'اختبر صغيراً، تعلّم بسرعة، ثم وسّع','marketingDeep.finalText':'الإطلاق الأول يجب أن يتحقق من الرسالة، الجمهور، ومسار التحويل قبل رفع الميزانية.','marketingDeep.nextCta':'تابع إلى Creative Studio'
  });

  Object.assign(resultTranslations.en, {
    'creativeDeep.subtitle':'A visual content system that turns the strategy into platform-ready ideas, hooks, formats, and campaign actions.',
    'creativeDeep.status':'Creative system ready',
    'creativeDeep.role':'Turn the strategy into formats',
    'creativeDeep.output':'Creative wall + content angles',
    'creativeDeep.next':'Choose the first creative test',
    'creativeDeep.wallKicker':'CREATIVE SOCIAL WALL',
    'creativeDeep.wallTitle':'One strategy, multiple content formats',
    'creativeDeep.wallText':'Start with a small set of formats that repeat the same promise with different angles.',
    'creativeDeep.visualPost':'Post','creativeDeep.visualPostText':'Problem → solution',
    'creativeDeep.visualAd':'Ad','creativeDeep.visualAdText':'Trust + offer',
    'creativeDeep.visualReel':'Reel','creativeDeep.visualReelText':'Hook → proof',
    'creativeDeep.visualStory':'Story','creativeDeep.visualStoryText':'Poll + CTA',
    'creativeDeep.visualCarousel':'Carousel','creativeDeep.visualCarouselText':'Educate first',
    'creativeDeep.engineKicker':'CONTENT ENGINE','creativeDeep.engineTitle':'Repeatable, not random','creativeDeep.engineText':'The first creative system should make the offer easier to understand, trust, and act on.',
    'creativeDeep.hook':'Hook clarity','creativeDeep.proof':'Proof signal','creativeDeep.cta':'CTA strength',
    'creativeDeep.instagramRole':'Visual trust','creativeDeep.instagramText':'Use premium posts, short reels, and proof stories to explain the value quickly.',
    'creativeDeep.facebookRole':'Local proof','creativeDeep.facebookText':'Use simple offers, community proof, and clear contact actions for local audiences.',
    'creativeDeep.tiktokRole':'Fast discovery','creativeDeep.tiktokText':'Test fast hooks and transformation stories before investing in longer production.',
    'creativeDeep.storyRole':'Daily closeness','creativeDeep.storyText':'Use polls, mini proof, behind-the-scenes, and direct question stickers to warm leads.',
    'creativeDeep.carouselRole':'Education layer','creativeDeep.carouselText':'Explain the problem, process, proof, and next action in a clean slide sequence.',
    'creativeDeep.storyArcKicker':'STORY ARC','creativeDeep.storyArcTitle':'Hook → Proof → Offer → Action','creativeDeep.arc1':'Open with the pain or desire','creativeDeep.arc2':'Show proof or process','creativeDeep.arc3':'Close with one clear CTA',
    'creativeDeep.productionKicker':'PRODUCTION CHECK','creativeDeep.productionTitle':'Ready before posting','creativeDeep.prod1':'One main message per asset','creativeDeep.prod2':'Readable visual hierarchy','creativeDeep.prod3':'CTA connected to WhatsApp or contact',
    'creativeDeep.finalKicker':'FINAL CREATIVE DIRECTION','creativeDeep.finalTitle':'Launch with one angle, then multiply','creativeDeep.finalText':'Start with the strongest content angle, test response, then turn it into posts, reels, stories, and ads.','creativeDeep.finalCta':'Continue to final review'
  });
  Object.assign(resultTranslations.fr, {
    'creativeDeep.subtitle':'Un système de contenu visuel qui transforme la stratégie en idées, hooks, formats et actions de campagne prêts pour les plateformes.',
    'creativeDeep.status':'Système créatif prêt',
    'creativeDeep.role':'Transformer la stratégie en formats',
    'creativeDeep.output':'Creative wall + angles de contenu',
    'creativeDeep.next':'Choisir le premier test créatif',
    'creativeDeep.wallKicker':'SOCIAL WALL CRÉATIF',
    'creativeDeep.wallTitle':'Une stratégie, plusieurs formats de contenu',
    'creativeDeep.wallText':'Commencez avec un petit ensemble de formats qui répètent la même promesse sous différents angles.',
    'creativeDeep.visualPost':'Post','creativeDeep.visualPostText':'Problème → solution',
    'creativeDeep.visualAd':'Publicité','creativeDeep.visualAdText':'Confiance + offre',
    'creativeDeep.visualReel':'Reel','creativeDeep.visualReelText':'Hook → preuve',
    'creativeDeep.visualStory':'Story','creativeDeep.visualStoryText':'Sondage + CTA',
    'creativeDeep.visualCarousel':'Carousel','creativeDeep.visualCarouselText':'Éduquer d’abord',
    'creativeDeep.engineKicker':'MOTEUR DE CONTENU','creativeDeep.engineTitle':'Répétable, pas aléatoire','creativeDeep.engineText':'Le premier système créatif doit rendre l’offre plus simple à comprendre, à croire et à activer.',
    'creativeDeep.hook':'Clarté du hook','creativeDeep.proof':'Signal de preuve','creativeDeep.cta':'Force du CTA',
    'creativeDeep.instagramRole':'Confiance visuelle','creativeDeep.instagramText':'Utiliser posts premium, reels courts et stories de preuve pour expliquer rapidement la valeur.',
    'creativeDeep.facebookRole':'Preuve locale','creativeDeep.facebookText':'Utiliser des offres simples, preuve communautaire et actions de contact claires pour l’audience locale.',
    'creativeDeep.tiktokRole':'Découverte rapide','creativeDeep.tiktokText':'Tester des hooks rapides et histoires de transformation avant une production plus lourde.',
    'creativeDeep.storyRole':'Proximité quotidienne','creativeDeep.storyText':'Utiliser sondages, mini preuves, coulisses et questions directes pour réchauffer les leads.',
    'creativeDeep.carouselRole':'Couche éducative','creativeDeep.carouselText':'Expliquer le problème, le process, la preuve et l’action suivante dans une séquence claire.',
    'creativeDeep.storyArcKicker':'ARC NARRATIF','creativeDeep.storyArcTitle':'Hook → Preuve → Offre → Action','creativeDeep.arc1':'Ouvrir avec la douleur ou le désir','creativeDeep.arc2':'Montrer la preuve ou le process','creativeDeep.arc3':'Finir avec un CTA clair',
    'creativeDeep.productionKicker':'CHECK PRODUCTION','creativeDeep.productionTitle':'Prêt avant publication','creativeDeep.prod1':'Un message principal par asset','creativeDeep.prod2':'Hiérarchie visuelle lisible','creativeDeep.prod3':'CTA connecté à WhatsApp ou contact',
    'creativeDeep.finalKicker':'DIRECTION CRÉATIVE FINALE','creativeDeep.finalTitle':'Lancer avec un angle, puis multiplier','creativeDeep.finalText':'Commencez par l’angle le plus fort, testez la réponse, puis transformez-le en posts, reels, stories et publicités.','creativeDeep.finalCta':'Continuer vers la revue finale'
  });
  Object.assign(resultTranslations.ar, {
    'creativeDeep.subtitle':'نظام محتوى بصري يحوّل الاستراتيجية إلى أفكار، hooks، formats، وخطوات حملة جاهزة للمنصات.',
    'creativeDeep.status':'النظام الإبداعي جاهز',
    'creativeDeep.role':'تحويل الاستراتيجية إلى formats',
    'creativeDeep.output':'جدار إبداعي + زوايا محتوى',
    'creativeDeep.next':'اختيار أول اختبار إبداعي',
    'creativeDeep.wallKicker':'جدار المحتوى الإبداعي',
    'creativeDeep.wallTitle':'استراتيجية واحدة، وصيغ محتوى متعددة',
    'creativeDeep.wallText':'ابدأ بمجموعة صغيرة من الصيغ التي تكرر نفس الوعد بزوايا مختلفة.',
    'creativeDeep.visualPost':'منشور','creativeDeep.visualPostText':'مشكلة → حل',
    'creativeDeep.visualAd':'إعلان','creativeDeep.visualAdText':'ثقة + عرض',
    'creativeDeep.visualReel':'Reel','creativeDeep.visualReelText':'Hook → إثبات',
    'creativeDeep.visualStory':'Story','creativeDeep.visualStoryText':'تصويت + CTA',
    'creativeDeep.visualCarousel':'Carousel','creativeDeep.visualCarouselText':'التثقيف أولاً',
    'creativeDeep.engineKicker':'محرك المحتوى','creativeDeep.engineTitle':'قابل للتكرار، وليس عشوائياً','creativeDeep.engineText':'النظام الإبداعي الأول يجب أن يجعل العرض أسهل للفهم، والثقة، واتخاذ الفعل.',
    'creativeDeep.hook':'وضوح الـ hook','creativeDeep.proof':'إشارة الإثبات','creativeDeep.cta':'قوة CTA',
    'creativeDeep.instagramRole':'الثقة البصرية','creativeDeep.instagramText':'استعمل منشورات premium وreels قصيرة وstories الإثبات لشرح القيمة بسرعة.',
    'creativeDeep.facebookRole':'إثبات محلي','creativeDeep.facebookText':'استعمل عروضاً بسيطة، إثبات المجتمع، وأفعال تواصل واضحة للجمهور المحلي.',
    'creativeDeep.tiktokRole':'اكتشاف سريع','creativeDeep.tiktokText':'اختبر hooks سريعة وقصص التحول قبل الاستثمار في إنتاج أكبر.',
    'creativeDeep.storyRole':'قرب يومي','creativeDeep.storyText':'استعمل polls، إثباتات قصيرة، كواليس، وأسئلة مباشرة لتسخين leads.',
    'creativeDeep.carouselRole':'طبقة تعليمية','creativeDeep.carouselText':'اشرح المشكلة، المنهجية، الإثبات، والخطوة التالية في تسلسل نظيف.',
    'creativeDeep.storyArcKicker':'المسار القصصي','creativeDeep.storyArcTitle':'Hook → إثبات → عرض → فعل','creativeDeep.arc1':'ابدأ بالألم أو الرغبة','creativeDeep.arc2':'أظهر الإثبات أو المنهجية','creativeDeep.arc3':'اختم بـ CTA واضح',
    'creativeDeep.productionKicker':'فحص الإنتاج','creativeDeep.productionTitle':'جاهز قبل النشر','creativeDeep.prod1':'رسالة رئيسية واحدة لكل asset','creativeDeep.prod2':'هرمية بصرية مقروءة','creativeDeep.prod3':'CTA مربوط بـ WhatsApp أو التواصل',
    'creativeDeep.finalKicker':'التوجه الإبداعي النهائي','creativeDeep.finalTitle':'ابدأ بزاوية واحدة، ثم وسّعها','creativeDeep.finalText':'ابدأ بأقوى زاوية محتوى، اختبر التفاعل، ثم حوّلها إلى posts وreels وstories وads.','creativeDeep.finalCta':'تابع إلى المراجعة النهائية'
  });


  function resultT(lang, key){
    return (resultTranslations[lang] && resultTranslations[lang][key]) || (resultTranslations.en && resultTranslations.en[key]) || '';
  }

  function applyResultTranslations(lang){
    if(document.body.dataset.page !== 'result') return;
    document.querySelectorAll('[data-result-i18n]').forEach(function(el){
      const key = el.getAttribute('data-result-i18n');
      const value = resultT(lang, key);
      if(value) el.textContent = value;
    });
  }



  function initResultStageNavigation(){
    if(document.body.dataset.page !== 'result') return;
    const navLinks = Array.from(document.querySelectorAll('.premium-stage-nav a[href^="#"], .premium-stage-map a[href^="#"], .premium-dashboard-rail a[href^="#"], .premium-mobile-stage-tabs a[href^="#"]'));
    const sideLinks = Array.from(document.querySelectorAll('.premium-stage-nav a[href^="#"]'));
    const mirrorLinks = Array.from(document.querySelectorAll('.premium-dashboard-rail a[href^="#"], .premium-mobile-stage-tabs a[href^="#"]'));
    const sections = sideLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
    navLinks.forEach(function(link){
      link.addEventListener('click', function(event){
        const target = document.querySelector(link.getAttribute('href'));
        if(!target) return;
        event.preventDefault();
        target.scrollIntoView({behavior:'smooth', block:'start'});
      });
    });
    if(!('IntersectionObserver' in window) || !sections.length) return;
    const observer = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(!entry.isIntersecting) return;
        const id = '#' + entry.target.id;
        sideLinks.forEach(function(link){ link.classList.toggle('is-active', link.getAttribute('href') === id); });
        mirrorLinks.forEach(function(link){ link.classList.toggle('is-active', link.getAttribute('href') === id); });
      });
    }, {rootMargin:'-28% 0px -55% 0px', threshold:0.01});
    sections.forEach(function(section){ observer.observe(section); });
  }

  function bindResultPrint(){
    if(document.body.dataset.page !== 'result') return;
    ['printResult','printResultBottom','printResultTop'].forEach(function(id){
      const btn = document.getElementById(id);
      if(btn && !btn.dataset.boundPrint){
        btn.dataset.boundPrint = 'true';
        btn.addEventListener('click', function(){ window.print(); });
      }
    });
  }

  window.addEventListener('namaa:language-changed', function(event){
    const lang = (event.detail && event.detail.lang) || getGlobalLang();
    applyLanguageShell(lang);
    renderBrief();
  });

  function prepareDashboardEntryForLegacyFactory(){
    const brief = readBrief();
    const signature = signatureForBrief(brief);
    safeSet(DASHBOARD_ACTIVE_STAGE_KEY, 'concept');
    if(signature) safeSet(DASHBOARD_STAGE_SIGNATURE_KEY, signature);
    try{ sessionStorage.setItem(DASHBOARD_OPEN_CONCEPT_KEY, '1'); }catch(e){}
  }

  function initFactoryNavigation(){
    const back = document.querySelector('[data-factory-back]');
    if(!back) return;
    back.addEventListener('click', function(){
      window.location.href = 'index.html';
    });
  }

  function renderResult(){
    let data = {};
    const state = readResultState();
    if(state && state.status === 'ready' && state.result){ data = state.result; }
    if(!data.projectName){
      try{ data = JSON.parse(localStorage.getItem('namaaPremiumProject') || '{}') || {}; }catch(e){ data = {}; }
    }
    if(!data.projectName || !data.rawLanguage){ data = normalizeForResult(readBrief()); }
    const lang = getGlobalLang();
    applyLanguageShell(lang);
    applyResultTranslations(lang);
    document.querySelectorAll('[data-project-name]').forEach(e=>e.textContent=data.projectName||'Namaa Demo Project');
    document.querySelectorAll('[data-project-field]').forEach(e=>e.textContent=data.projectField|| (lang==='ar'?'مشروع':'AI-powered business'));
    document.querySelectorAll('[data-project-city]').forEach(e=>e.textContent=data.city|| (lang==='ar'?'المغرب':'Morocco'));
    document.querySelectorAll('[data-project-language]').forEach(e=>e.textContent=data.language||'English');
    document.querySelectorAll('[data-project-description]').forEach(e=>e.textContent=data.description || resultT(lang,'hero.defaultBrief'));
    document.querySelectorAll('[data-result-summary]').forEach(e=>e.textContent=resultT(lang,'stage1.summary'));
    bindResultPrint();
  }


  function initDashboardReviewMode(){
    if(document.body.dataset.page !== 'result') return;
    const buttons = document.querySelectorAll('[data-dashboard-mode]');
    if(!buttons.length) return;
    const classes = ['dashboard-focus-view','dashboard-print-flow'];
    function apply(mode){
      document.body.classList.remove.apply(document.body, classes);
      if(mode === 'focus') document.body.classList.add('dashboard-focus-view');
      if(mode === 'print') document.body.classList.add('dashboard-print-flow');
      buttons.forEach(function(btn){ btn.classList.toggle('is-active', btn.getAttribute('data-dashboard-mode') === mode); });
      try{ localStorage.setItem('namaa_dashboard_mode', mode); }catch(e){}
    }
    buttons.forEach(function(btn){
      btn.addEventListener('click', function(){
        const mode = btn.getAttribute('data-dashboard-mode') || 'full';
        apply(mode);
        if(mode === 'print') setTimeout(function(){ window.scrollTo({top:0, behavior:'smooth'}); }, 30);
      });
    });
    let saved = 'full';
    try{ saved = localStorage.getItem('namaa_dashboard_mode') || 'full'; }catch(e){}
    apply(saved);
  }

  document.addEventListener('DOMContentLoaded', function(){
    if(document.body.dataset.page === 'factory'){
      initFactoryNavigation();
      renderBrief();
      const start = document.getElementById('startFactoryGeneration');
      if(start) start.addEventListener('click', startGeneration);
      setTimeout(startGeneration, 280);
    }
    if(document.body.dataset.page === 'result'){ renderResult(); initResultStageNavigation(); initDashboardReviewMode(); }
  });
})();
