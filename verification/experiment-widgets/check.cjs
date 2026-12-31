const { chromium } = require("playwright"),
  fs = require("node:fs");
const { resolve } = require("node:path"),
  { pathToFileURL } = require("node:url"),
  catalog = require("../../catalog.json");
const out = resolve(__dirname, "../../artifacts/experiment-widgets-check");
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

    if (id === 105) {
      const header = named(/^Signup button/);
      await wait(500);
      log("expanded", await header.getAttribute("aria-expanded"));
      await click(radio("Revenue"));
      log("revenue", await checked("Revenue"));
      log("revenue winner", await until("+17.4%"));
      await key("ArrowRight");
      log("metric right", await active());
      log("bounce", await until("−7.5%"));
      await click(radio("Conversion"));
      await click(root.getByRole("radio", { name: /^Try it free/ }));
      log("confidence", await shown("96% confidence"));
      await click(btn("Ship B"));
      log("picked", await until("Try it free picked"));
      await key("Escape");
      log("closed", await header.getAttribute("aria-expanded"));
      log("title focus", await active());
      await click(header);
      log("open", await header.getAttribute("aria-expanded"));
    }
    if (id === 106) {
      log("read", await until("5/7 from input"));
      await wait(300);
      log("lookup", await shown("Gold since 2023"));
      await click(btn("Looks right"));
      log("checked", await until("Checked by you"));
      await click(named(/^order_id/));
      await click(btn("Mark as wrong"));
      let field = root.getByPlaceholder("48213");
      await field.fill("11111");
      await click(btn("Save as failure case"));
      log("saved", await until("Saved as a failure case"));
      log("label", await named(/^order_id/).getAttribute("aria-label"));
      await click(btn("Invoice INV-20418"));
      log("invoice", await until("4/6 from input"));
      log("invoice id", await shown("V-1182"));
      log("missing", await shown("Not in input"));
      await click(btn("Acme MSA v3"));
      log("contract", await until("3/6 from input"));
      log("account", await shown("ACME-0042"));
      log("failed case retained", await shown("11111"));
    }
    if (id === 107) {
      for (const item of [
        "Attempt 1",
        "Rate limited · 429",
        "Timed out",
        "Answered · 412 tokens",
        "Not needed",
        "$0.0027",
      ])
        log(item, await until(item));
      log("final status", await status());
      log("restart", await until("Attempt 1"));
    }
    if (id === 108) {
      const grid = root.getByRole("group").first();
      await grid.focus();
      for (let k of [
        "ArrowRight",
        "ArrowDown",
        "End",
        "Home",
        "Enter",
        "Escape",
      ]) {
        await key(k);
        log(
          k,
          ((await root.innerText()).match(/[a-z]+\.(?:io|com|ai|co)/) ||
            [])[0] || "closed",
        );
      }
      await click(named(/done$/));
      log("filter", await pressed(named(/done$/)));
      await click(named(/done$/));
      log("all", await pressed(named(/done$/)));
      log("failed", await until("Retry failed", 12500));
      log("237 done", await until("237 / 240", 20000));
      log("partial cost", await shown("$3.07"));
      log("retry", await until("240 / 240"));
      log("retry cost", await shown("$3.09"));
      log("duration", await shown("Finished in 26s"));
    }
    if (id === 109) {
      log("keep visible", await until("Keep replies under 120 words"));
      await btn("Keep").click({ timeout: 8000 });
      log("retained", await until("3 rules kept"));
      log("used", await shown("Not used yet"));
      log("correction", await until("Replies should fit on a phone screen"));
      log("forget visible", await is("Forget"));
    }
    if (id === 110) {
      log("stop", await until("Stop", 5000));
      await click(btn("Stop"));
      log("stopped", await until("Run test", 3000));
      const plus = btn("Add a step after New signup");
      await click(plus);
      log("menu", await active());
      await key("ArrowDown");
      log("next", await active());
      await key("Home");
      log("home", await active());
      await key("Enter");
      log("added", await shown("9 steps"));
      log("remove", await is("Remove Ask an agent"));
      await key("Backspace");
      log("removed", await shown("8 steps"));
      await click(btn("Undo"));
      log("undo", await shown("9 steps"));
      await click(btn("Run test"));
      log("passed", await until("steps ran", 13000));
      log("finished", await is("Run test"));
    }
    if (id === 111) {
      await click(radio("7d"));
      log("long", await checked("7d"));
      log("weekly", await until("10,212 blocked"));
      await key("ArrowRight");
      log("short", await active());
      log("hourly", await until("72 blocked"));
      await click(radio("24h"));
      for (let i of [0, 1, 2, 4, 5, 3]) {
        let opt = root.getByRole("option").nth(i);
        await click(opt);
        log(
          "option " + i,
          await root
            .getByRole("region", { name: /^Caught at/ })
            .getAttribute("aria-label"),
        );
      }
      await click(btn("Allow once"));
      log("allowed", await until("Allowed by you"));
      log(
        "remaining",
        await root.getByRole("button", { name: "Allow once" }).count(),
      );
    }
    if (id === 112) {
      await wait(400);
      await click(btn("Pause"));
      log("paused", await is("Resume"));
      await click(named(/^Writer,/));
      log("writer", await is("Jump to 5.1s"));
      await key("ArrowRight");
      log("arrow", (await active()).split(",")[0]);
      await key("Escape");
      log("return", (await active()).split(",")[0]);
      await click(named(/^Reviewer,/));
      await click(btn("Jump to 8.0s"));
      log("jump", await shown("Paused at 8.0s"));
      await click(btn("Resume"));
      log("approve", await until("Approved in 10.5s"));
      log("cost", await shown("$0.37"));
      await click(btn("Replay"));
      log("replay", await is("Pause"));
      await wait(450);
      await click(btn("Restart"));
      log("restart", await is("Pause"));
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
