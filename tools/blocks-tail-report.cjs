const fs = require("node:fs");
const dir = process.argv[2] || "verification/blocks-tail",
  results = [];
for (const id of [13, 15, 16, 18, 19]) {
  const r = {
    id,
    paths: [13, 19].includes(id) ? 3 : 4,
    states: 0,
    controls: 0,
    max: 0,
    timing: [],
    differences: [],
    errors: [],
  };
  for (let k = 0; k < r.paths; k++) {
    const { reference: a, local: b } = JSON.parse(
      fs.readFileSync(dir + "/blocks-tail-" + id + "-" + k + ".json"),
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
        if (id === 16) {
          n = n.replace(/^[✳◉♢⌕▨] /, "");
          if (
            /^(Inspector Haiku|Orchestrator Opus|Researcher Sonnet|Writer Sonnet|Coder GPT)/.test(
              n,
            )
          )
            return n.split(" ")[0];
          return n.replace(/, (running|[\d.]+s)$/, "");
        }
        if (id === 19) return n.replace(/, 09:41:.+$/, "");
        return n;
      };
      const sem = (c) => [norm(c[0]), c[1], c[2] ?? false];
      compare("action", (s) => s.action);
      compare("focus", (s) => norm(s.focus));
      compare("active", (s) => norm(s.active));
      if (o.size.some((v, i) => Math.abs(v - l.size[i]) > 1))
        fail("size", o.size, l.size);
      if (id === 16) {
        compare(
          "dynamic",
          (s) =>
            s.controls
              .filter((c) => c[1] === "treeitem" || c[1] === "BUTTON")
              .map((c) => c[0]),
          true,
        );
        compare("expanded", (s) =>
          s.controls
            .filter(
              (c) =>
                c[1] === "BUTTON" &&
                c[2] === "true" &&
                !c[0].startsWith("Fold"),
            )
            .map((c) => norm(c[0])),
        );
        if (k === 0 && j >= 1)
          compare("fold", (s) =>
            s.controls
              .filter((c) => c[0].includes("sub-agents of Orchestrator"))
              .map(sem),
          );
        if (k === 3 && j >= 4)
          compare("more", (s) =>
            s.controls.filter((c) => c[0] === "Show less").map(sem),
          );
        if (k === 2 && j === 4) {
          compare("totals", (s) => s.text.match(/\d+ agents.*?Errors \d/)[0]);
          compare("completed", (s) =>
            s.controls
              .filter((c) => ["treeitem", "BUTTON"].includes(c[1]))
              .map((c) => c.slice(0, 3)),
          );
        }
      } else {
        compare("actions", (s) =>
          s.controls
            .filter(
              (c) =>
                !(
                  id === 18 &&
                  c[1] === "group" &&
                  ["Labels", "Assignee"].includes(c[0])
                ),
            )
            .map(sem),
        );
        compare("values", (s) => s.values, id === 19 && k === 2);
        if (id === 15 && k === 3 && j >= 2)
          compare("typed", (s) => s.text.includes("Summarize sales"));
      }
      if (id === 16 ? k === 2 && j === 4 : !k && !j) {
        if (o.controls.length !== l.controls.length)
          fail("count", o.controls.length, l.controls.length);
        for (let [i, c] of o.controls.entries()) {
          let d = l.controls[i];
          if (!d) continue;
          let pos = c
            .slice(3)
            .map((v, p) => +Math.abs(v - d[p + 3]).toFixed(2));
          if (id === 19 && c[0].startsWith("Run "))
            r.liveWidth = pos.splice(2, 1)[0];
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
