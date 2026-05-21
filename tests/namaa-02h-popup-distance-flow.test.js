const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
function readJson(p){ return JSON.parse(fs.readFileSync(path.join(root,p),'utf8')); }
function assert(cond,msg){ if(!cond){ throw new Error(msg); } }
const cities = readJson('assets/data/namaa-kb/geo/morocco-cities.json').cities;
const regions = readJson('assets/data/namaa-kb/geo/morocco-regions.json').regions;
assert(regions.length === 12, 'Expected 12 Morocco regions');
assert(cities.length >= 90, 'Expected broad Morocco city coverage');
for (const city of cities) {
  assert(city.distanceFromRegionalHub, `Missing distance object for ${city.id}`);
  assert(typeof city.distanceFromRegionalHub.approxRoadKm === 'number', `Missing approximate km for ${city.id}`);
  assert(city.distanceFromRegionalHub.hubName && city.distanceFromRegionalHub.hubName.ar && city.distanceFromRegionalHub.hubName.fr && city.distanceFromRegionalHub.hubName.en, `Missing multilingual hub name for ${city.id}`);
}
const js = fs.readFileSync(path.join(root,'assets/js/namaa.js'),'utf8');
assert(js.includes('const steps = [0,2,3]'), 'Popup visible flow should skip project stage step');
assert(!js.includes('if(state.step===1 && !d.stage)'), 'Stage validation should be removed from the visible popup flow');
assert(js.includes('تقريباً ${d.approxRoadKm} كم من'), 'Arabic distance label missing');
assert(js.includes('approx. ${d.approxRoadKm} km from'), 'English distance label missing');
assert(js.includes('env. ${d.approxRoadKm} km de'), 'French distance label missing');
const byId = Object.fromEntries(cities.map(c => [c.id, c]));
assert(byId.el_jadida.distanceFromRegionalHub.approxRoadKm > 0, 'El Jadida must show distance from Casablanca');
assert(byId.agadir.distanceFromRegionalHub.approxRoadKm === 0, 'Agadir must be Souss-Massa hub');
assert(byId.taroudant.distanceFromRegionalHub.approxRoadKm > 0, 'Taroudant must show distance from Agadir');
console.log('Upgrade 02H popup distance + simplified flow QA passed');
