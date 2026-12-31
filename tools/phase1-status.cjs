const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const catalog = require("../catalog.json");
const rows = require("../verification/phase1.json");
const counts = {};
const grades = ["A", "B", "C", "D", "미검증"];
const categories = [
  "screens",
  "components",
  "blocks",
  "illustrations",
  "motion",
];
const empty = () => Object.fromEntries(grades.map((g) => [g, 0]));
for (const cat of categories) counts[cat] = empty();
counts.total = empty();
assert.equal(rows.length, 266);
assert.equal(rows.length, catalog.length);
for (const [i, row] of rows.entries()) {
  const { id, key, cat, grade, evidence, remaining, commit } = row;
  assert(
    id === i && key === catalog[i].key && cat === catalog[i].cat,
    "Catalog mismatch #" + i,
  );
  assert(grades.includes(grade), "Unknown grade #" + i);
  if (grade !== "미검증") {
    assert(
      evidence.trim() && remaining.trim() && /^[a-f0-9]{7,40}$/.test(commit),
      "Missing evidence, remaining differences or tested commit #" + i,
    );
  }
  if (row.checkedAt) {
    const doc = JSON.parse(
      fs.readFileSync(path.resolve(__dirname, "..", evidence), "utf8"),
    );
    assert(
      doc.id === i && doc.key === key && doc.url === catalog[i].doc,
      "Evidence mismatch #" + i,
    );
    assert(
      doc.commit === commit && doc.time === row.checkedAt,
      "Stale evidence #" + i,
    );
    assert(
      Number.isFinite(doc.pixelDifference) && doc.public && doc.local,
      "Incomplete evidence #" + i,
    );
    for (const item of row.reports || []) {
      assert(
        fs.existsSync(path.resolve(__dirname, "..", item)),
        "Missing report " + item,
      );
    }
  }
  counts[cat][grade]++;
  counts.total[grade]++;
}
console.table(counts);
const n = counts.total.A + counts.total.B;
console.log(
  "1단계 B 이상 " +
    n +
    "/266, 미달·미검증 " +
    (266 - n) +
    "개. 최종 승인과 별도 집계.",
);
