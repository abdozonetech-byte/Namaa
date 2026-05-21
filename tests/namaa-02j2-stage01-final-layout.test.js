import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const root = process.cwd();
const component = fs.readFileSync(path.join(root, 'dashboard-react/src/components/Stage01ExecutiveDashboard.jsx'), 'utf8');
const stageView = fs.readFileSync(path.join(root, 'dashboard-react/src/stages/StageView.jsx'), 'utf8');
const app = fs.readFileSync(path.join(root, 'dashboard-react/src/App.jsx'), 'utf8');
const css = fs.readFileSync(path.join(root, 'dashboard-react/src/styles/dashboard-stage01-final-layout-v02j2.css'), 'utf8');
const concept = JSON.parse(fs.readFileSync(path.join(root, 'assets/data/namaa-kb/stages/concept.json'), 'utf8'));
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'assets/data/namaa-kb/manifest.json'), 'utf8'));

assert.match(component, /export function Stage01ExecutiveDashboard/);
assert.match(component, /buildConceptOutput/);
assert.match(component, /nd-j2-hero/);
assert.match(component, /nd-j2-metric-strip/);
assert.match(component, /nd-j2-grid/);
assert.match(component, /nd-j2-sources/);
assert.match(stageView, /stage\.id === 'concept'/);
assert.match(stageView, /Stage01ExecutiveDashboard/);
assert.match(app, /dashboard-stage01-final-layout-v02j2\.css/);
assert.match(css, /grid-template-columns: minmax\(0, 1\.08fr\)/);
assert.match(css, /html\[dir='rtl'\]/);
assert.match(concept.version, /^3\./);
assert.match(manifest.version, /^3\./);
console.log('02J-2 Stage 01 final layout test passed');
