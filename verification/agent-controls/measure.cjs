const fs = require("node:fs"),
  path = require("node:path"),
  assert = require("node:assert/strict");
const dir = path.resolve(__dirname, "../../artifacts"),
  run = process.argv[2] || "agent-controls";
const read = (folder, file) =>
  JSON.parse(fs.readFileSync(path.join(dir, folder, file + ".json"), "utf-8"));
function body(page) {
  assert.ok(!page.error);
  assert.deepEqual(page.errors, []);
  const start = page.controls.findIndex((c) => c.name === "Resize sidebar");
  assert.ok(start >= 0);
  return page.controls.slice(start + 1);
}
const report = {};
for (const id of [205, 212, 217]) {
  const r = read(run, id),
    a = body(r.public),
    b = body(r.local);
  assert.equal(a.length, b.length);
  assert.ok(a.length);
  const geometry = a.map((c, i) => {
    const x = b[i];
    assert.equal(c.role, x.role);
    if (id === 205 && c.name.includes(" caught in the last hour")) {
      const count = (s) => Number(s.match(/(\d+) caught in the last hour/)[1]);
      const title = (s) =>
        s.replace(/\d+ caught in the last hour/, "caught in the last hour");
      assert.equal(title(c.name), title(x.name));
      assert.ok(Math.abs(count(x.name) - count(c.name)) <= 2);
    } else assert.equal(c.name, x.name);
    assert.equal(c.hit, x.hit);
    assert.equal(c.disabled, x.disabled);
    return [x.name, ...x.box.map((v, j) => +(v - c.box[j]).toFixed(2))];
  });
  const maxDelta = Math.max(
    ...geometry.flatMap((g) => g.slice(1).map(Math.abs)),
  );
  assert.ok(maxDelta <= 3, id + " " + maxDelta + " px");
  const actual = read("agent-controls-check", id + "-local"),
    source = read("agent-controls-check", id + "-public");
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
