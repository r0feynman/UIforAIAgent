const { chromium } = require("playwright"),
  fs = require("node:fs");
const { resolve } = require("node:path"),
  { pathToFileURL } = require("node:url"),
  catalog = require("../../catalog.json");
const out = resolve(__dirname, "../../artifacts/review-cards-check");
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
    if (id !== 67) await shot("start");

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
    if (id === 65) {
      log("sources", await root.getByRole("listitem").count());
      await btn("Copy answer").waitFor({ timeout: 12000 });
      await wait(400);
      const cites = root.getByRole("button", { name: /^Source:/ });
      log("citations", await cites.count());
      await cites.first().hover();
      await wait(380);
      log("tooltip", await root.getByRole("tooltip").count());
      await shot("tooltip");
      await click(btn("Good answer"));
      log("good", await pressed(btn("Good answer")));
      await click(btn("Bad answer"));
      log("bad", await pressed(btn("Bad answer")));
      log("why", await shown("What went wrong?"));
      await click(btn("Too long"));
      log("thanks", await shown("Thanks for the feedback"));
      await click(btn("Compare the houses with the hotel"));
      await wait(1380);
      log("following", await is("Stop"));
      await click(btn("Stop"));
      await wait(380);
      log("stopped", await is("Regenerate"));
      await click(btn("Regenerate"));
      await wait(460);
      log("restarted", await is("Stop"));
    }
    if (id === 66) {
      const chk = root.locator("input").first();
      log("initial", await chk.isChecked());
      await chk.check();
      log("checked", await chk.isChecked());
      await key("Control+Enter", 1180);
      log("approval", await status());
      log("always", await shown("Always"));
      log("replay", await is("Replay"));
      await shot("resolved");
      await click(btn("Replay"));
      await wait(640);
      log("reset", await chk.isChecked());
      await named(/Deny/).focus();
      await key("Escape", 670);
      log("denied", await status());
      await click(btn("Replay"));
      await wait(720);
      await named(/Approve/).focus();
      await key("Meta+Enter", 1180);
      log("meta", await status());
    }
    if (id === 67) {
      await click(btn("Full context"));
      await wait(380);
      log("less", await is("Less context"));
      await key("Tab", 60);
      log("steps", await active());
      await key("Shift+Tab", 50);
      await click(btn("Less context"));
      await click(btn("Ask for changes"));
      log("editor", await active());
      const field = root.locator("textarea").first();
      await field.fill(" ");
      log("empty", await btn("Approve with changes").isDisabled());
      await field.fill("Use the final plan list");
      await key("Escape", 60);
      log("cancel", await active());
      await click(btn("Next request"));
      await wait(130);
      log("edit", await is("Edit"));
      await click(btn("Previous request"));
      await wait(130);
      log("back", await is("Ask for changes"));
      await page.reload({ waitUntil: "domcontentloaded" });
      await root.evaluate((e) => e.scrollIntoView({ block: "center" }));
      await wait(410);
      await click(btn("Ask for changes"));
      await field.fill("Use the final plan list");
      await key("Control+Enter", 760);
      log("changed", await shown("Approved with changes"));
      log("remaining", await is("Edit"));
      await click(btn("Reject"));
      await wait(720);
      log("rejected", await shown("Rejected"));
      await shot("decided");
    }
    if (id === 68) {
      await click(radio("Full auto"));
      log("full", await checked("Full auto"));
      for (let k of [
        "ArrowRight",
        "Home",
        "ArrowLeft",
        "ArrowUp",
        "ArrowDown",
        "ArrowRight",
      ]) {
        await key(k, 480);
        log("focus " + k + Object.keys(data.checks).length, await active());
      }
      await click(btn("Always ask before: Send emails"));
      await wait(540);
      log("lock", await active());
      log("pinned", await pressed(named(/^Send emails: always/)));
      await named(/^Send emails: always/).focus();
      await key("Space", 500);
      log("unlock", await active());
      await click(radio("Always ask"));
      await wait(530);
      log("ask", await shown("6 ask first"));
      await click(radio("If risky"));
      await wait(500);
      log("safe", await shown("2 on its own, 4 ask first"));
      await shot("risky");
    }
    if (id === 69) {
      await click(btn("Decide: Ingest pipeline"));
      await wait(480);
      log("ingest", await active());
      log("answered", await shown("Answered: Kafka"));
      log("first", await status());
      await key("Tab");
      log("tab", await active());
      await key("Escape", 450);
      log("close", await active());
      await key("Enter", 450);
      log("reopen", await active());
      await click(btn("Decide: Weekly report"));
      await wait(480);
      log("report", await shown("Answered: the whole team"));
      await click(btn("Retry: Billing sync"));
      await wait(1680);
      log("retry", await shown("Retried · synced all 3,900 invoices"));
      log("done", await status());
      await click(btn("Show 3 more"));
      await wait(450);
      log("more", await active());
      await shot("expanded");
      await click(btn("Open: Load test"));
      log("load", await active());
      await click(btn("Show less"));
      await wait(430);
      log("less", await is("Show 3 more"));
      await click(btn("Got it"));
      await wait(430);
      log("got", await active());
    }
    if (id === 70) {
      for (let [n, result] of [
        ["SOC 2 claim", "No · 91%"],
        ["Launch date", "Undecided · 52%"],
        ["AI Act", "Yes · 88%"],
      ]) {
        await click(btn(n));
        log(n + " pressed", await pressed(btn(n)));
        await wait(270);
        log(n + " reset", await status());
        await wait(2640);
        log(n + " reading", await status());
        await wait(7470);
        log(n + " conclusion", await status());
        log(n + " verdict", await shown(result));
        await shot(n.split(" ")[0]);
      }
    }
    if (id === 71) {
      const name = input("Phase name");
      await name.fill("Phase 2");
      log("phase", await name.inputValue());
      await click(btn("Add discount"));
      log("discount", await shown("Discount"));
      await click(btn("Add minimum"));
      log("minimum", await shown("Minimum commitment"));
      await click(btn("Add product"));
      await key("ArrowDown");
      log("product", await active());
      await key("Enter", 500);
      log("added", await shown("Platform licence"));
      log("invoice", await shown("$5,579.10"));
      log("total", await shown("$10,000.00"));
      log("rows", await root.getByRole("row").count());
      await shot("billing");
      await click(named(/^Platform licence billed/));
      await key("ArrowDown");
      await key("Enter");
      log("arrears", await shown("Billed in arrears"));
      await click(btn("Remove Platform licence"));
      await wait(450);
      log("removed", await is("Remove Platform licence"));
      await click(
        root.locator("button").filter({ hasText: "1 Jan 2026" }).first(),
      );
      await key("ArrowRight");
      await key("Enter", 450);
      log("date", await shown("2 Jan 2026"));
    }
    if (id === 72) {
      const waiting = (n) => named(new RegExp(n));
      await waiting("Review brief").focus();
      await key("Enter");
      log("question", await shown("The brief is ready"));
      log("focus", await active());
      await click(btn("Later"));
      log("later", await is("Approve"));
      await waiting("Review brief").focus();
      await key("Enter");
      await click(btn("Approve"));
      await wait(460);
      log("answered", await is("Approve"));
      log(
        "approved",
        await named(/Research agent waited.*Review brief/).count(),
      );
      for (let [word, clock] of [
        ["Pick sources", "9:38"],
        ["Merge PR", "10:10"],
        ["Approve prod", "9:45"],
        ["Refund", "10:30"],
      ]) {
        await click(waiting(word));
        await wait(290);
        log(word, await shown(clock));
        log(word + " read", await shown("Answered"));
        await key("Escape");
        log(
          word + " closed",
          await waiting(word).getAttribute("aria-expanded"),
        );
      }
      await shot("lanes");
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
