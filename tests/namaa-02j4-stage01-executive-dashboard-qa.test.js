import fs from 'fs';
import path from 'path';

const root = process.cwd();
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const exists = (p) => fs.existsSync(path.join(root, p));
function assert(condition, message) {
  if (!condition) {
    console.error(`FAIL: ${message}`);
    process.exit(1);
  }
}

const manifest = JSON.parse(read('assets/data/namaa-kb/manifest.json'));
const concept = JSON.parse(read('assets/data/namaa-kb/stages/concept.json'));
const stageView = read('dashboard-react/src/stages/StageView.jsx');
const component = read('dashboard-react/src/components/Stage01ExecutiveDashboard.jsx');
const conceptOutput = read('dashboard-react/src/data/conceptOutput.js');
const css = read('dashboard-react/src/styles/dashboard-stage01-final-polish-v02j3.css');
const html = read('project-result.html');

assert(manifest.version === '3.3.0', 'manifest version is 3.3.0');
assert(manifest.lastUpgrade === '02J-4 Stage 01 Executive Dashboard QA with Real Projects', 'manifest records 02J-4');
assert(concept.version === '3.2.0', 'concept.json version is 3.2.0');
assert(concept.finalDashboardQA?.upgrade === '02J-4', 'concept.json records 02J-4 QA metadata');

assert(stageView.includes('Stage01ExecutiveDashboard'), 'StageView routes concept stage to the final executive dashboard renderer');
assert(component.includes('nd-j2-hero'), 'Final renderer includes top decision band');
assert(component.includes('nd-j2-metric-strip'), 'Final renderer includes quick metric strip');
assert(component.includes('nd-j2-grid'), 'Final renderer includes two-column executive grid');
assert(component.includes('nd-j2-market-col') && component.includes('nd-j2-decision-col'), 'Final renderer separates market evidence from decision/readiness');
assert(component.includes('nd-j2-sources'), 'Final renderer includes compact sources footer');
assert(component.includes('SourceChips') && component.includes('limit={1}'), 'Inline sources are intentionally compact');
assert(component.includes('MicroDonut') && component.includes('SignalBars'), 'Charts/micro-indicators are part of the renderer');

assert(css.includes('html[dir=\'rtl\'] .nd-stage-concept'), 'Arabic RTL polish is scoped to concept stage');
assert(css.includes('.nd-stage-concept .nd-j2-grid'), 'Final grid polish exists');
assert(css.includes('.nd-stage-concept .nd-j2-sources'), 'Compact sources footer polish exists');

const scenarios = [
  { id: 'ar-agency-casablanca', required: ['agency_service', 'casablanca', 'الدار البيضاء'] },
  { id: 'ar-beauty-oujda', required: ['medical_beauty', 'oujda', 'وجدة'] },
  { id: 'fr-cleaning-agadir', required: ['cleaning_service', 'agadir', 'Agadir'] },
  { id: 'fr-restaurant-fes', required: ['restaurant_food', 'fes', 'Fès'] },
  { id: 'en-ecommerce-national', required: ['ecommerce', 'Morocco-wide', 'national_online'] }
];
const combinedSources = conceptOutput + JSON.stringify(concept) + read('assets/data/namaa-kb/geo/morocco-cities.json') + read('assets/data/namaa-kb/geo/morocco-regions.json') + read('assets/data/namaa-kb/shared/categories.json');
const report = scenarios.map((scenario) => {
  for (const token of scenario.required) assert(combinedSources.includes(token), `${scenario.id}: project/category/location signal exists in data layer`);
  return { ...scenario, validated: true };
});

const forbiddenClientWords = ['source_id', 'raw data'];
for (const word of forbiddenClientWords) assert(!component.toLowerCase().includes(word), `Renderer does not expose ${word}`);

const refs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]).filter((ref) => ref.startsWith('assets/'));
for (const ref of refs) assert(exists(ref), `HTML asset exists: ${ref}`);

fs.mkdirSync(path.join(root, 'docs/qa'), { recursive: true });
fs.writeFileSync(path.join(root, 'docs/qa/upgrade-02j4-stage01-executive-dashboard-qa-report.json'), JSON.stringify({ upgrade: '02J-4', passed: true, cases: report }, null, 2));
console.log('PASS: 02J-4 Stage 01 executive dashboard QA static validation passed');
