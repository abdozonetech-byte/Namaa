#!/usr/bin/env node
/*
  Namaa Upgrade 02C-6 QA
  Purpose: verify Region -> City data, popup wiring assumptions, and Stage 01 location-aware fallback.
  Run from project root: node tests/namaa-02c6-region-city-stage01.test.js
*/
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const readJson = (rel) => JSON.parse(fs.readFileSync(path.join(root, rel), 'utf8'));
const readText = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
const assert = (condition, message) => {
  if (!condition) throw new Error(message);
};
const normalize = (value) => String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

(async function run() {
  const manifest = readJson('assets/data/namaa-kb/manifest.json');
  const regions = readJson('assets/data/namaa-kb/geo/morocco-regions.json');
  const cities = readJson('assets/data/namaa-kb/geo/morocco-cities.json');
  const sourceMap = readJson('assets/data/namaa-kb/sources/stage-01-national-regional-source-map.json');
  const concept = readJson('assets/data/namaa-kb/stages/concept.json');
  const namaaJs = readText('assets/js/namaa.js');
  const kbJs = readText('assets/js/namaa-knowledge-base.js');

  assert(/^([2-9]\.|1\.(?:[6-9]|[1-9][0-9]))/.test(manifest.version), `Expected manifest version >= 1.6.0, got ${manifest.version}`);
  assert(manifest.geo && manifest.geo.regions && manifest.geo.cities, 'Manifest must expose geo.regions and geo.cities');
  assert(manifest.sourceMaps && manifest.sourceMaps.conceptNationalRegional, 'Manifest must expose sourceMaps.conceptNationalRegional');
  assert(concept.locationAgentRules, 'Concept stage must include locationAgentRules');

  assert(Array.isArray(regions.regions), 'morocco-regions.json must contain regions array');
  assert(regions.regions.length === 12, `Expected 12 regions, got ${regions.regions.length}`);
  assert(Array.isArray(cities.cities), 'morocco-cities.json must contain cities array');
  assert(cities.cities.length >= 90, `Expected at least 90 city records, got ${cities.cities.length}`);

  const regionIds = new Set(regions.regions.map((region) => region.id));
  const cityIds = new Set();
  for (const city of cities.cities) {
    assert(city.id, 'Every city must have id');
    assert(!cityIds.has(city.id), `Duplicate city id: ${city.id}`);
    cityIds.add(city.id);
    assert(regionIds.has(city.regionId), `City ${city.id} has unknown regionId ${city.regionId}`);
    assert(city.name && city.name.ar && city.name.fr && city.name.en, `City ${city.id} must have multilingual names`);
    assert(city.nearestEconomicHub, `City ${city.id} must include nearestEconomicHub`);
    assert(Array.isArray(city.bestFitProjectTags), `City ${city.id} must include bestFitProjectTags`);
    assert(Array.isArray(city.carefulProjectTags), `City ${city.id} must include carefulProjectTags`);
    assert(Array.isArray(city.sourceIds), `City ${city.id} must include sourceIds`);
  }

  const requiredCityIds = ['oujda', 'agadir', 'fes', 'marrakech', 'dakhla', 'beni_mellal', 'nador', 'tanger'];
  for (const id of requiredCityIds) {
    assert(cityIds.has(id), `Required test city missing: ${id}`);
  }

  assert(sourceMap.nationalSourceGroups, 'Source map must define nationalSourceGroups');
  assert(sourceMap.regionalSourceLayer, 'Source map must define regionalSourceLayer');
  assert(sourceMap.sourcePolicy, 'Source map must define sourcePolicy');
  for (const region of regions.regions) {
    assert(region.sourceIds && region.sourceIds.some((id) => normalize(id).includes('cri')), `Region ${region.id} must include a regional CRI source`);
  }

  assert(namaaJs.includes('cityOptionsForRegion'), 'Popup JS must include cityOptionsForRegion');
  assert(namaaJs.includes("const isNational = d.market === 'morocco'") && namaaJs.includes("resolvedCity = isNational ? 'morocco'"), 'Popup save payload must skip city for national Morocco selection');
  assert(namaaJs.includes('regionLabel: resolvedRegionLabel'), 'Popup save payload must store regionLabel');
  assert(namaaJs.includes('cityLabel: resolvedCityLabel'), 'Popup save payload must store cityLabel');
  assert(kbJs.includes('buildLocationCards'), 'KB engine must include buildLocationCards');
  assert(kbJs.includes('getRegionalSignals'), 'KB engine must include getRegionalSignals');
  assert(kbJs.includes('getCitySignals'), 'KB engine must include getCitySignals');

  const storage = new Map();
  const sandbox = {
    window: {},
    document: { readyState: 'complete', addEventListener() {} },
    localStorage: {
      getItem: (key) => storage.has(key) ? storage.get(key) : null,
      setItem: (key, value) => storage.set(key, String(value)),
      removeItem: (key) => storage.delete(key)
    },
    fetch: async (url) => {
      const clean = String(url).split('?')[0];
      const filePath = path.join(root, clean);
      return {
        ok: fs.existsSync(filePath),
        json: async () => readJson(clean)
      };
    },
    console,
    setTimeout,
    clearTimeout
  };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(kbJs, sandbox, { filename: 'assets/js/namaa-knowledge-base.js' });
  await sandbox.NamaaKnowledgeBase.load();

  const scenarios = [
    {
      name: 'Arabic beauty clinic in Oujda',
      lang: 'ar',
      brief: {
        projectName: 'عيادة تجميل وجدة',
        category: 'beauty',
        categoryLabel: 'Beauté / Bien-être',
        region: 'oriental',
        regionLabel: 'الشرق',
        city: 'oujda',
        cityLabel: 'وجدة',
        marketLabel: 'الشرق · وجدة',
        language: 'ar'
      },
      expectedCards: ['stage01_local_fit', 'stage01_regional_opportunity']
    },
    {
      name: 'French cleaning service in Agadir',
      lang: 'fr',
      brief: {
        projectName: 'Service de ménage Agadir',
        category: 'services',
        categoryLabel: 'Cleaning service',
        subcategory: 'cleaning',
        region: 'souss_massa',
        regionLabel: 'Souss-Massa',
        city: 'agadir',
        cityLabel: 'Agadir',
        marketLabel: 'Souss-Massa · Agadir',
        language: 'fr'
      },
      expectedCards: ['stage01_local_fit', 'stage01_regional_opportunity']
    },
    {
      name: 'English national online ecommerce project',
      lang: 'en',
      brief: {
        projectName: 'Morocco online store',
        category: 'retail',
        categoryLabel: 'E-commerce',
        market: 'morocco',
        region: 'morocco',
        regionLabel: 'All Morocco / national or online project',
        city: 'morocco',
        cityLabel: 'All Morocco / national or online project',
        marketLabel: 'All Morocco / national or online project',
        language: 'en'
      },
      expectedCards: ['stage01_national_market_scope']
    }
  ];

  for (const scenario of scenarios) {
    const fallback = await sandbox.NamaaKnowledgeBase.getFallbackOutput('concept', scenario.lang, scenario.brief);
    assert(fallback && Array.isArray(fallback.cards), `${scenario.name}: fallback must include cards`);
    const ids = fallback.cards.map((card) => card.id);
    for (const expected of scenario.expectedCards) {
      assert(ids.includes(expected), `${scenario.name}: expected card ${expected}; got ${ids.join(', ')}`);
    }
    const context = await sandbox.NamaaKnowledgeBase.getContextPack('concept', scenario.brief, scenario.lang);
    assert(context.regionalIntelligence, `${scenario.name}: context must include regionalIntelligence`);
    assert(context.regionalIntelligence.regionCount === 12, `${scenario.name}: context regionCount must be 12`);
    assert(context.regionalIntelligence.cityCount >= 90, `${scenario.name}: context cityCount must be >= 90`);
  }

  const report = {
    upgrade: '02C-6 Region/City Flow Real Examples QA',
    passed: true,
    checkedAt: new Date().toISOString(),
    regions: regions.regions.length,
    cities: cities.cities.length,
    scenarios: scenarios.map((s) => s.name)
  };
  const outputDir = path.join(root, 'docs', 'qa');
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(path.join(outputDir, 'upgrade-02c6-region-city-stage01-report.json'), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
})().catch((error) => {
  console.error('\nQA FAILED:', error.message);
  process.exit(1);
});
