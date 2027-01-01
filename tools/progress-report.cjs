const fs = require("node:fs"),
  assert = require("node:assert/strict");
const read = (f) => JSON.parse(fs.readFileSync("artifacts/" + f + ".json"));
const report = {};
for (let id of [154, 155, 156]) {
  const a = read("PR/" + id);
  assert.equal(a.public.controls.length, a.local.controls.length);
  const layout = a.public.controls.map((c, j) => {
    const d = a.local.controls[j];
    for (let k of ["name", "role", "disabled", "hit"]) assert.equal(c[k], d[k]);
    return [c.name, ...c.box.map((x, k) => +(x - d.box[k]).toFixed(2))];
  });
  const max = Math.max(...layout.flatMap((x) => x.slice(1).map(Math.abs)));
  assert(max <= 3);
  const data = (report[id] = { layout, max });
  for (let path of id === 155
    ? ["progress-probe"]
    : ["progress-probe", "progress-auto"]) {
    const both = ["ref", "local"].map((k) => {
      const s = read(path + "/" + id + "-" + k);
      assert.deepEqual(s.errors, []);
      return s.steps.map((t) => ({
        label: t.label,
        focus: t.focus,
        phase:
          id === 154
            ? t.text.match(/Round . · \w+|Passed in 3 rounds/)?.[0]
            : undefined,
        controls: t.items.map((x) => x.slice(0, 4)),
      }));
    });
    const [src, dst] = (data[path] = both);
    assert.deepEqual(
      src.map((x) => [x.label, x.focus]),
      dst.map((x) => [x.label, x.focus]),
    );
    if (id === 154 && path === "progress-auto") {
      const sequence = (x) =>
        x.map((t) => t.phase).filter((p, j, r) => !j || r[j - 1] !== p);
      assert.deepEqual(sequence(src), sequence(dst));
    } else if (id === 156 && path === "progress-auto") {
      for (let prefix of ["vendor:", "order_id:", "start_date:"]) {
        const final = (s) =>
          s.find(
            (t) =>
              t.controls[3][0].startsWith(prefix) &&
              t.controls.every((c) => !c[3]),
          ).controls;
        assert.deepEqual(final(src), final(dst));
      }
    } else
      assert.deepEqual(
        src.map((x) => x.controls),
        dst.map((x) => x.controls),
      );
    console.log(id, path, max, src.length);
  }
}
fs.writeFileSync(
  "verification/progress/results.json",
  JSON.stringify(report, null, 1) + "\n",
);
