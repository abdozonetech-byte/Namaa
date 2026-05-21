const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const htmlPath = path.join(root, 'project-result.html');
const html = fs.readFileSync(htmlPath, 'utf8');
const failures = [];
function check(condition, message) { if (!condition) failures.push(message); }
check(html.includes('id="namaa-react-dashboard-root"'), 'React dashboard root is missing.');
const cssMatch = html.match(/href="(assets\/dashboard-react\/assets\/index-[^"]+\.css)"/);
const jsMatch = html.match(/src="(assets\/dashboard-react\/assets\/index-[^"]+\.js)"/);
check(Boolean(cssMatch), 'Verified React CSS bridge path is missing.');
check(Boolean(jsMatch), 'Verified React JS bridge path is missing.');
check(Boolean(cssMatch) && fs.existsSync(path.join(root, cssMatch[1])), 'React CSS file does not exist.');
check(Boolean(jsMatch) && fs.existsSync(path.join(root, jsMatch[1])), 'React JS file does not exist.');
check(!html.includes('v06-shell'), 'Legacy dashboard shell still exists in project-result.html.');
check(!html.includes('Prepared project system'), 'Old overview fallback text still exists.');
check(!html.includes('data-stage-view="overview"'), 'Legacy stage views still exist.');
check(!html.includes('const dashboardUi'), 'Legacy dashboard hydration script still exists.');
check(html.includes('Namaa dashboard could not load.'), 'Lightweight fallback error card is missing.');
check(html.includes('legacy dashboard is disabled'), 'Fallback should clearly indicate legacy dashboard is disabled.');
check(!html.includes('Using legacy fallback dashboard'), 'Old legacy fallback warning still exists.');
if (failures.length) {
  console.error('Fix 02 legacy neutralization failed:');
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exit(1);
}
console.log('Fix 02 passed: legacy dashboard fallback is neutralized and React remains the only dashboard renderer.');
