const { chromium } = require("playwright");
const { pathToFileURL } = require("node:url");
const assert = require("node:assert/strict");
const catalog = require("../catalog.json");

async function sample(browser, id, local) {
  const { key, doc } = catalog[id];
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    serviceWorkers: "block",
    acceptDownloads: false,
  });
  page.setDefaultTimeout(8000);
  const states = [],
    errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  try {
    await page.route(/^https?:/, (route) => {
      const req = route.request();
      return !local &&
        req.method() === "GET" &&
        new URL(req.url()).origin === new URL(doc).origin &&
        ["document", "script", "stylesheet", "font", "image"].includes(
          req.resourceType(),
        )
        ? route.continue()
        : route.abort();
    });
    await page.goto(
      local
        ? pathToFileURL(process.cwd() + "/index.html").href + "#" + key
        : doc,
      { waitUntil: "domcontentloaded", timeout: 30000 },
    );
    if (!local)
      await page
        .getByRole("button", { name: "Decline", exact: true })
        .first()
        .click({ timeout: 1600 })
        .catch(() => {});
    const root = page
      .locator(local ? ".detail .stage" : ".doc__section--preview .stage")
      .first();
    const button = (name) =>
      root.getByRole("button", { name, exact: true }).first();
    await button("Expand sidebar").click();
    await page.waitForTimeout(450);
    for (const label of ["Q3 launch messaging", "Q3 Campaign"]) {
      const trigger = button("Options for " + label);
      for (const action of label === "Q3 Campaign"
        ? ["Section"]
        : ["Project", "Section"]) {
        await trigger.press("Enter");
        const parent = root.getByRole("menuitem", {
          name: action,
          exact: true,
        });
        await parent.press("ArrowRight");
        for (const key of ["ArrowRight", "End", "Home", "Escape"]) {
          if (key !== "ArrowRight") await page.keyboard.press(key);
          await page.waitForTimeout(140);
          states.push([
            label,
            action,
            key,
            await root.getByRole("menuitemradio").evaluateAll((items) => {
              const current = document.activeElement;
              const name = (node) =>
                (node.getAttribute("aria-label") || node.innerText).trim();
              return [name(current), items.map(name)];
            }),
          ]);
        }
      }
    }
    assert.deepEqual(errors, []);
    return states;
  } finally {
    await page.close();
  }
}

(async () => {
  const browser = await chromium.launch(
    process.env.CHROME_BIN ? { executablePath: process.env.CHROME_BIN } : {},
  );
  try {
    for (const id of [228, 229]) {
      const [ref, local] = await Promise.all(
        [false, true].map((loc) => sample(browser, id, loc)),
      );
      console.log(
        JSON.stringify({ id, browser: browser.version(), ref, local }),
      );
      assert.deepEqual(local, ref);
    }
  } finally {
    await browser.close();
  }
})();
