const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
function read(file){ return fs.readFileSync(path.join(root,file),'utf8'); }
const stageView = read('dashboard-react/src/stages/StageView.jsx');
const app = read('dashboard-react/src/App.jsx');
const brandOutput = read('dashboard-react/src/data/brandOutput.js');
const brandComponent = read('dashboard-react/src/components/Stage02BrandDashboard.jsx');
const css = read('dashboard-react/src/styles/dashboard-stage02-brand-v03b.css');
const brandJson = JSON.parse(read('assets/data/namaa-kb/stages/brand.json'));
const manifest = JSON.parse(read('assets/data/namaa-kb/manifest.json'));
function assert(cond,msg){ if(!cond){ console.error('FAIL:',msg); process.exit(1); } }
assert(stageView.includes('Stage02BrandDashboard'), 'StageView must import/use Stage02BrandDashboard');
assert(stageView.includes("stage.id === 'brand'"), 'StageView must route brand stage to dedicated renderer');
assert(app.includes('dashboard-stage02-brand-v03b.css'), 'App must import Stage 02 CSS');
assert(brandOutput.includes('buildBrandOutput'), 'brandOutput builder missing');
assert(brandComponent.includes('nd-brand-dashboard'), 'Stage02BrandDashboard markup missing');
assert(css.includes('.nd-brand-dashboard'), 'Stage 02 CSS missing');
assert(brandJson.version === '1.2.0', 'brand.json version should be 1.2.0');
assert(brandJson.dashboardRenderer?.id === 'stage02_brand_dashboard_v03b', 'brand renderer metadata missing');
assert(manifest.version === '3.4.0', 'manifest version should be 3.4.0');
console.log('PASS namaa-03b-stage02-brand-dashboard-renderer');
