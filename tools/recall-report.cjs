const fs = require("node:fs"),
  assert = require("node:assert/strict"),
  read = (p) => JSON.parse(fs.readFileSync("artifacts/" + p + ".json"));
const results = [];
for (const id of [123, 124]) {
  const measurement = read("Recall2/" + id);
  const [remote, local] = [measurement.public, measurement.local].map((d) =>
    d.controls.filter((x) => x.hit),
  );
  assert.equal(remote.length, local.length);
  const controls = remote.map((x, j) => {
    const y = local[j],
      diff = Math.max(...x.box.map((n, k) => Math.abs(n - y.box[k])));
    assert.equal(x.role, y.role);
    if (x.role !== "group") assert.equal(x.name, y.name);
    assert.equal(x.disabled, y.disabled);
    assert(diff <= 3);
    return {
      name: y.name,
      public: x.box,
      local: y.box,
      diff: +diff.toFixed(2),
    };
  });
  const paths = Array.from({ length: id === 123 ? 3 : 2 }, (_, j) => {
    const pair = ["ref", "local"].map((s) =>
      read(
        (id === 123 ? "map-path" : "detail-samples") + j + "/" + id + "-" + s,
      ),
    );
    for (let d of pair) assert.deepEqual(d.errors, []);
    const [pub, loc] = pair;
    assert.equal(pub.steps.length, loc.steps.length);
    const states = pub.steps.map((x, i) => {
      const y = loc.steps[i];
      assert.equal(x.label, y.label);
      const normalize = (s) =>
        s.replace(/Assistant, Personal assistant .*/, "Assistant");
      assert.equal(normalize(x.focus), normalize(y.focus));
      const state = (s) =>
        s.items
          .filter((t) => t[4] && ["switch", "radio"].includes(t[1]))
          .map((t) => t.slice(0, 3));
      assert.deepEqual(state(x), state(y));
      return {
        action: x.label,
        focus: x.focus,
        ...(x.focus !== y.focus ? { local: y.focus } : {}),
        state: state(x),
      };
    });
    return { dates: pair.map((x) => x.time), states };
  });
  console.log(
    id,
    Math.max(...controls.map((x) => x.diff)),
    paths.map((p) => p.states.length),
  );
  results.push({
    id,
    doc: measurement.url,
    browser: measurement.browser,
    controls,
    paths,
  });
}
fs.writeFileSync(
  "verification/recall/summary.json",
  JSON.stringify(results, null, 2) + "\n",
);
