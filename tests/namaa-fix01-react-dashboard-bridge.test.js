#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const htmlPath = path.join(root, 'project-result.html');
const html = fs.readFileSync(htmlPath, 'utf8');

function fail(message) {
  console.error(`❌ ${message}`);
  process.exit(1);
}

function ok(message) {
  console.log(`✅ ${message}`);
}

const cssMatches = [...html.matchAll(/<link[^>]+href="([^"]*assets\/dashboard-react\/assets\/[^"\s]+\.css)"/g)].map(m => m[1]);
const jsMatches = [...html.matchAll(/<script[^>]+type="module"[^>]+src="([^"]*assets\/dashboard-react[^"\s]+\.js)"/g)].map(m => m[1]);

if (cssMatches.length !== 1) fail(`Expected exactly one React dashboard CSS asset, found ${cssMatches.length}.`);
if (jsMatches.length !== 1) fail(`Expected exactly one React dashboard JS module asset, found ${jsMatches.length}.`);

const [cssHref] = cssMatches;
const [jsSrc] = jsMatches;

if (cssHref.startsWith('/')) fail(`React CSS path must be relative, got ${cssHref}`);
if (jsSrc.startsWith('/')) fail(`React JS path must be relative, got ${jsSrc}`);
if (jsSrc.includes('dashboard-react./')) fail(`React JS path contains malformed dashboard-react./ segment: ${jsSrc}`);
if (cssHref.includes('dashboard-react./')) fail(`React CSS path contains malformed dashboard-react./ segment: ${cssHref}`);

for (const rel of [cssHref, jsSrc]) {
  const assetPath = path.join(root, rel);
  if (!fs.existsSync(assetPath)) fail(`Referenced asset does not exist: ${rel}`);
  const stat = fs.statSync(assetPath);
  if (!stat.size) fail(`Referenced asset is empty: ${rel}`);
}

if (!html.includes('NAMAA_REACT_DASHBOARD_READY')) fail('React bridge ready callback is missing.');
if (!html.includes('namaa-react-dashboard-root')) fail('React root element is missing.');
if (!html.includes('namaa-legacy-dashboard-fallback')) fail('Legacy fallback container is missing for emergency fallback.');

ok(`React CSS bridge points to existing file: ${cssHref}`);
ok(`React JS bridge points to existing file: ${jsSrc}`);
ok('React dashboard bridge is valid.');
