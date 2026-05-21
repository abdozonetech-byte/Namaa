import brandKb from '../../../assets/data/namaa-kb/stages/brand.json';

const FALLBACK_LANG = 'fr';

const UI = {
  ar: {
    ready: 'نظام هوية جاهز', stage: 'المرحلة 02', brandDirection: 'اتجاه الهوية', personality: 'شخصية العلامة', visualSystem: 'النظام البصري', logoDirection: 'اتجاهات الشعار', toneMessage: 'النبرة والرسالة', firstApplications: 'مختبر التطبيقات', avoid: 'ما يجب تجنبه', archetype: 'الشخصية', palette: 'نظام الألوان', typography: 'الخطوط', logoIdeas: 'أفكار الشعار', mockups: 'أول تطبيقات واقعية', forProject: 'مناسب لهذا المشروع', clientNote: 'هذا اتجاه أولي للهوية وليس شعاراً نهائياً. الشعار والموكابات النهائية تُولّد لاحقاً في مرحلة التصميم/الصور بعد اعتماد الاتجاه.', logoStudio: 'مختبر الشعار', mockupStudio: 'مختبر التطبيقات الواقعية', websitePreview: 'واجهة موقع', socialPreview: 'منشور اجتماعي', cardPreview: 'بطاقة تعريف', signagePreview: 'لوحة/واجهة', documentPreview: 'غلاف عرض', usageNote: 'ملاحظة الاستخدام', unknownCategory: 'هوية مهنية واضحة مبنية على الثقة، البساطة، والتميّز المحلي.', premium: 'راقي', trust: 'ثقة', clarity: 'وضوح', distinction: 'تميّز', strategy: 'استراتيجية', execution: 'قابل للتنفيذ', wordmark: 'شعار كتابي', symbol: 'رمز بصري', combination: 'شعار مركّب', evidence: 'سبب الاختيار', levelHigh: 'قوي', levelMedium: 'متوسط', levelFocused: 'مركّز'
  },
  fr: {
    ready: 'Système de marque prêt', stage: 'Étape 02', brandDirection: 'Direction de marque', personality: 'Personnalité de marque', visualSystem: 'Système visuel', logoDirection: 'Directions logo', toneMessage: 'Ton & message', firstApplications: 'Laboratoire d’applications', avoid: 'À éviter', archetype: 'Archétype', palette: 'Système couleur', typography: 'Typographie', logoIdeas: 'Idées logo', mockups: 'Premières applications réalistes', forProject: 'Adapté au projet', clientNote: 'Direction initiale de marque, pas un logo final. Les logos et mockups finaux seront générés plus tard dans l’étape créative après validation de la direction.', logoStudio: 'Studio logo', mockupStudio: 'Studio d’applications réalistes', websitePreview: 'Interface site', socialPreview: 'Post social', cardPreview: 'Carte de visite', signagePreview: 'Signalétique', documentPreview: 'Couverture deck', usageNote: 'Note d’usage', unknownCategory: 'Identité professionnelle claire basée sur confiance, simplicité et différenciation locale.', premium: 'Premium', trust: 'Confiance', clarity: 'Clarté', distinction: 'Différenciation', strategy: 'Stratégie', execution: 'Exécutable', wordmark: 'Wordmark', symbol: 'Symbole', combination: 'Logo combiné', evidence: 'Pourquoi ce choix', levelHigh: 'Fort', levelMedium: 'Moyen', levelFocused: 'Ciblé'
  },
  en: {
    ready: 'Brand system ready', stage: 'Stage 02', brandDirection: 'Brand direction', personality: 'Brand personality', visualSystem: 'Visual system', logoDirection: 'Logo directions', toneMessage: 'Tone & message', firstApplications: 'Application lab', avoid: 'What to avoid', archetype: 'Archetype', palette: 'Color system', typography: 'Typography', logoIdeas: 'Logo ideas', mockups: 'First realistic applications', forProject: 'Fit for this project', clientNote: 'Initial brand direction, not a final logo. Final logos and mockups are generated later in the creative stage after the direction is approved.', logoStudio: 'Logo studio', mockupStudio: 'Realistic application studio', websitePreview: 'Website interface', socialPreview: 'Social post', cardPreview: 'Business card', signagePreview: 'Signage/front', documentPreview: 'Deck cover', usageNote: 'Usage note', unknownCategory: 'Clear professional identity built on trust, simplicity, and local differentiation.', premium: 'Premium', trust: 'Trust', clarity: 'Clarity', distinction: 'Differentiation', strategy: 'Strategy', execution: 'Executable', wordmark: 'Wordmark', symbol: 'Symbol', combination: 'Combination logo', evidence: 'Why this choice', levelHigh: 'High', levelMedium: 'Medium', levelFocused: 'Focused'
  }
};

const CATEGORY_ALIASES = [
  ['agency_service', ['agency', 'agence', 'marketing', 'digital marketing', 'service', 'consulting', 'وكالة', 'تسويق', 'خدمات', 'الرقمي']],
  ['medical_beauty', ['clinic', 'doctor', 'medical', 'beauty', 'aesthetic', 'esthétique', 'عيادة', 'طبيب', 'تجميل', 'جمال']],
  ['cleaning_service', ['cleaning', 'ménage', 'nettoyage', 'تنظيف', 'نظافة']],
  ['real_estate', ['real estate', 'immobilier', 'عقار', 'العقار']],
  ['restaurant_food', ['restaurant', 'food', 'café', 'مطعم', 'أكل', 'مقهى']],
  ['ecommerce', ['e-commerce', 'ecommerce', 'retail', 'تجارة إلكترونية', 'متجر']],
  ['education_training', ['education', 'training', 'formation', 'تعليم', 'تكوين']],
  ['agriculture', ['agriculture', 'agri', 'فلاحة', 'زراعة']],
  ['industry_innovation', ['industry', 'innovation', 'industrie', 'صناعة', 'ابتكار']]
];

const PALETTE_LABELS = {
  dark_navy: { ar: 'كحلي داكن', fr: 'Bleu nuit', en: 'Dark navy' },
  warm_gold: { ar: 'ذهبي دافئ', fr: 'Or chaud', en: 'Warm gold' },
  electric_cyan: { ar: 'سماوي تقني', fr: 'Cyan tech', en: 'Electric cyan' },
  soft_white: { ar: 'أبيض هادئ', fr: 'Blanc doux', en: 'Soft white' },
  clean_white: { ar: 'أبيض طبي', fr: 'Blanc propre', en: 'Clean white' },
  clinic_blue: { ar: 'أزرق عيادي', fr: 'Bleu clinique', en: 'Clinic blue' },
  soft_beige: { ar: 'بيج ناعم', fr: 'Beige doux', en: 'Soft beige' },
  natural_green: { ar: 'أخضر طبيعي', fr: 'Vert naturel', en: 'Natural green' },
  earthy_brown: { ar: 'بني أرضي', fr: 'Brun naturel', en: 'Earth brown' },
  terracotta: { ar: 'تراكوتا', fr: 'Terracotta', en: 'Terracotta' },
  charcoal: { ar: 'فحمي', fr: 'Charbon', en: 'Charcoal' },
  sand: { ar: 'رملي', fr: 'Sable', en: 'Sand' }
};

const PALETTE_USAGE = {
  dark_navy: { ar: 'خلفية فاخرة', fr: 'fond premium', en: 'premium background' },
  warm_gold: { ar: 'ثقة ولمسة راقية', fr: 'confiance premium', en: 'premium trust accent' },
  electric_cyan: { ar: 'تقنية وابتكار', fr: 'tech & innovation', en: 'tech and innovation' },
  soft_white: { ar: 'قراءة ونقاء', fr: 'lecture & clarté', en: 'readability and clarity' },
  clean_white: { ar: 'نظافة وطمأنينة', fr: 'propreté & calme', en: 'cleanliness and calm' },
  clinic_blue: { ar: 'ثقة مهنية', fr: 'confiance médicale', en: 'professional trust' },
  soft_beige: { ar: 'دفء وراحة', fr: 'chaleur douce', en: 'soft warmth' },
  natural_green: { ar: 'قرب وطبيعة', fr: 'nature & proximité', en: 'nature and proximity' },
  earthy_brown: { ar: 'أصالة', fr: 'authenticité', en: 'authenticity' },
  terracotta: { ar: 'دفء محلي', fr: 'chaleur locale', en: 'local warmth' },
  charcoal: { ar: 'توازن', fr: 'équilibre', en: 'balance' },
  sand: { ar: 'هدوء', fr: 'calme', en: 'calm' }
};

function tr(value, lang, fallback = '') {
  if (!value) return fallback;
  if (typeof value === 'string') return value;
  return value[lang] || value[FALLBACK_LANG] || value.en || value.ar || fallback;
}
function norm(value) { return String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim(); }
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
  if (brandKb.categoryProfiles?.[rawCategory]) return rawCategory;
  const text = projectText(project);
  const found = CATEGORY_ALIASES.find(([, aliases]) => aliases.some((alias) => norm(text).includes(norm(alias))));
  return found?.[0] || 'agency_service';
}
function getProfile(categoryId) { return brandKb.categoryProfiles?.[categoryId] || brandKb.categoryProfiles?.agency_service || {}; }
function getArchetypes(profile = {}, lang = 'fr') {
  const ids = profile.recommendedArchetypes?.length ? profile.recommendedArchetypes : ['trusted_expert'];
  return ids.map((id) => {
    const item = brandKb.brandArchetypes?.[id] || {};
    return { id, label: tr(item.label, lang, id), signals: (item.signals?.[lang] || item.signals?.fr || item.signals?.en || []).slice(0, 3) };
  });
}
function formatPalette(role, lang) { return tr(PALETTE_LABELS[role], lang, role.replace(/_/g, ' ')); }
function formatPaletteUse(role, lang) { return tr(PALETTE_USAGE[role], lang, 'brand role'); }
function inferTone(profile, archetypes, lang) {
  const labels = archetypes.map((item) => item.label).join(' + ');
  return {
    ar: `النبرة الأنسب هي ${labels}: واضحة، مهنية، وتشرح القيمة قبل الزخرفة.`,
    fr: `Le ton recommandé est ${labels} : clair, professionnel, et centré sur la valeur avant la décoration.`,
    en: `The recommended tone is ${labels}: clear, professional, and focused on value before decoration.`
  }[lang] || `Le ton recommandé est ${labels}.`;
}
function inferAvoid(categoryId, lang) {
  const common = {
    ar: ['شعار معقد أو مزدحم', 'ألوان كثيرة بلا نظام', 'صور عامة لا تبني الثقة'],
    fr: ['logo complexe ou chargé', 'trop de couleurs sans système', 'visuels génériques qui ne créent pas la confiance'],
    en: ['complex or busy logo', 'too many colors without a system', 'generic visuals that do not build trust']
  };
  const specific = {
    agency_service: { ar: ['أيقونات الإعلانات المستهلكة', 'وعد بنتائج بدون إثبات'], fr: ['icônes publicitaires génériques', 'promesses de résultats sans preuve'], en: ['overused advertising icons', 'result promises without proof'] },
    medical_beauty: { ar: ['مبالغة في صور قبل/بعد', 'ألوان صارخة تقلل الثقة'], fr: ['avant/après trop agressifs', 'couleurs criardes qui réduisent la confiance'], en: ['aggressive before/after visuals', 'loud colors that reduce trust'] },
    cleaning_service: { ar: ['هوية رخيصة جداً', 'صور غير نظيفة أو غير واقعية'], fr: ['identité trop bas de gamme', 'images peu propres ou irréalistes'], en: ['cheap-looking identity', 'unclean or unrealistic images'] }
  };
  return [...(specific[categoryId]?.[lang] || specific[categoryId]?.fr || []), ...(common[lang] || common.fr)].slice(0, 4);
}
function buildBrandSignals(categoryId, lang) {
  const labels = UI[lang] || UI.fr;
  const scoreMap = {
    agency_service: [92, 88, 84], medical_beauty: [94, 86, 82], cleaning_service: [86, 82, 78], real_estate: [90, 84, 80], restaurant_food: [84, 78, 86], ecommerce: [86, 84, 88]
  };
  const values = scoreMap[categoryId] || [84, 80, 78];
  return [
    { label: labels.trust, value: values[0], level: values[0] > 88 ? labels.levelHigh : labels.levelMedium },
    { label: labels.distinction, value: values[1], level: values[1] > 86 ? labels.levelHigh : labels.levelFocused },
    { label: labels.execution, value: values[2], level: values[2] > 86 ? labels.levelHigh : labels.levelFocused }
  ];
}
function buildLogoDirections(projectName, logoIdeas, labels) {
  const ideas = logoIdeas.length ? logoIdeas : [];
  return [
    { id: 'wordmark', title: labels.wordmark, note: ideas[1] || ideas[0] || labels.clarity, style: 'wordmark' },
    { id: 'symbol', title: labels.symbol, note: ideas[0] || labels.distinction, style: 'symbol' },
    { id: 'combination', title: labels.combination, note: ideas[2] || ideas[0] || labels.strategy, style: 'combo' }
  ].map((item) => ({ ...item, projectName }));
}
function buildApplications(profile, lang, labels) {
  const mockups = (profile.mockups || ['brand presentation cover', 'social media post', 'website hero']).slice(0, 5);
  return mockups.map((item, index) => ({ id: `app_${index + 1}`, title: item, label: labels.mockups }));
}

function buildMockupStudio(profile, lang, labels, projectName, location) {
  const surfaces = (profile.applicationSurfaces || profile.mockups || []).slice(0, 5);
  const titles = [labels.websitePreview, labels.socialPreview, labels.cardPreview, labels.signagePreview, labels.documentPreview];
  return titles.map((title, index) => ({
    id: `studio_${index + 1}`,
    title,
    surface: surfaces[index] || title,
    projectName,
    location
  }));
}

function buildUsageNote(profile, lang, labels) {
  const construction = profile.logoConstruction || {};
  const shape = tr(construction.shapeLanguage, lang, 'Simple geometry, clear balance, and mobile readability.');
  const validation = tr(construction.validation, lang, 'Test the logo in small sizes and on dark/light backgrounds before approval.');
  return { title: labels.usageNote, shape, validation };
}

export function buildBrandOutput(project = {}, lang = 'fr') {
  const labels = UI[lang] || UI.fr;
  const categoryId = detectCategory(project);
  const profile = getProfile(categoryId);
  const archetypes = getArchetypes(profile, lang);
  const projectName = project.projectName || project.name || (lang === 'ar' ? 'مشروع جديد' : lang === 'en' ? 'New project' : 'Nouveau projet');
  const location = project.marketLabel || project.cityLabel || project.regionLabel || project.marketDisplay || (lang === 'ar' ? 'السوق المغربي' : lang === 'en' ? 'Moroccan market' : 'marché marocain');
  const brandDirection = tr(profile.brandDirection, lang, labels.unknownCategory);
  const paletteRoles = (profile.paletteRoles || ['dark_navy', 'warm_gold', 'soft_white']).slice(0, 4);
  const mockups = buildApplications(profile, lang, labels);
  const typography = tr(profile.typography, lang, lang === 'ar' ? 'Cairo / Tajawal للعربية' : 'Inter / Manrope');
  const logoIdeas = localizedArray(profile.logoIdeas, lang, []).slice(0, 3);
  return {
    lang, stage: labels.stage, status: labels.ready, projectName, location, categoryId, clientNote: labels.clientNote,
    snapshot: { title: labels.brandDirection, conclusion: brandDirection, badges: [labels.premium, labels.trust, labels.clarity], archetype: archetypes[0]?.label || labels.archetype },
    brandSignals: buildBrandSignals(categoryId, lang),
    personality: { title: labels.personality, archetypes, message: inferTone(profile, archetypes, lang) },
    visualSystem: { title: labels.visualSystem, paletteTitle: labels.palette, palette: paletteRoles.map((role) => ({ role, label: formatPalette(role, lang), usage: formatPaletteUse(role, lang) })), typographyTitle: labels.typography, typography },
    logo: { title: labels.logoDirection, label: labels.logoIdeas, ideas: logoIdeas.length ? logoIdeas : localizedArray(brandKb.categoryProfiles?.agency_service?.logoIdeas, lang, []).slice(0, 3), directions: buildLogoDirections(projectName, logoIdeas, labels) },
    voice: { title: labels.toneMessage, message: inferTone(profile, archetypes, lang), evidenceLabel: labels.evidence },
    mockups: { title: labels.firstApplications, label: labels.mockups, items: mockups },
    mockupStudio: { title: labels.mockupStudio, items: buildMockupStudio(profile, lang, labels, projectName, location) },
    logoStudio: { title: labels.logoStudio, usage: buildUsageNote(profile, lang, labels) },
    risks: { title: labels.avoid, items: inferAvoid(categoryId, lang) }
  };
}
