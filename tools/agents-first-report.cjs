const fs = require("node:fs"),
  dir = process.argv[2] || "verification/agents-first";
const report = [];
for (let id = 20; id <= 26; id++) {
  const row = {
    id,
    paths: [2, 2, 1, 2, 1, 3, 2][id - 20],
    states: 0,
    controls: 0,
    max: 0,
    movingX: [],
    timing: [],
    differences: [],
    errors: [],
  };
  for (let k = 0; k < row.paths; k++) {
    let { reference: a, local: b } = JSON.parse(
      fs.readFileSync(dir + "/agents-first-" + id + "-" + k + ".json"),
    );
    if (!a.states.length || a.states.length !== b.states.length)
      row.errors.push([k, "state count"]);
    row.errors.push(...a.errors, ...b.errors);
    for (let [j, s] of a.states.entries()) {
      let v = b.states[j];
      if (!v) continue;
      row.states++;
      const diff = (...details) =>
        row.differences.push([k, j, s.action, ...details]);
      const same = (name, select) => {
        let x = select(s),
          y = select(v);
        if (JSON.stringify(x) !== JSON.stringify(y)) diff(name, x, y);
      };
      same("action", (d) => d.action);
      same("frame", (d) => d.size);
      const focus = (name) =>
        id === 21 || id === 25
          ? name.split(":")[0]
          : id === 22
            ? name.split(",")[0]
            : id === 26 && name.startsWith("Stop following")
              ? name.split(" – ")[0]
              : name;
      same("focus", (d) => focus(d.focus));
      same("active", (d) => focus(d.active));
      if (s.focus !== v.focus && focus(s.focus) === focus(v.focus))
        row.timing.push([k, j, "focus", s.focus, v.focus]);
      const has = (d, name) => d.controls.some((c) => c[0] === name);
      if (id === 20) {
        if (["Approve", "Not now"].includes(s.action))
          same("decision", (d) =>
            d.text.includes(
              s.action === "Approve" ? "You approved" : "You said not now",
            ),
          );
        if (j === a.states.length - 1)
          same("restart", (d) => !d.text.includes("deploy pricing-v2"));
      }
      if (id === 21 && !k) same("review", (d) => has(d, "Review"));
      if (id === 22) same("playback", (d) => has(d, "Play"));
      if (id === 23 && j >= 3)
        same("retry", (d) => d.text.includes("Attempt 2"));
      if (id === 24) {
        const stat = (d) => d.controls.find((c) => c[1] === "status")[0];
        if (stat(s) !== stat(v)) row.timing.push([k, j, stat(s), stat(v)]);
        if (j === a.states.length - 1) same("consensus", stat);
      }
      if (id === 25) {
        same("tree", (d) =>
          d.controls.filter((c) => c[1] === "treeitem").map((c) => c[0]),
        );
        same("drawer", (d) => has(d, "Close"));
      }
      if (id === 26)
        same("document", (d) =>
          d.controls
            .filter((c) => c[1] === "tab" && c[2] === "true")
            .map((c) => c[0]),
        );
      if (j === 0 && k === 0) {
        if (s.controls.length !== v.controls.length)
          diff("control count", s.controls.length, v.controls.length);
        for (let [m, c] of s.controls.entries()) {
          let other = v.controls[m];
          if (!other) continue;
          const name = (n) =>
            id === 22
              ? n.split(",")[0]
              : id === 26 && n.startsWith("Follow ")
                ? n.split(/ – | \(/)[0]
                : n;
          if (name(c[0]) !== name(other[0]) || c[1] !== other[1])
            diff("control", c[0], other[0]);
          else if (c[0] !== other[0])
            row.timing.push([k, j, "label", c[0], other[0]]);
          let ds = c.slice(3).map((x, i) => Math.abs(x - other[3 + i]));
          if (id === 22 && m >= 2 && m < 10)
            row.movingX.push(+ds.shift().toFixed(2));
          let delta = Math.max(...ds);
          row.max = Math.max(row.max, delta);
          if (delta > 3.1) diff("position", c[0], +delta.toFixed(2));
          row.controls++;
        }
      }
    }
  }
  row.max = +row.max.toFixed(2);
  report.push(row);
}
console.log(JSON.stringify(report, null, 2));
if (report.some((r) => r.differences.length || r.errors.length))
  process.exitCode = 1;
