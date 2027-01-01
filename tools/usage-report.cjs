const fs = require("node:fs"),
  assert = require("node:assert/strict");
const read = (f) => JSON.parse(fs.readFileSync("artifacts/" + f + ".json"));
const report = {};
for (let id of [106, 157, 158]) {
  const a = read("US/" + id);
  assert.deepEqual(a.local.size, a.public.size);
  assert.equal(a.public.controls.length, a.local.controls.length);
  const layout = a.public.controls.map((c, j) => {
    const d = a.local.controls[j];
    for (let k of ["name", "role", "disabled", "hit"]) assert.equal(c[k], d[k]);
    return [c.name, ...c.box.map((x, k) => +(x - d.box[k]).toFixed(2))];
  });
  const max = Math.max(...layout.flatMap((x) => x.slice(1).map(Math.abs)));
  assert(max <= 3);
  const data = (report[id] = { layout, max, frame: a.local.size });
  console.log(id, max);
  if (id === 106) continue;
  for (let path of ["progress-probe", "usage-values"]) {
    const both = ["ref", "local"].map((k) => read(path + "/" + id + "-" + k));
    const [src, dst] = (data[path] = both.map((s) => {
      assert.deepEqual(s.errors, []);
      return s.steps.map((t) => ({
        label: t.label,
        focus: t.focus,
        controls: t.items.map((x) => x.slice(0, 4)),
        message: t.text.match(
          /Use at least 3 characters|That doesn't look like an email address|1 invite|Tokens: loading/,
        )?.[0],
      }));
    }));
    const trace = (s) =>
      s.map((x) => [
        x.label,
        x.focus,
        x.message,
        x.controls
          .filter((c) => ["radio", "BUTTON"].includes(c[1]))
          .map((c) => [c[0], c[2]]),
      ]);
    assert.deepEqual(trace(src), trace(dst));
    if (both[0].series) {
      assert.deepEqual(both[0].series, both[1].series);
      data.series = both[0].series;
    }
    console.log(id, path, src.length);
  }
}
fs.writeFileSync(
  "verification/usage/results.json",
  JSON.stringify(report, null, 1) + "\n",
);
