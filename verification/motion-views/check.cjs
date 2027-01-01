const { chromium } = require("playwright"),
  fs = require("node:fs");
const { resolve } = require("node:path"),
  { pathToFileURL } = require("node:url"),
  catalog = require("../../catalog.json");
const out = resolve(__dirname, "../../artifacts/motion-views-check");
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

    log("width", Math.round(box.width));
    log("height", Math.round(box.height));
    if ([190, 192, 194, 195].includes(id)) {
      const initial = await frame();
      const palette = (img) => {
        const colors = [];
        for (let y = 10; y < img.height; y += 18)
          for (let x = 10; x < img.width; x += 18) {
            let i = 4 * (x + y * img.width);
            colors.push([...img.data.slice(i, i + 3)]);
          }
        return colors;
      };
      const samples = palette(initial);
      log(
        "pale top",
        samples.slice(0, 100).every((c) => Math.min(...c) > 220),
      );
      const hues = {
        190: (c) => c[0] - c[2] > 70,
        194: (c) => c[2] - c[0] > 42 && c[2] - c[1] > 48,
        195: (c) => c[1] - c[0] > 40 && c[2] - c[0] > 40,
        192: (c) => Math.max(...c) - Math.min(...c) > 35,
      };
      log("tinted", samples.filter(hues[id]).length > 10);
      await wait(1180);
      await live("drifting", initial);
      let after = await frame();
      await point(548, 294, 820);
      await live("continues on hover", after);
      if (id === 192) log("drift duration", data.effects.start);
    }
    if (id === 191) {
      log("initial", await shown("Dark mode is live for everyone."));
      await click(btn("Publish"));
      await wait(550);
      log("pending", await active());
      log("spinner", await animations());
      await wait(1550);
      log("success", await active());
      for (const k of ["Tab", "Shift+Tab", "Escape"]) {
        await key(k, 140);
        log(k, await active());
      }
      await wait(1770);
      log("reset", await is("Publish"));
      for (let [heading, text] of [
        ["Improved", "attachments too"],
        ["Fixed", "hidden fields"],
        ["Shipped", "Dark mode"],
      ]) {
        const before = await frame();
        await click(btn("Next"));
        await wait(710);
        await live("transition to " + heading, before);
        log(heading, (await shown(heading)) && (await shown(text)));
        log("focus " + heading, await active());
      }
    }
    if (id === 196) {
      for (const s of [
        "affectUI Pro",
        "4821",
        "Alex Morgan",
        "10/26",
        "Move your pointer over the card",
      ])
        log(s, await shown(s));
      const start = await frame();
      await point(336, 170, 780);
      await live("tilt", start);
      const left = await frame();
      await point(555, 296, 680);
      await live("glint", left);
      await point(834, 435, 1250);
      const finish = changed(start, await frame());
      data.effects.finish = finish;
      log("return", finish.maxChannelMean < 2);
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
