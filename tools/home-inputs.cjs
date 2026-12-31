const { chromium } = require("playwright");
const { pathToFileURL } = require("node:url");
const fs = require("node:fs");
const { doc, key } = require("../catalog.json")[236];
const viewport = { width: 1440, height: 900 };
const options = [
  "Company knowledge",
  "Create document",
  "Create presentation",
  "Create table",
  "Generate image",
  "Deep research",
  "Visualize data",
];
async function run(b, local) {
  const p = await b.newPage({
    viewport,
    serviceWorkers: "block",
    acceptDownloads: false,
  });
  p.setDefaultTimeout(3500);
  const out = { errors: [], menus: [], actions: [] };
  p.on("pageerror", (e) => out.errors.push(e.message));
  const root = p
    .locator(local ? ".detail .stage" : ".doc__section--preview .stage")
    .first();
  const btn = (name) => root.getByRole("button", { name, exact: true }).last();
  const url = local
    ? pathToFileURL(process.cwd() + "/index.html").href + "#" + key
    : doc;
  const load = async () => {
    await p.goto("about:blank");
    await p.goto(url, { waitUntil: "domcontentloaded", timeout: 20000 });
    if (!local && out.actions.length === 0 && !out.menus.length)
      await p
        .getByRole("button", { name: "Decline", exact: true })
        .first()
        .click({ timeout: 1800 })
        .catch(() => {});
    await btn("Create table").waitFor();
    await root.evaluate(async (e) => {
      e.scrollIntoView({ block: "center", behavior: "instant" });
      await document.fonts.ready;
    });
    await p.waitForTimeout(650);
  };
  try {
    await p.route(/^https?:/, (r) => {
      const req = r.request(),
        u = new URL(req.url());
      return !local &&
        req.method() === "GET" &&
        u.origin === new URL(doc).origin &&
        ["document", "script", "stylesheet", "font", "image"].includes(
          req.resourceType(),
        )
        ? r.continue()
        : r.abort();
    });
    await load();
    out.initial = await root.evaluate((el) => {
      const b = el.getBoundingClientRect();
      return [...el.querySelectorAll("h2,h1,button,textarea")]
        .filter(
          (e) =>
            e.getBoundingClientRect().x - b.x > 200 &&
            e.getBoundingClientRect().width &&
            getComputedStyle(e).visibility === "visible",
        )
        .map((e) => {
          const r = e.getBoundingClientRect();
          return {
            name: e.getAttribute("aria-label") || e.innerText,
            box: [r.x - b.x, r.y - b.y, r.width, r.height].map(
              (v) => +v.toFixed(2),
            ),
            hit: e.contains(
              document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2),
            ),
          };
        });
    });
    for (const name of [
      "Add",
      "Request approval",
      "Auto",
      "Work in a folder",
      "Connect apps",
    ]) {
      const states = [];
      await btn(name).click();
      for (const k of ["open", "End", "Home", "ArrowDown", "Escape"]) {
        if (k !== "open") await p.keyboard.press(k);
        await p.waitForTimeout(k === "open" || k === "Escape" ? 360 : 130);
        states.push(
          await root.evaluate((el) => {
            const b = el.getBoundingClientRect();
            const norm = (e) =>
              (e?.getAttribute("aria-label") || e?.innerText || "")
                .trim()
                .replace(/\s+/g, " ")
                .slice(0, 56);
            const active = document.activeElement;
            const menu = [
              ...el.querySelectorAll("[role=menu],[role=listbox]"),
            ].find(
              (e) =>
                e.getBoundingClientRect().width &&
                getComputedStyle(e).visibility === "visible" &&
                !e.closest("[inert]"),
            );
            const r = menu?.getBoundingClientRect();
            return {
              focus: norm(active),
              active: norm(
                document.getElementById(
                  active?.getAttribute("aria-activedescendant"),
                ),
              ),
              items: menu
                ? [
                    ...menu.querySelectorAll(
                      "[role=menuitem],[role=option],[role=menuitemradio],[role=menuitemcheckbox]",
                    ),
                  ].map(norm)
                : [],
              box: r
                ? [r.x - b.x, r.y - b.y, r.width, r.height].map(
                    (v) => +v.toFixed(2),
                  )
                : null,
            };
          }),
        );
      }
      out.menus.push({ name, states });
    }
    for (const size of [
      { width: 1024, height: 768 },
      { width: 390, height: 844 },
    ]) {
      await p.setViewportSize(size);
      await root.evaluate((e) =>
        e.scrollIntoView({ block: "center", behavior: "instant" }),
      );
      await p.waitForTimeout(560);
      for (const name of ["Work in a folder", "Connect apps"]) {
        await btn(name).click();
        await p.waitForTimeout(390);
        const menu = root.getByRole("menu").first();
        const frame = await root.boundingBox(),
          box = await menu.boundingBox();
        const hits = await menu
          .getByRole("menuitemradio")
          .evaluateAll((nodes) =>
            nodes.map((e) => {
              const b = e.getBoundingClientRect();
              return e.contains(
                document.elementFromPoint(
                  b.x + b.width / 2,
                  b.y + b.height / 2,
                ),
              );
            }),
          );
        (out.responsive ??= []).push({
          name,
          size,
          box: [box.x - frame.x, box.y - frame.y, box.width, box.height].map(
            (v) => +v.toFixed(2),
          ),
          hits,
        });
        await p.keyboard.press("Escape");
        await p.waitForTimeout(260);
      }
    }
    await p.setViewportSize(viewport);
    if (process.argv.includes("--layout")) return out;
    await load();
    for (const name of options) {
      if (out.actions.length) await load();
      await btn(name).hover();
      await p.waitForTimeout(200);
      await btn(name).click();
      const stages = [];
      for (const delay of [470, 850, 1200, 3100]) {
        await p.waitForTimeout(delay);
        stages.push(
          await root.evaluate((el) => {
            let b = el.getBoundingClientRect();
            let buttons = [...el.querySelectorAll("button")].filter(
              (e) =>
                e.getBoundingClientRect().x - b.x > 220 &&
                e.getBoundingClientRect().width &&
                getComputedStyle(e).visibility === "visible",
            );
            let t = buttons.find((n) =>
              /Thinking|Worked for/.test(n.innerText),
            );
            return {
              progress: t?.innerText.trim().replace(/\s+/g, " "),
              expanded: t?.getAttribute("aria-expanded"),
              lines: t?.nextElementSibling?.innerText
                .trim()
                .split("\n")
                .slice(0, 4),
              bodyLength: el.innerText.split("Alex Morgan").at(-1).length,
            };
          }),
        );
      }
      const fold = root.getByRole("button", { name: /Worked for/ }).first();
      const toggled = [];
      if (await fold.count())
        for (let j = 0; j < 2; j++) {
          await fold.click();
          await p.waitForTimeout(340);
          toggled.push(await fold.getAttribute("aria-expanded"));
        }
      out.actions.push({ name, stages, toggled });
      console.log(
        local ? "local" : "public",
        name,
        stages.at(-1).progress,
        toggled,
      );
    }
  } catch (e) {
    out.errors.push(e.message.slice(0, 300));
  } finally {
    await p.close();
  }
  return out;
}
(async () => {
  let b = await chromium.launch({
    executablePath: process.env.CHROME_BIN || undefined,
  });
  try {
    const [reference, local] = await Promise.all([run(b, false), run(b, true)]);
    fs.mkdirSync("artifacts", { recursive: true });
    fs.writeFileSync(
      process.argv.includes("--layout")
        ? "artifacts/home-layout.json"
        : "artifacts/home-inputs.json",
      JSON.stringify(
        {
          doc,
          viewport,
          browser: b.version(),
          date: new Date().toISOString(),
          reference,
          local,
        },
        null,
        2,
      ) + "\n",
    );
    console.log(reference.errors, local.errors);
  } finally {
    await b.close();
  }
})();
