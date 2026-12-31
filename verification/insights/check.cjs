const { chromium } = require("playwright"),
  fs = require("node:fs");
const { resolve } = require("node:path"),
  { pathToFileURL } = require("node:url"),
  catalog = require("../../catalog.json");
const out = resolve(__dirname, "../../artifacts/insights-check");
fs.mkdirSync(out, { recursive: true });
async function run(browser, id, remote) {
  const side = remote ? "public" : "local",
    page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      acceptDownloads: false,
      serviceWorkers: "block",
    });
  const data = { checks: {}, effects: {}, errors: [] },
    root = page.locator(
      remote ? ".doc__section--preview .stage" : ".detail .stage",
    );
  const wait = (ms) => page.waitForTimeout(ms),
    role = (type, name) => root.getByRole(type, { name, exact: true }).last(),
    btn = (n) => role("button", n),
    sw = (n) => role("switch", n),
    combo = (n) => role("combobox", n),
    txt = (n) => root.getByText(n, { exact: true }).last(),
    press = (k) => page.keyboard.press(k);
  const log = (k, v) => (data.checks[k] = v);
  const click = async (el) => {
    await el.hover();
    await el.click();
  };
  const shot = async (k) => {
    await root.evaluate((e) => e.scrollIntoView({ block: "center" }));
    await wait(340);
    await root.screenshot({
      path: resolve(out, id + "-" + side + "-" + k + ".png"),
    });
  };
  const effect = async (k, el) => {
    await wait(22);
    data.effects[k] = await el.evaluate((e) => [
      ...new Set(
        e
          .getAnimations({ subtree: true })
          .map((a) => a.effect.getTiming().duration)
          .filter(Number.isFinite)
          .map(Math.round),
      ),
    ]);
  };
  page.on("pageerror", (e) => data.errors.push(e.message));
  try {
    if (!remote) await page.route(/^https?:/, (r) => r.abort());
    await page.goto(
      remote
        ? catalog[id].doc
        : pathToFileURL(resolve(__dirname, "../../index.html")).href +
            "#" +
            catalog[id].key,
      { waitUntil: "domcontentloaded", timeout: 25000 },
    );
    await root.evaluate((e) => e.scrollIntoView({ block: "center" }));
    await page.evaluate(() => document.fonts.ready);
    await wait(remote ? 1500 : 480);
    if (remote)
      await page.route(/^https?:/, (r) => {
        const req = r.request();
        return req.method() === "GET" &&
          new URL(req.url()).origin === new URL(catalog[id].doc).origin &&
          ["script", "image", "stylesheet", "font"].includes(req.resourceType())
          ? r.continue()
          : r.abort();
      });
    page.setDefaultTimeout(4200);
    await shot("start");

    const radio = (name) => role("radio", name),
      active = () =>
        page.evaluate(() =>
          document.activeElement.innerText?.replace(/\s+/g, " ").trim(),
        ),
      list = () => root.getByRole("button", { name: /period before$/ }),
      scores = () =>
        list().evaluateAll((xs) => xs.map((x) => x.getAttribute("aria-label")));
    if (id === 238) {
      const target = root.getByRole("button", { name: /^Mexico:/ });
      await target.hover();
      await wait(320);
      log("tooltip", (await root.innerText()).includes("51.2%"));
      await target.click();
      await wait(580);
      await click(btn("Chart config"));
      const opts = root.getByRole("menuitemradio");
      log("zoom", await opts.nth(1).getAttribute("aria-checked"));
      await click(opts.first());
      await wait(580);
      for (const name of [
        "Share of Voice",
        "Sentiment",
        "Visibility",
        "15d",
        "30d",
        "Custom",
        "7d",
      ]) {
        await click(radio(name));
        await wait(390);
        log(name, await scores());
      }
      await click(btn("More"));
      log("menu", await root.getByRole("menuitem").allInnerTexts());
      await press("Escape");
      await wait(330);
      log("more closed", await btn("More").getAttribute("aria-expanded"));
      for (const name of ["Tags", "Topics", "Platforms"]) {
        await click(btn(name));
        await wait(240);
        log(name, await opts.allInnerTexts());
        log(name + " focus", await active());
        await click(opts.first());
        await wait(440);
        log(name + " effect", (await scores())[0]);
      }
      await click(btn("Chart config"));
      await click(role("menuitemradio", "Europe"));
      await wait(620);
      await click(btn("Chart config"));
      log(
        "Europe",
        await role("menuitemradio", "Europe").getAttribute("aria-checked"),
      );
      await click(opts.last());
      await wait(420);
      log("shading", await txt("Low").isVisible());
      await click(role("tab", "Visibility"));
      await wait(350);
      log(
        "other tab",
        await role("tab", "Visibility").getAttribute("aria-selected"),
      );
      log("info", (await root.innerText()).includes("Visibility opens here"));
      await click(btn("5.6k answers"));
      await wait(240);
      log(
        "answers",
        (await root.innerText()).includes("The answers open here"),
      );
    }
    if (id === 253) {
      const field = root.getByRole("combobox"),
        bulk = sw("Bulk analysis"),
        clear = btn("Clear the analysis");
      data.effects.sky = await root.evaluate((e) =>
        e
          .getAnimations({ subtree: true })
          .map((a) => a.effect.getTiming().duration)
          .filter((d) => d > 5000)
          .sort((a, b) => a - b),
      );
      const keys = root.getByRole("button", { name: /prompts a month/ });
      await click(radio("Falling"));
      await wait(420);
      log(
        "falling",
        await keys.evaluateAll((xs) =>
          xs.slice(-7).map((x) => x.getAttribute("aria-label")),
        ),
      );
      await click(radio("Rising"));
      await click(btn("Analyse"));
      await wait(370);
      log("empty", (await root.innerText()).includes("Type a prompt first"));
      await click(radio("A page's address"));
      log("page", await field.getAttribute("placeholder"));
      log("disabled", await bulk.isDisabled());
      await click(radio("Prompts and keywords"));
      await click(bulk);
      await wait(390);
      log("bulk", await field.getAttribute("placeholder"));
      await field.fill("aeo\nseo\ngeo");
      await click(btn("Analyse"));
      await wait(460);
      log(
        "bulk results",
        await root
          .innerText()
          .then((t) => ["7%", "45%", "19%"].map((s) => t.includes(s))),
      );
      await click(clear);
      await wait(400);
      log("clear", await clear.count());
      await click(bulk);
      await page.mouse.move(1400, 850);
      await field.fill("ae");
      await wait(780);
      await press("ArrowDown");
      await wait(200);
      const opts = root.getByRole("option");
      log(
        "suggest",
        await opts.evaluateAll((xs) =>
          xs.map((x) => x.innerText.replace(/\s/g, "")),
        ),
      );
      log("highlight", await opts.first().getAttribute("aria-selected"));
      await press("Enter");
      await wait(550);
      log("enter", await field.inputValue());
      log("analysis", await clear.count());
      await field.fill("seo");
      await wait(830);
      log(
        "suggest seo",
        await opts.evaluateAll((xs) =>
          xs.map((x) => x.innerText.replace(/\s/g, "")),
        ),
      );
      await press("Escape");
      await wait(280);
      log("closed", await field.getAttribute("aria-expanded"));
      for (let j = 0; j < 14; j++) {
        await click(keys.nth(j));
        await wait(280);
        let t = (await root.innerText())
          .split(/mentions you/i)
          .pop()
          .split("Popular Keywords")[0];
        log("keyword " + j, [
          await field.inputValue(),
          t.replace(/[^0-9.k%]/g, ""),
        ]);
      }
    }
    // More paths
  } catch (e) {
    data.failure = e.message.slice(0, 450);
  } finally {
    fs.writeFileSync(
      resolve(out, id + "-" + side + ".json"),
      JSON.stringify(data, null, 2),
    );
    await page.close();
  }
  return data;
}
(async () => {
  let browser = await chromium.launch({
    executablePath: process.env.CHROME_BIN || undefined,
  });
  try {
    const ids = process.argv
      .slice(2)
      .filter((x) => /^\d+$/.test(x))
      .map(Number);
    for (const i of ids) {
      let [local, ref] = await Promise.all([
        run(browser, i, false),
        ...(process.argv.includes("--reference")
          ? [run(browser, i, true)]
          : []),
      ]);
      let diff = [];
      if (ref)
        for (const k of new Set([
          ...Object.keys(local.checks),
          ...Object.keys(ref.checks),
        ]))
          if (JSON.stringify(local.checks[k]) !== JSON.stringify(ref.checks[k]))
            diff.push([k, local.checks[k], ref.checks[k]]);
      console.log(
        i,
        Object.keys(local.checks).length,
        local.failure,
        ref?.failure,
        diff,
        local.errors,
        ref?.errors,
      );
      if (
        local.failure ||
        ref?.failure ||
        diff.length ||
        !Object.keys(local.checks).length ||
        local.errors.length ||
        ref?.errors.length
      )
        process.exitCode = 1;
    }
  } finally {
    await browser.close();
  }
})();
