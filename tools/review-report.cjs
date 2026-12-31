const fs = require("node:fs"),
  assert = require("node:assert/strict"),
  read = (p) => JSON.parse(fs.readFileSync("artifacts/" + p + ".json"));
const m = read("Queue/146"),
  a = m.public.controls.filter((x) => x.role !== "tooltip"),
  b = m.local.controls.filter((x) => x.role !== "tooltip");
assert.equal(a.length, b.length);
const controls = a.map((x, j) => {
  const y = b[j],
    delta = +Math.max(...x.box.map((v, k) => Math.abs(v - y.box[k]))).toFixed(
      2,
    );
  assert(delta <= 3);
  assert.equal(x.role, y.role);
  if (j) assert.equal(x.name, y.name);
  assert.equal(x.disabled, y.disabled);
  return [x.name, x.box, y.box, delta];
});
const paths = ["review-probe", "review-extra", "queue"].map((dir) => {
  const [p, q] = ["ref", "local"].map((s) => read(dir + "/146-" + s));
  assert.deepEqual(p.errors, []);
  assert.deepEqual(q.errors, []);
  assert.equal(p.steps.length, q.steps.length);
  const state = (x) => [
    x.focus.slice(0, 12),
    x.items.filter((t) => t[1] !== "tooltip").map((t) => t.slice(0, 4)),
    x.text.match(/\d+ of 32/)[0],
    x.text.match(/Approved with edits|Approved|Rejected · Too risky/),
  ];
  return {
    dir,
    dates: [p.time, q.time],
    steps: p.steps.map((s, j) => {
      let t = q.steps[j];
      assert.equal(s.label, t.label);
      const extract = (x) => JSON.parse(JSON.stringify(state(x)));
      assert.deepEqual(extract(s), extract(t));
      return {
        label: s.label,
        focus: [s.focus, t.focus],
        state: extract(s),
        tooltip: [s, t].map((d) => d.items.some((x) => x[1] === "tooltip")),
      };
    }),
  };
});
fs.writeFileSync(
  "verification/queue/results.json",
  JSON.stringify(
    { url: m.url, time: m.time, browser: m.browser, controls, paths },
    null,
    2,
  ) + "\n",
);
