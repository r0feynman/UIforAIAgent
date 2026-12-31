const { chromium } = require("playwright"),
  fs = require("node:fs");
const { resolve } = require("node:path"),
  { pathToFileURL } = require("node:url"),
  catalog = require("../../catalog.json");
const out = resolve(__dirname, "../../artifacts/settings-check");
fs.mkdirSync(out, { recursive: true });
async function run(browser, id, remote) {
  const side = remote ? "public" : "local",
    page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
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
  const effect = async (k, el) => {
    await wait(22);
    data.effects[k] = await el.evaluate((e) => [
      ...new Set(
        e
          .getAnimations({ subtree: true })
          .map((a) => a.effect.getTiming().duration)
          .filter(Number.isFinite)
          .map(Math.round),
      ),
    ]);
  };
  const options = async (n, j = 0) => {
    const el = combo(n);
    await click(el);
    const list = root.getByRole("listbox").last();
    await list.waitFor();
    await effect(n, list);
    let opts = root.getByRole("option");
    log(n, await opts.allInnerTexts());
    await opts.nth(j).click();
    await wait(250);
    log(n + " selected", await el.innerText());
  };
  const toggle = async (n) => {
    const el = sw(n);
    log(n + " before", await el.isChecked());
    await click(el);
    await effect(n, el.locator(".."));
    log(n + " after", await el.isChecked());
    await wait(320);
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
    if (id === 263) {
      for (let [action, name, val] of [
        ["Add domain", "Domain", "demo.example"],
        ["Add range", "IP range", "203.0.113.0/24"],
      ]) {
        const add = btn(action);
        await click(add);
        const field = role("textbox", name);
        log(
          action + " focus",
          await field.evaluate((e) => e === document.activeElement),
        );
        await field.fill("bad");
        await press("Enter");
        await wait(250);
        log(name + " invalid", await field.isVisible());
        await field.fill(val);
        await press("Enter");
        await wait(300);
        log(name + " added", await txt(val).isVisible());
        await click(btn("Remove " + val));
        log(name + " removed", await txt(val).count());
        await click(add);
        await press("Escape");
        await wait(250);
        log(action + " cancel", await field.count());
      }
      await click(btn("Verify"));
      await wait(1750);
      log(
        "verified",
        await root.getByText("Verified", { exact: true }).count(),
      );
      for (const n of [
        "Join by domain",
        "Require single sign-on (SAML)",
        "Two-step verification",
      ]) {
        await toggle(n);
        await click(sw(n));
        await wait(260);
      }
      await options("Session length", 1);
      for (const n of ["Audience URI", "ACS URL"])
        log(n, await role("textbox", n).inputValue());
      const field = root.getByPlaceholder("https://idp.example.com/metadata");
      await field.fill("https://example.test/metadata");
      await press("Tab");
      log("metadata", await field.inputValue());
      await click(btn("Sign out everyone"));
      log("confirmation", await btn("Sign out now").count());
      await click(btn("Cancel"));
      log("cancel", await btn("Sign out everyone").count());
    }
    if (id === 256) {
      const fields = root.locator("input[type=text],input:not([type])");
      await fields.first().fill("Acme Lab");
      await press("Tab");
      log("workspace name", await fields.first().inputValue());
      const edit = role("textbox", "Company context");
      const base = (await edit.boundingBox()).height;
      await edit.fill("Product design");
      log("context", await edit.inputValue());
      for (const name of ["More room", "Less room"]) {
        await click(btn(name));
        await effect(name, edit);
        await wait(500);
        log(name + " expanded", (await edit.boundingBox()).height > base + 3);
        log(name, await edit.evaluate((e) => e === document.activeElement));
      }
      await click(btn("Delete workspace"));
      log("confirm disabled", await btn("Delete for good").isDisabled());
      await root.locator("input:not([type=file])").last().fill("Acme Lab");
      log("confirm enabled", await btn("Delete for good").isEnabled());
      await click(btn("Cancel"));
      log("cancel", await btn("Delete workspace").count());
    }
    if (id === 259) {
      await options("Digest time", 1);
      for (const name of [
        "Mentions",
        "Replies",
        "Approvals",
        "Finished runs",
        "Failed runs",
        "Shared with you",
        "Access requests",
        "Usage limits",
      ])
        await options("Where to send " + name, 3);
      await click(btn("Notify on – for every type"));
      log("bulk", await root.getByRole("menuitemradio").allInnerTexts());
      await click(role("menuitemradio", "Email"));
      log("changed", await combo("Where to send Replies").innerText());
      await toggle("Daily digest");
      await toggle("Weekly usage report");
      await toggle("Hold pushes at night");
      await options("Quiet from", 1);
      await options("Quiet until", 3);
    }
    if (id === 257) {
      const box = (s) => role("checkbox", s);
      const search = root.getByPlaceholder("Search name or email");
      await search.fill("Jonas");
      await wait(310);
      log("search", await root.getByRole("row").count());
      await search.fill("");
      await click(btn("Role"));
      await click(box("Viewer"));
      await press("Escape");
      await wait(350);
      log("filter", await root.getByRole("row").count());
      await click(btn("Role 1"));
      await click(btn("Clear all"));
      await press("Escape");
      await wait(350);
      for (const n of [
        "Role of Jonas Weber",
        "Plan of Jonas Weber",
        "More for Jonas Weber",
        "More for sam@acme.com",
      ]) {
        await click(btn(n));
        await wait(250);
        log(
          n,
          await root
            .getByRole(n.startsWith("More") ? "menuitem" : "menuitemradio")
            .allInnerTexts(),
        );
        await press("Escape");
        await wait(150);
      }
      await click(btn("Role of Jonas Weber"));
      await press("ArrowDown");
      await press("Enter");
      await wait(310);
      log("role via keyboard", await btn("Role of Jonas Weber").innerText());
      await click(btn("Invite members"));
      log("invite", await btn("Send invite").isDisabled());
      await press("Escape");
      await wait(300);
      await click(box("Select all"));
      log("selected", await btn("Clear").count());
      await click(btn("Clear"));
      await click(role("tab", "Teams"));
      await wait(420);
      log("teams", await btn("More for Product").count());
      await click(btn("New team"));
      await wait(320);
      log("added", await btn("More for New team").count());
      await click(btn("More for Product"));
      log("delete", await root.getByRole("menuitem").allInnerTexts());
      await press("Escape");
    }
    if (id === 262) {
      await options("Role", 1);
      await options("Timezone", 2);
      await options("Start week on", 2);
      await click(btn("Change"));
      await wait(260);
      log(
        "change",
        await txt("We sent a link to change it to alex@acme.com").count(),
      );
      const f = role("textbox", "Personal context");
      await f.fill("Product");
      log("context", await f.inputValue());
      await click(btn("Add password"));
      await wait(320);
      log(
        "password",
        await txt("Check alex@acme.com to set your password").count(),
      );
    }
    if (id === 260) {
      await options("Default model", 3);
      await click(btn("Switch to Auto"));
      log("auto", await combo("Default model").innerText());
      await options("Language", 2);
      await toggle("Find app actions on its own");
      for (const j of [0, 1, 2]) {
        const el = root.getByRole("checkbox").nth(j);
        await click(el);
        log("tool " + j, await el.getAttribute("aria-checked"));
      }
      await toggle("Use my instructions");
      await click(sw("Use my instructions"));
      await wait(430);
      await click(btn("Clear all"));
      log("confirm", await btn("Forget everything").count());
      await click(btn("Cancel"));
    }
    if (id === 261) {
      for (const n of [
        "Ad measurement",
        "Product analytics",
        "Improve models with my chats",
      ])
        await toggle(n);
      await click(btn("Manage cookies"));
      await toggle("Preferences cookies");
      await toggle("Analytics cookies");
      await click(btn("Done"));
      await click(btn("Subscribe"));
      log("subscribed", await btn("Unsubscribe").count());
      await click(btn("Unsubscribe"));
      await click(btn("Sign out Safari on iPhone"));
      await wait(380);
      log("signed out", await btn("Sign out Safari on iPhone").count());
      await click(btn("Sign out others"));
      await wait(320);
      log("removed", await btn("Sign out Desktop app on Windows").count());
      await click(root.getByRole("tab", { name: /Public links/ }));
      await wait(300);
      log("links", await txt("How we write release notes").count());
      await click(btn("Stop sharing How we write release notes"));
      await wait(420);
      log("stop", await txt("How we write release notes").count());
      await click(btn("Delete all chats"));
      log("confirm", await btn("Delete for good").count());
      await click(btn("Cancel"));
    }
    if (id === 258) {
      const section = btn("OpenAI 3/4 on");
      log("initial collapsed", await section.getAttribute("aria-expanded"));
      await click(section);
      await wait(460);
      log("expanded", await section.getAttribute("aria-expanded"));
      await click(section);
      await wait(420);
      await options("Default chat model", 1);
      await options("Default image model", 0);
      await options("Who can use Claude Opus 5.5", 2);
      await toggle("Claude Sonnet 5.5");
      await click(sw("Claude Sonnet 5.5"));
      for (const type of ["Image", "Chat", "All"]) {
        await click(role("radio", type));
        await wait(400);
        log(type, await root.getByRole("switch").count());
      }
      const q = role("searchbox", "Search models");
      const f = (await q.count()) ? q : root.getByPlaceholder(/Search models/);
      await f.fill("GPT-6");
      await wait(240);
      log("query", await root.getByRole("switch").count());
      log("search opens", await section.getAttribute("aria-expanded"));
      await f.fill("");
      await click(role("radio", "Custom"));
      await wait(400);
      log("empty", await txt("No custom models yet").count());
      await click(btn("Custom model"));
      log("form", await btn("Add model").isDisabled());
      await click(btn("Cancel"));
      await click(btn("Add key"));
      log("key form", await btn("Save key").isDisabled());
      await click(btn("Cancel"));
    }
    if (id === 264) {
      await click(btn("Show details"));
      log("details", await btn("Hide details").count());
      await click(btn("Hide details"));
      await wait(300);
      await click(root.getByRole("radio", { name: /Yearly/ }));
      await wait(520);
      log(
        "annual",
        await root
          .getByRole("radio", { checked: true })
          .first()
          .innerText()
          .then((x) => x.replace(/\s+/g, " ")),
      );
      log(
        "annual prices",
        await root
          .innerText()
          .then((t) => ["$39", "$55", "$71"].map((x) => t.includes(x))),
      );
      await click(role("radio", "Monthly"));
      await click(btn("Compare plans"));
      await wait(400);
      log("plans", await root.getByText("Audit log", { exact: true }).count());
      await click(btn("Compare plans"));
      await click(btn("Workflow runs"));
      log("tiers", await root.getByRole("menuitemradio").allInnerTexts());
      await press("Escape");
      for (const [j, value] of [
        [0, "$189"],
        [2, "$1,190"],
      ]) {
        await click(btn("Workflow runs"));
        await click(root.getByRole("menuitemradio").nth(j));
        await wait(440);
        log(value, (await root.innerText()).includes(value));
      }
      await click(btn("Edit address"));
      await wait(300);
      log(
        "input values",
        await root
          .locator("input:visible")
          .evaluateAll((xs) => xs.map((e) => e.value)),
      );
      log("editing", await btn("Save").count());
      await click(btn("Cancel"));
      await click(btn("Cancel subscription"));
      log("confirm", await btn("Keep plan").count());
      await click(btn("Keep plan"));
    }
    // More paths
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
