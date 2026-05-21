const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const failures = [];
const check = (condition, message) => { if (!condition) failures.push(message); };
const factoryState = fs.readFileSync(path.join(root, 'factory-react/src/utils/projectFactoryState.js'), 'utf8');
const factoryApp = fs.readFileSync(path.join(root, 'factory-react/src/App.jsx'), 'utf8');
const dashboardBridge = fs.readFileSync(path.join(root, 'dashboard-react/src/utils/projectStateBridge.js'), 'utf8');
const projectHtml = fs.readFileSync(path.join(root, 'project-result.html'), 'utf8');
const factoryHtml = fs.readFileSync(path.join(root, 'factory.html'), 'utf8');

check(factoryState.includes("DASHBOARD_ACTIVE_STAGE_KEY = 'namaa_react_dashboard_active_stage'"), 'Factory does not know the React dashboard active-stage key.');
check(factoryState.includes("DASHBOARD_OPEN_CONCEPT_KEY = 'namaa_dashboard_open_stage01_once'"), 'Factory does not set the one-time Stage 01 flag.');
check(factoryState.includes("safeSet(DASHBOARD_ACTIVE_STAGE_KEY, 'concept')"), 'Factory completion does not force active stage to concept.');
check(factoryState.includes("dashboardDefaultStage: 'concept'"), 'Result state does not document the default Stage 01 dashboard stage.');
check(factoryApp.includes('prepareDashboardEntry()'), 'Factory dashboard entry links do not prepare Stage 01 before navigation.');
check(dashboardBridge.includes('dashboardOpenConceptOnce'), 'Dashboard bridge does not read the one-time Stage 01 flag.');
check(dashboardBridge.includes("stage === 'creative'") && dashboardBridge.includes("return 'concept'"), 'Dashboard bridge does not protect against stale creative/overview storage.');

const projectJs = projectHtml.match(/assets\/dashboard-react\/assets\/[^"']+\.js/)?.[0];
const factoryJs = factoryHtml.match(/assets\/factory-react\/assets\/[^"']+\.js/)?.[0];
check(projectJs && fs.existsSync(path.join(root, projectJs)), `Dashboard JS asset missing: ${projectJs}`);
check(factoryJs && fs.existsSync(path.join(root, factoryJs)), `Factory JS asset missing: ${factoryJs}`);
check(projectJs && projectHtml.includes(projectJs), 'project-result.html is not using an existing dashboard JS asset.');
check(factoryJs && factoryHtml.includes(factoryJs), 'factory.html is not using an existing factory JS asset.');

if (failures.length) {
  console.error('Fix 03 failed:');
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exit(1);
}
console.log('Fix 03 passed: Factory and Dashboard now force Stage 01 as the first generated view.');
