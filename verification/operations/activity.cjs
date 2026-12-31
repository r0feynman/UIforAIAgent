const fs = require("node:fs"),
  path = require("node:path"),
  assert = require("node:assert/strict");
const report = {};
const name = (s) => s.replace(/^\d\d:\d\d, /, "");
for (const [group, count] of [
  ["rows", 12],
  ["panel", 11],
  ["filters", 13],
]) {
  const [a, b] = ["ref", "local"].map((k) =>
    JSON.parse(
      fs.readFileSync(
        path.resolve(
          "artifacts",
          (process.env.RUN || "activity") + "-" + group,
          "198-" + k + ".json",
        ),
      ),
    ),
  );
  const steps = [];
  for (const d of [a, b]) {
    assert.deepEqual(d.errors, []);
    assert.equal(d.steps.length, count);
  }
  let elements = 0;
  for (const [i, s] of a.steps.entries()) {
    const t = b.steps[i];
    assert.equal(t.label, s.label);
    assert.equal(name(t.focus), name(s.focus));
    assert.equal(t.items.length, s.items.length);
    let max = 0;
    for (const [k, r] of s.items.entries()) {
      const u = t.items[k];
      assert.equal(name(u[0]), name(r[0]));
      assert.deepEqual(u.slice(1, 5), r.slice(1, 5));
      max = Math.max(max, ...r.slice(5).map((x, j) => Math.abs(x - u[j + 5])));
      elements++;
    }
    assert.ok(max <= 3, s.label + " " + max);
    steps.push({
      event: s.label,
      focus: name(s.focus),
      selected: s.items.filter((r) => r[2] === "true").map((r) => name(r[0])),
      width: s.items.find((r) => r[1] === "separator")?.[2] || null,
      elements: s.items.length,
      max: +max.toFixed(2),
    });
  }
  report[group] = {
    url: a.doc,
    browser: a.browser,
    publicTime: a.time,
    localTime: b.time,
    elements,
    steps,
  };
  console.log(group, elements, Math.max(...steps.map((s) => s.max)));
}
fs.writeFileSync(
  path.join(__dirname, "activity.json"),
  JSON.stringify(report, null, 2) + "\n",
);
