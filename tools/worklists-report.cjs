const fs = require("node:fs"),
  dir = process.argv[2] || "verification/worklists";
const summaries = [];
for (const [id, kinds] of [
  [242, [0, 1, 2, 3, 4, 5]],
  [246, [0, 1, 2, 3, 4, 5, 6]],
  [247, [0, 1, 2, 3, 4, 5, 6, 7]],
  [254, [0, 1, 2, 3, 4, 5]],
]) {
  const row = {
    id,
    paths: kinds.length,
    states: 0,
    matched: 0,
    max: 0,
    referenceErrors: [],
    localErrors: [],
    differences: [],
  };
  for (const k of kinds) {
    const { reference, local } = JSON.parse(
      fs.readFileSync(dir + "/worklists-" + id + "-" + k + ".json"),
    );
    row.referenceErrors.push(...reference.errors.map((e) => [k, e]));
    row.localErrors.push(...local.errors.map((e) => [k, e]));
    if (
      !reference.states.length ||
      local.states.length !== reference.states.length
    )
      row.differences.push([k, "state count"]);
    for (const [j, a] of reference.states.entries()) {
      const b = local.states[j];
      if (!b) continue;
      row.states++;
      function diff(...details) {
        row.differences.push([k, j, a.action, ...details]);
      }
      function compare(name, read) {
        const x = read(a),
          y = read(b);
        if (JSON.stringify(x) !== JSON.stringify(y)) diff(name, x, y);
      }
      const names = (s, re) =>
        s.visible.map((c) => c[0]).filter((t) => re.test(t));
      for (const name of ["action", "focus", "menu", "active"])
        compare(name, (s) => s[name]);
      if (a.url.split("/").at(-1) !== b.url) diff("destination");
      compare("panel width", (s) => s.width);
      const final = j === reference.states.length - 1;
      const selected = (s, pattern) =>
        s.visible
          .filter((c) => pattern.test(c[0]) && String(c[1]) === "true")
          .map((c) => c[0]);
      if (id === 242) {
        if (k !== 5)
          compare("folders", (s) =>
            names(
              s,
              /^(Brand assets|Hiring|Research|Q3 Campaign|Untitled folder).*files$/,
            ),
          );
        if (k === 2 || k === 4)
          compare("templates", (s) =>
            names(
              s,
              /^(Brand-Guidelines|Design-Book|Campaign-Budget|Weekly-Report|Untitled(-2)?)$/,
            ),
          );
        if (k === 5 && final)
          for (let label of ["Brand-Guidelines", "Tone-of-Voice", "Logo-Usage"])
            compare(label, (s) => s.body.includes(label));
      }
      if (id === 246) {
        if (k === 0 || k === 1 || k === 4 || (k === 5 && final))
          compare("columns", (s) => names(s, /^New task in/));
        if (k === 0 || k === 4)
          compare("issue view", (s) =>
            selected(s, /^(All tasks |Open |Completed |Board$|List$)/),
          );
        if (k === 5 && final)
          compare("creation", (s) =>
            names(s, /^(All tasks 12|Verify examples)$/),
          );
      }
      if (id === 247) {
        if (k === 3) compare("selection", (s) => selected(s, /^Select /));
        if (k === 0 || k === 1 || k === 4 || k === 7)
          compare("groups", (s) =>
            names(s, /^(Needs you|Reply drafted|Updates|Inbox) \d+$/),
          );
        if (k === 4 || k === 7)
          compare("smart inbox", (s) => selected(s, /^Smart inbox$/));
        if (k === 6 && final) compare("unread", (s) => names(s, /^Inbox /));
      }
      if (id === 254) {
        if (k === 0 || k === 4)
          compare("tab", (s) => selected(s, /^(Open|Closed|Needs you \d+)$/));
        if (k === 3 && j === 1) compare("search", (s) => names(s, /^#\d+/));
        if (k === 5) {
          compare("counts", (s) => names(s, /^(Pull requests|Needs you) \d+$/));
          compare("rows", (s) => names(s, /^#\d+/));
          compare("checks", (s) =>
            s.checks.filter(([id]) => ["#485", "#487"].includes(id)),
          );
        }
      }
      if (k === 0 && j === 0) {
        const pool = [...b.controls];
        for (const c of a.controls) {
          const index = pool.findIndex((v) => v[0] === c[0] && v[1] === c[1]);
          if (index < 0) {
            diff("missing", c[0]);
            continue;
          }
          const [v] = pool.splice(index, 1),
            delta = Math.max(
              ...v.slice(2, 6).map((n, i) => Math.abs(n - c[i + 2])),
            );
          if (String(c[6]) !== String(v[6]))
            diff("initial state", c[0], c[6], v[6]);
          if (delta > 3.1) diff("geometry", c[0], +delta.toFixed(2));
          row.max = Math.max(row.max, delta);
          row.matched++;
        }
        if (pool.length)
          diff(
            "extra",
            pool.map((v) => v[0]),
          );
      }
    }
  }
  row.max = +row.max.toFixed(2);
  summaries.push(row);
}
console.log(JSON.stringify(summaries, null, 2));
if (
  summaries.some(
    (r) =>
      r.differences.length || r.localErrors.length || r.referenceErrors.length,
  )
)
  process.exitCode = 1;
