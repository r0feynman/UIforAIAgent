const { chromium } = require("playwright"),
  fs = require("node:fs"),
  { pathToFileURL } = require("node:url");
const viewport = { width: 1440, height: 900 };
const cases = {
  203: [
    [
      "Refund rules",
      "Agent: Unassigned",
      "!ArrowDown",
      "!Enter",
      "Close task",
      "2 done",
      "2 done",
    ],
    [
      "Open task",
      "@grip",
      "!ArrowLeft",
      "!Shift+ArrowLeft",
      "!Home",
      "!End",
      "@reset",
    ],
    ["New goal", "Move the docs", "Start", "#1900", "#3100"],
    ["Import past usage", "#4600", "Approve", "#1500"],
  ],
  206: [
    [
      "More",
      "!End",
      "!Home",
      "!ArrowDown",
      "!Escape",
      "Planner,",
      "!Escape",
      "Stop run",
      "Rerun",
    ],
    ["@grip", "!ArrowDown", "!Shift+ArrowDown", "!Home", "!End", "@reset"],
    [
      "Split into tasks",
      "!Escape",
      "Trace the rounding",
      "!Escape",
      "@row1",
      "Show in diagram",
    ],
    ["#3000", "#5300", "#6900", "Approve: Approve deploy", "#5500"],
    ["#16000", "Reject: Approve deploy"],
  ],
  208: [
    [
      "Agents",
      "!ArrowDown",
      "!Escape",
      "List",
      "@tab2",
      "@tab0",
      "Board",
      "Clean up CRM contacts",
      "Retry",
    ],
    ["@grip", "!ArrowLeft", "!Shift+ArrowLeft", "!Home", "!End", "@reset"],
    ["New task", "@type", "@radio3", "Start task"],
    [
      "Approve",
      "Clean up CRM contacts",
      "Retry",
      "Weekly metrics digest",
      "Close task",
      "Open task",
    ],
    ["Reject", "Agents", "!Enter", "@tab1", "@tab3"],
  ],
  211: [
    [
      "Project Market research",
      "!End",
      "!Home",
      "!Escape",
      "Run run_",
      "!ArrowDown",
      "!Escape",
      "Pause run",
      "@tab1",
      "@tab2",
      "@tab0",
      "Resume",
    ],
    ["@grip", "!ArrowDown", "!Shift+ArrowDown", "!Home", "!End", "@reset"],
    [
      "Pause run",
      "@tree10",
      "Approve",
      "Close agent panel",
      "Stop",
      "Run again",
    ],
    [
      "Zoom in",
      "Zoom out",
      "Fit to view",
      "Zoom 54%",
      "Fold run panel",
      "Show run panel",
    ],
    [
      "Pause run",
      "@root",
      "!ArrowRight",
      "!ArrowDown",
      "!ArrowUp",
      "!ArrowLeft",
      "!End",
      "!Home",
      "!Enter",
      "!Escape",
      "@tree10",
      "!Tab",
      "!Escape",
    ],
  ],
};
for (const id of [203, 208])
  cases[id][5] = ["#10000", "#8000", "#9000", "#9000", "#8000"];
cases[211][5] = [
  "@canvas",
  "!ArrowRight",
  "!ArrowDown",
  "!End",
  "!Home",
  "!Enter",
  "!Escape",
  "Go to the next running agent",
];
cases[211][6] = [
  "Pause run",
  "@root",
  "!Enter",
  "Tasks 6",
  "Context",
  "Overview",
  "Close agent panel",
];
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
        name: {
          203: "New goal",
          206: "Stop run",
          208: "New task",
          211: "Pause run",
        }[id],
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
          name: {
            203: "Resize task",
            206: "Resize the handoffs",
            208: "Resize task",
            211: "Resize run panel",
          }[id],
        });
        if (action === "@grip") await g.focus();
        else await g.dblclick();
      } else if (action === "@type") {
        await stage
          .locator("textarea")
          .first()
          .fill("Collect customer feedback");
      } else if (action === "@canvas")
        await stage
          .getByRole("button", { name: "Go to the next running agent" })
          .focus();
      else if (action === "@root")
        await stage.getByRole("treeitem").first().focus();
      else if (action.startsWith("@tree"))
        await stage.getByRole("treeitem").nth(+action.slice(5)).click();
      else if (action.startsWith("@"))
        await stage
          .getByRole(
            { row: "row", tab: "tab", list: "listitem", radio: "radio" }[
              action.slice(1, -1)
            ],
          )
          .nth(+action.at(-1))
          .click();
      else if (!["init", "@wait"].includes(action)) {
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
        id === 206 && kind === "0" && action === "!ArrowDown"
          ? 680
          : action === "!Escape" && id === 206 && kind === "2"
            ? 1000
            : action === "init"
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
        action === "Refund rules" ||
        action === "@tree10" ||
        action === "New task"
      )
        await stage.screenshot({
          path:
            "artifacts/team-" +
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
              "[role=row][tabindex],[role=treeitem],[role=button],button,textarea,input,[role=tab],[role=radio],[role=separator],[role=menuitem],[role=menuitemradio],[role=switch],[role=option],[role=gridcell]",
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
                '[aria-label="Resize task"],[aria-label="Resize run panel"],[aria-label="Resize the handoffs"]',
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
            body: el.innerText.trim().slice(0, 3700),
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
              "artifacts/team-" + id + "-" + kind + ".json",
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
