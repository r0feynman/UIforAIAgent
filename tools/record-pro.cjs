// Retain measured results without screenshots or page body text.
// This command deliberately leaves human grades and notes untouched.
const fs = require("node:fs");
const { resolve } = require("node:path");
const assert = require("node:assert/strict");
const catalog = require("../catalog.json");
const [input, ...requested] = process.argv.slice(2);
assert(input, "Usage: node tools/record-pro.cjs artifacts/RUN [id ...]");
const out = resolve("verification/pro");
fs.mkdirSync(out, { recursive: true });
const ids = requested.length ? requested.map(Number) : catalog.map((_, i) => i);
const read = (id) =>
  JSON.parse(fs.readFileSync(resolve(input, id + ".json"), "utf8"));
const records = ids.map((id) => {
  const row = read(id);
  const { key, doc } = catalog[id];
  assert(
    row.id === id && row.key === key && row.url === doc && !row.failure,
    "Bad comparison #" + id,
  );
  assert(row.public && row.local && Number.isFinite(row.pixelDifference));
  const { commit, viewport, browser, time, pixelDifference, sample } = row;
  function summarize({ size, controls, animations, error, errors }) {
    return {
      size,
      error,
      errors,
      animations,
      controls: controls.map((c) => [c.role, c.name, c.box, c.hit, c.disabled]),
    };
  }
  const gesture = sample ? structuredClone(sample) : null;
  for (const side of ["public", "local"]) {
    const trace = gesture?.[side];
    if (!trace) continue;
    for (const phase of [
      "before",
      "hover",
      "leave",
      "click",
      "settled",
      "escape",
    ]) {
      if (trace[phase]) delete trace[phase].text;
    }
    if (trace.failure) trace.failure = trace.failure.split("\n")[0];
  }
  return {
    id,
    key,
    url: doc,
    commit,
    viewport,
    browser,
    time,
    pixelDifference,
    public: summarize(row.public),
    local: summarize(row.local),
    sample: gesture,
  };
});
for (const record of records)
  fs.writeFileSync(
    resolve(out, record.key + ".json"),
    JSON.stringify(record) + "\n",
  );
console.log(records.length, "measurements recorded");
