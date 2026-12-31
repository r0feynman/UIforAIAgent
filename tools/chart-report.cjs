const fs = require("node:fs"),
  assert = require("node:assert/strict");
const rows = [];
for (let id of [120, 121, 126]) {
  const read = (s) =>
    JSON.parse(
      fs.readFileSync("artifacts/chart-keys/" + id + "-" + s + ".json"),
    );
  const pair = [read("ref"), read("local")];
  const [a, b] = pair.map((d) => {
    assert.deepEqual(d.errors, []);
    return d.steps.map(({ label, focus, text }) => {
      const norm = text
        .replace(/[◉✣▣◍•]/g, "")
        .replace(/\s+/g, " ")
        .trim();
      const data =
        id === 120
          ? norm
          : id === 121
            ? norm.split("Stable range ")[1]
            : norm.split("Sep 5 Sep 11 Sep 17 ")[1];
      const value =
        id === 126 && data.includes("· live") ? "Sep 21 · live" : data;
      return { label, focus, value };
    });
  });
  assert.equal(a.length, b.length);
  const states = a.map((x, j) => {
    let y = b[j];
    assert.equal(x.label, y.label);
    assert.equal(x.focus, y.focus);
    if (id !== 121 || (j < 25 && j >= 2)) assert.equal(x.value, y.value);
    return { ...x, ...(x.value === y.value ? {} : { local: y.value }) };
  });
  const measurement = JSON.parse(
    fs.readFileSync("artifacts/Charts/" + id + ".json"),
  );
  const controls = (d) =>
    d.controls.filter((x) => ["BUTTON", "group"].includes(x.role));
  const local = controls(measurement.local);
  const geometry = controls(measurement.public).map((x, j) => {
    const y = local[j];
    assert.deepEqual({ ...x, box: null }, { ...y, box: null });
    let error = Math.max(...x.box.map((v, k) => Math.abs(v - y.box[k])));
    assert(error <= 3);
    return { name: x.name, public: x.box, local: y.box };
  });
  assert.equal(geometry.length, local.length);
  const live =
    id === 126
      ? pair.map((d) => d.steps.map((s) => s.text.match(/\$[\d,]+/)[0]))
      : undefined;
  if (live) for (let arr of live) assert(new Set(arr).size > 1);
  rows.push({
    id,
    doc: pair[0].doc,
    time: pair.map((d) => d.time),
    browser: pair[0].browser,
    geometry,
    states,
    live,
  });
  console.log(id, states.length, states.filter((s) => s.local).length);
}
fs.writeFileSync(
  "verification/charts/summary.json",
  JSON.stringify(rows, null, 2) + "\n",
);
