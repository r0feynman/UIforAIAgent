const { chromium } = require("playwright");
const { pathToFileURL } = require("node:url");
const { resolve } = require("node:path");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const entry = require("../catalog.json")[193];
async function run(b, remote) {
  const p = await b.newPage({
    viewport: { width: 1440, height: 900 },
    serviceWorkers: "block",
    locale: "en-US",
    timezoneId: "Asia/Seoul",
  });
  const result = { errors: [], layout: [], actions: [] };
  p.on("pageerror", (e) => result.errors.push(e.message));
  p.setDefaultTimeout(7000);
  try {
    if (!remote) await p.route(/^https?:/, (r) => r.abort());
    await p.goto(
      remote
        ? entry.doc
        : pathToFileURL(resolve("index.html")).href + "#" + entry.key,
      { waitUntil: "domcontentloaded", timeout: 30000 },
    );
    const root = p.locator(
      remote ? ".doc__section--preview .stage" : ".detail .stage",
    );
    const btn = root.getByRole("button", { name: "Replay", exact: true });
    await btn.waitFor();
    await p.evaluate(() => document.fonts.ready);
    for (const [width, height] of [
      [1440, 900],
      [1024, 768],
      [390, 844],
    ]) {
      await p.setViewportSize({ width, height });
      await root.evaluate((e) =>
        e.scrollIntoView({ block: "center", behavior: "instant" }),
      );
      await p.waitForTimeout(400);
      result.layout.push(
        await root.evaluate((e) => {
          let f = e.getBoundingClientRect();
          function box(node) {
            let r = node.getBoundingClientRect();
            return [r.left - f.left, r.top - f.top, r.width, r.height];
          }
          const h = e.querySelector("h2"),
            button = e.querySelector("button");
          return {
            width: innerWidth,
            stage: [f.width, f.height],
            title: box(h),
            word: box(h.querySelector("span")),
            button: box(button),
            font: getComputedStyle(h).fontSize,
            controls: e.querySelectorAll("button,a,input,[tabindex]").length,
          };
        }),
      );
    }
    await p.setViewportSize({ width: 1440, height: 900 });
    await btn.hover();
    result.hover = await btn.evaluate((e) => [
      getComputedStyle(e).backgroundColor,
      e.matches(":hover"),
    ]);
    await p.mouse.move(1, 1);
    result.leave = await btn.evaluate((e) => [
      getComputedStyle(e).backgroundColor,
      e.matches(":hover"),
    ]);
    for (const key of ["click", "Enter", "Space"]) {
      if (key === "click") await btn.click();
      else await p.keyboard.press(key);
      await p.waitForTimeout(100);
      result.actions.push(
        await root.evaluate((e, key) => {
          const fx = e.getAnimations({ subtree: true });
          return {
            key,
            focus: e.querySelector("button") === document.activeElement,
            effects: fx
              .map((a) => {
                let t = a.effect.getTiming();
                return [
                  Math.round(t.duration),
                  Math.round(t.delay),
                  t.iterations === Infinity,
                  a.currentTime < 500,
                ];
              })
              .sort((a, b) => a[0] - b[0]),
          };
        }, key),
      );
    }
    await p.keyboard.press("Tab");
    await p.keyboard.press("Shift+Tab");
    result.tabReturn = await btn.evaluate((e) => e === document.activeElement);
    await p.mouse.move(1, 1);
    await p.waitForTimeout(1300);
    result.running = await root.evaluate((e) =>
      e
        .getAnimations({ subtree: true })
        .filter((a) => a.playState === "running")
        .map((a) => a.effect.getTiming().duration),
    );
    await p.emulateMedia({ reducedMotion: "reduce" });
    await btn.click();
    await p.waitForTimeout(250);
    result.reduced = await root.evaluate(
      (e) =>
        e
          .getAnimations({ subtree: true })
          .filter(
            (a) =>
              a.playState === "running" && a.effect.getTiming().duration > 1,
          ).length,
    );
    return result;
  } finally {
    await p.close();
  }
}
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROME_BIN || undefined,
  });
  try {
    const [ref, local] = await Promise.all([run(b, true), run(b, false)]);
    const report = {
      date: new Date().toISOString(),
      browser: b.version(),
      ref,
      local,
    };
    fs.mkdirSync("artifacts", { recursive: true });
    fs.writeFileSync(
      "artifacts/gradient-text.json",
      JSON.stringify(report, null, 2) + "\n",
    );
    for (let i = 0; i < ref.layout.length; i++) {
      const r = ref.layout[i],
        l = local.layout[i];
      for (let k of ["title", "word", "button", "stage"])
        r[k].forEach((v, j) =>
          assert.ok(
            Math.abs(v - l[k][j]) <= 3,
            JSON.stringify([r.width, k, r[k], l[k]]),
          ),
        );
      for (let k of ["controls", "font"]) assert.equal(r[k], l[k]);
    }
    assert.deepEqual(local.errors, []);
    assert.deepEqual(ref.errors, []);
    for (let k of [
      "hover",
      "leave",
      "actions",
      "tabReturn",
      "running",
      "reduced",
    ])
      assert.deepEqual(local[k], ref[k], k);
    assert(
      local.actions.every(
        (a) =>
          a.focus && a.effects.length === 3 && a.effects.every((e) => e[3]),
      ),
    );
    console.log(
      "Gradient text: geometry, hover, leave, mouse and keyboard replay, motion and reduced motion passed",
    );
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
