import websiteKb from '../../../assets/data/namaa-kb/stages/website.json';

const FALLBACK_LANG = 'fr';

const UI = {
  ar: {
    ready: 'معاينة موقع جاهزة', stage: 'المرحلة 03', websiteGoal: 'هدف الموقع', websiteType: 'نوع الموقع المقترح', pageArchitecture: 'هيكلة الصفحة', desktopPreview: 'ديسكتوب', mobilePreview: 'موبايل', trustConversion: 'الثقة والتحويل', seoBasis: 'أساس SEO', avoid: 'ما يجب تجنبه', conversionPath: 'مسار التحويل', firstScreen: 'الشاشة الأولى', proof: 'إثبات الثقة', sections: 'الأقسام الأساسية', contact: 'التواصل', localIntent: 'نية البحث المحلية', scope: 'نطاق الموقع', previewNote: 'هذه معاينة استراتيجية أولية للموقع وليست موقعاً نهائياً مبنياً بعد.', trust: 'ثقة', clarity: 'وضوح', conversion: 'تحويل', mobile: 'موبايل', cta: 'CTA واضح', desktopHint: 'هيكلة عريضة تبني الثقة وتوضح المسار.', mobileHint: 'نسخة موبايل مختصرة بزر تواصل واضح.', routeWhatsapp: 'واتساب أو نموذج طلب', routeForm: 'نموذج طلب', routeBooking: 'حجز موعد', routePhone: 'هاتف', routeEmail: 'بريد إلكتروني', notGeneric: 'لا موقع عام بلا وعد واضح', noHeavy: 'لا مؤثرات ثقيلة تضعف السرعة', noFakeProof: 'لا شهادات أو نتائج غير حقيقية'
  },
  fr: {
    ready: 'Aperçu site prêt', stage: 'Étape 03', websiteGoal: 'Objectif du site', websiteType: 'Type de site recommandé', pageArchitecture: 'Architecture de page', desktopPreview: 'Desktop', mobilePreview: 'Mobile', trustConversion: 'Confiance & conversion', seoBasis: 'Base SEO', avoid: 'À éviter', conversionPath: 'Parcours de conversion', firstScreen: 'Premier écran', proof: 'Preuve de confiance', sections: 'Sections clés', contact: 'Contact', localIntent: 'Intention locale', scope: 'Portée du site', previewNote: 'Aperçu stratégique initial du site, pas encore un site final développé.', trust: 'Confiance', clarity: 'Clarté', conversion: 'Conversion', mobile: 'Mobile', cta: 'CTA clair', desktopHint: 'Structure large pour crédibilité et parcours clair.', mobileHint: 'Version mobile courte avec contact visible.', routeWhatsapp: 'WhatsApp ou formulaire', routeForm: 'Formulaire', routeBooking: 'Réservation', routePhone: 'Téléphone', routeEmail: 'E-mail', notGeneric: 'Pas de site générique sans promesse claire', noHeavy: 'Pas d’effets lourds qui ralentissent', noFakeProof: 'Pas de preuves ou résultats inventés'
  },
  en: {
    ready: 'Website preview ready', stage: 'Stage 03', websiteGoal: 'Website goal', websiteType: 'Recommended website type', pageArchitecture: 'Page architecture', desktopPreview: 'Desktop', mobilePreview: 'Mobile', trustConversion: 'Trust & conversion', seoBasis: 'SEO basis', avoid: 'What to avoid', conversionPath: 'Conversion path', firstScreen: 'First screen', proof: 'Trust proof', sections: 'Key sections', contact: 'Contact', localIntent: 'Local intent', scope: 'Website scope', previewNote: 'Initial strategic website preview, not a final built website yet.', trust: 'Trust', clarity: 'Clarity', conversion: 'Conversion', mobile: 'Mobile', cta: 'Clear CTA', desktopHint: 'Wide structure for credibility and clear path.', mobileHint: 'Short mobile version with visible contact.', routeWhatsapp: 'WhatsApp or lead form', routeForm: 'Lead form', routeBooking: 'Booking', routePhone: 'Phone', routeEmail: 'Email', notGeneric: 'No generic website without a clear promise', noHeavy: 'No heavy effects that slow the page', noFakeProof: 'No fake proof or results'
  }
};

const CATEGORY_ALIASES = [
  ['agency_service', ['agency', 'agence', 'marketing', 'digital marketing', 'service', 'consulting', 'وكالة', 'تسويق', 'خدمات', 'الرقمي']],
  ['medical_beauty', ['clinic', 'doctor', 'medical', 'beauty', 'aesthetic', 'esthétique', 'عيادة', 'طبيب', 'تجميل', 'جمال']],
  ['cleaning_service', ['cleaning', 'ménage', 'nettoyage', 'تنظيف', 'نظافة']],
  ['real_estate', ['real estate', 'immobilier', 'عقار', 'العقار']],
  ['restaurant_food', ['restaurant', 'food', 'café', 'مطعم', 'أكل', 'مقهى']],
  ['ecommerce', ['e-commerce', 'ecommerce', 'retail', 'تجارة إلكترونية', 'متجر']],
  ['education_training', ['education', 'training', 'formation', 'تعليم', 'تكوين']]
];

function tr(value, lang, fallback = '') {
  if (!value) return fallback;
  if (typeof value === 'string') return value;
  return value[lang] || value[FALLBACK_LANG] || value.en || value.ar || fallback;
}

function norm(value) {
  return String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
}

function localizedArray(value, lang, fallback = []) {
  if (!value) return fallback;
  if (Array.isArray(value)) return value;
  if (typeof value === 'object') return value[lang] || value.fr || value.en || value.ar || fallback;
  return [String(value)];
}

function projectText(project = {}) {
  return [project.category, project.categoryLabel, project.subcategory, project.subcategoryLabel, project.niche, project.nicheLabel, project.idea, project.name, project.projectName].filter(Boolean).join(' ');
}

function detectCategory(project = {}) {
  const rawCategory = norm(project.category || project.categoryId || project.type);
  if (websiteKb.categoryProfiles?.[rawCategory]) return rawCategory;
  const text = projectText(project);
  const found = CATEGORY_ALIASES.find(([, aliases]) => aliases.some((alias) => norm(text).includes(norm(alias))));
  return found?.[0] || 'agency_service';
}

function getProfile(categoryId) {
  return websiteKb.categoryProfiles?.[categoryId] || websiteKb.categoryProfiles?.agency_service || {};
}

function routeLabel(route, lang) {
  const labels = UI[lang] || UI.fr;
  if (String(route).includes('whatsapp')) return labels.routeWhatsapp;
  if (String(route).includes('booking')) return labels.routeBooking;
  if (String(route).includes('phone')) return labels.routePhone;
  if (String(route).includes('email')) return labels.routeEmail;
  return labels.routeForm;
}

function getCoreSection(id) {
  return (websiteKb.coreSections || []).find((item) => item.id === id) || {};
}

function buildSections(profile, lang) {
  const ids = profile.mustHaveSections?.length ? profile.mustHaveSections : ['hero', 'problem_solution', 'offer', 'proof', 'process', 'faq', 'final_cta'];
  return ids.map((id, index) => {
    const section = getCoreSection(id);
    const title = tr(section.title, lang, id.replace(/_/g, ' '));
    const points = localizedArray(section.mustContain, lang, []).slice(0, 3);
    return { id, index: index + 1, title, role: section.role || 'website_section', points };
  });
}

function buildPreviewBlocks(profile, lang, labels) {
  const sections = buildSections(profile, lang);
  const hero = sections[0]?.title || labels.firstScreen;
  const proof = sections.find((section) => section.id === 'proof')?.title || labels.proof;
  const offer = sections.find((section) => section.id === 'offer')?.title || labels.sections;
  const cta = sections.find((section) => section.id === 'final_cta')?.title || labels.cta;
  return {
    desktop: [hero, proof, offer, cta],
    mobile: [hero, labels.cta, proof, labels.contact]
  };
}

function buildSeoNotes(project, profile, lang) {
  const scope = project.marketScope || project.scope || (project.city || project.cityLabel ? 'local' : 'national');
  const rules = scope === 'national' || scope === 'online' ? websiteKb.seoTrustRules?.nationalOrOnline : websiteKb.seoTrustRules?.local;
  const location = project.cityLabel || project.regionLabel || project.marketLabel || '';
  const translated = {
    ar: scope === 'national' || scope === 'online'
      ? ['التركيز على قيمة الخدمة بدل المدينة فقط.', 'توضيح نطاق الخدمة داخل المغرب أو أونلاين.', 'إضافة أسئلة مختصرة تقلل التردد.']
      : [`استعمال اسم المدينة ${location ? `(${location})` : ''} بشكل طبيعي في العنوان الأول.`, 'توضيح منطقة الخدمة أو العنوان عند الحاجة.', 'إضافة FAQ قصيرة مبنية على نية البحث.'],
    fr: scope === 'national' || scope === 'online'
      ? ['Prioriser la valeur de l’offre plutôt que la ville seule.', 'Clarifier la portée Maroc / en ligne.', 'Ajouter une FAQ courte pour réduire l’hésitation.']
      : [`Utiliser la ville ${location ? `(${location})` : ''} naturellement dans le premier écran.`, 'Clarifier la zone de service ou l’adresse si nécessaire.', 'Ajouter une FAQ courte basée sur l’intention de recherche.'],
    en: scope === 'national' || scope === 'online'
      ? ['Prioritize offer value rather than city wording only.', 'Clarify Morocco-wide or online scope.', 'Add a short FAQ to reduce hesitation.']
      : [`Use the city ${location ? `(${location})` : ''} naturally in the first screen.`, 'Clarify service area or address when relevant.', 'Add a short FAQ based on search intent.']
  };
  return translated[lang] || rules || [];
}

function buildSignals(categoryId, profile) {
  const base = {
    agency_service: [92, 86, 82, 78],
    medical_beauty: [94, 90, 84, 82],
    cleaning_service: [88, 86, 82, 84],
    restaurant_food: [82, 88, 80, 76],
    ecommerce: [86, 82, 84, 88],
    real_estate: [90, 88, 84, 78],
    education_training: [86, 84, 82, 78]
  };
  return base[categoryId] || [84, 82, 80, 78];
}

export function buildWebsiteOutput(project = {}, lang = 'fr') {
  const labels = UI[lang] || UI.fr;
  const categoryId = detectCategory(project);
  const profile = getProfile(categoryId);
  const archetype = websiteKb.websiteArchetypes?.[profile.websiteType] || websiteKb.websiteArchetypes?.trust_service_site || {};
  const projectName = project.projectName || project.name || (lang === 'ar' ? 'مشروع جديد' : lang === 'en' ? 'New project' : 'Nouveau projet');
  const location = project.marketLabel || project.cityLabel || project.regionLabel || (lang === 'ar' ? 'السوق المغربي' : lang === 'en' ? 'Moroccan market' : 'marché marocain');
  const scope = project.marketScope || project.scope || (project.city || project.cityLabel ? 'local' : 'national');
  const sections = buildSections(profile, lang);
  const preview = buildPreviewBlocks(profile, lang, labels);
  const signals = buildSignals(categoryId, profile);
  const heroAngle = tr(profile.heroAngle, lang, tr(archetype.goal, lang, tr(websiteKb.fallback?.summary, lang, 'Clear website direction')));
  const route = routeLabel(profile.conversionRoute || websiteKb.conversionMechanics?.moroccoDefault?.route, lang);
  const avoidItems = localizedArray(profile.avoid, lang, [labels.notGeneric, labels.noHeavy, labels.noFakeProof]).slice(0, 4);
  const trustElements = (profile.trustElements || websiteKb.seoTrustRules?.trustSignals || []).slice(0, 5);
  const seoNotes = buildSeoNotes(project, profile, lang).slice(0, 3);
  return {
    lang,
    stage: labels.stage,
    status: labels.ready,
    projectName,
    location,
    categoryId,
    scope,
    previewNote: labels.previewNote,
    snapshot: {
      title: labels.websiteType,
      type: tr(archetype.label, lang, profile.websiteType || 'website'),
      goalLabel: labels.websiteGoal,
      goal: heroAngle,
      route,
      badges: [labels.trust, labels.clarity, labels.conversion]
    },
    signals: [
      { label: labels.clarity, value: signals[0] },
      { label: labels.trust, value: signals[1] },
      { label: labels.conversion, value: signals[2] },
      { label: labels.mobile, value: signals[3] }
    ],
    architecture: { title: labels.pageArchitecture, sections },
    preview: { title: `${labels.desktopPreview} / ${labels.mobilePreview}`, desktop: preview.desktop, mobile: preview.mobile, desktopHint: labels.desktopHint, mobileHint: labels.mobileHint },
    trustConversion: { title: labels.trustConversion, route, trustElements, conversionPath: [labels.firstScreen, labels.proof, labels.cta, labels.contact] },
    seo: { title: labels.seoBasis, notes: seoNotes, scopeLabel: labels.scope, localIntentLabel: labels.localIntent },
    risks: { title: labels.avoid, items: avoidItems.length ? avoidItems : [labels.notGeneric, labels.noHeavy, labels.noFakeProof] }
  };
}
