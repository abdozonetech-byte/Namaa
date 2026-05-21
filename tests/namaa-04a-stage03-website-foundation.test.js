
import fs from 'node:fs';
import assert from 'node:assert/strict';

const website = JSON.parse(fs.readFileSync('assets/data/namaa-kb/stages/website.json', 'utf8'));
const manifest = JSON.parse(fs.readFileSync('assets/data/namaa-kb/manifest.json', 'utf8'));

assert.equal(website.version, '1.1.0');
assert.equal(website.lastUpgrade, '04A Stage 03 Website Preview Knowledge Foundation');
assert.ok(website.websiteArchetypes.conversion_landing);
assert.ok(website.websiteArchetypes.trust_service_site);
assert.ok(website.devicePreviewSpec.desktop);
assert.ok(website.devicePreviewSpec.mobile);
assert.ok(Array.isArray(website.coreSections));
assert.ok(website.coreSections.length >= 7);

const requiredProfiles = ['agency_service','medical_beauty','cleaning_service','restaurant_food','ecommerce','real_estate','education_training'];
for (const key of requiredProfiles) {
  assert.ok(website.categoryProfiles[key], `Missing category profile ${key}`);
  assert.ok(website.categoryProfiles[key].websiteType, `Missing website type for ${key}`);
  assert.ok(Array.isArray(website.categoryProfiles[key].mustHaveSections), `Missing sections for ${key}`);
  assert.ok(website.categoryProfiles[key].mustHaveSections.includes('hero'), `Hero required for ${key}`);
}

assert.equal(manifest.version, '3.8.0');
assert.equal(manifest.stageMetadata.website.upgrade, '04A');
console.log('Upgrade 04A Stage 03 website knowledge foundation QA passed.');
