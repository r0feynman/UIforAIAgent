const { chromium } = require("playwright"),
  fs = require("node:fs");
const { resolve } = require("node:path"),
  { pathToFileURL } = require("node:url"),
  catalog = require("../../catalog.json");
const out = resolve(__dirname, "../../artifacts/scenes-check");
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
    if (id === 176) {
      const label = async (s) =>
        Number(await txt(s).evaluate((e) => getComputedStyle(e).opacity));
      log("initial", await label("Ask anything"));
      let start = await frame();
      await point(450, 250, 750);
      log("agent", await label("Give the agent a task"));
      await live("hover", start);
      await point(-8, 250, 750);
      log("return", await label("Ask anything"));
      log("drift", data.effects.start.includes(9000));
    }
    if (id === 177) {
      let start = await frame();
      await point(450, 250, 640);
      let mid = await frame();
      await live("lift", start);
      await point(-8, 250, 700);
      await live("release", mid);
      log("image", await root.getByRole("img").getAttribute("aria-label"));
    }
    if (id === 178) {
      let field = root.getByPlaceholder("Ask AI anything...");
      await field.evaluate(
        (el) =>
          new Promise((resolve) => {
            let start = performance.now();
            let t = setInterval(() => {
              if (
                el.value.includes("Find") ||
                performance.now() - start > 6500
              ) {
                clearInterval(t);
                resolve();
              }
            }, 150);
          }),
      );
      log("auto entry", (await field.inputValue()).includes("Find"));
      await field.fill("Demo");
      log("typed", await field.inputValue());
      await key("Backspace");
      log("backspace", await field.inputValue());
      await key("Enter", 1200);
      log("submit", await field.inputValue());
      log("glow", (await animations()).includes(6000));
    }
    if (id === 179 || id === 180) {
      for (let n of id === 179
        ? ["Header", "Task", "Meta", "Header"]
        : ["Message", "Toolbar", "Footer", "Message"]) {
        let i = Object.keys(data.checks).length;
        log(n + i, await until(n, 5500));
        let left = await current();
        log("width" + i, left.match(/Fill\d+px/)?.[0]);
        await wait(250);
      }
    }
    if (id === 181 || id === 183) {
      const flow = id === 181;
      log("image", await root.getByRole("img").getAttribute("aria-label"));
      let start = await frame();
      await wait(1350);
      await live("animated", start);
      log("duration", (await animations()).includes(flow ? 16000 : 4200));
    }
    if (id === 182) {
      let start = await frame();
      let seen = new Set();
      for (let n = 0; n < 13; n++) {
        const p = await frame();
        let x = [0, 1, 2].findIndex(
          (i) => p.data[((155 + i * 40) * p.width + 325) * 4 + 1] < 247,
        );
        if (x >= 0) seen.add(x);
        await wait(365);
      }
      log("cycling", [...seen].sort());
      log("models", await current());
    }
    if (id === 184) {
      for (let s of [
        "Read 24 sources",
        "Pull the numbers",
        "Draft the report",
        "Report ready",
        "Read 24 sources",
      ]) {
        let i = Object.keys(data.checks).length;
        log(s + i, await until(s, 5400));
        if (s === "Report ready") log("completion", await shown("100%"));
        await wait(360);
      }
    }
    if (id === 185) {
      log("project", await root.getByRole("img").getAttribute("aria-label"));
      let first = await frame();
      await wait(1150);
      await live("roles visible", first);
      let second = await frame();
      await wait(3900);
      await live("drop", second);
      log("subtask", await shown("Create Wireframe"));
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
