(function () {
  'use strict';

  const STAGES = ['concept', 'brand', 'website', 'marketing', 'creative'];
  const STAGE_TO_SECTION = {
    concept: '#stage1',
    brand: '#stage2',
    website: '#stage3',
    marketing: '#stage4',
    creative: '#stage5'
  };
  const STORAGE_KEY = 'namaa_ai_stage_outputs';
  const statusLabels = {
    en: { ready: 'AI-ready dashboard', generate: 'Generate AI stage content', all: 'Generate all stages', fallback: 'Use premium fallback', loading: 'Preparing structured content...', saved: 'AI content ready', offline: 'Fallback content loaded', error: 'AI service unavailable, fallback used' },
    fr: { ready: 'Dashboard prêt pour IA', generate: 'Générer le contenu IA', all: 'Générer toutes les étapes', fallback: 'Utiliser le fallback premium', loading: 'Préparation du contenu structuré...', saved: 'Contenu IA prêt', offline: 'Fallback chargé', error: 'Service IA indisponible, fallback utilisé' },
    ar: { ready: 'لوحة جاهزة للذكاء الاصطناعي', generate: 'توليد محتوى المرحلة', all: 'توليد جميع المراحل', fallback: 'استعمال نسخة احتياطية', loading: 'يتم تجهيز محتوى منظم...', saved: 'المحتوى جاهز', offline: 'تم تحميل نسخة احتياطية', error: 'خدمة الذكاء الاصطناعي غير متاحة، تم استعمال بديل' }
  };

  const stageNames = {
    en: { concept: 'Project Concept', brand: 'Brand Identity', website: 'Website Preview', marketing: 'Marketing Strategy', creative: 'Creative Studio' },
    fr: { concept: 'Concept Projet', brand: 'Identité de marque', website: 'Aperçu du site', marketing: 'Stratégie marketing', creative: 'Studio créatif' },
    ar: { concept: 'مفهوم المشروع', brand: 'الهوية البصرية', website: 'تصور الموقع', marketing: 'استراتيجية التسويق', creative: 'الاستوديو الإبداعي' }
  };

  function getLang() {
    const docLang = (document.documentElement.lang || '').slice(0, 2).toLowerCase();
    if (['en', 'fr', 'ar'].includes(docLang)) return docLang;
    try {
      const brief = JSON.parse(localStorage.getItem('namaa_project_brief') || '{}');
      if (['en', 'fr', 'ar'].includes(brief.language)) return brief.language;
    } catch (error) {}
    return 'en';
  }

  function safeGetJson(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key) || 'null') || fallback; } catch (error) { return fallback; }
  }

  function safeSetJson(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (error) {}
  }

  function getBrief() {
    const brief = safeGetJson('namaa_project_brief', {});
    const project = safeGetJson('namaaPremiumProject', {});
    return Object.assign({}, project, brief, {
      projectName: brief.projectName || project.projectName || 'Namaa Project',
      category: brief.category || project.category || project.projectField || 'Project',
      market: brief.market || project.market || project.city || 'Morocco',
      marketLabel: brief.marketLabel || project.marketLabel || '',
      region: brief.region || project.region || brief.market || '',
      regionLabel: brief.regionLabel || project.regionLabel || '',
      city: brief.city || project.city || '',
      cityLabel: brief.cityLabel || project.cityLabel || '',
      language: brief.language || project.rawLanguage || getLang(),
      idea: brief.idea || project.description || localStorage.getItem('namaa_project_idea') || ''
    });
  }

  function fallbackContent(stage, lang) {
    const isAr = lang === 'ar';
    const isFr = lang === 'fr';
    const base = {
      concept: {
        summary: isAr ? 'الفكرة جاهزة كمفهوم أولي، لكنها تحتاج عرضاً أوضح ومسار تحويل محدد.' : isFr ? 'L’idée est prête comme concept initial, mais elle doit clarifier l’offre et le chemin de conversion.' : 'The idea is ready as an early concept, but it needs sharper offer clarity and one conversion path.',
        cards: [
          { title: isAr ? 'قوة الفكرة' : isFr ? 'Force de l’idée' : 'Idea strength', status: isAr ? 'واعد' : isFr ? 'Prometteur' : 'Promising', insight: isAr ? 'المشروع يمكن أن يصبح واضحاً إذا تم تحديد الجمهور والوعد الأساسي.' : isFr ? 'Le projet peut devenir clair si l’audience et la promesse sont mieux définies.' : 'The project can become clear if the audience and core promise are focused.', points: [isAr ? 'حدد عرضاً واحداً' : isFr ? 'Définir une offre principale' : 'Define one core offer', isAr ? 'اربطه بحاجة واضحة' : isFr ? 'Le relier à un besoin clair' : 'Connect it to a clear need'] },
          { title: isAr ? 'إشارة السوق' : isFr ? 'Signal marché' : 'Market signal', status: isAr ? 'قابل للاختبار' : isFr ? 'Testable' : 'Testable', insight: isAr ? 'السوق المغربي يحتاج وضوحاً وثقة قبل قرار التواصل.' : isFr ? 'Le marché marocain demande clarté et confiance avant le contact.' : 'The Moroccan market needs clarity and trust before contact.', points: [isAr ? 'ابدأ بمدينة أو شريحة واحدة' : isFr ? 'Commencer par une ville ou segment' : 'Start with one city or segment', isAr ? 'اختبر رسالة واحدة' : isFr ? 'Tester un message' : 'Test one message'] }
        ],
        finalDecision: { status: isAr ? 'تابع مع تحسين' : isFr ? 'Avancer avec affinage' : 'Proceed with refinement', reason: isAr ? 'الاتجاه مناسب كبداية.' : isFr ? 'La direction est solide pour démarrer.' : 'The direction is strong enough to start.', nextStep: isAr ? 'حدد العرض والجمهور أولاً.' : isFr ? 'Clarifier l’offre et l’audience.' : 'Clarify offer and audience first.' }
      },
      brand: {
        summary: isAr ? 'الهوية يجب أن تبني الثقة وتظهر المشروع كخيار منظم واحترافي.' : isFr ? 'L’identité doit construire la confiance et positionner le projet comme professionnel.' : 'The identity should build trust and position the project as organized and professional.',
        cards: [
          { title: isAr ? 'الشخصية' : isFr ? 'Personnalité' : 'Personality', status: isAr ? 'واضحة' : isFr ? 'Claire' : 'Clear', insight: isAr ? 'الهوية تحتاج توازناً بين الاحتراف والقرب من الجمهور.' : isFr ? 'La marque doit équilibrer professionnalisme et proximité.' : 'The brand needs a balance between professionalism and human closeness.', points: [isAr ? 'أسلوب نظيف' : isFr ? 'Style propre' : 'Clean style', isAr ? 'ثقة قبل الزخرفة' : isFr ? 'Confiance avant décoration' : 'Trust before decoration'] },
          { title: isAr ? 'اتجاه الشعار' : isFr ? 'Direction logo' : 'Logo direction', status: isAr ? 'مقترح' : isFr ? 'Proposé' : 'Suggested', insight: isAr ? 'ابدأ بشعار نصي قوي ثم رمز بسيط لاحقاً.' : isFr ? 'Commencer avec un wordmark fort puis un symbole simple.' : 'Start with a strong wordmark, then add a simple symbol later.', points: [isAr ? 'سهل القراءة' : isFr ? 'Lisible' : 'Readable', isAr ? 'قابل للتطبيق' : isFr ? 'Applicable' : 'Easy to apply'] }
        ],
        finalDirection: { status: isAr ? 'هوية ثقة' : isFr ? 'Identité confiance' : 'Trust identity', reason: isAr ? 'الأولوية أن تبدو العلامة واضحة وموثوقة.' : isFr ? 'La priorité est une marque claire et crédible.' : 'The priority is a clear, credible brand.', nextStep: isAr ? 'اختبار لوحة ألوان وشعار نصي.' : isFr ? 'Tester palette et wordmark.' : 'Test palette and wordmark.' }
      },
      website: {
        summary: isAr ? 'الموقع يجب أن يقود الزائر من الثقة إلى التواصل بسرعة.' : isFr ? 'Le site doit guider le visiteur de la confiance vers le contact.' : 'The website should guide visitors from trust to contact quickly.',
        cards: [
          { title: isAr ? 'البنية' : isFr ? 'Structure' : 'Structure', status: isAr ? 'مركزة' : isFr ? 'Focus' : 'Focused', insight: isAr ? 'ابدأ بصفحة واضحة: المشكلة، الحل، الإثبات، التواصل.' : isFr ? 'Commencer par une page claire : problème, solution, preuve, contact.' : 'Start with a clear page: problem, solution, proof, contact.', points: [isAr ? 'CTA واحد' : isFr ? 'Un CTA' : 'One CTA', isAr ? 'إثبات مبكر' : isFr ? 'Preuve tôt' : 'Proof early'] },
          { title: isAr ? 'الموبايل' : isFr ? 'Mobile' : 'Mobile', status: isAr ? 'أساسي' : isFr ? 'Essentiel' : 'Essential', insight: isAr ? 'الجمهور غالباً سيكتشف المشروع من الهاتف أولاً.' : isFr ? 'L’audience découvrira souvent le projet sur mobile.' : 'The audience will often discover the project on mobile first.', points: [isAr ? 'قراءة سريعة' : isFr ? 'Lecture rapide' : 'Fast reading', isAr ? 'زر تواصل واضح' : isFr ? 'Contact clair' : 'Clear contact button'] }
        ],
        finalDirection: { status: isAr ? 'مسار تحويل' : isFr ? 'Chemin conversion' : 'Conversion path', reason: isAr ? 'الموقع يجب أن يخدم الثقة والتحويل.' : isFr ? 'Le site doit servir confiance et conversion.' : 'The site must serve trust and conversion.', nextStep: isAr ? 'حدد أقسام الصفحة الأولى.' : isFr ? 'Définir les sections.' : 'Define first-page sections.' }
      },
      marketing: {
        summary: isAr ? 'التسويق يجب أن يبدأ بقناة واحدة ورسالة واحدة قبل التوسع.' : isFr ? 'Le marketing doit commencer par un canal et un message avant de scaler.' : 'Marketing should start with one channel and one message before scaling.',
        cards: [
          { title: isAr ? 'القناة الأولى' : isFr ? 'Premier canal' : 'First channel', status: isAr ? 'اختبار' : isFr ? 'Test' : 'Test', insight: isAr ? 'اختبر قناة اجتماعية مع مسار WhatsApp أو contact واضح.' : isFr ? 'Tester un canal social avec un chemin WhatsApp/contact clair.' : 'Test one social channel with a clear WhatsApp/contact path.', points: [isAr ? 'رسالة واحدة' : isFr ? 'Un message' : 'One message', isAr ? 'قياس المحادثات' : isFr ? 'Mesurer conversations' : 'Measure conversations'] },
          { title: isAr ? 'المحتوى' : isFr ? 'Contenu' : 'Content', status: isAr ? 'مستمر' : isFr ? 'Répétable' : 'Repeatable', insight: isAr ? 'حوّل المشكلة والحل إلى زوايا محتوى متكررة.' : isFr ? 'Transformer problème et solution en angles répétables.' : 'Turn the problem and solution into repeatable content angles.', points: [isAr ? 'تعليم' : isFr ? 'Éducation' : 'Education', isAr ? 'إثبات' : isFr ? 'Preuve' : 'Proof'] }
        ],
        finalDirection: { status: isAr ? 'اختبار صغير' : isFr ? 'Petit test' : 'Small test', reason: isAr ? 'التوسع يأتي بعد وضوح الرسالة.' : isFr ? 'Scaler après clarté du message.' : 'Scale after message clarity.', nextStep: isAr ? 'ابدأ بحملة اختبار بسيطة.' : isFr ? 'Lancer un test simple.' : 'Launch a simple test.' }
      },
      creative: {
        summary: isAr ? 'الإبداع يجب أن يحول الاستراتيجية إلى محتوى مفهوم وقابل للاختبار.' : isFr ? 'Le créatif transforme la stratégie en contenus clairs et testables.' : 'Creative turns strategy into clear, testable content.',
        cards: [
          { title: isAr ? 'زاوية المحتوى' : isFr ? 'Angle contenu' : 'Content angle', status: isAr ? 'ابدأ بسيطاً' : isFr ? 'Simple au départ' : 'Start simple', insight: isAr ? 'أفضل بداية: مشكلة واضحة، إثبات، ثم دعوة للتواصل.' : isFr ? 'Meilleur départ : problème, preuve, puis CTA contact.' : 'Best start: clear pain, proof, then contact CTA.', points: [isAr ? 'Hook قوي' : isFr ? 'Hook fort' : 'Strong hook', isAr ? 'CTA واحد' : isFr ? 'Un CTA' : 'One CTA'] },
          { title: isAr ? 'الصيغ' : isFr ? 'Formats' : 'Formats', status: isAr ? 'متعددة' : isFr ? 'Multiples' : 'Multiple', insight: isAr ? 'استعمل نفس الرسالة في post وreel وstory.' : isFr ? 'Utiliser le même message en post, reel et story.' : 'Use the same message across post, reel, and story.', points: [isAr ? 'تكرار ذكي' : isFr ? 'Répétition intelligente' : 'Smart repetition', isAr ? 'اختبار سريع' : isFr ? 'Test rapide' : 'Quick test'] }
        ],
        finalDirection: { status: isAr ? 'جاهز للاختبار' : isFr ? 'Prêt à tester' : 'Ready to test', reason: isAr ? 'ابدأ بزاوية واحدة ثم وسعها.' : isFr ? 'Commencer par un angle puis multiplier.' : 'Start with one angle, then multiply.', nextStep: isAr ? 'اختر أول creative test.' : isFr ? 'Choisir le premier test créatif.' : 'Choose the first creative test.' }
      }
    };
    return base[stage] || base.concept;
  }

  function createDock() {
    if (document.querySelector('.gemini-ai-dock')) return;
    const lang = getLang();
    const labels = statusLabels[lang] || statusLabels.en;
    const hub = document.querySelector('.premium-dashboard-hub');
    if (!hub || !hub.parentNode) return;
    const dock = document.createElement('section');
    dock.className = 'gemini-ai-dock premium-reveal-card';
    dock.innerHTML = `
      <div class="gemini-dock-copy">
        <span>${labels.ready}</span>
        <h2>${lang === 'ar' ? 'محتوى المراحل جاهز للربط بالذكاء الاصطناعي' : lang === 'fr' ? 'Les étapes sont prêtes pour le contenu IA' : 'Stages are ready for AI-generated content'}</h2>
        <p>${lang === 'ar' ? 'يمكن توليد محتوى منظم لكل مرحلة أو استعمال نسخة احتياطية premium عند غياب API.' : lang === 'fr' ? 'Générez un contenu structuré par étape ou utilisez un fallback premium si l’API n’est pas configurée.' : 'Generate structured content for every stage, or use a premium fallback when the API is not configured.'}</p>
      </div>
      <div class="gemini-dock-actions">
        <button type="button" data-gemini-all>${labels.all}</button>
        <button type="button" data-gemini-fallback>${labels.fallback}</button>
      </div>
      <div class="gemini-dock-status" data-gemini-status>${labels.ready}</div>
    `;
    hub.parentNode.insertBefore(dock, hub.nextSibling);
  }

  async function offlineFallbackContent(stage, lang, brief) {
    try {
      if (window.NamaaKnowledgeBase && typeof window.NamaaKnowledgeBase.getFallbackOutput === 'function') {
        const output = await window.NamaaKnowledgeBase.getFallbackOutput(stage, lang, brief || getBrief());
        if (output && output.summary) return output;
      }
    } catch (error) {}
    return fallbackContent(stage, lang);
  }

  function renderOutput(stage, output) {
    const section = document.querySelector(STAGE_TO_SECTION[stage]);
    if (!section || !output) return;
    let box = section.querySelector('.ai-stage-output');
    if (!box) {
      box = document.createElement('div');
      box.className = 'ai-stage-output premium-reveal-card';
      const head = section.querySelector('.premium-section-head');
      if (head && head.nextSibling) head.parentNode.insertBefore(box, head.nextSibling);
      else section.prepend(box);
    }
    const lang = getLang();
    const cards = Array.isArray(output.cards) ? output.cards.slice(0, 4) : [];
    const final = output.finalDecision || output.finalDirection || {};
    box.innerHTML = `
      <div class="ai-stage-head">
        <span>${stageNames[lang]?.[stage] || stage}</span>
        <h3>${output.summary || ''}</h3>
      </div>
      <div class="ai-stage-grid">
        ${cards.map(card => `
          <article class="ai-stage-card">
            <span>${card.status || ''}</span>
            <strong>${card.title || ''}</strong>
            <p>${card.insight || ''}</p>
            <ul>${(card.points || []).slice(0, 2).map(point => `<li>${point}</li>`).join('')}</ul>
          </article>
        `).join('')}
      </div>
      <div class="ai-stage-final">
        <b>${final.status || ''}</b>
        <span>${final.reason || ''}</span>
        <em>${final.nextStep || ''}</em>
      </div>
    `;
  }

  function setStatus(message) {
    const status = document.querySelector('[data-gemini-status]');
    if (status) status.textContent = message;
  }

  async function generateStage(stage) {
    const lang = getLang();
    const labels = statusLabels[lang] || statusLabels.en;
    setStatus(labels.loading + ' ' + (stageNames[lang]?.[stage] || stage));
    const brief = getBrief();
    try {
      const response = await fetch('/.netlify/functions/gemini-stage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stage, brief })
      });
      const payload = await response.json();
      const output = payload && payload.ok ? payload.data : await offlineFallbackContent(stage, lang, brief);
      const all = safeGetJson(STORAGE_KEY, {});
      all[stage] = output;
      safeSetJson(STORAGE_KEY, all);
      renderOutput(stage, output);
      setStatus(payload && payload.ok ? labels.saved : labels.error);
      return output;
    } catch (error) {
      const output = await offlineFallbackContent(stage, lang, brief);
      const all = safeGetJson(STORAGE_KEY, {});
      all[stage] = output;
      safeSetJson(STORAGE_KEY, all);
      renderOutput(stage, output);
      setStatus(labels.offline);
      return output;
    }
  }

  async function hydrateSavedOrFallback(useFallback) {
    const lang = getLang();
    const brief = getBrief();
    const all = safeGetJson(STORAGE_KEY, {});
    for (const stage of STAGES) {
      const output = useFallback ? await offlineFallbackContent(stage, lang, brief) : all[stage];
      if (output) renderOutput(stage, output);
      if (useFallback) all[stage] = output;
    }
    if (useFallback) safeSetJson(STORAGE_KEY, all);
  }

  function bindActions() {
    document.addEventListener('click', function (event) {
      const allBtn = event.target.closest('[data-gemini-all]');
      const fallbackBtn = event.target.closest('[data-gemini-fallback]');
      if (allBtn) {
        event.preventDefault();
        (async function () {
          for (const stage of STAGES) await generateStage(stage);
        })();
      }
      if (fallbackBtn) {
        event.preventDefault();
        (async function () {
          await hydrateSavedOrFallback(true);
          const lang = getLang();
          setStatus((statusLabels[lang] || statusLabels.en).offline);
        })();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (!document.body.matches('[data-page="result"]')) return;
    createDock();
    bindActions();
    hydrateSavedOrFallback(false);
  });
})();
