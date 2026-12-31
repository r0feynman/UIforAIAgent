const fs = require("node:fs"),
  folder = process.argv[2] || "verification/agents-lanes",
  report = [];
for (let id = 37; id <= 41; id++) {
  const r = {
    id,
    paths: [3, 3, 4, 4, 3][id - 37],
    states: 0,
    controls: 0,
    max: 0,
    changedNames: 0,
    motion: [],
    timing: [],
    differences: [],
    errors: [],
  };
  for (let k = 0; k < r.paths; k++) {
    const { reference: a, local: b } = JSON.parse(
      fs.readFileSync(folder + "/agents-lanes-" + id + "-" + k + ".json"),
    );
    r.errors.push(...a.errors, ...b.errors);
    if (!a.states.length || a.states.length !== b.states.length)
      r.errors.push([k, "state count"]);
    const norm = (n) => {
      if (id === 37) return n.replace(/0:\d+/g, "");
      if (id === 39) return n.replace(/, (took )?\d+m/, "");
      if (id === 41) return n.split(", ")[0];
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
      compare("size", (s) => s.size);
      compare("action", (s) => s.action);
      compare("focus", (s) => norm(s.focus));
      compare("active", (s) => norm(s.active));
      const role = (s, role) => s.controls.filter((c) => c[1] === role);
      compare("dialog", (s) => role(s, "dialog").map((c) => c[0]));
      if (id === 37)
        compare("controls", (s) =>
          role(s, "BUTTON").map((c) => [norm(c[0]), c[2]]),
        );
      if (id === 38) {
        compare("layout", (s) => role(s, "BUTTON").map((c) => [c[0], c[2]]));
        compare("front", (s) =>
          role(s, "group")
            .filter((c) => c[6] >= 163 && c[5] >= 359)
            .map((c) => c[0]),
        );
      }
      if (id === 39) {
        compare("selection", (s) =>
          role(s, "BUTTON").map((c) => [norm(c[0]), c[2]]),
        );
        compare("tooltip", (s) =>
          role(s, "tooltip").map((c) => c[0].split(" · ")[0]),
        );
      }
      if (id === 40)
        compare("ledger", (s) => role(s, "BUTTON").map((c) => c[0]));
      if (id === 41) {
        const phase = (s) => role(s, "status")[0]?.[0];
        if (k === 2) compare("run", phase);
        else if (phase(o) !== phase(l))
          r.timing.push([k, j, o.action, phase(o), phase(l)]);
      }
      if (!k && !j) {
        if (o.controls.length !== l.controls.length)
          fail("control count", o.controls.length, l.controls.length);
        for (let [i, c] of o.controls.entries()) {
          let d = l.controls[i];
          if (!d) continue;
          if (c[0] !== d[0]) r.changedNames++;
          if (norm(c[0]) !== norm(d[0]) || c[1] !== d[1] || c[2] !== d[2])
            fail("control", c.slice(0, 3), d.slice(0, 3));
          let pos = c
            .slice(3)
            .map((v, m) => +Math.abs(v - d[3 + m]).toFixed(2));
          if (id === 39) {
            r.motion.push({ name: c[0], x: pos[0], width: pos[2] });
            pos = [pos[1], pos[3]];
          }
          let delta = Math.max(...pos);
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
