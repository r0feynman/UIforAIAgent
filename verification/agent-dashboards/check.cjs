const { chromium } = require("playwright"),
  fs = require("node:fs");
const { resolve } = require("node:path"),
  { pathToFileURL } = require("node:url"),
  catalog = require("../../catalog.json");
const out = resolve(__dirname, "../../artifacts/agent-dashboard-check");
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
    if (id === 222) {
      const grip = role("separator", "Resize details");
      await grip.focus();
      for (const key of ["ArrowLeft", "Shift+ArrowRight", "Home", "End"]) {
        await press(key);
        log(key, await grip.getAttribute("aria-valuenow"));
      }
      await grip.dblclick();
      log("reset", await grip.getAttribute("aria-valuenow"));
      await click(btn("Close Northwind"));
      await wait(330);
      log("tab close", await active());
      await click(btn("Open details"));
      await wait(360);
      log("reopen", await shown("Day by day"));
      await press("Escape");
      log("escape", await grip.isVisible());
      for (const [mode, names] of [
        ["Projects", ["Northwind", "Platform", "Evalkit", "Internal"]],
        [
          "Models",
          [
            "Claude Opus 5.5",
            "Claude Sonnet 5.5",
            "Claude Haiku 5.5",
            "Embeddings",
          ],
        ],
      ]) {
        await click(tab(mode));
        log(mode, await tab(mode).getAttribute("aria-selected"));
        for (const name of names) {
          await click(named(new RegExp("^" + name + ":")));
          await wait(240);
          log(name, [
            await btn("Close " + name).isVisible(),
            await shown("Day by day"),
            await shown("What cost the most"),
          ]);
        }
      }
      await shot("models");
      await click(btn("Close details"));
      await wait(300);
      log("close", await btn("Open details").isVisible());
      await click(btn("Open details"));
      await wait(340);
      log("open", await btn("Close Embeddings").isVisible());
      log("live spend", !(await shown("€270.40")));
    } else if (id === 199) {
      await click(btn("Support Copilot"));
      await wait(180);
      log("project options", await root.getByRole("menuitemradio").count());
      log("project action", await role("menuitem", "New project").isVisible());
      await press("ArrowDown");
      await press("Enter");
      log("project", await btn("Research Desk").isVisible());
      const graph = root.getByRole("group", { name: /Tokens by model/ });
      const models = [
        "Sonnet 5.5",
        "Opus 5.5",
        "GPT-6",
        "Gemini 3.8 Pro",
        "Haiku 5.5",
        "DeepSeek V4",
      ];
      const enabled = () =>
        Promise.all(models.map((n) => btn(n).getAttribute("aria-pressed")));
      for (const period of ["Last 7d", "Last 14d", "Last 30d", "Custom"]) {
        await click(radio(period));
        await wait(160);
        log(
          period,
          await root
            .getByRole("row")
            .evaluateAll((elements) =>
              elements.slice(1).map((e) => e.getAttribute("aria-label")),
            ),
        );
        await graph.focus();
        for (const key of ["ArrowRight", "Home", "End", "Escape"]) {
          await press(key);
          await wait(100);
          log(
            period + " " + key,
            await graph.evaluate(
              (e) =>
                e
                  .querySelector("[role=status]")
                  ?.textContent.replace(/\s/g, "") || "",
            ),
          );
        }
      }
      await shot("custom");
      for (const m of models) {
        await click(btn(m));
        log("hide " + m, await enabled());
      }
      log("all hidden", await shown("Every model is hidden"));
      for (const m of models) await click(btn(m));
      const row = root.getByRole("row").nth(2);
      await click(row);
      log("solo", await enabled());
      await press("Enter");
      log("all", await enabled());
      for (const name of ["Overview", "Agents", "Runs", "Tools", "Models"]) {
        await click(tab(name));
        log("tab " + name, await tab(name).getAttribute("aria-selected"));
      }
      for (const [button, msg] of [
        ["Settings", "Project settings open here"],
        ["Runs", "All runs open here"],
        ["View all", "Every model's usage opens here"],
        ["Export", "model-usage.csv downloaded"],
      ]) {
        await click(btn(button));
        await wait(220);
        log(button, await shown(msg));
      }
    } else if (id === 207) {
      await click(btn("New agent"));
      await wait(240);
      log("new", await shown("New agent – give it a name and a project"));
      for (const chart of await root
        .getByRole("group", { name: /use the arrow/ })
        .all()) {
        await chart.focus();
        const dots = [];
        for (const key of ["ArrowRight", "End", "Home"]) {
          await press(key);
          await wait(65);
          dots.push(
            await chart.evaluate(
              (e) => e.querySelector('[style*="left:"]')?.style.left,
            ),
          );
        }
        await press("Escape");
        log(await chart.getAttribute("aria-label"), dots);
      }
      await click(btn("Agents"));
      await wait(280);
      log("agents", await root.getByRole("checkbox").allTextContents());
      for (const k of ["ArrowDown", "End", "Home"]) {
        await press(k);
        log(k, await active());
      }
      await click(role("checkbox", "Claude Code"));
      await press("Escape");
      await wait(470);
      log("filter", [
        await btn("Clear agents").isVisible(),
        await root.locator('[role=button][aria-label^="Codex:"]').count(),
      ]);
      await shot("filter");
      await click(btn("Agents"));
      await wait(200);
      log("reopen", await active());
      await click(btn("Clear all"));
      await press("Escape");
      await wait(450);
      log(
        "clear agents",
        await root.locator('[role=button][aria-label^="Codex:"]').count(),
      );
      const input = root.locator('input[placeholder="Search updates"]');
      await input.fill("zzz-no-result");
      await wait(300);
      log("empty", await btn("Show all").isVisible());
      await click(btn("Show all"));
      log("reset", await input.inputValue());
      await input.fill("Keith");
      await wait(240);
      const first = root
        .locator('button[aria-label^="Keith: Wrote the Card"]')
        .first();
      await click(first);
      await wait(310);
      log("update", await active());
      await press("Escape");
      await wait(330);
      log("restore", await active());
      await input.fill("");
      for (const name of [
        "Atlas",
        "Nova",
        "Claude Code",
        "Codex",
        "Kenny",
        "Keith",
        "Remy",
        "Ivy",
        "Support inbox",
        "billing-api",
        "Onboarding",
        "Design system",
        "Website",
        "Replies",
        "Pull requests",
        "Tickets",
        "Docs",
        "Test runs",
        "Production",
        "Customers",
        "Backlog",
        "Help center",
      ]) {
        if (name === "billing-api")
          await root
            .locator('[role=button][aria-label^="billing-api, needs you"]')
            .waitFor({ timeout: 18000 });
        let node = root
          .locator('[role=button][aria-label^="' + name + '"]')
          .first();
        await node.focus();
        await press("Enter");
        await wait(280);
        log(name, [await active(), await shown("Latest work")]);
        if (name === "billing-api") {
          await click(btn("Approve"));
          await wait(340);
          log("approve", await shown("Signed off – Claude Code goes ahead"));
          continue;
        }
        if (name === "Claude Code") {
          await shot("detail");
          await click(btn("Pause agent"));
          await wait(260);
          log("pause", await active());
          await click(btn("Resume"));
          await wait(260);
          log("resume", await active());
        }
        await press("Escape");
        await wait(280);
      }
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
