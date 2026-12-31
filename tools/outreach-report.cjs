const fs = require("node:fs"),
  assert = require("node:assert/strict");
const read = (s) => JSON.parse(fs.readFileSync("artifacts/" + s + ".json"));
const d = read("OT/122");
const elem = (side) => side.controls.filter((x) => x.role !== "img");
const local = elem(d.local),
  pub = elem(d.public);
assert.equal(pub.length, local.length);
const controls = pub.map((a, j) => {
  const b = local[j],
    name = (s) => s.replaceAll(" ×", "");
  assert.equal(name(a.name), name(b.name));
  assert.equal(a.role, b.role);
  assert.equal(a.disabled, b.disabled);
  assert.equal(a.hit, b.hit);
  const diff = Math.max(...a.box.map((n, k) => Math.abs(n - b.box[k])));
  assert(diff <= 3);
  return { name: a.name, public: a.box, local: b.box, diff: +diff.toFixed(2) };
});
const paths = Array.from({ length: 8 }, (_, j) => {
  const [ref, loc] = ["ref", "local"].map((s) =>
    read((j < 6 ? "outreach" + j : "detail-samples" + (j - 6)) + "/122-" + s),
  );
  assert.deepEqual(ref.errors, []);
  assert.deepEqual(loc.errors, []);
  assert.equal(ref.steps.length, loc.steps.length);
  const steps = ref.steps.map((a, k) => {
    const b = loc.steps[k];
    assert.equal(a.label, b.label);
    assert.equal(a.focus, b.focus);
    function value(x) {
      return x.items
        .filter((c) =>
          /^Send$|^Sent$|^Discard$|^Model: |^Draft with AI$|^Remove /.test(
            c[0],
          ),
        )
        .map((c) => [c[0], c[3]]);
    }
    const result = value(a),
      actual = value(b);
    if (j < 6) assert.deepEqual(result, actual);
    return {
      action: a.label,
      focus: a.focus,
      result,
      ...(JSON.stringify(result) !== JSON.stringify(actual)
        ? { local: actual }
        : {}),
    };
  });
  return { time: [ref.time, loc.time], steps };
});
console.log(
  Math.max(...controls.map((x) => x.diff)),
  paths.map((x) => x.steps.length),
  paths.flatMap((x) => x.steps).filter((s) => s.local).length,
);
fs.writeFileSync(
  "verification/outreach/results.json",
  JSON.stringify({ browser: d.browser, url: d.url, controls, paths }, null, 2) +
    "\n",
);
