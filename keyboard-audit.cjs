// Local-only audit. Rebuild index.html first. This visits rendered demos and never opens their external links.
const { chromium } = require("playwright");
const fs = require("node:fs");
const { pathToFileURL } = require("node:url");
const { resolve } = require("node:path");
const assert = require("node:assert/strict");
const catalog = require("./catalog.json");
const url = pathToFileURL(resolve(__dirname, "index.html")).href;
const args = process.argv.slice(2);
const selected = catalog.filter((t) => !args.length || args.includes(t.key));
assert(selected.length, "No matching demo keys");
const identify = (el) =>
  el.getAttribute("aria-label") ||
  el.innerText?.trim().replace(/\s+/g, " ").slice(0, 90) ||
  el.getAttribute("placeholder") ||
  el.tagName;
function install() {
  const root = document.querySelector(".detail .xu");
  const text = (el) =>
    el?.getAttribute("aria-label") ||
    el?.innerText?.trim().replace(/\s+/g, " ").slice(0, 90) ||
    el?.getAttribute("placeholder") ||
    el?.tagName ||
    "";
  const current = () => {
    const el = document.activeElement;
    if (!root.contains(el)) return null;
    const active = document.getElementById(
      el.getAttribute("aria-activedescendant") || "",
    );
    return {
      name: text(el),
      role: el.getAttribute("role") || el.tagName,
      active: active ? text(active) : undefined,
      index: Array.prototype.indexOf.call(root.querySelectorAll("*"), el),
    };
  };
  window.readDemoFocus = current;
  const before = [
    ...document.querySelectorAll("button,input,a[href],[tabindex]"),
  ]
    .filter(
      (el) =>
        el.compareDocumentPosition(root) & Node.DOCUMENT_POSITION_FOLLOWING &&
        !el.contains(root) &&
        !el.disabled &&
        el.tabIndex >= 0 &&
        el.getClientRects().length &&
        !el.closest("[inert]"),
    )
    .at(-1);
  before?.focus({ preventScroll: true });
  return root.querySelectorAll("*").length;
}
async function inspect(page, example) {
  const log = { key: example.key, tab: [], menus: [], errors: [] };
  const onError = (e) => log.errors.push(e.message);
  page.on("pageerror", onError);
  const root = page.locator(".detail .xu");
  const focus = () => page.evaluate(() => window.readDemoFocus());
  const key = async (k) => {
    await page.keyboard.press(k);
    await page.waitForTimeout(28);
    return focus();
  };
  const reset = async () => {
    await page.goto("about:blank");
    await page.goto(url + "#" + example.key);
    await root.locator(":scope > *").first().waitFor({ state: "visible" });
    await page.waitForTimeout(150);
    return page.evaluate(install);
  };
  try {
    const maxSteps = await reset();
    const seen = new Set();
    for (let n = 0; n < maxSteps + 8; n++) {
      await page.keyboard.press("Tab");
      const cursor = await focus();
      if (!cursor) {
        if (log.tab.length || n >= 8) break;
        continue;
      }
      if (seen.has(cursor.index)) break;
      seen.add(cursor.index);
      log.tab.push(cursor);
    }
    const triggers = root.locator(
      "button[aria-haspopup]:not([aria-haspopup=false]):not([disabled])",
    );
    const names = await triggers.evaluateAll((list) =>
      list.map(
        (e) =>
          e.getAttribute("aria-label") ||
          e.innerText.trim().replace(/\s+/g, " ").slice(0, 90) ||
          e.tagName,
      ),
    );
    for (const [i, name] of names.entries()) {
      if (
        /^(send|log out|remove|delete|publish|download|export|invite|upload|copy|share)/i.test(
          name,
        )
      )
        continue;
      const btn = triggers.nth(i);
      const test = { name };
      log.menus.push(test);
      if (!(await btn.count()) || (await btn.evaluate(identify)) !== name)
        await reset();
      if (!(await btn.isVisible()) || (await btn.evaluate(identify)) !== name) {
        test.skip = "changed";
        continue;
      }
      await btn.focus();
      if (!(await btn.evaluate((e) => e === document.activeElement))) {
        test.skip = "no focus";
        continue;
      }
      test.open = await key("Enter");
      await page.waitForTimeout(110);
      test.focus = await focus();
      if (
        test.focus &&
        (await root.locator("[role=menu],[role=listbox]").count())
      ) {
        test.next = await key("ArrowDown");
        test.first = await key("Home");
        test.last = await key("End");
      }
      if (await focus()) test.escape = await key("Escape");
      if (
        !(await root.isVisible()) ||
        (await root.locator("[role=menu],[role=listbox],[role=dialog]").count())
      )
        await reset();
    }
  } catch (e) {
    log.errors.push(e.message.slice(0, 220));
  } finally {
    page.removeListener("pageerror", onError);
  }
  return log;
}
(async () => {
  const b = await chromium.launch(
    process.env.CHROME_BIN ? { executablePath: process.env.CHROME_BIN } : {},
  );
  try {
    const ctx = await b.newContext({
      viewport: { width: 1440, height: 1430 },
      acceptDownloads: false,
      serviceWorkers: "block",
    });
    await ctx.route(/^https?:/, (r) => r.abort());
    const tasks = selected.slice(),
      reports = [];
    await Promise.all(
      Array.from({ length: Math.min(3, tasks.length) }, async () => {
        const p = await ctx.newPage();
        p.setDefaultTimeout(6500);
        p.on("dialog", (d) => d.dismiss());
        p.on("popup", (q) => q.close());
        while (tasks.length) reports.push(await inspect(p, tasks.shift()));
      }),
    );
    reports.sort((a, b) => a.key.localeCompare(b.key));
    const errors = reports.filter((x) => x.errors.length);
    fs.writeFileSync("keyboard-results.json", JSON.stringify(reports, null, 2));
    console.log(
      "Screens",
      reports.length,
      "Tab stops",
      reports.flatMap((t) => t.tab).length,
      "Menu trials",
      reports.flatMap((t) => t.menus).length,
      "Errors",
      errors.length,
    );
    assert.equal(reports.length, selected.length);
    if (errors.length) {
      console.log(errors.map((e) => [e.key, e.errors[0]]));
      process.exitCode = 1;
    }
  } finally {
    await b.close();
  }
})();
