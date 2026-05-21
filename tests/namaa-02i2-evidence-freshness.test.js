import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const root = process.cwd();
const read = (p) => JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'));

const manifest = read('assets/data/namaa-kb/manifest.json');
const concept = read('assets/data/namaa-kb/stages/concept.json');
const registry = read('assets/data/namaa-kb/sources/stage-01-source-registry.json');
const evidence = read('assets/data/namaa-kb/sources/stage-01-evidence-freshness.json');

assert(/^2\.(?:[6-9]|[1-9][0-9])/.test(manifest.version));
assert(/^2\.(?:[5-9]|[1-9][0-9])/.test(concept.version));
assert.equal(registry.version, '1.4.0');
assert.equal(evidence.version, '1.0.0');
assert.ok(manifest.sources.conceptEvidenceFreshness.includes('stage-01-evidence-freshness.json'));
assert.ok(concept.evidenceFreshnessSystem, 'concept must include evidence freshness system');
assert.ok(concept.moroccoMarketStudyBlueprint.evidenceAndFreshness, 'blueprint must include evidence freshness rules');

const families = new Set(evidence.claimFamilies.map((family) => family.id));
[
  'population_local_demographics',
  'business_creation_dynamics',
  'regional_investment_context',
  'support_program_currentness',
  'digital_market_signal',
  'competition_density_estimate',
  'legal_formality_readiness'
].forEach((id) => assert.ok(families.has(id), `${id} missing`));

const importantSources = ['hcp_morocco_statistics', 'ompic_creation_company_brand', 'cri_invest_platform', 'maroc_pme_pacte_tpme', 'datareportal_morocco_digital'];
importantSources.forEach((id) => {
  const source = registry.sources.find((item) => item.id === id);
  assert.ok(source, `${id} missing`);
  assert.ok(source.evidence?.lastReviewed, `${id} missing lastReviewed`);
  assert.ok(source.evidence?.freshnessLabel, `${id} missing freshness label`);
  assert.ok(source.evidence?.claimFamilies?.length, `${id} missing claim families`);
});

console.log('02I-2 evidence freshness QA passed');
