import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.cwd());
const stageCard = fs.readFileSync(path.join(root, 'dashboard-react/src/components/StageSlotCard.jsx'), 'utf8');
const app = fs.readFileSync(path.join(root, 'dashboard-react/src/App.jsx'), 'utf8');
const chartModel = JSON.parse(fs.readFileSync(path.join(root, 'assets/data/namaa-kb/stages/concept-chart-model.json'), 'utf8'));
const builtHtml = fs.readFileSync(path.join(root, 'project-result.html'), 'utf8');

const required = [
  'DonutGauge',
  'SignalBars',
  'PressureMeter',
  'ChecklistMeter',
  'SourceConfidenceMini',
  'output.chartPlan?.charts?.marketSignal',
  'output.chartPlan?.charts?.opportunityDecision',
  'output.chartPlan?.charts?.competition',
  'output.chartPlan?.charts?.readiness',
  'output.chartPlan?.charts?.sourceConfidence'
];

for (const token of required) {
  if (!stageCard.includes(token)) throw new Error(`Missing Stage 01 chart UI token: ${token}`);
}

if (!app.includes('dashboard-stage01-charts-v02i4.css')) {
  throw new Error('Stage 01 charts CSS layer is not imported');
}

if (chartModel.upgrade !== '02I-4' || chartModel.visualImplementation?.performance !== 'CSS/SVG lightweight charts only') {
  throw new Error('Chart model was not upgraded to 02I-4 UI rendering metadata');
}

if (!/assets\/dashboard-react\/assets\/index-[^"']+\.js/.test(builtHtml) || !/assets\/dashboard-react\/assets\/index-[^"']+\.css/.test(builtHtml)) {
  throw new Error('project-result.html does not reference rebuilt React dashboard assets');
}

console.log('Upgrade 02I-4 Stage 01 charts UI QA passed');
