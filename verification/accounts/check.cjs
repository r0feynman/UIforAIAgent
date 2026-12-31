const { chromium } = require("playwright");
const { pathToFileURL } = require("node:url");
const { resolve } = require("node:path");
const assert = require("node:assert/strict");
const catalog = require("../../catalog.json");
async function run(browser, remote) {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    serviceWorkers: "block",
  });
  if (!remote) await page.route(/^https?:/, (r) => r.abort());
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(
    remote
      ? catalog[197].doc
      : pathToFileURL(resolve(__dirname, "../../index.html")).href +
          "#accounts-database",
    { waitUntil: "domcontentloaded" },
  );
  const root = page.locator(
    remote ? ".doc__section--preview .stage" : ".detail .stage",
  );
  await root.scrollIntoViewIfNeeded();
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1200);
  page.setDefaultTimeout(4000);
  const rows = root.locator("tbody tr");
  const btn = (name) => root.getByRole("button", { name, exact: true }).last();
  const detail = root.getByRole("tabpanel");
  const data = { rows: [], sort: [] };
  assert.equal(await rows.count(), 12);
  await detail.getByText("No account open").waitFor();
  for (let i = 0; i < 12; i++) {
    const r = rows.nth(i);
    const title = (await r.locator("td").nth(1).innerText())
      .split("\n")
      .filter(Boolean)[0]
      .trim();
    await r.hover();
    await r.click();
    await detail.getByText(title, { exact: true }).first().waitFor();
    await page.waitForTimeout(350);
    const words = (await detail.innerText()).split("\n").filter(Boolean);
    assert(words.includes("Details") && words.includes("Activity"));
    data.rows.push([title, words[words.indexOf("Website") + 1]]);
  }
  assert.equal(await root.getByRole("tab").count(), 12);
  for (const label of ["Company", "Signal", "People", "Found", "Fit"]) {
    await btn(label).click();
    await page.waitForTimeout(300);
    data.sort.push(
      (await rows.first().locator("td").nth(1).innerText())
        .split("\n")
        .filter(Boolean)[0]
        .trim(),
    );
  }
  assert.deepEqual(data.sort, [
    "Ardent Robotics",
    "Lumen Health",
    "Quanta Retail",
    "Bluepeak",
    "Halcyon AI",
  ]);
  await btn("Filter").click();
  await page
    .getByRole("checkbox", { name: "New funding", exact: true })
    .first()
    .click();
  await page.waitForTimeout(400);
  assert.equal(await rows.count(), 2);
  await page
    .getByRole("button", { name: "Clear all", exact: true })
    .first()
    .click();
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);
  assert.equal(await rows.count(), 12);
  await btn("Close account").click();
  await detail.waitFor({ state: "hidden" });
  await btn("Open account").click();
  await detail.waitFor();
  assert.deepEqual(errors, []);
  console.log(remote ? "Public" : "Local", data);
  await page.close();
  return data;
}
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_BIN || undefined,
  });
  try {
    const local = await run(browser, false);
    if (process.argv.includes("--reference"))
      assert.deepEqual(await run(browser, true), local);
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
