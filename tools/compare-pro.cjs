// Measure public previews, without navigating links or sending form data.
// Each run records a single starting state. It never assigns grades.
const sample = require("./pro-gesture.cjs");
const { chromium } = require("playwright");
const { PNG } = require("pngjs");
const fs = require("node:fs");
const { resolve } = require("node:path");
const { pathToFileURL } = require("node:url");
const { execFileSync } = require("node:child_process");
const catalog = require("../catalog.json");
const local = pathToFileURL(resolve(process.env.GALLERY || "index.html")).href;
const commit = execFileSync("git", ["rev-parse", "HEAD"], {
  encoding: "utf8",
}).trim();
const ids = process.argv.slice(2).map(Number);
const order = ["screens", "components", "blocks", "illustrations", "motion"];
const queue = catalog
  .map((item, id) => ({ ...item, id }))
  .filter((t) => !ids.length || ids.includes(t.id))
  .sort((a, b) => order.indexOf(a.cat) - order.indexOf(b.cat));
const viewport = {
  width: Number(process.env.WIDTH || 1440),
  height: Number(process.env.HEIGHT || 900),
};
const dir = resolve("artifacts", process.env.RUN || "comparison");
fs.mkdirSync(dir, { recursive: true });
function inspect(root) {
  const rect = root.getBoundingClientRect(),
    round = (n) => Math.round(n * 100) / 100;
  const name = (e) =>
    (
      e.getAttribute("aria-label") ||
      e.getAttribute("placeholder") ||
      e.innerText ||
      e.title ||
      ""
    )
      .trim()
      .replace(/\s+/g, " ")
      .slice(0, 100);
  const controls = [];
  for (const e of root.querySelectorAll("*")) {
    if (
      !e.matches(
        "button,a[href],input,textarea,select,[role],[tabindex],[contenteditable=true]",
      ) &&
      !(
        getComputedStyle(e).cursor === "pointer" &&
        getComputedStyle(e.parentElement).cursor !== "pointer"
      )
    )
      continue;
    const b = e.getBoundingClientRect(),
      x = b.left + b.width / 2,
      y = b.top + b.height / 2;
    if (!b.width || !b.height || getComputedStyle(e).visibility === "hidden")
      continue;
    const hit = document.elementFromPoint(x, y);
    controls.push({
      name: name(e),
      role: e.getAttribute("role") || e.tagName,
      box: [b.left - rect.left, b.top - rect.top, b.width, b.height].map(round),
      hit: hit ? e.contains(hit) : null,
      disabled: !!e.disabled,
    });
  }
  return {
    size: [round(rect.width), round(rect.height)],
    text: root.innerText.replace(/\s+/g, " ").trim().slice(0, 4000),
    controls,
    animations: root
      .getAnimations({ subtree: true })
      .map((a) => [
        a.animationName || a.transitionProperty || "web",
        a.effect?.getTiming().duration,
        a.effect?.getTiming().delay,
      ]),
    error: Array.from(root.querySelectorAll("span[data-error]")).some(
      (node) => node.textContent.trim() === "예시를 불러오지 못했습니다",
    ),
  };
}
async function capture(p, t, official) {
  const errors = [],
    listener = (e) => errors.push(e.message);
  p.on("pageerror", listener);
  try {
    await p.goto("about:blank");
    const res = await p.goto(official ? t.doc : local + "#" + t.key, {
      waitUntil: "domcontentloaded",
      timeout: 30000,
    });
    if (
      official &&
      (!res.ok() || new URL(p.url()).pathname !== new URL(t.doc).pathname)
    )
      throw Error("Unexpected URL/status " + p.url() + " " + res.status());
    const root = p.locator(
      official
        ? ".doc__section--preview .stage"
        : '.detail .stage[data-demo="' + t.key + '"]',
    );
    await root
      .locator(official ? ":scope > *" : ".xu > *")
      .first()
      .waitFor({ state: "visible", timeout: 12000 });
    await root.evaluate(async (e) => {
      e.scrollIntoView({ block: "center", behavior: "instant" });
      await document.fonts.ready;
    });
    if ([169,170,174].includes(t.id) && process.env.MATCH_TIMELINES === "1") {
      // Sample a common stage of each live timeline. The clocks keep running.
      await root.evaluate(async (stage,id) => {
        const start=performance.now()
        for (;;) {
          const label=stage.querySelector(id===169 ? '[role=rowgroup] [role=row]:last-child' : '[role=treeitem]')?.getAttribute('aria-label') || ''
          if (id===169 ? /Running, 7\.[5-9]s$/.test(label)
              : id===170 ? /Running, [56]\.\ds/.test(label)
              : /10:0[0-9]/.test(stage.innerText)) break
          if(performance.now()-start>4000)throw Error('Timeline sample missed for '+id)
          await new Promise(requestAnimationFrame)
        }
      },t.id);
    } else if (t.id === 92 && process.env.MATCH_RUN_COST === "1") {
      // Only compare geometry when both previews show the same elapsed time.
      await p.waitForFunction(
        (stage) => stage.querySelector('[role="treeitem"]')?.getAttribute("aria-label")?.endsWith(", 1.4s"),
        await root.elementHandle(),
        { timeout: 22000 },
      );
    } else if (t.id === 109 && process.env.MATCH_FEEDBACK === "1") {
      // The public preview can briefly show the preceding loop before learning starts.
      await p.waitForTimeout(750);
      await root.getByRole("status").filter({hasText:/^2 rules kept$/}).first().waitFor({state:"attached", timeout:22000});
    } else if (t.id === 116 && process.env.MATCH_SUGGESTION === "1") {
      await p.waitForTimeout(750);
      await root.getByRole("group", {name: "Review suggestion"}).waitFor({state:"visible", timeout:5000});
      await p.waitForTimeout(180);
    } else if (t.id === 160 && process.env.SETTLED_SOURCES === "1") {
      // Let the staggered source chips finish entering before measuring the last chip.
      await p.waitForTimeout(1350);
    } else if (t.id === 153 && process.env.MANUAL_WEEK === "1") {
      // Compare stationary queue slots separately from the moving overlay.
      await root.getByRole("radio", { name:"Manual" }).click();
      await p.waitForTimeout(750);
    } else await p.waitForTimeout(750);
    // The documentation may move the preview as fonts and content settle.
    // Recenter the page without moving any scrollable area inside the demo.
    await root.evaluate((e) => {
      const box = e.getBoundingClientRect();
      if (box.height <= innerHeight && (box.top < 0 || box.bottom > innerHeight))
        window.scrollBy({top: box.top + (box.height - innerHeight) / 2, behavior:"instant"});
    });
    const data = await root.evaluate(inspect);
    const image = await root.screenshot({ timeout: 8000 });
    fs.writeFileSync(
      resolve(dir, t.id + (official ? "-public" : "-local") + ".png"),
      image,
    );
    return { data: { ...data, errors }, image };
  } finally {
    p.off("pageerror", listener);
  }
}
function difference(a, b) {
  const x = PNG.sync.read(a),
    y = PNG.sync.read(b);
  // No scaling. Compare top-left aligned crops and count uncovered area as different.
  const w = Math.min(x.width, y.width),
    h = Math.min(x.height, y.height);
  const area = x.width * x.height + y.width * y.height - w * h;
  let n = area - w * h;
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      const p = (j * x.width + i) * 4,
        q = (j * y.width + i) * 4;
      if ([0, 1, 2].some((k) => Math.abs(x.data[p + k] - y.data[q + k]) > 8))
        n++;
    }
  return Math.round((10000 * n) / area) / 100;
}
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROME_BIN || undefined,
  });
  const contextOptions = {
    viewport,
    locale: "en-US",
    timezoneId: "Asia/Seoul",
    deviceScaleFactor: 1,
    reducedMotion: "no-preference",
    colorScheme: "light",
    serviceWorkers: "block",
    acceptDownloads: false,
  };
  let failed = 0,
    done = 0;
  try {
    await Promise.all(
      Array.from(
        { length: Math.min(queue.length, Number(process.env.WORKERS || 3)) },
        async () => {
          const ctx = await b.newContext(contextOptions);
          const pub = await ctx.newPage(),
            demo = await ctx.newPage();
          await demo.route(/^https?:/, (r) => r.abort());
          while (queue.length) {
            const t = queue.shift();
            const row = {
              id: t.id,
              key: t.key,
              url: t.doc,
              commit,
              viewport,
              browser: b.version(),
              time: new Date().toISOString(),
            };
            try {
              const [a, l] = await Promise.allSettled([
                capture(pub, t, true),
                capture(demo, t, false),
              ]);
              if (a.status === "rejected") throw a.reason;
              if (l.status === "rejected") throw l.reason;
              row.public = a.value.data;
              row.local = l.value.data;
              row.pixelDifference = difference(a.value.image, l.value.image);
              if (process.env.GESTURES === "1") {
                await ctx.setOffline(true);
                try {
                  row.sample = await sample(pub, demo, row);
                } catch (e) {
                  row.sample = { failure: e.message.slice(0, 180) };
                } finally {
                  await Promise.all([
                    pub.goto("about:blank"),
                    demo.goto("about:blank"),
                  ]);
                  await ctx.setOffline(false);
                }
              }
            } catch (e) {
              row.failure = e.message.slice(0, 300);
              failed++;
              console.error(t.id, row.failure);
            }
            fs.writeFileSync(
              resolve(dir, t.id + ".json"),
              JSON.stringify(row) + "\n",
            );
            if (++done % 10 === 0)
              console.log(done, "checked", failed, "failed");
          }
        },
      ),
    );
  } finally {
    await b.close();
  }
  console.log(done, "total", failed, "failed");
  if (failed) process.exitCode = 1;
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
