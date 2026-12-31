const fs = require("node:fs"),
  assert = require("node:assert/strict");
const read = (file) =>
  JSON.parse(fs.readFileSync("artifacts/" + file + ".json"));
const paths = [
  "review-probe",
  "review-extra",
  "run-paths",
  "run-retry",
  "planner-auto",
];
const report = {};
for (const id of [147, 148, 149]) {
  const pair = read("RD/" + id);
  const a = pair.public.controls,
    b = pair.local.controls;
  assert.equal(a.length, b.length);
  const delta = a.map((c, j) => {
    for (let k of ["role", "disabled", "hit", "name"])
      if (k !== "name" || c.role !== "status") assert.equal(c[k], b[j][k]);
    return [
      c.name,
      b[j].name,
      ...c.box.map((x, k) => +(x - b[j].box[k]).toFixed(2)),
    ];
  });
  const max = Math.max(...delta.flatMap((d) => d.slice(2).map(Math.abs)));
  assert(max <= 3);
  const data = (report[id] = { delta, max, paths: {} });
  let samples = 0;
  const labels = (t) =>
    t
      .replace(/[⬡☑ϟ✓]/g, "")
      .trim()
      .split(",")[0];
  for (const path of paths) {
    if (id === 147 && path === "run-retry") continue;
    const sides = ["ref", "local"].map((k) => read(path + "/" + id + "-" + k));
    const obs = sides.map(({ errors, steps }) => {
      assert.deepEqual(errors, []);
      return steps.map((s) => ({
        step: s.label,
        focus: s.focus,
        states: s.items.map(([name, role, v, disabled]) => [
          name,
          role,
          v,
          disabled,
        ]),
        phase:
          s.text.match(
            [
              /Attempt . at work|Passed after|Rewinding/,
              /\d ruled out/,
              /Writing · steered|Writing|Done|Thinking|Stopped/,
            ][id - 147],
          )?.[0] || "",
        result:
          s.text.match(
            /Fix pushed|Early dinner|Add a day trip|applyCoupon|percent_off|Tests pass|12 tests fail|Not checked yet|Checking this now/,
          )?.[0] || "",
      }));
    });
    assert.equal(obs[0].length, obs[1].length);
    samples += obs[0].length;
    data.paths[path] = { time: sides.map((s) => s.time), observed: obs };
    if (path === "planner-auto") {
      const cycles = obs.map((o) =>
        o.map((t) => t.phase).filter((x, j, r) => x !== r[j - 1]),
      );
      assert.deepEqual(
        ...cycles.map((c) =>
          id === 149 && c[0] === "Thinking" ? c.slice(1) : c,
        ),
      );
    } else {
      for (let [j, x] of obs[0].entries()) {
        let y = obs[1][j];
        assert.equal(x.step, y.step);
        assert.equal(labels(x.focus), labels(y.focus));
        const states = (z) =>
          z.states.map(([n, r, v, d]) => [
            labels(n),
            r,
            r === "treeitem" ? null : v,
            d,
          ]);
        assert.deepEqual(states(x), states(y));
      }
    }
  }
  console.log(id, samples, max);
}
fs.writeFileSync(
  "verification/rewind/results.json",
  JSON.stringify(report, null, 1) + "\n",
);
