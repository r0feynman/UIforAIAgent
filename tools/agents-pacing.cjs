const { chromium } = require("playwright"),
  fs = require("node:fs"),
  { pathToFileURL } = require("node:url");
const viewport = { width: 1440, height: 900 },
  cases = {
    52: [
      ["focus:Refund for order", "!ArrowRight", "!Enter", "!Escape"],
      ["focus:Billing,", "!ArrowDown", "!Enter", "!Escape"],
      ["#2800", "#3400", "#4600", "#6350"],
    ],
    53: [
      ["Researcher", "!ArrowDown", "!Tab", "!Escape"],
      ["Coder", "Close", "!Escape"],
      ["#2200", "#3600", "#5300", "#6900"],
    ],
    54: [
      ["Planning", "!ArrowRight", "!Tab", "!Escape"],
      ["Calling tool", "Close", "!Escape"],
      ["#3600", "#4350", "#6300", "#6600"],
    ],
    55: [
      ["Pause the run", "!Tab", "!Enter", "!Escape"],
      ["Pause the run", "fill:Check migration", "!Enter", "Now", "!Escape"],
      ["Pause the run", "fill:Check data", "!Enter", "Remove", "!Escape"],
      ["#2950", "#2300", "#2400", "#2250", "#4200", "#5600"],
    ],
    56: [
      ["More actions", "!ArrowDown", "!Enter", "!Escape"],
      ["Builder", "!ArrowRight", "!Tab", "!Escape"],
      ["Pricing Page", "!Tab", "!Escape", "Pricing Page"],
      ["#4700", "#5100", "#5200", "#4900", "#5600", "#5300"],
    ],
    57: [
      ["More actions", "!End", "!Escape"],
      ["Pricing Page", "!Tab", "!Escape", "Pricing Page"],
      ["#3900", "#4500", "#5100", "#6800", "#5400"],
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
      .locator(local ? ".anStage,.atDesk,.rtDemo,.sqStage" : ":scope > *")
      .first()
      .waitFor({ state: "visible" });
    await stage.evaluate(async (e) => {
      e.scrollIntoView({ block: "center", behavior: "instant" });
      await document.fonts.ready;
    });
    for (action of ["init", ...cases[id][k]]) {
      if (action === "init") await p.waitForTimeout(940);
      else if (action.startsWith("#")) await p.waitForTimeout(+action.slice(1));
      else {
        if (action.startsWith("!")) await p.keyboard.press(action.slice(1));
        else if (action.startsWith("radio:"))
          await stage
            .getByRole("radio", { name: action.slice(6), exact: true })
            .click();
        else if (action.startsWith("fill:"))
          await stage.locator("textarea").first().fill(action.slice(5));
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
        await p.waitForTimeout(id >= 55 ? 475 : 325);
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
              (!process.env.ONLY || process.env.ONLY.includes(id)),
          )
          .map(async (id) => {
            let [reference, local] = await Promise.all([
              run(b, +id, k, false),
              run(b, +id, k, true),
            ]);
            fs.writeFileSync(
              "artifacts/agents-pacing-" + id + "-" + k + ".json",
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
