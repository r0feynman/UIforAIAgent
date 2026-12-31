const { chromium } = require("playwright"),
  fs = require("node:fs");
const { resolve } = require("node:path"),
  { pathToFileURL } = require("node:url"),
  catalog = require("../../catalog.json");
const out = resolve(__dirname, "../../artifacts/revenue-crm-check");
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

    const normal = (s) => s.replace(/[\s▲▼▴▾]/g, ""),
      active = () =>
        page.evaluate(
          () =>
            document.activeElement.getAttribute("aria-label") ||
            document.activeElement.innerText.trim().slice(0, 36),
        );
    const shown = async (text) => (await root.innerText()).includes(text);
    if (id === 231) {
      const groups = root.getByRole("group"),
        ranges = ["Last 7 days", "Last 30 days", "Last 90 days"];
      await click(btn("Save as report"));
      await wait(200);
      log("save", await shown("Saved to Reports"));
      await click(btn("Export"));
      await wait(300);
      log("export", await shown("Export started"));
      for (let i = 0; i < 3; i++) {
        const range = ranges[i];
        if (i) {
          await click(btn(ranges[i - 1]));
          await wait(300);
          log(
            range + " menu",
            await root.getByRole("menuitemradio").allInnerTexts(),
          );
          await click(role("menuitemradio", range));
          await wait(1100);
          log(range + " focus", await active());
        }
        const overview = (await root.innerText())
          .split("Gross revenue")
          .pop()
          .split("Revenue by channel")[0];
        log(
          range + " totals",
          overview
            .match(/[−$]*[0-9,.]+[kM%]?/g)
            .filter((x) => x !== ",")

            .filter((x, j, a) => x !== a[j - 1]),
        );
        for (let j = 4; j < 7; j++) {
          const group = groups.nth(j);
          await group.focus();
          await press("ArrowRight");
          await wait(120);
          log(range + " first " + j, normal(await group.innerText()));
          await press("Home");
          const values = [];
          for (let n = 0; n < 7; n++) {
            await wait(55);
            values.push(normal(await group.innerText()));
            if (n < 6) await press("ArrowRight");
          }
          log(range + " chart " + j, values);
          await group.hover();
          await wait(120);
          log(range + " hover " + j, normal(await group.innerText()));
          await page.mouse.move(2, 2);
        }
      }
    }
    if (id === 239) {
      const cells = root.getByRole("gridcell"),
        grid = root.getByRole("grid"),
        box = (n) => role("checkbox", n);
      await click(btn("Head of Sales"));
      log("roles", await root.getByRole("menuitemradio").allInnerTexts());
      await click(role("menuitemradio", "Account executive"));
      await wait(240);
      log("chosen", await btn("Account executive").count());
      await click(btn("Add to favorites"));
      log("star", await btn("Remove from favorites").count());
      await click(btn("Remove from favorites"));
      for (let n of ["New view", "All views"]) {
        await click(btn(n));
        await wait(250);
        log(
          n,
          await shown(
            n === "New view"
              ? "New views are coming soon"
              : "All views are coming soon",
          ),
        );
      }
      for (let tab of ["Deals", "Contacts", "Renewals", "Company CRM"]) {
        await click(role("tab", tab));
        await wait(480);
        log(
          tab,
          await cells.evaluateAll((xs) =>
            xs.map((x) => x.innerText.trim().replace(/\s+/g, " ")),
          ),
        );
      }
      await grid.focus();
      for (let k of [
        "ArrowRight",
        "ArrowDown",
        "Enter",
        "Escape",
        "End",
        "Home",
      ]) {
        await press(k);
        await wait(200);
        log(k, [
          await active(),
          await root
            .locator("[role=gridcell][aria-selected=true]")
            .first()
            .innerText()
            .catch(() => ""),
        ]);
      }
      await role("gridcell", "Notion").dblclick();
      await wait(260);
      let field = role("textbox", "Company");
      log("edit", await field.inputValue());
      await field.fill("Discard edit");
      await press("Escape");
      await wait(340);
      log("reverted", await cells.nth(1).innerText());
      await role("gridcell", "Notion").dblclick();
      await field.fill("Acme");
      await press("Enter");
      await wait(260);
      log("commit", await role("gridcell", "Acme").count());
      await root
        .getByRole("gridcell", { name: "Productivity", exact: true })
        .first()
        .dblclick();
      await wait(250);
      log("options", await root.getByRole("option").allInnerTexts());
      await click(role("option", "Design"));
      await wait(280);
      log("changed", await cells.nth(2).innerText());
      await click(btn("Value"));
      await wait(420);
      log("sorted", await cells.nth(5).innerText());
      await click(box("Select Linear"));
      log("selected", await btn("Clear").count());
      await click(btn("Clear"));
      await click(btn("Add row"));
      await wait(300);
      log("add", await active());
      await field.fill("Zeta");
      await press("Enter");
      await wait(300);
      log("added", await role("gridcell", "Zeta").count());
      await click(box("Select Zeta"));
      await click(btn("Delete"));
      await wait(350);
      log("removed", await role("gridcell", "Zeta").count());
      await click(box("Select all rows"));
      log("all", await root.getByRole("checkbox", { checked: true }).count());
      await click(btn("Clear"));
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
