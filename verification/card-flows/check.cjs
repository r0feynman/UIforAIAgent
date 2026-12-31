const { chromium } = require("playwright"),
  fs = require("node:fs");
const { resolve } = require("node:path"),
  { pathToFileURL } = require("node:url"),
  catalog = require("../../catalog.json");
const out = resolve(__dirname, "../../artifacts/card-flows-check");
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
    if (id !== 76) await shot("start");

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
    if (id === 73) {
      const top = root.locator("button"),
        pick = async (i, n) => {
          await click(top.nth(i));
          await click(role("option", n));
          await wait(390);
        };
      log("initial", await shown("212tasks"));
      await click(btn("Urgent"));
      await wait(390);
      log("hide", await shown("200tasks"));
      log("backlog", await is("Backlog: 23 tasks"));
      await click(btn("Show all"));
      await click(top.nth(0));
      await key("ArrowDown");
      log("metric", await active());
      await key("Enter", 520);
      log("points", await shown("654points"));
      await pick(1, "Priority");
      log("collision", await top.nth(2).innerText());
      log("urgent", await is("Urgent: 33 points"));
      await pick(2, "Team");
      log("teams", await shown("PLATFORM"));
      await pick(1, "Type");
      log("feature", await is("Feature: 340 points"));
      await pick(0, "Task count");
      log("feature count", await is("Feature: 114 tasks"));
      await shot("type");
      await pick(2, "Status");
      log("status", await shown("CANCELED"));
      await pick(2, "None");
      log("empty", await shown("Pick a segment to split the bars"));
    }
    if (id === 74) {
      const diagram = root.getByRole("img").last();
      for (let n of ["24h", "7d", "30d"]) {
        await click(radio(n));
        await wait(700);
        log(n, await diagram.getAttribute("aria-label"));
        for (let c of ["Intercom", "Slack", "API", "API"]) {
          await click(btn(c));
          await wait(420);
          let v = (await root.innerText())
            .replace(/\s+a second/g, " a second")
            .match(/[0-9]+ a second|[0-9]+\.[0-9]+%/g);
          log(n + c + Object.keys(data.checks).length, v);
        }
      }
      await click(radio("7d"));
      await key("ArrowRight");
      log("right", await active());
      await key("Home");
      log("home", await active());
      await shot("thirty");
    }
    if (id === 75) {
      log("today", await btn("Today").isDisabled());
      await click(btn("Next week"));
      await wait(430);
      log("later", await shown("Feb 9"));
      await click(btn("Today"));
      await wait(410);
      log("home", await shown("Feb 2"));
      for (let n of ["Day", "Month", "Year", "Week"]) {
        await click(radio(n));
        await wait(520);
        log(n, await checked(n));
        log(n + " controls", await root.getByRole("button").count());
        if (n === "Day" || n === "Year") await shot(n);
      }
      await click(btn("Previous week"));
      await wait(440);
      log("prev", await shown("Jan 26"));
    }
    if (id === 76) {
      await click(btn("Pause"));
      log("paused", await is("Play"));
      let first = named(/^Read the claim,/);
      await click(first);
      log("dialog", await shown("Starts when"));
      log("file", await shown("In the file"));
      await key("Escape");
      log("closed", await first.getAttribute("aria-expanded"));
      await click(named(/^Site visit,/));
      log("plan", await is("Plan task"));
      await click(btn("Plan task"));
      log("planned", await named(/^Site visit,.*Waiting/).count());
      await key("Escape");
      await click(btn("Restart"));
      await wait(450);
      log("reset", await named(/^Site visit,.*Optional/).count());
      await click(tab("Claim #4822"));
      await wait(1180);
      log("roof", await shown("Roofer's quote"));
      log("value", await shown("$6,150"));
      await key("ArrowRight", 1160);
      log("next", await active());
      log("bike", await shown("Value the bike"));
      await key("Home", 1130);
      log("home", await active());
      log("paused after reset", await is("Play"));
      await click(btn("Play"));
      await wait(7420);
      log("progress", await named(/^Read the claim,.*Done/).count());
      log("covered", await named(/Claim covered, reached/).count());
      await shot("progress");
    }
    if (id === 77) {
      const box = input("Message");
      log("disabled", await btn("Send message").isDisabled());
      await click(btn("Add"));
      await wait(340);
      log("plan", await shown("Plan mode"));
      log("pdf", await shown("Read, create and verify PDFs"));
      await key("Escape");
      log("return", await active());
      for (let n of ["Auto", "Request approval", "Connect apps"]) {
        await click(btn(n));
        await wait(270);
        log(n, await btn(n).getAttribute("aria-expanded"));
        await key("Escape");
        log(n + " close", await active());
      }
      await box.fill("Review only");
      await key("Shift+Enter");
      log("newline", await box.inputValue());
      log("enabled", await btn("Send message").isEnabled());
      await key("Enter", 600);
      log("send", await box.inputValue());
      log("focus", await active());
      log("sent", await shown("Message sent."));
    }
    if (id === 78) {
      const src = root.getByRole("button", { name: /^Source [123]:/ });
      log("cites", await src.count());
      for (let i of [0, 2, 4, 7]) {
        await click(src.nth(i));
        await wait(400);
        log("open" + i, await is("Close source"));
        log("copy" + i, await is("Copy quote"));
        if (i === 4) await shot("open");
        await key("Escape", 430);
        log("close" + i, await is("Close source"));
      }
      await click(btn("Follow up"));
      await wait(420);
      log("follow", await active());
      await key("Escape");
      log("back", await active());
    }
    if (id === 79) {
      const area = input("Message the agents");
      await click(btn("Researcher"));
      log("filter", await pressed(btn("Researcher")));
      for (let k of ["ArrowRight", "End", "Home"]) {
        await key(k);
        log(k, await active());
      }
      await click(btn("Name an agent"));
      await wait(340);
      log("menu", await shown("Orchestrator"));
      await key("Escape");
      await area.fill("Sample follow-up");
      await key("Shift+Enter");
      log("draft", await area.inputValue());
      await key("Enter", 480);
      log("cleared", await area.inputValue());
      log("posted", await shown("Sample follow-up"));
      await shot("sent");
    }
    if (id === 80) {
      const el = root.getByRole("combobox").first(),
        choices = root.getByRole("option");
      await el.focus();
      log("options", await choices.count());
      await key("ArrowDown");
      await key("End");
      await key("Home");
      await key("Enter");
      log("selected", await is("Remove Jonas Weber"));
      await el.fill("designer");
      await wait(300);
      log("matched", await choices.count());
      await key("Enter");
      log("maya", await is("Remove Maya Chen"));
      await el.fill("New Reviewer");
      await wait(220);
      log("create", await shown("Invite “New Reviewer”"));
      await key("Enter");
      log("created", await choices.count());
      await key("Backspace");
      log("arm", await shown("press Backspace again to remove"));
      await key("Backspace");
      log("removed", await shown("New Reviewer removed"));
      await key("Escape");
      log("closed", await el.getAttribute("aria-expanded"));
      await key("ArrowDown");
      log("open", await el.getAttribute("aria-expanded"));
      await shot("selected");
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
