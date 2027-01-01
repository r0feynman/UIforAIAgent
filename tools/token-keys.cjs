const { chromium } = require("playwright"),
  fs = require("node:fs"),
  { pathToFileURL } = require("node:url");
const viewport = { width: 1440, height: 900 };
async function measure(b, id, local) {
  const page = await b.newPage({
      viewport,
      acceptDownloads: false,
      serviceWorkers: "block",
    }),
    { doc, key } = require("../catalog.json")[id];
  try {
    page.setDefaultTimeout(9500);
    await page.route(/^https?:/, (r) =>
      !local &&
      r.request().method() === "GET" &&
      new URL(r.request().url()).origin === new URL(doc).origin
        ? r.continue()
        : r.abort(),
    );
    await page.goto(
      local
        ? pathToFileURL(process.cwd() + "/index.html").href + "#" + key
        : doc,
      { waitUntil: "domcontentloaded", timeout: 25000 },
    );
    if (!local)
      page
        .getByRole("button", { name: "Decline", exact: true })
        .first()
        .click({ timeout: 1350 })
        .catch(() => {});
    const el = page
      .locator(local ? ".detail .stage" : ".doc__section--preview .stage")
      .first();
    const data = [];
    if (id === 164) {
      const nodes = el.locator("[role=group] button");
      await nodes.first().waitFor();
      for (let i = 0; i < 12; i++) {
        for (let key of ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]) {
          await nodes.nth(i).focus();
          await page.keyboard.press(key);
          data.push(
            await nodes.evaluateAll(
              (xs, key) => [
                key,
                xs.indexOf(document.activeElement),
                document.activeElement
                  .getAttribute("aria-label")
                  ?.split(",")[0],
              ],
              key,
            ),
          );
        }
      }
    } else {
      await el.getByRole("button", { name: "12 months" }).click();
      await el.getByRole("group", { name: /Agent Token Forecast/ }).focus();
      await page.keyboard.press("Home");
      for (let i = 0; i < 52; i++) {
        await page.waitForTimeout(58);
        data.push(
          (await el.innerText())
            .replace(/\s+/g, " ")
            .match(/Week of \w+ \d+: [\d.]+M tokens.*/)?.[0]
            ?.trim(),
        );
        await page.keyboard.press("ArrowRight");
      }
    }
    return data;
  } finally {
    await page.close();
  }
}
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROME_BIN || undefined,
  });
  try {
    let results = [];
    for (let id of [164, 165]) {
      const [reference, local] = await Promise.all([
        measure(b, id, false),
        measure(b, id, true),
      ]);
      const differences = reference.flatMap((s, j) =>
        JSON.stringify(s) !== JSON.stringify(local[j]) ? [j] : [],
      );
      console.log(id, reference.length, local.length, differences);
      if (
        (id === 165 && new Set(reference).size !== 52) ||
        differences.length ||
        reference.some((s) => !s || s[1] === -1)
      )
        process.exitCode = 1;
      results.push({
        id,
        doc: require("../catalog.json")[id].doc,
        reference,
        local,
        differences,
      });
    }
    fs.mkdirSync("artifacts", { recursive: true });
    fs.writeFileSync(
      "artifacts/token-keys.json",
      JSON.stringify({
        date: new Date().toISOString(),
        browser: b.version(),
        viewport,
        results,
      }) + "\n",
    );
  } finally {
    await b.close();
  }
})();
