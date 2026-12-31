const { chromium } = require("playwright"),
  fs = require("node:fs");
const { resolve } = require("node:path"),
  { pathToFileURL } = require("node:url"),
  catalog = require("../../catalog.json");
const out = resolve(__dirname, "../../artifacts/office-check");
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
    await wait(remote ? 1500 : 480);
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
    await shot("start");

    const norm = (s) => s.replace(/[\s▲▼▴▾]/g, ""),
      shown = async (s) => norm(await root.innerText()).includes(norm(s));
    const active = () =>
      page.evaluate(() => {
        const e = document.activeElement;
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
    if (id === 240) {
      const query = input("Search decisions");
      await query.fill("zznone");
      await wait(300);
      log("empty", await btn("Show all").isVisible());
      await click(btn("Show all"));
      log("reset", await query.inputValue());
      await click(btn("Filter"));
      await click(filter("Email"));
      log("email", await selected(filter("Email")));
      await key("Escape");
      log("filtered", await named(/^Which hero/).count());
      await click(btn("Filter"));
      await click(btn("Clear all"));
      await key("Escape");
      await wait(320);
      const mail = input("Email text");
      log("before", (await mail.inputValue()).slice(0, 48));
      await mail.fill("Review example");
      await click(btn("Next"));
      await wait(480);
      log("code", await tab("Code").getAttribute("aria-selected"));
      await click(tab("Screenshots"));
      const slider = role("slider", "Before against After");
      log("ratio", await slider.inputValue());
      await slider.focus();
      await key("ArrowRight");
      log("nudge", await slider.inputValue());
      await shot("compare");
      await click(btn("Next"));
      await wait(400);
      const choices = root.getByRole("radio");
      log("options", await choices.count());
      await click(choices.last());
      log("pick", await selected(choices.last()));
      await shot("design");
      await click(btn("Next"));
      await wait(420);
      const part = named(/30 days' 60 days'/);
      log("contract", await shown("Master services agreement"));
      await click(part);
      log("terms", await shown("2 of 3 changes kept"));
      await shot("legal");
      await click(btn("Next"));
      await wait(420);
      log("budget", await shown("Cost per signup"));
      await click(named(/^Send this reply/));
      await wait(460);
      log("after", await mail.inputValue());
      await input("Your own words").fill("Recheck");
      await click(named(/^Don't send|^Ask for changes/));
      await wait(1380);
      log("asked", await shown("Asked for changes"));
      log("decision", await shown("Decided"));
      await click(named(/^Send this reply/));
      await wait(420);
      log("undo", await btn("Undo").isVisible());
      await click(btn("Undo"));
      await wait(650);
      log("returned", await mail.isVisible());
      await click(named(/^Send email/));
      await wait(1300);
      log("done", await shown("Email sent"));
      log("moved", await active());
    }
    if (id === 245) {
      const query = input("Search integrations"),
        apps = () =>
          root
            .getByRole("button", { name: /^(?:Connect|Disconnect) / })
            .count();
      log("initial", await apps());
      await click(btn("Stripe, Zapier and 2 more"));
      log("more", await apps());
      await click(btn("Mixpanel, Make and 1 more"));
      log("all", await apps());
      await click(btn("Connect Notion"));
      await wait(1220);
      log("connect", await btn("Disconnect Notion").isVisible());
      await click(tab("Connected"));
      log("connected", await apps());
      await click(btn("Disconnect Slack"));
      await wait(430);
      log("disconnected", await apps());
      await tab("Connected").focus();
      await key("ArrowRight");
      log("next", await active());
      log("available", await apps());
      await query.fill("google");
      await wait(300);
      log("google", await apps());
      await click(btn("Clear"));
      log("reset", await query.inputValue());
      await query.fill("zzbird");
      await wait(300);
      log("empty", await btn("Clear search").isVisible());
      await click(btn("Request"));
      log("request", await active());
      log("disabled", await btn("Send request").isDisabled());
      await key("Escape");
      log("escape", await active());
      await click(btn("Request"));
      await input("Tool name").fill("Example");
      log("enabled", await btn("Send request").isEnabled());
      await shot("request");
      await click(btn("Send request"));
      await wait(300);
      log("sent", await shown("Request sent – thanks!"));
      log("restore", await active());
      await click(btn("Clear search"));
      log("cleared", await query.inputValue());
    }
    if (id === 241) {
      const chart = root.getByRole("group", {
          name: /Pass rate by version chart/,
        }),
        status = root.getByRole("status").first(),
        rows = () => root.locator("tbody tr").count(),
        sugs = root.locator('[role=button][aria-label^="Suggestion"]');
      log("cases", await rows());
      await chart.focus();
      for (let n = 1; n <= 12; n++) {
        await key("ArrowRight", 110);
        log("v" + n, norm(await status.innerText()));
      }
      await key("Escape");
      await click(btn("v12 current"));
      log("items", await root.getByRole("menuitemradio").count());
      await key("ArrowDown");
      await key("Enter");
      log("v11 selected", await btn("v11").isVisible());
      log("rate", await shown("+7 vs v10"));
      await click(btn("v11"));
      await key("Home");
      await key("Enter");
      await click(btn("Next suggestion"));
      log("opened", await btn("Accept suggestion").isVisible());
      await click(btn("Accept suggestion"));
      await wait(450);
      log("remaining", await sugs.count());
      await click(btn("Reject all"));
      await wait(600);
      log("all reviewed", await shown("All changes reviewed"));
      await click(btn("Undo"));
      await wait(500);
      log("undo", await sugs.count());
      await key("y", 510);
      log("accept", await sugs.count());
      await key("n", 510);
      log("reject", await sugs.count());
      await key("Escape");
      for (let n of ["Pass 22", "Partial 2", "Fail 1", "All"]) {
        await click(radio(n));
        await wait(480);
        log(n, await rows());
        if (n === "Fail 1") await shot("fail");
      }
      await click(btn("Run eval"));
      await wait(760);
      log("running", await btn("Running").isVisible());
      log("queued", await shown("Queued"));
      await wait(4650);
      log("done", await shown("Last run just now"));
      log("run", await btn("Run eval").isVisible());
    }
    if (id === 255) {
      const query = input("Search"),
        cells = root.getByRole("button", {
          name: /, (?:Monday|Tuesday|Wednesday|Thursday|Friday) [0-9]/,
        });
      log("initial", await cells.count());
      await click(btn("New meeting"));
      await wait(150);
      log("new", await shown("New meeting – pick a time on the calendar"));
      await click(named(/^Call with Satya.*Now/));
      await wait(420);
      log("modal", await active());
      log("agenda", await shown("The onboarding case study"));
      await key("Tab");
      log("close", await active());
      await key("Escape");
      log("restore", await active());
      for (let j = 1; j <= 3; j++) {
        await click(btn("Later meetings"));
        await wait(680);
        log("later" + j, await btn("Later meetings").isEnabled());
      }
      await click(named(/^Standup, 9 AM/));
      log("standup", await shown("Lena Lindqvist"));
      await key("Escape", 400);
      for (let j = 1; j <= 3; j++) {
        await click(btn("Earlier meetings"));
        await wait(680);
        log("earlier" + j, await btn("Earlier meetings").isDisabled());
      }
      await click(btn("Next week"));
      await wait(380);
      log("next", await cells.count());
      log("next text", await shown("Jan 04 – Jan 08, 2027"));
      await click(btn("Previous week"));
      await wait(360);
      log("prev", await cells.count());
      await click(named(/pick a week/));
      await wait(340);
      log("picker", await active());
      await key("ArrowLeft");
      log("left", await active());
      await key("Escape");
      await click(btn("Today"));
      await wait(300);
      log("today", await cells.count());
      await click(btn("Monday, December 28"));
      await wait(340);
      log("day", await cells.count());
      await shot("day");
      await click(btn("This week"));
      await wait(320);
      await query.fill("roadmap");
      await wait(320);
      log("search", await cells.count());
      await query.fill("zzzzz");
      await wait(320);
      log("empty", await btn("Show all").isVisible());
      await click(btn("Show all"));
      await wait(300);
      log("reset", await cells.count());
      await click(btn("Filter"));
      await click(filter("Team"));
      log("team", await selected(filter("Team")));
      await key("Escape", 420);
      log("filtered", await cells.count());
      await shot("team");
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
