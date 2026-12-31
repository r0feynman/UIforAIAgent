const fs = require("node:fs"),
  folder = process.argv[2] || "verification/agents-status",
  report = [];
for (let id = 32; id <= 36; id++) {
  const r = {
    id,
    paths: [2, 3, 3, 4, 3][id - 32],
    states: 0,
    controls: 0,
    max: 0,
    changedNames: 0,
    differences: [],
    errors: [],
  };
  for (let k = 0; k < r.paths; k++) {
    const { reference: a, local: b } = JSON.parse(
      fs.readFileSync(folder + "/agents-status-" + id + "-" + k + ".json"),
    );
    r.errors.push(...a.errors, ...b.errors);
    if (!a.states.length || a.states.length !== b.states.length)
      r.errors.push([k, "state count"]);
    const norm = (n) => {
      if (id === 32) return n.replace(/, [0-9]+ at work/, "");
      if (id === 33) return n.split(" – ")[0];
      if (id === 34) return n.replace(/ [0-9.]+% [0-9,]+ runs/, "");
      if (id === 35) return n.replace(/(\d+m )?\d+s/g, "");
      if (id === 36)
        return n
          .replace(/\d+%/, "")
          .replace(/\d+m$/, "")
          .replace(/ at [0-9:]+ [AP]M/, "");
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
      compare("radio", (s) => role(s, "radio").map((c) => [c[0], c[2]]));
      if (id === 32) {
        compare("expanded", (s) => role(s, "BUTTON").map((c) => c[2]));
        if (k === 1 && j) compare("message", (s) => s.text.slice(-31));
      }
      if (id === 33) {
        compare("detail", (s) => role(s, "dialog").map((c) => c[0]));
        if (k === 1)
          compare("resources", (s) =>
            role(s, "BUTTON")
              .filter((c) => c[5] === 224)
              .map((c) => c[0]),
          );
      }
      if (id === 34) {
        compare("header", (s) => norm(s.controls[0][0]));
        compare("expanded", (s) => s.controls[0][2]);
        const values = (s) => role(s, "slider").map((c) => c[2]);
        compare("position", values);
      }
      if (id === 35) {
        compare("actions", (s) =>
          role(s, "BUTTON")
            .filter((c) => c[0].length < 16)
            .map((c) => c[0]),
        );
        compare("expanded", (s) =>
          role(s, "BUTTON")
            .filter((c) => c[2] === "true")
            .map((c) => c[0].slice(0, 15)),
        );
      }
      if (id === 36) {
        compare("issue", (s) => norm(s.controls[0][0]));
        compare("actions", (s) =>
          role(s, "BUTTON")
            .slice(1)
            .map((c) => c[0]),
        );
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
