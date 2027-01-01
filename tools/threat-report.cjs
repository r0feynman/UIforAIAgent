const fs = require("node:fs");
const folder = process.argv[2] || "verification/flows";
const summary = [];
for (const [path, expected] of Object.entries({
  "progress-probe": 10,
  "flow-paths": 11,
  "threat-details": 20,
  "threat-drill": 13,
  "threat-cycle": 34,
})) {
  const [a, b] = ["ref", "local"].map((v) =>
    JSON.parse(fs.readFileSync(folder + "/" + path + "/161-" + v + ".json")),
  );
  const r = {
    path,
    steps: a.steps.length,
    errors: [...a.errors, ...b.errors],
    max: 0,
    maxTrigger: 0,
    maxPanel: 0,
    timing: [],
    differences: [],
  };
  const fail = (...args) => r.differences.push(args);
  if (a.steps.length !== expected || b.steps.length !== expected)
    fail("length", expected, a.steps.length, b.steps.length);
  for (let [i, s] of a.steps.entries()) {
    const t = b.steps[i];
    if (!t) continue;
    for (const k of ["focus", "label"])
      if (s[k] !== t[k]) fail(i, k, s[k], t[k]);
    const normalize = (text) => text.replace(/\s+/g, " ").trim();
    if (normalize(s.text) !== normalize(t.text)) {
      const x = s.text.split("\n"),
        y = t.text.split("\n");
      const [lastX, lastY] = [x.pop(), y.pop()];
      if (
        normalize(x.join(" ")) === normalize(y.join(" ")) &&
        lastX.split(":")[0] !== lastY.split(":")[0] &&
        [lastX, lastY].every((v) =>
          /^(Chat message|Search query|Order lookup|Prompt \+ order|Refund request|Full transcript): /.test(
            v,
          ),
        )
      )
        r.timing.push([i, lastX, lastY]);
      else fail(i, "text", s.text, t.text);
    }
    for (const k of ["items", "detail"]) {
      const c = s[k] || [],
        d = t[k] || [];
      if (c.length !== d.length) fail(i, k, c.length, d.length);
      for (const [j, item] of c.entries()) {
        const target = d[j];
        if (!target) continue;
        if (
          JSON.stringify(item.slice(0, -4)) !==
          JSON.stringify(target.slice(0, -4))
        )
          fail(i, k, item, target);
        let max = Math.max(
          ...item
            .slice(-4)
            .map((n, m) => +Math.abs(n - target.at(m - 4)).toFixed(2)),
        );
        if (max > 3.1) fail(i, k, "box", item, target);
        r.max = Math.max(r.max, max);
        if (k === "detail") {
          const key = item[1] === "dialog" ? "maxPanel" : "maxTrigger";
          r[key] = Math.max(r[key], max);
        }
      }
    }
  }
  if (path === "threat-cycle") {
    function cycle(o) {
      return o.steps
        .filter((s, i) => !i || o.steps[i - 1].text !== s.text)
        .map((s) => [s.text.split("\n").at(-1), s.elapsed]);
    }
    r.publicCycle = cycle(a);
    r.localCycle = cycle(b);
    const names = (o) => JSON.stringify(o.slice(0, 7).map((s) => s[0]));
    if (
      r.publicCycle.length < 7 ||
      names(r.publicCycle) !== names(r.localCycle)
    )
      fail("cycle");
  }
  summary.push(r);
}
console.log(JSON.stringify(summary, null, 2));
if (summary.some((s) => s.errors.length || s.differences.length))
  process.exitCode = 1;
