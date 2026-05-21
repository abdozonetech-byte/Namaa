import conceptKb from '../../../assets/data/namaa-kb/stages/concept.json';
import categoriesKb from '../../../assets/data/namaa-kb/shared/categories.json';
import citiesKb from '../../../assets/data/namaa-kb/geo/morocco-cities.json';
import regionsKb from '../../../assets/data/namaa-kb/geo/morocco-regions.json';
import sourceRegistry from '../../../assets/data/namaa-kb/sources/stage-01-source-registry.json';
import evidenceFreshness from '../../../assets/data/namaa-kb/sources/stage-01-evidence-freshness.json';
import chartModel from '../../../assets/data/namaa-kb/stages/concept-chart-model.json';
import dataDepth from '../../../assets/data/namaa-kb/stages/concept-morocco-data-depth.json';

const UI = {
  ar: {
    ready: 'تحليل جاهز', verifying: 'الأرقام تحتاج تحققاً مباشراً',
    snapshot: 'ملخص المشروع', context: 'السياق المحلي', opportunity: 'فرصة المشروع',
    audience: 'الجمهور والتموقع', risks: 'المخاطر والتحقق', actions: 'أول خطوات ذكية', sources: 'المصادر المستخدمة',
    marketFit: 'ملاءمة السوق', demand: 'إشارة الطلب', competition: 'المنافسة', differentiation: 'فرصة التميز',
    sourceRule: 'كل رقم أو شرط دعم أو أهلية يحتاج تحققاً مباشراً قبل التنفيذ.',
    scope: 'النطاق', hubDistance: 'القرب من المركز الجهوي', marketSignalTitle: 'إشارة السوق المغربي', fieldDensity: 'كثافة المجال', legalSupport: 'الإطار القانوني والمواكبة', initialDecision: 'القرار الأولي',
    evidence: 'مدعوم بـ', sourceNote: 'مصدر داعم', reviewed: 'آخر مراجعة', freshness: 'حالة المصدر',
    notExactFigures: 'مؤشرات اتجاهية وليست أرقاماً نهائية.',
    strongCompetitive: 'قوية لكن تنافسية', promising: 'واعد ويحتاج اختباراً', careful: 'يحتاج تحققاً محلياً'
  },
  fr: {
    ready: 'Analyse prête', verifying: 'Chiffres à vérifier en live',
    snapshot: 'Snapshot projet', context: 'Contexte local', opportunity: 'Opportunité du projet',
    audience: 'Audience & positionnement', risks: 'Risques & validation', actions: 'Premières actions', sources: 'Sources utilisées',
    marketFit: 'Adéquation marché', demand: 'Signal de demande', competition: 'Concurrence', differentiation: 'Différenciation',
    sourceRule: 'Tout chiffre, soutien ou critère d’éligibilité exige une vérification directe avant exécution.',
    scope: 'Portée', hubDistance: 'Distance du hub régional', marketSignalTitle: 'Signal marché Maroc', fieldDensity: 'Densité du domaine', legalSupport: 'Cadre légal & appui', initialDecision: 'Décision initiale',
    evidence: 'Appuyé par', sourceNote: 'Source d’appui', reviewed: 'Dernière revue', freshness: 'Fraîcheur',
    notExactFigures: 'Signaux directionnels, pas des chiffres définitifs.',
    strongCompetitive: 'Forte mais concurrentielle', promising: 'Prometteur à valider', careful: 'Validation locale requise'
  },
  en: {
    ready: 'Analysis ready', verifying: 'Figures need live verification',
    snapshot: 'Project snapshot', context: 'Local context', opportunity: 'Project opportunity',
    audience: 'Audience & positioning', risks: 'Risks & validation', actions: 'First smart actions', sources: 'Sources used',
    marketFit: 'Market fit', demand: 'Demand signal', competition: 'Competition', differentiation: 'Differentiation',
    sourceRule: 'Any figure, support program, or eligibility claim requires direct verification before execution.',
    scope: 'Scope', hubDistance: 'Distance from regional hub', marketSignalTitle: 'Morocco market signal', fieldDensity: 'Field density', legalSupport: 'Legal & support readiness', initialDecision: 'Initial decision',
    evidence: 'Supported by', sourceNote: 'Supporting source', reviewed: 'Last reviewed', freshness: 'Freshness',
    notExactFigures: 'Directional signals, not final figures.',
    strongCompetitive: 'Strong but competitive', promising: 'Promising, validate first', careful: 'Local validation required'
  }
};

const CLAIM_LABELS = {
  ar: { demographic: 'ديموغرافيا', officialContext: 'سياق رسمي', digital: 'مؤشر رقمي', legal: 'قانوني/إداري', support: 'دعم ومواكبة', competition: 'تقدير منافسة', sourceBasis: 'مصدر داعم' },
  fr: { demographic: 'Démographie', officialContext: 'Contexte officiel', digital: 'Signal digital', legal: 'Juridique/admin.', support: 'Appui', competition: 'Concurrence estimée', sourceBasis: 'Source d’appui' },
  en: { demographic: 'Demographics', officialContext: 'Official context', digital: 'Digital signal', legal: 'Legal/admin', support: 'Support', competition: 'Competition estimate', sourceBasis: 'Supporting source' }
};

const CATEGORY_ALIASES = [
  ['agency_service', ['agency', 'agence', 'marketing', 'digital marketing', 'service', 'services', 'consulting', 'design', 'وكالة', 'تسويق', 'خدمات', 'الرقمي']],
  ['medical_beauty', ['clinic', 'doctor', 'medical', 'beauty', 'aesthetic', 'esthétique', 'عيادة', 'طبيب', 'تجميل', 'جمال']],
  ['cleaning_service', ['cleaning', 'ménage', 'nettoyage', 'تنظيف', 'نظافة']],
  ['real_estate', ['real estate', 'immobilier', 'عقار', 'العقار']],
  ['restaurant_food', ['restaurant', 'food', 'مطعم', 'أكل']],
  ['ecommerce', ['e-commerce', 'ecommerce', 'retail', 'تجارة إلكترونية', 'متجر']],
  ['education_training', ['education', 'training', 'formation', 'تعليم', 'تكوين']],
  ['agriculture', ['agriculture', 'agri', 'فلاحة', 'زراعة']],
  ['industry_innovation', ['industry', 'innovation', 'industrie', 'صناعة', 'ابتكار']]
];

const SOURCE_ROLES = {
  hcp_morocco_statistics: {
    ar: 'السياق الديموغرافي والجهوي الرسمي', fr: 'Contexte démographique et régional officiel', en: 'Official demographic and regional context'
  },
  datareportal_morocco: {
    ar: 'مؤشرات الاستعمال الرقمي في المغرب', fr: 'Indicateurs d’usage digital au Maroc', en: 'Digital usage indicators in Morocco'
  },
  datareportal_morocco_digital: {
    ar: 'مؤشرات الإنترنت والسوشيال ميديا', fr: 'Indicateurs internet et réseaux sociaux', en: 'Internet and social media indicators'
  },
  cri_invest_platform: {
    ar: 'مسار الاستثمار والإجراءات والدعم', fr: 'Parcours investissement, procédures et appui', en: 'Investment path, procedures and support'
  },
  micepp_cri_regions_map: {
    ar: 'الربط بين الجهة ومركز الاستثمار الجهوي', fr: 'Lien région / centre régional d’investissement', en: 'Region to regional investment center mapping'
  },
  region_cri_casablanca_settat: {
    ar: 'السياق الجهوي للدار البيضاء-سطات', fr: 'Contexte régional Casablanca-Settat', en: 'Casablanca-Settat regional context'
  },
  casainvest_kit_accompagnement: {
    ar: 'اكتشاف برامج المواكبة والتمويل الجهوي', fr: 'Découverte des programmes d’accompagnement régionaux', en: 'Regional support and financing program discovery'
  },
  maroc_pme_pacte_tpme: {
    ar: 'إشارات مواكبة المقاولات الصغيرة والمتوسطة', fr: 'Signaux d’accompagnement TPME', en: 'SME support signals'
  },
  tamwilcom_financing_guarantees: {
    ar: 'إشارات التمويل والضمانات التي تحتاج تحققاً', fr: 'Signaux financement et garanties à vérifier', en: 'Financing and guarantee signals to verify'
  },
  ompic_creation_company_brand: {
    ar: 'جاهزية الاسم والملكية الصناعية', fr: 'Disponibilité nom et propriété industrielle', en: 'Name and industrial property readiness'
  },
  ompic_brand_company: {
    ar: 'الاسم التجاري والعلامة', fr: 'Nom commercial et marque', en: 'Trade name and brand'
  },
  anapec_entrepreneuriat_autoentrepreneur: {
    ar: 'تشغيل ومقاولة ذاتية ومواكبة', fr: 'Emploi, auto-entrepreneuriat et accompagnement', en: 'Employment, self-employment and support'
  },
  agadir_invest_souss_massa_sectors: {
    ar: 'إشارات الفرص والخدمات والقطاعات بجهة سوس-ماسة', fr: 'Signaux opportunités et secteurs Souss-Massa', en: 'Souss-Massa opportunity and sector signals'
  },
  oriental_invest_key_sectors: {
    ar: 'القطاعات الرئيسية وفرص جهة الشرق', fr: 'Secteurs clés et opportunités de l’Oriental', en: 'Oriental key sectors and opportunities'
  },
  fes_meknes_invest_support: {
    ar: 'السياق الجهوي والمواكبة في فاس-مكناس', fr: 'Contexte régional et accompagnement Fès-Meknès', en: 'Fès-Meknès regional support context'
  },
  marrakech_safi_cri_investment: {
    ar: 'السياق الجهوي وفرص مراكش-آسفي', fr: 'Contexte régional et opportunités Marrakech-Safi', en: 'Marrakech-Safi regional opportunity context'
  },
  investangier_regional_opportunity: {
    ar: 'فرص وجهة طنجة-تطوان-الحسيمة', fr: 'Opportunités Tanger-Tétouan-Al Hoceïma', en: 'Tangier-Tetouan-Al Hoceima opportunities'
  },
};

function tr(value, lang, fallback = '') {
  if (!value) return fallback;
  if (typeof value === 'string') return value;
  return value[lang] || value.fr || value.en || value.ar || fallback;
}

function norm(value) {
  return String(value || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function includesAny(haystack, words = []) {
  const h = norm(haystack);
  return words.some((w) => h.includes(norm(w)));
}

function unique(values) {
  return [...new Set((values || []).filter(Boolean))];
}

const INTERNAL_WORDS = [/\bkb\b/ig, /fallback/ig, /registry/ig, /source[_ -]?id/ig, /raw data/ig, /manifest/ig];

function cleanClientText(value, lang = 'fr') {
  const fallback = lang === 'ar' ? 'معلومة قيد التنظيم.' : lang === 'en' ? 'Insight being organized.' : 'Information en cours d’organisation.';
  if (!value) return fallback;
  let text = String(value).replace(/`/g, '').trim();
  INTERNAL_WORDS.forEach((pattern) => { text = text.replace(pattern, ''); });
  return text.replace(/\s{2,}/g, ' ').replace(/\s+([,.،؛:])/g, '$1').trim() || fallback;
}

function cleanList(items = [], lang = 'fr', limit = 4) {
  return unique(items.map((item) => cleanClientText(item, lang)).filter(Boolean)).slice(0, limit);
}

function sourceItem(id) {
  return (sourceRegistry.sources || []).find((source) => source.id === id);
}

function sourceName(id, lang) {
  const source = sourceItem(id);
  return tr(source?.clientFacingReference, lang, tr(source?.name || source?.sourceName, lang, id.replace(/_/g, ' ')));
}

function sourceRole(id, lang) {
  return tr(SOURCE_ROLES[id], lang, lang === 'ar' ? 'مرجع يدعم هذه المعلومة' : lang === 'fr' ? 'Référence utile pour cette information' : 'Reference supporting this insight');
}

function sourceInsight(id, lang) {
  const source = sourceItem(id);
  return tr(source?.sampleInsight, lang, sourceRole(id, lang));
}

function sourceTrust(id, lang) {
  const source = sourceItem(id);
  const level = source?.trustLevel || 'reference';
  if (level.includes('official')) return lang === 'ar' ? 'رسمي' : lang === 'fr' ? 'Officiel' : 'Official';
  if (level.includes('compilation')) return lang === 'ar' ? 'تجميعي' : lang === 'fr' ? 'Compilation' : 'Compilation';
  return lang === 'ar' ? 'مرجعي' : lang === 'fr' ? 'Référence' : 'Reference';
}


function projectScope(project, lang) {
  const raw = norm(project?.scope || project?.marketScope || project?.targetScope || project?.marketLabel || project?.market || '');
  const isNational = raw.includes('morocco') || raw.includes('maroc') || raw.includes('المغرب') || raw.includes('national') || raw.includes('online');
  if (isNational && lang === 'ar') return 'وطني / أونلاين';
  if (isNational && lang === 'fr') return 'National / en ligne';
  if (isNational) return 'National / online';
  return lang === 'ar' ? 'محلي / جهوي' : lang === 'fr' ? 'Local / régional' : 'Local / regional';
}

function cityRoleLabel(role, lang) {
  const map = {
    metropolitan_hub: { ar: 'قطب حضري واقتصادي', fr: 'Hub métropolitain', en: 'Metropolitan hub' },
    regional_hub: { ar: 'مركز جهوي', fr: 'Hub régional', en: 'Regional hub' },
    provincial_center: { ar: 'مركز إقليمي', fr: 'Centre provincial', en: 'Provincial center' },
    tourism_city: { ar: 'مدينة سياحية/خدماتية', fr: 'Ville touristique/services', en: 'Tourism/services city' },
    industrial_city: { ar: 'مدينة صناعية/لوجستية', fr: 'Ville industrielle/logistique', en: 'Industrial/logistics city' },
    local_service_town: { ar: 'مدينة خدمات محلية', fr: 'Ville de services locaux', en: 'Local services town' }
  };
  return tr(map[role], lang, role ? String(role).replace(/_/g, ' ') : (lang === 'ar' ? 'سياق محلي' : lang === 'fr' ? 'Contexte local' : 'Local context'));
}

function distanceLabel(city, region, lang) {
  const d = city?.distanceFromRegionalHub;
  const hub = tr(d?.hubName || region?.hubCity?.name, lang, city?.nearestEconomicHub || '');
  const km = d?.km;
  if (!hub || km === undefined || km === null) return '';
  if (Number(km) === 0) return lang === 'ar' ? `المدينة هي المركز الجهوي (${hub})` : lang === 'fr' ? `Ville hub régional (${hub})` : `Regional hub city (${hub})`;
  if (lang === 'ar') return `تقريباً ${km} كم من ${hub}`;
  if (lang === 'fr') return `env. ${km} km de ${hub}`;
  return `approx. ${km} km from ${hub}`;
}

function fieldDensityText({ lang, categoryLabel, cityName, regionName, riskLevel }) {
  const high = norm(riskLevel).includes('high') || norm(riskLevel).includes('competition');
  if (lang === 'ar') return high
    ? `مجال ${categoryLabel} في ${cityName || regionName || 'هذا السوق'} يبدو مناسباً لكنه يحتاج تموقعاً واضحاً لأن ضغط المنافسة مرتفع أو قابل للارتفاع.`
    : `كثافة المجال تحتاج اختباراً محلياً قبل الاستثمار الكبير، خصوصاً إذا كان العرض عاماً وغير مختلف.`;
  if (lang === 'fr') return high
    ? `Le domaine ${categoryLabel} à ${cityName || regionName || 'ce marché'} semble porteur mais exige un positionnement clair car la pression concurrentielle est élevée ou peut l’être.`
    : `La densité du domaine doit être validée localement avant un investissement lourd, surtout si l’offre reste générale.`;
  return high
    ? `${categoryLabel} in ${cityName || regionName || 'this market'} can be relevant, but it needs clear positioning because competitive pressure is high or likely to rise.`
    : `Field density should be validated locally before heavy investment, especially if the offer is generic.`;
}

function legalSupportText({ lang, categoryLabel }) {
  if (lang === 'ar') return `قبل الإطلاق، يحتاج ${categoryLabel} إلى تحقق أولي من الاسم التجاري/العلامة، الشكل القانوني المناسب، ومسارات المواكبة المتاحة حالياً في المغرب.`;
  if (lang === 'fr') return `Avant le lancement, ${categoryLabel} doit vérifier le nom/marque, la forme juridique adaptée et les dispositifs d’accompagnement actuellement disponibles au Maroc.`;
  return `Before launch, ${categoryLabel} should verify the name/brand, the right legal form, and currently available support paths in Morocco.`;
}

function decisionText({ lang, fitLabel, projectName, market }) {
  if (lang === 'ar') return `${projectName}: ${fitLabel} في ${market}. القرار الأولي هو اختبار الطلب والتموقع قبل أي توسع أو ميزانية كبيرة.`;
  if (lang === 'fr') return `${projectName} : ${fitLabel} à ${market}. La décision initiale est de tester la demande et le positionnement avant toute expansion ou budget lourd.`;
  return `${projectName}: ${fitLabel} in ${market}. The initial decision is to test demand and positioning before expansion or heavy budget.`;
}


function freshnessLabel(key, lang) {
  const labels = evidenceFreshness?.freshnessLabels || {};
  return tr(labels[key], lang, key === 'review_needed' ? (lang === 'ar' ? 'يحتاج تحققاً' : lang === 'fr' ? 'À vérifier' : 'Verify') : key);
}

function sourceEvidence(id, lang) {
  const source = sourceItem(id);
  const evidence = source?.evidence || {};
  const reviewed = evidence.clientSourceDate || evidence.lastReviewed || sourceRegistry.lastReviewed || evidenceFreshness.lastReviewed;
  const freshness = freshnessLabel(evidence.freshnessLabel || 'review_needed', lang);
  const families = (evidence.claimFamilies || [])
    .map((familyId) => (evidenceFreshness.claimFamilies || []).find((family) => family.id === familyId))
    .filter(Boolean)
    .map((family) => tr(family.label, lang, family.id.replace(/_/g, ' ')))
    .slice(0, 2);
  return { reviewed, freshness, families };
}

function claimLabel(claimType, lang) {
  const labels = CLAIM_LABELS[lang] || CLAIM_LABELS.fr;
  return labels[claimType] || labels.sourceBasis;
}

function sourceClaimType(id, sectionId = 'general') {
  const text = `${id} ${sectionId}`.toLowerCase();
  if (/hcp|population|demographic/.test(text)) return 'demographic';
  if (/datareportal|digital|internet|social/.test(text)) return 'digital';
  if (/ompic|legal|brand|company|formality/.test(text)) return 'legal';
  if (/maroc_pme|tamwil|anapec|support|appui|pacte/.test(text)) return 'support';
  if (/competition|density|maps|field/.test(text)) return 'competition';
  if (/cri|invest|regional|casainvest|micepp|agadir|oriental|meknes|marrakech|tangier/.test(text)) return 'officialContext';
  return 'sourceBasis';
}

function makeSourceCard(id, lang, sectionId = 'general') {
  const ev = sourceEvidence(id, lang);
  const claimType = sourceClaimType(id, sectionId);
  return {
    id,
    sectionId,
    claimType,
    claimLabel: claimLabel(claimType, lang),
    name: cleanClientText(sourceName(id, lang), lang),
    role: cleanClientText(sourceRole(id, lang), lang),
    insight: cleanClientText(sourceInsight(id, lang), lang),
    trust: sourceTrust(id, lang),
    reviewed: ev.reviewed,
    freshness: ev.freshness,
    families: ev.families
  };
}

function compactSourceCards(ids, lang, sectionId, limit = 2) {
  return unique(ids).filter((id) => sourceItem(id)).slice(0, limit).map((id) => makeSourceCard(id, lang, sectionId));
}

function pickAvailable(preferred = [], pool = []) {
  const all = unique([...preferred, ...pool]);
  return all.filter((id) => sourceItem(id));
}

function getCategoryKey(project) {
  const haystack = [project?.category, project?.raw?.category, project?.idea, project?.brief?.category, project?.brief?.subcategory, project?.brief?.niche].join(' ');
  return CATEGORY_ALIASES.find(([, words]) => includesAny(haystack, words))?.[0] || 'agency_service';
}

function getCity(project) {
  const raw = [project?.city, project?.cityLabel, project?.market, project?.marketLabel, project?.raw?.city, project?.brief?.city, project?.brief?.cityLabel].join(' ');
  return (citiesKb.cities || []).find((city) => includesAny(raw, [city.id, tr(city.name, 'fr'), tr(city.name, 'ar'), tr(city.name, 'en'), ...(city.keywords || [])]));
}

function getRegion(project, city) {
  const raw = [project?.region, project?.regionLabel, project?.market, project?.marketLabel, project?.raw?.region, project?.brief?.region, project?.brief?.regionLabel].join(' ');
  const regionId = city?.regionId || project?.region || project?.brief?.region || '';
  return (regionsKb.regions || []).find((region) => region.id === regionId || includesAny(raw, [region.id, tr(region.name, 'fr'), tr(region.name, 'ar'), tr(region.name, 'en'), ...(region.keywords || [])]));
}

function getCategoryProfile(categoryKey) {
  return conceptKb.categoryProfiles?.[categoryKey] || conceptKb.categoryProfiles?.agency_service || {};
}

function getCategoryLabel(categoryKey, lang, project) {
  const sharedKey = categoryKey === 'agency_service' ? 'marketing' : categoryKey === 'restaurant_food' ? 'restaurant' : categoryKey === 'education_training' ? 'education' : categoryKey;
  return categoriesKb.items?.[sharedKey]?.labels?.[lang] || project?.category || tr(conceptKb.liveInsightProfiles?.[categoryKey]?.title, lang, lang === 'ar' ? 'مشروع' : 'Project');
}

function getPlaybook(categoryKey, region) {
  const profile = conceptKb.liveInsightProfiles?.[categoryKey] || {};
  return (region?.id && profile[region.id]) || profile.default || null;
}

function localizedLevel(level, ui) {
  if (level === 'strong_competitive' || level === 'strongFit') return ui.strongCompetitive;
  if (level === 'careful' || level === 'demandValidation') return ui.careful;
  return ui.promising;
}

function fallbackPlaybook(lang) {
  return {
    insight: {
      ar: 'الفكرة قابلة للتطوير إذا تحولت إلى عرض واضح، جمهور أولي محدد، ومسار ثقة قبل أي توسع كبير.',
      fr: 'L’idée peut devenir solide si elle se transforme en offre claire, audience initiale précise et chemin de confiance avant l’expansion.',
      en: 'The idea can become strong if it becomes a clear offer, a specific first audience, and a trust path before expansion.'
    },
    audience: {
      ar: ['أول شريحة تشعر بالمشكل بوضوح', 'عملاء يمكن الوصول إليهم عبر محتوى أو إعلان بسيط', 'أشخاص يحتاجون دليلاً سريعاً قبل التواصل'],
      fr: ['Un premier segment qui ressent le problème', 'Clients atteignables avec contenu ou petite campagne', 'Personnes qui demandent une preuve avant contact'],
      en: ['A first segment that clearly feels the problem', 'Clients reachable through content or a small campaign', 'People who need proof before contacting']
    },
    positioning: {
      ar: 'ابدأ بتموقع بسيط ومفهوم: حل واضح لمشكل محدد، وليس عرضاً عاماً للجميع.',
      fr: 'Commencer avec un positionnement simple : résoudre un problème précis, pas une offre générale pour tout le monde.',
      en: 'Start with a simple position: solve a specific problem, not a general offer for everyone.'
    },
    risks: {
      ar: ['رسالة عامة', 'غياب الدليل', 'عدم اختبار الطلب'],
      fr: ['Message général', 'Manque de preuve', 'Demande non testée'],
      en: ['Generic message', 'No proof', 'Untested demand']
    },
    firstMoves: {
      ar: ['اختبر الوعد مع جمهور صغير', 'جهز دليل ثقة بسيط', 'اجعل التواصل واضحاً من أول شاشة'],
      fr: ['Tester la promesse', 'Préparer une preuve simple', 'Rendre le contact évident'],
      en: ['Test the promise', 'Prepare simple proof', 'Make contact obvious']
    },
    fit: 'promising'
  };
}

function clientSentence(lang, pieces) {
  return pieces.filter(Boolean).join(lang === 'ar' ? '، ' : ', ');
}

function clampScore(value) {
  const n = Number.isFinite(Number(value)) ? Number(value) : 0;
  return Math.max(0, Math.min(100, Math.round(n)));
}

function opportunityLevelScore(level) {
  const key = norm(level);
  if (key.includes('very_high') || key.includes('strong') || key.includes('high')) return 82;
  if (key.includes('medium') || key.includes('promising') || key.includes('moderate')) return 66;
  if (key.includes('low') || key.includes('limited')) return 44;
  return 62;
}

function riskPressureScore(level) {
  const key = norm(level);
  if (key.includes('high') || key.includes('strong')) return 78;
  if (key.includes('medium') || key.includes('moderate')) return 58;
  if (key.includes('low')) return 35;
  return 55;
}

function officialSourceScore(sourceIds = []) {
  const cards = sourceIds.map((id) => sourceItem(id)).filter(Boolean);
  const official = cards.filter((source) => String(source.trustLevel || '').includes('official')).length;
  const institutional = cards.filter((source) => String(source.trustLevel || '').includes('institution') || String(source.trustLevel || '').includes('official')).length;
  return clampScore(42 + official * 13 + institutional * 6 + Math.min(cards.length, 6) * 3);
}

function chartLabel(key, lang) {
  return chartModel.clientLabels?.[lang]?.[key] || chartModel.clientLabels?.fr?.[key] || key;
}


function dataDepthLabel(value, lang, fallback = '') {
  return tr(value, lang, fallback);
}

function officialFactById(id) {
  return (dataDepth.officialFacts || []).find((fact) => fact.id === id);
}

function makeOfficialFact(id, lang) {
  const fact = officialFactById(id);
  if (!fact) return null;
  return {
    id,
    label: dataDepthLabel(fact.label, lang, id),
    value: dataDepthLabel(fact.shortLabel, lang, `${fact.value} ${dataDepthLabel(fact.unit, lang, '')}`),
    note: dataDepthLabel(fact.note, lang, ''),
    sourceIds: fact.sourceIds || [],
    reviewed: fact.reviewed
  };
}

function densityLevelFor(categoryKey, regionId) {
  const signal = dataDepth.categoryMarketSignals?.[categoryKey] || dataDepth.categoryMarketSignals?.agency_service || {};
  return signal.fieldDensityLevelByRegion?.[regionId] || signal.fieldDensityLevelByRegion?.default || 'medium_validate';
}

function localizedDensity(level, lang) {
  const levels = dataDepth.fieldDensityPolicy?.levels || {};
  return dataDepthLabel(levels[level], lang, level);
}

function legalDirectionFor(categoryKey, lang) {
  const legal = dataDepth.legalStartDirections?.[categoryKey] || dataDepth.legalStartDirections?.default;
  return {
    label: dataDepthLabel(legal?.label, lang, lang === 'ar' ? 'تحقق إداري أولي' : lang === 'fr' ? 'Vérification administrative' : 'Initial administrative check'),
    text: cleanClientText(dataDepthLabel(legal?.text, lang, ''), lang),
    sourceIds: legal?.sourceIds || ['cri_invest_platform', 'ompic_creation_company_brand']
  };
}

function categoryStudyFocus(categoryKey, lang) {
  const focus = dataDepth.categoryMarketSignals?.[categoryKey]?.studyFocus;
  return cleanClientText(dataDepthLabel(focus, lang, ''), lang);
}

function factFromMetric(label, value, note, sourceIds = []) {
  if (!label || !value) return null;
  return { label, value, note, sourceIds };
}

function sourceIdsFromFacts(facts = []) {
  return unique(facts.flatMap((fact) => fact?.sourceIds || []));
}

function weighted(values, weights) {
  return clampScore(Object.entries(weights).reduce((total, [key, weight]) => total + (values[key] || 0) * weight, 0));
}

function buildChartPlan({ lang, city, region, categoryKey, sourceIds, fitLabel }) {
  const cityFit = opportunityLevelScore(city?.opportunityLevel);
  const regionFit = opportunityLevelScore(region?.opportunityLevel || region?.marketOpportunityLevel);
  const riskPressure = riskPressureScore(city?.riskLevel || region?.riskLevel);
  const hasDigitalProject = ['agency_service', 'ecommerce', 'education_training'].includes(categoryKey);
  const hasSupportSources = sourceIds.some((id) => /maroc_pme|tamwilcom|anapec|cri|ompic/.test(id));
  const sourceConfidenceScore = officialSourceScore(sourceIds);

  const values = {
    localFitScore: clampScore((cityFit * 0.58) + (regionFit * 0.28) + (hasDigitalProject ? 8 : 4)),
    demandSignalScore: clampScore(cityFit + (city?.marketSignals ? 6 : 0) + (region?.profile ? 4 : 0)),
    digitalRelevanceScore: clampScore(hasDigitalProject ? 84 : 62),
    businessActivitySignalScore: clampScore(regionFit + 6),
    differentiationScore: clampScore(100 - riskPressure + 34),
    competitionPressureScore: clampScore(riskPressure),
    competitionPressureInverse: clampScore(100 - riskPressure),
    supportReadinessScore: clampScore(hasSupportSources ? 72 : 48),
    legalReadinessScore: clampScore(sourceIds.includes('ompic_creation_company_brand') || sourceIds.includes('ompic_brand_company') ? 72 : 55),
    sourceConfidenceScore
  };

  const opportunityDecision = weighted(values, chartModel.defaultScoreWeights?.opportunityDecision || { localFitScore: 1 });
  const marketSignal = weighted(values, chartModel.defaultScoreWeights?.marketSignal || { localFitScore: 1 });
  const legalSupportReadiness = weighted(values, chartModel.defaultScoreWeights?.legalSupportReadiness || { legalReadinessScore: 1 });
  const approx = chartLabel('approximate', lang);

  return {
    modelVersion: chartModel.version,
    visualStatus: 'data_model_ready_ui_pending',
    rule: tr(chartModel.corePrinciple, lang, chartModel.corePrinciple?.en),
    sectionChartMap: chartModel.sectionChartMap,
    charts: {
      marketSignal: {
        type: 'signal_bar',
        score: marketSignal,
        label: chartLabel('marketSignal', lang),
        sourceRequired: true,
        values: [
          { key: 'localFitScore', label: chartLabel('localFitScore', lang), value: values.localFitScore },
          { key: 'demandSignalScore', label: chartLabel('demandSignalScore', lang), value: values.demandSignalScore },
          { key: 'digitalRelevanceScore', label: lang === 'ar' ? 'ملاءمة رقمية' : lang === 'fr' ? 'Pertinence digitale' : 'Digital relevance', value: values.digitalRelevanceScore },
          { key: 'businessActivitySignalScore', label: lang === 'ar' ? 'نشاط اقتصادي' : lang === 'fr' ? 'Activité économique' : 'Business activity', value: values.businessActivitySignalScore }
        ]
      },
      competition: {
        type: 'pressure_meter',
        score: values.competitionPressureScore,
        label: chartLabel('competitionPressureScore', lang),
        approximationLabel: approx,
        sourceRequired: true
      },
      readiness: {
        type: 'checklist_meter',
        score: legalSupportReadiness,
        label: chartLabel('legalSupportReadiness', lang),
        sourceRequired: true,
        values: [
          { key: 'legalReadinessScore', label: chartLabel('legalReadinessScore', lang), value: values.legalReadinessScore },
          { key: 'supportReadinessScore', label: chartLabel('supportReadinessScore', lang), value: values.supportReadinessScore },
          { key: 'sourceConfidenceScore', label: chartLabel('sourceConfidenceScore', lang), value: values.sourceConfidenceScore }
        ]
      },
      opportunityDecision: {
        type: 'donut_gauge',
        score: opportunityDecision,
        label: chartLabel('opportunityDecision', lang),
        supportingLabel: fitLabel,
        sourceRequired: false
      },
      sourceConfidence: {
        type: 'donut_gauge',
        score: sourceConfidenceScore,
        label: chartLabel('sourceConfidenceScore', lang),
        sourceRequired: false
      }
    }
  };
}


export function buildConceptOutput(project, lang = 'fr') {
  const ui = UI[lang] || UI.fr;
  const categoryKey = getCategoryKey(project);
  const categoryProfile = getCategoryProfile(categoryKey);
  const city = getCity(project);
  const region = getRegion(project, city);
  const playbook = getPlaybook(categoryKey, region) || fallbackPlaybook(lang);
  const cityName = tr(city?.name, lang, project?.cityLabel || project?.city || '');
  const regionName = tr(region?.name, lang, project?.regionLabel || project?.region || '');
  const market = project?.marketLabel || [regionName, cityName].filter(Boolean).join(' · ') || project?.market || (lang === 'ar' ? 'المغرب' : lang === 'fr' ? 'Maroc' : 'Morocco');
  const scopeLabel = projectScope(project, lang);
  const hubDistance = distanceLabel(city, region, lang);
  const cityRole = cityRoleLabel(city?.cityRole, lang);
  const projectName = project?.projectName || (lang === 'ar' ? 'المشروع' : lang === 'fr' ? 'Le projet' : 'The project');
  const categoryLabel = getCategoryLabel(categoryKey, lang, project);
  const playbookInsight = cleanClientText(tr(playbook.insight, lang, tr(playbook.insight, 'fr', '')), lang);
  const fitLabel = tr(playbook.fitLabel, lang, localizedLevel(city?.opportunityLevel || playbook.fit, ui));
  const citySignals = cleanList(city?.marketSignals?.[lang] || city?.marketSignals?.fr || [], lang, 4);
  const regionSignal = cleanClientText(tr(region?.profile, lang, ''), lang);
  const audience = cleanList(playbook.audience?.[lang] || playbook.audience || fallbackPlaybook(lang).audience[lang] || [], lang, 4);
  const risks = cleanList(playbook.risks?.[lang] || playbook.risks || fallbackPlaybook(lang).risks[lang] || [], lang, 4);
  const firstMoves = cleanList(playbook.firstMoves?.[lang] || playbook.firstMoves || fallbackPlaybook(lang).firstMoves[lang] || [], lang, 4);
  const positioning = cleanClientText(tr(playbook.positioning, lang, tr(fallbackPlaybook(lang).positioning, lang, '')), lang);
  const rawSourceIds = unique([...(playbook.sources || []), ...(categoryProfile.sourceIds || []), ...(city?.sourceIds || []), ...(region?.sourceIds || [])]);
  const regionalSourceIds = (region?.sourceIds || []).filter((id) => id.includes('region_cri') || id.includes('casainvest') || id.includes('micepp'));
  const sourceIds = unique(rawSourceIds).slice(0, 10);
  const evidence = {
    snapshot: [],
    context: compactSourceCards(pickAvailable(['hcp_morocco_statistics', 'micepp_cri_regions_map', ...regionalSourceIds], sourceIds), lang, 'context', 2),
    marketSignal: compactSourceCards(pickAvailable([...regionalSourceIds, 'cri_invest_platform', 'datareportal_morocco', 'datareportal_morocco_digital'], sourceIds), lang, 'opportunity', 2),
    competition: compactSourceCards(pickAvailable(['ompic_creation_company_brand', 'ompic_brand_company', ...regionalSourceIds], sourceIds), lang, 'risks', 2),
    readiness: compactSourceCards(pickAvailable(['cri_invest_platform', 'ompic_creation_company_brand', 'maroc_pme_pacte_tpme', 'tamwilcom_financing_guarantees'], sourceIds), lang, 'actions', 2),
    validation: compactSourceCards(pickAvailable(['cri_invest_platform', 'maroc_pme_pacte_tpme'], sourceIds), lang, 'actions', 1),
    opportunity: compactSourceCards(pickAvailable([...regionalSourceIds, 'cri_invest_platform', 'datareportal_morocco'], sourceIds), lang, 'opportunity', 2),
    audience: [],
    risks: compactSourceCards(pickAvailable(['ompic_creation_company_brand', 'maroc_pme_pacte_tpme'], sourceIds), lang, 'risks', 2),
    actions: compactSourceCards(pickAvailable(['cri_invest_platform', 'ompic_creation_company_brand', 'maroc_pme_pacte_tpme'], sourceIds), lang, 'actions', 2)
  };
  const usedEvidenceIds = unique(Object.values(evidence).flat().map((source) => source.id));
  const clientBadges = lang === 'ar' ? ['تحليل مخصص', 'مصادر منظمة', 'جاهز للقراءة'] : lang === 'fr' ? ['Analyse personnalisée', 'Sources organisées', 'Lecture client'] : ['Custom insight', 'Organized sources', 'Client-ready'];

  const localPrimary = citySignals[0] || regionSignal || (lang === 'ar' ? 'ابدأ باختبار طلب محلي صغير قبل توسيع الاستثمار.' : lang === 'fr' ? 'Commencer par un test local léger avant d’élargir.' : 'Start with a small local demand test before scaling.');
  const opportunityText = lang === 'ar'
    ? `${projectName} يمكن أن يكون فرصة عملية في ${market} إذا تم تحويله إلى عرض واضح ومختلف. ${playbookInsight}`
    : lang === 'fr'
      ? `${projectName} peut devenir une opportunité concrète à ${market} si l’offre est claire et différenciée. ${playbookInsight}`
      : `${projectName} can become a practical opportunity in ${market} if the offer is clear and differentiated. ${playbookInsight}`;

  const contextText = lang === 'ar'
    ? `الملاءمة في ${market}: ${fitLabel}. ${localPrimary}`
    : lang === 'fr'
      ? `Adéquation à ${market} : ${fitLabel}. ${localPrimary}`
      : `Fit in ${market}: ${fitLabel}. ${localPrimary}`;

  const snapshot = [
    { label: lang === 'ar' ? 'المشروع' : lang === 'fr' ? 'Projet' : 'Project', value: projectName },
    { label: lang === 'ar' ? 'المجال' : lang === 'fr' ? 'Domaine' : 'Field', value: categoryLabel },
    { label: lang === 'ar' ? 'السوق' : lang === 'fr' ? 'Marché' : 'Market', value: market },
    { label: ui.scope, value: scopeLabel }
  ];

  const metrics = [
    { label: ui.marketFit, value: fitLabel, note: ui.notExactFigures },
    { label: lang === 'ar' ? 'دور المدينة' : lang === 'fr' ? 'Rôle de la ville' : 'City role', value: cityRole, note: cityName || regionName || market },
    { label: ui.hubDistance, value: hubDistance || (lang === 'ar' ? 'غير محدد' : lang === 'fr' ? 'Non défini' : 'Not defined'), note: lang === 'ar' ? 'مسافة تقريبية للتوجيه فقط' : lang === 'fr' ? 'Distance indicative uniquement' : 'Approximate orientation only' }
  ];

  const chartPlan = buildChartPlan({ lang, city, region, categoryKey, sourceIds, fitLabel });
  const nationalPopulationFact = makeOfficialFact('morocco_population_rgph_2024', lang);
  const companyCreationFact = makeOfficialFact('morocco_company_creation_2024', lang);
  const densityLevel = densityLevelFor(categoryKey, region?.id);
  const densityLabel = localizedDensity(densityLevel, lang);
  const legalDirection = legalDirectionFor(categoryKey, lang);
  const studyFocus = categoryStudyFocus(categoryKey, lang);

  const contextFacts = [
    factFromMetric(lang === 'ar' ? 'الجهة' : lang === 'fr' ? 'Région' : 'Region', regionName || market, lang === 'ar' ? 'تصنيف جغرافي لتوجيه القراءة الأولى.' : lang === 'fr' ? 'Repère géographique pour la première lecture.' : 'Geographic reference for the first reading.', ['micepp_cri_regions_map']),
    factFromMetric(lang === 'ar' ? 'نوع المدينة' : lang === 'fr' ? 'Rôle local' : 'Local role', cityRole, lang === 'ar' ? 'إشارة نوعية حول وظيفة المدينة داخل الجهة.' : lang === 'fr' ? 'Signal qualitatif sur le rôle de la ville.' : 'Qualitative signal about the city role.', ['hcp_morocco_statistics']),
    nationalPopulationFact
  ].filter(Boolean).slice(0, dataDepth.clientSections?.contextFacts?.maxFacts || 4);

  const marketFacts = [
    companyCreationFact,
    factFromMetric(lang === 'ar' ? 'كثافة المجال' : lang === 'fr' ? 'Densité du domaine' : 'Field density', densityLabel, tr(dataDepth.fieldDensityPolicy?.clientWording, lang, ''), ['ompic_creation_company_brand']),
    factFromMetric(lang === 'ar' ? 'نطاق الدراسة' : lang === 'fr' ? 'Portée de l’étude' : 'Study scope', scopeLabel, lang === 'ar' ? 'يحدد هل القراءة محلية أو وطنية قبل أي استراتيجية.' : lang === 'fr' ? 'Indique si la lecture est locale ou nationale avant toute stratégie.' : 'Defines whether the reading is local or national before any strategy.', [])
  ].filter(Boolean).slice(0, dataDepth.clientSections?.marketFacts?.maxFacts || 4);

  const readinessFacts = [
    factFromMetric(legalDirection.label, lang === 'ar' ? 'تحقق مطلوب' : lang === 'fr' ? 'À vérifier' : 'Verify', legalDirection.text, legalDirection.sourceIds),
    factFromMetric(lang === 'ar' ? 'الاسم والعلامة' : lang === 'fr' ? 'Nom & marque' : 'Name & brand', lang === 'ar' ? 'تحقق أولي' : lang === 'fr' ? 'Vérification initiale' : 'Initial check', lang === 'ar' ? 'يفضل فحص الاسم التجاري أو العلامة قبل بناء الهوية.' : lang === 'fr' ? 'Vérifier le nom commercial ou la marque avant l’identité.' : 'Check the trade name or brand before building identity.', ['ompic_creation_company_brand'])
  ].filter(Boolean).slice(0, dataDepth.clientSections?.readinessFacts?.maxFacts || 3);

  const depthSourceIds = unique([...sourceIdsFromFacts(contextFacts), ...sourceIdsFromFacts(marketFacts), ...sourceIdsFromFacts(readinessFacts)]);
  const sourceCards = pickAvailable(unique([...usedEvidenceIds, ...depthSourceIds]), sourceIds)
    .map((id) => makeSourceCard(id, lang, 'sources'))
    .slice(0, dataDepth.sourceDisplay?.compactFooterMaxSources || 4);

  return {
    informationArchitectureVersion: conceptKb.informationArchitecture?.version || '02G-1',
    status: ui.ready,
    verify: ui.verifying,
    projectName,
    categoryKey,
    categoryLabel,
    market,
    cityName,
    regionName,
    fitLabel,
    scopeLabel,
    hubDistance,
    cityRole,
    snapshot,
    metrics,
    contextFacts,
    marketFacts,
    readinessFacts,
    densityLabel,
    legalDirection,
    studyFocus,
    dataDepthVersion: dataDepth.version,
    opportunityText,
    contextText,
    marketSignalText: studyFocus ? `${opportunityText} ${studyFocus}` : opportunityText,
    fieldDensityText: fieldDensityText({ lang, categoryLabel, cityName, regionName, riskLevel: city?.riskLevel || region?.riskLevel }),
    legalSupportText: legalSupportText({ lang, categoryLabel }),
    initialDecisionText: decisionText({ lang, fitLabel, projectName, market }),
    localSignals: cleanList([citySignals[1], regionSignal].filter(Boolean), lang, 2),
    layoutMode: 'executive-compressed',
    audience,
    positioning,
    risks,
    firstMoves,
    sourceCards,
    evidence,
    chartPlan,
    sourceRule: ui.sourceRule,
    tags: unique([fitLabel, ...clientBadges]).slice(0, 4),
    labels: ui,
    sourceDisplayRule: tr(conceptKb.sourcePlacementRules?.clientCopy, lang, tr(conceptKb.evidenceFreshnessSystem?.clientDisplay, lang, ui.sourceRule))
  };
}
