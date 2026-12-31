// Read the rendered previews; disconnect the context before interacting with either page.
const { chromium } = require("playwright");
const { pathToFileURL } = require("node:url");
const fs = require("node:fs");
const { resolve } = require("node:path");
const catalog = require("../catalog.json");
const viewport = { width: 1440, height: 900 };
const out = resolve("artifacts", process.env.RUN || "rail-screens");
const args = process.argv.slice(2).map(Number);
const queue = args.length
  ? args
  : catalog
      .map((_, i) => i)
      .filter((i) => i >= 197 && i !== 201 && (i < 248 || i > 251));
fs.mkdirSync(out, { recursive: true });
function snapshot(el, kind) {
  const f = el.getBoundingClientRect();
  const id = (e) =>
    (
      e?.getAttribute("aria-label") ||
      e?.innerText ||
      e?.getAttribute("placeholder") ||
      ""
    )
      .trim()
      .replace(/\s+/g, " ")
      .slice(0, 75);
  const selector =
    kind === "search"
      ? "[role=option]"
      : kind === "menu"
        ? "[role^=menuitem]"
        : "button,[role=separator]";
  const items = [];
  for (const e of el.querySelectorAll(selector)) {
    if (
      kind === "search" &&
      !e.closest("[role=listbox]")?.querySelector("[role=option]")
    )
      continue;
    const r = e.getBoundingClientRect();
    if (!r.width || !r.height || getComputedStyle(e).visibility === "hidden")
      continue;
    const name = id(e);
    if (
      kind === "rail" &&
      ![
        "Back to app",
        "affectui",
        "Collapse sidebar",
        "Expand sidebar",
        "Search… ⌘K",
        "AM Alex Morgan",
        "Resize sidebar",
        "New chat",
        "Folders",
        "Integrations",
        "Profile",
        "Preferences",
        "Notifications",
        "Privacy",
        "General",
        "Members",
        "Models",
        "Security",
        "Billing",
      ].includes(name)
    )
      continue;
    const x = r.x + r.width / 2,
      y = r.y + r.height / 2;
    items.push([
      name,
      ...[r.left - f.left, r.top - f.top, r.width, r.height].map(
        (v) => +v.toFixed(2),
      ),
      e.contains(document.elementFromPoint(x, y)),
    ]);
  }
  return {
    items,
    focus: el.contains(document.activeElement)
      ? id(document.activeElement)
      : null,
  };
}
async function run(ctx, p, t, remote) {
  const a = { errors: [] };
  const error = (e) => a.errors.push(e.message);
  p.on("pageerror", error);
  p.setDefaultTimeout(2800);
  try {
    let root;
    const button = (name) =>
      root.getByRole("button", { name, exact: true }).first();
    const wait = (ms) => p.waitForTimeout(ms);
    async function visit() {
      await ctx.setOffline(false);
      await p.goto("about:blank");
      await p.goto(
        remote
          ? t.doc
          : pathToFileURL(resolve(process.env.GALLERY || "index.html")).href +
              "#" +
              t.key,
        { waitUntil: "domcontentloaded", timeout: 25000 },
      );
      root = p.locator(
        remote
          ? ".doc__section--preview .stage"
          : '.detail [data-demo="' + t.key + '"]',
      );

      await root
        .locator("button")
        .first()
        .waitFor({ state: "attached", timeout: 10000 });
      await root.evaluate(async (e) => {
        e.scrollIntoView({ block: "center", behavior: "instant" });
        await document.fonts.ready;
      });
      await wait(650);
      const decline = p
        .getByRole("button", { name: "Decline", exact: true })
        .first();
      if (remote && (await decline.isVisible())) await decline.click();
      await ctx.setOffline(true);
    }
    await visit();
    const key = async (k) => {
      await p.keyboard.press(k);
      await wait(260);
    };
    const snap = (kind = "rail") => root.evaluate(snapshot, kind);
    async function expand() {
      if (await button("Expand sidebar").isVisible()) {
        await button("Expand sidebar").click();
        await wait(520);
      }
    }
    await expand();
    a.start = await snap();
    try {
      await button("Collapse sidebar").click();
      await wait(520);
      a.fold = await snap();
      a.fold.items = a.fold.items.filter((t) => t[0] === "Expand sidebar");
      await button("Expand sidebar").click();
      await wait(520);
      a.return = await snap();
    } catch (e) {
      a.errors.push("Collapse: " + e.message.split("\n")[0]);
    }
    await visit();
    await expand();
    for (const [name, sub] of [
      ["AM Alex Morgan", "Language"],
      ["affectui", "Switch workspace"],
    ]) {
      if (name === "affectui" && t.key.startsWith("settings-")) continue;
      try {
        await button(name).click();
        await wait(310);
        a[name] = await snap("menu");
        const child = root
          .getByRole("menuitem", { name: sub, exact: true })
          .first();
        await child.hover();
        await wait(430);
        a[sub] = await snap("menu");
        await p.mouse.move(2, 2);
        if (a[sub].items.length > a[name].items.length) await key("Escape");
        if ((await snap("menu")).items.length) await key("Escape");
        a[name + "Return"] = (await snap()).focus;
      } catch (e) {
        a.errors.push(name + ": " + e.message.split("\n")[0]);
      }
    }
    try {
      await visit();
      await expand();
      await button(/^Search…/).click();
      await wait(350);
      const list = root
        .locator("[role=listbox]")
        .filter({ hasText: "Write an email" })
        .first();
      a.search = await snap("search");
      const options = await list.evaluate((e) =>
        [...e.querySelectorAll("[role=option]")].map((n) =>
          n.innerText.trim().replace(/\s+/g, " ").slice(0, 75),
        ),
      );
      a.search.items = a.search.items.filter((t) => options.includes(t[0]));
      await key("ArrowDown");
      a.selected = await list
        .locator("[role=option][aria-selected=true]")
        .allInnerTexts();
      await key("Escape");
      a.searchReturn = (await snap()).focus;
      await wait(400);
    } catch (e) {
      a.errors.push("Search: " + e.message.split("\n")[0]);
    }
  } catch (e) {
    a.errors.push(e.message.split("\n")[0]);
  } finally {
    p.off("pageerror", error);
    await p.goto("about:blank");
    await ctx.setOffline(false);
  }
  return a;
}
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROME_BIN || undefined,
  });
  try {
    await Promise.all(
      Array.from(
        { length: Math.min(queue.length, Number(process.env.WORKERS || 3)) },
        async () => {
          const pages = await Promise.all(
            [true, false].map(async (remote) => {
              const ctx = await b.newContext({
                viewport,
                locale: "en-US",
                timezoneId: "Asia/Seoul",
                deviceScaleFactor: 1,
                serviceWorkers: "block",
                acceptDownloads: false,
              });
              const p = await ctx.newPage();
              if (!remote) await p.route(/^https?:/, (r) => r.abort());
              return [ctx, p, remote];
            }),
          );
          while (queue.length) {
            const id = queue.shift(),
              t = catalog[id],
              time = new Date().toISOString();
            const [ref, local] = await Promise.all(
              pages.map(([ctx, p, remote]) => run(ctx, p, t, remote)),
            );
            const result = {
              id,
              key: t.key,
              doc: t.doc,
              time,
              browser: b.version(),
              viewport,
              ref,
              local,
            };
            fs.writeFileSync(
              resolve(out, id + ".json"),
              JSON.stringify(result) + "\n",
            );
            console.log(id, ref.errors, local.errors);
            if (ref.errors.length || local.errors.length) process.exitCode = 1;
          }
        },
      ),
    );
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
