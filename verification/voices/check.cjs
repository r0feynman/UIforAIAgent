const { chromium } = require("playwright"),
  fs = require("node:fs");
const { resolve } = require("node:path"),
  { pathToFileURL } = require("node:url"),
  catalog = require("../../catalog.json");
const out = resolve(__dirname, "../../artifacts/voices-check");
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
    const { PNG } = require("pngjs");
    const frame = async () => PNG.sync.read(await root.screenshot()),
      box = await root.boundingBox();
    const point = async (x, y, ms = 380) => {
      await page.mouse.move(box.x + x, box.y + y, { steps: 6 });
      await wait(ms);
    };
    const changed = (a, b) => {
      let count = 0,
        delta = 0;
      for (let i = 0; i < a.data.length; i += 4) {
        let d = Math.max(
          ...[0, 1, 2].map((c) => Math.abs(a.data[i + c] - b.data[i + c])),
        );
        count += d > 8 ? 1 : 0;
        delta += d;
      }
      return {
        pixels: count,
        maxChannelMean: +(delta / a.width / a.height).toFixed(3),
      };
    };
    const live = async (label, from) => {
      const diff = changed(from, await frame());
      data.effects[label] = diff;
      log(label, diff.pixels > 25);
    };
    const animations = async () =>
      root.evaluate((el) =>
        [
          ...new Set(
            el
              .getAnimations({ subtree: true })
              .map((a) => a.effect.getTiming().duration),
          ),
        ].sort((a, b) => a - b),
      );
    data.effects.start = await animations();

    if (id === 186) {
      const geometry = () =>
        root.evaluate((el) => {
          const b = el.getBoundingClientRect();
          return [
            ...el.querySelectorAll(
              "[role=tablist],[role=tab],a,[role=tabpanel]",
            ),
          ]
            .slice(0, 8)
            .map((e) => {
              let q = e.getBoundingClientRect();
              return [
                e.getAttribute("role") || e.tagName,
                ...[q.x - b.x, q.y - b.y, q.width, q.height].map(
                  (x) => Math.round(x * 100) / 100,
                ),
              ];
            });
        });
      data.effects.intro = await geometry();
      await wait(3750);
      data.effects.settled = await geometry();
      log(
        "zoom out",
        data.effects.intro.at(-1)[3] > data.effects.settled.at(-1)[3],
      );
      log(
        "tabs",
        await role("tablist", "Pick a screen").getByRole("tab").count(),
      );
      log("usage", await shown("Agent Token Forecast 2026"));
      await shot("usage");
      const plot = root.getByRole("group", { name: /Agent Token Forecast/ });
      await plot.focus();
      await key("ArrowRight");
      log("chart", await shown("Week of Oct 19"));
      for (let [label, str] of [
        ["Overview", "Activity"],
        ["Workflow Builder", "Assistant"],
        ["Run Detail", "Migrate users table"],
        ["Kanban Board", "New task"],
      ]) {
        await click(tab(label));
        await wait(910);
        log(label, await tab(label).getAttribute("aria-selected"));
        log(label + " content", await shown(str));
        await shot(label.split(" ")[0]);
      }
      for (let k of ["Home", "ArrowRight", "End", "Home", "Escape"]) {
        await key(k);
        log(k + Object.keys(data.checks).length, await active());
      }
    }
    if (id === 187) {
      let start = await frame(),
        sec = async () => Number((await root.innerText()).match(/0:(\d+)/)[1]),
        t = await sec();
      await wait(2100);
      log("time", (await sec()) >= t + 2);
      await live("waveform", start);
      log(
        "keys",
        (await shown("Done")) && (await shown("Space")) && (await shown("Esc")),
      );
      log("pulse", data.effects.start.includes(1600));
    }
    if (id === 188) {
      for (let i = 0; i < 4; i++) {
        await click(root.getByRole("button").first());
        await wait(260);
        log(
          "center" + i,
          await root.getByRole("radio", { checked: true }).innerText(),
        );
      }
      for (let state of ["Listening", "Speaking", "Thinking"]) {
        await click(radio(state));
        log(state, await checked(state));
      }
      for (let k of ["ArrowRight", "Home", "End", "Escape"]) {
        await key(k);
        log(k, await active());
      }
      let f = await frame();
      await wait(460);
      await live("motion", f);
    }
    if (id === 189) {
      for (let k of ["ArrowDown", "End", "Home", "ArrowUp"]) {
        await click(named(/^Continent:/));
        log(k + " focus", await active());
        await key(k);
        await key("Enter");
        log(k + " choice", await active());
      }
      for (let label of ["South America", "Asia", "Europe"]) {
        await click(named(/^Continent:/));
        await click(role("option", label));
        log(
          label,
          await root
            .getByRole("img", { name: /World map/ })
            .getAttribute("aria-label"),
        );
      }
      await click(named(/^Continent:/));
      await key("Escape");
      log("escape", await active());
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
