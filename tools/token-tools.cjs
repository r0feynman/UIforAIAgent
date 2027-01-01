const { chromium } = require("playwright"),
  fs = require("node:fs"),
  { pathToFileURL } = require("node:url");
const viewport = { width: 1440, height: 900 },
  cases = {
    162: [
      ["Save draft", "!F8", "!Tab", "!Shift+Tab", "!Escape"],
      ["Delete file", "!F8", "!Tab", "!Enter", "!Escape"],
      ["Upload report", "#2200", "!F8", "!Escape"],
      ["Sync", "#2000", "!F8", "!Escape"],
    ],
    163: [
      ["Open", "!Tab", "!ArrowLeft", "!ArrowRight", "!Home", "!End", "!Escape"],
      ["focus:Tokens per run", "!ArrowRight", "!ArrowLeft", "!Escape"],
      ["hover:Tokens per run", "#1700", "Open", "!Escape"],
    ],
    164: [
      ["radio:Cost in dollars", "!ArrowRight", "!End", "!Home", "!Escape"],
      ["System prompt", "!ArrowRight", "!End", "!Home", "!Escape"],
      [
        "Tool results",
        "!Tab",
        "!Escape",
        "Claude Sonnet",
        "!ArrowDown",
        "!Escape",
      ],
      ["#6100", "#8000", "#9600"],
    ],
    165: [
      ["12 months", "!ArrowRight", "!End", "!Home", "!Escape", "6 months"],
      ["Claude added", "!ArrowRight", "!Escape", "Codex added", "!Escape"],
      [
        "focus:Agent Token Forecast",
        "!ArrowRight",
        "!ArrowLeft",
        "!End",
        "!Home",
        "!Escape",
      ],
      [
        "12 months",
        "focus:Agent Token Forecast",
        "!Home",
        "!ArrowRight",
        "!End",
        "!Escape",
      ],
    ],
    166: [
      ["tab:Coder", "!ArrowRight", "!End", "!Home", "!Escape"],
      ["GitHub", "!Tab", "!Escape"],
      ["Terminal", "!Tab", "!Shift+Tab", "!Escape"],
      ["tab:Analyst", "tab:Researcher", "tab:Writer", "tab:Coder"],
    ],
    167: [
      ["Open", "!Tab", "!ArrowRight", "!ArrowDown", "!End", "!Home", "!Escape"],
      ["focus:Research agent activity", "!ArrowLeft", "!ArrowUp", "!Escape"],
      ["hover:Research agent activity", "#2700", "Open", "!Escape"],
    ],
    168: [
      ["radio:7d", "!ArrowRight", "!End", "!Home", "!Escape"],
      ["Slow", "!ArrowRight", "!End", "!Home", "!Escape", "Slow"],
      [
        "focus:Window start",
        "!ArrowRight",
        "!ArrowLeft",
        "!Tab",
        "!ArrowLeft",
        "!Escape",
      ],
      ["Clear the window", "Error", "OK", "radio:24h"],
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
      if (action === "init")
        await p.waitForTimeout(
          id === 162
            ? 750
            : id === 168
              ? 2200
              : id === 163 && k === 2
                ? 780
                : 1250,
        );
      else if (action.startsWith("#")) await p.waitForTimeout(+action.slice(1));
      else {
        if (action.startsWith("hover:"))
          await stage
            .locator('[aria-label^="' + action.slice(6) + '"]')
            .first()
            .hover(id === 163 ? { position: { x: 40, y: 49 } } : {});
        else if (action.startsWith("!"))
          await p.keyboard.press(action.slice(1));
        else if (action.startsWith("select:"))
          await stage.locator(action.slice(7)).first().click();
        else if (/^(tab|check|combo|option|item|switch):/.test(action)) {
          const [key, name] = action.split(":");
          await stage
            .getByRole(
              { check: "checkbox", combo: "combobox", item: "menuitem" }[key] ||
                key,
              { name: new RegExp("^" + name) },
            )
            .first()
            .click();
        } else if (action.startsWith("radio:"))
          await stage
            .getByRole("radio", { name: action.slice(6), exact: true })
            .click();
        else if (action.startsWith("fill:"))
          await stage.locator("input").first().fill(action.slice(5));
        else if (/^(focus|click):/.test(action)) {
          const verb = action.split(":")[0],
            label = action.slice(6);
          let target = stage
            .locator('[tabindex][aria-label^="' + label + '"]')
            .first();
          await target[verb]();
        } else
          await stage
            .getByRole("button", { name: new RegExp("^" + action) })
            .first()
            .click();
        await p.waitForTimeout(id === 162 ? 265 : 485);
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
          values: Array.from(el.querySelectorAll("input,textarea"))
            .filter(
              (n) =>
                !n.closest("[inert]") &&
                n.getBoundingClientRect().width > 0 &&
                n.getBoundingClientRect().height > 0 &&
                getComputedStyle(n).visibility !== "hidden",
            )
            .map((n) => n.value),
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
              "artifacts/token-tools-" + id + "-" + k + ".json",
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
