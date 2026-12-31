const { chromium } = require("playwright"),
  fs = require("node:fs"),
  { pathToFileURL } = require("node:url");
const viewport = { width: 1440, height: 900 };
const heading = {
  200: "Follow-up after sales calls",
  201: "Best fabric for a summer overshirt",
  202: "Generate on-brand creative",
  237: "Onboarding email draft",
};
const cases = {
  200: [
    [
      "notion.search",
      "Copy arguments",
      "Copy result",
      "notion.search",
      "drive.read_file",
      "drive.read_file",
      "directory.match_people",
      "directory.match_people",
      "3 earlier steps",
      "Hide earlier steps",
      "Progress",
      "Progress",
      "Outputs",
      "Outputs",
      "Used in this session",
      "Used in this session",
      "Hide progress",
      "Show progress",
    ],
    ["Team Directory"],
  ],
  201: [
    [
      "Ran 3 tools",
      "Ran 3 tools",
      "Ran 1 tool",
      "Ran 1 tool",
      "sources.md",
      "fabric-comparison.csv",
      "@sheet",
      "!ArrowRight",
      "!ArrowDown",
      "Insert row above",
      "Undo",
      "Redo",
      "Delete",
      "!Escape",
      "New tab",
      "Close New tab",
      "Close artifacts",
      "Open artifacts",
    ],
    ["All projects", "!Escape", "New chat"],
  ],
  202: [
    [
      "Chat options",
      "!ArrowDown",
      "!Escape",
      "Assets",
      "Activity",
      "Brief",
      "Problem–solution",
      "!ArrowRight",
      "@switch",
      "Generate ads",
      "@wait",
      "Activity",
      "Brief",
      "New tab",
      "Close New tab",
      "Close brief",
      "Open brief",
    ],
    ["Home"],
  ],
  237: [
    [
      "Open workspace",
      "New tab",
      "Close workspace",
      "Work in a folder",
      "!End",
      "!Home",
      "!Escape",
      "Connect apps",
      "!ArrowDown",
      "!Escape",
      "@send",
      "@wait",
    ],
    ["6 more"],
    ["11 more"],
    ["q3-launch-plan"],
    ["Q3 launch messaging 2 hours"],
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
    title = heading[id],
    folder = id === 201 ? "Summer collection" : "Q3 Campaign";
  const steps =
    kind === "resize"
      ? [
          ...(id === 237 ? ["Open workspace"] : []),
          "@grip",
          "!ArrowLeft",
          "!Shift+ArrowLeft",
          "!Home",
          "!End",
          "@reset",
          ...(id === 201
            ? ["@sheet", "!End", "!Home", "!ArrowRight", "!Tab", "!Shift+Tab"]
            : id === 202
              ? ["@switch", "!Space"]
              : []),
        ]
      : kind === "rail"
        ? [
            "Options for " + title,
            "!End",
            "!Home",
            "!ArrowDown",
            "!Escape",
            "Pin " + title,
            "Unpin " + title,
            folder,
            folder,
            "Options for " + folder,
            "!End",
            "!Escape",
            ...(id === 201
              ? ["Search", "!Escape"]
              : ["Collapse sidebar", "Expand sidebar"]),
          ]
        : kind === "input"
          ? [
              "Add",
              "!End",
              "!Home",
              "!Escape",
              "Request approval",
              "!ArrowDown",
              "!Escape",
              "Auto",
              "!End",
              "!Escape",
              "Voice input",
              "Discard recording",
              "@send",
              "@wait",
            ]
          : cases[id][+kind];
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
      .getByRole("textbox", { name: "Message", exact: true })
      .waitFor();
    await stage.evaluate((e) =>
      e.scrollIntoView({ block: "center", behavior: "instant" }),
    );
    for (action of ["init", ...steps]) {
      if (action[0] === "!") await p.keyboard.press(action.slice(1));
      else if (action === "@grip" || action === "@reset") {
        const grip = stage.getByRole("separator", {
          name:
            id === 201
              ? "Resize artifacts"
              : id === 202
                ? "Resize brief"
                : "Resize workspace",
        });
        if (action === "@grip") await grip.focus();
        else await grip.dblclick();
      } else if (action === "@sheet")
        await stage
          .getByRole("gridcell", { name: "Linen, A2", exact: true })
          .click();
      else if (action === "@switch")
        await stage.getByRole("switch").first().click();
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
              "button,textarea,input,[role=tab],[role=radio],[role=separator],[role=menuitem],[role=menuitemradio],[role=switch],[role=option],[role=gridcell]",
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
            width:
              kind === "resize"
                ? el
                    .querySelector(
                      '[aria-label="Resize artifacts"],[aria-label="Resize brief"],[aria-label="Resize workspace"]',
                    )
                    ?.getAttribute("aria-valuenow")
                : undefined,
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
            tail: el.innerText.trim().slice(-330),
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
          .filter((id) =>
            kind === "resize"
              ? ["201", "202", "237"].includes(id)
              : ["rail", "input"].includes(kind) || cases[id][+kind],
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
              "artifacts/desk-" + id + "-" + kind + ".json",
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
