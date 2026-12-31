const { chromium } = require("playwright"),
  fs = require("node:fs");
const { resolve } = require("node:path"),
  { pathToFileURL } = require("node:url"),
  catalog = require("../../catalog.json");
const out = resolve(__dirname, "../../artifacts/integration-widgets-check");
fs.mkdirSync(out, { recursive: true });
async function run(browser, id, remote) {
  const side = remote ? "public" : "local",
    page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      timezoneId: "Asia/Seoul",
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
    await wait(remote ? 470 : 350);
    if (remote)
      await page.route(/^https?:/, (r) => {
        const req = r.request();
        if (
          req.method() === "GET" &&
          req.resourceType() === "document" &&
          req.url() === catalog[id].doc
        )
          return r.continue();
        return req.method() === "GET" &&
          new URL(req.url()).origin === new URL(catalog[id].doc).origin &&
          ["script", "image", "stylesheet", "font"].includes(req.resourceType())
          ? r.continue()
          : r.abort();
      });
    page.setDefaultTimeout(4200);
    const norm = (s) => s.replace(/[\s▲▼▴▾]/g, ""),
      shown = async (s) => norm(await root.innerText()).includes(norm(s));
    const active = () =>
      page.evaluate(() => {
        const e = document.activeElement;
        if (e === document.body) return "document";
        return (
          e.getAttribute("aria-label") ||
          e.innerText.trim().replace(/\s+/g, " ").slice(0, 28)
        );
      });
    const named = (n) => root.getByRole("button", { name: n }).last();
    const radio = (n) => role("radio", n);
    const tab = (n) => role("tab", n);
    const input = (n) =>
        root
          .locator(
            'input[aria-label="' + n + '"],textarea[aria-label="' + n + '"]',
          )
          .last(),
      filter = (n) => role("checkbox", n);
    const selected = async (loc) => loc.getAttribute("aria-checked");
    const key = async (k, ms = 230) => {
      await press(k);
      await wait(ms);
    };
    const is = async (n) => btn(n).isVisible(),
      checked = async (n) => radio(n).getAttribute("aria-checked"),
      pressed = async (el) => el.getAttribute("aria-pressed"),
      status = async () =>
        norm(await root.getByRole("status").first().innerText());
    const current = async () => norm(await root.innerText());
    async function until(s, timeout = 8500) {
      const start = Date.now();
      while (!(await shown(s))) {
        if (Date.now() - start > timeout) throw new Error("missing " + s);
        await wait(100);
      }
      return true;
    }

    if (id === 113) {
      for (let i = 0; i < 3; i++) {
        let take = named(/^Take over the/);
        log("ticket " + i, await take.getAttribute("aria-label"));
        await click(take);
        log("join " + i, await active());
        await wait(1300);
        log("hand " + i, await active());
        await click(named(/^Hand .* back/));
        log("leaving " + i, await active());
        await wait(1400);
        log("status " + i, await status());
      }
    }
    if (id === 114) {
      await click(named(/^Coder,/));
      log("worker", await shown("Claude Code on the billing repo"));
      await key("Escape");
      log("return", await active());
      await click(named(/^Fix invoice/));
      log("task", await shown("Rounds once per invoice"));
      await click(btn("Close"));
      log("closed", await root.getByRole("dialog").count());
      log("approval", await until("Waiting for you", 13500));
      await click(named(/^Approve deploy/));
      log("choice", await is("Reject"));
      await click(btn("Approve"));
      log("finish", await until("6 of 6"));
      log("done", await status());
    }
    if (id === 115) {
      log("running", await status());
      for (let s of [
        "820 ms",
        "1.19 s",
        "Done in 5.63 s",
        "187 tokens",
        "43.1 tok/s",
      ])
        log(s, await until(s));
      log("finished", await status());
      log("repeat", await until("Generating"));
    }
    if (id === 116) {
      const first = root
        .getByRole("button", { name: /^Suggestion 1 of 4/ })
        .first();
      await first.focus();
      await key("y");
      log("left after y", await until("3 suggestions"));
      await click(btn("Reject all"));
      log("all", await until("All changes reviewed"));
      await click(btn("Undo"));
      log("undo", await until("3 suggestions"));
      await click(btn("Accept all"));
      log("complete", await until("All changes reviewed"));
      log("undo ready", await is("Undo"));
    }
    if (id === 117) {
      let field = role("combobox", "Search integrations");
      await click(root.getByRole("option", { name: /^Notion/ }));
      log("search focus", await active());
      await key("ArrowDown");
      log("stripe", await checkedApp());
      async function checkedApp() {
        return root.getByRole("switch").getAttribute("aria-label");
      }
      await key("Enter");
      log("off", await checkedApp());
      log("total", await shown("2 of 10 connected"));
      await field.fill("zzz");
      log("none", await shown("No integrations match"));
      await key("Escape");
      log("reset", await field.inputValue());
      await field.fill("Figma");
      await key("Enter");
      log("added", await checkedApp());
      log("count", await shown("3 of 10 connected"));
      await field.fill("");
      for (let i = 0; i < 10; i++) {
        await click(root.getByRole("option").nth(i));
        log("app " + i, await checkedApp());
      }
    }
    if (id === 118) {
      let site = root.getByPlaceholder("yourstore.com"),
        sync = sw("Shopify store sync");
      log("domain", await site.inputValue());
      await site.fill("invalid");
      await key("Tab");
      log("invalid", await until("That doesn't look like a domain"));
      await site.fill("sample.test");
      await click(btn("Discard"));
      log("restore", await site.inputValue());
      await click(root.locator("button").filter({ hasText: "Berlin" }));
      log("zones", await root.getByRole("option").count());
      await click(root.getByRole("option", { name: /Athens/ }));
      log("zone", await shown("Athens"));
      await click(btn("Save"));
      await wait(1400);
      log("saved", await shown("Athens"));
      await click(btn("Generate a new API key"));
      log("key generated", await until("Copy it now"));
      log("copy available", await is("Copy key"));
      await click(btn("Hide key"));
      log("hidden", await is("Show key"));
      await click(sync);
      log("pause", await shown("Paused"));
      await click(sync);
      log("resume", await selected(sync));
    }
    if (id === 119) {
      for (let i = 1; i <= 4; i++) {
        await click(named(new RegExp("^Quarterfinal " + i)));
        log(
          "quarter " + i,
          await root
            .locator("p[aria-label^='Answer of']")
            .first()
            .getAttribute("aria-label"),
        );
      }
      log("semi", await until("Semifinal ·", 12500));
      await click(named(/^Semifinal 1/));
      log("match", await shown("Row lock"));
      log("final", await until("Final ·"));
      await click(named(/^Final:/));
      log("winner", await until("Idempotency key wins"));
      log("score", await shown("9.4"));
      await click(btn("Use Idempotency key"));
      log("restart", await until("Quarterfinal · 0/7"));
    }
    await shot("end");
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
