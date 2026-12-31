const { chromium } = require("playwright"),
  fs = require("node:fs"),
  { pathToFileURL } = require("node:url");
const viewport = { width: 1440, height: 900 };
const keys = [
  "!ArrowRight",
  "!End",
  "!Home",
  "!ArrowLeft",
  "!Tab",
  "!Shift+Tab",
  "!Escape",
];
const choices = ["!ArrowDown", "!End", "!Home", "!Enter", "!Escape"];
const tab = ["!Tab", "!Shift+Tab", "!Escape"];
const cases = {
  242: [
    ["@tab1", ...keys],
    ["Sorted A", ...choices],
    ["Create folder", ...tab, "Add template", "Add template"],
    [
      "@query0:zzzx",
      "!Escape",
      "@query0:brand",
      "!Enter",
      "!Escape",
      "@radio1",
      "@radio0",
    ],
    ["Type", "!ArrowDown", "!Enter", "!Escape", "@tab4", "@tab5", "@tab3"],
    ["Brand assets Shared"],
  ],
  246: [
    ["@tab1", ...keys],
    [
      "Filter",
      ...choices,
      "Sort by",
      "!ArrowDown",
      "!Enter",
      "Add to favorites",
    ],
    ["New task", ...tab, "New task in High priority", "!Escape"],
    [
      "Reset password flow issue",
      ...tab,
      "Reset password flow issue",
      "Next issue",
      "Previous issue",
      "Close issue",
    ],
    ["@radio1", "@tab2", "@tab1", "@tab0", "@radio0"],
    ["New task", "@query0:Verify examples", "!Meta+Enter"],
  ],
  247: [
    ["Needs you 3", ...keys],
    [
      "Filter",
      ...choices,
      "Filter",
      "!ArrowDown",
      "!ArrowDown",
      "!Enter",
      "!Escape",
    ],
    ["New mail", ...tab, "Draft with AI", "!Escape"],
    ["@check1", "!ArrowDown", "!Space", "!Escape", "@check0", "@check0"],
    [
      "hello@",
      "!ArrowDown",
      "!Enter",
      "@switch",
      "@switch",
      "Updates 3",
      "support@",
      "!End",
      "!Enter",
    ],
    [
      "Open mail",
      "@grip",
      "!ArrowLeft",
      "!Shift+ArrowLeft",
      "!Home",
      "!End",
      "@reset",
      "Close mail",
    ],
    ["@mail0", "Draft reply", "#2000", "Close mail"],
  ],
  254: [
    ["@radio1", ...keys],
    ["Filter", ...choices, "Filter", "!ArrowDown", "!Enter", "!Escape"],
    ["New pull request", ...tab],
    ["@query0:482", "!Enter", "!Escape", "@row2", "!ArrowDown", "!Enter"],
    ["@radio1", "@radio2", "@radio0", "@row1", "!End", "!Home", "!ArrowDown"],
  ],
};
cases[246][6] = [
  "Reset password flow issue",
  "Next issue",
  "Previous issue",
  "Add sub-issue",
  "!Escape",
  "!Escape",
];
cases[247][7] = [
  "@switch",
  "@switch",
  "@mail0",
  "!Tab",
  "!Shift+Tab",
  "!Escape",
];
cases[254][5] = ["#1650", "#1500", "#1500", "#1500", "#1200"];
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
          242: "Create folder",
          246: "New task",
          247: "New mail",
          254: "New pull request",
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
      else if (action.startsWith("@query"))
        await stage
          .locator("input:not([type=checkbox],[type=file],[hidden])")
          .nth(+action[6])
          .fill(action.slice(8));
      else if (action.startsWith("@check"))
        await stage
          .locator("table input[type=checkbox]")
          .nth(+action.at(-1))
          .click();
      else if (action.startsWith("@mail"))
        await stage.locator("tr[tabindex]").nth(+action.at(-1)).click();
      else if (action === "@switch")
        await stage.getByRole("switch").first().click();
      else if (action === "@grip" || action === "@reset") {
        const g = stage.getByRole("separator", { name: "Resize mail" });
        if (action === "@grip") await g.focus();
        else await g.dblclick();
      } else if (action.startsWith("@"))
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
        [
          "New task",
          "New mail",
          "Filter",
          "Type",
          "Reset password flow issue",
          "@radio1",
          "@row2",
          "@mail0",
        ].includes(action) ||
        action === "@tree10" ||
        action === "Create folder"
      )
        await stage.screenshot({
          path:
            "artifacts/worklists-" +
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
        (el, { action, kind, id }) => {
          const b = el.getBoundingClientRect(),
            active = document.activeElement,
            norm = (e) =>
              (
                e?.getAttribute("aria-label") ||
                e?.title ||
                e?.placeholder ||
                e?.innerText ||
                ""
              )
                .trim()
                .replace(/\s+/g, " ")
                .slice(0, 80);
          const v = [
            ...el.querySelectorAll(
              "tr[tabindex],[role=checkbox],[role=row][tabindex],[role=treeitem],[role=button],button,textarea,input,[role=tab],[role=radio],[role=separator],[role=menuitem],[role=menuitemradio],[role=switch],[role=option],[role=gridcell]",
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
              .querySelector('[aria-label="Resize mail"]')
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
            checks:
              id === 254
                ? [...el.querySelectorAll("[role=row][tabindex]")].map(
                    (row) => [
                      row.getAttribute("aria-label")?.slice(0, 4),
                      row
                        .querySelectorAll("[role=cell]")[2]
                        ?.querySelector("[aria-label]")
                        ?.getAttribute("aria-label") ||
                        row.querySelectorAll("[role=cell]")[2]?.innerText,
                    ],
                  )
                : undefined,
          };
        },
        { action, kind, id },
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
              "artifacts/worklists-" + id + "-" + kind + ".json",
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
