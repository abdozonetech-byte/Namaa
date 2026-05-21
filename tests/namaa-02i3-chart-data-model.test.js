import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const root = process.cwd();
const read = (p) => JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'));

const manifest = read('assets/data/namaa-kb/manifest.json');
const concept = read('assets/data/namaa-kb/stages/concept.json');
const chartModel = read('assets/data/namaa-kb/stages/concept-chart-model.json');

assert(/^2\.(?:[6-9]|[1-9][0-9])/.test(manifest.version));
assert(/^2\.(?:[5-9]|[1-9][0-9])/.test(concept.version));
assert.equal(chartModel.version, '1.1.0');
assert.equal(manifest.stages.conceptChartModel, 'stages/concept-chart-model.json');
assert.equal(concept.chartDataModel.sourceFile, 'stages/concept-chart-model.json');

const chartTypes = new Set(chartModel.allowedChartTypes.map((item) => item.id));
['metric_card', 'donut_gauge', 'signal_bar', 'pressure_meter', 'checklist_meter'].forEach((id) => assert.ok(chartTypes.has(id), `${id} missing`));

[
  'project_snapshot',
  'local_regional_context',
  'market_signal',
  'field_density_competition',
  'legal_support_readiness',
  'initial_opportunity_decision',
  'first_validation_actions',
  'sources_used'
].forEach((section) => assert.ok(chartModel.sectionChartMap[section], `${section} chart mapping missing`));

[
  'localFitScore',
  'demandSignalScore',
  'competitionPressureScore',
  'supportReadinessScore',
  'legalReadinessScore',
  'sourceConfidenceScore'
].forEach((input) => assert.ok(chartModel.scoringInputs[input], `${input} scoring input missing`));

assert.ok(chartModel.implementationRules.noDecorativeNumbers, 'no fake chart rule missing');
assert.ok(chartModel.implementationRules.sourceBeforeChart, 'source-before-chart rule missing');
assert.equal(concept.moroccoMarketStudyBlueprint.chartPolicy.status, 'model_ready_ui_pending');

console.log('02I-3 chart data model QA passed');
