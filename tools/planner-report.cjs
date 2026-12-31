const fs = require("node:fs"),
  assert = require("node:assert/strict");
const r = {},
  read = (f) => JSON.parse(fs.readFileSync("artifacts/" + f + ".json"));
for (let id of [141, 142, 143]) {
  const m = read("PL/" + id);
  const row = (r[id] = {
    time: m.time,
    doc: m.url,
    browser: m.browser,
    pixel: m.pixelDifference,
  });
  const a = m.public.controls,
    b = m.local.controls;
  assert.equal(a.length, b.length);
  row.controls = a.map((x, j) => {
    const y = b[j],
      delta = +Math.max(...x.box.map((v, k) => Math.abs(v - y.box[k]))).toFixed(
        2,
      );
    assert.equal(x.role, y.role);
    assert(delta <= 3);
    return [x.name, y.name, x.box, y.box, delta];
  });
  const norm = (x) => x.split(/,| \d/)[0];
  const info = (s) => {
    if (id === 141)
      return [
        s.items.filter((x) => x[1] === "slider").map((x) => x[2]),
        s.values,
        s.items.filter((x) => x[1] === "INPUT").length,
      ];
    if (id === 142)
      return s.items.filter((x) => x[2] === "true").map((x) => norm(x[0]));
    return [
      norm(s.focus),
      s.items.filter((x) => x[2] === "true").map((x) => norm(x[0])),
    ];
  };
  const details = (s) =>
    id === 141
      ? s.text
          .replace(/\s+/g, " ")
          .match(/\d+M tokens|Peak .*?\d\d:\d\d|(?:Under|Over) limit/g)
      : id === 142
        ? s.text.replace(/\s+/g, " ").slice(0, 90)
        : s.tiles?.filter((x) => x?.includes("editing")) ||
          s.text.replace(/\s+/g, " ").slice(0, 75);
  row.paths = ["probe", "details", ...(id === 142 ? ["auto"] : [])].map(
    (dir) => {
      const [p, q] = ["ref", "local"].map((side) =>
        read("planner-" + dir + "/" + id + "-" + side),
      );
      assert.deepEqual(p.errors, []);
      assert.deepEqual(q.errors, []);
      assert.equal(p.steps.length, q.steps.length);
      if (id === 142 && dir === "auto")
        for (let d of [p, q])
          assert(
            d.steps.some((s) =>
              s.text.replace(/\s+/g, " ").includes("Reasoned for 11s"),
            ),
          );
      if (id === 143 && dir === "details")
        for (let d of [p, q])
          assert(
            d.steps.some((s) => s.tiles?.some((x) => x?.includes("conflict"))),
          );
      return {
        dir,
        time: [p.time, q.time],
        states: p.steps.map((s, j) => {
          const t = q.steps[j];
          assert.equal(s.label, t.label);
          if (j > 0) assert.deepEqual(info(s), info(t), id + " " + s.label);
          return {
            label: s.label,
            focus: [s.focus, t.focus],
            ref: info(s),
            local: info(t),
            live: [details(s), details(t)],
          };
        }),
      };
    },
  );
  console.log(
    id,
    Math.max(...row.controls.map((x) => x[4])),
    row.paths.map((x) => x.states.length),
  );
}
fs.writeFileSync(
  "verification/planner/results.json",
  JSON.stringify(r, null, 2) + "\n",
);
