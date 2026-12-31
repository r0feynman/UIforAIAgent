const { chromium } = require("playwright"),
  fs = require("node:fs");
const { resolve } = require("node:path"),
  { pathToFileURL } = require("node:url"),
  catalog = require("../../catalog.json");
const out = resolve(__dirname, "../../artifacts/context-widgets-check");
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
    if (id === 89) {
      const toggle = named(/Checkout fixer|Support triage|Codebase scout/);
      await click(toggle);
      log("profiles", await root.getByRole("menuitemradio").count());
      await key("Escape");
      log("focus", await active());
      for (const name of [
        "Codebase scout",
        "Support triage",
        "Checkout fixer",
      ]) {
        await click(toggle);
        await click(
          root.getByRole("menuitemradio", { name: new RegExp(name) }),
        );
        await wait(580);
        log(name, await shown(name));
        log(
          name + " size",
          await shown(
            (name === "Checkout fixer"
              ? "200"
              : name === "Codebase scout"
                ? "500"
                : "128") + "k",
          ),
        );
        log(
          name + " memory",
          await shown(
            name === "Support triage" ? "Support playbook" : "Project memory",
          ),
        );
      }
      log("loading", await until("payment.ts"));
      log("chat", await until("Test run · 20×"));
      log("receipt", await until("receipt.tsx"));
      await btn("Before").waitFor({ timeout: 14000 });
      await click(btn("Before"));
      await wait(950);
      log("kept", await shown("7 kept"));
      log("summarized", await shown("3 summarized"));
      log("dropped", await shown("1 dropped"));
      await click(btn("After"));
      await wait(940);
      log("summary", await shown("Summary"));
      await shot("after");
    }
    if (id === 90) {
      const instance = root.getByRole("group").first();
      log("lists", await root.getByRole("listitem").count());
      log("start", await instance.getAttribute("aria-label"));
      for (const s of [
        "Reading Linear's changelog",
        "Summarizing 14 G2 reviews",
        "Writing a handoff note",
        "Reading the handoff note",
        "Picked up from Researcher #1",
        "Context full – handed off",
        "Comparing seat prices",
        "Writing the summary for Mia",
        "All done",
      ]) {
        log(s, await until(s, 5500));
      }
      log("done", await shown("43k / 200k"));
      await shot("done");
      log("replay", await until("Reading Notion's pricing page"));
    }
    if (id === 91) {
      const files = named(/^Files/);
      await click(files);
      log("open", await files.getAttribute("aria-expanded"));
      await click(btn("Remove schema.prisma"));
      await wait(950);
      log("removed", await shown("166.2K of 200K"));
      log("files", await is("Files 36.7K"));
      await click(btn("Compact Conversation"));
      await wait(160);
      log("busy", await shown("Compacting"));
      await wait(1650);
      log("reduced", await shown("88K of 200K"));
      log("compacted", await shown("Compacted"));
      await shot("summary");
      await click(btn("New chat"));
      await wait(1100);
      log("new", await shown("175.6K of 200K"));
      log("reset", await is("Files 46.1K"));
    }
    if (id === 92) {
      const rows = root.getByRole("treeitem");
      log("start", await shown("Plan the report"));
      await click(btn("Tokens"));
      log("tokens", await pressed(btn("Tokens")));
      await click(btn("Cost"));
      log("cost", await pressed(btn("Cost")));
      log("live", await until("Write the report", 8000));
      await rows.first().focus();
      for (const k of ["ArrowDown", "ArrowRight", "Home", "Enter", "Escape"]) {
        await key(k);
        log(k, (await active()).split(",")[0]);
      }
      log("saved", await until("Save report"));
      await wait(900);
      log("totals", await shown("$0.46"));
      log("tokens done", await shown("125k"));
      log(
        "failed",
        await root.getByRole("treeitem", { name: /Failed/ }).count(),
      );
      await click(named(/^Write the report/));
      await wait(560);
      log("details", await shown("PROMPT"));
      await shot("done");
    }
    if (id === 93) {
      const plan = named(/^plan,/),
        translate = named(/^translate,/),
        all = root.locator("[role=button]");
      log("spans", await all.count());
      log("baseline", await shown("1m 52s of 2m 06s"));
      await click(plan);
      log("description", await shown("code and a docs track"));
      for (const k of [
        "ArrowRight",
        "Home",
        "Shift+ArrowLeft",
        "ArrowRight",
        "Shift+ArrowRight",
        "ArrowDown",
        "ArrowUp",
      ]) {
        await key(k);
        log("key" + Object.keys(data.checks).length, await active());
      }
      await click(btn("Reset"));
      log("reset", await active());
      await click(translate);
      for (let i = 0; i < 4; i++) await key("Shift+ArrowLeft", 130);
      log("shift", await active());
      log("switch", await shown("1m 50s of 2m 05s"));
      await shot("switch");
      await click(btn("Reset"));
      log("original", await shown("1m 52s of 2m 06s"));
      await key("Escape");
    }
    if (id === 94) {
      const box = (n) => role("checkbox", n),
        cell = (n) => role("gridcell", n);
      await click(btn("Tool"));
      log(
        "sort",
        (await current()).indexOf("Framer") <
          (await current()).indexOf("Linear"),
      );
      await click(box("Select Figma"));
      log("selected", await shown("1 selected"));
      await click(box("Select all rows"));
      log("all", await shown("5 selected"));
      await click(btn("Delete"));
      log("empty", await shown("No rows yet"));
      await click(named(/^Undo/));
      log("undo", await is("Add row"));
      await click(btn("Add row"));
      log("focus", await active());
      await page.keyboard.type("Custom");
      await key("Enter");
      log("custom", await shown("Custom"));
      await click(cell("Figma"));
      await key("Enter");
      await page.keyboard.type("Edit");
      await key("Enter");
      log("edit", await cell("FigmaEdit").isVisible());
      await click(named(/^Undo/));
      log("restore", await cell("Figma").isVisible());
      await click(named(/^Redo/));
      log("redo", await cell("FigmaEdit").isVisible());
      await shot("edited");
    }
    if (id === 95) {
      log("grids", await root.getByRole("grid").count());
      await click(role("option", "Last 7 days"));
      for (let k of ["ArrowDown", "ArrowRight", "End", "Home", "Enter"]) {
        await key(k);
        log(k, await active());
      }
      log("week", await shown("7 days"));
      await click(radio("Previous period"));
      log("compare", await checked("Previous period"));
      await click(btn("Apply"));
      log("apply", await root.getByRole("dialog").count());
      await shot("applied");
    }
    if (id === 96) {
      const opts = root.getByRole("option");
      log("initial", await opts.count());
      await opts.first().focus();
      for (let k of ["ArrowDown", "End", "Home", "Enter"]) {
        await key(k, 140);
        log(k, await active());
      }
      log("next", await shown("Kafka – on it."));
      await click(btn("Later"));
      log("hidden", await shown("2 decisions waiting"));
      log("focus", await active());
      await click(btn("Show"));
      log("reopen", await active());
      await shot("show");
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
