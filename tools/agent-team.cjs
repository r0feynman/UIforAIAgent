const { chromium } = require("playwright"),
  fs = require("node:fs"),
  { pathToFileURL } = require("node:url");
const { resolve } = require("node:path"),
  { key, doc } = require("../catalog.json")[225];
const dir = resolve("artifacts", process.env.RUN || "team");
fs.mkdirSync(dir, { recursive: true });
function read(e) {
  const frame = e.getBoundingClientRect(),
    all = (s) => [...e.querySelectorAll(s)],
    name = (n) =>
      (
        n?.getAttribute("aria-label") ||
        n?.getAttribute("placeholder") ||
        n?.innerText ||
        ""
      )
        .replace(/\s+/g, " ")
        .trim();
  const rows = all(
    "button,[role=radio],[role=tab],input,textarea,[role=separator]",
  ).flatMap((n) => {
    let r = n.getBoundingClientRect(),
      x = r.x - frame.x,
      y = r.y - frame.y;
    if (
      !r.width ||
      !r.height ||
      x < 164 ||
      getComputedStyle(n).visibility === "hidden"
    )
      return [];
    return [
      [
        name(n).split(", ")[0],
        n.getAttribute("aria-checked") ||
          n.getAttribute("aria-selected") ||
          n.getAttribute("aria-valuenow") ||
          n.getAttribute("aria-current"),
        !!n.disabled,
        n.value || "",
        n.contains(
          document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2),
        ),
        ...[x, y, r.width, r.height].map((v) => +v.toFixed(2)),
      ],
    ];
  });
  return {
    rows,
    focus: e.contains(document.activeElement)
      ? name(document.activeElement).split(", ")[0]
      : null,
    modal: all("[role=dialog]").some(
      (n) => n.getBoundingClientRect().width > 0,
    ),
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
}
async function run(b, remote) {
  const page = await b.newPage({
    viewport: { width: 1440, height: 900 },
    locale: "en-US",
    timezoneId: "Asia/Seoul",
    serviceWorkers: "block",
    acceptDownloads: false,
  });
  const data = {
      time: new Date().toISOString(),
      browser: b.version(),
      steps: {},
      errors: [],
    },
    side = remote ? "ref" : "local";
  page.setDefaultTimeout(3200);
  await page.route(/^https?:/, (r) =>
    remote &&
    r.request().method() === "GET" &&
    new URL(r.request().url()).origin === new URL(doc).origin
      ? r.continue()
      : r.abort(),
  );
  page.on("pageerror", (e) => data.errors.push(e.message));
  const root = page.locator(
      remote ? ".doc__section--preview .stage" : ".detail .stage",
    ),
    role = (type, name) =>
      root.getByRole(type, { name, exact: typeof name === "string" }).first(),
    button = (name) => role("button", name);
  const wait = (ms) => page.waitForTimeout(ms),
    snap = async (label, ms = 500) => {
      await wait(ms);
      await root.evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" }));
      data.steps[label] = await root.evaluate(read);
    };
  async function click(label, target = button(label)) {
    await target.hover();
    await wait(150);
    await page.mouse.move(1400, 400);
    await wait(150);
    await target.click();
    await snap(label);
  }
  const press = async (k) => {
    await page.keyboard.press(k);
    await snap(k);
  };
  const shot = (label) =>
    root.screenshot({ path: resolve(dir, side + "-" + label + ".png") });
  try {
    await page.goto(
      remote
        ? doc
        : pathToFileURL(resolve(process.env.GALLERY || "index.html")).href +
            "#" +
            key,
      { waitUntil: "domcontentloaded", timeout: 22000 },
    );
    await button("New agent").waitFor({ timeout: 9500 });
    const c = page
      .getByRole("button", { name: "Decline", exact: true })
      .first();
    if (remote && (await c.isVisible())) await c.click();
    await root.evaluate(async (e) => {
      e.scrollIntoView({ block: "center", behavior: "instant" });
      await document.fonts.ready;
    });
    await snap("initial", 900);
    for (let label of ["Working", "Idle", "Paused", "All agents"])
      await click(label, role("tab", new RegExp("^" + label)));
    await press("ArrowRight");
    await press("ArrowLeft");
    await click("List", role("radio", "List"));
    await shot("list");
    await click("Grid", role("radio", "Grid"));
    for (let label of [
      "Reviewer",
      "Writer",
      "Ops",
      "Researcher",
      "Support",
      "Builder",
    ])
      await click(label, button(new RegExp("^" + label + ",")));
    await click("Show all");
    await click("Pause");
    await click("Resume");
    const sep = role("separator", "Resize agent");
    await sep.focus();
    await page.keyboard.press("ArrowRight");
    await snap("resizeRight");
    await press("Home");
    await press("End");
    await shot("end");
    await sep.dblclick();
    await snap("reset");
    const rect = await sep.boundingBox(),
      x = rect.x + rect.width / 2,
      y = rect.y + rect.height / 2;
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + 22, y, { steps: 6 });
    await page.mouse.up();
    await snap("drag");
    await sep.dblclick();
    await snap("resetAfterDrag");
    await click("Close agent");
    await click("open", button(/^Open agent/));
  } catch (e) {
    data.errors.push(e.message.slice(0, 210));
  }
  try {
    await click("New agent");
    await shot("form");
    await press("Escape");
    await click("reopen", button("New agent"));
    const form = root.getByRole("dialog");
    await form.locator("input").first().fill("Scout");
    await snap("name");
    await form.locator("textarea").first().fill("Summarize the team notes");
    await snap("job");
    await form.locator("input").first().focus();
    await press("Enter");
    for (let j of [0, 1]) {
      let group = form.getByRole("radiogroup").nth(j);
      await group.getByRole("radio").last().click();
      await snap("choice" + j);
    }
    await click("Create agent");
    await shot("created");
  } catch (e) {
    data.errors.push(e.message.slice(0, 210));
  }
  fs.writeFileSync(resolve(dir, side + ".json"), JSON.stringify(data));
  console.log(side, Object.keys(data.steps).length, data.errors);
  if (data.errors.length) process.exitCode = 1;
  await page.close();
}
(async () => {
  let b = await chromium.launch();
  try {
    await Promise.all([true, false].map((remote) => run(b, remote)));
  } finally {
    await b.close();
  }
})();
