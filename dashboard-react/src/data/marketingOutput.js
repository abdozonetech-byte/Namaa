import marketingKb from '../../../assets/data/namaa-kb/stages/marketing.json';

const FALLBACK_LANG = 'fr';

const UI = {
  ar: {
    stage: 'المرحلة 04',
    ready: 'استراتيجية تسويق أولية جاهزة',
    defaultProject: 'مشروع جديد',
    moroccoMarket: 'السوق المغربي',
    snapshot: 'ملخص الإطلاق',
    funnel: 'مسار التحويل الأول',
    channels: 'أولوية القنوات',
    offer: 'اختبار الرسالة والعرض',
    content: 'محاور المحتوى',
    kpis: 'المؤشرات الأولى',
    risks: 'ضوابط المخاطر',
    testWindow: 'اختبار أولي',
    testWindowValue: '14–21 يوم',
    budgetMode: 'منطق الميزانية',
    budgetModeValue: 'اختبار قبل التوسع',
    leadPath: 'مسار lead',
    tracking: 'التتبع',
    cta: 'ابدأ باختبار صغير واضح',
    caution: 'هذه استراتيجية إطلاق أولية. لا تعرض نتائج مضمونة أو CPL ثابت قبل اختبار فعلي.',
    primary: 'أولوية أولى',
    support: 'داعمة',
    optional: 'اختبار لاحق',
    notPromise: 'بدون وعود أداء غير مؤكدة',
    quality: 'جودة lead',
    message: 'وضوح الرسالة',
    channelFit: 'ملاءمة القنوات',
    trackingFit: 'جاهزية التتبع',
    awareness: 'وعي',
    proof: 'إثبات',
    contact: 'تواصل',
    qualify: 'تأهيل',
    review: 'مراجعة',
    kpiNote: 'نقيس الجودة والمسار قبل رفع الميزانية.'
  },
  fr: {
    stage: 'Étape 04',
    ready: 'Stratégie marketing initiale prête',
    defaultProject: 'Nouveau projet',
    moroccoMarket: 'marché marocain',
    snapshot: 'Résumé de lancement',
    funnel: 'Premier parcours de conversion',
    channels: 'Priorité des canaux',
    offer: 'Test du message et de l’offre',
    content: 'Piliers de contenu',
    kpis: 'Premiers indicateurs',
    risks: 'Contrôles des risques',
    testWindow: 'Test initial',
    testWindowValue: '14–21 jours',
    budgetMode: 'Logique budget',
    budgetModeValue: 'Tester avant scaler',
    leadPath: 'Parcours lead',
    tracking: 'Tracking',
    cta: 'Commencer par un test clair et court',
    caution: 'Stratégie initiale de lancement. Aucun résultat ni CPL fixe ne doit être promis avant test réel.',
    primary: 'Priorité 1',
    support: 'Support',
    optional: 'Test suivant',
    notPromise: 'Pas de promesse de performance non vérifiée',
    quality: 'Qualité lead',
    message: 'Clarté message',
    channelFit: 'Fit canaux',
    trackingFit: 'Tracking prêt',
    awareness: 'Awareness',
    proof: 'Preuve',
    contact: 'Contact',
    qualify: 'Qualification',
    review: 'Revue',
    kpiNote: 'Mesurer la qualité et le parcours avant d’augmenter le budget.'
  },
  en: {
    stage: 'Stage 04',
    ready: 'Initial marketing strategy ready',
    defaultProject: 'New project',
    moroccoMarket: 'Moroccan market',
    snapshot: 'Launch snapshot',
    funnel: 'First conversion path',
    channels: 'Channel priority',
    offer: 'Message and offer test',
    content: 'Content pillars',
    kpis: 'First indicators',
    risks: 'Risk controls',
    testWindow: 'Initial test',
    testWindowValue: '14–21 days',
    budgetMode: 'Budget logic',
    budgetModeValue: 'Test before scaling',
    leadPath: 'Lead path',
    tracking: 'Tracking',
    cta: 'Start with one clear small test',
    caution: 'Initial launch strategy. Do not promise fixed CPL or performance before real testing.',
    primary: 'Priority 1',
    support: 'Support',
    optional: 'Next test',
    notPromise: 'No unverified performance promise',
    quality: 'Lead quality',
    message: 'Message clarity',
    channelFit: 'Channel fit',
    trackingFit: 'Tracking readiness',
    awareness: 'Awareness',
    proof: 'Proof',
    contact: 'Contact',
    qualify: 'Qualify',
    review: 'Review',
    kpiNote: 'Measure quality and path before increasing budget.'
  }
};

const CATEGORY_ALIASES = [
  ['agency_service', ['agency', 'agence', 'marketing', 'digital marketing', 'service', 'consulting', 'communication', 'وكالة', 'تسويق', 'خدمات', 'استشارة']],
  ['medical_beauty', ['clinic', 'doctor', 'medical', 'beauty', 'aesthetic', 'esthetic', 'esthétique', 'wellness', 'عيادة', 'طبيب', 'تجميل', 'جمال']],
  ['cleaning_service', ['cleaning', 'ménage', 'menage', 'nettoyage', 'home service', 'femmes de ménage', 'تنظيف', 'نظافة']],
  ['real_estate', ['real estate', 'immobilier', 'property', 'apartment', 'villa', 'عقار', 'العقار']],
  ['restaurant_food', ['restaurant', 'food', 'cafe', 'café', 'coffee', 'snack', 'مطعم', 'أكل', 'مقهى']],
  ['ecommerce', ['ecommerce', 'e-commerce', 'store', 'shop', 'product', 'online', 'تجارة إلكترونية', 'متجر']],
  ['education_training', ['education', 'training', 'school', 'academy', 'course', 'formation', 'تعليم', 'تكوين']]
];

function tr(value, lang, fallback = '') {
  if (!value) return fallback;
  if (typeof value === 'string') return value;
  return value[lang] || value[FALLBACK_LANG] || value.en || value.ar || fallback;
}

function localizedArray(value, lang, fallback = []) {
  if (!value) return fallback;
  if (Array.isArray(value)) return value;
  if (typeof value === 'object') return value[lang] || value[FALLBACK_LANG] || value.en || value.ar || fallback;
  return [String(value)];
}

function norm(value) {
  return String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
}

function projectText(project = {}) {
  return [project.category, project.categoryLabel, project.subcategory, project.subcategoryLabel, project.niche, project.nicheLabel, project.idea, project.name, project.projectName].filter(Boolean).join(' ');
}

function detectCategory(project = {}) {
  const rawCategory = norm(project.category || project.categoryId || project.type);
  if (marketingKb.categoryProfiles?.[rawCategory]) return rawCategory;
  const text = norm(projectText(project));
  const found = CATEGORY_ALIASES.find(([, aliases]) => aliases.some((alias) => text.includes(norm(alias))));
  return found?.[0] || 'agency_service';
}

function getProfile(categoryId) {
  return marketingKb.categoryProfiles?.[categoryId] || marketingKb.categoryProfiles?.agency_service || {};
}

function getChannels(profile) {
  const rules = marketingKb.channelRules?.moroccoDefaults || [];
  const priority = profile.priorityChannels || ['meta_ads', 'google_search', 'whatsapp'];
  const mapped = priority.map((id, index) => {
    const rule = rules.find((item) => item.channel === id) || {};
    return {
      id,
      rank: index + 1,
      label: rule.labels,
      role: rule.role,
      caution: rule.caution,
      priority: index === 0 ? 'primary' : index === 1 ? 'support' : 'optional'
    };
  });
  return mapped.length ? mapped : rules.slice(0, 3).map((rule, index) => ({ ...rule, id: rule.channel, rank: index + 1, priority: index === 0 ? 'primary' : 'support' }));
}

function channelScore(channelId, categoryId) {
  const table = {
    agency_service: { linkedin: 92, meta_ads: 78, google_search: 84, whatsapp: 68 },
    medical_beauty: { meta_ads: 92, google_search: 88, whatsapp: 84, linkedin: 58 },
    cleaning_service: { meta_ads: 88, google_search: 86, whatsapp: 92, linkedin: 48 },
    restaurant_food: { meta_ads: 92, whatsapp: 78, google_search: 72, linkedin: 40 },
    ecommerce: { meta_ads: 90, google_search: 82, whatsapp: 78, linkedin: 45 },
    real_estate: { meta_ads: 86, google_search: 84, whatsapp: 88, linkedin: 68 },
    education_training: { meta_ads: 84, google_search: 80, linkedin: 76, whatsapp: 72 }
  };
  return table[categoryId]?.[channelId] || 70;
}

function buildScoreSet(categoryId) {
  const base = {
    agency_service: [88, 84, 82, 78],
    medical_beauty: [86, 90, 84, 82],
    cleaning_service: [84, 86, 90, 78],
    restaurant_food: [82, 88, 78, 72],
    ecommerce: [86, 84, 80, 86],
    real_estate: [84, 86, 82, 76],
    education_training: [82, 84, 78, 80]
  };
  return base[categoryId] || [82, 82, 78, 76];
}

function kpiLabels(items, lang) {
  const map = {
    'qualified conversations': { ar: 'محادثات مؤهلة', fr: 'Conversations qualifiées', en: 'Qualified conversations' },
    'audit requests': { ar: 'طلبات تدقيق', fr: 'Demandes d’audit', en: 'Audit requests' },
    'booking rate': { ar: 'نسبة الحجز', fr: 'Taux de réservation', en: 'Booking rate' },
    'lead source quality': { ar: 'جودة مصدر lead', fr: 'Qualité source lead', en: 'Lead source quality' },
    'WhatsApp starts': { ar: 'بدايات واتساب', fr: 'Démarrages WhatsApp', en: 'WhatsApp starts' },
    'booking requests': { ar: 'طلبات الحجز', fr: 'Demandes de réservation', en: 'Booking requests' },
    'confirmed appointments': { ar: 'مواعيد مؤكدة', fr: 'Rendez-vous confirmés', en: 'Confirmed appointments' },
    'cost per qualified inquiry': { ar: 'تكلفة الطلب المؤهل', fr: 'Coût par demande qualifiée', en: 'Cost per qualified inquiry' }
  };
  return (items || []).slice(0, 4).map((item) => tr(map[item], lang, item));
}

export function buildMarketingOutput(project = {}, lang = 'fr') {
  const labels = UI[lang] || UI.fr;
  const categoryId = detectCategory(project);
  const profile = getProfile(categoryId);
  const projectName = project.projectName || project.name || labels.defaultProject;
  const location = project.marketLabel || project.cityLabel || project.regionLabel || labels.moroccoMarket;
  const scope = project.marketScope || project.scope || (project.city || project.cityLabel ? 'local' : 'national');
  const channels = getChannels(profile).map((channel) => ({
    id: channel.id,
    rank: channel.rank,
    priorityLabel: labels[channel.priority] || labels.support,
    name: tr(channel.label, lang, channel.id),
    role: tr(channel.role, lang, ''),
    caution: tr(channel.caution, lang, ''),
    score: channelScore(channel.id, categoryId)
  }));
  const scores = buildScoreSet(categoryId);
  const funnelSteps = localizedArray(profile.funnel, lang, localizedArray(marketingKb.fallback?.cards?.[0]?.points, lang, [])).slice(0, 5);
  const contentPillars = localizedArray(profile.contentPillars, lang, []).slice(0, 4);
  const risks = localizedArray(profile.risks, lang, []).slice(0, 4);
  const kpis = kpiLabels(profile.firstKPIs || [], lang);
  const trackingBasics = (marketingKb.channelRules?.trackingBasics || []).slice(0, 5);
  const strategy = tr(profile.strategy, lang, tr(marketingKb.fallback?.summary, lang, labels.cta));

  return {
    lang,
    stage: labels.stage,
    status: labels.ready,
    projectName,
    location,
    scope,
    categoryId,
    categoryLabel: tr(profile.labels, lang, categoryId),
    snapshot: {
      title: labels.snapshot,
      strategy,
      cta: labels.cta,
      caution: labels.caution,
      badges: [labels.testWindowValue, labels.budgetModeValue, labels.notPromise]
    },
    metricStrip: [
      { label: labels.testWindow, value: labels.testWindowValue },
      { label: labels.budgetMode, value: labels.budgetModeValue },
      { label: labels.leadPath, value: funnelSteps.slice(-1)[0] || labels.contact },
      { label: labels.tracking, value: trackingBasics[0] || 'UTM' }
    ],
    scores: [
      { label: labels.message, value: scores[0] },
      { label: labels.channelFit, value: scores[1] },
      { label: labels.quality, value: scores[2] },
      { label: labels.trackingFit, value: scores[3] }
    ],
    funnel: {
      title: labels.funnel,
      steps: funnelSteps.length ? funnelSteps : [labels.awareness, labels.proof, labels.contact, labels.qualify]
    },
    channels: {
      title: labels.channels,
      items: channels
    },
    offer: {
      title: labels.offer,
      angle: strategy,
      test: labels.cta,
      points: [labels.awareness, labels.proof, labels.contact, labels.qualify]
    },
    content: {
      title: labels.content,
      pillars: contentPillars.length ? contentPillars : localizedArray(marketingKb.fallback?.cards?.[0]?.points, lang, [])
    },
    kpis: {
      title: labels.kpis,
      note: labels.kpiNote,
      items: kpis.length ? kpis : [labels.quality, labels.contact, labels.review]
    },
    risks: {
      title: labels.risks,
      items: risks.length ? risks : localizedArray(marketingKb.fallback?.cards?.[0]?.points, lang, [])
    },
    tracking: trackingBasics
  };
}
