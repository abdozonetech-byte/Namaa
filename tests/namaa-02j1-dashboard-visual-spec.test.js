
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const readJson = (rel) => JSON.parse(fs.readFileSync(path.join(root, rel), 'utf8'));

const manifest = readJson('assets/data/namaa-kb/manifest.json');
const concept = readJson('assets/data/namaa-kb/stages/concept.json');
const spec = readJson('assets/data/namaa-kb/stages/concept-dashboard-visual-spec.json');

function assert(condition, message) {
  if (!condition) {
    console.error(`FAIL: ${message}`);
    process.exit(1);
  }
}

assert(/^3\./.test(manifest.version), 'manifest version should remain in the 3.x Stage 01 dashboard family');
assert(/^3\./.test(concept.version), 'concept version should remain in the 3.x Stage 01 dashboard family');
assert(manifest.stages.conceptDashboardVisualSpec.path === 'stages/concept-dashboard-visual-spec.json', 'manifest should register dashboard visual spec');
assert(concept.finalDashboardVisualSpec?.sourceFile === 'stages/concept-dashboard-visual-spec.json', 'concept should reference the visual spec source');
assert(spec.version === '02J-1', 'spec version should be 02J-1');
assert(spec.pageModel.desktop.rows.some((row) => row.id === 'top_decision_band'), 'spec should include top decision band');
assert(spec.pageModel.desktop.rows.some((row) => row.id === 'metric_strip'), 'spec should include metric strip');
const mainGrid = spec.pageModel.desktop.rows.find((row) => row.id === 'main_grid');
assert(mainGrid?.columns?.length === 2, 'main grid should have two primary columns');
assert(mainGrid.columns.some((column) => column.id === 'market_evidence'), 'main grid should include market evidence column');
assert(mainGrid.columns.some((column) => column.id === 'decision_readiness'), 'main grid should include decision/readiness column');
assert(spec.pageModel.desktop.rows.some((row) => row.id === 'compact_sources_footer'), 'spec should include compact sources footer');
assert(spec.cardSystem.componentNamesToBuildNext.includes('Stage01DecisionBand'), 'next component list should include Stage01DecisionBand');
assert(spec.sourceDisplayRules.inlineSourceWhen.includes('population/demographic fact'), 'source rules should require population source');
assert(spec.acceptanceCriteria.length >= 7, 'spec should include acceptance criteria');

console.log('PASS 02J-1 visual spec is locked and registered.');
