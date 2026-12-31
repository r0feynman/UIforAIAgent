const { chromium } = require("playwright");
const { resolve } = require("node:path");
const { pathToFileURL } = require("node:url");
const assert = require("node:assert/strict");
const rows = require("../verification/phase1.json");
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_BIN || undefined,
  });
  try {
    const p = await browser.newPage({ serviceWorkers: "block" });
    await p.route(/^https?:/, (r) => r.abort());
    p.setDefaultTimeout(10000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    const url = pathToFileURL(resolve("index.html")).href;
    await p.goto(url);
    const grade = p.getByLabel("검증 등급");
    await grade.waitFor();
    const tiles = p.locator(".tile");
    assert.equal(await tiles.count(), 341);
    for (const key of ["B", "C", "미검증", "open"]) {
      await grade.selectOption(key);
      const n = rows.filter((t) =>
        key === "open" ? !["A", "B"].includes(t.grade) : t.grade === key,
      ).length;
      assert.equal(await tiles.count(), n);
    }
    await p.getByLabel("제공 범위").selectOption("free");
    assert.equal(await tiles.count(), 75);
    await p.getByLabel("제공 범위").selectOption("pro");
    assert.equal(await tiles.count(), 266);
    await p.locator(".reviewFilter summary").click();
    assert.equal(await p.locator(".reviewFilter tbody tr").count(), 6);
    for (const row of rows) {
      const name =
        "P" + String(row.id).padStart(3, "0") + "-" + row.key + ".json";
      assert(
        require("node:fs").existsSync(resolve("planning/inventory", name)),
      );
    }
    for (const width of [1440, 390]) {
      await p.setViewportSize({ width, height: 900 });
      await p.goto("about:blank");
      await p.goto(url + "#gradient-text");
      const detail = p.locator(".reviewStatus");
      await detail.waitFor();
      assert((await detail.innerText()).includes(rows[193].commit.slice(0, 8)));
      assert.equal(
        await detail.getByText("검증 근거").getAttribute("href"),
        rows[193].evidence,
      );
      assert.equal(
        await detail.evaluate((e) => e.scrollWidth <= e.clientWidth + 1),
        true,
      );
    }
    assert.deepEqual(errors, []);
    console.log(
      "Gallery: 341 tiles, scope and grade filters, category totals, 266 plan links and review detail passed",
    );
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
