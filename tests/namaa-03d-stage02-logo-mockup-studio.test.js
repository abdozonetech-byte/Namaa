import fs from 'node:fs';
import assert from 'node:assert/strict';

const brand = JSON.parse(fs.readFileSync('assets/data/namaa-kb/stages/brand.json', 'utf8'));
assert.ok(/^1\.(4|5)\.0$/.test(brand.version));
assert.ok(brand.premiumMockupSystem, 'premium mockup system metadata missing');
for (const [id, profile] of Object.entries(brand.categoryProfiles)) {
  assert.ok(Array.isArray(profile.applicationSurfaces), `application surfaces missing for ${id}`);
  assert.ok(profile.applicationSurfaces.length >= 3, `not enough surfaces for ${id}`);
  assert.ok(profile.logoConstruction, `logo construction missing for ${id}`);
}
const component = fs.readFileSync('dashboard-react/src/components/Stage02BrandDashboard.jsx', 'utf8');
assert.match(component, /BrandMockupStudio/);
assert.match(component, /UsageNote/);
const output = fs.readFileSync('dashboard-react/src/data/brandOutput.js', 'utf8');
assert.match(output, /buildMockupStudio/);
assert.match(output, /buildUsageNote/);
const css = fs.readFileSync('dashboard-react/src/styles/dashboard-stage02-brand-v03b.css', 'utf8');
assert.match(css, /nd-brand-mockup-studio-grid/);
assert.match(css, /Upgrade 03D/);
console.log('03D Stage 02 logo/mockup studio QA passed');
