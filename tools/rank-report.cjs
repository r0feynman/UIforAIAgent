const fs = require("node:fs"),
  assert = require("node:assert/strict"),
  read = (p) => JSON.parse(fs.readFileSync("artifacts/" + p + ".json"));
const report = {};
for (let id of [144, 145]) {
  const d = read("RS/" + id),
    r = (report[id] = {
      time: d.time,
      url: d.url,
      browser: d.browser,
      diff: d.pixelDifference,
    });
  assert.equal(d.public.controls.length, d.local.controls.length);
  r.controls = d.public.controls.map((x, j) => {
    const y = d.local.controls[j],
      delta = Math.max(...x.box.map((v, k) => Math.abs(v - y.box[k])));
    assert(delta <= 3);
    assert.equal(x.role, y.role);
    return [x.name, y.name, x.box, y.box, +delta.toFixed(2)];
  });
  const pair = (dir) =>
    ["ref", "local"].map((k) => {
      let d = read("planner-" + dir + "/" + id + "-" + k);
      assert.deepEqual(d.errors, []);
      return d;
    });
  const extract = (s) =>
    id === 144
      ? s.text.match(/Into the prompt\s*(\d)/)?.[1]
      : s.text.split("\n").at(-1);
  const [a, b] = pair("probe");
  assert.equal(a.steps.length, b.steps.length);
  r.actions = a.steps.map((s, j) => {
    let t = b.steps[j];
    assert.equal(s.label, t.label);
    assert.equal(extract(s), extract(t));
    assert.equal(s.focus, t.focus);
    return {
      label: s.label,
      state: extract(s),
      focus: t.focus,
      controls: [s, t].map((x) => x.items.map((y) => y[0])),
    };
  });
  r.auto = pair("auto").map((side) => {
    assert.equal(side.steps.length, 25);
    let states = side.steps.map(extract);
    for (let expected of id === 144
      ? ["1", "2", "3"]
      : ["Writing an answer", "Answer stopped", "Answer finished"])
      assert(states.includes(expected));
    if (id === 145)
      assert(
        side.steps.some((s) =>
          s.items.some(
            (x) =>
              x[1] === "separator" &&
              x[0] === "Changed course: Keep it shorter",
          ),
        ),
      );
    return {
      time: side.time,
      states,
      details: side.steps.map((s) =>
        id === 144
          ? s.text.replace(/\s+/g, " ").slice(0, 87)
          : s.items.map((x) => x[0]),
      ),
    };
  });
  console.log(id, r.controls.length, r.actions.length);
}
fs.writeFileSync(
  "verification/rank-stream/results.json",
  JSON.stringify(report, null, 2) + "\n",
);
