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
    const grades = ["A", "B", "C", "D", "미검증"];
    for (const key of [...grades, "open"]) {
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
    const totals = await p
      .locator(".reviewFilter tbody tr")
      .evaluateAll((trs) =>
        trs.map((tr) =>
          Array.from(tr.querySelectorAll("td"), (td) => Number(td.textContent)),
        ),
      );
    const categories = [
      "screens",
      "components",
      "blocks",
      "illustrations",
      "motion",
      "all",
    ];
    assert.deepEqual(
      totals,
      categories.map((cat) => {
        const group = rows.filter((r) => cat === "all" || r.cat === cat);
        return [
          group.length,
          ...grades.map((g) => group.filter((r) => r.grade === g).length),
          group.filter((r) => r.approved).length,
        ];
      }),
    );
    const detail = p.locator(".reviewStatus");
    for (const row of rows) {
      const name =
        "P" + String(row.id).padStart(3, "0") + "-" + row.key + ".json";
      const plan = "planning/inventory/" + name;
      assert(require("node:fs").existsSync(resolve(plan)));
      await p.goto(url + "#" + row.key);
      const label =
        "#" +
        row.id +
        " · 1단계 " +
        row.grade +
        " · 정밀 승인 " +
        (row.approved ? "완료" : "대기");
      await detail
        .getByText(label, { exact: true })
        .waitFor({ state: "attached" });
      assert.deepEqual(
        await detail
          .locator("a")
          .evaluateAll((links) => links.map((a) => a.getAttribute("href"))),
        [plan, row.evidence, ...(row.reports || [])].filter(Boolean),
        "Review links #" + row.id,
      );
    }
    for (const width of [1440, 390]) {
      await p.setViewportSize({ width, height: 900 });
      await p.goto("about:blank");
      await p.goto(url + "#gradient-text");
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
      "Gallery: 341 tiles, scope and grade filters, category totals, 266 review details and their links passed",
    );
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
