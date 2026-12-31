const fs = require("node:fs"),
  folder = process.argv[2] || "verification/agents-wave",
  report = [];
for (let id = 27; id <= 31; id++) {
  const r = {
    id,
    paths: [3, 2, 3, 3, 2][id - 27],
    states: 0,
    controls: 0,
    max: 0,
    liveWidths: [],
    changedNames: 0,
    differences: [],
    errors: [],
  };
  for (let k = 0; k < r.paths; k++) {
    const { reference: a, local: b } = JSON.parse(
      fs.readFileSync(folder + "/agents-wave-" + id + "-" + k + ".json"),
    );
    r.errors.push(...a.errors, ...b.errors);
    if (!a.states.length || a.states.length !== b.states.length)
      r.errors.push([k, "state count"]);
    const norm = (n) => {
      if (id === 28)
        return n.replace(/ \d+\/\d+.*/, "").replace(/ (now|\d+s)$/, "");
      if (id === 29) return n.split(", ")[0];
      if (id === 30) return n.split(" $")[0];
      if (id === 31) return n.split(", ")[0];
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
      if (id === 27) {
        compare("folders", (s) =>
          s.controls
            .filter((c) => ["option", "row"].includes(c[1]))
            .map((c) => [c[0], c[2]]),
        );
        compare("history", (s) => role(s, "BUTTON").map((c) => [c[0], c[2]]));
      }
      if (id === 28)
        compare("filter", (s) =>
          role(s, "BUTTON")
            .slice(0, 4)
            .map((c) => c[2]),
        );
      if (id === 29) {
        compare("route", (s) => role(s, "tree").map((c) => c[0]));
        compare("matches", (s) =>
          role(s, "status").map((c) => c[0].split(" · ")[0]),
        );
        compare("location", (s) =>
          role(s, "BUTTON")
            .filter((c) => c[2] === "location")
            .map((c) => c[0]),
        );
      }
      if (id === 30) {
        compare("selection", (s) =>
          role(s, "BUTTON")
            .slice(0, 4)
            .map((c) => c[2]),
        );
        if (
          !["Support lead", "Market analyst", "Release manager"].includes(
            o.action,
          )
        ) {
          compare("roster", (s) => role(s, "treeitem").map((c) => c[0]));
          compare("dialog", (s) => role(s, "dialog").map((c) => c[0]));
        }
      }
      if (id === 31)
        compare("detail", (s) => role(s, "dialog").map((c) => c[0]));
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
          if (id === 29 && c[0].includes("running,"))
            r.liveWidths.push(pos.splice(2, 1)[0]);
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
