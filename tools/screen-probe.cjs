const { chromium } = require("playwright"),
  fs = require("node:fs"),
  { pathToFileURL } = require("node:url"),
  { resolve } = require("node:path"),
  c = require("../catalog.json");
async function probe(browser, id, steps, remote, folder) {
  const root = resolve("artifacts", folder);
  fs.mkdirSync(root, { recursive: true });
  const p = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    serviceWorkers: "block",
    acceptDownloads: false,
    locale: "en-US",
    timezoneId: "Asia/Seoul",
  });
  let doc = c[id].doc,
    out = {
      id,
      time: new Date().toISOString(),
      browser: browser.version(),
      doc,
      errors: [],
      steps: [],
    };
  const file = root + "/" + id + (remote ? "-ref" : "-local");
  try {
    p.setDefaultTimeout(3000);
    await p.route(/^https?:/, (r) =>
      remote &&
      r.request().method() === "GET" &&
      new URL(r.request().url()).origin === new URL(doc).origin
        ? r.continue()
        : r.abort(),
    );
    p.on("pageerror", (e) => out.errors.push(e.message.slice(0, 150)));
    await p.goto(
      remote
        ? doc
        : pathToFileURL(resolve(process.env.GALLERY || "index.html")).href +
            "#" +
            c[id].key,
      { waitUntil: "domcontentloaded", timeout: 25000 },
    );
    const el = p.locator(
        remote ? ".doc__section--preview .stage" : ".detail .stage",
      ),
      wait = (n) => p.waitForTimeout(n),
      by = (role, name) =>
        el.getByRole(role, { name, exact: typeof name === "string" }).first(),
      btn = (n) => by("button", n);
    await el
      .locator("button,[role=group],[role=status],:scope > *")
      .first()
      .waitFor({ state: "attached" });
    await el.evaluate(async (e) => {
      await document.fonts.ready;
      e.scrollIntoView({ block: "center", behavior: "instant" });
    });
    async function snap(label, ms = 550, shot = false) {
      await wait(ms);
      await el.evaluate((e) =>
        e.scrollIntoView({ block: "center", behavior: "instant" }),
      );
      const res = await el.evaluate((e) => {
        const b = e.getBoundingClientRect(),
          label = (n) =>
            (
              n?.getAttribute("aria-label") ||
              n?.getAttribute("placeholder") ||
              n?.innerText ||
              ""
            )
              .trim()
              .replace(/\s+/g, " ");
        const items = [
          ...e.querySelectorAll(
            "button,input,textarea,select,[role]:not([role=group],[role=presentation],[role=tabpanel],[role=tablist],[role=status],[role=dialog],[role=img],[role=list],[role=menu],[role=none])",
          ),
        ].flatMap((n) => {
          let r = n.getBoundingClientRect(),
            x = r.x - b.x,
            y = r.y - b.y;
          if (
            !r.width ||
            !r.height ||
            x < 170 ||
            getComputedStyle(n).visibility === "hidden"
          )
            return [];
          return [
            [
              label(n).slice(0, 165),
              n.getAttribute("role") || n.tagName,
              n.getAttribute("aria-selected") ||
                n.getAttribute("aria-current") ||
                n.getAttribute("aria-expanded") ||
                n.getAttribute("aria-pressed") ||
                n.getAttribute("aria-valuenow") ||
                n.getAttribute("aria-checked"),
              !!n.disabled,
              n.contains(
                document.elementFromPoint(
                  r.x + r.width / 2,
                  r.y + r.height / 2,
                ),
              ),
              ...[x, y, r.width, r.height].map((v) => +v.toFixed(2)),
            ],
          ];
        });
        return {
          items,
          focus: e.contains(document.activeElement)
            ? label(document.activeElement).slice(0, 120)
            : "",
          text: e.innerText,
          effects: [
            ...new Set(
              e
                .getAnimations({ subtree: true })
                .map((a) =>
                  [
                    a.animationName || a.transitionProperty,
                    a.effect.getTiming().duration,
                  ].join("/"),
                ),
            ),
          ],
        };
      });
      out.steps.push({ label, ...res });
      fs.writeFileSync(file + ".json", JSON.stringify(out));
      if (shot) await el.screenshot({ path: file + "-" + label + ".png" });
    }
    const press = async (k) => {
        await p.keyboard.press(k);
        await snap(k);
      },
      click = async (name, target = btn(name)) => {
        await target.hover();
        await wait(120);
        await p.mouse.move(1400, 800);
        await wait(160);
        await target.click();
        await snap(name);
      };
    await snap("initial", 750, true);
    await steps({ p, el, wait, by, btn, snap, click, press, out });
  } catch (e) {
    out.errors.push(e.message.slice(0, 240));
  } finally {
    await p.close();
    fs.writeFileSync(file + ".json", JSON.stringify(out));
    console.log(id, out.steps.length, out.errors);
  }
}
module.exports = async (funcs, folder, remote = true) => {
  const b = await chromium.launch();
  try {
    await Promise.all(
      Object.entries(funcs).map(([i, fn]) =>
        probe(b, Number(i), fn, remote, folder),
      ),
    );
  } finally {
    await b.close();
  }
};
