
const fs = require('fs');
const path = require('path');
const assert = require('assert');

const root = path.resolve(__dirname, '..');
const legacyFactory = fs.readFileSync(path.join(root, 'assets/js/namaa-factory.js'), 'utf8');
const reactFactoryState = fs.readFileSync(path.join(root, 'factory-react/src/utils/projectFactoryState.js'), 'utf8');
const app = fs.readFileSync(path.join(root, 'factory-react/src/App.jsx'), 'utf8');

assert(legacyFactory.includes('function buildFullBrief(raw)'), 'legacy Factory must build a full canonical brief');
assert(legacyFactory.includes('dashboardDefaultStage: \'concept\''), 'legacy Factory result state must default Dashboard to concept');
assert(legacyFactory.includes('brief: fullBrief'), 'legacy Factory must store the full brief in result state');
assert(legacyFactory.includes('marketDisplay'), 'legacy Factory result must preserve display market separately');
assert(legacyFactory.includes("safeSet(DASHBOARD_ACTIVE_STAGE_KEY, 'concept')"), 'legacy Factory must prepare Stage 01 dashboard routing');

assert(reactFactoryState.includes('const marketDisplay ='), 'React Factory must compute marketDisplay');
assert(reactFactoryState.includes('marketDisplay,'), 'React Factory result must include marketDisplay');
assert(reactFactoryState.includes('brief: fullBrief'), 'React Factory completion must persist the full brief');
assert(!/city:\s*market,/.test(reactFactoryState), 'React Factory must not overwrite city with display market');
assert(app.includes('result.marketDisplay || result.marketLabel || result.cityLabel || result.city'), 'React Factory UI must display the human market label safely');

console.log('Upgrade Fix 05 QA passed: Factory preserves full brief and display market labels.');
