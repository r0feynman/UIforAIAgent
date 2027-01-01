const fs = require("node:fs"),
  assert = require("node:assert/strict");
const read = (f) => JSON.parse(fs.readFileSync("artifacts/" + f + ".json"));
const report = {};
for (let id of [159, 160]) {
  const a = read("ST/" + id);
  assert.deepEqual(a.public.size, a.local.size);
  assert.equal(a.public.controls.length, a.local.controls.length);
  const layout = a.public.controls.map((c, j) => {
    const d = a.local.controls[j];
    for (let k of ["name", "role", "disabled", "hit"]) assert.equal(c[k], d[k]);
    return [c.name, ...c.box.map((x, k) => +(x - d.box[k]).toFixed(2))];
  });
  const max = Math.max(...layout.flatMap((x) => x.slice(1).map(Math.abs)));
  assert(max <= 3);
  const data = (report[id] = { layout, max });
  for (let path of ["progress-probe", "progress-auto", "flow-paths"]) {
    const [src, dst] = (data[path] = ["ref", "local"].map((k) => {
      const s = read(path + "/" + id + "-" + k);
      assert.deepEqual(s.errors, []);
      return s.steps.map((t) => ({
        label: t.label,
        focus: t.focus,
        states: t.items.map((x) => [x[0], x[2], x[4]]),
        steps: id === 159 ? (t.text.match(/^\d+$/gm) || []).length : undefined,
        tainted: t.text.includes("Tainted from step 4"),
        guard: t.text.includes("Guardrail: Recipient outside your org"),
        done: /Summary sent · 1 action blocked|Finished thinking/.test(t.text),
      }));
    }));
    const focus = (s) =>
      s.map((t) => [t.label, t.focus.replace(/Thinking \d+s/, "Thinking")]);
    assert.deepEqual(focus(src), focus(dst));
    if (path === "progress-auto") {
      const cycle = (o) =>
        o.map((t) => t.done).filter((v, j, r) => !j || v !== r[j - 1]);
      for (const steps of [src, dst]) {
        assert(steps.some((x) => x.done));
        if (id === 159) assert(steps.some((x) => x.steps === 11 && x.tainted));
      }
      assert.deepEqual(cycle(src), cycle(dst));
    } else if (id === 159) {
      assert.deepEqual(
        src.map((t) => t.guard),
        dst.map((t) => t.guard),
      );
      if (path === "flow-paths") assert(dst[1].guard);
    } else {
      const states = (o) =>
        o.map((t) => t.states.map(([n, v, hit]) => [v, hit]));
      assert.deepEqual(states(src), states(dst));
    }
    console.log(id, path, src.length, max);
  }
}
fs.writeFileSync(
  "verification/steps/results.json",
  JSON.stringify(report, null, 1) + "\n",
);
