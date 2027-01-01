// Extra offline check for the completed log. Real-time checks are in check.cjs.
const { chromium } = require("playwright");
const { pathToFileURL } = require("node:url"),
  { resolve } = require("node:path");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    await page.route(/^https?:/, (r) => r.abort());
    await page.clock.install();
    await page.goto(
      pathToFileURL(resolve(__dirname, "../../index.html")).href +
        "#" +
        require("../../catalog.json")[169].key,
    );
    const root = page.locator(".detail .stage");
    await root.getByRole("treegrid").waitFor();
    await page.clock.fastForward(53000);
    await page.waitForTimeout(300);
    const rows = root.getByRole("rowgroup").getByRole("row");
    assert.equal(await rows.count(), 48);
    assert.match(await root.innerText(), /182\.4K tokens/);
    await root.getByRole("radio", { name: /^Retries/ }).click();
    await rows.first().click();
    const open = (label) =>
      root.getByRole("tab", { name: label, exact: true }).click();
    const panel = root.getByRole("tabpanel");
    await open("Retries");
    assert.match(
      await panel.innerText(),
      /429[\s\S]*Too Many Requests[\s\S]*200[\s\S]*Went through/,
    );
    await open("Response");
    const message = JSON.parse(await panel.innerText());
    assert.deepEqual(message.usage, {
      input_tokens: 7400,
      output_tokens: 1320,
    });
    console.log(
      "48 rows, 182.4K tokens, 429 retry, recorded response verified",
    );
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
