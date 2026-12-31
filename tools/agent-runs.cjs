const { chromium } = require("playwright"),
  fs = require("node:fs"),
  { pathToFileURL } = require("node:url");
const viewport = { width: 1440, height: 900 };
const cases = {
  214: [
    [
      "Copy input",
      "Copy output",
      "Dry run on staging –",
      "Plan the migration",
      "Read the schema",
      "Close step",
      "Open step",
      "Stop",
      "Rerun",
    ],
    [
      "@grip",
      "!ArrowLeft",
      "!Shift+ArrowLeft",
      "!Home",
      "!End",
      "@reset",
      "Read 14 migrations",
      "Close Read 14 migrations",
      "Write migration 0042",
    ],
    ["#3700", "#15800"],
  ],
  215: [
    [
      "Run options",
      "!End",
      "!Home",
      "!ArrowDown",
      "!Escape",
      "Stop run",
      "Retry from here",
      "Stop run",
      "Run again",
    ],
    [
      "@grip",
      "!ArrowLeft",
      "!Shift+ArrowLeft",
      "!Home",
      "!End",
      "@reset",
      "Accept all",
      "Undo",
      "Reject all",
      "board-memo-q3.md",
      "New tab",
      "Close New tab",
      "Close run details",
      "Open run details",
    ],
    ["#7200", "Approve", "#3200"],
    ["#7200", "Deny", "Retry from here"],
    ["stripe.query", "Stop run", "@first", "!y", "@second", "!n", "Accept all"],
  ],
  220: [
    [
      "Ran 3 tools",
      "Ran 3 tools",
      "Open Client dashboard",
      "Close artifacts",
      "Open artifacts",
      "New tab",
      "Close New tab",
      "Close artifacts",
      "load-test-results.csv",
      "ingest-design.md",
    ],
    [
      "Open artifacts",
      "@grip",
      "!ArrowLeft",
      "!Shift+ArrowLeft",
      "!Home",
      "!End",
      "@reset",
    ],
    ["#4000", "#5800", "Kafka", "#2600"],
    [
      "Add",
      "!End",
      "!Home",
      "!Escape",
      "Request approval",
      "!ArrowDown",
      "!Escape",
      "Voice input",
      "Discard recording",
      "@send",
    ],
    ["#10100", "Later", "5 questions", "SQS"],
  ],
};
async function compare(b, id, kind, local) {
  const { doc, key } = require("../catalog.json")[id],
    p = await b.newPage({
      viewport,
      serviceWorkers: "block",
      acceptDownloads: false,
    });
  const out = { states: [], errors: [] },
    steps = cases[id][+kind];
  p.setDefaultTimeout(4100);
  p.on("pageerror", (e) => out.errors.push(e.message));
  await p.addInitScript(() => {
    window.copied = [];
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: async (t) => window.copied.push(t.length) },
    });
  });
  const stage = p
    .locator(local ? ".detail .stage" : ".doc__section--preview .stage")
    .first();
  let action = "";
  try {
    await p.route(/^https?:/, (r) =>
      !local &&
      r.request().method() === "GET" &&
      new URL(r.request().url()).origin === new URL(doc).origin &&
      ["document", "script", "stylesheet", "font", "image"].includes(
        r.request().resourceType(),
      )
        ? r.continue()
        : r.abort(),
    );
    await p.goto(
      local
        ? pathToFileURL(process.cwd() + "/index.html").href + "#" + key
        : doc,
      { waitUntil: "domcontentloaded", timeout: 25000 },
    );
    if (!local)
      await p
        .getByRole("button", { name: "Decline", exact: true })
        .first()
        .click({ timeout: 1800 })
        .catch(() => {});
    await stage
      .getByRole("button", {
        name: id === 214 ? "Stop" : id === 215 ? "Stop run" : "Add",
        exact: true,
      })
      .first()
      .waitFor();
    await stage.evaluate((e) =>
      e.scrollIntoView({ block: "center", behavior: "instant" }),
    );
    for (action of ["init", ...steps]) {
      if (action[0] === "!") await p.keyboard.press(action.slice(1));
      else if (action.startsWith("#")) await p.waitForTimeout(+action.slice(1));
      else if (action === "@grip" || action === "@reset") {
        const g = stage.getByRole("separator", {
          name:
            id === 214
              ? "Resize step"
              : id === 215
                ? "Resize run details"
                : "Resize artifacts",
        });
        if (action === "@grip") await g.focus();
        else await g.dblclick();
      } else if (action === "@first" || action === "@second") {
        await stage
          .getByRole("button", {
            name: new RegExp(
              "^Suggestion " + (action === "@first" ? "1" : "2") + " of",
            ),
          })
          .first()
          .click();
      } else if (["Kafka", "SQS"].includes(action))
        await stage.getByText(action, { exact: true }).first().click();
      else if (action === "@send") {
        const msg = stage.getByRole("textbox", {
          name: "Message",
          exact: true,
        });
        await msg.fill("Review launch plan");
        await msg.press("Enter");
      } else if (!["init", "@wait"].includes(action)) {
        let trigger = stage
          .getByRole("button", { name: action, exact: true })
          .first();
        if (!(await trigger.count()))
          trigger = stage
            .getByRole("tab", { name: action, exact: true })
            .first();
        if (!(await trigger.count()))
          trigger = stage
            .getByRole("radio", { name: new RegExp("^" + action) })
            .first();
        if (!(await trigger.count()))
          trigger = stage
            .getByRole("button", { name: new RegExp("^" + action, "i") })
            .first();
        await trigger.click();
      }
      await p.waitForTimeout(
        action === "init"
          ? 780
          : action === "@wait"
            ? 5300
            : action.startsWith("!") && action !== "!Escape"
              ? 160
              : 490,
      );
      if (
        action === "init" ||
        action.startsWith("#") ||
        action === "Approve" ||
        action === "Kafka"
      )
        await stage.screenshot({
          path:
            "artifacts/agent-" +
            id +
            "-" +
            kind +
            "-" +
            out.states.length +
            "-" +
            (local ? "local" : "public") +
            ".png",
        });
      const snapshot = await stage.evaluate(
        (el, { action, kind }) => {
          const b = el.getBoundingClientRect(),
            active = document.activeElement,
            norm = (e) =>
              (e?.getAttribute("aria-label") || e?.title || e?.innerText || "")
                .trim()
                .replace(/\s+/g, " ")
                .slice(0, 80);
          const v = [
            ...el.querySelectorAll(
              "[role=button],button,textarea,input,[role=tab],[role=radio],[role=separator],[role=menuitem],[role=menuitemradio],[role=switch],[role=option],[role=gridcell]",
            ),
          ].flatMap((e) => {
            let r = e.getBoundingClientRect();
            if (
              !r.width ||
              e.closest("[inert],[aria-hidden=true]") ||
              getComputedStyle(e).visibility === "hidden" ||
              !e.contains(
                document.elementFromPoint(
                  r.x + r.width / 2,
                  r.y + r.height / 2,
                ),
              )
            )
              return [];
            const status =
              e.getAttribute("aria-expanded") ??
              e.getAttribute("aria-checked") ??
              e.getAttribute("aria-selected") ??
              e.getAttribute("aria-valuenow") ??
              (e.type === "checkbox"
                ? e.checked
                : e.tagName === "TEXTAREA"
                  ? e.value
                  : null);
            return [
              [
                norm(e),
                e.getAttribute("role") || e.tagName,
                ...[r.x - b.x, r.y - b.y, r.width, r.height].map(
                  (v) => +v.toFixed(2),
                ),
                status,
              ],
            ];
          });
          const menu = [
            ...el.querySelectorAll("[role=menu],[role=listbox]"),
          ].find(
            (e) =>
              getComputedStyle(e).visibility !== "hidden" &&
              !e.closest("[inert],[aria-hidden=true]") &&
              e.getBoundingClientRect().width,
          );
          return {
            width: el
              .querySelector(
                '[aria-label="Resize artifacts"],[aria-label="Resize step"],[aria-label="Resize run details"]',
              )
              ?.getAttribute("aria-valuenow"),
            focus: el.contains(active) ? norm(active) : "",
            active: norm(
              document.getElementById(
                active?.getAttribute("aria-activedescendant"),
              ),
            ),
            menu: menu?.innerText.trim().replace(/\s+/g, " ").slice(0, 260),
            copied: window.copied,
            controls: action === "init" && kind === "0" ? v : undefined,
            visible: v
              .filter((c) => c[1] !== "gridcell" || c[6] === "true")
              .map((c) => [c[0], c[6]]),
            body: el.innerText
              .split("Alex Morgan")
              .slice(1)
              .join("Alex Morgan")
              .trim()
              .slice(0, 3700),
            reply: el.innerText.includes("Review launch plan")
              ? el.innerText
                  .split("Review launch plan")
                  .slice(1)
                  .join("Review launch plan")
                  .slice(0, 390)
              : undefined,
          };
        },
        { action, kind },
      );
      out.states.push({
        action,
        url: local ? p.url().split("#").at(-1) : new URL(p.url()).pathname,
        ...snapshot,
      });
    }
  } catch (e) {
    out.errors.push(action + " " + e.message.slice(0, 245));
  } finally {
    await p.close();
  }
  return out;
}
(async () => {
  let b = await chromium.launch({
    executablePath: process.env.CHROME_BIN || undefined,
  });
  fs.mkdirSync("artifacts", { recursive: true });
  try {
    for (const kind of process.argv.slice(2))
      await Promise.all(
        Object.keys(cases)
          .filter(
            (id) =>
              cases[id][+kind] &&
              (!process.env.ONLY || process.env.ONLY.includes(id)),
          )
          .map(async (id) => {
            const [reference, local] = await Promise.all([
              compare(b, +id, kind, false),
              compare(b, +id, kind, true),
            ]);
            const data = {
              id,
              kind,
              viewport,
              browser: b.version(),
              date: new Date().toISOString(),
              doc: require("../catalog.json")[id].doc,
              reference,
              local,
            };
            fs.writeFileSync(
              "artifacts/agent-" + id + "-" + kind + ".json",
              JSON.stringify(data) + "\n",
            );
            console.log(
              id,
              kind,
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
