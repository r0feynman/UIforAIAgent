const { chromium } = require("playwright");
const { resolve } = require("node:path");
const { pathToFileURL } = require("node:url");
const assert = require("node:assert/strict");
const catalog = require("./catalog.json");
const file = pathToFileURL(resolve(__dirname, "index.html")).href;
const ids = catalog
  .map((x, i) => i)
  .filter((i) => i >= 197 && i <= 265 && (i < 248 || i > 251));
const requested = process.argv.slice(2);
const queue = ids.filter(
  (i) => !requested.length || requested.includes(catalog[i].key),
);
assert(queue.length);
const expected = queue.length;
async function run(p, i) {
  await p.goto(file + "?sidebar=" + i + "#" + catalog[i].key);
  const root = p.locator(".detail .xu");
  await root.waitFor();
  await root.evaluate((r) => (r.parentElement.style.width = "894px"));
  const sidebar = root.getByRole("separator", {
    name: "Resize sidebar",
    exact: true,
  });
  const expand = root.getByRole("button", {
    name: "Expand sidebar",
    exact: true,
  });
  if ([218, 226, 227, 228, 229, 230].includes(i)) {
    await expand.click();
    await p.waitForTimeout(520);
  }
  await sidebar.waitFor();
  await p.waitForFunction(
    () =>
      Math.abs(
        document.querySelector(".detail .xu").getBoundingClientRect().width -
          894,
      ) < 1,
  );
  const check = async (n, focus = true) => {
    await p.waitForFunction(
      (n) =>
        document
          .querySelector('.detail [aria-label="Resize sidebar"]')
          ?.getAttribute("aria-valuenow") === String(n),
      n,
    );
    const result = await sidebar.evaluate((e) => [
      e.getAttribute("aria-valuemin"),
      e.getAttribute("aria-valuemax"),
      e.tabIndex,
      document.activeElement === e,
    ]);
    assert.deepEqual(result, ["220", "380", 0, focus]);
  };
  await check(272, false);
  await sidebar.focus();
  for (let [key, n] of [
    ["ArrowRight", 288],
    ["ArrowLeft", 272],
    ["Shift+ArrowLeft", 224],
    ["Home", 220],
    ["End", 380],
    ["Enter", 380],
  ]) {
    await p.keyboard.press(key);
    await check(n);
  }
  await sidebar.dblclick();
  await check(272);
  for (let [dx, n] of [
    [16, 298],
    [-32, 246],
    [260, 380],
    [-450, 220],
  ]) {
    const b = await sidebar.boundingBox();
    const x = b.x + b.width / 2,
      y = b.y + b.height / 2;
    await p.mouse.move(x, y);
    await p.mouse.down();
    await p.mouse.move(x + dx, y, { steps: 4 });
    await p.mouse.up();
    await check(n);
  }
  await sidebar.dblclick();
  await check(272);
  if (i === 201) {
    await root
      .getByRole("button", { name: "All projects", exact: true })
      .click();
    await p.keyboard.press("ArrowDown");
    assert.equal(
      await p.evaluate(() => document.activeElement.innerText.trim()),
      "Summer collection",
    );
    await p.keyboard.press("Enter");
    await root.getByRole("button", { name: "Search", exact: true }).click();
    const command = root.getByRole("combobox", { name: "Command" });
    for (let label of ["Write an email", "Post an update", "New document"]) {
      await command.waitFor();
      assert(
        (
          await command.evaluate(
            (e) =>
              document.getElementById(e.getAttribute("aria-activedescendant"))
                ?.innerText,
          )
        )?.startsWith(label),
      );
      await p.keyboard.press("Tab");
    }
    await p.keyboard.press("Escape");
  }
}
(async () => {
  const browser = await chromium.launch(
    process.env.CHROME_BIN ? { executablePath: process.env.CHROME_BIN } : {},
  );
  let passed = 0,
    errors = [];
  try {
    const ctx = await browser.newContext({
      viewport: { width: 1440, height: 1430 },
      serviceWorkers: "block",
    });
    await ctx.route(/^https?:/, (r) => r.abort());
    await Promise.all(
      Array.from({ length: 3 }, async () => {
        while (queue.length) {
          const i = queue.shift(),
            p = await ctx.newPage();
          p.setDefaultTimeout(6000);
          p.on("pageerror", (e) => errors.push([catalog[i].key, e.message]));
          try {
            await run(p, i);
            passed++;
          } catch (e) {
            errors.push([catalog[i].key, e.message.slice(0, 155)]);
          } finally {
            await p.close();
          }
        }
      }),
    );
    console.log("Sidebar tests", passed, "of", expected, "errors", errors);
    assert.equal(errors.length, 0);
    assert.equal(passed, expected);
  } finally {
    await browser.close();
  }
})();
