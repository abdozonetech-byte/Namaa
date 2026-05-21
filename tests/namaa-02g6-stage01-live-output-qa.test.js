#!/usr/bin/env node
/*
  Upgrade 02G-6 QA — Stage 01 live client-facing output validation
  Scope: validates Stage 01 data-to-dashboard output only. Does not change UI/assets.
*/
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const readJson = (rel) => JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));

function loadConceptBuilder() {
  const conceptPath = path.join(ROOT, 'dashboard-react/src/data/conceptOutput.js');
  let code = fs.readFileSync(conceptPath, 'utf8');
  const injects = {
    conceptKb: readJson('assets/data/namaa-kb/stages/concept.json'),
    categoriesKb: readJson('assets/data/namaa-kb/shared/categories.json'),
    citiesKb: readJson('assets/data/namaa-kb/geo/morocco-cities.json'),
    regionsKb: readJson('assets/data/namaa-kb/geo/morocco-regions.json'),
    sourceRegistry: readJson('assets/data/namaa-kb/sources/stage-01-source-registry.json')
  };
  code = code
    .replace(/import conceptKb[^;]+;/, `const conceptKb = ${JSON.stringify(injects.conceptKb)};`)
    .replace(/import categoriesKb[^;]+;/, `const categoriesKb = ${JSON.stringify(injects.categoriesKb)};`)
    .replace(/import citiesKb[^;]+;/, `const citiesKb = ${JSON.stringify(injects.citiesKb)};`)
    .replace(/import regionsKb[^;]+;/, `const regionsKb = ${JSON.stringify(injects.regionsKb)};`)
    .replace(/import sourceRegistry[^;]+;/, `const sourceRegistry = ${JSON.stringify(injects.sourceRegistry)};`)
    .replace(/export function buildConceptOutput/, 'function buildConceptOutput');

  const sandbox = { console, result: null };
  vm.createContext(sandbox);
  vm.runInContext(`${code}\nresult = { buildConceptOutput };`, sandbox, { filename: conceptPath });
  return sandbox.result.buildConceptOutput;
}

const buildConceptOutput = loadConceptBuilder();
const failures = [];
const report = {
  upgrade: '02G-6',
  name: 'Stage 01 Live Output QA with Real Projects',
  generatedAt: new Date().toISOString(),
  scope: 'Stage 01 / Project Concept client-facing dashboard output validation only',
  cases: []
};

function assertCase(condition, message, caseId) {
  if (!condition) failures.push({ caseId, message });
}
function textOf(value) { return JSON.stringify(value, null, 2); }
function hasInternalWords(outputText) {
  return /(source[_ -]?id|fallback|registry|manifest|raw data|kb\b|\.json|stage-01-source-registry)/i.test(outputText);
}
function hasSources(output) {
  return Array.isArray(output.sourceCards) && output.sourceCards.length >= 3 &&
    output.sourceCards.every((s) => s.name && s.role && s.trust && !hasInternalWords(textOf(s)));
}
function sectionEvidenceOk(output) {
  const keys = ['snapshot', 'context', 'opportunity', 'audience', 'risks', 'actions'];
  return keys.every((key) => Array.isArray(output.evidence?.[key]) && output.evidence[key].length >= 1);
}
function noEmptyCriticalSections(output) {
  return output.projectName && output.categoryLabel && output.market && output.fitLabel &&
    output.opportunityText && output.contextText &&
    Array.isArray(output.snapshot) && output.snapshot.length >= 4 &&
    Array.isArray(output.metrics) && output.metrics.length >= 3 &&
    Array.isArray(output.audience) && output.audience.length >= 2 &&
    output.positioning &&
    Array.isArray(output.risks) && output.risks.length >= 2 &&
    Array.isArray(output.firstMoves) && output.firstMoves.length >= 3;
}

const cases = [
  {
    id: 'ar-agency-casablanca',
    lang: 'ar',
    project: { projectName: 'Afnane Growth', category: 'digital marketing agency', idea: 'وكالة تسويق رقمي بالذكاء الاصطناعي', region: 'casablanca_settat', regionLabel: 'الدار البيضاء - سطات', city: 'casablanca', cityLabel: 'الدار البيضاء', marketLabel: 'الدار البيضاء' },
    mustIncludeAny: ['الدار البيضاء', 'وكالة', 'تسويق', 'المنافسة', 'التموقع', 'AI', 'الذكاء']
  },
  {
    id: 'ar-beauty-oujda',
    lang: 'ar',
    project: { projectName: 'Oujda Beauty Clinic', category: 'beauty clinic', idea: 'عيادة تجميل في وجدة', region: 'oriental', regionLabel: 'جهة الشرق', city: 'oujda', cityLabel: 'وجدة', marketLabel: 'وجدة' },
    mustIncludeAny: ['وجدة', 'الثقة', 'الحجز', 'الشرق', 'تجميل']
  },
  {
    id: 'fr-cleaning-agadir',
    lang: 'fr',
    project: { projectName: 'CleanPro Agadir', category: 'cleaning service', idea: 'service de ménage à Agadir', region: 'souss_massa', regionLabel: 'Souss-Massa', city: 'agadir', cityLabel: 'Agadir', marketLabel: 'Agadir' },
    mustIncludeAny: ['Agadir', 'Souss', 'ménage', 'confiance', 'service']
  },
  {
    id: 'fr-restaurant-fes',
    lang: 'fr',
    project: { projectName: 'Fès Food Lab', category: 'restaurant food', idea: 'restaurant moderne à Fès', region: 'fes_meknes', regionLabel: 'Fès-Meknès', city: 'fes', cityLabel: 'Fès', marketLabel: 'Fès' },
    mustIncludeAny: ['Fès', 'restaurant', 'local', 'tourisme', 'différenciation']
  },
  {
    id: 'en-ecommerce-national',
    lang: 'en',
    project: { projectName: 'Morocco Local Store', category: 'e-commerce', idea: 'national ecommerce for Moroccan products', region: 'national', regionLabel: 'All Morocco', city: '', cityLabel: '', marketLabel: 'Morocco-wide / online' },
    mustIncludeAny: ['Morocco', 'e-commerce', 'online', 'trust', 'delivery']
  },
  {
    id: 'en-training-rabat',
    lang: 'en',
    project: { projectName: 'SkillHub Rabat', category: 'education training', idea: 'training center for digital skills', region: 'rabat_sale_kenitra', regionLabel: 'Rabat-Salé-Kénitra', city: 'rabat', cityLabel: 'Rabat', marketLabel: 'Rabat' },
    mustIncludeAny: ['Rabat', 'training', 'education', 'skills', 'credibility']
  },
  {
    id: 'ar-realestate-tanger',
    lang: 'ar',
    project: { projectName: 'Tanja Immo', category: 'real estate', idea: 'مشروع عقاري في طنجة', region: 'tanger_tetouan_al_hoceima', regionLabel: 'طنجة - تطوان - الحسيمة', city: 'tanger', cityLabel: 'طنجة', marketLabel: 'طنجة' },
    mustIncludeAny: ['طنجة', 'العقار', 'الثقة', 'استثمار', 'المنافسة']
  }
];

for (const c of cases) {
  const output = buildConceptOutput(c.project, c.lang);
  const allText = textOf(output);
  const included = c.mustIncludeAny.filter((word) => allText.toLowerCase().includes(word.toLowerCase()));
  const caseReport = {
    id: c.id,
    lang: c.lang,
    market: output.market,
    categoryKey: output.categoryKey,
    fitLabel: output.fitLabel,
    sourceCount: output.sourceCards?.length || 0,
    evidenceSections: Object.fromEntries(Object.entries(output.evidence || {}).map(([k, v]) => [k, Array.isArray(v) ? v.length : 0])),
    matchedRequiredSignals: included,
    passed: true
  };

  assertCase(noEmptyCriticalSections(output), 'Critical client-facing sections must not be empty.', c.id);
  assertCase(!hasInternalWords(allText), 'Output must not expose internal words: fallback, KB, registry, source IDs, manifest, raw data, .json.', c.id);
  assertCase(hasSources(output), 'Sources must be visible as client-facing source cards with name, role, and trust label.', c.id);
  assertCase(sectionEvidenceOk(output), 'Each main Stage 01 section must have at least one evidence/source chip.', c.id);
  assertCase(included.length >= 2, `Output should include project/location-specific signals. Matched: ${included.join(', ')}`, c.id);
  assertCase(c.lang !== 'ar' || /[\u0600-\u06FF]/.test(allText), 'Arabic cases must contain Arabic content.', c.id);
  assertCase(c.lang !== 'fr' || /(Analyse|Contexte|Source|Projet|Marché|confiance|service|local|opportunité)/i.test(allText), 'French cases must contain French client-facing content.', c.id);
  assertCase(c.lang !== 'en' || /(Analysis|Project|Market|source|trust|opportunity|local|digital)/i.test(allText), 'English cases must contain English client-facing content.', c.id);

  caseReport.passed = !failures.some((f) => f.caseId === c.id);
  report.cases.push(caseReport);
}

report.summary = {
  totalCases: cases.length,
  passedCases: report.cases.filter((c) => c.passed).length,
  failedCases: failures.length ? [...new Set(failures.map((f) => f.caseId))].length : 0,
  failures,
  result: failures.length ? 'FAILED' : 'PASSED'
};

fs.mkdirSync(path.join(ROOT, 'docs/qa'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'docs/qa/upgrade-02g6-stage01-live-output-report.json'), JSON.stringify(report, null, 2));

if (failures.length) {
  console.error(JSON.stringify(report.summary, null, 2));
  process.exit(1);
}
console.log(`Upgrade 02G-6 QA passed: ${report.summary.passedCases}/${report.summary.totalCases} cases.`);
