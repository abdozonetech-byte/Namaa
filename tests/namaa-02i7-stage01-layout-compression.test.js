const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
function read(p){ return fs.readFileSync(path.join(root,p),'utf8'); }
function assert(condition, message){ if(!condition){ throw new Error(message); } }
const app = read('dashboard-react/src/App.jsx');
const css = read('dashboard-react/src/styles/dashboard-stage01-executive-polish-v02i7.css');
const card = read('dashboard-react/src/components/StageSlotCard.jsx');
const concept = JSON.parse(read('assets/data/namaa-kb/stages/concept.json'));
const manifest = JSON.parse(read('assets/data/namaa-kb/manifest.json'));
assert(app.includes('dashboard-stage01-executive-polish-v02i7.css'), 'App must import 02I-7 CSS layer');
assert(css.includes('grid-template-columns: repeat(12'), 'Desktop executive 12-column grid missing');
assert(css.includes('@media (max-width: 1320px)'), 'Medium desktop two-column breakpoint missing');
assert(css.includes('.nd-study-sources'), 'Compact sources styling missing');
assert(card.includes('sources.slice(0, 1)'), 'Inline evidence should be limited to one compact source chip');
assert(/^2\.(?:[7-9]|[1-9][0-9])/.test(concept.version), 'Concept KB version should be >= 2.7.0');
assert(concept.executiveDashboardPolish?.version === '02I-7', 'Executive polish metadata missing');
assert(/^2\.(?:[8-9]|[1-9][0-9])/.test(manifest.version), 'Manifest version should be >= 2.8.0');
console.log('Upgrade 02I-7 layout compression QA passed');
