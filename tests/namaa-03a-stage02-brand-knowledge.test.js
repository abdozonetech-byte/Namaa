import fs from 'fs';
import path from 'path';

const root = process.cwd();
const readJson = (p) => JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'));
function assert(condition, message) {
  if (!condition) {
    console.error(`FAIL: ${message}`);
    process.exit(1);
  }
}

const manifest = readJson('assets/data/namaa-kb/manifest.json');
const brand = readJson('assets/data/namaa-kb/stages/brand.json');

assert(manifest.version === '3.4.0', 'manifest version is 3.4.0');
assert(manifest.lastUpgrade === '03A Stage 02 Brand Identity Knowledge Foundation', 'manifest records upgrade 03A');
assert(brand.version === '1.1.0', 'brand KB version is 1.1.0');
assert(brand.dashboardBlueprint?.sections?.length >= 7, 'brand dashboard blueprint has client-facing sections');
assert(Object.keys(brand.brandArchetypes || {}).length >= 4, 'brand archetypes exist');
assert(Object.keys(brand.categoryProfiles || {}).length >= 7, 'category-specific brand profiles exist');
for (const key of ['agency_service','medical_beauty','cleaning_service','restaurant_food','ecommerce','real_estate','education_training']) {
  const profile = brand.categoryProfiles[key];
  assert(profile, `${key} profile exists`);
  assert(profile.brandDirection?.ar && profile.brandDirection?.fr && profile.brandDirection?.en, `${key} has multilingual direction`);
  assert(Array.isArray(profile.paletteRoles) && profile.paletteRoles.length >= 3, `${key} has palette roles`);
  assert(profile.logoIdeas?.ar?.length && profile.logoIdeas?.fr?.length && profile.logoIdeas?.en?.length, `${key} has multilingual logo ideas`);
  assert(Array.isArray(profile.mockups) && profile.mockups.length >= 3, `${key} has mockup plan`);
}
assert(brand.agentRules?.dashboardReadyFields?.includes('logoDirection'), 'brand agent rules include dashboard-ready fields');
console.log('PASS: 03A Stage 02 brand identity knowledge foundation validated');
