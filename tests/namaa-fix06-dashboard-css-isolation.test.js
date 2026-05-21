const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const htmlPath = path.join(root, 'project-result.html');
const html = fs.readFileSync(htmlPath, 'utf8');

function assert(condition, message) {
  if (!condition) {
    console.error('FAIL:', message);
    process.exit(1);
  }
}

assert(html.includes('namaa-result-dashboard-isolated'), 'isolated dashboard body class is missing');
assert(!html.includes('assets/css/namaa.css'), 'project-result.html must not load global landing CSS namaa.css');
assert(!html.includes('assets/css/namaa-preai-qa.css'), 'project-result.html must not load landing/preai QA CSS');
assert(!html.includes('assets/css/namaa-landing-recovery.css'), 'project-result.html must not load landing recovery CSS');
assert(!html.includes('assets/css/namaa-mobile-flow-qa.css'), 'project-result.html must not load mobile landing flow CSS');
assert(!html.includes('namaa-motion.js'), 'project-result.html must not load landing motion JS');
assert(!html.includes('namaa-gsap-foundation.js'), 'project-result.html must not load landing GSAP foundation JS');
assert(!html.includes('cdnjs.cloudflare.com/ajax/libs/gsap'), 'project-result.html must not load external GSAP for dashboard');
assert(!/dashboard-v\d+/.test(html), 'old dashboard body version classes should not be present on project-result.html');
assert(!html.includes('dashboard-workspace-v'), 'old workspace body classes should not be present on project-result.html');

const localRefs = Array.from(html.matchAll(/(?:href|src)="(assets\/[^"]+)"/g)).map((m) => m[1]);
assert(localRefs.some((ref) => ref.includes('assets/dashboard-react/assets/') && ref.endsWith('.css')), 'React dashboard CSS bundle is missing');
assert(localRefs.some((ref) => ref.includes('assets/dashboard-react/assets/') && ref.endsWith('.js')), 'React dashboard JS bundle is missing');
for (const ref of localRefs) {
  const cleanRef = ref.split('?')[0].split('#')[0];
  const absolute = path.join(root, cleanRef);
  assert(fs.existsSync(absolute), `local asset reference does not exist: ${ref}`);
}
console.log('PASS: Fix 06 dashboard CSS isolation verified.');
