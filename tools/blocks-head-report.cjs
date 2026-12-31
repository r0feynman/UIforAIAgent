const fs = require("node:fs"),
  folder = process.argv[2] || "verification/blocks-head",
  report = [];
for (let id of [0, 2, 3, 5, 6]) {
  const r = {
    id,
    paths: { 0: 3, 2: 4, 3: 4, 5: 4, 6: 3 }[id],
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
      fs.readFileSync(folder + "/blocks-head-" + id + "-" + k + ".json"),
    );
    r.errors.push(...a.errors, ...b.errors);
    if (!a.states.length || a.states.length !== b.states.length)
      r.errors.push([k, "state count"]);
    const norm = (n) => {
      if (
        id === 2 &&
        /^(Tool calls|Migrator|Working|Waiting on you|Idle):/.test(n)
      )
        return n.split(":")[0];
      if (id === 2) return n.replace(/Day (\d+) \d+ calls/, "Day $1");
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
      if (id === 2)
        timed((s) =>
          s.controls
            .filter(
              (c) =>
                ["tooltip", "LI", "progressbar"].includes(c[1]) ||
                c[0].startsWith("Tool calls:"),
            )
            .map((c) => c[0]),
        );
      const semantic = (c) => [
        norm(c[0]),
        c[1],
        c[1] === "progressbar" ? null : c[2],
      ];
      compare("actions", (s) => s.controls.map(semantic));
      compare("values", (s) => s.values);
      if (!k && !j) {
        if (o.controls.length !== l.controls.length)
          fail("control count", o.controls.length, l.controls.length);
        for (let [i, c] of o.controls.entries()) {
          let d = l.controls[i];
          if (!d) continue;
          if (c[0] !== d[0]) r.changedNames++;
          if (JSON.stringify(semantic(c)) !== JSON.stringify(semantic(d)))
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
