import fs from 'node:fs';
import assert from 'node:assert/strict';

const read = (file) => fs.readFileSync(file, 'utf8');
const brand = JSON.parse(read('assets/data/namaa-kb/stages/brand.json'));
const manifest = JSON.parse(read('assets/data/namaa-kb/manifest.json'));
const output = read('dashboard-react/src/data/brandOutput.js');
const component = read('dashboard-react/src/components/Stage02BrandDashboard.jsx');
const stageView = read('dashboard-react/src/stages/StageView.jsx');
const css = read('dashboard-react/src/styles/dashboard-stage02-brand-v03b.css');

assert.equal(brand.version, '1.5.0');
assert.equal(manifest.version, '3.7.0');
assert.ok(brand.stage02QaSystem, 'Stage 02 QA metadata missing');
assert.equal(brand.stage02QaSystem.realProjectCases.length, 7, 'Expected 7 real project QA cases');
assert.match(stageView, /stage\.id === 'brand'/, 'Brand stage must use dedicated renderer');
assert.match(component, /Stage02BrandDashboard/, 'Stage 02 component missing');
assert.match(component, /BrandSignalStrip/, 'Signal strip missing');
assert.match(component, /LogoDirectionCard/, 'Logo direction cards missing');
assert.match(component, /BrandMockupStudio/, 'Mockup studio missing');
assert.match(output, /wordmark/);
assert.match(output, /symbol/);
assert.match(output, /combination/);
assert.match(output, /clientNote/);
assert.match(css, /nd-brand-dashboard/);
assert.match(css, /nd-brand-logo-triptych/);
assert.match(css, /nd-brand-mockup-studio-grid/);

const requiredProfiles = ['agency_service','medical_beauty','cleaning_service','restaurant_food','ecommerce','education_training','real_estate'];
for (const id of requiredProfiles) {
  const profile = brand.categoryProfiles[id];
  assert.ok(profile, `Missing brand profile: ${id}`);
  assert.ok(profile.brandDirection?.ar && profile.brandDirection?.fr && profile.brandDirection?.en, `Missing multilingual brand direction: ${id}`);
  assert.ok(Array.isArray(profile.recommendedArchetypes) && profile.recommendedArchetypes.length >= 1, `Missing archetypes: ${id}`);
  assert.ok(Array.isArray(profile.paletteRoles) && profile.paletteRoles.length >= 3, `Missing palette roles: ${id}`);
  assert.ok(profile.typography?.ar && profile.typography?.fr && profile.typography?.en, `Missing typography: ${id}`);
  assert.ok(profile.logoIdeas?.ar?.length >= 2 && profile.logoIdeas?.fr?.length >= 2 && profile.logoIdeas?.en?.length >= 2, `Missing multilingual logo ideas: ${id}`);
  assert.ok(Array.isArray(profile.applicationSurfaces) && profile.applicationSurfaces.length >= 3, `Missing application surfaces: ${id}`);
  assert.ok(profile.logoConstruction?.shapeLanguage && profile.logoConstruction?.validation, `Missing logo construction rule: ${id}`);
}

const forbiddenClientLeaks = ['fallback mode', 'source id', 'registry id', 'JSON file', 'renderer instruction'];
const componentLower = component.toLowerCase();
for (const term of forbiddenClientLeaks) {
  assert.ok(!componentLower.includes(term), `Client-facing component leaks internal wording: ${term}`);
}

console.log('03E Stage 02 brand identity real-project QA passed');
