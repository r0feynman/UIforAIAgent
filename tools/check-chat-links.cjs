const fs = require("node:fs");
const { resolve } = require("node:path");
const assert = require("node:assert/strict");
const report = [];
for (const id of [226, 227, 228, 229, 230]) {
  const {
    reference: a,
    local: b,
    ...meta
  } = JSON.parse(
    fs.readFileSync(
      resolve("artifacts", process.env.RUN || "chat-links", id + ".json"),
    ),
  );
  assert.equal(meta.id, id);
  for (const side of [a, b]) {
    assert.deepEqual(side.errors, []);
    assert.equal(side.events.length, 6);
    assert.equal(side.menus.length, 4);
    assert.equal(side.initial.filter((r) => r[5]).length, 37);
  }
  assert.deepEqual(b.events, a.events);
  const compare = (r, t) => {
    assert.equal(r.length, t.length);
    const d = +Math.max(...r.map((n, j) => Math.abs(n - t[j]))).toFixed(2);
    assert.ok(d <= 3, id + " offset " + d);
    return d;
  };
  const summarize = (rows, other, byName = false) => {
    assert.equal(rows.length, other.length);
    const deltas = rows.map(([name, ...r], j) => {
      const [localName, ...t] = byName
        ? other.find((row) => row[0] === name)
        : other[j];
      assert.equal(name, localName);
      return compare(r.slice(0, 4), t.slice(0, 4));
    });
    return {
      count: rows.length,
      max: Math.max(...deltas),
      items: rows.map((r) => r[0]),
    };
  };
  const rail = summarize(
    a.initial.filter((r) => r[5]),
    b.initial.filter((r) => r[5]),
    true,
  );
  const menus = a.menus.map(([button, submenu, rows], j) => {
    const [btn, title, local] = b.menus[j];
    assert.equal(btn, button);
    assert.equal(submenu, title);
    return { button, submenu, ...summarize(rows, local) };
  });
  const graph = {};
  if (id === 226) {
    assert.equal(a.graph.length, 5);
    assert.equal(b.graph.length, 5);
    graph.reference = a.graph;
    graph.local = b.graph;
    graph.max = compare(a.graph.flat(), b.graph.flat());
  }
  report.push({ ...meta, rail, events: a.events, menus, graph });
  console.log(
    id,
    rail.max,
    menus.reduce((n, m) => n + m.count, 0),
    Math.max(...menus.map((m) => m.max)),
    graph.max,
  );
}
fs.writeFileSync(
  resolve("verification", "chat-body", "links.json"),
  JSON.stringify(report, null, 2) + "\n",
);
