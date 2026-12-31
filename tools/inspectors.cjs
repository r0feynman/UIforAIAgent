const { chromium } = require("playwright"),
  fs = require("node:fs"),
  { pathToFileURL } = require("node:url");
const viewport = { width: 1440, height: 900 };
const cases = {
  209: [
    [
      "Pause",
      "Search Sentry",
      "Query by",
      "Plan by",
      "Close step",
      "Open step",
      "Share the run",
      "Replay the run",
    ],
    [
      "Query by",
      "@grip",
      "!ArrowLeft",
      "!Shift+ArrowLeft",
      "!Home",
      "!End",
      "@reset",
    ],
    ["Approve", "Undo", "Deny", "Undo"],
    ["#4200", "Pause", "Play", "Replay the run", "#2900"],
  ],
  218: [
    [
      "Why",
      "Hide",
      "Compare with #1283",
      "Comparing with #1283",
      "@opt0",
      "!ArrowDown",
      "!End",
      "@tab3",
      "@tab4",
      "@tab0",
      "@tab1",
      "@tab2",
    ],
    ["@grip", "!ArrowLeft", "!Shift+ArrowLeft", "!Home", "!End", "@reset"],
    ["Ask why", "#1900", "Re-run with", "#2650"],
    ["Re-run step", "#2700", "@ask", "#1800"],
  ],
  221: [
    [
      "@tab1",
      "!ArrowLeft",
      "!ArrowRight",
      "@tab0",
      "Fold tool calls",
      "Show tool calls",
      "Pause agent",
      "Resume",
      "Connect tool",
      "!ArrowUp",
      "!ArrowDown",
      "!Escape",
    ],
    ["@grip", "!ArrowDown", "!Shift+ArrowDown", "!Home", "!End", "@reset"],
    [
      "Agent Ops agent",
      "!End",
      "!Home",
      "!ArrowDown",
      "!Escape",
      "Time range Today",
      "!ArrowDown",
      "!Enter",
    ],
    [
      "@list1",
      "@radio1",
      "!ArrowRight",
      "Close tool panel",
      "@list6",
      "Approve",
      "!Escape",
    ],
    [
      "@time09:40:22",
      "Reject",
      "Close call panel",
      "@time09:38:55",
      "Copy the input",
      "All calls to Stripe",
    ],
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
        name:
          id === 209
            ? "Replay the run"
            : id === 218
              ? "Re-run step"
              : "Connect tool",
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
            id === 209
              ? "Resize step"
              : id === 218
                ? "Resize the items"
                : "Resize tool calls",
        });
        if (action === "@grip") await g.focus();
        else await g.dblclick();
      } else if (action === "@ask") {
        let field = stage.getByRole("textbox", { name: /Ask the agent/ });
        await field.fill("Why is it so long?");
        await field.press("Enter");
      } else if (action.startsWith("@time"))
        await stage.getByText(action.slice(5), { exact: true }).first().click();
      else if (action.startsWith("@"))
        await stage
          .getByRole(
            { opt: "option", tab: "tab", list: "listitem", radio: "radio" }[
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
        action === "Query by" ||
        action === "@list1" ||
        action === "Connect tool"
      )
        await stage.screenshot({
          path:
            "artifacts/inspector-" +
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
              "tr[tabindex],[role=listitem],[role=button],button,textarea,input,[role=tab],[role=radio],[role=separator],[role=menuitem],[role=menuitemradio],[role=switch],[role=option],[role=gridcell]",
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
                '[aria-label="Resize tool calls"],[aria-label="Resize step"],[aria-label="Resize the items"]',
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
              "artifacts/inspector-" + id + "-" + kind + ".json",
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
