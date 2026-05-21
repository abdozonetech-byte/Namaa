
import fs from 'node:fs';
import assert from 'node:assert/strict';

const read = (p) => JSON.parse(fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8'));

const manifest = read('assets/data/namaa-kb/manifest.json');
const concept = read('assets/data/namaa-kb/stages/concept.json');
const dataDepth = read('assets/data/namaa-kb/stages/concept-morocco-data-depth.json');

assert.equal(manifest.version, '2.9.0');
assert.equal(concept.version, '2.8.0');
assert.equal(dataDepth.version, '1.0.0');
assert.ok(manifest.stages.conceptDataDepth.path.includes('concept-morocco-data-depth.json'));

const population = dataDepth.officialFacts.find((f) => f.id === 'morocco_population_rgph_2024');
const companies = dataDepth.officialFacts.find((f) => f.id === 'morocco_company_creation_2024');
assert.equal(population.value, '36,828,330');
assert.ok(population.sourceIds.includes('hcp_morocco_statistics'));
assert.equal(companies.value, '95,235');
assert.ok(companies.sourceIds.includes('ompic_creation_company_brand'));

assert.ok(dataDepth.fieldDensityPolicy.exactCompetitorCountRule.includes('Do not display exact competitor counts'));
assert.ok(dataDepth.legalStartDirections.agency_service.sourceIds.includes('cri_invest_platform'));
assert.ok(dataDepth.clientSections.contextFacts.maxFacts <= 4);

const outputFile = fs.readFileSync(new URL('../dashboard-react/src/data/conceptOutput.js', import.meta.url), 'utf8');
assert.ok(outputFile.includes('concept-morocco-data-depth.json'));
assert.ok(outputFile.includes('contextFacts'));
assert.ok(outputFile.includes('marketFacts'));
assert.ok(outputFile.includes('readinessFacts'));

console.log('02I-8 Stage 01 Morocco Data Depth QA passed');
