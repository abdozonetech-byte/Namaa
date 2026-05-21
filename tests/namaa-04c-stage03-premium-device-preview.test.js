import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const root = process.cwd();
const component = fs.readFileSync(path.join(root, 'dashboard-react/src/components/Stage03WebsiteDashboard.jsx'), 'utf8');
const css = fs.readFileSync(path.join(root, 'dashboard-react/src/styles/dashboard-stage03-website-v04b.css'), 'utf8');
const website = JSON.parse(fs.readFileSync(path.join(root, 'assets/data/namaa-kb/stages/website.json'), 'utf8'));
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'assets/data/namaa-kb/manifest.json'), 'utf8'));

assert.equal(website.version, '1.3.0');
assert.equal(manifest.version, '4.0.0');
assert.ok(website.premiumDevicePreview, 'premiumDevicePreview metadata must exist');
assert.match(component, /DesktopPreview/);
assert.match(component, /MobilePreview/);
assert.match(component, /nd-web-device-stage/);
assert.match(component, /SupportCard/);
assert.match(css, /overflow:auto/);
assert.match(css, /nd-web-device-desktop/);
assert.match(css, /nd-web-device-phone/);
assert.match(css, /nd-web-support-grid/);
assert.match(css, /prefers-reduced-motion/);

console.log('Upgrade 04C Stage 03 premium device preview QA passed.');
