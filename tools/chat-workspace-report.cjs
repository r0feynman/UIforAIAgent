const fs = require("node:fs"),
  path = require("node:path");
const dir = process.argv[2] || "verification/chat-workspace";
function name(c) {
  return c[0].replace(
    /^(Team Directory|Offer template\.docx|call-notes-summary\.md) \1 /,
    "$1 ",
  );
}
const summary = [];
for (let id of [200, 201, 202, 237]) {
  const row = {
    id,
    states: 0,
    keyboard: 0,
    menuText: 0,
    matched: 0,
    max: 0,
    errors: [],
    differences: [],
  };
  for (let k of [
    "rail",
    "input",
    0,
    1,
    ...(id === 237
      ? [2, 3, 4, "resize"]
      : [201, 202].includes(id)
        ? ["resize"]
        : []),
  ]) {
    const d = JSON.parse(
      fs.readFileSync(path.join(dir, "desk-" + id + "-" + k + ".json")),
    );
    const a = d.reference,
      b = d.local;
    row.errors.push(...a.errors, ...b.errors);
    if (a.states.length !== b.states.length)
      row.errors.push("different counts " + k);
    row.states += a.states.length;
    for (let [j, s] of a.states.entries()) {
      const t = b.states[j];
      if (!t) continue;
      const equivalent = s.focus === t.focus && s.active === t.active,
        menus = s.menu === t.menu;
      if (!equivalent || !menus)
        row.differences.push([k, s.action, "focus or menu text"]);
      if (k === 0 && [200, 202, 237].includes(id)) {
        const check = (state) =>
          state.visible.filter((c) =>
            /^(Show progress|Generate again|Resize workspace)/.test(c[0]),
          );
        if (JSON.stringify(check(s)) !== JSON.stringify(check(t)))
          row.differences.push([
            k,
            s.action,
            "panel state",
            check(s),
            check(t),
          ]);
      }
      if (
        k === "resize" &&
        (id !== 237 || j > 0) &&
        (!s.width || s.width !== t.width)
      )
        row.differences.push([k, s.action, "width", s.width, t.width]);
      if (k === "input" || k === "rail") {
        row.keyboard += equivalent;
        row.menuText += menus;
      }
      if (s.url.split("/").at(-1) !== t.url)
        row.differences.push([k, s.action, "destination"]);
      if (!j && k === 0) {
        const pool = [...t.controls];
        for (const c of s.controls) {
          const i = pool.findIndex((l) => l[1] === c[1] && name(l) === name(c));
          if (i === -1) {
            row.differences.push([k, c[0], "missing"]);
            continue;
          }
          const [e] = pool.splice(i, 1);
          const diff = Math.max(
            ...e.slice(2, 6).map((v, q) => Math.abs(v - c[q + 2])),
          );
          if (diff > 3.1) row.differences.push([k, c[0], +diff.toFixed(2)]);
          row.max = Math.max(diff, row.max);
          row.matched++;
        }
      }
    }
  }
  row.max = +row.max.toFixed(2);
  summary.push(row);
}
console.log(JSON.stringify(summary, null, 2));
if (
  summary.some(
    (r) =>
      r.errors.length ||
      r.differences.length ||
      r.keyboard !== 30 ||
      r.menuText !== 30,
  )
)
  process.exitCode = 1;
