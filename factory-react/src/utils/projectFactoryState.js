const LANGUAGE_KEYS = ['namaa_lang', 'namaa_language', 'namaa_selected_language', 'namaa_ui_language', 'namaa_project_language'];
export const COMPLETED_KEY = 'namaa_factory_completed_signature';
export const COMPLETED_AT_KEY = 'namaa_factory_completed_at';
export const RESULT_STATE_KEY = 'namaa_project_result_state';
export const RESULT_READY_KEY = 'namaa_project_result_ready';
export const RESULT_SIGNATURE_KEY = 'namaa_project_result_signature';
export const RESULT_COMPLETED_AT_KEY = 'namaa_project_result_completed_at';
export const DASHBOARD_ACTIVE_STAGE_KEY = 'namaa_react_dashboard_active_stage';
export const DASHBOARD_STAGE_SIGNATURE_KEY = 'namaa_react_dashboard_stage_signature';
export const DASHBOARD_OPEN_CONCEPT_KEY = 'namaa_dashboard_open_stage01_once';

export function safeGet(key, fallback = '') {
  try { return localStorage.getItem(key) || fallback; } catch { return fallback; }
}

export function safeSet(key, value = '') {
  try { localStorage.setItem(key, value); } catch {}
}

export function safeJson(key, fallback = {}) {
  try { return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)) || fallback; } catch { return fallback; }
}

export function getGlobalLang() {
  const fromWindow = typeof window !== 'undefined' && window.getNamaaLanguage ? window.getNamaaLanguage() : '';
  const value = fromWindow || LANGUAGE_KEYS.map((key) => safeGet(key, '')).find(Boolean) || 'fr';
  const lang = String(value || 'fr').slice(0, 2).toLowerCase();
  return ['fr', 'ar', 'en'].includes(lang) ? lang : 'fr';
}

export function syncLangAliases(lang) {
  LANGUAGE_KEYS.forEach((key) => safeSet(key, lang));
}

const categoryLabelsByLang = {
  fr: { health:'Santé / Clinique', beauty:'Beauté / Bien-être', food:'Restaurant / Food', retail:'Commerce / E-commerce', services:'Agence / Services', education:'Éducation / Formation', realestate:'Immobilier', tourism:'Tourisme / Hôtellerie', fitness:'Sport / Fitness', craft:'Artisanat / Produit local', tech:'Technologie / SaaS', media:'Média / Contenu', agriculture:'Agriculture / Produit local', delivery:'Transport / Livraison', events:'Événements / Divertissement', homeServices:'Services à domicile' },
  ar: { health:'الصحة / عيادة', beauty:'الجمال / العناية', food:'مطعم / أكل', retail:'تجارة / إلكتروني', services:'وكالة / خدمات', education:'تعليم / تكوين', realestate:'العقار', tourism:'السياحة / الضيافة', fitness:'رياضة / Fitness', craft:'صناعة تقليدية / منتج محلي', tech:'تكنولوجيا / SaaS', media:'إعلام / محتوى', agriculture:'فلاحة / منتج محلي', delivery:'نقل / توصيل', events:'فعاليات / ترفيه', homeServices:'خدمات منزلية' },
  en: { health:'Health / Clinic', beauty:'Beauty / Wellness', food:'Restaurant / Food', retail:'Retail / E-commerce', services:'Agency / Services', education:'Education / Training', realestate:'Real Estate', tourism:'Tourism / Hospitality', fitness:'Sports / Fitness', craft:'Craft / Local Product', tech:'Technology / SaaS', media:'Media / Content', agriculture:'Agriculture / Local Product', delivery:'Transport / Delivery', events:'Events / Entertainment', homeServices:'Home Services' }
};

const languageLabelsByLang = {
  fr: { fr:'Français', ar:'Arabe', en:'Anglais' },
  ar: { fr:'الفرنسية', ar:'العربية', en:'الإنجليزية' },
  en: { fr:'French', ar:'Arabic', en:'English' }
};

export function readBrief() {
  const stored = safeJson('namaa_project_brief', {});
  const lang = stored.outputLang || stored.language || getGlobalLang();
  return {
    ...stored,
    projectName: stored.projectName || safeGet('namaa_project_name', 'Namaa Project'),
    category: stored.category || safeGet('namaa_project_category', ''),
    subcategory: stored.subcategory || safeGet('namaa_project_subcategory', ''),
    niche: stored.niche || safeGet('namaa_project_niche', ''),
    market: stored.market || safeGet('namaa_project_market', 'morocco'),
    region: stored.region || safeGet('namaa_project_region', ''),
    regionLabel: stored.regionLabel || safeGet('namaa_project_region_label', ''),
    city: stored.city || safeGet('namaa_project_city', ''),
    cityLabel: stored.cityLabel || safeGet('namaa_project_city_label', ''),
    marketLabel: stored.marketLabel || safeGet('namaa_project_market_label', ''),
    idea: stored.idea || safeGet('namaa_project_idea', ''),
    language: ['fr','ar','en'].includes(String(lang || '').slice(0,2)) ? String(lang).slice(0,2) : 'fr',
    outputLang: ['fr','ar','en'].includes(String(lang || '').slice(0,2)) ? String(lang).slice(0,2) : 'fr'
  };
}

export function signatureForBrief(brief) {
  return [
    brief.projectName || '',
    brief.category || '',
    brief.subcategory || '',
    brief.niche || '',
    brief.market || '',
    brief.region || '',
    brief.city || '',
    brief.language || brief.outputLang || '',
    brief.idea || ''
  ].join('|').toLowerCase().trim();
}

export function isFactoryCompleted(brief) {
  const signature = signatureForBrief(brief);
  const state = safeJson(RESULT_STATE_KEY, {});
  return Boolean(signature) && (
    safeGet(COMPLETED_KEY) === signature ||
    safeGet(RESULT_SIGNATURE_KEY) === signature ||
    (state && state.status === 'ready' && state.signature === signature)
  );
}

export function normalizeForDashboard(brief) {
  const lang = brief.outputLang || brief.language || 'fr';
  const categories = categoryLabelsByLang[lang] || categoryLabelsByLang.fr;
  const category = brief.categoryLabel || categories[brief.category] || brief.category || (lang === 'ar' ? 'مشروع' : lang === 'en' ? 'Project' : 'Projet');
  const marketDisplay = brief.marketLabel || (brief.cityLabel && brief.regionLabel ? `${brief.regionLabel} · ${brief.cityLabel}` : '') ||
    (brief.cityLabel || brief.city || (brief.market === 'morocco' ? (lang === 'ar' ? 'المغرب' : lang === 'en' ? 'Morocco' : 'Maroc') : (lang === 'ar' ? 'مدينة محددة' : lang === 'en' ? 'Specific city' : 'Ville spécifique')));
  return {
    projectName: brief.projectName || brief.name || 'Namaa Project',
    projectField: category,
    marketDisplay,
    language: (languageLabelsByLang[lang] || languageLabelsByLang.fr)[lang] || 'Français',
    description: brief.idea || '',
    category: brief.category || '',
    categoryLabel: brief.categoryLabel || '',
    subcategory: brief.subcategory || '',
    subcategoryLabel: brief.subcategoryLabel || '',
    niche: brief.niche || '',
    nicheLabel: brief.nicheLabel || '',
    market: brief.market || '',
    marketScope: brief.marketScope || '',
    region: brief.region || '',
    regionLabel: brief.regionLabel || '',
    city: brief.city || '',
    cityLabel: brief.cityLabel || '',
    marketLabel: brief.marketLabel || marketDisplay,
    rawLanguage: lang,
    outputLang: lang,
    schemaVersion: brief.schemaVersion || '',
    source: brief.source || ''
  };
}

export function markFactoryCompleted(brief) {
  const fullBrief = { ...readBrief(), ...(brief || {}) };
  const signature = signatureForBrief(fullBrief);
  const completedAt = new Date().toISOString();
  const result = normalizeForDashboard(fullBrief);
  safeSet(COMPLETED_KEY, signature);
  safeSet(COMPLETED_AT_KEY, String(Date.now()));
  safeSet(RESULT_READY_KEY, 'true');
  safeSet(RESULT_SIGNATURE_KEY, signature);
  safeSet(RESULT_COMPLETED_AT_KEY, completedAt);
  safeSet(DASHBOARD_ACTIVE_STAGE_KEY, 'concept');
  safeSet(DASHBOARD_STAGE_SIGNATURE_KEY, signature);
  try { sessionStorage.setItem(DASHBOARD_OPEN_CONCEPT_KEY, '1'); } catch {}
  safeSet(RESULT_STATE_KEY, JSON.stringify({ status: 'ready', signature, completedAt, result, brief: fullBrief, dashboardDefaultStage: 'concept' }));
}

export function prepareDashboardEntry() {
  const brief = readBrief();
  const signature = signatureForBrief(brief);
  safeSet(DASHBOARD_ACTIVE_STAGE_KEY, 'concept');
  if (signature) safeSet(DASHBOARD_STAGE_SIGNATURE_KEY, signature);
  try { sessionStorage.setItem(DASHBOARD_OPEN_CONCEPT_KEY, '1'); } catch {}
}
