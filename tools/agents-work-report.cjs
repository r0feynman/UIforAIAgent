const fs = require("node:fs"),
  folder = process.argv[2] || "verification/agents-work",
  report = [];
for (let id = 47; id <= 51; id++) {
  const r = {
    id,
    paths: [3, 4, 4, 3, 3][id - 47],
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
      fs.readFileSync(folder + "/agents-work-" + id + "-" + k + ".json"),
    );
    r.errors.push(...a.errors, ...b.errors);
    if (!a.states.length || a.states.length !== b.states.length)
      r.errors.push([k, "state count"]);
    const norm = (n) => {
      if (id === 49)
        return n
          .replace(/^Queue depth .*/, "Queue depth")
          .replace(/^Jobs: .*/, "Jobs")
          .replace(/, (running|waiting|paused by).*/, "");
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
      const jobFocus = (s) => /, (LLM|Tool) call/.test(s.focus);
      if (id === 49 && jobFocus(o) && jobFocus(l)) {
        if (norm(o.focus) !== norm(l.focus))
          r.timing.push([k, j, o.action, o.focus, l.focus]);
      } else compare("focus", (s) => norm(s.focus));
      compare("active", (s) => norm(s.active));
      const role = (s, role) => s.controls.filter((c) => c[1] === role);
      compare("dialog", (s) => role(s, "dialog").map((c) => c[0]));
      function timed(get) {
        const x = get(o),
          y = get(l);
        if (JSON.stringify(x) !== JSON.stringify(y))
          r.timing.push([k, j, o.action, x, y]);
      }
      if (id === 49) {
        compare("worker controls", (s) =>
          role(s, "BUTTON")
            .slice(0, 3)
            .map((c) => c.slice(0, 3)),
        );
        compare("worker count", (s) => s.text.match(/RUNNING \d+\/(\d+)/)?.[1]);
        timed(
          (s) => role(s, "group").find((c) => c[0].startsWith("Jobs:"))?.[0],
        );
        timed((s) => role(s, "status").map((c) => c[0]));
        if (k === 3)
          compare("rate limit", (s) => s.text.includes("Rate limited"));
      } else compare("controls", (s) => s.controls.map((c) => c.slice(0, 3)));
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
          if (id === 49 && c[1] === "BUTTON" && i >= 5) {
            (r.moving ||= []).push([c[0], delta]);
            continue;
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
