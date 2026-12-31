const fs = require("node:fs"),
  assert = require("node:assert/strict");
const folder = "verification/workflow",
  runs = [],
  read = (i, s) =>
    JSON.parse(fs.readFileSync("artifacts/wf" + i + "/265-" + s + ".json"));
const summary = { runs, observations: 0, initial: 0, maxDelta: 0 };
for (let i = 0; i < 12; i++) {
  const pair = ["ref", "local"].map((side) => {
    const d = read(i, side);
    assert.deepEqual(d.errors, []);
    const steps = d.steps.map(({ label, focus, items, values }) => {
      const evidence = { label, focus, values };
      if (i === 2 && label !== "initial") {
        evidence.tab = items
          .filter((x) => x[1] === "tab" && x[2] === "true")
          .map((x) => x[0]);
        if (label === "ended")
          assert(
            items.some((x) => /Test run #1 .*1.96s 3.20 credits/.test(x[0])),
          );
      }
      if (i >= 5)
        evidence.options = items
          .filter((x) => ["option", "menuitem"].includes(x[1]))
          .map((x) => x[0]);
      if (i === 3 || i === 4)
        evidence.nodes = items
          .map((x) => x[0])
          .filter((x) =>
            /^(Connection from|Add node after)|, (Action|Agent|Logic|Tool|Trigger),/.test(
              x,
            ),
          );
      return evidence;
    });
    return { time: d.time, browser: d.browser, doc: d.doc, steps };
  });
  assert.deepEqual(pair[0].steps, pair[1].steps);
  summary.observations += pair[0].steps.length;
  const [pub, local] = pair;
  delete local.steps;
  runs.push({ pub, local });
}
const controls = ["ref", "local"].map((s) =>
  read(0, s).steps[0].items.filter((x) => x[4]),
);
summary.initial = controls[0].length;
assert.equal(summary.initial, 44);
assert.equal(controls[1].length, 44);
summary.controls = controls[0].map((x, j) => {
  const y = controls[1][j],
    describe = (a) => [a[0], a[1].toLowerCase(), ...a.slice(2, 5)];
  assert.deepEqual(describe(x), describe(y));
  const delta = Math.max(...x.slice(5).map((v, k) => Math.abs(v - y[5 + k])));
  assert(delta <= 3, x[0]);
  summary.maxDelta = Math.max(summary.maxDelta, +delta.toFixed(2));
  return { state: describe(x), pub: x.slice(5), local: y.slice(5) };
});
summary.payloadY = ["ref", "local"].map((s) =>
  read(2, s)
    .steps.slice(8)
    .map((step) => step.items.find((x) => x[0] === "Payload")[6]),
);
summary.payloadY[0].forEach((y, i) =>
  assert(Math.abs(y - summary.payloadY[1][i]) <= 3),
);
console.log(
  summary.initial,
  summary.maxDelta,
  summary.observations,
  summary.payloadY,
);
fs.mkdirSync(folder, { recursive: true });
fs.writeFileSync(
  folder + "/summary.json",
  JSON.stringify(summary, null, 2) + "\n",
);
