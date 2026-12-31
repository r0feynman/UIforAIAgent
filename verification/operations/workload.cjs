const fs = require("node:fs"),
  path = require("node:path"),
  assert = require("node:assert/strict");
const dir = path.resolve("artifacts", process.env.RUN || "workload");
const [a, b] = ["ref", "local"].map((k) =>
  JSON.parse(fs.readFileSync(path.join(dir, "223-" + k + ".json"))),
);
const name = (s) => s.replace(/\d+ % of its limit now/, "… % of its limit now");
const label = (s) => s.match(/\d+ % of its limit, .*/)?.[0] || null;
const res = {
  browser: a.browser,
  doc: a.doc,
  publicTime: a.time,
  localTime: b.time,
  viewport: [1440, 900],
  steps: [],
  elements: 0,
  cells: 0,
  variations: [],
};
for (const d of [a, b]) {
  assert.deepEqual(d.errors, []);
  assert.equal(d.steps.length, 27);
  assert.equal(d.cells.length, 288);
  assert.match(d.steps.at(-1).text, /Nothing open/);
}
assert.equal(a.browser, b.browser);
for (const [i, r] of a.steps.entries()) {
  const t = b.steps[i];
  assert.equal(r.label, t.label);
  assert.equal(name(r.focus), name(t.focus));
  assert.equal(r.items.length, t.items.length);
  const observed = label(r.text),
    local = label(t.text);
  if (r.label !== "Escape") assert.equal(local, observed, r.label);
  let max = 0;
  r.items.forEach((v, j) => {
    const w = t.items[j];
    assert.equal(name(v[0]), name(w[0]), r.label);
    assert.deepEqual(v.slice(1, 5), w.slice(1, 5), r.label);
    max = Math.max(max, ...v.slice(5).map((n, k) => Math.abs(n - w[k + 5])));
    res.elements++;
  });
  res.steps.push({
    event: r.label,
    focus: name(r.focus),
    elements: r.items.length,
    detail: r.items.find((n) => n[1] === "tab")?.[0] || null,
    width: r.items.find((n) => n[1] === "separator")?.[2] || null,
    max: +max.toFixed(2),
    observed,
    local,
  });
}
assert.ok(res.steps[0].max <= 3);
for (const [i, r] of a.cells.entries()) {
  const t = b.cells[i];
  assert.ok(r && t);
  assert.deepEqual(r.slice(1), t.slice(1));
  const idx = i % 48;
  assert.equal(
    r[2],
    String(Math.floor(idx / 2)).padStart(2, "0") + (idx % 2 ? ":30" : ":00"),
  );
  if (r[0] !== t[0])
    res.variations.push({
      agent: r[1],
      time: r[2],
      public: +r[0],
      local: +t[0],
    });
  res.cells++;
}
res.max = Math.max(...res.steps.map((s) => s.max));
res.equalValues = res.cells - res.variations.length;
fs.writeFileSync(
  path.join(__dirname, "workload.json"),
  JSON.stringify(res, null, 2) + "\n",
);
console.log(
  res.elements,
  res.max,
  res.equalValues,
  res.variations.map((r) => r.time),
);
