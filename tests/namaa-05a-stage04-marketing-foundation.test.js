const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
function readJson(rel) {
  return JSON.parse(fs.readFileSync(path.join(root, rel), 'utf8'));
}

const marketing = readJson('assets/data/namaa-kb/stages/marketing.json');
const manifest = readJson('assets/data/namaa-kb/manifest.json');

function assert(condition, message) {
  if (!condition) {
    console.error('FAIL:', message);
    process.exit(1);
  }
}

assert(marketing.version === '1.1.0', 'marketing.json should be version 1.1.0');
assert(marketing.stageBoundary && Array.isArray(marketing.stageBoundary.include), 'stage boundary should exist');
assert(marketing.marketingBlueprint.sections.length >= 7, 'marketing blueprint should have at least seven sections');
assert(marketing.channelRules.moroccoDefaults.length >= 4, 'Morocco channel defaults should include key channels');
['agency_service','medical_beauty','cleaning_service','restaurant_food','ecommerce','real_estate','education_training'].forEach((key) => {
  assert(marketing.categoryProfiles[key], `missing category profile: ${key}`);
  assert(marketing.categoryProfiles[key].priorityChannels.length >= 2, `${key} needs priority channels`);
  assert(marketing.categoryProfiles[key].contentPillars.ar.length >= 3, `${key} needs Arabic content pillars`);
});
assert(manifest.version === '4.2.0', 'manifest should be version 4.2.0');
assert(manifest.stages.marketing.version === '1.1.0', 'manifest should point to marketing 1.1.0');
console.log('PASS: Stage 04 marketing strategy knowledge foundation is valid.');
