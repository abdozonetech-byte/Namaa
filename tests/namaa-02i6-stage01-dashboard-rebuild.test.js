import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const blueprint = readFileSync('dashboard-react/src/data/stageBlueprints.js','utf8');
const card = readFileSync('dashboard-react/src/components/StageSlotCard.jsx','utf8');
const css = readFileSync('dashboard-react/src/styles/dashboard-stage01-morocco-study-rebuild-v02i6.css','utf8');
const concept = JSON.parse(readFileSync('assets/data/namaa-kb/stages/concept.json','utf8'));

assert(/^2\.(?:[6-9]|[1-9][0-9])/.test(concept.version));
['marketSignal','competition','readiness','validation','sources'].forEach((id) => assert.ok(blueprint.includes(`id: '${id}'`), id));
['nd-study-snapshot','nd-study-context','nd-study-market','nd-study-competition','nd-study-readiness','nd-study-validation','nd-study-sources'].forEach((klass) => assert.ok(card.includes(klass), klass));
assert.ok(css.includes('Stage 01 Moroccan Study Dashboard Rebuild'));
assert.ok(css.includes('nd-slot-id-marketSignal'));
console.log('Upgrade 02I-6 Stage 01 dashboard rebuild QA passed');
