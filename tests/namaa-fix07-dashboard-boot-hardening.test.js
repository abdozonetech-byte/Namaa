const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const htmlPath = path.join(root, 'project-result.html');
const html = fs.readFileSync(htmlPath, 'utf8');

const cssMatch = html.match(/href="(assets\/dashboard-react\/assets\/index-[^"]+\.css)"/);
const jsMatch = html.match(/src="(assets\/dashboard-react\/assets\/index-[^"]+\.js)"/);

if (!cssMatch) throw new Error('React dashboard CSS bundle reference missing from project-result.html');
if (!jsMatch) throw new Error('React dashboard JS bundle reference missing from project-result.html');

for (const ref of [cssMatch[1], jsMatch[1]]) {
  const file = path.join(root, ref);
  if (!fs.existsSync(file)) throw new Error(`Referenced dashboard asset does not exist: ${ref}`);
}

if (!html.includes('NAMAA_REACT_DASHBOARD_ERROR')) {
  throw new Error('Dashboard boot bridge must expose an error handler.');
}
if (!html.includes('hasReactDashboardContent')) {
  throw new Error('Dashboard bridge must verify actual React DOM content before marking ready.');
}
if (!html.includes('onerror="window.NAMAA_REACT_DASHBOARD_ERROR')) {
  throw new Error('Dashboard module script must have an onerror handler.');
}

const js = fs.readFileSync(path.join(root, jsMatch[1]), 'utf8');
const css = fs.readFileSync(path.join(root, cssMatch[1]), 'utf8');

if (!js.includes('data-namaa-react-committed')) {
  throw new Error('React bundle must mark the committed dashboard DOM.');
}
if (!js.includes('nd-error-boundary')) {
  throw new Error('React bundle must include the dashboard error boundary.');
}
if (!js.includes('NAMAA_REACT_DASHBOARD_READY')) {
  throw new Error('React bundle must call the dashboard ready bridge after commit.');
}
if (!css.includes('nd-error-boundary')) {
  throw new Error('Dashboard CSS must style the React error boundary.');
}

console.log('Fix 07 dashboard boot hardening QA passed.');
