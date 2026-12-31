// Additional keyboard, pointer and motion evidence. No grades assigned.
const { chromium } = require("playwright");
const { pathToFileURL } = require("node:url");
const fs = require("node:fs");
const catalog = require("../catalog.json");
const viewport = { width: 1440, height: 900 };
const ids = [1, 4, 12, 14, 17];
const choice = {
  1: "Runs",
  4: "Home",
  12: "Deployments 1",
  14: "Evidence board 27",
  17: "Snoozed 8",
};
const groups = {
  1: [],
  4: [],
  12: [],
  14: ["Urban mobility"],
  17: ["Hide All conversations", "Views", "Channels", "Team"],
};
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);

async function run(browser, id, local) {
  const p = await browser.newPage({ viewport, serviceWorkers: "block" });
  const out = { errors: [], moves: [] };
  p.on("pageerror", (e) => out.errors.push(e.message));
  try {
    p.setDefaultTimeout(5400);
    if (local) await p.route(/^https?:/, (r) => r.abort());
    await p.goto(
      local
        ? pathToFileURL(process.cwd() + "/index.html").href +
            "#" +
            catalog[id].key
        : catalog[id].doc,
      { waitUntil: "domcontentloaded", timeout: 20000 },
    );
    const root = p
      .locator(local ? ".detail .stage" : ".doc__section--preview .stage")
      .first();
    if (!local)
      await p
        .getByRole("button", { name: "Decline", exact: true })
        .first()
        .click({ timeout: 1600 })
        .catch(() => {});
    await root.evaluate(async (el) => {
      el.scrollIntoView({ block: "center", behavior: "instant" });
      await document.fonts.ready;
    });
    await p.waitForTimeout(750);
    await p.mouse.move(0, 0);
    await root.evaluate((el) => {
      const clean = (s) => (s || "").replace(/\s+/g, " ").trim();
      const name = (e) =>
        e?.matches("[role=group]")
          ? "chart"
          : e?.matches("[role=switch]")
            ? e.getAttribute("aria-label") || "research switch"
            : clean(e?.getAttribute("aria-label") || e?.innerText || "");
      window.activeRail = () =>
        el.contains(document.activeElement)
          ? name(document.activeElement)
          : "outside";
      window.railState = () => ({
        focus: window.activeRail(),
        title: el.innerText.trim().split("\n").filter(Boolean).slice(-2),
        selected: [
          ...el.querySelectorAll("[role=tab][aria-selected=true]"),
        ].map(name),
        expanded: [...el.querySelectorAll("[aria-expanded]")].map((n) =>
          n.getAttribute("aria-expanded"),
        ),
        switches: [...el.querySelectorAll("[role=switch]")].map(
          (n) => n.checked,
        ),
      });
      window.motion = [];
      for (const type of ["animationstart", "transitionrun"]) {
        el.addEventListener(
          type,
          (e) => {
            for (const a of e.target.getAnimations({subtree:!!e.pseudoElement})) {
              const prop = a.transitionProperty || a.animationName || "web";
              const t = a.effect.getTiming();
              const v = [prop, t.duration, t.delay];
              if (!window.motion.some((old) => old.join() === v.join()))
                window.motion.push(v);
            }
          },
          true,
        );
      }
    });
    out.automatic = await root.evaluate((el) =>
      el
        .getAnimations({ subtree: true })
        .filter((a) => a.effect.getTiming().iterations === Infinity)
        .map((a) => [
          a.animationName,
          a.effect.getTiming().duration,
          a.effect.getTiming().delay,
        ]),
    );
    const buttons = root.locator("button");
    const button = (name) =>
      root.getByRole("button", { name, exact: true }).first();
    async function measure(label, act, wait = 420) {
      await p.evaluate(() => {
        window.motion = [];
      });
      await act();
      await p.waitForTimeout(wait);
      out.moves.push({
        label,
        ...(await p.evaluate(() => ({
          state: window.railState(),
          motion: window.motion,
        }))),
      });
    }
    const press = (label, key) => measure(label, () => p.keyboard.press(key));
    await buttons.first().focus();
    out.tab = [];
    for (let j = 0; j < 35; j++) {
      const focus = await p.evaluate(() => window.activeRail());
      out.tab.push(focus);
      if (focus === "outside") break;
      await p.keyboard.press("Tab");
    }
    await p.keyboard.press("Shift+Tab");
    out.reverse = await p.evaluate(() => window.activeRail());
    // Return to the preview after leaving the last focusable control.
    await root.evaluate((el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" }),
    );
    await button("Close sidebar").focus();
    await press("close/Enter", "Enter");
    out.open = await root.evaluate((el) => {
      const b = el.getBoundingClientRect(),
        button = el.querySelector('button[aria-label="Open sidebar"]'),
        r = button.getBoundingClientRect();
      return {
        box: [r.x - b.x, r.y - b.y, r.width, r.height].map(
          (v) => +v.toFixed(2),
        ),
        hit: button.contains(
          document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2),
        ),
      };
    });
    await press("open/Space", "Space");
    if (id === 12) {
      await root.getByRole("tab", { name: "Home" }).focus();
      await press("Ask/Right", "ArrowRight");
      await press("Home/Left", "ArrowLeft");
    }
    if (id === 1 || id === 14) {
      const switches = root.locator("[role=switch]");
      for (let j = 0; j < (await switches.count()); j++) {
        await switches.nth(j).focus();
        await press("switch " + j + "/Space", "Space");
        await press("switch " + j + "/restore", "Space");
      }
    }
    for (const name of groups[id]) {
      await button(name).focus();
      await press(name + "/Space", "Space");
      await press(name + "/restore", "Enter");
    }
    await measure("hover", () => button(choice[id]).hover());
    await measure("leave", () => p.mouse.move(0, 0));
    await button(choice[id]).focus();
    await press("select/Enter", "Enter");
    if (id === 1) {
      const chart = root.locator("[role=group]").first();
      const bars = chart
        .locator(local ? ".chartBars > div:not(.chartHint)" : ":scope > span")
        .filter({ has: p.locator("i") });
      const hint = async () =>
        await chart.evaluate(
          (e) =>
            e.innerText.match(
              /\d\d:00–\d\d:00[^\n]*\n\d+ runs?\n(?:No|With) retries/,
            )?.[0] || "",
        );
      out.barCount = await bars.count();
      out.hours = [];
      out.keys = [];
      await chart.focus();
      for (const key of [
        "ArrowLeft",
        "Home",
        "ArrowLeft",
        "ArrowRight",
        "End",
        "ArrowRight",
        "Escape",
      ]) {
        await p.keyboard.press(key);
        await p.waitForTimeout(250);
        out.keys.push([key, await hint()]);
      }
      await p.keyboard.press("Tab");
      for (let j = 0; j < out.barCount; j++) {
        await p.evaluate(() => (window.motion = []));
        await bars.nth(j).hover();
        await p.waitForTimeout(245);
        out.hours.push({
          j,
          hint: await hint(),
          motion: await p.evaluate(() => window.motion),
        });
      }
      await p.mouse.move(0, 0);
      await p.waitForTimeout(350);
      out.afterExit = await hint();
    }
  } catch (e) {
    out.errors.push(e.message.slice(0, 500));
  } finally {
    await p.close();
  }
  return out;
}
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_BIN || undefined,
  });
  try {
    const report = {
      time: new Date().toISOString(),
      browser: browser.version(),
      viewport,
      results: [],
    };
    for (const batch of [
      [1, 4, 12],
      [14, 17],
    ]) {
      await Promise.all(
        batch.map(async (id) => {
          const [reference, local] = await Promise.all([
            run(browser, id, false),
            run(browser, id, true),
          ]);
          const stateDifferences = reference.moves
            .filter(
              (m, i) =>
                m.label !== local.moves[i]?.label ||
                !eq(m.state, local.moves[i]?.state),
            )
            .map((m) => m.label);
          const auto = (side) =>
            side.automatic
              ?.map(([, duration, delay]) => [duration, delay])
              .sort();
          const stats = {
            autoTiming: eq(auto(reference), auto(local)),
            openDelta:
              reference.open && local.open
                ? +Math.max(
                    ...reference.open.box.map((v, i) =>
                      Math.abs(v - local.open.box[i]),
                    ),
                  ).toFixed(2)
                : null,
            centerHit: [reference.open?.hit, local.open?.hit],
            tab: eq(reference.tab, local.tab),
            reverse: reference.reverse === local.reverse,
            stateDifferences,
          };
          console.log(id, stats, reference.errors, local.errors);
          report.results.push({
            id,
            url: catalog[id].doc,
            stats,
            reference,
            local,
          });
        }),
      );
    }
    report.results.sort((a, b) => a.id - b.id);
    fs.mkdirSync("artifacts", { recursive: true });
    fs.writeFileSync(
      "artifacts/rail-inputs.json",
      JSON.stringify(report, null, 2) + "\n",
    );
  } finally {
    await browser.close();
  }
})();
