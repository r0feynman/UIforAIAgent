// Verifies each observed sidebar destination by keyboard and pointer, including browser Back and Forward.
const { chromium } = require("playwright");
const { pathToFileURL } = require("node:url");
const { resolve } = require("node:path");
const assert = require("node:assert/strict");
const all = require("./route-tests.json");
const args = process.argv.slice(2);
const queue = all.filter(([key]) => !args.length || args.includes(key));
const total = queue.length;
assert(total);
const url = pathToFileURL(resolve(__dirname, "index.html")).href;
(async () => {
  const browser = await chromium.launch(
    process.env.CHROME_BIN ? { executablePath: process.env.CHROME_BIN } : {},
  );
  try {
    const ctx = await browser.newContext({
      viewport: { width: 1440, height: 1430 },
      serviceWorkers: "block",
      acceptDownloads: false,
    });
    await ctx.route(/^https?:/, (r) => r.abort());
    let results = [],
      failures = [];
    await Promise.all(
      Array.from({ length: 3 }, async () => {
        const p = await ctx.newPage();
        p.setDefaultTimeout(5500);
        p.on("pageerror", (e) =>
          failures.push([p.url().split("#")[1], e.message]),
        );
        const stage = (key) =>
          p.locator('.detail [data-demo="' + key + '"] .xu');
        async function check(key) {
          await stage(key).waitFor();
          assert.equal(new URL(p.url()).hash, "#" + key);
          assert.equal(await p.locator("[data-error]").count(), 0);
        }
        while (queue.length) {
          const [from, name, to, account, occurrence = 0] = queue.shift();
          const log = { from, name, to, account };
          try {
            await p.goto(url + "#" + from);
            await check(from);
            for (const method of ["click", "Enter"]) {
              if (account)
                await stage(from)
                  .getByRole("button", { name: "AM Alex Morgan", exact: true })
                  .first()
                  .click();
              const button = stage(from)
                .getByRole(account ? "menuitem" : "button", {
                  name,
                  exact: true,
                })
                .nth(occurrence);
              if (method === "Enter") await button.press("Enter");
              else await button.click();
              await check(to);
              if (to === "folder" && from.startsWith("app-shell"))
                assert.ok(
                  (await stage(to).innerText())
                    .replace(/\s+/g, " ")
                    .includes("Files / " + name),
                );
              log[method] = new URL(p.url()).hash.slice(1);
              await p.goBack();
              await check(from);
            }
            await p.goForward();
            await check(to);
            log.forward = true;
            results.push(log);
          } catch (e) {
            failures.push([from, name, e.message.slice(0, 290)]);
          }
        }
        await p.close();
      }),
    );
    console.log(
      "Routes checked",
      results.length,
      "of",
      total,
      "errors",
      failures.length,
    );
    if (failures.length) console.error(failures.slice(0, 10));
    if (process.env.ROUTE_REPORT)
      require("node:fs").writeFileSync(
        process.env.ROUTE_REPORT,
        JSON.stringify(results),
      );
    assert.equal(failures.length, 0);
    assert.equal(results.length, total);
  } finally {
    await browser.close();
  }
})();
