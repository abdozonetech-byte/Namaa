(function () {
  'use strict';

  const BASE = 'assets/data/namaa-kb/';
  const CACHE_KEY = 'namaa_offline_kb_cache_v2';
  const VALID_LANGS = ['ar', 'fr', 'en'];
  const state = { ready: false, loading: null, manifest: null, stages: {}, shared: {}, sources: {}, sourceMaps: {}, geo: {}, error: null };

  function normalizeLang(lang) {
    const value = String(lang || '').slice(0, 2).toLowerCase();
    return VALID_LANGS.includes(value) ? value : 'fr';
  }

  function pick(value, lang) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return value;
    return value[lang] || value.fr || value.en || value.ar || '';
  }

  function safeText(value, lang) {
    const selected = pick(value, lang);
    return typeof selected === 'string' ? selected : String(selected || '');
  }

  function getBriefSearchText(brief) {
    return [brief?.projectName, brief?.category, brief?.categoryLabel, brief?.projectField, brief?.market, brief?.marketLabel, brief?.region, brief?.regionLabel, brief?.regionName, brief?.city, brief?.cityLabel, brief?.idea, brief?.description]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
  }

  function localizeCard(card, lang) {
    return {
      id: card.id || '',
      title: safeText(card.title, lang),
      status: safeText(card.status, lang),
      insight: safeText(card.insight, lang),
      points: Array.isArray(card.points?.[lang]) ? card.points[lang] : Array.isArray(card.points) ? card.points : [],
      sourceIds: Array.isArray(card.sourceIds) ? card.sourceIds : []
    };
  }


  function getLangText(map, lang, fallback) {
    if (map && typeof map === 'object' && !Array.isArray(map)) return map[lang] || map.fr || map.en || map.ar || fallback || '';
    return String(map || fallback || '');
  }

  function makeCard(id, title, status, insight, points, sourceIds, lang) {
    return {
      id,
      title: getLangText(title, lang),
      status: getLangText(status, lang),
      insight: getLangText(insight, lang),
      points: Array.isArray(points?.[lang]) ? points[lang] : Array.isArray(points) ? points : [],
      sourceIds: Array.isArray(sourceIds) ? sourceIds : []
    };
  }

  function detectCategoryProfile(stage, brief) {
    const search = getBriefSearchText(brief || {});
    let best = null;
    Object.entries(stage?.categoryProfiles || {}).forEach(([id, profile]) => {
      let score = 0;
      (profile.keywords || []).forEach(keyword => {
        if (search.includes(String(keyword).toLowerCase())) score += 10;
      });
      const direct = normalizeToken([brief?.category, brief?.categoryLabel, brief?.subcategory, brief?.subcategoryLabel, brief?.niche, brief?.nicheLabel].filter(Boolean).join(' '));
      (profile.keywords || []).forEach(keyword => {
        if (direct && direct.includes(normalizeToken(keyword))) score += 18;
      });
      if (!best || score > best.score) best = { id, profile, score };
    });
    return best && best.score > 0 ? best : null;
  }

  function tagScore(projectTags, signalTags) {
    const normalize = value => normalizeToken(value).replace(/\s+/g, '_');
    const a = new Set((projectTags || []).map(normalize).filter(Boolean));
    let score = 0;
    (signalTags || []).forEach(tag => {
      const t = normalize(tag);
      if (!t) return;
      if (a.has(t)) score += 2;
      a.forEach(x => {
        if (x.includes(t) || t.includes(x)) score += 1;
      });
    });
    return score;
  }

  function locationStatus(level, lang) {
    const map = {
      strongFit: { ar: 'ملاءمة قوية', fr: 'Bon signal local', en: 'Strong local fit' },
      promisingValidate: { ar: 'واعد مع اختبار', fr: 'Prometteur à valider', en: 'Promising, validate' },
      highCompetition: { ar: 'منافسة قوية', fr: 'Concurrence élevée', en: 'High competition' },
      demandValidation: { ar: 'يحتاج اختبار الطلب', fr: 'Demande à tester', en: 'Demand to validate' },
      seasonalityRisk: { ar: 'انتبه للموسمية', fr: 'Attention saisonnalité', en: 'Watch seasonality' },
      careful: { ar: 'بحذر', fr: 'À valider', en: 'Validate carefully' },
      onlineNational: { ar: 'وطني/أونلاين', fr: 'National / en ligne', en: 'National / online' }
    };
    return getLangText(map[level] || map.promisingValidate, lang);
  }

  function buildLocationCards(stage, lang, brief) {
    const region = getRegionalSignals(lang, brief || {});
    const city = getCitySignals(lang, brief || {});
    const category = detectCategoryProfile(stage, brief || {});
    const cards = [];
    const isNational = normalizeToken([brief?.market, brief?.region, brief?.city, brief?.marketLabel, brief?.regionLabel, brief?.cityLabel].filter(Boolean).join(' ')).includes('morocco') || normalizeToken([brief?.marketLabel, brief?.regionLabel, brief?.cityLabel].filter(Boolean).join(' ')).includes('maroc') || normalizeToken([brief?.marketLabel, brief?.regionLabel, brief?.cityLabel].filter(Boolean).join(' ')).includes('المغرب');

    if (city) {
      const scoreBest = tagScore(category?.profile?.mainSignals || [], city.bestFitProjectTags || []);
      const scoreCareful = tagScore(category?.profile?.mainSignals || [], city.carefulProjectTags || []);
      const statusKey = scoreCareful > scoreBest ? 'careful' : city.riskLevel === 'highCompetition' ? 'highCompetition' : city.opportunityLevel || 'promisingValidate';
      cards.push(makeCard(
        'stage01_local_fit',
        { ar: 'ملاءمة المدينة', fr: 'Fit local', en: 'Local fit' },
        { ar: locationStatus(statusKey, 'ar'), fr: locationStatus(statusKey, 'fr'), en: locationStatus(statusKey, 'en') },
        {
          ar: `المشروع مرتبط بـ ${city.name}. استعمل قراءة المدينة كإشارة أولية، ثم اختبر الطلب قبل الاستثمار الكبير.`,
          fr: `Le projet est rattaché à ${city.name}. Utiliser la lecture locale comme signal initial, puis tester la demande avant un investissement lourd.`,
          en: `The project is linked to ${city.name}. Use the city profile as an early signal, then validate demand before heavy investment.`
        },
        {
          ar: [(city.marketSignals || [])[0] || 'إشارة محلية تحتاج تحقق عملي.', `أقرب قطب اقتصادي: ${city.nearestEconomicHub || city.regionName || ''}`].filter(Boolean),
          fr: [(city.marketSignals || [])[0] || 'Signal local à valider.', `Hub économique proche : ${city.nearestEconomicHub || city.regionName || ''}`].filter(Boolean),
          en: [(city.marketSignals || [])[0] || 'Local signal to validate.', `Nearest economic hub: ${city.nearestEconomicHub || city.regionName || ''}`].filter(Boolean)
        },
        city.sourceIds || [],
        lang
      ));
    }

    if (region) {
      cards.push(makeCard(
        'stage01_regional_opportunity',
        { ar: 'فرصة الجهة', fr: 'Opportunité régionale', en: 'Regional opportunity' },
        { ar: 'سياق جهوي', fr: 'Contexte régional', en: 'Regional context' },
        {
          ar: `${region.name}: ${region.profile}`,
          fr: `${region.name} : ${region.profile}`,
          en: `${region.name}: ${region.profile}`
        },
        {
          ar: [`مجالات مناسبة: ${(region.bestFitProjectTags || []).slice(0, 3).join(', ')}`, 'أي دعم جهوي يحتاج تحقق مباشر من CRI.'],
          fr: [`Axes favorables : ${(region.bestFitProjectTags || []).slice(0, 3).join(', ')}`, 'Tout appui régional doit être vérifié via le CRI.'],
          en: [`Best-fit areas: ${(region.bestFitProjectTags || []).slice(0, 3).join(', ')}`, 'Any regional support should be verified through the CRI.']
        },
        region.sourceIds || [],
        lang
      ));
    } else if (isNational) {
      const national = state.geo?.regions?.nationalSupportLayer || {};
      cards.push(makeCard(
        'stage01_national_market_scope',
        { ar: 'نطاق وطني', fr: 'Portée nationale', en: 'National scope' },
        { ar: 'أونلاين/المغرب كامل', fr: 'En ligne / Maroc', en: 'Online / Morocco' },
        {
          ar: 'إذا كان المشروع يستهدف المغرب كاملاً، فالأولوية هي عرض واضح وقنوات رقمية قابلة للقياس بدل حصره في مدينة واحدة.',
          fr: 'Si le projet cible tout le Maroc, la priorité est une offre claire et des canaux digitaux mesurables, pas une seule ville.',
          en: 'If the project targets all Morocco, prioritize a clear offer and measurable digital channels rather than one city only.'
        },
        {
          ar: ['اعتمد مصادر وطنية للتحقق.', 'اختبر الطلب حسب المدن لاحقاً.'],
          fr: ['S’appuyer sur les sources nationales.', 'Tester ensuite par ville.'],
          en: ['Use national sources for verification.', 'Test demand by city later.']
        },
        national.sourceIds || [],
        lang
      ));
    }

    const sourceIds = [];
    if (city?.sourceIds) sourceIds.push(...city.sourceIds);
    if (region?.sourceIds) sourceIds.push(...region.sourceIds);
    if (sourceIds.length) {
      cards.push(makeCard(
        'stage01_source_basis',
        { ar: 'أساس المراجع', fr: 'Base de sources', en: 'Source basis' },
        { ar: 'مرجعي', fr: 'Référencé', en: 'Referenced' },
        {
          ar: 'أي معلومة عن الدعم، التمويل، الأهلية، أو الأرقام يجب أن تبقى مرتبطة بالمصادر وتحتاج تحقق مباشر عند التفاصيل.',
          fr: 'Toute information sur appui, financement, éligibilité ou chiffres doit rester liée aux sources et être vérifiée en détail.',
          en: 'Support, funding, eligibility, or numeric claims must stay source-aware and be checked live for details.'
        },
        {
          ar: ['مصادر وطنية + CRI الجهة.', 'لا أرقام دقيقة بدون تحقق.'],
          fr: ['Sources nationales + CRI régional.', 'Pas de chiffres exacts sans vérification.'],
          en: ['National sources + regional CRI.', 'No exact figures without verification.']
        },
        Array.from(new Set(sourceIds)).slice(0, 8),
        lang
      ));
    }
    return cards;
  }

  function selectConceptCards(stage, lang, brief) {
    const cards = Array.isArray(stage?.knowledgeCards) ? stage.knowledgeCards : [];
    const locationCards = buildLocationCards(stage, lang, brief || {});
    if (!cards.length) return locationCards.slice(0, 4);
    const search = getBriefSearchText(brief || {});
    const recommended = new Set();
    Object.values(stage.categoryProfiles || {}).forEach(profile => {
      const matched = (profile.keywords || []).some(keyword => search.includes(String(keyword).toLowerCase()));
      if (matched) (profile.recommendedCards || []).forEach(id => recommended.add(id));
    });
    const scored = cards.map(card => {
      let score = Number(card.priority || 0);
      if (recommended.has(card.id)) score += 60;
      (card.matchKeywords || []).forEach(keyword => {
        if (search.includes(String(keyword).toLowerCase())) score += 8;
      });
      if (card.id === 'concept_core_offer') score += 120;
      return { card, score };
    }).sort((a, b) => b.score - a.score);
    const selected = [];
    const used = new Set();
    scored.forEach(item => {
      if (selected.length >= 2 || used.has(item.card.id)) return;
      selected.push(localizeCard(item.card, lang));
      used.add(item.card.id);
    });
    locationCards.forEach(card => {
      if (selected.length >= 4 || used.has(card.id)) return;
      selected.push(card);
      used.add(card.id);
    });
    scored.forEach(item => {
      if (selected.length >= 4 || used.has(item.card.id)) return;
      selected.push(localizeCard(item.card, lang));
      used.add(item.card.id);
    });
    return selected;
  }


  function normalizeToken(value) {
    return String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\u0600-\u06ff]+/g, ' ').trim();
  }

  function getRegionalSignals(lang, brief) {
    const regions = Array.isArray(state.geo?.regions?.regions) ? state.geo.regions.regions : [];
    const search = normalizeToken(getBriefSearchText(brief || {}));
    const selected = regions.find(region => {
      const tokens = [region.id, safeText(region.name, lang), ...(region.keywords || []), ...(region.mainCities || [])].map(normalizeToken);
      return tokens.some(token => token && search.includes(token));
    });
    if (!selected) return null;
    return {
      id: selected.id,
      name: safeText(selected.name, lang),
      profile: safeText(selected.profile, lang),
      mainCities: selected.mainCities || [],
      bestFitProjectTags: selected.bestFitProjectTags || [],
      carefulProjectTags: selected.carefulProjectTags || [],
      sourceIds: selected.sourceIds || [],
      scoringLegend: state.geo?.regions?.regionScoringLegend || {}
    };
  }

  function getCitySignals(lang, brief) {
    const cities = Array.isArray(state.geo?.cities?.cities) ? state.geo.cities.cities : [];
    const search = normalizeToken(getBriefSearchText(brief || {}));
    const selected = cities.find(city => {
      const tokens = [city.id, safeText(city.name, lang), city.provinceOrPrefecture, city.regionName, ...(city.keywords || [])].map(normalizeToken);
      return tokens.some(token => token && search.includes(token));
    });
    if (!selected) return null;
    return {
      id: selected.id,
      name: safeText(selected.name, lang),
      regionId: selected.regionId,
      regionName: selected.regionName,
      provinceOrPrefecture: selected.provinceOrPrefecture,
      cityRole: selected.cityRole,
      nearestEconomicHub: selected.nearestEconomicHub,
      opportunityLevel: selected.opportunityLevel,
      riskLevel: selected.riskLevel,
      bestFitProjectTags: selected.bestFitProjectTags || [],
      carefulProjectTags: selected.carefulProjectTags || [],
      marketSignals: Array.isArray(selected.marketSignals?.[lang]) ? selected.marketSignals[lang] : [],
      sourceIds: selected.sourceIds || [],
      scoringLegend: state.geo?.cities?.cityScoringLegend || {}
    };
  }

  function getConceptSignals(stage, lang, brief) {
    const search = getBriefSearchText(brief || {});
    const citySignal = Object.values(stage?.citySignals || {}).find(item => (item.keywords || []).some(keyword => search.includes(String(keyword).toLowerCase())));
    const profiles = Object.entries(stage?.categoryProfiles || {}).filter(([, profile]) => (profile.keywords || []).some(keyword => search.includes(String(keyword).toLowerCase())));
    return {
      citySignal: citySignal ? { signal: safeText(citySignal.signal, lang), sourceIds: citySignal.sourceIds || [] } : null,
      matchedProfiles: profiles.map(([id, profile]) => ({ id, mainSignals: profile.mainSignals || [], sourceIds: profile.sourceIds || [] })).slice(0, 3),
      regionalSignals: getRegionalSignals(lang, brief || {}),
      citySignals: getCitySignals(lang, brief || {})
    };
  }

  async function getJson(path) {
    const response = await fetch(BASE + path, { cache: 'no-store' });
    if (!response.ok) throw new Error('Unable to load KB file: ' + path);
    return response.json();
  }

  function readCache() {
    try { return JSON.parse(localStorage.getItem(CACHE_KEY) || 'null'); } catch (error) { return null; }
  }

  function writeCache(payload) {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(payload)); } catch (error) {}
  }

  async function load() {
    if (state.ready) return state;
    if (state.loading) return state.loading;
    state.loading = (async function () {
      try {
        const cached = readCache();
        if (cached && cached.manifest && cached.stages) {
          Object.assign(state, cached, { ready: true, error: null });
          return state;
        }
        const manifest = await getJson('manifest.json');
        const sharedEntries = await Promise.all((manifest.shared || []).map(async item => [item.id, await getJson(item.path)]));
        const stageEntries = await Promise.all(Object.entries(manifest.stages || {}).map(async ([id, path]) => [id, await getJson(path)]));
        const sourceEntries = await Promise.all(Object.entries(manifest.sources || {}).map(async ([id, path]) => [id, await getJson(path)]));
        const geoEntries = await Promise.all(Object.entries(manifest.geo || {}).map(async ([id, path]) => [id, await getJson(path)]));
        const sourceMapEntries = await Promise.all(Object.entries(manifest.sourceMaps || {}).map(async ([id, path]) => [id, await getJson(path)]));
        state.manifest = manifest;
        state.shared = Object.fromEntries(sharedEntries);
        state.stages = Object.fromEntries(stageEntries);
        state.sources = Object.fromEntries(sourceEntries);
        state.sourceMaps = Object.fromEntries(sourceMapEntries);
        state.geo = Object.fromEntries(geoEntries);
        state.ready = true;
        state.error = null;
        writeCache({ manifest: state.manifest, shared: state.shared, stages: state.stages, sources: state.sources, sourceMaps: state.sourceMaps, geo: state.geo });
        return state;
      } catch (error) {
        state.error = error.message || 'Knowledge base load failed';
        return state;
      }
    })();
    return state.loading;
  }

  function buildFallbackOutput(stageId, lang, brief) {
    lang = normalizeLang(lang || brief?.language);
    const stage = state.stages[stageId] || state.stages.concept;
    if (!stage || !stage.fallback) return null;
    const fallback = stage.fallback;
    let cards = [];
    if (stageId === 'concept') cards = selectConceptCards(stage, lang, brief || {});
    if (!cards.length) {
      cards = Array.isArray(fallback.cards) ? fallback.cards.map(card => localizeCard(card, lang)) : [];
    }
    const final = fallback.final || {};
    const finalPayload = {
      status: safeText(final.status, lang),
      reason: safeText(final.reason, lang),
      nextStep: safeText(final.nextStep, lang)
    };
    const payload = {
      source: 'namaa-offline-kb',
      summary: safeText(fallback.summary, lang),
      cards,
      knowledgeContext: {
        stage: stageId,
        purpose: stage.purpose,
        contextKeys: stage.contextKeys || [],
        marketPrinciples: state.shared?.moroccoMarketInsights?.marketPrinciples || [],
        businessRules: state.shared?.businessRules?.rules || [],
        conceptSignals: stageId === 'concept' ? getConceptSignals(stage, lang, brief || {}) : null
      }
    };
    if (stageId === 'concept') payload.finalDecision = finalPayload;
    else payload.finalDirection = finalPayload;
    return payload;
  }

  async function getFallbackOutput(stageId, lang, brief) {
    await load();
    return buildFallbackOutput(stageId, lang, brief || {});
  }

  async function getContextPack(stageId, brief, lang) {
    await load();
    lang = normalizeLang(lang || brief?.language);
    const stage = state.stages[stageId] || state.stages.concept || {};
    return {
      version: state.manifest?.version || '1.0.0',
      stage: stageId,
      language: lang,
      stageName: safeText(stage.name, lang),
      purpose: stage.purpose || '',
      contextKeys: stage.contextKeys || [],
      businessRules: state.shared?.businessRules?.rules || [],
      moroccoMarketInsights: state.shared?.moroccoMarketInsights?.marketPrinciples || [],
      categoryMap: state.shared?.categories?.items || {},
      stageKnowledge: stageId === 'concept' ? {
        sourcePolicy: stage.sourcePolicy || {},
        outputRules: stage.outputRules || [],
        selectedCards: selectConceptCards(stage, lang, brief || {}),
        conceptSignals: getConceptSignals(stage, lang, brief || {}),
        locationCards: buildLocationCards(stage, lang, brief || {})
      } : null,
      sourceRegistry: state.sources?.[stageId] || null,
      regionalIntelligence: stageId === 'concept' ? {
        sourceMapping: state.sourceMaps?.conceptNationalRegional || null,
        selectedRegion: getRegionalSignals(lang, brief || {}),
        selectedCity: getCitySignals(lang, brief || {}),
        regionCount: Array.isArray(state.geo?.regions?.regions) ? state.geo.regions.regions.length : 0,
        cityCount: Array.isArray(state.geo?.cities?.cities) ? state.geo.cities.cities.length : 0,
        nationalSupportLayer: state.geo?.regions?.nationalSupportLayer || null,
        sourcePolicy: state.geo?.regions?.sourcePolicy || null
      } : null,
      brief: brief || {}
    };
  }

  window.NamaaKnowledgeBase = {
    load,
    get state() { return state; },
    getFallbackOutput,
    getContextPack,
    clearCache() { try { localStorage.removeItem(CACHE_KEY); } catch (error) {} }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => load());
  } else {
    load();
  }
})();
