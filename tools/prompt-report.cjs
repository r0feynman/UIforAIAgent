const fs = require("node:fs"),
  assert = require("node:assert/strict");
const report = {},
  read = (p) => JSON.parse(fs.readFileSync("artifacts/" + p + ".json"));
for (let i = 138; i <= 140; i++) {
  const m = read("PT/" + i),
    r = (report[i] = {
      time: m.time,
      url: m.url,
      browser: m.browser,
      commit: m.commit,
      pixel: m.pixelDifference,
    });
  const a = m.public.controls.filter((x) => x.role !== "path"),
    b = m.local.controls.filter((x) => x.role !== "path");
  r.geometry = b.map((x) => {
    const other = a.find(
      (y) =>
        y.role === x.role &&
        (y.name === x.name ||
          ["group", "status"].includes(y.role) ||
          (i === 139 && y.name.split(",")[0] === x.name.split(",")[0])),
    );
    assert(other, x.name);
    let delta = +Math.max(
      ...other.box.map((v, j) => Math.abs(v - x.box[j])),
    ).toFixed(2);
    if (x.name !== "Open") assert(delta <= 3, x.name + " " + delta);
    return [x.role, x.name, other.box, x.box, delta];
  });
  if (i === 138) {
    r.openAfterTransition = ["ref", "local"].map((side) =>
      read("prompt-extra/138-" + side)
        .steps.find((x) => x.label === "complete")
        .items.at(-1),
    );
    assert.deepEqual(...r.openAfterTransition);
  }
  r.paths = ["run-probe1", "prompt-extra"].map((dir) => {
    const [a, b] = ["ref", "local"].map((k) => read(dir + "/" + i + "-" + k));
    for (const d of [a, b]) assert.deepEqual(d.errors, []);
    assert.equal(a.steps.length, b.steps.length);
    const norm = (t) => t.replace(/, (Writer is answering|stopped)/g, "");
    const extract = (s) => s.items.map((x) => [norm(x[0]), x[2], x[3]]);
    return {
      time: [a.time, b.time],
      steps: a.steps.map((s, j) => {
        const y = b.steps[j];
        assert.equal(s.label, y.label);
        if (j || i === 138) {
          assert.deepEqual(extract(s), extract(y));
          assert.equal(norm(s.focus), norm(y.focus));
        }
        if (s.fields) assert.deepEqual(s.fields, y.fields);
        if (["copied", "used", "none"].includes(s.label))
          for (let t of [s, y])
            assert(
              t.text.includes(
                {
                  copied: "Prompt copied",
                  used: "Write release notes used",
                  none: "No templates match",
                }[s.label],
              ),
            );
        return {
          label: s.label,
          focus: [s.focus, y.focus],
          fields: s.fields,
          items: extract(s),
          differences:
            JSON.stringify(extract(s)) !== JSON.stringify(extract(y))
              ? extract(y)
              : undefined,
          answer:
            i === 139
              ? [s, y].map((d) =>
                  d.items
                    .filter((x) => /Writer is answering|stopped/.test(x[0]))
                    .map((x) => x[0]),
                )
              : undefined,
        };
      }),
    };
  });
  console.log(
    i,
    r.geometry.length,
    r.paths.map((p) => p.steps.length),
  );
}
fs.writeFileSync(
  "verification/prompt-tools/results.json",
  JSON.stringify(report, null, 2) + "\n",
);
