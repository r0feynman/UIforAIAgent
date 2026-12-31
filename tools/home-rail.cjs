const { chromium } = require("playwright"),
  c = require("../catalog.json"),
  fs = require("fs"),
  uri = require("url").pathToFileURL(require("node:path").resolve(process.env.GALLERY || "index.html")).href;
const viewport = { width: 1440, height: 900 };
async function run(b, id, pub) {
  let p = await b.newPage({
      viewport,
      locale: "en-US",
      timezoneId: "Asia/Seoul",
      acceptDownloads: false,
      serviceWorkers: "block",
    }),
    out = { errors: [], events: [] };
  p.on("pageerror", (e) => out.errors.push(e.message));
  p.setDefaultTimeout(3600);
  try {
    await p.route(/^https?:/, (r) =>
      pub &&
      ["document", "stylesheet", "font", "image", "script"].includes(
        r.request().resourceType(),
      ) &&
      r.request().method() === "GET" &&
      new URL(r.request().url()).origin === new URL(c[id].doc).origin
        ? r.continue()
        : r.abort(),
    );
    await p.goto(pub ? c[id].doc : uri + "#" + c[id].key, {
      waitUntil: "domcontentloaded",
      timeout: 23000,
    });
    let root = p.locator(
      pub ? ".doc__section--preview .stage" : ".detail .stage",
    );
    const role = (kind, name) =>
        root.getByRole(kind, { name, exact: true }).last(),
      bt = (n) => role("button", n),
      wait = (n) => p.waitForTimeout(n),
      press = (k) => p.keyboard.press(k);
    if (id === 236) await bt("Create table").waitFor();
    else await root.locator("button").first().waitFor({state:"attached"});
    if (pub)
      await p
        .getByRole("button", { name: "Decline", exact: true })
        .first()
        .click({ timeout: 1400 })
        .catch(() => {});
    await root.evaluate(async (n) => {
      await document.fonts.ready;
      n.scrollIntoView({ block: "center", behavior: "instant" });
    });
    await p.mouse.move(1400, 850);
    await wait(1000);
    const shot = (s) =>
      root.screenshot({
        path:
          "artifacts/home-rail-" +
          id +
          "-" +
          (pub ? "ref" : "local") +
          "-" +
          s +
          ".png",
      });
    if (id !== 236 && await bt("Expand sidebar").count()) {
      await bt("Expand sidebar").click();
      await wait(700);
    }
    await shot("start");
    out.initial = await root.evaluate((n) => {
      let b = n.getBoundingClientRect();
      return [
        ...n.querySelectorAll(
          "button,textarea,input,[role=switch],[role=combobox]",
        ),
      ]
        .map((e) => {
          let r = e.getBoundingClientRect(),
            hit = document.elementFromPoint(
              r.left + r.width / 2,
              r.top + r.height / 2,
            );
          return [
            (
              e.getAttribute("aria-label") ||
              e.getAttribute("placeholder") ||
              e.innerText ||
              ""
            ).replace(/\s+/g, " "),
            ...[r.x - b.x, r.y - b.y, r.width, r.height].map(
              (x) => +x.toFixed(2),
            ),
            e.contains(hit),
          ];
        })
        .filter((x) => x[1] < 170 && x[3] > 0 && x[4] > 0);
    });
    if (id === 226) out.graph = await root.evaluate((n) => {
      const b=n.getBoundingClientRect();
      return [...n.querySelectorAll('[role=listitem]')].map(e=>{
        const r=e.getBoundingClientRect();
        return [r.x-b.x,r.y-b.y,r.width,r.height].map(x=>+x.toFixed(2));
      });
    });
    for (let n of [
      "Q3 Campaign",
      "Q3 Campaign",
      "Options for Q3 Campaign",
      "Escape",
      "Options for Q3 launch messaging",
      "Escape",
      ...(id === 236 ? ["Open workspace", "Close workspace"] : []),
    ]) {
      if (n === "Escape") await press(n);
      else {
        if (n.startsWith("Options")) await bt(n.slice(12)).hover();
        await bt(n).click();
      }
      await wait(530);
      out.events.push([
        n,
        await root.evaluate((el) => {
          let name = (e) =>
            (e?.getAttribute("aria-label") || e?.innerText || "")
              .replace(/\s+/g, " ")
              .trim();
          return {
            focus: el.contains(document.activeElement)
              ? name(document.activeElement)
              : null,
            opts: [...el.querySelectorAll("[role^=menuitem]")]
              .filter(
                (e) =>
                  e.getBoundingClientRect().width > 0 &&
                  getComputedStyle(e).visibility !== "hidden",
              )
              .map(name),
            project: [...el.querySelectorAll("button")]
              .find((e) => name(e) === "Q3 Campaign")
              ?.getAttribute("aria-expanded"),
            tabs: [...el.querySelectorAll("[role=tab]")]
              .filter(
                (e) =>
                  e.getBoundingClientRect().width > 0 &&
                  e.getBoundingClientRect().left <
                  el.getBoundingClientRect().right,
              )
              .map(name),
          };
        }),
      ]);
    }
    out.menus = [];
    for (let [label, sub] of [
      ["Q3 Campaign", "Section"],
      ["Q3 launch messaging", "Section"],
      ["Q3 launch messaging", "Project"],
      ["Q3 launch messaging", "Copy"],
    ]) {
      await bt(label).hover();
      await bt("Options for " + label).click();
      await wait(400);
      await role("menuitem", sub).hover();
      await wait(520);
      out.menus.push([
        label,
        sub,
        await root.evaluate((n) => {
          let b = n.getBoundingClientRect();
          return [...n.querySelectorAll("[role^=menuitem]")]
            .filter(
              (e) =>
                e.getBoundingClientRect().width > 0 &&
                getComputedStyle(e).visibility !== "hidden",
            )
            .map((e) => {
              let r = e.getBoundingClientRect();
              return [
                (e.getAttribute("aria-label") || e.innerText).replace(
                  /\s+/g,
                  " ",
                ),
                ...[r.x - b.x, r.y - b.y, r.width, r.height].map(
                  (x) => +x.toFixed(2),
                ),
              ];
            });
        }),
      ]);
      await press("Escape");
      await wait(350);
      if (await root.locator("[role=menu]:visible").count())
        await press("Escape");
      await wait(350);
    }
  } catch (e) {
    out.errors.push(e.message.slice(0, 200));
  } finally {
    await p.close();
  }
  return out;
}
module.exports = {run, viewport};
const assert = require("node:assert/strict");
if (require.main === module) (async () => {
  const b = await chromium.launch();
  try {
    const id = 236,
      [reference, local] = await Promise.all(
        [true, false].map((v) => run(b, id, v)),
      );
    const result = {
      date: new Date().toISOString(),
      viewport,
      browser: b.version(),
      reference,
      local,
    };
    fs.writeFileSync(
      "artifacts/home-rail.json",
      JSON.stringify(result, null, 2) + "\n",
    );
    for (const side of [reference, local]) {
      assert.deepEqual(side.errors, []);
      assert.equal(side.events.length, 8);
      assert.equal(side.menus.length, 4);
    }
    assert.deepEqual(reference.events, local.events);
    function compare(a, b) {
      assert.equal(a[0], b[0]);
      const delta = Math.max(
        ...a.slice(1, 5).map((v, i) => Math.abs(v - b[i + 1])),
      );
      assert.ok(delta <= 3, a[0] + " " + delta);
      assert.equal(a[5], b[5]);
      return delta;
    }
    const visible = reference.initial.filter((r) => r[5]);
    assert.equal(visible.length, 37);
    console.log(
      "Visible rail max",
      Math.max(
        ...visible.map((r) =>
          compare(
            r,
            local.initial.find((t) => t[0] === r[0]),
          ),
        ),
      ),
    );
    for (const [j, [target, name, rows]] of reference.menus.entries()) {
      const [btn, item, observed] = local.menus[j];
      assert.equal(btn, target);
      assert.equal(name, item);
      assert.equal(rows.length, observed.length);
      console.log(
        target,
        name,
        rows.length,
        Math.max(...rows.map((r, k) => compare(r, observed[k]))),
      );
    }
  } finally {
    await b.close();
  }
})();
