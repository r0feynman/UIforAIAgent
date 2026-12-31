const { chromium } = require("playwright");
const { pathToFileURL } = require("node:url");
const fs = require("node:fs");
const { doc, key } = require("../catalog.json")[243];
const viewport = { width: 1440, height: 900 };
const projects = ["Q3 Campaign", "Brand assets", "Hiring", "Research"];
async function run(b, project, local) {
  const p = await b.newPage({
    viewport,
    serviceWorkers: "block",
    acceptDownloads: false,
  });
  p.setDefaultTimeout(4000);
  const result = { steps: [], errors: [] };
  let stage = "load";
  p.on("pageerror", (e) => result.errors.push(e.message));
  try {
    const url = new URL(doc);
    if (project !== projects[0]) url.searchParams.set("folder", project);
    if (local) await p.route(/^https?:/, (r) => r.abort());
    await p.goto(
      local
        ? pathToFileURL(process.cwd() + "/index.html").href + "#" + key
        : url.href,
      { waitUntil: "domcontentloaded", timeout: 20000 },
    );
    if (!local)
      await p
        .getByRole("button", { name: "Decline", exact: true })
        .first()
        .click({ timeout: 2000 })
        .catch(() => {});
    const root = p
      .locator(local ? ".detail .stage" : ".doc__section--preview .stage")
      .first();
    const btn = (name) =>
      root.getByRole("button", { name, exact: true }).last();
    if (local && project !== projects[0]) await btn(project).click();
    await root.getByRole("heading", { name: project, exact: true }).waitFor();
    await root.evaluate(async (el) => {
      el.scrollIntoView({ block: "center", behavior: "instant" });
      await document.fonts.ready;
    });
    await p.waitForTimeout(750);
    if (!local)
      await p.route(/^https?:/, (r) => {
        const req = r.request(),
          u = new URL(req.url());
        if (
          req.isNavigationRequest() &&
          u.href === require("../catalog.json")[242].doc
        )
          return r.fulfill({
            contentType: "text/html",
            body: "<title>Files</title>",
          });
        return req.method() === "GET" &&
          u.origin === new URL(doc).origin &&
          ["script", "stylesheet", "image", "font"].includes(req.resourceType())
          ? r.continue()
          : r.abort();
      });
    await p.evaluate(() => document.activeElement.blur());
    await p.evaluate(() => {
      window.copied = [];
      Object.defineProperty(navigator, "clipboard", {
        value: { writeText: async (s) => window.copied.push(s) },
      });
    });
    await root.evaluate((el) => {
      const norm = (s) => (s || "").replace(/\s+/g, " ").trim();
      const visible = (n) =>
        n.getBoundingClientRect().width > 0 &&
        getComputedStyle(n).visibility === "visible";
      const name = (n) => norm(n?.getAttribute("aria-label") || n?.innerText);
      window.readFolder = () => ({
        focus: el.contains(document.activeElement)
          ? name(document.activeElement)
          : "outside",
        menu: Array.from(el.querySelectorAll("[role=menuitem]"))
          .filter(visible)
          .map(name),
        status: Array.from(el.querySelectorAll("[role=status]"))
          .filter(visible)
          .map(name)
          .filter(Boolean),
        copied: window.copied.at(-1),
      });
      window.folderLayout = () => {
        const frame = el.getBoundingClientRect();
        return [...el.querySelectorAll("button,[role=menuitem]")]
          .filter(
            (n) => visible(n) && n.getBoundingClientRect().x - frame.x > 170,
          )
          .map((n) => {
            const r = n.getBoundingClientRect();
            return {
              name: name(n),
              box: [r.x - frame.x, r.y - frame.y, r.width, r.height].map(
                (v) => +v.toFixed(2),
              ),
              hit: n.contains(
                document.elementFromPoint(
                  r.x + r.width / 2,
                  r.y + r.height / 2,
                ),
              ),
              popup: n.getAttribute("aria-haspopup"),
            };
          });
      };
      window.motions = [];
      for (const ev of ["transitionrun", "animationstart"])
        el.addEventListener(
          ev,
          (e) => {
            for (const a of e.target.getAnimations()) {
              const val = [
                a.animationName || a.transitionProperty || "web",
                a.effect.getTiming().duration,
              ];
              if (!window.motions.some((o) => o.join() === val.join()))
                window.motions.push(val);
            }
          },
          true,
        );
    });
    const step = async (label, act, wait = 165) => {
      stage = label;
      await p.evaluate(() => (window.motions = []));
      await act();
      await p.waitForTimeout(wait);
      result.steps.push({
        label,
        ...(await p.evaluate(() => ({
          state: window.readFolder(),
          motion: window.motions,
        }))),
      });
    };
    const press = (k) => step(k, () => p.keyboard.press(k));
    result.initial = await p.evaluate(() => window.folderLayout());
    const more = btn("More");
    const files = await root
      .locator("button[title]")
      .evaluateAll((els) =>
        els.filter((e) => e.innerText.includes(" · ")).map((e) => e.title),
      );
    result.files = files;
    for (const name of files) {
      const tile = root.getByTitle(name, { exact: true }).first();
      await step(name + "/hover", () => tile.hover(), 470);
      await step(name + "/click", () => tile.click());
      await press("Space");
      await step(name + "/leave", () => p.mouse.move(0, 0));
    }
    await more.focus();
    await press("ArrowUp");
    await p.waitForTimeout(260);
    result.open = await p.evaluate(() =>
      window
        .folderLayout()
        .filter((e) =>
          ["Rename", "Copy link", "Delete folder"].includes(e.name),
        ),
    );
    for (const k of ["ArrowDown", "End", "Home", "c", "Escape", "Space", "Tab"])
      await press(k);
    for (const item of ["Rename", "Copy link"]) {
      await step(item + "/open", () => more.click(), 290);
      const entry = root.getByRole("menuitem", { name: item, exact: true });
      await step(item + "/hover", () => entry.hover());
      await step(item + "/click", () => entry.click(), 310);
    }
    await step("Share", () => btn("Share").click(), 350);
    await step("More", () => more.click(), 300);
    await step("outside", () =>
      root.getByRole("heading", { name: project, exact: true }).click(),
    );
    result.uploads = [];
    for (const names of [
      [],
      ["one.name.PDF", "data.csv", "note.docx", "data.csv"],
      ["book.XLSX"],
    ]) {
      await step(
        "Upload files/" + names.length,
        async () => {
          const [input] = await Promise.all([
            p.waitForEvent("filechooser"),
            btn("Upload files").click(),
          ]);
          result.multiple = input.isMultiple();
          await input.setFiles(
            names.map((name) => ({
              name,
              mimeType: "text/plain",
              buffer: Buffer.from(""),
            })),
          );
        },
        320,
      );
      result.uploads.push(
        (await p.evaluate(() => window.folderLayout()))
          .slice(5)
          .map((x) => x.name),
      );
    }
    await step("Delete folder/open", () => more.click(), 290);
    const entry = root.getByRole("menuitem", {
      name: "Delete folder",
      exact: true,
    });
    await step("Delete folder/hover", () => entry.hover());
    stage = "Delete folder/route";
    await entry.click();
    await p.waitForURL(
      local ? "**#files" : require("../catalog.json")[242].doc,
    );
    result.destination = local
      ? new URL(p.url()).hash.slice(1)
      : new URL(p.url()).pathname.split("/").at(-1);
  } catch (e) {
    result.errors.push(stage + " " + e.message.slice(0, 240));
  } finally {
    await p.close();
  }
  return result;
}
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROME_BIN || undefined,
  });
  const report = {
    doc,
    date: new Date().toISOString(),
    browser: b.version(),
    viewport,
    rows: [],
  };
  try {
    await Promise.all(
      projects.map(async (project) => {
        const [reference, local] = await Promise.all([
          run(b, project, false),
          run(b, project, true),
        ]);
        const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
        const differences = reference.steps
          .filter((m, i) => !same(m.state, local.steps[i]?.state))
          .map((m) => m.label);
        console.log(
          project,
          reference.errors,
          local.errors,
          reference.files,
          local.files,
          differences,
          same(reference.uploads, local.uploads),
        );
        report.rows.push({ project, reference, local, differences });
      }),
    );
    report.rows.sort(
      (x, y) => projects.indexOf(x.project) - projects.indexOf(y.project),
    );
    fs.mkdirSync("artifacts", { recursive: true });
    fs.writeFileSync(
      "artifacts/folder.json",
      JSON.stringify(report, null, 2) + "\n",
    );
  } finally {
    await b.close();
  }
})();
