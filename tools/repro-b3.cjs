// Local diagnostic only. Keep the historical reference separate from new observations.
const { chromium } = require("playwright");
const { mkdirSync, writeFileSync } = require("node:fs");
const { resolve } = require("node:path");
const { pathToFileURL } = require("node:url");
const history = require("../verification/app-shell/grid-position.json");
const url =
  pathToFileURL(resolve(__dirname, "../index.html")).href + "#app-shell";
const out = resolve(
  __dirname,
  "../artifacts/b3",
  new Date().toISOString().replace(/[:.]/g, "-"),
);

async function record(browser, viewport, resize) {
  const name = viewport.width + "-" + (resize ? "resize" : "direct");
  const page = await browser.newPage({
    viewport: resize ? { width: 1440, height: 1430 } : viewport,
    deviceScaleFactor: 1,
    serviceWorkers: "block",
    acceptDownloads: false,
  });
  const result = { name, viewport, errors: [] };
  page.on("pageerror", (e) => result.errors.push(e.message));
  page.setDefaultTimeout(5000);
  try {
    await page.route(/^https?:/, (route) => route.abort());
    await page.goto(url);
    const root = page.locator(".detail .xu").first();
    await root.waitFor();
    await page.evaluate(() => document.fonts.ready);
    if (resize) {
      await page.waitForTimeout(850);
      await page.setViewportSize(viewport);
    }
    await page.waitForTimeout(650);
    await root.evaluate((el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" }),
    );
    await page.waitForTimeout(300);
    await root
      .getByRole("button", { name: /Q3 launch budget/i })
      .first()
      .click();
    await page.waitForTimeout(700);
    await root
      .locator('[aria-label="800, B3"]')
      .first()
      .click({ button: "right" });
    await page.waitForTimeout(350);
    await root
      .getByRole("menuitem", { name: "Insert", exact: true })
      .first()
      .hover();
    const submenu = root.locator(".wtContextChild");
    await submenu.waitFor();
    await page.waitForTimeout(475);
    result.local = await root.evaluate((el) => {
      const frame = el.getBoundingClientRect();
      const round = (x) => Math.round(x * 100) / 100;
      const bounds = (node) => {
        const r = node.getBoundingClientRect();
        return [
          r.left - frame.left,
          r.top - frame.top,
          r.right - frame.left,
          r.bottom - frame.top,
        ].map(round);
      };
      const child = el.querySelector(".wtContextChild");
      return {
        size: [frame.width, frame.height].map(round),
        menu: bounds(el.querySelector(".wtContext")),
        submenu: bounds(child),
        items: [...child.querySelectorAll('[role="menuitem"]')].map(
          (button) => {
            const r = button.getBoundingClientRect();
            return {
              label: button.innerText,
              centerHit: button.contains(
                document.elementFromPoint(
                  r.x + r.width / 2,
                  r.y + r.height / 2,
                ),
              ),
            };
          },
        ),
      };
    });
    if (!result.local.items.length)
      result.errors.push("No submenu items detected");
    if (resize) {
      const prior = history.cases.find(
        (c) =>
          c.viewport[0] === viewport.width && c.viewport[1] === viewport.height,
      );
      const ref = prior.items.find((i) => i.name === "B3").ref;
      result.historicalReference = {
        size: ref.size,
        menu: ref.menu.bounds,
        submenu: ref.submenu.bounds,
      };
    }
  } catch (error) {
    result.errors.push(error.message);
  } finally {
    await page
      .screenshot({ path: resolve(out, name + ".png") })
      .catch((e) => result.errors.push(e.message));
    await page.close();
  }
  if (result.errors.length) {
    console.error(name, result.errors);
    process.exitCode = 1;
  } else {
    const items = result.local.items;
    console.log(
      name,
      "submenu center hits",
      items.filter((i) => i.centerHit).length + "/" + items.length,
    );
  }
  return result;
}

async function main() {
  mkdirSync(out, { recursive: true });
  console.log("B3 diagnostic output", out);
  const browser = await chromium.launch(
    process.env.CHROME_BIN ? { executablePath: process.env.CHROME_BIN } : {},
  );
  const report = {
    browser: browser.version(),
    platform: process.platform,
    createdAt: new Date().toISOString(),
    unit: "CSS px relative to frame [left, top, right, bottom]. Center hit tests are diagnostic only.",
    cases: [],
  };
  try {
    for (const {
      viewport: [width, height],
    } of history.cases) {
      for (const resize of [false, true]) {
        report.cases.push(await record(browser, { width, height }, resize));
        writeFileSync(
          resolve(out, "report.json"),
          JSON.stringify(report, null, 2) + "\n",
        );
      }
    }
  } finally {
    await browser.close();
  }
}
main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
