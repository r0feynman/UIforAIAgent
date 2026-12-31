const { chromium } = require("playwright"),
  fs = require("node:fs"),
  { pathToFileURL } = require("node:url");
const viewport = { width: 1440, height: 900 },
  cases = {
    0: [
      [
        "focus:Agents,",
        "!ArrowRight",
        "!End",
        "!Home",
        "!ArrowLeft",
        "!Escape",
      ],
      ["Next agent", "Next agent", "Previous agent"],
      ["focus:Show Meeting", "!Enter", "!ArrowRight", "!Escape"],
    ],
    2: [
      [
        "focus:Tool calls:",
        "!ArrowRight",
        "!ArrowDown",
        "!Home",
        "!End",
        "!Escape",
      ],
      ["focus:Tokens per run", "!ArrowLeft", "!Home", "!End", "!Escape"],
      ["focus:Latency by hour", "!ArrowRight", "!ArrowLeft", "!Escape"],
      [
        "focus:Move the window",
        "!ArrowLeft",
        "!ArrowRight",
        "!Tab",
        "!ArrowRight",
        "!Escape",
      ],
    ],
    3: [
      ["Filter", "!ArrowDown", "!End", "!Home", "!Escape"],
      ["fill:Stripe", "!Escape", "Billing", "Essentials"],
      ["Connect Notion", "#1700", "Disconnect Notion"],
      ["View all", "Communication", "Storage"],
    ],
    5: [
      ["Switch client", "!ArrowDown", "!End", "!Home", "!Escape"],
      ["tab:Context", "!ArrowRight", "!End", "!Home", "!Escape"],
      ["text:Investigate trends", "Add context", "fill:Investigate"],
      ["Sync now", "#2200", "All", "!ArrowDown", "!Enter"],
    ],
    6: [
      ["tab:Invoice", "!ArrowLeft", "!End", "!Home", "!Escape"],
      [
        "Credit invoice",
        "check:Credit Growth",
        "check:Credit Extra",
        "Issue credit note",
        "Edit credit note",
      ],
      ["tab:Credit note", "amount:100", "!Tab", "INV-2041"],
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
      .locator(local ? ".xu > *" : ":scope > *")
      .first()
      .waitFor({ state: "visible" });
    await stage.evaluate(async (e) => {
      e.scrollIntoView({ block: "center", behavior: "instant" });
      await document.fonts.ready;
    });
    for (action of ["init", ...cases[id][k]]) {
      if (action === "init") await p.waitForTimeout(1250);
      else if (action.startsWith("#")) await p.waitForTimeout(+action.slice(1));
      else {
        if (action.startsWith("!")) await p.keyboard.press(action.slice(1));
        else if (/^(tab|check|combo|option|item):/.test(action)) {
          const [key, name] = action.split(":");
          await stage
            .getByRole(
              { check: "checkbox", combo: "combobox", item: "menuitem" }[key] ||
                key,
              { name: new RegExp("^" + name) },
            )
            .first()
            .click();
        } else if (action.startsWith("text:"))
          await stage.locator("textarea").first().fill(action.slice(5));
        else if (action.startsWith("amount:"))
          await stage
            .locator("input[aria-label^='Credit amount']")
            .first()
            .fill(action.slice(7));
        else if (action.startsWith("radio:"))
          await stage
            .getByRole("radio", { name: action.slice(6), exact: true })
            .click();
        else if (action.startsWith("fill:"))
          await stage.locator("input").first().fill(action.slice(5));
        else if (/^(focus|click):/.test(action)) {
          const verb = action.split(":")[0],
            label = action.slice(6);
          let target = stage.locator('[aria-label^="' + label + '"]').first();
          await target[verb]();
        } else
          await stage
            .getByRole("button", { name: new RegExp("^" + action) })
            .first()
            .click();
        await p.waitForTimeout(id === 0 ? 880 : 485);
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
            (n.getAttribute("role") === "img" &&
              n.closest('[aria-hidden="true"]')) ||
            n.closest("[inert]") ||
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
                n.getAttribute("aria-checked") ??
                n.getAttribute("aria-valuenow") ??
                n.getAttribute("aria-current") ??
                n.disabled ??
                null,
              ...[d.x - b.x, d.y - b.y, d.width, d.height].map(r),
            ],
          ];
        });
        return {
          action,
          values: Array.from(el.querySelectorAll("input,textarea")).map(
            (n) => n.value,
          ),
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
      : [0, 1, 2, 3])
      await Promise.all(
        Object.keys(cases)
          .filter(
            (id) =>
              cases[id][k] &&
              (!process.env.ONLY || process.env.ONLY.split(",").includes(id)),
          )
          .map(async (id) => {
            let [reference, local] = await Promise.all([
              run(b, +id, k, false),
              run(b, +id, k, true),
            ]);
            fs.writeFileSync(
              "artifacts/blocks-head-" + id + "-" + k + ".json",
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
