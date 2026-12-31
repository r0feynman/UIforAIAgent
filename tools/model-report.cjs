const fs = require("node:fs"),
  assert = require("node:assert/strict");
const report = {};
const read = (f) => JSON.parse(fs.readFileSync("artifacts/" + f + ".json"));
for (let id = 127; id <= 132; id++) {
  const pair = (dir) =>
    ["ref", "local"].map((s) => read(dir + "/" + id + "-" + s));
  const m = read("ML/" + id);
  const row = (report[id] = { url: m.url, browser: m.browser, time: m.time });
  const extract = (side) =>
    side.controls
      .filter((x) => x.hit)
      .map((x) => [x.name.replace(/Pulling \d+%/, "Pulling"), x.box]);
  let [pub, local] =
    id === 129
      ? pair("model-time").map((d) => d.samples)
      : [extract(m.public), extract(m.local)];
  assert.equal(pub.length, local.length);
  row.geometry = pub.map(([name, box], j) => {
    const [other, b] = local[j];
    assert.equal(name, other);
    let delta = Math.max(...box.map((v, k) => Math.abs(v - b[k])));
    assert(delta <= 3, id + " " + name + " " + delta);
    return { name, box, local: b, delta: +delta.toFixed(2) };
  });
  if ([127, 130].includes(id)) {
    row.times = pair("model-time").map((d) => d.samples);
    const names = row.times.map((s) => s.map((x) => x[1]));
    assert.deepEqual(
      names[0].slice(0, id === 127 ? 10 : 5),
      names[1].slice(0, id === 127 ? 10 : 5),
    );
  }
  const dirs =
    id === 130
      ? ["model-run"]
      : id === 127
        ? []
        : id === 128
          ? ["model-probe"]
          : ["model-probe", "model-options"];
  row.paths = dirs.map((dir) => {
    const [a, b] = pair(dir);
    assert.deepEqual(a.errors, []);
    assert.deepEqual(b.errors, []);
    assert.equal(a.steps.length, b.steps.length);
    function state(x) {
      const text = x.text.replace(/\s+/g, " ");
      if (id === 130) return text.match(/Pulling|Verifying|Loading|Ready/)[0];
      if (id === 128)
        return text.match(/\d+(?:\.\d+)? \/ 28 GB|\d of 6 fit at \w+/g);
      if (id === 131) return text.match(/\$0\.\d+|\d+%|Policy v\d+/g);
      return x.items
        .filter(
          (t) =>
            t[4] &&
            ["radio", "option", "switch", "tooltip", "BUTTON"].includes(t[1]),
        )
        .map((t) => t.slice(0, 3));
    }
    return {
      dates: [a.time, b.time],
      states: a.steps.map((x, j) => {
        const y = b.steps[j];
        assert.equal(x.focus, y.focus);
        assert.equal(x.label, y.label);
        assert.deepEqual(state(x), state(y), id + " " + x.label + " " + j);
        return { label: x.label, focus: x.focus, result: state(x) };
      }),
    };
  });
  console.log(
    id,
    row.geometry.length,
    row.paths.map((p) => p.states.length),
  );
}
fs.writeFileSync(
  "verification/model-lab/results.json",
  JSON.stringify(report, null, 2) + "\n",
);
