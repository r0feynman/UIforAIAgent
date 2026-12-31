const fs = require("node:fs"),
  assert = require("node:assert/strict");
const read = (p) => JSON.parse(fs.readFileSync("artifacts/" + p + ".json"));
const report = {};
for (let i = 133; i <= 137; i++) {
  const d = read("RD/" + i),
    r = (report[i] = {
      time: d.time,
      browser: d.browser,
      url: d.url,
      pixel: d.pixelDifference,
    }),
    pair = (j) =>
      ["ref", "local"].map((side) =>
        read("run-probe" + j + "/" + i + "-" + side),
      );
  const controls = (x) =>
    x.controls.filter(
      (c) => i !== 133 || c.role === "region" || c.name === "Stop the run",
    );
  const a = controls(d.public),
    b = controls(d.local);
  assert.equal(a.length, b.length);
  r.geometry = a.map((x, j) => {
    assert.equal(x.role, b[j].role);
    const diff = Math.max(...x.box.map((v, k) => Math.abs(v - b[j].box[k])));
    assert(diff <= 3);
    return [x.role, x.box, b[j].box, +diff.toFixed(2)];
  });
  const norm = (s) => s.text.replace(/\s+/g, " ");
  const extract = (s) => {
    let t = norm(s);
    if (i === 133) return t.match(/Finished (\d+\/\d+)/)?.[1];
    if (i === 134) return t.match(/\d of 3 done \$[.\d]+/)?.[0];
    if (i === 135)
      return t.match(
        /Coder wants|Allowed for 1 hour|Access expired|Denied · send/,
      )?.[0];
    if (i === 136) return t.match(/\d\/6 fired/)?.[0];
    if (i === 137) return t.match(/Time (.*) 0:30 1:00/)?.[1];
  };
  r.auto = pair(i === 135 ? 3 : 0).map((d) => {
    assert.deepEqual(d.errors, []);
    assert.equal(d.steps.length, 39);
    let readings = d.steps.map(extract);
    let target = [
      "17/17",
      "3 of 3 done $0.76",
      "Denied · send",
      "6/6 fired",
      "3:32 / 2:55 Cost $1.30 / $1.03 +37s late",
    ][i - 133];
    assert(readings.includes(target), target);
    return { time: d.time, readings };
  });
  r.paths = (i === 135 ? [1, 2] : [1]).map((j) => {
    let [ref, local] = pair(j);
    assert.deepEqual(ref.errors, []);
    assert.deepEqual(local.errors, []);
    assert.equal(ref.steps.length, local.steps.length);
    function state(s) {
      const t = norm(s);
      if (i === 133)
        return [
          s.items.at(-1)[0],
          s.items.find((x) => x[0].startsWith("Pricing page"))?.[2] ??
            "waiting",
        ];
      if (i === 134) return s.items.map((x) => x.slice(0, 3));
      if (i === 135)
        return s.items
          .filter((x) => x[1] === "radio" || x[1] === "BUTTON")
          .map((x) => x.slice(0, 3));
      if (i === 136)
        return [
          s.items[0][0],
          t.includes("Needs"),
          t.includes("Gives"),
          s.items.some((x) => x[0] === "Fire"),
        ];
      return [
        s.focus.split(":")[0],
        t.includes("Build the layout"),
        t.includes("Over plan"),
      ];
    }
    return {
      dates: [ref.time, local.time],
      steps: ref.steps.map((s, n) => {
        const y = local.steps[n];
        assert.equal(s.label, y.label);
        if (i === 133 && n === 0) assert.equal(state(s)[0], state(y)[0]);
        else assert.deepEqual(state(s), state(y));
        if (i === 134 || i === 135) assert.equal(s.focus, y.focus);
        return {
          label: s.label,
          focus: [s.focus, y.focus],
          state: state(s),
          local: state(y),
          progress: [extract(s), extract(y)],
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
  "verification/run-demos/results.json",
  JSON.stringify(report, null, 2) + "\n",
);
