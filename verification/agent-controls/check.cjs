const { chromium } = require("playwright"),
  fs = require("node:fs");
const { resolve } = require("node:path"),
  { pathToFileURL } = require("node:url"),
  catalog = require("../../catalog.json");
const out = resolve(__dirname, "../../artifacts/agent-controls-check");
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
    const kind = { 205: "rule", 212: "app", 217: "skill" }[id],
      grip = role("separator", "Resize " + kind),
      panel = root.getByRole("tabpanel").last(),
      menu = root.getByRole("menuitemradio");
    const snapshot = async (key) => {
      await wait(240);
      log(
        key,
        await panel.evaluate((x) =>
          [...x.querySelectorAll("button,[role=switch],input,textarea")]
            .filter((e) => e.offsetHeight)
            .map((e) => e.getAttribute("aria-label") || e.textContent.trim()),
        ),
      );
    };
    const card = (s) =>
      root.getByRole("button", { name: new RegExp("^" + s) }).first();
    const choose = async (name) => {
      await click(card(name));
      await snapshot(name);
    };
    const state = async (k) => {
      await wait(160);
      log(
        k,
        await root.getByRole("status").evaluateAll((xs) =>
          xs
            .map((e) => e.textContent.trim())
            .filter(Boolean)
            .at(-1),
        ),
      );
    };
    if (id === 205) await click(btn("Live"));
    await grip.focus();
    for (const k of ["ArrowLeft", "Shift+ArrowRight", "Home", "End"]) {
      await press(k);
      log(k, await grip.getAttribute("aria-valuenow"));
    }
    await grip.dblclick();
    log("restore", await grip.getAttribute("aria-valuenow"));
    await click(btn("Close " + kind));
    await wait(680);
    log("close", await btn("Open " + kind).isVisible());
    await click(btn("Open " + kind));
    await wait(380);
    log("open", await panel.isVisible());
    const detailTab = {
      205: "Refund limit",
      212: "Stripe",
      217: "Brand voice",
    }[id];
    await tab(detailTab).focus();
    await press("Delete");
    await wait(780);
    log("tab delete", await active());
    await click(btn("Open " + kind));
    await wait(480);
    log("tab restored", await tab(detailTab).isVisible());
    if (id === 205) {
      await click(btn("Approve"));
      await wait(260);
      log("approve", await shown("Approved – the agent goes on"));
      const input = root.locator("textarea").last();
      for (const n of [
        "Card numbers",
        "Prompt injection",
        "Delivery promises",
        "Read-only research",
        "Spend cap",
        "Competitor mentions",
        "Refund limit",
      ]) {
        await choose(n + "[^:]* –");
        for (let j = 0; j < 3; j++) {
          await click(btn("Try an example"));
          await wait(265);
          log(n + " example " + (j + 1), [
            await input.inputValue(),
            await panel.getByRole("status").last().textContent(),
          ]);
        }
      }
      for (const val of ["hello", "Refund $200", "Refund $380"]) {
        await input.fill(val);
        await wait(420);
        log(val, await panel.getByRole("status").last().textContent());
      }
      await click(radio("Monitor only"));
      await wait(450);
      log("monitor", await panel.getByRole("status").last().textContent());
      await click(radio("Enforce"));
      await wait(340);
      log("enforce", await panel.getByRole("status").last().textContent());
      const switches = root.getByRole("switch", { name: "Refund limit on" });
      await switches.last().click();
      log("off", await switches.first().isChecked());
      await switches.first().click();
      log("on", await switches.last().isChecked());
      await click(btn("New rule"));
      log(
        "new",
        await shown("New rule – describe what to guard and what to do"),
      );
      await shot("test");
    } else if (id === 212) {
      const modes = root.getByRole("radio");
      for (const i of [0, 2, 1]) {
        await click(modes.nth(i));
        await wait(430);
        log(
          "mode " + i,
          await root
            .getByRole("button")
            .evaluateAll((xs) =>
              xs
                .map((x) => x.getAttribute("aria-label"))
                .filter((x) =>
                  x?.match(
                    /^(Gmail|Slack|GitHub|Google Drive|Stripe|Google Calendar|Web),/,
                  ),
                ),
            ),
        );
      }
      for (const n of [
        "Gmail",
        "Slack",
        "GitHub",
        "Google Drive",
        "Google Calendar",
        "Web",
        "Stripe",
      ])
        await choose(n + ",");
      await click(btn("All needs care: Mixed"));
      log("group options", await menu.count());
      await press("Escape");
      log("escape", await active());
      await click(btn("Issue refunds: Asks first"));
      await press("Home");
      await press("Enter");
      await wait(240);
      const limit = root.locator('input[aria-label*="Issue refunds"]').last();
      await limit.fill("120");
      await press("Enter");
      log("amount", await limit.inputValue());
      for (const [raw, key] of [
        ["300", "Escape"],
        ["0", "Enter"],
        ["-10", "Enter"],
        ["", "Enter"],
        ["35.55", "Enter"],
      ]) {
        await limit.fill(raw);
        await press(key);
        await wait(160);
        log("refund " + raw + " " + key, [
          await limit.inputValue(),
          await limit.evaluate((e) => document.activeElement === e),
        ]);
      }
      await click(btn("Issue refunds: On its own"));
      await shot("issue");
      log("individual options", await menu.count());
      await press("ArrowDown");
      await press("Enter");
      await snapshot("issue");
      await click(btn("Change prices: Never"));
      log("red options", await menu.count());
      await press("Home");
      await press("Enter");
      await snapshot("red");
      log(
        "both change",
        await root
          .getByRole("button", {
            name: "Change prices: Asks first",
            exact: true,
          })
          .count(),
      );
    } else {
      const search = root.locator('input[placeholder="Search skills"]');
      for (const n of [
        "Writing",
        "Research",
        "Engineering",
        "Data",
        "Documents",
        "All",
      ]) {
        await click(tab(n));
        await wait(220);
        log(
          n,
          await root.getByRole("button").evaluateAll((xs) =>
            xs
              .map((x) => x.getAttribute("aria-label"))
              .filter((t) => t?.includes(": ") && t.includes(". "))
              .map((x) => x.split(":")[0]),
          ),
        );
      }
      await search.fill("zzzzz");
      log("none", await shown("No skill matches"));
      await click(btn("Clear search"));
      for (const n of [
        "Brand voice",
        "Weekly report",
        "Meeting notes",
        "Deep research",
        "Competitor watch",
        "Code review",
        "Release notes",
        "Spreadsheet analysis",
        "Chart maker",
        "PDF forms",
        "Translate & localize",
        "Slide deck",
        "Invoice extraction",
        "Interview synthesis",
        "Notes to tasks",
      ])
        await choose(n + ":");
      await click(card("Brand voice:"));
      await click(btn("Turn off"));
      await state("off");
      await click(btn("Turn on"));
      await state("on");
      await click(btn("Remove"));
      await state("removed");
      await click(card("Install PDF forms"));
      await wait(1540);
      log(
        "install confirmation",
        await btn("PDF forms: Installed").isVisible(),
      );
      await wait(1160);
      log(
        "installed",
        await root.getByRole("switch", { name: "PDF forms: Turn off" }).count(),
      );
      const dialog = root.getByRole("dialog").last();
      for (const n of ["Describe it", "Write it yourself", "Upload a file"]) {
        await click(btn("New skill"));
        await wait(280);
        await click(card(n));
        await wait(320);
        log(n, [
          await dialog.isVisible(),
          await dialog.locator("input,textarea").count(),
        ]);
        if (n === "Upload a file") {
          await dialog
            .locator('input[type="file"]')
            .setInputFiles({
              name: "SKILL.md",
              mimeType: "text/markdown",
              buffer: Buffer.from(
                "---\nname: Demo\ndescription: Keep tests local\n---\nOne\nTwo",
              ),
            });
          await wait(900);
          log(
            "markdown",
            await dialog
              .locator("input,textarea")
              .evaluateAll((xs) => xs.map((x) => x.value)),
          );
        }
        await press("Escape");
        await wait(370);
      }
      await click(btn("New skill"));
      await click(card("Describe it"));
      await click(card("Turn bug reports"));
      await click(btn("Write the skill"));
      await wait(2100);
      log("review", await shown("Check the skill"));
      log(
        "draft",
        await dialog
          .locator("input,textarea")
          .evaluateAll((xs) => xs.map((x) => x.value)),
      );
      await click(btn("Create skill"));
      await wait(800);
      log("created", await btn("Close Bug reports").isVisible());
      await click(btn("New skill"));
      await shot("new");
      await click(card("Browse skills"));
      await wait(320);
      log("browse", await dialog.isVisible());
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
