const { chromium } = require("playwright");
const { resolve } = require("node:path");
const { pathToFileURL } = require("node:url");
const assert = require("node:assert/strict");
const cat = require("./catalog.json");
(async () => {
  const browser = await chromium.launch(
    process.env.CHROME_BIN ? { executablePath: process.env.CHROME_BIN } : {},
  );
  try {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 1300 },
    });
    page.setDefaultTimeout(9000);
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const root = page.locator(".detail .xu");
    const button = (text) =>
      root.getByRole("button", { name: text, exact: true }).first();
    const tap = (s) => button(s).click();
    const choose = (s) =>
      root.getByRole("menuitem", { name: s, exact: true }).first().click();
    const go = async (i) => {
      await page.goto(
        pathToFileURL(resolve("index.html")).href +
          "?example=" +
          i +
          "#" +
          cat[i].key,
      );
      await root.waitFor();
    };
    await go(0);
    await tap("Next agent");
    await root.getByText("5 / 7", { exact: true }).waitFor();
    await go(6);
    await tap("Credit invoice");
    await root.getByLabel("Credit amount for Growth plan").fill("2345");
    await root.getByText("−$2,345.00", { exact: true }).waitFor();
    await tap("Issue credit note");
    await tap("Issued · Undo");
    await go(18);
    await tap("Add task to Todo");
    const input = root.getByPlaceholder("New task in Todo");
    await input.fill("Test item");
    await input.press("Enter");
    await root.getByText("Test item").click();
    await root.getByLabel("Status").selectOption("1");
    await tap("Done");
    await go(63);
    await tap("Collapse Orchestrator");
    assert.equal(
      await root.getByText("Researcher", { exact: true }).count(),
      0,
    );
    await tap("Expand Orchestrator");
    await go(66);
    await page.keyboard.press("Escape");
    await tap("Replay");
    await go(77);
    await tap("Add");
    await choose("Work in a folder");
    await choose("Research");
    await tap("Request approval");
    await choose("Full access");
    await tap("Voice input");
    await tap("Use recording");
    await tap("Send message");
    await root.getByText("Draft ready").waitFor();
    await go(82);
    await root.locator("input").fill("Test question?");
    await tap("Send comment");
    await tap("Questions");
    await root.getByText("Test question?").first().waitFor();
    await go(151);
    const range = root.locator(".timeBand");
    let b = await range.boundingBox();
    let x = b.x + b.width / 2,
      y = b.y + b.height / 2;
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + 51, y, { steps: 8 });
    await page.mouse.up();
    assert.equal(await range.getAttribute("aria-valuenow"), "560");
    await go(225);
    await tap("New agent");
    await root.getByLabel("Name", { exact: true }).fill("Test agent");
    await tap("Create");
    await root.getByText("Test agent", { exact: true }).waitFor();
    await go(232);
    await tap("Collapse sidebar");
    await tap("Expand sidebar");
    await tap("New tab");
    await tap("Close workspace");
    await tap("Toggle tools");
    await page.keyboard.press("Control+k");
    await root.getByLabel("Command").fill("Permissions");
    await root.getByLabel("Command").press("Enter");
    await button("Back to demo").waitFor();
    assert.deepEqual(errors, []);
    console.log("10 interaction scenarios passed");
  } finally {
    await browser.close();
  }
})();
