import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const mustExist = (relative) => {
  const full = path.join(root, relative);
  if (!fs.existsSync(full)) throw new Error(`Missing ${relative}`);
  return full;
};

const website = JSON.parse(fs.readFileSync(mustExist('assets/data/namaa-kb/stages/website.json'), 'utf8'));
const manifest = JSON.parse(fs.readFileSync(mustExist('assets/data/namaa-kb/manifest.json'), 'utf8'));

if (!['1.2.0','1.3.0'].includes(website.version)) throw new Error('website.json version should be 1.2.0 or newer 1.3.0');
if (!['3.9.0','4.0.0'].includes(manifest.version)) throw new Error('manifest version should be 3.9.0 or newer 4.0.0');
if (!website.renderer?.component?.includes('Stage03WebsiteDashboard')) throw new Error('Stage 03 renderer metadata missing');

const stageView = fs.readFileSync(mustExist('dashboard-react/src/stages/StageView.jsx'), 'utf8');
if (!stageView.includes('Stage03WebsiteDashboard')) throw new Error('StageView does not use Stage03WebsiteDashboard');
if (!stageView.includes("stage.id === 'website'")) throw new Error('StageView does not route website stage to renderer');

const output = fs.readFileSync(mustExist('dashboard-react/src/data/websiteOutput.js'), 'utf8');
['buildWebsiteOutput', 'websiteKb', 'agency_service', 'medical_beauty', 'ecommerce'].forEach((token) => {
  if (!output.includes(token)) throw new Error(`websiteOutput missing ${token}`);
});

const component = fs.readFileSync(mustExist('dashboard-react/src/components/Stage03WebsiteDashboard.jsx'), 'utf8');
['DesktopPreview', 'MobilePreview', 'SupportCard', 'Stage03WebsiteDashboard'].forEach((token) => {
  if (!component.includes(token)) throw new Error(`Stage03 component missing ${token}`);
});

const css = fs.readFileSync(mustExist('dashboard-react/src/styles/dashboard-stage03-website-v04b.css'), 'utf8');
['nd-web-stage', 'nd-web-device-desktop', 'nd-web-device-phone', 'nd-web-support-grid'].forEach((token) => {
  if (!css.includes(token)) throw new Error(`Stage03 CSS missing ${token}`);
});

const html = fs.readFileSync(mustExist('project-result.html'), 'utf8');
const assetMatches = [...html.matchAll(/(?:href|src)="(assets\/dashboard-react\/assets\/[^"]+)"/g)].map((m) => m[1]);
if (!assetMatches.length) throw new Error('No dashboard assets referenced in project-result.html');
for (const relative of assetMatches) mustExist(relative);

console.log('Stage 03 Website Preview Renderer QA passed');
