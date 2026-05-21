
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const cities = JSON.parse(fs.readFileSync(path.join(root, 'assets/data/namaa-kb/geo/morocco-cities.json'), 'utf8')).cities;
const js = fs.readFileSync(path.join(root, 'assets/js/namaa.js'), 'utf8');
function assert(cond, msg){ if(!cond){ throw new Error(msg); } }
const required = ['el_jadida','mohammedia','berrechid','taroudant','tetouan','nador','fes','marrakech','agadir','casablanca'];
for (const id of required){
  const city = cities.find(c => c.id === id);
  assert(city, `Missing city ${id}`);
  assert(city.distanceFromRegionalHub && typeof city.distanceFromRegionalHub.approxRoadKm === 'number', `Missing distance for ${id}`);
}
assert(js.includes('distanceFromRegionalHub'), 'namaa.js must embed distanceFromRegionalHub data');
assert(js.includes('approxRoadKm'), 'namaa.js must embed approxRoadKm data');
assert(js.includes('تقريباً ${d.approxRoadKm} كم من'), 'Arabic distance label logic missing');
assert(js.includes('env. ${d.approxRoadKm} km de'), 'French distance label logic missing');
assert(js.includes('approx. ${d.approxRoadKm} km from'), 'English distance label logic missing');
for (const id of ['el_jadida','taroudant','tetouan','nador']){
  assert(js.includes(`"id":"${id}"`) || js.includes(`'id':'${id}'`), `Embedded city missing in JS: ${id}`);
}
console.log('Upgrade 02H distance embed verification passed');
