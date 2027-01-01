const { chromium } = require("playwright"),
  fs = require("node:fs"),
  { pathToFileURL } = require("node:url");
const viewport = { width: 1440, height: 900 };
async function record(b, id, local) {
  const page = await b.newPage({
      viewport,
      acceptDownloads: false,
      serviceWorkers: "block",
    }),
    { doc, key } = require("../catalog.json")[id];
  try {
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
      { waitUntil: "domcontentloaded" },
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
    await el
      .getByRole("group", { name: /^(Tokens per run|Research agent activity)/ })
      .first()
      .waitFor();
    await el.evaluate((e) =>
      e.scrollIntoView({ block: "center", behavior: "instant" }),
    );
    await page.waitForTimeout(1230);
    return await el.evaluate((el) => {
      const b = el.getBoundingClientRect();
      return [...el.querySelectorAll("[role=group] span")]
        .filter((e) => getComputedStyle(e).cursor === "pointer" && !e.innerText)
        .map((e) => {
          const a = e.getBoundingClientRect();
          return [a.x - b.x, a.y - b.y, a.width, a.height].map(
            (v) => +v.toFixed(2),
          );
        });
    });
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
    for (let id of [2, 163, 167]) {
      const [reference, local] = await Promise.all([
        record(b, id, false),
        record(b, id, true),
      ]);
      const max = Math.max(
        ...reference.flatMap((c, i) =>
          c.map((v, k) => +Math.abs(v - local[i]?.[k]).toFixed(2)),
        ),
      );
      console.log(id, reference.length, local.length, max);
      if (
        reference.length !== { 2: 112, 163: 26, 167: 70 }[id] ||
        reference.length !== local.length ||
        max > 3.1
      )
        process.exitCode = 1;
      results.push({
        id,
        doc: require("../catalog.json")[id].doc,
        reference,
        local,
        max,
      });
    }
    fs.mkdirSync("artifacts", { recursive: true });
    fs.writeFileSync(
      "artifacts/token-markers.json",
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
