const fs = require("node:fs"),
  path = require("node:path"),
  assert = require("node:assert/strict");
const dir = path.resolve(__dirname, "../../artifacts"),
  run = process.argv[2] || "agent-widgets";
const read = (folder, file) =>
  JSON.parse(fs.readFileSync(path.join(dir, folder, file + ".json"), "utf-8"));
function body(page) {
  assert.ok(!page.error);
  assert.deepEqual(page.errors, []);
  return page.controls;
}
const report = {};
for (const id of [81, 82, 83, 84, 85, 86, 87, 88]) {
  const r = read(run, id),
    a = body(r.public),
    b = body(r.local);
  assert.equal(a.length, b.length);
  assert.ok(a.length);
  const geometry = a.map((c, i) => {
    const x = b[i];
    assert.equal(c.role, x.role);
    assert.equal(c.name, x.name);
    // A calendar link below both clipped stages can also be outside the viewport.
    const below =
      id === 75 &&
      c.name === "Join" &&
      c.box[1] > r.public.size[1] &&
      x.box[1] > r.local.size[1];
    if (below) {
      assert.notEqual(c.hit, true);
      assert.notEqual(x.hit, true);
    } else assert.equal(c.hit, x.hit);
    assert.equal(c.disabled, x.disabled);
    return [x.name, ...x.box.map((v, j) => +(v - c.box[j]).toFixed(2))];
  });
  const maxDelta = Math.max(
    ...geometry.flatMap((g) => g.slice(1).map(Math.abs)),
  );
  assert.ok(maxDelta <= 3, id + " " + maxDelta + " px");
  const actual = read("agent-widgets-check", id + "-local"),
    source = read("agent-widgets-check", id + "-public");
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

    geometry,
  };
  console.log(id, geometry.length, maxDelta, report[id].observations);
}
fs.writeFileSync(
  path.join(__dirname, "results.json"),
  JSON.stringify(report, null, 2) + "\n",
);
