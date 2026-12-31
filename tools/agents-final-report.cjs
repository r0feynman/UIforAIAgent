const fs = require("node:fs"),
  folder = process.argv[2] || "verification/agents-final",
  report = [];
for (let id = 58; id <= 64; id++) {
  const r = {
    id,
    paths: [4, 3, 3, 2, 4, 4, 4][id - 58],
    states: 0,
    controls: 0,
    max: 0,
    changedNames: 0,
    timing: [],
    differences: [],
    errors: [],
  };
  for (let k = 0; k < r.paths; k++) {
    const { reference: a, local: b } = JSON.parse(
      fs.readFileSync(folder + "/agents-final-" + id + "-" + k + ".json"),
    );
    r.errors.push(...a.errors, ...b.errors);
    if (!a.states.length || a.states.length !== b.states.length)
      r.errors.push([k, "state count"]);
    const norm = (n) => {
      if (id === 60) return n.split(":")[0];
      if (id === 61) return n.split(", from ")[0];
      if (id === 63) return n.replace(/Show \d+ sub-agents/, "Show sub-agents");
      return n;
    };
    for (let [j, o] of a.states.entries()) {
      let l = b.states[j];
      if (!l) continue;
      r.states++;
      const fail = (...v) => r.differences.push([k, j, o.action, ...v]);
      function compare(name, read) {
        let x = read(o),
          y = read(l);
        if (JSON.stringify(x) !== JSON.stringify(y)) fail(name, x, y);
      }
      if (o.size.some((v, i) => Math.abs(v - l.size[i]) > 1))
        fail("size", o.size, l.size);
      compare("action", (s) => s.action);
      compare("focus", (s) => norm(s.focus));
      compare("active", (s) => norm(s.active));
      const role = (s, role) => s.controls.filter((c) => c[1] === role);
      compare("dialog", (s) => role(s, "dialog").map((c) => c[0]));
      function timed(get) {
        const x = get(o),
          y = get(l);
        if (JSON.stringify(x) !== JSON.stringify(y))
          r.timing.push([k, j, o.action, x, y]);
      }
      if (id === 60) timed((s) => role(s, "LI").map((c) => c[0]));
      if (id === 61) {
        timed((s) => role(s, "LI").length);
        timed((s) => role(s, "tooltip").length);
      }
      if (id === 63) {
        timed((s) => role(s, "treeitem").map((c) => c[0]));
        timed((s) => s.focus);
        compare("toggle", (s) =>
          role(s, "BUTTON")
            .filter((c) => /sub-agents of Orchestrator/.test(c[0]))
            .map((c) => c[2]),
        );
        if (k === 1 && j > 1)
          compare("failure", (s) =>
            role(s, "BUTTON")
              .filter((c) => ["Dismiss", "Retry"].includes(c[0]))
              .map((c) => c[0]),
          );
      }
      if (id === 64)
        timed((s) => s.text.match(/account (Idle|Working|Done)/)?.[1]);
      if ([58, 59, 60, 62, 64].includes(id))
        compare("actions", (s) =>
          s.controls.map((c) => [norm(c[0]), c[1], c[2]]),
        );
      if (!k && !j) {
        if (o.controls.length !== l.controls.length)
          fail("control count", o.controls.length, l.controls.length);
        for (let [i, c] of o.controls.entries()) {
          let d = l.controls[i];
          if (!d) continue;
          if (c[0] !== d[0]) r.changedNames++;
          if (
            (!(id === 63 && c[1] === "group") && norm(c[0]) !== norm(d[0])) ||
            c[1] !== d[1] ||
            c[2] !== d[2]
          )
            fail("control", c.slice(0, 3), d.slice(0, 3));
          let pos = c
            .slice(3)
            .map((v, m) => +Math.abs(v - d[3 + m]).toFixed(2));
          let delta = Math.max(...pos);
          if (id === 61 && c[1] === "LI" && c[0].includes("still running")) {
            r.movingWidth = pos[2];
            delta = Math.max(pos[0], pos[1], pos[3]);
          }
          if (delta > 3.1) fail("position", c[0], delta);
          r.max = Math.max(r.max, delta);
          r.controls++;
        }
      }
    }
  }
  report.push(r);
}
console.log(JSON.stringify(report, null, 2));
if (report.some((r) => r.differences.length || r.errors.length))
  process.exitCode = 1;
