const fs = require("node:fs"),
  assert = require("node:assert/strict");
const read = (f) => JSON.parse(fs.readFileSync("artifacts/" + f + ".json"));
let report = {};
for (const id of [152, 153]) {
  let a = read("WK/" + id);
  assert.equal(a.public.controls.length, a.local.controls.length);
  const layout = a.public.controls.map((x, j) => {
    const y = a.local.controls[j];
    for (const k of ["role", "hit", "disabled", "name"])
      assert.equal(x[k], y[k]);
    return [x.name, ...x.box.map((n, k) => +(n - y.box[k]).toFixed(2))];
  });
  const max = Math.max(...layout.flatMap((x) => x.slice(1).map(Math.abs)));
  assert(max <= 3);
  const item = (report[id] = { max, layout });
  let count = 0;
  for (const path of [
    "task-check",
    "review-probe",
    "schedule-auto",
    "schedule-manual",
  ]) {
    const obs = ["ref", "local"].map((k) => {
      let r = read(path + "/" + id + "-" + k);
      assert.deepEqual(r.errors, []);
      return r.steps.map(({ label, focus, items }) => ({
        label,
        focus,
        states: items
          .filter((x) => ["BUTTON", "radio"].includes(x[1]))
          .map((x) => [x[0], x[2]]),
        grid: items
          .filter((x) => x[1] === "button")
          .map((x) => [x[0].slice(0, 12), ...x.slice(5, 7)]),
      }));
    });
    const [src, dst] = obs;
    count += src.length;
    assert.deepEqual(
      src.map((x) => [x.label, x.focus.slice(0, 15)]),
      dst.map((x) => [x.label, x.focus.slice(0, 15)]),
    );
    if (id === 152) {
      const state = (side) =>
        side
          .map((x) => x.states[0].join())
          .filter((x, j, a) => !j || x !== a[j - 1]);
      assert.deepEqual(state(src), state(dst));
    } else {
      if (path === "schedule-manual")
        for (const side of obs)
          assert(
            side
              .find((x) => x.label === "drop")
              .grid.some(
                ([s, x, y]) =>
                  s.startsWith("Fix the") &&
                  Math.abs(x - 498) < 3 &&
                  Math.abs(y - 283) < 3,
              ),
          );
      if (path === "schedule-auto") {
        const full = (side) => side.find((x) => x.grid.length === 12).grid;
        assert.deepEqual(
          full(src).map((x) => x[0]),
          full(dst).map((x) => x[0]),
        );
      } else
        assert.deepEqual(
          src.map((x) => x.states),
          dst.map((x) => x.states),
        );
    }
    item[path] = obs;
  }
  console.log(id, layout.length, max, count);
}
fs.writeFileSync(
  "verification/schedule/results.json",
  JSON.stringify(report, null, 1) + "\n",
);
