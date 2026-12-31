const fs = require("node:fs"),
  assert = require("node:assert/strict");
const read = (f) => JSON.parse(fs.readFileSync("artifacts/" + f + ".json"));
let report = {};
for (let id of [150, 151]) {
  let a = read("TW/" + id);
  assert.equal(a.public.controls.length, a.local.controls.length);
  let delta = a.public.controls.map((x, j) => {
    let y = a.local.controls[j];
    for (let k of ["role", "hit", "disabled"]) assert.equal(x[k], y[k]);
    if (x.role !== "progressbar") assert.equal(x.name, y.name);
    return [x.name, y.name, ...x.box.map((n, k) => +(n - y.box[k]).toFixed(2))];
  });
  let max = Math.max(...delta.flatMap((d) => d.slice(2).map(Math.abs)));
  assert(max <= 3);
  report[id] = { max, delta };
  for (let path of ["task-check", "review-probe"]) {
    let [pub, local] = ["ref", "local"].map((k) => {
      let r = read(path + "/" + id + "-" + k);
      assert.deepEqual(r.errors, []);
      return r.steps.map(({ label, items, focus }) => [
        label,
        focus,
        ...items.map((t) => t[2]),
      ]);
    });
    assert.deepEqual(
      pub.map((x) => x.slice(0, 2)),
      local.map((x) => x.slice(0, 2)),
    );
    if (id === 151) assert.deepEqual(pub, local);
    let differences = pub.map((x, j) => Math.abs(x.at(-1) - local[j].at(-1)));
    if (path === "task-check" && id === 150)
      for (let samples of [pub, local]) {
        assert(samples.some((t) => t.at(-1) == 100));
        assert(samples.at(-1).at(-1) < 40);
      }
    console.log(id, path, pub.length, max, Math.max(...differences));
    report[id][path] = { pub, local, differences };
  }
}
fs.writeFileSync(
  "verification/task-window/results.json",
  JSON.stringify(report, null, 1) + "\n",
);
