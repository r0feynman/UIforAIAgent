const assert = require("node:assert/strict"),
  fs = require("node:fs"),
  { resolve } = require("node:path");
const dir = resolve("artifacts", process.env.RUN || "onboarding");
const report = [];
for (const [id, count] of [
  [248, 7],
  [249, 7],
  [250, 18],
  [251, 8],
]) {
  const read = (side) =>
    JSON.parse(
      fs.readFileSync(resolve(dir, id + "-" + side + ".json"), "utf8"),
    );
  const a = read("ref"),
    b = read("local");
  for (const row of [a, b]) {
    assert.equal(row.id, id);
    assert.equal(row.steps.length, count);
    assert.deepEqual(row.errors, []);
  }
  assert.equal(a.browser, b.browser);
  assert.deepEqual(a.viewport, b.viewport);
  let max = 0,
    controls = 0;
  const steps = a.steps.map((v, j) => {
    const w = b.steps[j],
      { motion: refMotion, nodes: r, ...ref } = v,
      { motion: localMotion, nodes: l, ...local } = w;
    assert.deepEqual(local, ref);
    assert.equal(l.length, r.length);
    assert.ok(l.length > 5);
    const observations = r.map((row, n) => {
      const [label, value, disabled, checked, focused, box, hit] = row,
        other = l[n];
      assert.deepEqual(other.slice(0, 5), row.slice(0, 5));
      assert.equal(other[6], hit);
      const delta = Math.max(...box.map((x, k) => Math.abs(x - other[5][k])));
      max = Math.max(max, delta);
      controls++;
      assert.ok(delta <= 3, id + " " + v.label + " " + label + " " + delta);
      return {
        label,
        value,
        disabled,
        checked,
        focused,
        hit,
        referenceBox: box,
        localBox: other[5],
      };
    });
    return { ...ref, refMotion, localMotion, observations };
  });
  report.push({
    id,
    referenceTime: a.time,
    localTime: b.time,
    browser: a.browser,
    viewport: a.viewport,
    maxDelta: +max.toFixed(2),
    controls,
    steps,
  });
  console.log(id, count, controls, max.toFixed(2));
}
fs.writeFileSync(
  resolve(dir, "comparison.json"),
  "[\n" + report.map((x) => JSON.stringify(x)).join(",\n") + "\n]\n",
);
