const { chromium } = require("playwright");
const { pathToFileURL } = require("node:url");
const fs = require("node:fs");
const { doc, key } = require("../catalog.json")[236];
const viewport = { width: 1440, height: 900 };
const labels = [
  "Add",
  "Request approval",
  "Auto",
  "Work in a folder",
  "Connect apps",
];
async function check(browser, local) {
  const p = await browser.newPage({
    viewport,
    serviceWorkers: "block",
    acceptDownloads: false,
  });
  const out = { errors: [], steps: [] };
  let phase = "";
  p.on("pageerror", (e) => out.errors.push(e.message));
  p.setDefaultTimeout(4200);
  try {
    await p.route(/^https?:/, (r) => {
      const req = r.request(),
        u = new URL(req.url());
      return !local &&
        req.method() === "GET" &&
        u.origin === new URL(doc).origin &&
        ["document", "script", "stylesheet", "font", "image"].includes(
          req.resourceType(),
        )
        ? r.continue()
        : r.abort();
    });
    await p.goto(
      local
        ? pathToFileURL(process.cwd() + "/index.html").href + "#" + key
        : doc,
      { waitUntil: "domcontentloaded", timeout: 24000 },
    );
    if (!local)
      await p
        .getByRole("button", { name: "Decline", exact: true })
        .first()
        .click({ timeout: 1800 })
        .catch(() => {});
    const root = p
      .locator(local ? ".detail .stage" : ".doc__section--preview .stage")
      .first();
    const btn = (name) =>
      root.getByRole("button", { name, exact: true }).last();
    const msg = root.getByRole("textbox", { name: "Message", exact: true });
    await msg.waitFor();
    await root.evaluate((e) =>
      e.scrollIntoView({ block: "center", behavior: "instant" }),
    );
    await p.waitForTimeout(600);
    let files = 0;
    p.on("filechooser", async (fc) => {
      files++;
      await fc.setFiles([]);
    });
    const snapshot = async (label) => {
      await p.waitForTimeout(320);
      out.steps.push({
        label,
        files,
        ...(await root.evaluate((el) => {
          const b = el.getBoundingClientRect();
          const name = (e) =>
            (e?.getAttribute("aria-label") || e?.innerText || "")
              .trim()
              .replace(/\s+/g, " ")
              .slice(0, 50);
          const buttons = [...el.querySelectorAll("button")].filter(
            (e) =>
              e.getBoundingClientRect().width &&
              e.getBoundingClientRect().x - b.x > 215 &&
              getComputedStyle(e).visibility === "visible" &&
              !e.closest("[inert],[aria-hidden=true]") &&
              !e.closest("[role=menu],[role=listbox]"),
          );
          return {
            buttons: buttons
              .filter((e) =>
                e.contains(
                  document.elementFromPoint(
                    e.getBoundingClientRect().x +
                      e.getBoundingClientRect().width / 2,
                    e.getBoundingClientRect().y +
                      e.getBoundingClientRect().height / 2,
                  ),
                ),
              )
              .map(name)
              .slice(0, 10),
            message: el.querySelector("textarea")?.value,
            active: name(document.activeElement),
            enabled: !el.querySelector('[aria-label="Send message"]')?.disabled,
          };
        })),
      });
    };
    const types = [
      "[role=menuitem],[role=menuitemcheckbox]",
      "[role=option]",
      "[role=option]",
      "[role=menuitemradio]",
      "[role=menuitemradio]",
    ];
    for (let i = 0; i < 5; i++) {
      let opener = labels[i];
      for (let j = 0; j < [9, 3, 7, 4, 3][i]; j++) {
        phase = labels[i] + " " + j;
        await btn(opener).click();
        await p.waitForTimeout(370);
        const menu = root
          .locator("[role=menu]:visible,[role=listbox]:visible")
          .first();
        const row = menu.locator(types[i]).nth(j);
        const n = await row.evaluate((e) => e.innerText.split("\n")[0].trim());
        await row.hover();
        await p.waitForTimeout(120);
        await row.click();
        await p.mouse.move(0, 0);
        await snapshot(phase + " " + n);
        if (i > 0 && i < 4) opener = n;
        await p.keyboard.press("Escape");
        await p.waitForTimeout(160);
      }
    }
    phase = "voice";
    await btn("Voice input").click();
    await p.waitForTimeout(450);
    await btn("Discard recording").click();
    await snapshot("cancel voice");
    await msg.fill("Quarterly");
    await msg.press("Shift+Enter");
    await msg.pressSequentially("notes");
    await snapshot("multiline");
    await msg.press("Enter");
    await snapshot("submit");
    await p.waitForTimeout(5300);
    const send = async (text) => {
      await msg.fill(text);
      await msg.press("Enter");
      await p.waitForTimeout(5700);
      const reply = await root.innerText();
      (out.custom ??= []).push({
        text,
        echoedInReply: reply.includes("“" + text + "”"),
        completed: await root.getByRole("button", { name: /Worked for/ }).count(),
      });
    };
    await send("Review mock draft");
  } catch (e) {
    out.errors.push(phase + " " + e.message.slice(0, 260));
  } finally {
    await p.close();
  }
  return out;
}
(async () => {
  let b = await chromium.launch({
    executablePath: process.env.CHROME_BIN || undefined,
  });
  try {
    const [reference, local] = await Promise.all([
      check(b, false),
      check(b, true),
    ]);
    fs.mkdirSync("artifacts", { recursive: true });
    fs.writeFileSync(
      "artifacts/home-actions.json",
      JSON.stringify(
        {
          doc,
          viewport,
          browser: b.version(),
          date: new Date().toISOString(),
          reference,
          local,
        },
        null,
        2,
      ) + "\n",
    );
    console.log(reference.errors, local.errors);
  } finally {
    await b.close();
  }
})();
