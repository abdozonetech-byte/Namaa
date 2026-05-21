import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const root = process.cwd();
const website = JSON.parse(fs.readFileSync(path.join(root, 'assets/data/namaa-kb/stages/website.json'), 'utf8'));
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'assets/data/namaa-kb/manifest.json'), 'utf8'));
const component = fs.readFileSync(path.join(root, 'dashboard-react/src/components/Stage03WebsiteDashboard.jsx'), 'utf8');
const outputSource = fs.readFileSync(path.join(root, 'dashboard-react/src/data/websiteOutput.js'), 'utf8');
const css = fs.readFileSync(path.join(root, 'dashboard-react/src/styles/dashboard-stage03-website-v04b.css'), 'utf8');

assert.equal(website.version, '1.4.0');
assert.equal(manifest.version, '4.1.0');
assert.ok(website.qaMetadata, 'Stage 03 QA metadata must exist');
assert.match(component, /Stage03WebsiteDashboard/);
assert.match(component, /DesktopPreview/);
assert.match(component, /MobilePreview/);
assert.match(component, /DemoHero/);
assert.match(component, /DemoProof/);
assert.match(component, /DemoSections/);
assert.match(component, /DemoCTA/);
assert.match(outputSource, /buildWebsiteOutput/);
assert.match(outputSource, /agency_service/);
assert.match(outputSource, /medical_beauty/);
assert.match(outputSource, /cleaning_service/);
assert.match(outputSource, /restaurant_food/);
assert.match(outputSource, /ecommerce/);
assert.match(outputSource, /education_training/);
assert.match(outputSource, /real_estate/);
assert.match(css, /nd-web-device-stage/);
assert.match(css, /nd-web-support-grid/);
assert.match(css, /overflow:auto/);
assert.match(css, /prefers-reduced-motion/);

const requiredProfiles = ['agency_service','medical_beauty','cleaning_service','restaurant_food','ecommerce','education_training','real_estate'];
for (const profileId of requiredProfiles) {
  const profile = website.categoryProfiles?.[profileId];
  assert.ok(profile, `${profileId} profile must exist`);
  assert.ok(profile.websiteType, `${profileId} must define websiteType`);
  assert.ok(Array.isArray(profile.mustHaveSections) && profile.mustHaveSections.length >= 5, `${profileId} must have website sections`);
  assert.ok(profile.heroAngle?.ar || profile.heroAngle?.fr || profile.heroAngle?.en, `${profileId} must have hero angle`);
  assert.ok(Array.isArray(profile.trustElements) && profile.trustElements.length >= 2, `${profileId} must have trust elements`);
}

const labels = {
  ar: ['معاينة', 'الثقة', 'موبايل', 'واتساب'],
  fr: ['Aperçu', 'Confiance', 'Mobile', 'WhatsApp'],
  en: ['Website preview', 'Trust', 'Mobile', 'WhatsApp']
};
for (const [lang, words] of Object.entries(labels)) {
  for (const word of words) assert.ok(outputSource.includes(word), `websiteOutput must include ${lang} label: ${word}`);
}

const report = requiredProfiles.map((profileId) => ({
  profileId,
  websiteType: website.categoryProfiles[profileId].websiteType,
  sections: website.categoryProfiles[profileId].mustHaveSections.length,
  trustElements: website.categoryProfiles[profileId].trustElements.length,
  status: 'passed'
}));
const reportPath = path.join(root, 'docs/qa/upgrade-04d-stage03-website-real-project-qa-report.json');
fs.mkdirSync(path.dirname(reportPath), { recursive: true });
fs.writeFileSync(reportPath, JSON.stringify({ upgrade: '04D', passed: report.length, total: requiredProfiles.length, cases: report }, null, 2));

console.log('Upgrade 04D Stage 03 website real-project QA passed.');
