const { chromium } = require("playwright");
const { pathToFileURL } = require("node:url");
const fs = require("node:fs");
const catalog = require("../catalog.json");
const local = process.argv.includes("--local");
async function visit(b, id) {
  const p = await b.newPage({
    viewport: { width: 1440, height: 900 },
    serviceWorkers: "block",
  });
  p.setDefaultTimeout(2000);
  let results = [];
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
    const root = p
      .locator(local ? ".detail .stage" : ".doc__section--preview .stage")
      .first();
    if (!local)
      await p
        .getByRole("button", { name: "Decline", exact: true })
        .first()
        .click()
        .catch(() => {});
    await root.evaluate((el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" }),
    );
    await p.waitForTimeout(950);
    const buttons = root.locator('button,[role="switch"]');
    const names = await buttons.evaluateAll((els) =>
      els.map((el) =>
        (el.getAttribute("aria-label") || el.innerText || "")
          .replace(/\s+/g, " ")
          .trim(),
      ),
    );
    const get = () =>
      root.evaluate((el) => ({
        title: el.innerText.trim().split("\n").filter(Boolean).slice(-2),
        active: Array.from(el.querySelectorAll("[aria-current=page]")).map(
          (e) =>
            e.getAttribute("aria-label") || e.innerText.replace(/\s+/g, " "),
        ),
        switches: [...el.querySelectorAll("[role=switch]")].map(
          (e) => e.checked,
        ),
        expanded: [...el.querySelectorAll("[aria-expanded]")].map((e) =>
          e.getAttribute("aria-expanded"),
        ),
      }));
    for (let j = 0; j < names.length; j++) {
      const name = names[j];
      const input = buttons.nth(j);
      const button =
        (await input.getAttribute("role")) === "switch"
          ? input.locator("xpath=ancestor::label[1]")
          : input;
      const row = { name };
      results.push(row);
      try {
        await button.hover();
        await p.waitForTimeout(160);
        await button.click();
        await p.waitForTimeout(350);
        row.after = await get();
        if (
          [
            "Views",
            "Channels",
            "Team",
            "Urban mobility",
            "Hide All conversations",
            "Close sidebar",
          ].includes(name)
        ) {
          await button.click();
          await p.waitForTimeout(410);
          row.restored = await get();
        }
      } catch (e) {
        row.error = e.message.slice(0, 150);
      }
    }
  } catch (e) {
    results.push({ error: e.message.slice(0, 150) });
  } finally {
    await p.close();
  }
  console.log(
    id,
    results.map((r) => [r.name, r.after?.title, r.error]),
  );
  return [id, results];
}
(async () => {
  fs.mkdirSync("artifacts", { recursive: true });
  if (process.argv.includes("--report")) {
    const assert = require("node:assert/strict");
    const pub = JSON.parse(fs.readFileSync("artifacts/rails-public.json","utf8")),
      dev = JSON.parse(fs.readFileSync("artifacts/rails-local.json","utf8"));
    const rows = [];
    for (const id of [1, 4, 12, 14, 17]) {
      const d = JSON.parse(fs.readFileSync("artifacts/rail-check/" + id + ".json","utf8"));
      const controls = (side) =>
        d[side].controls.filter((c) =>
          ["BUTTON", "tab", "switch"].includes(c.role),
        );
      const remote = controls("public"),
        rendered = controls("local");
      assert.equal(remote.length, rendered.length);
      assert.equal(remote.length, pub[id].length);
      assert.deepEqual(pub[id], dev[id]);
      const inputs = pub[id].map((action, i) => {
        assert.ok(!action.error && action.after, action.error);
        const a = remote[i],
          b = rendered[i];
        assert.equal(a.name, b.name);
        assert.equal(a.role, b.role);
        assert.equal(a.hit, b.hit, action.name);
        const delta = Math.max(...a.box.map((v, j) => Math.abs(v - b.box[j])));
        assert.ok(delta <= 3, action.name + " " + delta);
        return {
          ...action,
          role: a.role,
          referenceBox: a.box,
          localBox: b.box,
          centerHit: [a.hit, b.hit],
        };
      });
      console.log(id, inputs.length, "matched");
      rows.push({
        id,
        key: d.key,
        url: d.url,
        time: d.time,
        browser: d.browser,
        viewport: d.viewport,
        size: [d.public.size, d.local.size],
        pixelDifference: d.pixelDifference,
        inputs,
      });
    }
    fs.writeFileSync(
      "artifacts/rail-check/report.json",
      "[\n" + rows.map((r) => JSON.stringify(r)).join(",\n") + "\n]\n",
    );
    return;
  }
  let b = await chromium.launch({
    executablePath: process.env.CHROME_BIN || undefined,
  });
  try {
    const results = await Promise.all(
      [1, 4, 12, 14, 17].map((id) => visit(b, id)),
    );
    fs.writeFileSync(
      "artifacts/rails-" + (local ? "local" : "public") + ".json",
      JSON.stringify(Object.fromEntries(results), null, 2) + "\n",
    );
  } finally {
    await b.close();
  }
})();
