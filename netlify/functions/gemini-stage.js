const fs = require('fs');
const path = require('path');

function safeReadJson(filePath, fallback = null) {
  try { return JSON.parse(fs.readFileSync(filePath, 'utf8')); } catch (error) { return fallback; }
}

function pickLang(value, lang) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return value || '';
  return value[lang] || value.fr || value.en || value.ar || '';
}


function compactRegion(region, lang) {
  if (!region) return null;
  return {
    id: region.id,
    name: pickLang(region.name, lang),
    profile: pickLang(region.profile, lang),
    bestFitProjectTags: region.bestFitProjectTags || [],
    carefulProjectTags: region.carefulProjectTags || [],
    opportunitySignals: (region.opportunitySignals || []).map(item => pickLang(item, lang)).slice(0, 2),
    riskSignals: (region.riskSignals || []).map(item => pickLang(item, lang)).slice(0, 2),
    sourceIds: region.sourceIds || [],
    regionalSupportLayer: region.regionalSupportLayer || null
  };
}

function compactCity(city, lang) {
  if (!city) return null;
  return {
    id: city.id,
    name: pickLang(city.name, lang),
    regionId: city.regionId,
    regionName: city.regionName,
    provinceOrPrefecture: city.provinceOrPrefecture,
    cityRole: city.cityRole,
    nearestEconomicHub: city.nearestEconomicHub,
    opportunityLevel: city.opportunityLevel,
    riskLevel: city.riskLevel,
    bestFitProjectTags: city.bestFitProjectTags || [],
    carefulProjectTags: city.carefulProjectTags || [],
    marketSignals: Array.isArray(city.marketSignals?.[lang]) ? city.marketSignals[lang].slice(0, 2) : [],
    sourceIds: city.sourceIds || [],
    sourceScope: city.sourceScope || null
  };
}

function loadOfflineKnowledgeContext(stage, brief = {}) {
  const lang = ['ar', 'fr', 'en'].includes(String(brief.language || '').slice(0,2).toLowerCase()) ? String(brief.language).slice(0,2).toLowerCase() : 'fr';
  const baseDir = path.resolve(__dirname, '../../assets/data/namaa-kb');
  const manifest = safeReadJson(path.join(baseDir, 'manifest.json'), {});
  const stagePath = manifest?.stages?.[stage] || manifest?.stages?.concept || `stages/${stage}.json`;
  const stageKb = safeReadJson(path.join(baseDir, stagePath), {});
  const businessRules = safeReadJson(path.join(baseDir, 'shared/business-rules.json'), {});
  const morocco = safeReadJson(path.join(baseDir, 'shared/morocco-market-insights.json'), {});
  const categories = safeReadJson(path.join(baseDir, 'shared/categories.json'), {});
  const sourcePath = manifest?.sources?.[stage] || null;
  const sourceRegistry = sourcePath ? safeReadJson(path.join(baseDir, sourcePath), null) : null;
  const geoEntries = Object.fromEntries(Object.entries(manifest?.geo || {}).map(([id, relPath]) => [id, safeReadJson(path.join(baseDir, relPath), null)]));
  const sourceMapEntries = Object.fromEntries(Object.entries(manifest?.sourceMaps || {}).map(([id, relPath]) => [id, safeReadJson(path.join(baseDir, relPath), null)]));

  const briefSearch = [brief.projectName, brief.category, brief.categoryLabel, brief.projectField, brief.market, brief.marketLabel, brief.region, brief.regionLabel, brief.regionName, brief.city, brief.cityLabel, brief.idea, brief.description]
    .filter(Boolean).join(' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const regions = Array.isArray(geoEntries?.regions?.regions) ? geoEntries.regions.regions : [];
  const selectedRegion = regions.find(region => {
    const tokens = [region.id, pickLang(region.name, lang), ...(region.keywords || []), ...(region.mainCities || [])]
      .map(value => String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''));
    return tokens.some(token => token && briefSearch.includes(token));
  });
  const cities = Array.isArray(geoEntries?.cities?.cities) ? geoEntries.cities.cities : [];
  const selectedCity = cities.find(city => {
    const tokens = [city.id, pickLang(city.name, lang), city.provinceOrPrefecture, city.regionName, ...(city.keywords || [])]
      .map(value => String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''));
    return tokens.some(token => token && briefSearch.includes(token));
  });


  return {
    kbVersion: manifest.version || '1.0.0',
    stageName: pickLang(stageKb.name, lang),
    purpose: stageKb.purpose || '',
    contextKeys: stageKb.contextKeys || [],
    businessRules: businessRules.rules || [],
    outputContract: businessRules.outputContract || {},
    moroccoMarketPrinciples: morocco.marketPrinciples || [],
    categoryTrustSignals: categories.items?.[brief.category]?.trustSignals || categories.items?.project?.trustSignals || [],
    stageKnowledge: stage === 'concept' ? {
      sourcePolicy: stageKb.sourcePolicy || {},
      outputRules: stageKb.outputRules || [],
      knowledgeCards: (stageKb.knowledgeCards || []).map(card => ({
        id: card.id,
        title: pickLang(card.title, lang),
        status: pickLang(card.status, lang),
        insight: pickLang(card.insight, lang),
        points: Array.isArray(card.points?.[lang]) ? card.points[lang] : [],
        sourceIds: card.sourceIds || [],
        useWhen: card.useWhen || ''
      })).slice(0, 8),
      categoryProfiles: stageKb.categoryProfiles || {},
      citySignals: stageKb.citySignals || {},
      regionalIntelligence: {
        selectedRegion: compactRegion(selectedRegion, lang),
        selectedCity: compactCity(selectedCity, lang),
        availableRegionCount: regions.length,
        availableCityCount: cities.length,
        nationalSupportLayer: geoEntries?.regions?.nationalSupportLayer || null,
        instruction: 'Use selected city first, then region, then national layer. Keep claims directional unless fresh live verification exists.'
      }
    } : null,
    regionalSourcePolicy: stage === 'concept' ? {
      nationalRegionalSourceMap: sourceMapEntries?.conceptNationalRegional ? {
        registryId: sourceMapEntries.conceptNationalRegional.registryId,
        sourcePolicy: sourceMapEntries.conceptNationalRegional.sourcePolicy,
        nationalSourceGroups: sourceMapEntries.conceptNationalRegional.nationalSourceGroups,
        selectedRegionMap: selectedRegion ? sourceMapEntries.conceptNationalRegional.regionalSourceLayer?.regions?.[selectedRegion.id] || null : null,
        categorySourceMatrix: sourceMapEntries.conceptNationalRegional.categorySourceMatrix,
        stage01CardSourceRules: sourceMapEntries.conceptNationalRegional.stage01CardSourceRules,
        agentInstructions: sourceMapEntries.conceptNationalRegional.agentInstructions
      } : null,
      regionCount: regions.length,
      cityCount: cities.length,
      sourcePolicy: geoEntries?.regions?.sourcePolicy || null,
      citySourcePolicy: geoEntries?.cities?.sourcePolicy || null,
      nationalSupportLayer: geoEntries?.regions?.nationalSupportLayer || null
    } : null,
    sourcePolicy: sourceRegistry ? {
      registryId: sourceRegistry.registryId,
      lastReviewed: sourceRegistry.lastReviewed,
      principles: sourceRegistry.principles,
      refreshPolicy: sourceRegistry.refreshPolicy,
      selectionRules: sourceRegistry.selectionRules,
      stage01OutputRules: sourceRegistry.stage01OutputRules,
      sources: (sourceRegistry.sources || []).map(source => ({
        id: source.id,
        name: source.name,
        type: source.type,
        trustLevel: source.trustLevel,
        bestFor: source.bestFor,
        stage01Use: source.stage01Use,
        agentInstruction: source.agentInstruction,
        clientFacingReference: source.clientFacingReference,
        sampleInsight: source.sampleInsight,
        requiresFreshCheck: Boolean(source.requiresFreshCheck)
      }))
    } : null
  };
}

const STAGE_SCHEMAS = {
  concept: {
    summary: 'string',
    cards: [{ title: 'string', status: 'string', insight: 'string', points: ['string'] }],
    finalDecision: { status: 'string', reason: 'string', nextStep: 'string' }
  },
  brand: {
    summary: 'string',
    cards: [{ title: 'string', status: 'string', insight: 'string', points: ['string'] }],
    finalDirection: { status: 'string', reason: 'string', nextStep: 'string' }
  },
  website: {
    summary: 'string',
    cards: [{ title: 'string', status: 'string', insight: 'string', points: ['string'] }],
    finalDirection: { status: 'string', reason: 'string', nextStep: 'string' }
  },
  marketing: {
    summary: 'string',
    cards: [{ title: 'string', status: 'string', insight: 'string', points: ['string'] }],
    finalDirection: { status: 'string', reason: 'string', nextStep: 'string' }
  },
  creative: {
    summary: 'string',
    cards: [{ title: 'string', status: 'string', insight: 'string', points: ['string'] }],
    finalDirection: { status: 'string', reason: 'string', nextStep: 'string' }
  }
};

const STAGE_PROMPTS = {
  concept: 'Project concept: readiness, problem, solution, audience, opportunity, differentiation, risk, recommendation.',
  brand: 'Brand identity: positioning, personality, logo directions, colors, typography, trust system, usage areas.',
  website: 'Website preview: desktop/mobile logic, key sections, trust elements, conversion goal, SEO role.',
  marketing: 'Marketing strategy: channels, funnel, content pillars, KPI signals, WhatsApp/SEO/social priority.',
  creative: 'Creative studio: post ideas, ad angles, reels, stories, carousel, hooks, proof, CTA.'
};

function jsonResponse(statusCode, payload) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Allow-Methods': 'POST, OPTIONS'
    },
    body: JSON.stringify(payload)
  };
}

function extractJson(text) {
  if (!text) return null;
  const cleaned = text.replace(/```json/gi, '').replace(/```/g, '').trim();
  try { return JSON.parse(cleaned); } catch (error) {}
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start !== -1 && end !== -1 && end > start) {
    try { return JSON.parse(cleaned.slice(start, end + 1)); } catch (error) {}
  }
  return null;
}

function buildPrompt(stage, brief) {
  const language = brief.language || 'en';
  const languageName = language === 'ar' ? 'Arabic' : language === 'fr' ? 'French' : 'English';
  const kb = loadOfflineKnowledgeContext(stage, brief);
  return `You are Namaa AI, a premium project factory assistant.

Generate structured, concise, client-facing content for the dashboard stage: ${stage}.
Stage focus: ${STAGE_PROMPTS[stage] || STAGE_PROMPTS.concept}

Project brief:
- Project name: ${brief.projectName || 'Untitled project'}
- Category: ${brief.category || brief.projectField || 'Project'}
- Market: ${brief.marketLabel || brief.market || brief.city || 'Morocco'}
- Region: ${brief.regionLabel || brief.region || ''}
- City: ${brief.cityLabel || brief.city || ''}
- Idea: ${brief.idea || brief.description || ''}
- Output language: ${languageName}

Namaa offline knowledge context:
${JSON.stringify(kb, null, 2)}

Rules:
- Return JSON only. No markdown.
- Use the same output language requested.
- Keep content selective and concise.
- Do not give a full consulting plan.
- Avoid generic filler.
- Each card must contain one clear insight and 2 short points maximum.
- Use practical Morocco-aware wording when relevant, but do not invent exact statistics.
- Important support, funding, eligibility, legal, or statistical claims must be grounded in the sourcePolicy when available.
- If a source requires a fresh check, use cautious wording such as 'to verify' / 'à vérifier' / 'يجب التحقق'.
- Respect Namaa offline knowledge context, but adapt it to the project brief.
- For Stage 01, include at least one location-aware card when a region or city is available: Local Fit, Regional Opportunity, Competition/Risk, or Source Basis.
- Use selected city data first, then regional CRI context, then national support layer. Never present local success, funding, eligibility, or demand as guaranteed.

Required JSON shape:
${JSON.stringify(STAGE_SCHEMAS[stage] || STAGE_SCHEMAS.concept, null, 2)}`;
}

exports.handler = async function(event) {
  if (event.httpMethod === 'OPTIONS') return jsonResponse(204, {});
  if (event.httpMethod !== 'POST') return jsonResponse(405, { ok: false, error: 'Method not allowed' });

  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL || 'gemini-1.5-flash';
  if (!apiKey) {
    return jsonResponse(200, { ok: false, fallback: true, error: 'GEMINI_API_KEY is not configured.' });
  }

  let payload = {};
  try { payload = JSON.parse(event.body || '{}'); } catch (error) {
    return jsonResponse(400, { ok: false, error: 'Invalid JSON body.' });
  }

  const stage = String(payload.stage || 'concept').toLowerCase();
  const brief = payload.brief || {};
  const prompt = buildPrompt(stage, brief);

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.45,
          topP: 0.9,
          maxOutputTokens: 1800,
          responseMimeType: 'application/json'
        }
      })
    });

    const data = await response.json();
    if (!response.ok) {
      return jsonResponse(200, { ok: false, fallback: true, error: data.error?.message || 'Gemini request failed.' });
    }

    const text = data.candidates?.[0]?.content?.parts?.map(part => part.text || '').join('\n') || '';
    const parsed = extractJson(text);
    if (!parsed) {
      return jsonResponse(200, { ok: false, fallback: true, error: 'Gemini returned non-JSON content.' });
    }

    return jsonResponse(200, { ok: true, stage, data: parsed });
  } catch (error) {
    return jsonResponse(200, { ok: false, fallback: true, error: error.message || 'Unexpected Gemini error.' });
  }
};
