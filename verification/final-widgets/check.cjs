const { chromium } = require("playwright"),
  fs = require("node:fs");
const { resolve } = require("node:path"),
  { pathToFileURL } = require("node:url"),
  catalog = require("../../catalog.json");
const out = resolve(__dirname, "../../artifacts/final-widgets-check");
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
    const focus = async () => norm(await active());
    const attr = (a, b) => a.getAttribute("aria-" + b);
    if (id === 169) {
      const row = (name) => root.getByRole("row", { name }).last(),
        filterName = "Filter calls by name or agent";
      log("16 calls", await shown("16 calls"));
      const time = root.getByRole("group", { name: /Timeline/ }).first();
      await time.focus();
      await key("ArrowRight");
      log("range", await active());
      log("four calls", await shown("4/16 calls"));
      await key("ArrowRight");
      log("move", await active());
      await key("Escape");
      log("clear", await active());
      await input(filterName).fill("Planner");
      await wait(430);
      log("match Planner", await shown("13.4K tokens"));
      await key("Escape");
      log("clear query", await input(filterName).inputValue());
      await input(filterName).fill("Release checklist");
      await wait(330);
      await row(/^notion.fetch_page Release/).click();
      await wait(360);
      log(
        "notion request",
        (await shown("c41f…9e2")) && (await shown("markdown")),
      );
      await click(tab("Response"));
      await wait(420);
      log(
        "notion response",
        (await shown("2026-11-21")) && (await shown("38")),
      );
      await key("Escape", 420);
      await input(filterName).fill("");
      await wait(440);
      await row(/^shell.run apply patch – 5 files/).click();
      await wait(400);
      log("remember tab", await attr(tab("Response"), "selected"));
      await click(tab("Request"));
      await wait(370);
      log("request", await shown("git apply fix.patch"));
      for (const [label, text] of [
        ["Response", "128 insertions"],
        ["Timing", "850ms"],
        ["Retries", "No retries"],
      ]) {
        await click(tab(label));
        await wait(420);
        log(label, await shown(text));
      }
      await key("Escape");
      log(
        "details closed",
        await root.getByRole("region", { name: /details/ }).count(),
      );
      await click(root.getByRole("radio", { name: /^Tools/ }));
      await key("ArrowRight");
      log(
        "filter",
        await attr(root.getByRole("radio", { name: /^Errors/ }), "checked"),
      );
      log("failure", await until("exit 1"));
      await click(root.getByRole("radio", { name: /^All/ }));
      await click(btn("Time"));
      await wait(500);
      log(
        "sorted",
        await attr(root.getByRole("columnheader", { name: "Time" }), "sort"),
      );
      await click(btn("Waterfall"));
      await wait(400);
      log(
        "sort reset",
        await attr(
          root.getByRole("columnheader", { name: "Waterfall" }),
          "sort",
        ),
      );
      log("second error", await until("2 failed", 20000));
      log("retry", await until("Retries 1", 8000));
      log("finished", await until("182.4K tokens", 40000));
      log("48 calls", await shown("48 calls"));
      await shot("finished");
      await click(root.getByRole("radio", { name: /^Retries/ }));
      await wait(460);
      log("retry selection", await shown("draft the changelog"));
    }
    if (id === 170) {
      const trace = root.getByRole("tree"),
        row = (n) => trace.getByRole("treeitem", { name: n }).first();
      log("live", await shown("Live"));
      const home = row(/^Orchestrator/);
      await home.focus();
      await key("ArrowRight");
      log("first", (await active()).split(",")[0]);
      await key("Enter", 400);
      log("open", await root.getByRole("dialog").count());
      log("input", await shown("Split “launch the new pricing page”"));
      await key("Escape", 430);
      log("close", await root.getByRole("dialog").count());
      await key("ArrowDown");
      log("next", (await active()).split(",")[0]);
      await key("Home");
      log("home", (await active()).split(",")[0]);
      await key("ArrowLeft", 760);
      log("collapse", await attr(home, "expanded"));
      await key("ArrowRight", 500);
      log("expand", await attr(home, "expanded"));
      await key("Enter", 370);
      log("details", await shown("STARTED"));
      await key("Escape");
      log("checkout", await until("Fix coupon handling", 12000));
      log("retry", await until("retry"));
      log("ready", await until("Post to #launch"));
      await wait(1460);
      log("duration", await shown("1m 22s"));
      log("cost", await shown("$0.49"));
      log("tokens", await shown("99.7k"));
      log("done", await shown("Done"));
      await shot("done");
      await wait(3200);
      log("loop", await shown("Live"));
    }
    if (id === 171) {
      log("totals", (await shown("257.7M")) && (await shown("$2.7k")));
      for (let label of ["Line", "Area", "Bar", "30D"]) {
        await click(radio(label));
        await key("ArrowRight");
        log(label, await active());
        log(label + " checked", await checked(label));
      }
      await wait(720);
      const chart = root.getByRole("group").first();
      await chart.focus();
      for (let k of [
        "ArrowRight",
        "ArrowRight",
        "End",
        "Home",
        "ArrowLeft",
        "Escape",
      ]) {
        await key(k, 300);
        log(
          k + Object.keys(data.checks).length,
          await root
            .getByRole("status")
            .evaluateAll((nodes) =>
              nodes.map((n) => n.innerText.replace(/\s/g, "")),
            ),
        );
      }
      await click(radio("7D"));
      await wait(740);
      log("7D", await shown("Mar 3"));
      await root.getByRole("group").last().press("End");
      await wait(400);
      log("sync", (await shown("$420")) && (await shown("$15.72")));
    }
    if (id === 172) {
      await wait(960);
      const values = () =>
        root
          .getByRole("meter")
          .evaluateAll((nodes) =>
            nodes.map((e) => [
              e.getAttribute("aria-valuenow"),
              e.getAttribute("aria-valuemax"),
            ]),
          );
      log("meters", await values());
      log("available", await shown("2,580 credits left"));
      await root.getByRole("group").first().focus();
      await key("ArrowRight");
      log("Chat", await shown("3,980 credits"));
      await key("ArrowLeft");
      log("API", await shown("680 credits"));
      await root.getByRole("img").first().focus();
      await key("ArrowRight");
      log("day1", await shown("251 credits"));
      await key("ArrowRight");
      log("day2", await shown("158 credits"));
      await key("Escape");
      log("escape", await shown("Avg 337"));
      await click(radio("Last month"));
      await wait(920);
      log("last period", await values());
      log("limit", await shown("Limit reached"));
      log("credits", await is("Add credits"));
      await key("ArrowRight", 930);
      log("week", await active());
      log("week meters", await values());
      log("7 days", await shown("7,860 credits left"));
      await shot("week");
      await key("ArrowRight", 910);
      log("return", await active());
      log("current", await values());
    }
    if (id === 173) {
      await click(btn("Pause"));
      log("paused", await status());
      log("pressed", await pressed(btn("Resume")));
      await click(btn("Call settings"));
      log("first", await active());
      await key("ArrowDown");
      log("second", await active());
      await key("End");
      log("end", await active());
      await key("Home");
      await key("Enter");
      log(
        "transcript",
        await selected(role("menuitemcheckbox", "Show transcript")),
      );
      await click(role("menuitemcheckbox", "600 ms"));
      log("budget", await until("25 ms over"));
      await key("Escape");
      log("return", await active());
      await click(btn("Resume"));
      log("continue", await is("Pause"));
      log("reply", await until("Speaking"));
      await click(btn("Barge in"));
      await wait(680);
      log("barge in", await status());
    }
    if (id === 174) {
      const run = (n) => named(new RegExp(n));
      log("initial", await root.getByRole("button").count());
      await click(run("Run #1282"));
      await wait(520);
      log("Helix", await shown("Approved by Mara"));
      log("retry", await shown("Sent on retry"));
      await page.mouse.move(1400, 800);
      await key("Escape");
      log("pinned after Escape", await root.getByRole("tooltip").count());
      await click(run("Upcoming run"));
      await wait(460);
      log("schedule", (await shown("Enrich")) && (await shown("13:00")));
      await key("Escape");
      await page.mouse.move(5, 5);
      await wait(500);
      log("approval", await until("Needs you"));
      log("crm", await until("CRM", 8000));
      await run("Run #1281.*Done").waitFor({ timeout: 3800 });
      log("complete", await run("Run #1281.*Done").count());
      log("orbit", await until("Orbit Supply", 9000));
      log("more", await root.getByRole("button").count());
      await shot("extra");
    }
    if (id === 175) {
      const message = input("Message");
      await click(btn("Dictate"));
      await wait(130);
      log("dictate", await is("Stop dictation"));
      await click(btn("Stop dictation"));
      await wait(400);
      log("cancel", await is("Dictate"));
      log("empty", await message.inputValue());
      for (let [label, str] of [
        ["Make it shorter", "ship it Friday"],
        ["Fix the tone", "clear about the deadline"],
        ["Draft a reply", "decide on the spot"],
        ["Polish my email", "the first thing they read"],
      ]) {
        await click(btn(label));
        await wait(220);
        log(label + " pending", await shown("Writing…"));
        log(label, await until(str));
        await wait(500);
        await click(btn("New chat"));
        await wait(520);
      }
      await message.fill("A short draft");
      await key("Shift+Enter");
      log("line break", await message.inputValue());
      await key("Enter");
      log("focus", await active());
      log("draft", await until("ship it Friday"));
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
