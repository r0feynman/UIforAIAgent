const fs = require("node:fs"),
  path = require("node:path"),
  assert = require("node:assert/strict");
const prefix = process.env.RUN || "executions";
const clean = (s) => s.split(" – ")[0];
const title = (s) => s.items.find((r) => r[1] === "tab")?.[0] || null;
const status = (s) =>
  s.items
    .find((r) => r[0].includes(" – ") && r[2] === "true")?.[0]
    .split(", ")[1]
    .replace(/ \d+%$/, "");
const report = {};
for (const branch of ["manual", "Approve", "Reject", "Retry"]) {
  const [a, b] = ["ref", "local"].map((k) =>
    JSON.parse(
      fs.readFileSync(
        path.resolve("artifacts", prefix + "-" + branch, "204-" + k + ".json"),
      ),
    ),
  );
  for (const r of [a, b]) {
    assert.deepEqual(r.errors, []);
    assert.equal(r.steps.length, branch === "manual" ? 15 : 6);
    if (branch !== "manual") {
      assert.equal(
        status(r.steps[1]),
        branch === "Retry" ? "Failed" : "Needs you",
      );
      assert.equal(
        status(r.steps[2]),
        branch === "Reject" ? "Canceled" : "Running",
      );
      assert.equal(
        status(r.steps.at(-1)),
        branch === "Reject" ? "Canceled" : "Done",
      );
    }
  }
  const steps = a.steps.map((r, i) => {
    const t = b.steps[i];
    assert.equal(t.label, r.label);
    assert.equal(clean(t.focus), clean(r.focus));
    const width = (s) => s.items.find((x) => x[1] === "separator")?.[2] || null;
    assert.equal(width(r), width(t));
    if (r.label !== "pause") assert.equal(title(r), title(t));
    const boxes = [];
    for (const row of r.items) {
      const other = t.items.find(
        (x) =>
          x[0].includes(" – ") === row[0].includes(" – ") &&
          clean(x[0]) === clean(row[0]) &&
          x[1] === row[1],
      );
      if (!other) continue;
      boxes.push([
        clean(row[0]),
        +Math.max(
          ...row.slice(5).map((v, j) => Math.abs(v - other[j + 5])),
        ).toFixed(2),
      ]);
    }
    const max = Math.max(...boxes.map((v) => v[1]));
    if (i === 0) {
      assert.equal(boxes.length, 11);
      assert.ok(max <= 3);
    }
    return {
      event: r.label,
      tab: [title(r), title(t)],
      state: [status(r), status(t)],
      width: width(r),
      focus: clean(r.focus),
      count: [r.items.length, t.items.length],
      common: boxes.length,
      max,
      gaps: boxes.filter((r) => r[1] > 3),
    };
  });
  report[branch] = {
    url: a.doc,
    browser: a.browser,
    publicTime: a.time,
    localTime: b.time,
    steps,
  };
  console.log(
    branch,
    steps.length,
    steps[0].max,
    steps.filter((s) => s.max > 3).length,
    steps.filter((s) => s.count[0] !== s.count[1]).length,
  );
}
fs.writeFileSync(
  path.join(__dirname, "executions.json"),
  JSON.stringify(report, null, 2) + "\n",
);
