const fs = require("node:fs"),
  path = require("node:path"),
  assert = require("node:assert/strict");
const report = {};
const name = (s) => s;
for (const [j, [group, count]] of [
  ["done", 6],
  ["create", 9],
  ["artifacts", 10],
  ["panel", 9],
  ["decision", 2],
  ["tabs", 8],
  ["active", 17],
  ["agents", 1],
].entries()) {
  const [a, b] = ["ref", "local"].map((k) =>
    JSON.parse(
      fs.readFileSync(
        path.resolve("artifacts", "tasks" + j, "219-" + k + ".json"),
      ),
    ),
  );
  const steps = [];
  for (const d of [a, b]) {
    assert.deepEqual(d.errors, []);
    assert.equal(d.steps.length, count);
  }
  let elements = 0,
    tooltipCount = 0;
  for (const [i, s] of a.steps.entries()) {
    const t = b.steps[i];
    assert.equal(t.label, s.label);
    if (s.label === "decide") {
      for (const v of [s, t]) assert.ok(v.text.includes("Inbox"));
      steps.push({ event: "decide", route: "inbox", max: 0 });
      continue;
    }
    assert.equal(name(t.focus), name(s.focus));
    for (const v of [s, t]) {
      tooltipCount += v.items.filter((r) => r[1] === "tooltip").length;
      v.items = v.items.filter((r) => r[1] !== "tooltip");
    }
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
    tooltipCount,
    elements,
    steps,
  };
  console.log(group, elements, Math.max(...steps.map((s) => s.max)));
}
fs.writeFileSync(
  path.join(__dirname, "tasks.json"),
  JSON.stringify(report, null, 2) + "\n",
);
