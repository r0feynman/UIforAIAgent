const fs = require("node:fs"),
  assert = require("node:assert/strict");
const runs = ["ref", "local"].map((s) => {
  const { browser, time, states, errors } = JSON.parse(
    fs.readFileSync("artifacts/queue-progress/125-" + s + ".json"),
  );
  assert.deepEqual(errors, []);
  const rows = states.map(([ms, text]) => [
    ms,
    text
      .replace(/[⑂→⚠✓]/g, "")
      .replace(/\s+/g, " ")
      .trim(),
  ]);
  const start = rows.findIndex((r) => r[1].includes("3 in queue"));
  assert(start > 0);
  return {
    browser,
    time,
    states: rows,
    period: rows[start + 1][0] - rows[0][0],
  };
});
assert(runs.every((run) => run.states.length >= 12));
assert.deepEqual(...runs.map((d) => d.states.slice(0, 12).map((s) => s[1])));
console.log(runs.map((d) => d.period));
fs.writeFileSync(
  "verification/charts/queue.json",
  JSON.stringify(runs, null, 2) + "\n",
);
