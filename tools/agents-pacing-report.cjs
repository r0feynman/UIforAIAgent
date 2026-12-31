const fs = require("node:fs"),
  folder = process.argv[2] || "verification/agents-pacing",
  report = [];
for (let id = 52; id <= 57; id++) {
  const r = {
    id,
    paths: [3, 3, 3, 4, 4, 3][id - 52],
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
      fs.readFileSync(folder + "/agents-pacing-" + id + "-" + k + ".json"),
    );
    r.errors.push(...a.errors, ...b.errors);
    if (!a.states.length || a.states.length !== b.states.length)
      r.errors.push([k, "state count"]);
    const norm = (n) => {
      if (id === 54) return n.split(" – ")[0].split(",")[0];
      if (id >= 56)
        return n
          .replace(/^Pricing Page\. .*Show /, "Pricing Page. Show ")
          .replace(/^\d+% done/, "% done");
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
      if (id === 52) {
        compare("routing buttons", (s) =>
          role(s, "BUTTON").map((c) => c.slice(0, 3)),
        );
        timed((s) => s.text.match(/Support inbox.*?routed/)?.[0]);
      }
      if (id === 53) {
        compare("participants", (s) =>
          role(s, "BUTTON").map((c) => c.slice(0, 3)),
        );
        timed((s) => role(s, "LI").length);
      }
      if (id === 54) {
        compare("states", (s) =>
          role(s, "BUTTON").map((c) => [norm(c[0]), c[2]]),
        );
        timed((s) => role(s, "status")[0]?.[0]);
      }
      if (id === 55) {
        const names = (s) => role(s, "BUTTON").map((c) => c[0]);
        if (k !== 3) compare("notes", names);
        else timed(names);
        if (k === 1 || k === 2)
          compare("user input", (s) => [
            s.text.includes("Check migration"),
            s.text.includes("Check data"),
            s.text.includes("Interrupted"),
          ]);
      }
      if (id >= 56) {
        compare("menu", (s) => role(s, "menuitem").map((c) => c[0]));
        compare("expanded", (s) =>
          role(s, "BUTTON")
            .slice(0, 2)
            .map((c) => [norm(c[0]), c[2]]),
        );
        timed((s) => role(s, "img")[0]?.[0]);
        if (id === 56)
          timed((s) =>
            role(s, "BUTTON")
              .slice(2)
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
