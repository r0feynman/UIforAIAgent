const fs = require("node:fs"),
  dir = process.argv[2] || "verification/team-flows";
const summaries = [];
for (const [id, kinds] of [
  [203, [0, 1, 2, 3, 5]],
  [206, [0, 1, 2, 3, 4]],
  [208, [0, 1, 2, 3, 4, 5]],
  [211, [0, 1, 2, 3, 4, 5, 6]],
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
    timedLabels: [],
  };
  for (const k of kinds) {
    const { reference, local } = JSON.parse(
      fs.readFileSync(dir + "/team-" + id + "-" + k + ".json"),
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
      if (k === 1) compare("size", (s) => s.width);
      if (
        id === 203 &&
        (((k === 2 || k === 3) && j === reference.states.length - 1) || k === 5)
      ) {
        compare("goal", (s) => s.body.match(/\d+\/\d+ done/)[0]);
        if (k === 2) compare("title", (s) => s.body.includes("Move the docs"));
        if (k === 3) compare("approval", (s) => s.body.includes("Approved"));
        if (k === 5) {
          compare("completed by lane", (s) => names(s, /^\d+ done$/));
          const byName = (s) =>
            new Map(names(s, / – /).map((t) => t.split(" – ")));
          let left = byName(a),
            right = byName(b);
          compare("task and lane", (s) =>
            [...byName(s)]
              .map(([name, note]) => [name, note.split(", ").at(-1)])
              .sort(),
          );
          for (const [name, desc] of left)
            if (right.get(name) !== desc)
              row.timedLabels.push([j, name, desc, right.get(name)]);
        }
      }
      if (id === 208) {
        compare("task counters", (s) =>
          names(s, /^(All tasks|Needs you|Running|Done) \d+$/),
        );
        if (k === 5) compare("queue", (s) => names(s, / – /));
        if (k === 2 && j === 4)
          compare("reviewer", (s) => names(s, /^Collect customer feedback – /));
      }
      if (
        id === 206 &&
        (k === 3 ||
          k === 4 ||
          (k === 0 && ["Stop run", "Rerun"].includes(a.action)))
      ) {
        compare("nodes", (s) =>
          names(s, /, (Done|Running|Failed|Queued|Waiting|Skipped)$/),
        );
        if (k === 4 && j === 2)
          compare("rejected", (s) => names(s, /, Rejected,/));
      }
      if (id === 211 && k === 6 && [4, 5].includes(j))
        for (let t of j === 4
          ? [
              "5/6",
              "Start the Fact-checker",
              "Post progress to #market-research",
            ]
          : ["32.6k / 128k", "Waiting on checks", "95.4k"])
          compare(t, (s) => s.body.includes(t));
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
          if (c[6] !== v[6]) diff("initial state", c[0], c[6], v[6]);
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
