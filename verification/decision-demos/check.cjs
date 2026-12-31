const { chromium } = require("playwright"),
  fs = require("node:fs");
const { resolve } = require("node:path"),
  { pathToFileURL } = require("node:url"),
  catalog = require("../../catalog.json");
const out = resolve(__dirname, "../../artifacts/decision-demos-check");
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
    const expanded = (el) => el.getAttribute("aria-expanded");
    if (id === 97 || id === 98) {
      const type = id === 97 ? "event" : "run";
      await click(btn("Pause"));
      log("paused", await is("Play"));
      await click(btn("Next " + type));
      await wait(710);
      log("csv", await shown("Export to CSV is broken"));
      log("next", await shown("2 / " + (id === 97 ? "6" : "3")));
      if (id === 97) {
        log("score", await shown("0.91"));
        await click(btn("Raise the threshold"));
        log("raise", await shown("0.90"));
        await click(btn("Lower the threshold"));
        log("lower", await shown("0.85"));
        const el = named(/^Ticket triage/);
        await click(el);
        await wait(400);
        log("detail", await shown("refund | reply | bug"));
        await key("Escape");
        log("close", await expanded(el));
        for (let n of [
          "Not sure the yearly plan",
          "How do I add a teammate?",
          "Refund for the unused add-on",
          "Invoice shows the wrong",
          "Charged twice",
        ]) {
          await click(btn("Next event"));
          await wait(730);
          log(n, await shown(n));
        }
      } else {
        log("bug", await shown("Filed ENG-2291"));
        log("latency", await shown("1.43 ms"));
        for (let n of ["Extract", "Check", "Infer", "Route", "Bug report"]) {
          const el = btn(n + " – details");
          await click(el);
          await wait(450);
          log(n, await expanded(el));
          await key("Escape");
        }
        await click(btn("Next run"));
        await wait(730);
        log("human", await shown("Waiting for a person"));
        await click(btn("Next run"));
        await wait(720);
        log("refund", await shown("Refunded"));
      }
      await click(btn("Previous " + type));
      await wait(600);
      log(
        "back",
        await shown(id === 97 ? "Invoice shows" : "Not sure the yearly"),
      );
      await shot("details");
    }
    if (id === 99) {
      const rule = async (name, number, result) => {
        await click(named(new RegExp("^Check " + name)));
        await wait(590);
        log(name, await shown(name));
        log("rule " + number, await until("Rule " + number + " →", 5250));
        log(name + " result", await shown(result));
      };
      await rule("Noah", 1, "#refunds");
      await rule("Sofia", 5, "Reject");
      await rule("Theo", 7, "Ticket");
      await rule("Lena", 3, "Approve");
      await shot("rule");
    }
    if (id === 100) {
      const tree = root.locator('[tabindex="0"]').first();
      await click(btn("4 Other…"));
      await wait(550);
      log("custom", await active());
      await key("Escape", 620);
      log("close", await is("4 Other…"));
      await key("ArrowRight");
      log("sales", await shown("Sales agent"));
      await key("ArrowRight");
      log("infra", await shown("Infra agent"));
      await key("ArrowLeft");
      await key("ArrowLeft");
      log("incident", await shown("Incident agent"));
      await click(named(/^Roll back/));
      log("then", await shown("Tell customers about it?"));
      await key("Tab");
      log("branch", await active());
      await click(btn("Only tell the team"));
      log("choice", await until("Only tell the team – picked"));
      log("next", await until("2 waiting for you", 4500));
      await shot("second");
    }
    if (id === 101) {
      const list = role("listbox", "Sources");
      log("start", await root.getByRole("option").count());
      await click(root.getByRole("option").first());
      for (let k of ["ArrowDown", "Home"]) {
        await key(k);
        log(k, (await active()).split(",")[0]);
      }
      await click(btn("Dig deeper into What to recommend"));
      await wait(540);
      log("deeper", await shown("Deeper"));
      log("expanded", await until("Notion AI in Business"));
      await click(btn("Stop"));
      log("stopped", await until("Stopped"));
      log("again", await is("Stop"));
      await shot("stopped");
    }
    if (id === 102) {
      const task = named(/^Write release/),
        aut = sw("Auto");
      log("initial", await selected(aut));
      await click(task);
      await key("Enter");
      log("pickup", await shown("Picked up Write release notes"));
      await key("ArrowDown");
      await key("Enter");
      await wait(550);
      log("writer", await shown("Write release notes → Writer"));
      log("cost", await shown("$2.16"));
      await click(aut);
      log("auto", await selected(aut));
      log("queue", await until("Everything is handed out"));
      await shot("auto");
    }
    if (id === 103) {
      const el = root.getByRole("group").first();
      for (const name of [
        "page.tsx",
        "landing-page.tsx",
        "pricing.tsx",
        "brand.ts",
        "hero.png",
        "hero.test.tsx",
        "Done · 15 edits",
      ])
        log(name, await until(name, 7500));
      log("added", await shown("+318"));
      log("removed", await shown("−94"));
      log("net", await shown("+224"));
      await el.focus();
      for (let k of ["Home", "ArrowRight", "End"]) {
        await key(k);
        log(
          k,
          await shown(
            k === "Home" ? "0:06" : k === "ArrowRight" ? "0:14" : "3:32",
          ),
        );
      }
      await key("Escape");
      await shot("final");
    }
    if (id === 104) {
      log("initial", await shown("No files yet"));
      log("size", await until("Too large"));
      log("lost", await until("Connection lost"));
      log("two", await until("2 of 4 uploaded"));
      await click(btn("Retry Budget-2027.xlsx"));
      log("three", await until("3 of 4 uploaded"));
      await click(btn("Remove Hero-Shot.png"));
      await wait(570);
      log("removed", await is("Remove Hero-Shot.png"));
      await click(btn("Clear"));
      log("none", await until("No files yet"));
      await root
        .locator("input")
        .first()
        .setInputFiles([
          {
            name: "sample.txt",
            mimeType: "text/plain",
            buffer: Buffer.from("example"),
          },
        ]);
      log("unsupported", await until("aren't supported"));
      await shot("invalid");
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
