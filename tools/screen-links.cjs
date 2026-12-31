// Exercise visible navigation buttons inside the rendered demos. Allow read-only preview loads only.
const { chromium } = require("playwright");
const fs = require("node:fs"),
  { resolve } = require("node:path"),
  { pathToFileURL } = require("node:url");
const catalog = require("../catalog.json");
const viewport = { width: 1440, height: 900 },
  remote = process.argv.includes("--reference");
const out = resolve("artifacts", process.env.RUN || "screen-links");
fs.mkdirSync(out, { recursive: true });
const ids = process.argv.slice(2).map(Number).filter(Number.isFinite);
const queue = ids.length
  ? ids
  : catalog
      .map((_, i) => i)
      .filter(
        (i) =>
          i >= 198 &&
          i <= 265 &&
          ![
            200, 201, 202, 218, 226, 227, 228, 229, 230, 232, 233, 234, 235,
            236, 237, 243, 248, 249, 250, 251,
          ].includes(i),
      );
function nav(root) {
  const f = root.getBoundingClientRect();
  return [...root.querySelectorAll("button")].flatMap((n) => {
    const r = n.getBoundingClientRect(),
      name = (n.getAttribute("aria-label") || n.innerText)
        .replace(/\s+/g, " ")
        .trim();
    if (
      r.x - f.x < 0 ||
      r.x - f.x > 15 ||
      r.y - f.y < 52 ||
      r.y - f.y > 409 ||
      r.width < 135 ||
      !name
    )
      return [];
    return [
      {
        name,
        box: [r.left - f.left, r.top - f.top, r.width, r.height].map(
          (v) => +v.toFixed(2),
        ),
        hit: n.contains(
          document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2),
        ),
        active: n.getAttribute("aria-current"),
        disabled: n.disabled,
      },
    ];
  });
}
async function worker(b) {
  const ctx = await b.newContext({
    viewport,
    deviceScaleFactor: 1,
    timezoneId: "Asia/Seoul",
    locale: "en-US",
    serviceWorkers: "block",
    acceptDownloads: false,
  });
  const p = await ctx.newPage();
  p.setDefaultTimeout(2900);
  let errors = [];
  p.on("pageerror", (e) => errors.push(e.message.slice(0, 140)));
  await p.route(/^https?:/, (r) => {
    const q = r.request(),
      u = new URL(q.url());
    return remote &&
      q.method() === "GET" &&
      u.origin === "https://www.affectui.com" &&
      (!q.isNavigationRequest() || u.pathname.startsWith("/screens/"))
      ? r.continue()
      : r.abort();
  });
  const root = p.locator(
      remote ? ".doc__section--preview .stage" : ".detail .stage",
    ),
    wait = (n) => p.waitForTimeout(n);
  while (queue.length) {
    const id = queue.shift(),
      { doc, key } = catalog[id];
    errors = [];
    const log = {
      id,
      key,
      doc,
      viewport,
      time: new Date().toISOString(),
      browser: b.version(),
      errors,
    };
    const source = remote
      ? doc
      : pathToFileURL(resolve(process.env.GALLERY || "index.html")).href +
        "#" +
        key;
    const visit = async () => {
      await p.goto("about:blank");
      await p.goto(source, { waitUntil: "domcontentloaded", timeout: 22000 });
      await root
        .locator("button")
        .first()
        .waitFor({ state: "attached", timeout: 10000 });
      await root.evaluate(async (e) => {
        e.scrollIntoView({ block: "center", behavior: "instant" });
        await document.fonts.ready;
      });
      const c = p.getByRole("button", { name: "Decline", exact: true }).first();
      if (remote && (await c.isVisible())) await c.click();
      await wait(720);
    };
    const current = () =>
      remote
        ? new URL(p.url()).pathname.split("/").pop()
        : new URL(p.url()).hash.slice(1);
    try {
      await visit();
      log.navigation = await root.evaluate(nav);
      if (!log.navigation.length) {
        await wait(700);
        log.navigation = await root.evaluate(nav);
      }
      if (!log.navigation.length) errors.push("No controls");
      for (let row of log.navigation) {
        if (!row.hit || row.disabled) continue;
        try {
          if (current() !== key) await visit();
          const btn = root
            .getByRole("button", { name: row.name, exact: true })
            .first();
          const before = await root.innerText();
          await btn.hover();
          await wait(145);
          await p.mouse.move(1400, 400);
          await wait(145);
          await btn.click();
          await wait(remote ? 570 : 310);
          row.destination = current();
          if (row.destination === key)
            row.changed = (await root.innerText()) !== before;
        } catch (e) {
          errors.push(row.name + ": " + e.message.split("\n")[0]);
        }
      }
    } catch (e) {
      errors.push(e.message.split("\n")[0]);
    }
    fs.writeFileSync(
      resolve(out, id + (remote ? "-ref" : "-local") + ".json"),
      JSON.stringify(log) + "\n",
    );
    console.log(id, log.navigation?.length, errors);
    if (errors.length) process.exitCode = 1;
  }
  await ctx.close();
}
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROME_BIN || undefined,
  });
  try {
    await Promise.all(
      Array.from(
        { length: Math.min(queue.length, Number(process.env.WORKERS || 3)) },
        () => worker(b),
      ),
    );
  } finally {
    await b.close();
  }
})();
