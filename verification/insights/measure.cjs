const fs = require("node:fs"),
  path = require("node:path"),
  assert = require("node:assert/strict");
const dir = path.resolve(__dirname, "../../artifacts"),
  run = process.argv[2] || "insights";
const read = (folder, file) =>
  JSON.parse(fs.readFileSync(path.join(dir, folder, file + ".json"), "utf-8"));
function body(page) {
  assert.ok(!page.error);
  assert.deepEqual(page.errors, []);
  const start = page.controls.findIndex((c) => c.name === "Resize sidebar");
  assert.ok(start >= 0);
  return page.controls
    .slice(start + 1)
    .filter((c) =>
      [
        "BUTTON",
        "TEXTAREA",
        "switch",
        "INPUT",
        "radio",
        "tab",
        "combobox",
        "A",
        "checkbox",
        "radiogroup",
        "tablist",
        "img",
        "path",
      ].includes(c.role),
    );
}
const report = {};
for (const id of [238, 253]) {
  const r = read(run, id),
    a = body(r.public),
    b = body(r.local);
  assert.equal(a.length, b.length);
  assert.ok(a.length);
  const geometry = a.map((c, i) => {
    const x = b[i];
    assert.equal(c.role, x.role);
    if (c.name || c.role !== "INPUT") assert.equal(c.name, x.name);
    assert.equal(c.hit, x.hit);
    assert.equal(c.disabled, x.disabled);
    return [x.name, ...x.box.map((v, j) => +(v - c.box[j]).toFixed(2))];
  });
  const maxDelta = Math.max(
    ...geometry.flatMap((g) => g.slice(1).map(Math.abs)),
  );
  assert.ok(maxDelta <= 3, id + " " + maxDelta + " px");
  const actual = read("insights-check", id + "-local"),
    source = read("insights-check", id + "-public");
  for (const result of [actual, source]) {
    assert.ok(!result.failure, result.failure);
    assert.deepEqual(result.errors, []);
    assert.ok(Object.keys(result.checks).length);
  }
  assert.deepEqual(actual.checks, source.checks);
  assert.deepEqual(Object.keys(actual.effects), Object.keys(source.effects));
  const effects = {};
  for (const [k, v] of Object.entries(source.effects)) {
    const x = actual.effects[k];
    assert.ok(v.length, k);
    assert.equal(x.length, v.length);
    assert.ok(x.every((n, j) => Math.abs(n - v[j]) <= 50));
    effects[k] = [v, x];
  }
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
    animations: Object.keys(effects).length,
    checks: source.checks,
    effects,
    geometry,
  };
  console.log(
    id,
    geometry.length,
    maxDelta,
    report[id].observations,
    report[id].animations,
  );
}
fs.writeFileSync(
  path.join(__dirname, "results.json"),
  JSON.stringify(report, null, 2) + "\n",
);
