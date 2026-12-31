const { chromium } = require("playwright"),
  fs = require("node:fs"),
  { pathToFileURL } = require("node:url");
const viewport = { width: 1440, height: 900 },
  cases = {
    27: [
      [
        "click:Planner",
        "!ArrowRight",
        "!ArrowDown",
        "!End",
        "!Home",
        "!Enter",
        "!Escape",
        "!Enter",
        "Back",
        "Forward",
      ],
      [
        "radio:List",
        "fill:code",
        "!Escape",
        "!Tab",
        "!ArrowRight",
        "!ArrowDown",
        "!Enter",
      ],
      ["fill:wr", "!Tab", "!Enter", "Back", "click:Release", "!Enter"],
    ],
    28: [
      [
        "Auditor",
        "!Tab",
        "!Shift+Tab",
        "!Escape",
        "Show all agents",
        "Fuzzer",
        "Gas review",
      ],
      ["Note", "!Tab", "!Shift+Tab", "!Escape", "#1500", "Critical", "#2200"],
    ],
    29: [
      [
        "focus:Orchestrator",
        "!ArrowDown",
        "!ArrowRight",
        "!ArrowDown",
        "!End",
        "!Home",
        "!Enter",
        "!Escape",
      ],
      [
        "radio:Tokens",
        "!ArrowRight",
        "!Home",
        "!End",
        "Run",
        "!ArrowDown",
        "!Escape",
      ],
      ["fill:gpt", "!Enter", "!Escape", "click:Planner", "!Escape"],
    ],
    30: [
      [
        "Answer",
        "!Tab",
        "!Shift+Tab",
        "!Escape",
        "Answer",
        "Approve",
        "!Escape",
      ],
      [
        "Support lead",
        "#500",
        "Release manager",
        "#500",
        "Resolve",
        "!Escape",
        "Market analyst",
        "#500",
      ],
      ["Answer", "Reject", "!Escape"],
    ],
    31: [
      [
        "Orchestrator",
        "!ArrowRight",
        "!ArrowDown",
        "!End",
        "!Home",
        "!Enter",
        "!Escape",
      ],
      ["Web search", "!Escape", "Analyst", "!Escape", "Coder", "!Escape"],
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
      .locator(local ? ".anStage,.agDesk" : ":scope > *")
      .first()
      .waitFor({ state: "visible" });
    await stage.evaluate(async (e) => {
      e.scrollIntoView({ block: "center", behavior: "instant" });
      await document.fonts.ready;
    });
    for (action of ["init", ...cases[id][k]]) {
      if (action === "init")
        await p.waitForTimeout({ 28: 1040, 31: 1750 }[id] || 870);
      else if (action.startsWith("#")) await p.waitForTimeout(+action.slice(1));
      else {
        if (action.startsWith("!")) await p.keyboard.press(action.slice(1));
        else if (
          [
            "Answer",
            "Resolve",
            "Run",
            "Support lead",
            "Release manager",
            "Market analyst",
          ].includes(action)
        )
          await stage.getByText(action, { exact: true }).first().click();
        else if (action.startsWith("radio:"))
          await stage
            .getByRole("radio", { name: action.slice(6), exact: true })
            .click();
        else if (action.startsWith("fill:"))
          await stage.locator("input").first().fill(action.slice(5));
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
        await p.waitForTimeout(
          id === 29 &&
            (action.startsWith("radio:") ||
              action === "click:Planner" ||
              action === "!ArrowRight")
            ? 495
            : 185,
        );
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
                n.getAttribute("aria-current") ??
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
              "artifacts/agents-wave-" + id + "-" + k + ".json",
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
