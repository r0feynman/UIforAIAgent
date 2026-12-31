const { chromium } = require("playwright"),
  fs = require("fs");
(async () => {
  const b = await chromium.launch();
  try {
    let p = await b.newPage({
        viewport: { width: 1440, height: 900 },
        serviceWorkers: "block",
      }),
      doc = require("../catalog.json")[9].doc;
    p.setDefaultTimeout(7000);
    await p.route(/^https?:/, (r) =>
      r.request().method() === "GET" &&
      new URL(r.request().url()).origin === new URL(doc).origin
        ? r.continue()
        : r.abort(),
    );
    await p.goto(doc, { waitUntil: "domcontentloaded" });
    p.getByRole("button", { name: "Decline", exact: true })
      .first()
      .click({ timeout: 1800 })
      .catch(() => {});
    let el = p.locator(".doc__section--preview .stage").first(),
      data = [];
    await el.scrollIntoViewIfNeeded();
    for (let [k, name] of ["Week", "Month", "Quarter"].entries()) {
      await el.getByRole("radio", { name, exact: true }).click();
      await p.waitForTimeout(650);
      const tabs = await el
          .getByRole("tab")
          .evaluateAll((es) => es.map((e) => e.getAttribute("aria-label"))),
        summary = (await el.innerText())
          .split("Top products")
          .pop()
          .match(/\$[\d,]+/g),
        metrics = [];
      for (let j = 0; j < 4; j++) {
        await el.getByRole("tab").nth(j).click();
        await p.waitForTimeout(320);
        const axes = [];
        for (let i = 0; i < 4; i++) {
          if (i % 2 === 0)
            await el
              .getByRole("radio", { name: i ? "Bar chart" : "Line chart" })
              .click();
          if (i % 2 === 1) await el.locator("label:has([role=switch])").click();
          await p.waitForTimeout(220);
          axes.push(
            (await el.getByRole("tabpanel").innerText())
              .split("Compare to previous period")
              .pop()
              .trim()
              .replace(/\s+/g, " ")
              .split(" ")
              .slice(0, 3),
          );
          if (i === 1) {
            let chart = el.locator('[role=group][aria-label*="over the last"]');
            await chart.focus();
            await p.keyboard.press("Home");
            const row = [];
            for (let a = 0; a < [7, 30, 13][k]; a++) {
              await p.waitForTimeout(29);
              row.push(
                (await el.getByRole("status").first().innerText()).replace(
                  /\s+/g,
                  " ",
                ),
              );
              await p.keyboard.press("ArrowRight");
            }
            metrics.push({ row, axes });
          }
          if (i % 2 === 1) await el.locator("label:has([role=switch])").click();
        }
      }
      data.push({ tabs, summary, metrics });
      fs.writeFileSync("artifacts/sales-snapshot.json", JSON.stringify(data));
      console.log(name, tabs[0], metrics[0].row.slice(0, 2), summary?.length);
    }
  } finally {
    await b.close();
  }
})();
