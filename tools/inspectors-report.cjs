const fs = require("node:fs"),
  dir = process.argv[2] || "verification/inspectors";
const summary = [];
for (const id of [209, 218, 221]) {
  const row = {
    id,
    states: 0,
    matched: 0,
    max: 0,
    movingX: [],
    referenceErrors: [],
    localErrors: [],
    differences: [],
  };
  for (let k = 0; k < (id === 221 ? 5 : 4); k++) {
    const data = JSON.parse(
      fs.readFileSync(dir + "/inspector-" + id + "-" + k + ".json"),
    );
    const { reference, local } = data;
    row.referenceErrors.push(...reference.errors.map((e) => [k, e]));
    row.localErrors.push(...local.errors.map((e) => [k, e]));
    if (local.states.length !== reference.states.length)
      row.differences.push([k, "state count"]);
    for (let [j, a] of reference.states.entries()) {
      const b = local.states[j];
      if (!b) continue;
      row.states++;
      function diff(...values) {
        row.differences.push([k, a.action, ...values]);
      }
      for (let key of ["action", "focus", "active", "menu"])
        if (a[key] !== b[key]) diff(key, a[key], b[key]);
      if (a.url.split("/").at(-1) !== b.url) diff("destination");
      if (k === 1 && j > 0 && a.width !== b.width)
        diff("size", a.width, b.width);
      if (
        id === 218 &&
        k === 2 &&
        j === 4 &&
        (!a.body.includes("239 characters") ||
          !b.body.includes("239 characters"))
      )
        diff("revised caption");
      if (
        id === 209 &&
        k === 2 &&
        j > 0 &&
        a.body.includes("Undo") !== b.body.includes("Undo")
      )
        diff("approval");
      if (
        id === 221 &&
        k === 0 &&
        j === 1 &&
        (!a.body.includes("09:38:55") ||
          !b.body.includes("09:38:55") ||
          a.body.includes("09:40:22") ||
          b.body.includes("09:40:22"))
      )
        diff("filter");
      if (k === 0 && j === 0) {
        const pool = [...b.controls];
        const name = (c) =>
          id === 218 && c[0] === "" && c[2] < 30 && Math.abs(c[3] - 31) < 3
            ? "Search"
            : c[0].replace(/^(09:40:58, Web, Running, )\d\.\ds/, "$1…");
        for (let c of a.controls) {
          const idx = pool.findIndex(
            (v) => v[1] === c[1] && name(v) === name(c),
          );
          if (idx < 0) {
            diff("missing", c[0]);
            continue;
          }
          const [v] = pool.splice(idx, 1),
            d = v.slice(2, 6).map((n, j) => Math.abs(n - c[j + 2]));
          if (id === 209 && /^(Error tracker|Code reader|Database),/.test(c[0]))
            row.movingX.push([c[0], +d.shift().toFixed(2)]);
          const delta = Math.max(...d);
          if (delta > 3.1) diff("geometry", c[0], +delta.toFixed(2));
          row.max = Math.max(row.max, delta);
          row.matched++;
        }
      }
    }
  }
  row.max = +row.max.toFixed(2);
  summary.push(row);
}
console.log(JSON.stringify(summary, null, 2));
if (summary.some((r) => r.localErrors.length || r.differences.length))
  process.exitCode = 1;
