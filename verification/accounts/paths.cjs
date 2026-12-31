// Exercise the same visible controls with pointer and keyboard input on each side.
// Save measurements separately, so a failed comparison can still be diagnosed.
const { chromium } = require("playwright");
const { resolve } = require("node:path");
const { pathToFileURL } = require("node:url");
const fs = require("node:fs");
const assert = require("node:assert/strict");
const dir = resolve(__dirname, "../../artifacts/accounts-paths");
fs.mkdirSync(dir, { recursive: true });
const url = require("../../catalog.json")[197].doc;
async function check(browser, remote) {
  const label = remote ? "public" : "local";
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    serviceWorkers: "block",
  });
  const result = { checks: {}, motion: {}, geometry: {}, errors: [] };
  page.on("pageerror", (e) => result.errors.push(e.message));
  page.setDefaultTimeout(4200);
  if (!remote) await page.route(/^https?:/, (r) => r.abort());
  const log = (k, v) => {
    result.checks[k] = v;
  };
  try {
    await page.goto(
      remote
        ? url
        : pathToFileURL(resolve(__dirname, "../../index.html")).href +
            "#accounts-database",
      { waitUntil: "domcontentloaded", timeout: 20000 },
    );
    const root = page.locator(
      remote ? ".doc__section--preview .stage" : ".detail .stage",
    );
    const rows = root.locator("tbody tr");
    const panels = root.getByRole("tabpanel");
    const tabs = root.getByRole("tab");
    const role = (r, name) => root.getByRole(r, { name, exact: true }).last();
    const b = (name) => role("button", name);
    const sep = role("separator", "Resize account");
    const ck = (s) => role("checkbox", s);
    const wait = (n) => page.waitForTimeout(n);
    const click = async (el) => {
      await el.hover();
      await el.click();
    };
    const press = (k) => page.keyboard.press(k);
    const selected = () =>
      root.getByRole("tab", { selected: true }).innerText();
    const names = () =>
      rows.evaluateAll((es) =>
        es.map((e) =>
          e.cells[1].innerText.split("\n").filter(Boolean)[0].trim(),
        ),
      );
    const snap = async (k) => {
      await root.evaluate((e) =>
        e.scrollIntoView({ block: "center", behavior: "instant" }),
      );
      await root.screenshot({ path: resolve(dir, label + "-" + k + ".png") });
    };
    const size = async (k, el) => {
      const a = await root.boundingBox(),
        v = await el.boundingBox();
      result.geometry[k] = [v.x - a.x, v.y - a.y, v.width, v.height].map(
        (x) => +x.toFixed(2),
      );
    };
    const measure = async (key) => {
      // Identify actual effects by target or animated property, independent of duration.
      await wait(24);
      result.motion[key] = await root.evaluate((node, k) => {
        const effect = node.getAnimations({ subtree: true }).find((a) => {
          const target = a.effect.target;
          if (k === "rowHover")
            return (
              target.closest("tbody tr") &&
              ["opacity", "background-color"].includes(a.transitionProperty)
            );
          if (k === "close" || k === "open")
            return a.transitionProperty === "grid-template-columns";
          if (k === "filter") return target.getAttribute("role") === "dialog";
          if (k === "org")
            return (
              (target.getAttribute("role") === "menu" ||
                target.querySelector("[role=menuitemradio]")) &&
              a.effect.getKeyframes().some((f) => f.opacity !== undefined)
            );
          return target.tagName === "BUTTON" && target.innerText.trim() === k;
        });
        return effect ? Math.round(effect.effect.getTiming().duration) : null;
      }, key);
    };
    await rows.first().waitFor();
    await root.evaluate((e) => e.scrollIntoView({ block: "center" }));
    await page.evaluate(() => document.fonts.ready);
    await wait(1100);
    await rows.first().hover();
    await measure("rowHover");
    await rows.first().focus();
    for (const key of [
      "ArrowUp",
      "End",
      "ArrowDown",
      "Home",
      "ArrowDown",
      "ArrowUp",
    ]) {
      await press(key);
      log(
        "row " + key + " " + Object.keys(result.checks).length,
        await rows.evaluateAll((es) => es.indexOf(document.activeElement)),
      );
    }
    await press("Enter");
    await wait(320);
    log("Enter", await selected());
    await snap("row");
    await size("firstTab", tabs.first());
    for (const name of ["Add to list", "Open account"]) {
      const btn = panels.getByRole("button", { name, exact: true });
      const before = await panels.innerText();
      await size(name, btn);
      await btn.hover();
      await measure(name);
      await btn.click();
      await wait(400);
      log(name, [
        (await panels.innerText()) === before,
        await btn.evaluate((e) => document.activeElement === e),
        await selected(),
      ]);
    }
    await press("Shift+Tab");
    for (let i = 1; i <= 3; i++) {
      await rows.nth(i).focus();
      await press("Space");
      await wait(60);
      log("Space " + i, await selected());
    }
    await tabs.first().click();
    for (const k of [
      "ArrowLeft",
      "ArrowRight",
      "End",
      "Home",
      "ArrowRight",
      "Delete",
      "Backspace",
    ]) {
      await press(k);
      await wait(100);
      log("tab " + k + " " + Object.keys(result.checks).length, [
        await selected(),
        await tabs.evaluateAll((es) => es.indexOf(document.activeElement)),
      ]);
    }
    await click(b("Close Bluepeak"));
    log("remove tab", await tabs.count());
    await click(b("Close Fernway"));
    log("close last", await tabs.allInnerTexts());
    await sep.focus();
    for (const k of [
      "ArrowLeft",
      "ArrowRight",
      "Shift+ArrowLeft",
      "Home",
      "End",
      "Enter",
    ]) {
      await press(k);
      log("resize " + k, await sep.getAttribute("aria-valuenow"));
    }
    await sep.dblclick();
    log("reset", await sep.getAttribute("aria-valuenow"));
    await wait(470);
    const h = await sep.boundingBox(),
      x = h.x + h.width / 2,
      y = h.y + h.height / 2;
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x - 31, y, { steps: 5 });
    await page.mouse.up();
    await wait(480);
    log("drag", await sep.getAttribute("aria-valuenow"));
    await sep.dblclick();
    await wait(480);
    await click(b("Close account"));
    await measure("close");
    await wait(510);
    log("closed", await panels.count());
    await snap("closed");
    await click(b("Open account"));
    await measure("open");
    await wait(510);
    log("open", await panels.count());
    await click(b("Filter"));
    await measure("filter");
    await wait(300);
    const dialog = root.getByRole("dialog").first();
    await size("filter", dialog);
    await snap("filter");
    for (const k of [
      "ArrowDown",
      "ArrowDown",
      "Space",
      "ArrowUp",
      "ArrowLeft",
      "ArrowRight",
      "End",
      "Home",
    ]) {
      await press(k);
      await wait(80);
      log(
        "filter " + k + " " + Object.keys(result.checks).length,
        await page.evaluate(() => [
          document.activeElement.innerText.split("\n")[0],
          document.activeElement.ariaExpanded,
        ]),
      );
    }
    await click(b("Clear all"));
    await wait(380);
    const options = await root.getByRole("checkbox").allInnerTexts();
    assert.equal(options.length, 18);
    log("options", options);
    for (const option of options) {
      await click(ck(option));
      await wait(95);
      log("single " + option, await names());
      await ck(option).click();
    }
    for (const option of [
      "New funding",
      "Hiring surge",
      "Australia",
      "Canada",
      "France",
    ]) {
      await click(ck(option));
      await wait(100);
      log("multi " + option, await names());
    }
    await wait(360);
    await snap("filters");
    await size("filters", dialog);
    await click(b("Remove Hiring surge"));
    log("chip remove", await names());
    await press("Escape");
    await wait(350);
    log(
      "restore",
      await b("Filter").evaluate((e) => e === document.activeElement),
    );
    await click(b("Clear filter"));
    log("clear filter", await rows.count());
    await click(b("Filter"));
    await click(ck("New funding"));
    await click(ck("Australia"));
    await press("Escape");
    await wait(290);
    log(
      "empty",
      await rows
        .first()
        .innerText()
        .then((s) => s.replace(/\s+/g, " ").trim()),
    );
    await click(b("Clear filters"));
    log("reset empty", await rows.count());
    await click(b("affectui"));
    await measure("org");
    await wait(300);
    await snap("org");
    for (const key of ["ArrowDown", "End", "Home", "ArrowUp", "Enter"]) {
      await press(key);
      await wait(55);
      log(
        "org " + key,
        await page.evaluate(() => document.activeElement.innerText.trim()),
      );
    }
    for (const name of ["Northwind", "affectui"]) {
      await click(b(name === "Northwind" ? "Northwind Labs" : "Northwind"));
      await click(role("menuitemradio", name));
      log("switch " + name, await rows.count());
    }
    for (const name of ["Found", "Company", "Signal", "People", "Fit"]) {
      for (const dir of [1, 2]) {
        await click(b(name));
        await wait(120);
        log(name + " " + dir, await names());
      }
    }
    console.log(
      label,
      Object.keys(result.checks).length,
      result.motion,
      result.geometry,
    );
    return result;
  } finally {
    fs.writeFileSync(
      resolve(dir, label + ".json"),
      JSON.stringify(result, null, 2) + "\n",
    );
    await page.close();
  }
}
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_BIN || undefined,
  });
  try {
    const data = await Promise.allSettled([
      check(browser, false),
      ...(process.argv.includes("--reference") ? [check(browser, true)] : []),
    ]);
    for (const v of data) if (v.status === "rejected") console.error(v.reason);
    const [a, b] = data.map((v) => v.value);
    assert(a && (!process.argv.includes("--reference") || b));
    assert.deepEqual(a.errors, []);
    if (b) {
      assert.deepEqual(b.errors, []);
      assert.deepEqual(a.checks, b.checks);
      for (const [name, value] of Object.entries(a.motion)) {
        assert(
          Number.isFinite(value) &&
            Number.isFinite(b.motion[name]) &&
            Math.abs(value - b.motion[name]) <= 50,
          name + " transition",
        );
      }
      for (const [name, box] of Object.entries(a.geometry)) {
        assert(
          box.every((v, j) => Math.abs(v - b.geometry[name][j]) <= 3),
          name + " position or size",
        );
      }
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
