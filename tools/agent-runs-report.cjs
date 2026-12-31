const fs = require("node:fs");
const dir = process.argv[2] || "verification/agent-runs";
const results = [];
function key(s) {
  return s
    .replace(
      /(Using tools… · |stripe.query Revenue by month, Q3 )\d+(?:\.\d+)?(?:m?s)/,
      "$1…",
    )
    .replace(
      /(Run the test suite again – Tool call, GitHub, )(?:running|5\.4s)/,
      "$1…",
    );
}
for (let id of [214, 215, 220]) {
  const row = {
    id,
    states: 0,
    matched: 0,
    max: 0,
    errors: [],
    differences: [],
  };
  for (let k = 0; k < (id === 214 ? 3 : 5); k++) {
    const d = JSON.parse(
      fs.readFileSync(dir + "/agent-" + id + "-" + k + ".json"),
    );
    row.errors.push(...d.reference.errors, ...d.local.errors);
    if (d.local.states.length !== d.reference.states.length)
      row.errors.push("incomplete " + k);
    for (let [j, a] of d.reference.states.entries()) {
      const b = d.local.states[j];
      if (!b) continue;
      row.states++;
      const diff = (s, ...extra) =>
        row.differences.push([k, a.action, s, ...extra]);
      if (a.action !== b.action) diff("action");
      if (key(a.focus) !== key(b.focus)) diff("focus", a.focus, b.focus);
      if (a.active !== b.active) diff("active", a.active, b.active);
      if (a.menu !== b.menu) diff("menu", a.menu, b.menu);
      if (a.url.split("/").at(-1) !== b.url) diff("url");
      if (k === 1 && j >= 1 && j <= (id === 220 ? 7 : 6) && a.width !== b.width)
        diff("width", a.width, b.width);
      if (k >= 2) {
        const controls = (state) =>
          state.visible
            .filter((c) =>
              /^(?:Run again|Rerun|Approve|Deny|Stop run|Retry from here|Later|[45] questions waiting .+|Accept all|Reject all|Open step|Open run details|Open artifacts|Close step|Close artifacts|Close run details|Copy input|Copy output|New tab)$/.test(
                c[0],
              ),
            )
            .map((c) => c[0])
            .sort();
        if (JSON.stringify(controls(a)) !== JSON.stringify(controls(b)))
          diff("controls", controls(a), controls(b));
      }
      if (j === 0 && k === 0) {
        const pool = [...b.controls];
        for (let c of a.controls) {
          const at = pool.findIndex(
            (v) => key(v[0]) === key(c[0]) && v[1] === c[1],
          );
          if (at === -1) {
            diff("missing", c[0]);
            continue;
          }
          const [v] = pool.splice(at, 1);
          const delta = Math.max(
            ...v.slice(2, 6).map((n, i) => Math.abs(n - c[i + 2])),
          );
          if (delta > 3.1) diff("geometry", c[0], +delta.toFixed(2));
          row.matched++;
          row.max = Math.max(delta, row.max);
        }
      }
    }
  }
  row.max = +row.max.toFixed(2);
  results.push(row);
}
console.log(JSON.stringify(results, null, 2));
if (results.some((r) => r.errors.length || r.differences.length))
  process.exitCode = 1;
