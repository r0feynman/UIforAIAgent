const fs = require("node:fs"),
  folder = process.argv[2] || "verification/agents-map",
  report = [];
for (let id = 42; id <= 46; id++) {
  const r = {
    id,
    paths: [3, 4, 4, 2, 4][id - 42],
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
      fs.readFileSync(folder + "/agents-map-" + id + "-" + k + ".json"),
    );
    r.errors.push(...a.errors, ...b.errors);
    if (!a.states.length || a.states.length !== b.states.length)
      r.errors.push([k, "state count"]);
    const norm = (n) => {
      if (id === 43) return n.split(" – ")[0];
      if (id === 44) return n.replace(/, [0-9.]+s/g, "");
      if (id === 46) return n.replace(", 1 request waiting", "");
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
      function timed(get) {
        const x = get(o),
          y = get(l);
        if (JSON.stringify(x) !== JSON.stringify(y))
          r.timing.push([k, j, o.action, x, y]);
      }
      if (id === 42) timed((s) => role(s, "status")[0]?.[0]);
      if (id === 43) {
        compare("lines", (s) =>
          role(s, "BUTTON").map((c) => [norm(c[0]), c[2]]),
        );
        timed((s) =>
          role(s, "BUTTON")
            .slice(0, 6)
            .map((c) => c[0].match(/(\d+) of /)?.[1])
            .join(""),
        );
      }
      if (id === 44) {
        compare("monitor", (s) =>
          role(s, "BUTTON").map((c) => [
            c[0].replace(/^(Pause Resume|Resume Pause)$/, "transition"),
            c[2],
          ]),
        );
      }
      if (id === 45)
        compare("chart", (s) => role(s, "group").find((c) => c[6] > 160)?.[0]);
      if (id === 46) {
        compare("tree selection", (s) =>
          role(s, "treeitem").map((c) => [c[0].split(",")[0], c[2]]),
        );
        compare("actions", (s) => role(s, "BUTTON").map((c) => c[0]));
        timed((s) => role(s, "status")[0]?.[0]);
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
