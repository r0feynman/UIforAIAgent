const { chromium } = require("playwright");
const { pathToFileURL } = require("node:url");
const { resolve } = require("node:path");
const { existsSync } = require("node:fs");

async function check() {
  const path = resolve("index.html");
  if (!existsSync(path))
    throw new Error("Build the gallery with npm run check:deps first");
  const executablePath = process.env.CHROME_BIN || undefined;
  if (executablePath && !existsSync(executablePath))
    throw new Error("CHROME_BIN does not point to a browser executable");
  const browser = await chromium.launch({ executablePath });
  try {
    const page = await browser.newPage({ serviceWorkers: "block" });
    await page.route(/^https?:/, (route) => route.abort());
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(pathToFileURL(path).href + "#app-shell");
    await page.locator(".detail .xu").first().waitFor({ timeout: 10000 });
    const fonts = await page.evaluate(
      async () => (await document.fonts.load("16px Inter", "A")).length,
    );
    if (!fonts) throw Error("Bundled Inter font unavailable");
    if (errors.length) throw Error(errors.join("\n"));
    console.log(
      executablePath ? "CHROME_BIN" : "Playwright Chromium",
      browser.version(),
      "loaded local App Shell and Inter",
    );
  } finally {
    await browser.close();
  }
}
check().catch((error) => {
  console.error(error.message);
  console.error(
    "Check CHROME_BIN or run npx playwright install chromium. See DEPENDENCIES.md for Linux libraries.",
  );
  process.exitCode = 1;
});
