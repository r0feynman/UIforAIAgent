// Public preview parity for the four App Shell workspace panels.
const fs = require("node:fs");
const { pathToFileURL } = require("node:url");
const { chromium } = require("playwright");
const catalog = require("../catalog.json");
const viewport = { width: 1440, height: 900 };
const ids = [232, 233, 234, 235];
async function run(browser, id, local) {
  const p = await browser.newPage({
    viewport,
    serviceWorkers: "block",
    acceptDownloads: false,
  });
  const result = { errors: [], steps: [] };
  let label = "init";
  p.on("pageerror", (e) => result.errors.push(e.message));
  p.setDefaultTimeout(3500);
  try {
    if (local) await p.route(/^https?:/, (r) => r.abort());
    await p.goto(
      local
        ? pathToFileURL(process.cwd() + "/index.html").href +
            "#" +
            catalog[id].key
        : catalog[id].doc,
      { waitUntil: "domcontentloaded", timeout: 20000 },
    );
    if (!local)
      await p
        .getByRole("button", { name: "Decline", exact: true })
        .first()
        .click({ timeout: 2000 })
        .catch(() => {});
    const root = p
      .locator(local ? ".detail .stage" : ".doc__section--preview .stage")
      .first();
    const role = (role, name) =>
      root.getByRole(role, { name, exact: true }).first();
    const button = (n) => role("button", n);
    const grip = role("separator", "Resize workspace");
    const tabs = root.getByRole("tab");
    await root.evaluate(async (el) => {
      el.scrollIntoView({ block: "center", behavior: "instant" });
      await document.fonts.ready;
    });
    await p.waitForTimeout(750);
    result.platform = await p.evaluate(() => navigator.platform);
    await root.evaluate((el) => {
      const clean = (s) => (s || "").replace(/\s+/g, " ").trim();
      const key = (node) =>
        !node
          ? ""
          : clean(
              node.getAttribute("aria-label") ||
                node.innerText ||
                node.placeholder ||
                node.title ||
                node.tagName,
            ).slice(0, 80);
      const rect = (e) => {
        let { x, y, width, height } = e.getBoundingClientRect(),
          b = el.getBoundingClientRect();
        return [x - b.x, y - b.y, width, height].map((v) => +v.toFixed(2));
      };
      const visible = (e) =>
        e.getBoundingClientRect().width &&
        getComputedStyle(e).visibility === "visible" &&
        !e.closest("[inert]");
      window.motion = [];
      for (const event of ["transitionrun", "animationstart"])
        el.addEventListener(
          event,
          (e) => {
            for (const a of e.target.getAnimations()) {
              const row = [
                a.animationName || a.transitionProperty || "web",
                a.effect.getTiming().duration,
                a.effect.getTiming().delay,
              ];
              if (!window.motion.some((x) => x.join() === row.join()))
                window.motion.push(row);
            }
          },
          true,
        );
      window.workspaceState = () => {
        const tablist = [...el.querySelectorAll("[role=tab]")].filter(visible),
          pane = [...el.querySelectorAll("[role=tabpanel]")].find(visible),
          active = tablist.find((t) => t.ariaSelected === "true");
        const focus = el.contains(document.activeElement)
          ? key(document.activeElement)
          : "outside";
        const fields = pane
          ? [...pane.querySelectorAll("input")]
              .filter(visible)
              .map((i) => i.value)
              .slice(0, 3)
          : [];
        // The public context menu is outside the panel. Compare menus independently.
        let body = clean(pane?.innerText);
        for (const menu of pane?.querySelectorAll("[role=menu]") || [])
          body = body.replace(clean(menu.innerText), "").trim();
        const separator = el.querySelector('[aria-label="Resize workspace"]');
        return {
          focus,
          tabs: tablist.map(key),
          selected: tablist.indexOf(active),
          linked:
            !!active &&
            !!pane &&
            active.getAttribute("aria-controls") === pane.id &&
            pane.getAttribute("aria-labelledby") === active.id,
          size:
            separator && visible(separator)
              ? separator.getAttribute("aria-valuenow")
              : null,
          pressed: [
            ...(pane?.querySelectorAll("[aria-pressed=true]") || []),
          ].map(key),
          fields,
          body: body.slice(-95),
          menus: [...el.querySelectorAll("[role=menu]")]
            .filter(visible)
            .map((i) => clean(i.innerText).slice(0, 110)),
        };
      };
      const all = [...el.querySelectorAll("button,input,[role]")].filter(
        visible,
      );
      window.initial = all
        .filter(
          (e) =>
            rect(e)[0] > 650 ||
            e.getAttribute("aria-label") === "Resize workspace",
        )
        .map((e) => {
          const [x, y, w, h] = rect(e),
            b = el.getBoundingClientRect();
          return {
            role: e.getAttribute("role") || e.tagName,
            name: key(e),
            box: [x, y, w, h],
            hit: e.contains(
              document.elementFromPoint(b.x + x + w / 2, b.y + y + h / 2),
            ),
          };
        });
      window.center = clean(el.innerText).match(
        /Your page goes here.*?screen inside\./,
      )?.[0];
    });
    result.start = await p.evaluate(() => ({
      controls: window.initial,
      center: window.center,
    }));
    const measure = async (name, fn, wait = 135) => {
      label = name;
      await p.evaluate(() => {
        window.motion = [];
      });
      await fn();
      await p.waitForTimeout(wait);
      result.steps.push({
        label,
        ...(await p.evaluate(() => ({
          state: window.workspaceState(),
          motion: window.motion,
        }))),
      });
    };
    const press = (name, key, wait) =>
      measure(name, () => p.keyboard.press(key), wait);
    const click = (name, wait) =>
      measure(name, () => button(name).click(), wait);
    await measure("initial", async () => {});
    await grip.focus();
    for (const k of ["ArrowRight", "Shift+ArrowLeft", "End", "Home"])
      await press("resize/" + k, k, 485);
    await measure("resize/reset", () => grip.dblclick(), 485);
    const g = await grip.boundingBox();
    await measure("resize/drag", async () => {
      let x = g.x + g.width / 2,
        y = g.y + 85;
      await p.mouse.move(x, y);
      await p.mouse.down();
      await p.mouse.move(x + 45, y, { steps: 6 });
      await p.mouse.up();
    });
    await measure("resize/double click", () => grip.dblclick(), 485);
    await click("Close workspace", 530);
    await click("Open workspace", 530);
    const query = role("textbox", "Search or enter URL");
    await measure("search", () => query.fill("launch"));
    await press("search/Enter", "Enter");
    await press("search/Escape", "Escape");
    await measure("clear", () => query.fill(""));
    for (const tool of ["Terminal", "Browser", "Notes"]) {
      const primary = root
        .getByRole("button", { name: new RegExp("^" + tool) })
        .first();
      await measure(tool + "/hover", () => primary.hover(), 240);
      await measure(tool + "/click", () => primary.click());
      await click("More for " + tool);
      await measure(tool + "/leave", () => p.mouse.move(0, 0));
    }
    await click("A GEO: Generative Engine Optimization arxiv.org");
    await click("New tab", 410);
    await click("N Design tokens – naming guide notion.so", 430);
    await click(id === 232 ? "Block style: Text" : "Block style");
    await press("block/End", "End");
    await press("block/Escape", "Escape");
    await click("Link");
    await press("link/Escape", "Escape");
    await click("More formatting");
    await press("more/End", "End");
    await press("more/Escape", "Escape");
    for (const k of ["Bold", "Italic", "Underline"]) await click(k);
    await click("New tab", 410);
    await click("L Q3 launch checklist linear.app", 430);
    await click("More formatting");
    await press("list/Home", "Home");
    await press("list/Escape", "Escape");
    await click("New tab", 410);
    await click("S Q3 launch budget sheets.google.com", 430);
    await root.getByRole("grid").first().focus();
    for (const k of [
      "ArrowDown",
      "F2",
      "Escape",
      "Control+End",
      "Control+Home",
    ])
      await press("grid/" + k, k);
    const b3 = root.locator('[aria-label="800, B3"]').first();
    await measure("B3/right", () => b3.click({ button: "right" }), 300);
    await measure(
      "Insert/hover",
      () => role("menuitem", "Insert").hover(),
      400,
    );
    await press("Insert/Escape", "Escape");
    await press("B3/Escape", "Escape");
    for (const branch of ["Delete", "Sort", "Format"]) {
      await measure("B3/" + branch, () => b3.click({ button: "right" }), 250);
      await measure(
        branch + "/hover",
        () => role("menuitem", branch).hover(),
        320,
      );
      await press(branch + "/Escape", "Escape");
      if (await root.getByRole("menu").count())
        await press(branch + "/close", "Escape");
    }
    await click("Number format");
    await press("number/End", "End");
    await press("number/Escape", "Escape");
    await click("Rows and columns");
    await press("rows/End", "End");
    await press("rows/Escape", "Escape");
    await tabs.last().focus();
    for (const k of ["Home", "ArrowLeft", "ArrowRight", "End"])
      await press("tab/" + k, k, 380);
    for (let k = 0; k < 4; k++) await press("delete/" + k, "Delete", 510);
    await click("Open workspace", 530);
    await measure(
      "close tab/hover",
      () => button("Close New tab").hover(),
      520,
    );
    await click("Close New tab", 510);
    await click("Open workspace", 530);
  } catch (e) {
    result.errors.push(label + " " + e.message.slice(0, 310));
  } finally {
    await p.close();
  }
  return result;
}
function summarize(report) {
  const assert = require("node:assert/strict");
  assert.deepEqual(
    report.rows.map((row) => row.id),
    ids,
  );
  const rows = report.rows.map(({ id, url, reference: r, local: l }) => {
    assert.deepEqual(r.errors, []);
    assert.deepEqual(l.errors, []);
    assert.ok(r.platform && r.platform === l.platform);
    assert.equal(r.start.center, l.start.center);
    assert.ok(r.start.center);
    assert.equal(r.start.controls.length, 18);
    assert.equal(l.start.controls.length, 18);
    const controls = r.start.controls.map((item, i) => {
      const actual = l.start.controls[i];
      const { box, ...base } = item;
      const { box: localBox, ...compared } = actual;
      assert.deepEqual(base, compared);
      const delta = Math.max(...box.map((n, j) => Math.abs(n - localBox[j])));
      assert.ok(delta <= 3, id + " / " + item.name + " / " + delta);
      return { ...base, referenceBox: box, localBox };
    });
    assert.equal(r.steps.length, 83);
    assert.equal(l.steps.length, 83);
    const steps = r.steps.map(({ label, state, motion }, i) => {
      const actual = l.steps[i];
      assert.equal(actual.label, label);
      assert.deepEqual(actual.state, state);
      const resize = (a) => a.filter((x) => x[0] === "grid-template-columns");
      assert.deepEqual(resize(motion), resize(actual.motion));
      return {
        label,
        state,
        referenceMotion: motion,
        localMotion: actual.motion,
      };
    });
    return {
      id,
      url,
      platform: r.platform,
      center: r.start.center,
      controls,
      steps,
    };
  });
  fs.writeFileSync(
    "artifacts/shell-workspace-checked.json",
    JSON.stringify({ ...report, rows }) + "\n",
  );
  console.log("4 panels, 72 starting bounds and 332 paired steps checked");
}
(async () => {
  if (process.argv.includes("--summarize")) {
    const raw = "artifacts/shell-workspace.json";
    if (!fs.existsSync(raw)) {
      throw new Error(`Run node tools/shell-workspace.cjs first to collect ${raw}`);
    }
    return summarize(JSON.parse(fs.readFileSync(raw, "utf8")));
  }
  const b = await chromium.launch({
    executablePath: process.env.CHROME_BIN || undefined,
  });
  const report = {
    browser: b.version(),
    viewport,
    date: new Date().toISOString(),
    rows: [],
  };
  try {
    fs.mkdirSync("artifacts", { recursive: true });
    await Promise.all(
      ids.map(async (id) => {
        const [reference, local] = await Promise.all([
          run(b, id, false),
          run(b, id, true),
        ]);
        const differences = reference.steps
          .map((m, i) => [
            m.label,
            Object.keys(m.state).filter(
              (k) =>
                JSON.stringify(m.state[k]) !==
                JSON.stringify(local.steps[i]?.state[k]),
            ),
          ])
          .filter(([k, d]) => d.length);
        console.log(
          id,
          reference.steps.length,
          local.steps.length,
          reference.errors,
          local.errors,
          differences,
        );
        report.rows.push({
          id,
          url: catalog[id].doc,
          reference,
          local,
          differences,
        });
        report.rows.sort((a, b) => a.id - b.id);
        fs.writeFileSync(
          "artifacts/shell-workspace.json",
          JSON.stringify(report, null, 2) + "\n",
        );
      }),
    );
    summarize(report);
  } finally {
    await b.close();
  }
})();
