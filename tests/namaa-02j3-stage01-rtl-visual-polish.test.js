import fs from 'fs';
import path from 'path';

const root = process.cwd();
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const exists = (p) => fs.existsSync(path.join(root, p));

const app = read('dashboard-react/src/App.jsx');
const component = read('dashboard-react/src/components/Stage01ExecutiveDashboard.jsx');
const css = read('dashboard-react/src/styles/dashboard-stage01-final-polish-v02j3.css');
const concept = JSON.parse(read('assets/data/namaa-kb/stages/concept.json'));
const manifest = JSON.parse(read('assets/data/namaa-kb/manifest.json'));
const html = read('project-result.html');

function assert(condition, message) {
  if (!condition) {
    console.error(`FAIL: ${message}`);
    process.exit(1);
  }
}

assert(app.includes("dashboard-stage01-final-polish-v02j3.css"), 'App imports the 02J-3 polish CSS layer');
assert(component.includes('nd-j2-hero-summary'), 'Stage01ExecutiveDashboard has executive hero summary');
assert(component.includes('nd-j2-column-header'), 'Stage01ExecutiveDashboard has evidence/decision column headers');
assert(css.includes('html[dir=\'rtl\'] .nd-stage-concept'), 'CSS contains scoped Arabic RTL polish rules');
assert(css.includes('.nd-stage-concept .nd-j2-grid'), 'CSS contains scoped final grid polish');
assert(css.includes('nd-j2-source-grid'), 'CSS keeps sources compact');
assert(/^3\./.test(concept.version), 'concept.json remains in the 3.x Stage 01 dashboard family');
assert(concept.finalLayoutPolish?.upgrade === '02J-3', 'concept.json records 02J-3 final polish metadata');
assert(/^3\./.test(manifest.version), 'manifest remains in the 3.x Stage 01 dashboard family');
assert(['02J-3 Stage 01 Arabic RTL Visual Polish', '02J-4 Stage 01 Executive Dashboard QA with Real Projects'].includes(manifest.lastUpgrade), 'manifest records the latest 02J dashboard upgrade');

const refs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]).filter((ref) => ref.startsWith('assets/'));
for (const ref of refs) assert(exists(ref), `HTML asset exists: ${ref}`);

console.log('PASS: 02J-3 Stage 01 Arabic RTL visual polish validated');
