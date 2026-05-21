const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const concept = JSON.parse(fs.readFileSync(path.join(root, 'assets/data/namaa-kb/stages/concept.json'), 'utf8'));
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'assets/data/namaa-kb/manifest.json'), 'utf8'));

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

assert(/^2\.(?:[6-9]|[1-9][0-9])/.test(manifest.version), 'manifest version should be >= 2.6.0');
assert(/^2\.(?:[5-9]|[1-9][0-9])/.test(concept.version), 'concept version should be >= 2.5.0');
assert(concept.moroccoMarketStudyBlueprint, 'missing moroccoMarketStudyBlueprint');
const bp = concept.moroccoMarketStudyBlueprint;
assert(bp.finalSections.length === 8, 'Stage 01 blueprint should define 8 final sections');
['snapshot','local_context','market_signal','field_density','legal_support_readiness','opportunity_decision','first_validation_actions','sources_used'].forEach((id) => {
  assert(bp.finalSections.some((section) => section.id === id), `missing section ${id}`);
});
assert(bp.claimPolicy.mustHaveSource.includes('population or demographic number'), 'population claims must require source');
assert(bp.chartPolicy.chartByClaimType.fit_score === 'gauge_or_donut', 'fit score chart policy missing');
assert(bp.moroccoOnlyPolicy.blockedContexts.some((item) => item.includes('Tunisia')), 'Morocco-only blocked contexts missing');
assert(bp.dashboardQualityRules.some((rule) => rule.includes('No empty')), 'dashboard no-empty rule missing');
assert(concept.stage01NextUpgradeRoadmap.length >= 5, 'next upgrade roadmap should be present');
console.log('Upgrade 02I-1 Stage 01 Morocco Market Study Blueprint QA passed.');
