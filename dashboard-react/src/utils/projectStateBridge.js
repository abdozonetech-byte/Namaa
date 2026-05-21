const STORAGE_KEYS = {
  brief: 'namaa_project_brief',
  resultState: 'namaa_project_result_state',
  legacyPremium: 'namaaPremiumProject',
  lang: 'namaa_lang',
  selectedLanguage: 'namaa_selected_language',
  language: 'namaa_language',
  uiLanguage: 'namaa_ui_language',
  projectLanguage: 'namaa_project_language',
  projectName: 'namaa_project_name',
  projectCategory: 'namaa_project_category',
  projectSubcategory: 'namaa_project_subcategory',
  projectNiche: 'namaa_project_niche',
  projectMarket: 'namaa_project_market',
  projectCity: 'namaa_project_city',
  projectRegion: 'namaa_project_region',
  projectRegionLabel: 'namaa_project_region_label',
  projectCityLabel: 'namaa_project_city_label',
  projectMarketLabel: 'namaa_project_market_label',
  projectIdea: 'namaa_project_idea',
  resultReady: 'namaa_project_result_ready',
  resultCompletedAt: 'namaa_project_result_completed_at',
  dashboardLastOpened: 'namaa_react_dashboard_last_opened',
  dashboardActiveStage: 'namaa_react_dashboard_active_stage',
  dashboardOpenConceptOnce: 'namaa_dashboard_open_stage01_once'
};

const CATEGORY_LABELS = {
  fr: {
    doctor: 'Médecin / Santé', clinic: 'Clinique', beauty: 'Beauté / Esthétique', wellness: 'Beauté / Bien-être', beautywellness: 'Beauté / Bien-être',
    marketing: 'Agence marketing', ecommerce: 'E-commerce', restaurant: 'Restaurant / Food', food: 'Restaurant / Food', education: 'Éducation',
    realestate: 'Immobilier', development: 'Développement', project: 'Projet'
  },
  ar: {
    doctor: 'طبيب / صحة', clinic: 'عيادة', beauty: 'تجميل / جمالية', wellness: 'الجمال / العناية', beautywellness: 'الجمال / العناية',
    marketing: 'وكالة تسويق', ecommerce: 'تجارة إلكترونية', restaurant: 'مطعم / أكل', food: 'مطعم / أكل', education: 'تعليم',
    realestate: 'عقار', development: 'تطوير', project: 'مشروع'
  },
  en: {
    doctor: 'Doctor / Health', clinic: 'Clinic', beauty: 'Beauty / Aesthetic', wellness: 'Beauty / Wellness', beautywellness: 'Beauty / Wellness',
    marketing: 'Marketing agency', ecommerce: 'E-commerce', restaurant: 'Restaurant / Food', food: 'Restaurant / Food', education: 'Education',
    realestate: 'Real estate', development: 'Development', project: 'Project'
  }
};

const CATEGORY_ALIASES = {
  'beaute / bien-etre': 'beautywellness', 'beauté / bien-être': 'beautywellness', 'الجمال / العناية': 'beautywellness', 'beauty / wellness': 'beautywellness',
  'beaute / esthetique': 'beauty', 'beauté / esthétique': 'beauty', 'تجميل / جمالية': 'beauty', 'beauty / aesthetic': 'beauty',
  'restaurant / food': 'restaurant', 'مطعم / أكل': 'restaurant', 'restaurant': 'restaurant', 'food': 'food',
  'medecin / sante': 'doctor', 'médecin / santé': 'doctor', 'doctor / health': 'doctor', 'طبيب / صحة': 'doctor',
  'agence marketing': 'marketing', 'marketing agency': 'marketing', 'وكالة تسويق': 'marketing',
  'e-commerce': 'ecommerce', 'تجارة إلكترونية': 'ecommerce',
  'education': 'education', 'éducation': 'education', 'تعليم': 'education',
  'immobilier': 'realestate', 'real estate': 'realestate', 'عقار': 'realestate',
  'developpement': 'development', 'développement': 'development', 'development': 'development', 'تطوير': 'development'
};

const MARKET_LABELS = {
  fr: { morocco: 'Maroc', city: 'Ville spécifique' },
  ar: { morocco: 'المغرب', city: 'مدينة محددة' },
  en: { morocco: 'Morocco', city: 'Specific city' }
};

const LANGUAGE_LABELS = {
  fr: { fr: 'Français', ar: 'Arabe', en: 'Anglais' },
  ar: { fr: 'الفرنسية', ar: 'العربية', en: 'الإنجليزية' },
  en: { fr: 'French', ar: 'Arabic', en: 'English' }
};

const isBrowser = () => typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';

export const normalizeLang = (value) => {
  const lang = String(value || '').slice(0, 2).toLowerCase();
  return ['fr', 'ar', 'en'].includes(lang) ? lang : 'fr';
};

export const safeJsonParse = (value, fallback = {}) => {
  try {
    if (!value) return fallback;
    const parsed = JSON.parse(value);
    return parsed && typeof parsed === 'object' ? parsed : fallback;
  } catch {
    return fallback;
  }
};

const getItem = (key, fallback = '') => {
  if (!isBrowser()) return fallback;
  try { return window.localStorage.getItem(key) || fallback; } catch { return fallback; }
};

const getJson = (key, fallback = {}) => safeJsonParse(getItem(key, ''), fallback);

const getGlobalLanguage = () => normalizeLang(
  getItem(STORAGE_KEYS.projectLanguage, '') ||
  getItem(STORAGE_KEYS.lang, '') ||
  getItem(STORAGE_KEYS.selectedLanguage, '') ||
  getItem(STORAGE_KEYS.language, '') ||
  getItem(STORAGE_KEYS.uiLanguage, '') ||
  (isBrowser() && window.getNamaaLanguage?.()) ||
  'fr'
);

const getOutputLanguage = (brief = {}, result = {}) => normalizeLang(
  brief?.outputLang ||
  brief?.languageCode ||
  brief?.rawLanguage ||
  brief?.language ||
  result?.rawLanguage ||
  result?.languageCode ||
  getItem(STORAGE_KEYS.projectLanguage, '') ||
  getGlobalLanguage()
);

const makeProjectSignature = () => {
  const resultState = getJson(STORAGE_KEYS.resultState, {});
  if (resultState?.signature) return String(resultState.signature);
  const brief = getJson(STORAGE_KEYS.brief, {});
  return [brief.projectName || getItem(STORAGE_KEYS.projectName, ''), brief.category || getItem(STORAGE_KEYS.projectCategory, ''), brief.market || getItem(STORAGE_KEYS.projectMarket, ''), brief.region || getItem(STORAGE_KEYS.projectRegion, ''), brief.city || getItem(STORAGE_KEYS.projectCity, ''), brief.language || brief.outputLang || getItem(STORAGE_KEYS.projectLanguage, '')].join('|').toLowerCase();
};

const normalizeTextKey = (value) => String(value || '')
  .trim()
  .toLowerCase()
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '');

const labelFromMap = (map, key, lang, fallback = '', aliases = {}) => {
  const raw = String(key || '').trim();
  if (!raw) return fallback;
  const aliasKey = aliases[normalizeTextKey(raw)] || raw;
  return map?.[lang]?.[aliasKey] || map?.fr?.[aliasKey] || raw;
};

const normalizeProjectName = (brief, result) => (
  result?.projectName || result?.name || brief?.projectName || brief?.name || getItem(STORAGE_KEYS.projectName, '') || 'Namaa Project'
);

const normalizeCategory = (brief, result, lang) => {
  const raw = result?.category || result?.projectCategory || brief?.category || brief?.projectCategory || getItem(STORAGE_KEYS.projectCategory, '');
  return labelFromMap(CATEGORY_LABELS, raw || result?.projectField || brief?.projectField, lang, lang === 'ar' ? 'مشروع' : lang === 'en' ? 'Project' : 'Projet', CATEGORY_ALIASES);
};

const normalizeMarket = (brief, result, lang) => {
  const city = result?.cityLabel || brief?.cityLabel || result?.city || result?.marketCity || brief?.city || brief?.marketCity || getItem(STORAGE_KEYS.projectCityLabel, '') || getItem(STORAGE_KEYS.projectCity, '');
  const region = result?.regionLabel || brief?.regionLabel || result?.region || brief?.region || getItem(STORAGE_KEYS.projectRegionLabel, '') || getItem(STORAGE_KEYS.projectRegion, '');
  const marketLabel = result?.marketLabel || brief?.marketLabel || getItem(STORAGE_KEYS.projectMarketLabel, '');
  const marketKey = result?.market || brief?.market || getItem(STORAGE_KEYS.projectMarket, 'morocco');
  if (marketLabel) return marketLabel;
  if (city && String(city).toLowerCase() !== 'morocco') return region ? `${region} · ${city}` : city;
  return labelFromMap(MARKET_LABELS, marketKey, lang, MARKET_LABELS[lang]?.morocco || 'Morocco');
};

const normalizeLanguageLabel = (brief, result, lang) => {
  const raw = normalizeLang(brief?.outputLang || brief?.languageCode || brief?.rawLanguage || brief?.language || result?.rawLanguage || result?.languageCode || getItem(STORAGE_KEYS.projectLanguage, lang));
  return labelFromMap(LANGUAGE_LABELS, raw, lang, raw.toUpperCase());
};

export function readNamaaProjectState() {
  const resultState = getJson(STORAGE_KEYS.resultState, {});
  const readyResult = resultState?.status === 'ready' && resultState?.result ? resultState.result : {};
  const legacyPremium = getJson(STORAGE_KEYS.legacyPremium, {});
  const briefFromState = resultState?.brief && typeof resultState.brief === 'object' ? resultState.brief : {};
  const storedBrief = getJson(STORAGE_KEYS.brief, {});
  const brief = { ...storedBrief, ...briefFromState };
  const result = Object.keys(readyResult).length ? readyResult : legacyPremium;

  const lang = getOutputLanguage(brief, result);

  const projectName = normalizeProjectName(brief, result);
  const category = normalizeCategory(brief, result, lang);
  const market = normalizeMarket(brief, result, lang);
  const languageLabel = normalizeLanguageLabel(brief, result, lang);
  const idea = brief?.idea || result?.description || getItem(STORAGE_KEYS.projectIdea, '');
  const completedAt = resultState?.completedAt || getItem(STORAGE_KEYS.resultCompletedAt, '');
  const region = brief?.region || result?.region || getItem(STORAGE_KEYS.projectRegion, '');
  const regionLabel = brief?.regionLabel || result?.regionLabel || getItem(STORAGE_KEYS.projectRegionLabel, '');
  const city = brief?.city || result?.city || getItem(STORAGE_KEYS.projectCity, '');
  const cityLabel = brief?.cityLabel || result?.cityLabel || getItem(STORAGE_KEYS.projectCityLabel, '') || city;
  const marketLabel = brief?.marketLabel || result?.marketLabel || getItem(STORAGE_KEYS.projectMarketLabel, '');
  const status = resultState?.status || (getItem(STORAGE_KEYS.resultReady, '') === 'true' ? 'ready' : 'draft');

  return {
    lang,
    dir: lang === 'ar' ? 'rtl' : 'ltr',
    brief,
    result,
    resultState,
    projectName,
    category,
    market,
    languageLabel,
    idea,
    region,
    regionLabel,
    city,
    cityLabel,
    marketLabel,
    status,
    isReady: status === 'ready',
    completedAt,
    raw: {
      category: brief?.category || result?.category || getItem(STORAGE_KEYS.projectCategory, ''),
      market: brief?.market || result?.market || getItem(STORAGE_KEYS.projectMarket, ''),
      region,
      regionLabel,
      city,
      cityLabel,
      marketLabel,
      language: lang
    }
  };
}

export function markReactDashboardOpened() {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(STORAGE_KEYS.dashboardLastOpened, new Date().toISOString());
  } catch {}
}

export function readSavedActiveStage(fallback = 'concept') {
  const allowed = new Set(['overview', 'concept', 'brand', 'website', 'marketing', 'creative']);
  const signature = makeProjectSignature();
  const signatureKey = 'namaa_react_dashboard_stage_signature';
  const previousSignature = getItem(signatureKey, '');
  const forceConceptOnce = (() => {
    try { return window.sessionStorage.getItem(STORAGE_KEYS.dashboardOpenConceptOnce) === '1'; } catch { return false; }
  })();

  // Coming from the Factory should always open Stage 01, because it is the
  // first real generated result and the main validation screen for the user.
  if (forceConceptOnce) {
    try {
      window.sessionStorage.removeItem(STORAGE_KEYS.dashboardOpenConceptOnce);
      if (signature) window.localStorage.setItem(signatureKey, signature);
      window.localStorage.setItem(STORAGE_KEYS.dashboardActiveStage, 'concept');
    } catch {}
    return 'concept';
  }

  // A new generated project should open directly on Stage 01 so stale stored
  // stages such as overview or creative cannot hijack the first dashboard view.
  if (signature && signature !== previousSignature) {
    try {
      window.localStorage.setItem(signatureKey, signature);
      window.localStorage.setItem(STORAGE_KEYS.dashboardActiveStage, 'concept');
    } catch {}
    return 'concept';
  }

  const stage = getItem(STORAGE_KEYS.dashboardActiveStage, fallback);
  // Stage 01 is now the first real generated result. Avoid reopening the
  // generic overview from stale localStorage when the user is validating output.
  if ((stage === 'overview' || stage === 'creative') && fallback === 'concept') return 'concept';
  return allowed.has(stage) ? stage : fallback;
}

export function saveActiveStage(stageId) {
  if (!isBrowser() || !stageId) return;
  try { window.localStorage.setItem(STORAGE_KEYS.dashboardActiveStage, stageId); } catch {}
}

export function subscribeToProjectState(callback) {
  if (!isBrowser()) return () => {};
  const handler = (event) => {
    if (!event.key || Object.values(STORAGE_KEYS).includes(event.key)) callback(readNamaaProjectState());
  };
  const customHandler = () => callback(readNamaaProjectState());
  window.addEventListener('storage', handler);
  window.addEventListener('namaa:project-state-updated', customHandler);
  window.addEventListener('namaa:language-changed', customHandler);
  return () => {
    window.removeEventListener('storage', handler);
    window.removeEventListener('namaa:project-state-updated', customHandler);
    window.removeEventListener('namaa:language-changed', customHandler);
  };
}

export { STORAGE_KEYS };
