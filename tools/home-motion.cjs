const { chromium } = require("playwright");
const fs = require("node:fs");
const { pathToFileURL } = require("node:url");
const { doc, key } = require("../catalog.json")[236];
const viewport = { width: 1440, height: 900 };
async function check(b, local) {
  const page = await b.newPage({ viewport, serviceWorkers: "block" });
  page.setDefaultTimeout(4700);
  try {
    if (local) await page.route(/^https?:/, (r) => r.abort());
    await page.goto(
      local
        ? pathToFileURL(process.cwd() + "/index.html").href + "#" + key
        : doc,
      { waitUntil: "domcontentloaded", timeout: 20000 },
    );
    if (!local)
      await page
        .getByRole("button", { name: "Decline", exact: true })
        .first()
        .click({ timeout: 2100 })
        .catch(() => {});
    const root = page
      .locator(local ? ".detail .stage" : ".doc__section--preview .stage")
      .first();
    const btn = (name) =>
      root.getByRole("button", { name, exact: true }).last();
    await btn("Create table").waitFor();
    await root.evaluate((el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" }),
    );
    await page.waitForTimeout(660);
    if (!local)
      await page.route(/^https?:/, (r) =>
        r.request().method() === "GET" ? r.continue() : r.abort(),
      );
    const steps = [];
    async function motion(name, act, ms) {
      await act();
      const entries = await root.evaluate(async (el, ms) => {
        const start = performance.now(),
          seen = new Map();
        while (performance.now() - start < ms) {
          for (const a of el.getAnimations({ subtree: true })) {
            const t = a.effect.getTiming();
            if (t.iterations === Infinity) continue;
            const x = [
              a.transitionProperty || a.animationName || "web",
              Math.round(t.duration),
              t.delay,
            ];
            seen.set(x.join(), x);
          }
          await new Promise(requestAnimationFrame);
        }
        return [...seen.values()];
      }, ms);
      steps.push({ name, entries });
    }
    for (const n of [
      "Add",
      "Request approval",
      "Auto",
      "Work in a folder",
      "Connect apps",
    ]) {
      await motion(n, () => btn(n).click(), 450);
      await motion(n + "/escape", () => page.keyboard.press("Escape"), 360);
    }
    await motion("quick/hover", () => btn("Create table").hover(), 300);
    await motion("quick/leave", () => page.mouse.move(0, 0), 300);
    await motion("quick/submit", () => btn("Create table").click(), 2700);
    const fold = root.getByRole("button", { name: /Worked for/ }).first();
    await motion("steps/open", () => fold.click(), 475);
    await motion("steps/close", () => fold.click(), 475);
    return steps;
  } finally {
    await page.close();
  }
}
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROME_BIN || undefined,
  });
  try {
    const [reference, local] = await Promise.all([
      check(b, false),
      check(b, true),
    ]);
    fs.mkdirSync("artifacts", { recursive: true });
    fs.writeFileSync(
      "artifacts/home-motion.json",
      JSON.stringify(
        {
          doc,
          viewport,
          browser: b.version(),
          date: new Date().toISOString(),
          reference,
          local,
        },
        null,
        2,
      ) + "\n",
    );
    for (let [i, m] of reference.entries())
      console.log(
        m.name,
        m.entries.map((e) => e.join("/")).join(","),
        "|",
        local[i].entries.map((e) => e.join("/")).join(","),
      );
  } finally {
    await b.close();
  }
})();
