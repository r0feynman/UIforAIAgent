const { chromium } = require("playwright");
const { resolve } = require("node:path");
const { pathToFileURL } = require("node:url");
const assert = require("node:assert/strict");
const catalog = require("../catalog.json");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROME_BIN || undefined,
  });
  try {
    const p = await b.newPage({
      viewport: { width: 1440, height: 900 },
      serviceWorkers: "block",
    });
    await p.route(/^https?:/, (r) => r.abort());
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.setDefaultTimeout(4000);
    for (const [i, label] of [
      [117, "Notion"],
    ]) {
      await p.goto(
        pathToFileURL(resolve("index.html")).href + "#" + catalog[i].key,
      );
      const root = p.locator(".detail .xu");
      const input = root.locator("input");
      await input.fill(label);
      const match = root.getByRole("option");
      await match.waitFor();
      assert.equal(await match.count(), 1);
      assert.ok((await root.innerText()).split(label).length >= 3);
      await input.press("Enter");
      assert.equal(await match.getAttribute("aria-selected"), "true");
      await input.fill("NoSuchChoice123");
      assert.equal(await match.count(), 0);
      assert.equal(
        await root.getByRole("button", { name: /^(Dis)?Connect$/i }).count(),
        0,
      );
      await input.fill("");
      await input.press("Escape");
      assert.equal(await match.count(), 0);
      await root.getByRole("button", { name: "Open list" }).click();
      assert.ok((await match.count()) > 1);
    }
    assert.deepEqual(errors, []);
    console.log(
      "Filtered integration: selection, no results, close and reopen passed",
    );
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
