const { chromium } = require("playwright"),
  fs = require("node:fs"),
  { pathToFileURL } = require("node:url");
const viewport = { width: 1440, height: 900 },
  cases = {
    20: [
      ["#2400", "#2700", "#4360", "Approve", "#800", "#1950"],
      ["#9850", "Not now", "#2750"],
    ],
    21: [
      ["#2400", "#3700", "Review", "#1200"],
      ["focus:Claude Code", "!Tab", "!Tab", "!Shift+Tab"],
    ],
    22: [
      ["Pause", "Report lead", "!Tab", "!Shift+Tab", "!Escape", "Play", "#800"],
    ],
    23: [
      ["#2400", "focus:Read the brief", "!Enter", "#1600"],
      ["#4200", "hover:Read the brief", "Rewind", "#1650"],
    ],
    24: [["#750", "#3800", "#1800", "#1800"]],
    25: [
      [
        "card:Lead",
        "!ArrowDown",
        "!ArrowRight",
        "!End",
        "!Home",
        "!ArrowLeft",
        "!ArrowRight",
        "!Enter",
      ],
      [
        "Fix the checkout crash",
        "!ArrowDown",
        "!Enter",
        "Write the launch post",
        "!End",
        "!Enter",
        "card:Planner",
        "!Escape",
      ],
      ["card:Lead", "Pause", "Message", "!Escape", "!Escape"],
    ],
    26: [
      [
        "tab:Table",
        "!ArrowLeft",
        "!End",
        "!Home",
        "Follow Planner",
        "!Escape",
        "tab:Doc",
      ],
      ["Comment from Coder", "Resolve", "#2900", "Accept all"],
    ],
  };
async function run(b, id, k, local) {
  const item = require("../catalog.json")[id],
    p = await b.newPage({
      viewport,
      acceptDownloads: false,
      serviceWorkers: "block",
    }),
    states = [],
    errors = [];
  p.setDefaultTimeout(4100);
  p.on("pageerror", (e) => errors.push(e.message));
  let action = "init";
  try {
    await p.route(/^https?:/, (r) =>
      !local &&
      r.request().method() === "GET" &&
      new URL(r.request().url()).origin === new URL(item.doc).origin
        ? r.continue()
        : r.abort(),
    );
    await p.goto(
      local
        ? pathToFileURL(process.cwd() + "/index.html").href + "#" + item.key
        : item.doc,
      { waitUntil: "domcontentloaded", timeout: 25000 },
    );
    if (!local)
      p.getByRole("button", { name: "Decline", exact: true })
        .first()
        .click({ timeout: 1500 })
        .catch(() => {});
    const stage = p
      .locator(local ? ".detail .stage" : ".doc__section--preview .stage")
      .first();
    await stage
      .locator(local ? ".afStage" : ":scope > *")
      .first()
      .waitFor({ state: "visible" });
    await stage.evaluate(async (e) => {
      e.scrollIntoView({ block: "center", behavior: "instant" });
      await document.fonts.ready;
    });
    for (action of ["init", ...cases[id][k]]) {
      if (action === "init")
        await p.waitForTimeout(
          { 20: 1340, 21: 920, 22: 780, 23: 940, 24: 1410, 25: 760, 26: 710 }[
            id
          ],
        );
      else if (action.startsWith("#")) await p.waitForTimeout(+action.slice(1));
      else {
        if (action.startsWith("!")) await p.keyboard.press(action.slice(1));
        else if (action === "Rewind")
          await stage.locator("li button").first().click();
        else if (action.startsWith("tab:"))
          await stage
            .getByRole("tab", { name: action.slice(4), exact: true })
            .click();
        else if (action.includes(":")) {
          const [verb, label] = action.split(":");
          let target = stage
            .locator(
              '[aria-label^="' + label + (verb === "card" ? ":" : "") + '"]',
            )
            .first();
          await target[verb === "card" ? "click" : verb]();
        } else
          await stage
            .getByRole("button", { name: new RegExp("^" + action) })
            .first()
            .click();
        await p.waitForTimeout(185);
      }
      let snap = await stage.evaluate((el, action) => {
        const name = (n) =>
            (
              n?.getAttribute("aria-label") ||
              n?.placeholder ||
              n?.innerText ||
              n?.title ||
              ""
            )
              .trim()
              .replace(/\s+/g, " ")
              .slice(0, 100),
          a = document.activeElement,
          b = el.getBoundingClientRect(),
          r = (n) => +n.toFixed(2);
        const controls = Array.from(
          el.querySelectorAll("button,a,[role],[tabindex],input,textarea"),
        ).flatMap((n) => {
          let d = n.getBoundingClientRect();
          if (
            !d.width ||
            !d.height ||
            getComputedStyle(n).visibility === "hidden"
          )
            return [];
          const nameText = name(n);
          return [
            [
              nameText,
              n.getAttribute("role") || n.tagName,
              n.getAttribute("aria-selected") ??
                n.getAttribute("aria-pressed") ??
                n.getAttribute("aria-expanded") ??
                n.disabled ??
                null,
              ...[d.x - b.x, d.y - b.y, d.width, d.height].map(r),
            ],
          ];
        });
        return {
          action,
          size: [r(b.width), r(b.height)],
          focus: el.contains(a) ? name(a) : "",
          active: name(
            document.getElementById(a?.getAttribute("aria-activedescendant")),
          ),
          controls,
          text: el.innerText.trim().replace(/\s+/g, " ").slice(0, 1600),
        };
      }, action);
      states.push(snap);
    }
  } catch (e) {
    errors.push(action + " " + e.message.slice(0, 250));
  } finally {
    await p.close();
  }
  return { states, errors };
}
(async () => {
  let b = await chromium.launch({
    executablePath: process.env.CHROME_BIN || undefined,
  });
  try {
    fs.mkdirSync("artifacts", { recursive: true });
    for (let k of process.argv.slice(2).length
      ? process.argv.slice(2).map(Number)
      : [0, 1, 2])
      await Promise.all(
        Object.keys(cases)
          .filter(
            (id) =>
              cases[id][k] &&
              (!process.env.ONLY || process.env.ONLY.includes(id)),
          )
          .map(async (id) => {
            let [reference, local] = await Promise.all([
              run(b, +id, k, false),
              run(b, +id, k, true),
            ]);
            fs.writeFileSync(
              "artifacts/agents-first-" + id + "-" + k + ".json",
              JSON.stringify({
                id,
                k,
                viewport,
                doc: require("../catalog.json")[id].doc,
                browser: b.version(),
                date: new Date().toISOString(),
                reference,
                local,
              }) + "\n",
            );
            console.log(
              id,
              k,
              reference.states.length,
              local.states.length,
              reference.errors,
              local.errors,
            );
          }),
      );
  } finally {
    await b.close();
  }
})();
