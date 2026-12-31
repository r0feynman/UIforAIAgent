const { chromium } = require("playwright"),
  fs = require("node:fs");
const { resolve } = require("node:path"),
  { pathToFileURL } = require("node:url"),
  catalog = require("../../catalog.json");
const out = resolve(__dirname, "../../artifacts/agent-widgets-check");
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
    if (![83, 85, 86, 87, 88].includes(id)) await shot("start");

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
    if (id === 81) {
      const field = combo("Command"),
        options = root.getByRole("option"),
        cur = async () =>
          norm(
            await root.locator("[role=option][aria-selected=true]").innerText(),
          );
      await field.focus();
      log("initial", await options.count());
      for (let k of ["ArrowDown", "Tab", "Shift+Tab", "End", "ArrowUp"]) {
        await key(k);
        log(k, await cur());
      }
      for (let q of ["meeting", "team", "files", "zzzz"]) {
        await field.fill(q);
        await wait(90);
        log(q, [await options.count(), await cur()]);
      }
      await key("Escape");
      log("reset", await field.inputValue());
      await key("Meta+1");
      log("shortcut", await shown("Write an email ⌘ K"));
      await shot("reset");
    }
    if (id === 82) {
      await click(tab("Questions"));
      log(
        "questions",
        await root.getByRole("button", { name: "Resolve comment" }).count(),
      );
      await key("ArrowRight");
      log("active", await active());
      await click(tab("All"));
      await click(btn("Sort comments"));
      log("oldest", await shown("Oldest first"));
      await click(role("menuitemradio", "Oldest first"));
      log(
        "order",
        (await root.innerText()).indexOf("Sofia Marin") <
          (await root.innerText()).indexOf("Mara Lindqvist"),
      );
      let el = input("Add a comment");
      await el.fill("/edit Add tests");
      await key("Enter");
      log("posted", await shown("Add tests"));
      log("clear", await el.inputValue());
      await click(root.getByRole("button", { name: "Run edit" }).first());
      log("busy", await shown("Running…"));
      await wait(1700);
      log("done", await shown("Edit applied"));
      await click(btn("Undo"));
      log("undo", await is("Undo"));
      await click(
        root.getByRole("button", { name: "Resolve comment" }).first(),
      );
      log("resolved", await is("Reopen comment"));
      await click(btn("Reopen comment"));
      log("reopen", await is("Reopen comment"));
      await shot("posted");
    }
    if (id === 83) {
      const first = named(/^Bump version/),
        toggle = named(/^Switch branch/),
        fold = named(/^Merge invoice/);
      await click(first);
      await wait(380);
      log("details", await first.getAttribute("aria-expanded"));
      log("hash", await shown("a41c7e2"));
      for (let k of ["ArrowDown", "End", "Home"]) {
        await key(k);
        log(
          k,
          await page.evaluate(() =>
            document.activeElement.innerText.trim().slice(0, 8),
          ),
        );
      }
      await key("Escape");
      log("close", await first.getAttribute("aria-expanded"));
      await click(fold);
      log("fold", await fold.getAttribute("aria-expanded"));
      await click(toggle);
      for (let k of ["ArrowDown", "End", "Home", "ArrowDown"]) {
        await key(k);
        log("menu" + k, await active());
      }
      await key("Enter");
      log("invoice", await shown("3 commits"));
      log("selected", await active());
      await click(toggle);
      await click(role("menuitemradio", "tax-rates"));
      log("tax", await shown("2 commits"));
      await shot("tax");
    }
    if (id === 84) {
      await click(radio("7d"));
      await wait(780);
      log("week", await shown("$13,590"));
      for (let k of ["ArrowRight", "End", "Home", "ArrowLeft"]) {
        await key(k, 790);
        log(k, await active());
        log(k + " amount", (await root.innerText()).match(/\$[\d,]+/)?.[0]);
      }
      await txt("Organic search").hover();
      await wait(760);
      log("hover", await shown("Organic search · 31%"));
      await shot("organic");
    }
    if (id === 85) {
      await click(btn("Take over"));
      log("paused", await status());
      log("focus", await active());
      const company = input("Company name");
      await company.fill("Fieldnote");
      await click(btn("Add name"));
      log("added", await is("Remove Fieldnote"));
      await click(btn("Remove Fieldnote"));
      log("removed", await is("Remove Fieldnote"));
      await company.fill("Fieldnote");
      await click(btn("Continue"));
      await wait(530);
      log("name", await root.locator("input").first().inputValue());
      log("voice", await checked("Neutral"));
      await click(radio("Formal"));
      await click(radio("Short"));
      log("tone", await checked("Formal"));
      log("length", await checked("Short"));
      await click(btn("Continue"));
      await wait(500);
      log("summary", await shown("Your assistant is ready"));
      await shot("manual");
      await click(btn("Hand back"));
      log("restart", await status());
      await wait(1700);
      log("completed", await shown("All steps done"));
      await shot("done");
      await wait(5300);
      log("replay", await is("Take over"));
    }
    if (id === 86) {
      let el = root.locator("input").first();
      await el.focus();
      log("start", await el.inputValue());
      log("initial rate", await shown("61%"));
      for (let k of ["ArrowRight", "PageUp", "End", "Home", "ArrowLeft"]) {
        await key(k, 125);
        log(k, await el.inputValue());
      }
      await wait(540);
      log("automated", await shown("0 of 10"));
      await key("End", 610);
      log("gated", await shown("10 of 10"));
      await wait(1450);
      log("new mail", await shown("Charged twice for my order"));
      await shot("gate");
    }
    if (id === 87) {
      log("initial", await is("Waiting for 3 agents"));
      const choices = root.getByRole("radio");
      await choices.first().waitFor({ timeout: 8500 });
      log("first", await is("1 conflict to settle"));
      log("file", await shown("payment.ts · lines 40–80"));
      await btn("2 conflicts to settle").waitFor({ timeout: 7400 });
      log("options", await choices.count());
      log(
        "retry",
        await shown("Wraps the charge in three retries with backoff"),
      );
      await shot("both");
      await wait(4250);
      log("tests", await shown("Lines 90–104"));
      await named(/^1 conflict to settle/).waitFor({ timeout: 5400 });
      log("second", await shown("checkout.spec.ts · lines 20–52"));
      await click(choices.first());
      await wait(580);
      log("kept", await selected(choices.first()));
      log("merge", await is("Merge 3 branches"));
      await click(btn("Merge 3 branches"));
      await wait(1050);
      log("post merge", await is("Merge 3 branches"));
      await shot("settled");
    }
    if (id === 88) {
      let meter = root.getByRole("meter"),
        rows = root.locator("li[tabindex]");
      log("max", await meter.getAttribute("aria-valuemax"));
      log("start", await shown("14 tools"));
      await rows.nth(1).focus();
      await key("Home");
      log("home", await active());
      await key("ArrowDown");
      log("tools", await active());
      await key("Escape");
      log("closed", await rows.nth(1).getAttribute("aria-expanded"));
      await click(btn("Compact now"));
      await wait(6400);
      log("accumulated", +(await meter.getAttribute("aria-valuenow")) > 13000);
      await click(btn("Compact now"));
      await wait(390);
      log("busy", await shown("Compacting"));
      await wait(3000);
      log("summary", await shown("Summary"));
      await shot("outcome");
    }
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
