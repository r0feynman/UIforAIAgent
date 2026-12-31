const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const run = process.argv[2] || "team";
const [ref, local] = ["ref","local"].map(k => JSON.parse(
  fs.readFileSync(path.resolve("artifacts",run,k+".json"),"utf8")
));
for (const data of [ref,local]) {
  assert.deepEqual(data.errors, []);
  assert.equal(Object.keys(data.steps).length, 35);
}
assert.equal(ref.browser,local.browser);
const steps=[];
let count=0;
for (const [name,a] of Object.entries(ref.steps)) {
  const b=local.steps[name];
  assert.equal(a.focus,b.focus,name);
  assert.equal(a.modal,b.modal,name);
  assert.equal(a.rows.length,b.rows.length,name);
  let max=0;
  const gaps=[];
  for(const [i,r] of a.rows.entries()) {
    const s=b.rows[i];
    assert.deepEqual(r.slice(0,5),s.slice(0,5),name+" "+i);
    const delta=+Math.max(...r.slice(5).map((x,j)=>Math.abs(x-s[5+j]))).toFixed(2);
    max=Math.max(delta,max);
    if(delta>3) gaps.push({row:i,button:r[0],delta,publicBox:r.slice(5),localBox:s.slice(5)});
    count++;
  }
  if(name==="initial") assert.ok(max<=3);
  steps.push({name,rows:a.rows.length,focus:a.focus,dialog:a.modal,max,gaps});
}
const effects = [ref,local].map(s=>s.steps.initial.effects);
const durations = effects.map(e=>e.map(k=>Number(k.split("/").at(-1))).sort((a,b)=>a-b));
assert.deepEqual(durations[0],durations[1]);
const report={browser:ref.browser,viewport:[1440,900],publicTime:ref.time,localTime:local.time,count,effects,steps};
fs.writeFileSync(path.join(__dirname,"results.json"),JSON.stringify(report,null,2)+"\n");
console.log(steps.length,count,steps[0].max,Math.max(...steps.map(s=>s.max)),durations[0]);
