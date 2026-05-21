import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const root = path.resolve(process.cwd());
function read(rel) { return fs.readFileSync(path.join(root, rel), 'utf8'); }
function json(rel) { return JSON.parse(read(rel)); }

const marketing = json('assets/data/namaa-kb/stages/marketing.json');
const manifest = json('assets/data/namaa-kb/manifest.json');
assert.equal(marketing.version, '1.2.0');
assert.equal(marketing.renderer.id, 'stage04MarketingDashboard');
assert.equal(manifest.version, '4.3.0');
assert.equal(manifest.stages.marketing.version, '1.2.0');

const stageView = read('dashboard-react/src/stages/StageView.jsx');
assert.match(stageView, /Stage04MarketingDashboard/);
assert.match(stageView, /stage\.id === 'marketing'/);

const app = read('dashboard-react/src/App.jsx');
assert.match(app, /dashboard-stage04-marketing-v05b\.css/);

const output = read('dashboard-react/src/data/marketingOutput.js');
assert.match(output, /buildMarketingOutput/);
assert.match(output, /whatsapp/);
assert.match(output, /meta_ads/);
assert.match(output, /google_search/);
assert.match(output, /linkedin/);

const component = read('dashboard-react/src/components/Stage04MarketingDashboard.jsx');
assert.match(component, /ChannelBoard/);
assert.match(component, /FunnelPath/);
assert.match(component, /ScoreBars/);

const html = read('project-result.html');
const refs = [...html.matchAll(/(?:href|src)="(assets\/dashboard-react\/assets\/index-[^"]+)"/g)].map(m => m[1]);
assert(refs.length >= 2, 'project-result.html should reference built React css/js');
for (const ref of refs) assert(fs.existsSync(path.join(root, ref)), `Missing built asset: ${ref}`);

console.log('05B Stage 04 Marketing renderer QA passed');
