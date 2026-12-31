const fs = require("fs"),
  path = require("path");
const dir = process.argv[2] || "verification/chat-body";
const max = (a, b) =>
  Math.max(...a.slice(2, 6).map((v, j) => Math.abs(v - b[j + 2])));
let all = [];
for (let id = 226; id <= 230; id++) {
  const branches =
    id === 230
      ? ["menus", "header", "weekly"]
      : id <= 227
        ? ["menus", "header", 0, 1]
        : ["menus", 0, 1, 2, 3];
  const row = {
    id,
    branches,
    states: 0,
    errors: [],
    initial: 0,
    initialMax: 0,
    menuMax: 0,
    menuFocus: 0,
    menuNames: 0,
  };
  for (const branch of branches) {
    const d = JSON.parse(
      fs.readFileSync(path.join(dir, "chat-" + id + "-" + branch + ".json")),
    );
    let a = d.reference,
      b = d.local;
    row.errors.push(...a.errors, ...b.errors);
    if (a.states.length !== b.states.length) row.errors.push("state count");
    row.states += a.states.length;
    if (branch === "menus") {
      let x = a.states[0],
        y = b.states[0];
      for (let c of x.controls.filter((c) => c[6])) {
        const peer = y.controls.find((e) => e[0] === c[0] && e[6]);
        if (!peer) row.errors.push("initial " + c[0]);
        else {
          row.initial++;
          row.initialMax = Math.max(row.initialMax, max(c, peer));
        }
      }
      for (let i = 1; i <= 15; i++) {
        const x = a.states[i],
          y = b.states[i];
        if (x.focus === y.focus && x.active === y.active) row.menuFocus++;
        if (x.menu === y.menu) row.menuNames++;
        if (x.label === "End") {
          const box = (s) =>
            s.controls.find((e) => ["menu", "listbox"].includes(e[1]));
          row.menuMax = Math.max(row.menuMax, max(box(x), box(y)));
        }
      }
    }
  }
  for (let k of ["initialMax", "menuMax"]) row[k] = +row[k].toFixed(2);
  all.push(row);
}
console.log(JSON.stringify(all, null, 2));
if (all.some((r) => r.errors.length || r.menuFocus !== 15))
  process.exitCode = 1;
