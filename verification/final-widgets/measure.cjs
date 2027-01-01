const fs = require("node:fs"),
  path = require("node:path"),
  assert = require("node:assert/strict");
const dir = path.resolve(__dirname, "../../artifacts"),
  run = process.argv[2] || "final-widgets";
const read = (folder, file) =>
  JSON.parse(fs.readFileSync(path.join(dir, folder, file + ".json"), "utf-8"));
function body(page) {
  assert.ok(!page.error);
  assert.deepEqual(page.errors, []);
  return page.controls;
}
// Preserve the original samples, comparing only the stable part of a live label.
function stableName(id, c, i) {
  if (id === 170 && c.role === "treeitem")
    return c.name.replace(/Running, [\d.]+s · \$[\d.]+$/, "Running");
  if (id === 169 && [126, 131].includes(i))
    return c.name.replace(/7\.[5-9]s$/, "7.xs");
  return c.name;
}
const report = {};
for (const id of [169, 170, 171, 172, 173, 174, 175]) {
  const r = read(run, id),
    a = body(r.public),
    b = body(r.local);
  assert.equal(a.length, b.length);
  assert.ok(a.length);
  const geometry = a.map((c, i) => {
    const x = b[i];
    assert.equal(c.role, x.role);
    assert.equal(stableName(id, c, i), stableName(id, x, i));
    assert.equal(c.hit, x.hit);
    assert.equal(c.disabled, x.disabled);
    return [x.name, ...x.box.map((v, j) => +(v - c.box[j]).toFixed(2))];
  });
  const maxDelta = Math.max(
    ...geometry.flatMap((g) => g.slice(1).map(Math.abs)),
  );
  assert.ok(maxDelta <= 3, id + " " + maxDelta + " px");
  const actual = read("final-widgets-check", id + "-local"),
    source = read("final-widgets-check", id + "-public");
  for (const result of [actual, source]) {
    assert.ok(!result.failure, result.failure);
    assert.deepEqual(result.errors, []);
    assert.ok(Object.keys(result.checks).length);
  }
  assert.deepEqual(actual.checks, source.checks);
  report[id] = {
    url: r.url,
    when: r.time,
    browser: r.browser,
    viewport: r.viewport,
    stage: r.public.size,
    pixelDifference: r.pixelDifference,
    controls: geometry.length,
    maxDelta,
    sample: {
      169: "16 calls, first billing test at 7.5–7.9 s",
      170: "two running nodes, orchestrator at 5–7 s",
      174: "10:00–10:09 on day two",
    }[id],
    observations: Object.keys(source.checks).length,
    offstageHits: a.flatMap((c, i) =>
      c.hit === b[i].hit ? [] : [[c.name, c.hit, b[i].hit]],
    ),
    changedLabels: a.flatMap((c, i) =>
      c.name === b[i].name ? [] : [[c.name, b[i].name]],
    ),
    checks: source.checks,

    geometry,
  };
  console.log(id, geometry.length, maxDelta, report[id].observations);
}
fs.writeFileSync(
  path.join(__dirname, "results.json"),
  JSON.stringify(report, null, 2) + "\n",
);
