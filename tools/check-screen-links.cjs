const fs = require("node:fs"),
  { resolve } = require("node:path"),
  assert = require("node:assert/strict");
const catalog = require("../catalog.json"),
  dir = resolve("artifacts", process.env.RUN || "screen-links");
const ids = process.argv.slice(2).map(Number);
const selected = ids.length
  ? ids
  : catalog
      .map((_, i) => i)
      .filter(
        (i) =>
          i >= 198 &&
          ![
            200, 201, 202, 218, 226, 227, 228, 229, 230, 232, 233, 234, 235,
            236, 237, 243, 248, 249, 250, 251,
          ].includes(i),
      );
const report = [];
let total = 0;
for (let id of selected) {
  const [a, b] = ["ref", "local"].map((k) =>
    JSON.parse(fs.readFileSync(resolve(dir, id + "-" + k + ".json"))),
  );
  for (let row of [a, b]) {
    assert.equal(row.key, catalog[id].key);
    assert.equal(row.doc, catalog[id].doc);
    assert.deepEqual(row.errors, []);
    assert.ok(row.navigation.length);
  }
  assert.deepEqual(a.viewport, b.viewport);
  assert.equal(a.browser, b.browser);
  assert.equal(a.navigation.length, b.navigation.length);
  const links = a.navigation.map((n, j) => {
    const { box, changed, ...x } = n,
      { box: localBox, changed: localChanged, ...y } = b.navigation[j];
    assert.deepEqual(y, x, id + " " + n.name);
    assert.ok(x.destination && x.hit && !x.disabled);
    const delta = Math.max(...box.map((v, k) => Math.abs(v - localBox[k])));
    assert.ok(delta <= 3, id + " " + n.name + " " + delta);
    total++;
    return { ...x, referenceBox: box, localBox, delta: +delta.toFixed(2) };
  });
  report.push({
    id,
    key: a.key,
    doc: a.doc,
    viewport: a.viewport,
    browser: a.browser,
    referenceTime: a.time,
    localTime: b.time,
    links,
  });
}
console.log(
  report.length,
  total,
  "max",
  Math.max(...report.flatMap((s) => s.links.map((r) => r.delta))),
);
fs.writeFileSync(
  resolve(dir, "routes.json"),
  "[\n" + report.map((s) => JSON.stringify(s)).join(",\n") + "\n]\n",
);
