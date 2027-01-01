const fs = require("node:fs");
const dir = process.argv[2] || "verification/token-tools",
  results = [];
for (let id = 162; id <= 168; id++) {
  const r = {
    id,
    paths: [163, 167].includes(id) ? 3 : 4,
    states: 0,
    controls: 0,
    max: 0,
    timing: [],
    differences: [],
    errors: [],
  };
  for (let k = 0; k < r.paths; k++) {
    const { reference: a, local: b } = JSON.parse(
      fs.readFileSync(dir + "/token-tools-" + id + "-" + k + ".json"),
    );
    r.errors.push(...a.errors, ...b.errors);
    if (!a.states.length || a.states.length !== b.states.length)
      r.errors.push([k, "steps"]);
    for (let [j, o] of a.states.entries()) {
      let l = b.states[j];
      if (!l) continue;
      r.states++;
      const fail = (...d) => r.differences.push([k, j, o.action, ...d]);
      const compare = (name, read, timed = false) => {
        const x = read(o),
          y = read(l);
        if (JSON.stringify(x) !== JSON.stringify(y)) {
          if (timed) r.timing.push([k, j, o.action, name, x, y]);
          else fail(name, x, y);
        }
      };
      const norm = (n) => {
        if (id === 164 && n.includes(" tokens, $")) return n.split(",")[0];
        if (id === 166 && n.includes("call") && n.includes(" – "))
          return n.split(",")[0];
        if (id === 167)
          return n
            .replace(/activity: [\d,]+ calls/, "activity: calls")
            .replace(/Day (\d+) \d+ calls/, "Day $1 calls");
        return n;
      };
      const sem = (c) => [norm(c[0]), c[1], c[2]];
      compare("action", (s) => s.action);
      compare("focus", (s) => norm(s.focus));
      compare("active", (s) => norm(s.active));
      compare("values", (s) => s.values);
      if (o.size.some((v, i) => Math.abs(v - l.size[i]) > 1))
        fail("size", o.size, l.size);
      compare("states", (s) => s.controls.map(sem));
      if ([164, 166, 167].includes(id))
        compare(
          "dynamic labels",
          (s) => s.controls.filter((c) => norm(c[0]) !== c[0]).map((c) => c[0]),
          true,
        );
      if (id === 164 && k === 3 && j === 3)
        compare("end", (s) => s.controls.map((c) => c[0]));
      if (id === 165)
        compare(
          "readout",
          (s) => s.text.match(/Week of \w+ \d+: [\d.]+M tokens.*/)?.[0] || "",
        );
      if (!k && !j) {
        if (o.controls.length !== l.controls.length)
          fail("count", o.controls.length, l.controls.length);
        for (let [i, c] of o.controls.entries()) {
          let d = l.controls[i];
          if (!d) continue;
          let pos = c
            .slice(3)
            .map((v, p) => +Math.abs(v - d[p + 3]).toFixed(2));
          const delta = Math.max(...pos);
          if (delta > 3.1 || c[1] !== d[1])
            fail("position", c[0].slice(0, 20), d[0].slice(0, 20), pos);
          r.max = Math.max(r.max, delta);
          r.controls++;
        }
      }
    }
  }
  results.push(r);
}
console.log(JSON.stringify(results, null, 2));
if (results.some((r) => r.differences.length || r.errors.length))
  process.exitCode = 1;
