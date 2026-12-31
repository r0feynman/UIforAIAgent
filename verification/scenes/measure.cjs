const fs = require("node:fs"),
  path = require("node:path"),
  assert = require("node:assert/strict");
const dir = path.resolve(__dirname, "../../artifacts"),
  run = process.argv[2] || "scenes";
const read = (folder, file) =>
  JSON.parse(fs.readFileSync(path.join(dir, folder, file + ".json"), "utf-8"));
function body(page) {
  assert.ok(!page.error);
  assert.deepEqual(page.errors, []);
  return page.controls;
}
const report = {};
for (const id of [176, 177, 178, 179, 180, 181, 182, 183, 184, 185]) {
  const r = read(run, id),
    a = body(r.public),
    b = body(r.local);
  assert.equal(a.length, b.length);

  const geometry = a.map((c, i) => {
    const x = b[i];
    assert.equal(c.role, x.role);
    assert.equal(c.name, x.name);
    assert.equal(c.hit, x.hit);
    assert.equal(c.disabled, x.disabled);
    return [x.name, ...x.box.map((v, j) => +(v - c.box[j]).toFixed(2))];
  });
  const maxDelta = Math.max(
    0,
    ...geometry.flatMap((g) => g.slice(1).map(Math.abs)),
  );
  assert.ok(maxDelta <= 3, id + " " + maxDelta + " px");
  const actual = read("scenes-check", id + "-local"),
    source = read("scenes-check", id + "-public");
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
    observations: Object.keys(source.checks).length,
    offstageHits: a.flatMap((c, i) =>
      c.hit === b[i].hit ? [] : [[c.name, c.hit, b[i].hit]],
    ),
    changedLabels: a.flatMap((c, i) =>
      c.name === b[i].name ? [] : [[c.name, b[i].name]],
    ),
    checks: source.checks,

    effects: { public: source.effects, local: actual.effects },
    geometry,
  };
  console.log(id, geometry.length, maxDelta, report[id].observations);
}
fs.writeFileSync(
  path.join(__dirname, "results.json"),
  JSON.stringify(report, null, 2) + "\n",
);
