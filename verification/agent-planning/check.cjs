const { chromium } = require("playwright"),
  fs = require("node:fs");
const { resolve } = require("node:path"),
  { pathToFileURL } = require("node:url"),
  catalog = require("../../catalog.json");
const out = resolve(__dirname, "../../artifacts/agent-planning-check");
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
    if (id === 216)
      await page.clock.setFixedTime(new Date("2026-12-31T16:45:00+09:00"));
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
    const names = async (loc) =>
      loc.evaluateAll((items) =>
        items.map(
          (e) =>
            e.getAttribute("aria-label") ||
            e.innerText.trim().replace(/\s+/g, " "),
        ),
      );
    const detail = root.getByRole("tabpanel");
    const card = (s) =>
      root.getByRole("button", { name: new RegExp("^" + s) }).first();
    if (id === 213) await click(btn("Pause"));
    if (id !== 224) {
      const kind = id === 213 ? "release" : "schedule",
        title = id === 213 ? "Release v15" : "Competitor scan",
        grip = role("separator", "Resize " + kind);
      await grip.focus();
      for (const k of ["ArrowLeft", "Shift+ArrowRight", "Home", "End"]) {
        await press(k);
        log(k, await grip.getAttribute("aria-valuenow"));
      }
      await grip.dblclick();
      log("default", await grip.getAttribute("aria-valuenow"));
      await tab(title).focus();
      await press("Delete");
      await wait(690);
      log("delete", await active());
      await click(btn("Open " + kind));
      await wait(360);
      log("open", await tab(title).isVisible());
    }
    if (id === 213) {
      let all = root.locator('button[aria-label^="v1"]');
      await all.first().focus();
      for (const k of ["ArrowDown", "End", "Home", "ArrowUp"]) {
        await press(k);
        log("focus " + k, [
          await active(),
          await all.first().getAttribute("aria-expanded"),
        ]);
      }
      for (const j of [14, 13, 12, 11, 10, 15]) {
        await click(card("v" + j + " –"));
        await wait(235);
        log("v" + j, [
          await tab("Release v" + j).isVisible(),
          await shown("What changed"),
          await shown("Rollout"),
        ]);
      }
      await click(btn("New release"));
      log(
        "new",
        await shown(
          "New release – change the prompt, model or tools, then roll it out",
        ),
      );
      for (const label of [
        "Resume",
        "Promote to 25 %",
        "Promote to 50 %",
        "Promote to 100 %",
        "Finish",
      ]) {
        await click(btn(label));
        await wait(260);
        log(label, await names(all).then((xs) => xs.slice(0, 2)));
      }
      await shot("done");
      await page.reload({ waitUntil: "domcontentloaded" });
      await root.waitFor();
      await wait(900);
      await click(btn("Roll back"));
      await wait(480);
      log("rollback", [
        await shown("v15 was rolled back"),
        await shown("Rolled back – v14 serves everyone"),
      ]);
    } else if (id === 216) {
      const rows = root.locator('button[aria-label*=", last run"]');
      log("rows", await names(rows));
      log(
        "markers",
        await names(
          root.locator(
            'button[aria-label*=":"][aria-label*=", "]:not([aria-label*="last run"])',
          ),
        ),
      );
      for (const n of [
        "Inbox triage",
        "Standup notes",
        "Northwind numbers",
        "Invoice reminders",
        "Weekly update",
        "Nightly evals",
        "Competitor scan",
      ]) {
        await click(card(n + ", (Every|On)"));
        await wait(290);
        log(n, await names(detail.getByRole("button")));
      }
      await click(btn("Pause"));
      await wait(360);
      log("pause", await names(rows));
      await click(btn("Resume"));
      await wait(280);
      log("resume", await names(rows));
      await click(card("Skip: Today"));
      await wait(350);
      log("skip", await names(rows));
      await click(card("Restore: Today"));
      await wait(370);
      log("restore", await names(rows));
      let inbox = card("Inbox triage, Every");
      await inbox.focus();
      for (const k of ["ArrowDown", "End", "Home", "ArrowUp", "Tab"]) {
        await press(k);
        log("focus " + k, await active());
      }
      const night = root.getByRole("switch", { name: /Nightly evals/ });
      await click(night);
      await wait(290);
      log("night", await names(rows));
      await click(btn("Run now"));
      await wait(310);
      log("run", [
        (await names(detail.getByRole("button")))[0],
        await shown("Running now:"),
      ]);
      await shot("run");
    } else {
      const rows = root.locator('button[aria-label*="% done"]'),
        info = root.getByRole("group", { name: / progress$/ });
      await click(rows.first());
      await wait(290);
      for (const k of [
        "ArrowDown",
        "ArrowRight",
        "Enter",
        "Escape",
        "End",
        "ArrowUp",
        "Home",
      ]) {
        await press(k);
        await wait(240);
        log("row " + k, [await active(), await names(info)]);
      }
      for (let j = 0; j < 21; j++) {
        await click(rows.nth(j));
        await wait(240);
        log(
          "row " + j,
          await info.evaluateAll((xs) =>
            xs.map((e) => e.innerText.replace(/\s+/g, "")),
          ),
        );
        await press("Escape");
        await wait(165);
      }
      await click(btn("Filter"));
      await wait(280);
      log("filters", await names(root.getByRole("checkbox")));
      for (const k of ["ArrowDown", "Enter", "End", "Home"]) {
        await press(k);
        await wait(170);
        log("filter " + k, await active());
      }
      log("remove", await btn("Remove On track").isVisible());
      await click(btn("Remove On track"));
      const check = (n) => role("checkbox", n);
      await click(check("At risk"));
      await press("Escape");
      await wait(370);
      log("risks", await names(rows));
      await shot("risk");
      await click(btn("Filter"));
      await click(check("Analyst"));
      await press("Escape");
      await wait(320);
      log("empty", await btn("Clear filters").isVisible());
      await click(btn("Clear filters"));
      await wait(220);
      log("restored", await rows.count());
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
