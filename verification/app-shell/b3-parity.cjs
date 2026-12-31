const { chromium } = require("playwright"),
  fs = require("node:fs"),
  { pathToFileURL } = require("node:url");
const source = require("../../catalog.json")[235].doc;
async function visit(b, w, h, resize, local) {
  const p = await b.newPage({
    viewport: resize ? { width: 1440, height: 1430 } : { width: w, height: h },
    serviceWorkers: "block",
  });
  const out = {};
  try {
    p.setDefaultTimeout(4500);
    if (local) await p.route(/^https?:/, (r) => r.abort());
    await p.goto(
      local
        ? pathToFileURL(process.cwd() + "/index.html").href + "#app-shell"
        : source,
      { waitUntil: "domcontentloaded", timeout: 20000 },
    );
    if (!local)
      await p
        .getByRole("button", { name: "Decline", exact: true })
        .first()
        .click()
        .catch(() => {});
    const frame = p
      .locator(local ? ".detail .xu" : ".screen-stage__canvas")
      .first();
    await frame.waitFor();
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(750);
    if (resize) await p.setViewportSize({ width: w, height: h });
    await p.waitForTimeout(650);
    await frame.evaluate((el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" }),
    );
    await p.waitForTimeout(300);
    await frame
      .getByRole("button", { name: /Q3 launch budget/i })
      .first()
      .click();
    await p.waitForTimeout(700);
    await p.evaluate(() =>
      document.addEventListener(
        "contextmenu",
        (e) => (window.pos = [e.clientX, e.clientY]),
        true,
      ),
    );
    const inspect = () =>
      frame
        .getByRole("grid")
        .first()
        .evaluate((g) => [
          g.getAttribute("aria-rowcount"),
          g.getAttribute("aria-colcount"),
          g.querySelector('[aria-label$=", B3"]')?.getAttribute("aria-label"),
          g.querySelector('[aria-label^="800, "]')?.getAttribute("aria-label"),
        ]);
    const cell = frame.locator('[aria-label="800, B3"]').first();
    await cell.click({ button: "right" });
    await p.waitForTimeout(350);
    await frame
      .getByRole("menuitem", { name: "Insert", exact: true })
      .first()
      .hover();
    await frame
      .getByRole("menuitem", { name: "Row above", exact: true })
      .first()
      .waitFor();
    await p.waitForTimeout(475);
    Object.assign(
      out,
      await frame.evaluate((el) => {
        const box = el.getBoundingClientRect(),
          round = (v) => +v.toFixed(2);
        const rect = (e) => {
          const r = e.getBoundingClientRect();
          return [
            r.x - box.x,
            r.y - box.y,
            r.right - box.x,
            r.bottom - box.y,
          ].map(round);
        };
        const [menu, sub] = el.querySelectorAll("[role=menu]");
        return {
          frame: [box.x, box.y, box.width, box.height].map(round),
          pointer: window.pos,
          cell: rect(el.querySelector('[aria-label="800, B3"]')),
          menu: rect(menu),
          sub: rect(sub),
          focus: document.activeElement.textContent.slice(0, 30),
          hits: [...sub.querySelectorAll("[role=menuitem]")].map((e) => {
            const r = e.getBoundingClientRect();
            return [0.1, 0.25, 0.5, 0.75, 0.9]
              .map(
                (t) =>
                  +e.contains(
                    document.elementFromPoint(
                      r.left + r.width * t,
                      r.top + r.height / 2,
                    ),
                  ),
              )
              .join("");
          }),
        };
      }),
    );

    await p.keyboard.press("Escape");
    await p.waitForTimeout(240);
    if (await frame.getByRole("menu").count()) await p.keyboard.press("Escape");
    await p.waitForTimeout(275);
    await cell.click();
    await p.keyboard.press("Shift+F10");
    await p.waitForTimeout(325);
    for (const key of ["ArrowDown", "ArrowDown", "ArrowDown", "ArrowRight"])
      await p.keyboard.press(key);
    await p.waitForTimeout(350);
    out.keyboard = await frame.evaluate((el) => {
      const b = el.getBoundingClientRect(),
        m = el.querySelector("[role=menu]").getBoundingClientRect();
      return {
        menu: [m.x - b.x, m.y - b.y].map((n) => +n.toFixed(2)),
        focus: document.activeElement.textContent.slice(0, 30),
      };
    });
    await p.keyboard.press("Escape");
    await p.keyboard.press("Escape");
    await p.waitForTimeout(350);
    out.choices = [];
    for (let label of [
      "Row above",
      "Row below",
      "Column left",
      "Column right",
    ]) {
      const before = await inspect();
      const b3 = frame.locator('[aria-label$=", B3"]').first();
      await b3.click({ button: "right" });
      await p.waitForTimeout(310);
      await frame
        .getByRole("menuitem", { name: "Insert", exact: true })
        .first()
        .hover();
      const action = frame
        .getByRole("menuitem", { name: label, exact: true })
        .first();
      await action.waitFor();
      await p.waitForTimeout(350);
      const box = await action.boundingBox();
      await p.mouse.click(
        box.x + box.width * (w === 1440 ? 0.08 : 0.5),
        box.y + box.height / 2,
      );
      await p.waitForTimeout(390);
      const after = await inspect();
      out.choices.push({
        label,
        before,
        after,
        open: await frame.getByRole("menu").count(),
      });
    }
  } catch (e) {
    out.error = e.message.slice(0, 240);
  } finally {
    await p.close();
  }
  return out;
}
function verify(rows) {
  const assert = require("node:assert/strict");
  assert.equal(rows.length, 6);
  let max = 0;
  for (const { w, h, resize, reference, local } of rows) {
    const name = w + "×" + h + (resize ? " resize" : " direct");
    for (const result of [reference, local]) {
      assert.ok(!result.error, name + " " + result.error);
      assert.equal(result.hits.length, 4);
      assert.equal(result.choices.length, 4);
      for (const action of result.choices) {
        assert.equal(action.open, 0);
        assert.notDeepEqual(action.before, action.after);
      }
    }
    for (const key of ["hits", "choices", "focus"])
      assert.deepEqual(local[key], reference[key], name + " " + key);
    assert.equal(local.keyboard.focus, reference.keyboard.focus, name);
    for (const [actual, expected] of [
      [local.cell, reference.cell],
      [local.menu, reference.menu],
      [local.sub, reference.sub],
      [local.keyboard.menu, reference.keyboard.menu],
    ]) {
      const delta = Math.max(
        ...actual.map((v, i) => Math.abs(v - expected[i])),
      );
      assert.ok(delta <= 3, name + " " + delta + "px");
      max = Math.max(max, delta);
    }
  }
  console.log(
    "6 B3 comparisons, 24 Insert actions. Max coordinate delta",
    max.toFixed(2),
    "CSS px",
  );
}
(async () => {
  if (process.argv.includes("--check-saved"))
    return verify(require("./b3-parity.json").rows);
  fs.mkdirSync("artifacts", { recursive: true });
  const b = await chromium.launch({
    executablePath: process.env.CHROME_BIN || undefined,
  });
  try {
    const rows = [];
    for (const [w, h] of [
      [1024, 768],
      [390, 844],
      [1440, 900],
    ]) {
      const entries = await Promise.all(
        [false, true].map(async (resize) => ({
          w,
          h,
          resize,
          ...Object.fromEntries(
            await Promise.all(
              [false, true].map(async (local) => [
                local ? "local" : "reference",
                await visit(b, w, h, resize, local),
              ]),
            ),
          ),
        })),
      );
      rows.push(...entries);
      console.log(
        w,
        entries.map((r) => [
          r.reference.error,
          r.local.error,
          r.reference.menu,
          r.local.menu,
          r.reference.hits?.[0],
          r.local.hits?.[0],
        ]),
      );
      fs.writeFileSync(
        "artifacts/b3-parity.json",
        JSON.stringify(
          {
            source,
            browser: b.version(),
            date: new Date().toISOString(),
            rows,
          },
          null,
          2,
        ) + "\n",
      );
    }
    verify(rows);
  } finally {
    await b.close();
  }
})();
