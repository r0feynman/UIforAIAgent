const { chromium } = require("playwright"),
  fs = require("fs"),
  { pathToFileURL } = require("url");
const viewport = { width: 1440, height: 900 };
async function run(b, id, local, branch) {
  const { doc, key } = require("../catalog.json")[id];
  const p = await b.newPage({
      viewport,
      serviceWorkers: "block",
      acceptDownloads: false,
    }),
    out = { doc, branch, states: [], errors: [], downloads: [] };
  p.setDefaultTimeout(10300);
  p.on("pageerror", (e) => out.errors.push(e.message));
  p.on("download", (d) => out.downloads.push(d.suggestedFilename()));
  await p.addInitScript(() => {
    window.writes = [];
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: async (t) => window.writes.push(t.length) },
    });
  });
  const root = p
      .locator(local ? ".detail .stage" : ".doc__section--preview .stage")
      .first(),
    button = (name) => root.getByRole("button", { name, exact: true }).last(),
    wait = (n) => p.waitForTimeout(n);
  let phase = "initial";
  async function snap(label, ms = 320) {
    phase = label;
    await wait(ms);
    const data = await root.evaluate((el) => {
      const b = el.getBoundingClientRect(),
        active = document.activeElement;
      const name = (e) =>
        (e?.getAttribute("aria-label") || e?.innerText || "")
          .trim()
          .replace(/\s+/g, " ")
          .slice(0, 80);
      const box = (r) =>
        [r.x - b.x, r.y - b.y, r.width, r.height].map((v) => +v.toFixed(2));
      const controls = [
        ...el.querySelectorAll(
          "textarea,input[aria-label],button,[role=listitem],[role=separator],[role=tab],[role=menu],[role=listbox],input[type=range]",
        ),
      ].flatMap((e) => {
        const r = e.getBoundingClientRect();
        if (
          !r.width ||
          r.x - b.x < 36 ||
          getComputedStyle(e).visibility !== "visible" ||
          e.closest("[aria-hidden=true],[inert]") ||
          e.parentElement.closest("[role=menu],[role=listbox]")
        )
          return [];
        const hit = e.contains(
          document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2),
        );
        return [
          [
            name(e),
            e.getAttribute("role") || e.tagName,
            ...box(r),
            hit,
            !!e.disabled,
            e.getAttribute("aria-pressed") ||
              e.getAttribute("aria-checked") ||
              e.getAttribute("aria-selected") ||
              e.getAttribute("aria-valuenow") ||
              e.value ||
              null,
          ],
        ];
      });
      const menu = [...el.querySelectorAll("[role=menu],[role=listbox]")].find(
        (node) =>
          node.getBoundingClientRect().width &&
          getComputedStyle(node).visibility === "visible" &&
          !node.closest('[aria-hidden="true"],[inert]'),
      );
      const motion = [...el.getAnimations({ subtree: true })]
        .filter(
          (a) =>
            a.playState === "running" &&
            a.effect.getTiming().iterations !== Infinity,
        )
        .map((a) => [
          a.transitionProperty || a.animationName || "web",
          a.effect.getTiming().duration,
        ]);
      return {
        focus: el.contains(active) ? name(active) : "",
        active: name(
          document.getElementById(
            active?.getAttribute("aria-activedescendant"),
          ),
        ),
        menu: menu?.innerText.slice(0, 240),
        controls,
        text: el.innerText.trim().slice(-580),
        writes: window.writes,
        motion: [...new Set(motion.map((v) => v.join(" ")))],
      };
    });
    out.states.push({ label, ...data });
  }
  async function click(name, ms = 340) {
    phase = name;
    await button(name).click();
    await snap(name, ms);
  }
  async function keypress(key, ms) {
    await p.keyboard.press(key);
    await snap(key, ms);
  }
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
      { waitUntil: "domcontentloaded", timeout: 24000 },
    );
    if (!local)
      await p
        .getByRole("button", { name: "Decline", exact: true })
        .first()
        .click({ timeout: 1800 })
        .catch(() => {});
    await root.getByRole("textbox", { name: "Message" }).waitFor();
    await root.evaluate((e) =>
      e.scrollIntoView({ block: "center", behavior: "instant" }),
    );
    await snap("initial", 590);
    if (branch === "header") {
      if (id === 227 || id === 230) {
        const handle = root.getByRole("separator", { name: "Resize the chat" });
        await handle.focus();
        for (const k of ["ArrowRight", "Home", "End", "ArrowLeft"])
          await keypress(k, 180);
        await handle.dblclick();
        await snap("reset");
      }
      await click("History");
      await keypress("Escape", 240);
      await click("New chat");
    } else if (branch === "menus") {
      for (let n of ["Add", "Request approval", "Auto"]) {
        await click(n, 150);
        await keypress("End", 260);
        await keypress("Home", 100);
        await keypress("ArrowDown", 100);
        await keypress("Escape", 380);
      }
      await click("Voice input", 490);
      await click("Discard recording");
      let msg = root.getByRole("textbox", { name: "Message" });
      await msg.fill("Demo");
      await keypress("Shift+Enter");
      await msg.pressSequentially("draft");
      await keypress("Enter", 500);
    } else if (id === 230) {
      await snap("built", 3000);
      await snap("testing", 4100);
      await snap("flagged", 5300);
      await snap("retest", 5500);
      await button("Run live test").waitFor({ timeout: 17000 });
      await snap("passed");
      for (let n of ["Output", "Input"]) {
        await root.getByRole("tab", { name: n, exact: true }).click();
        await snap(n);
      }
      await keypress("ArrowRight", 250);
      for (let n of [
        "Zoom out",
        "Fit to view",
        "Follow the run",
        "Logs",
        "Logs",
        "Publish",
        "Not yet",
        "Test workflow",
      ])
        await click(n, 460);
      await snap("replay", 6500);
    } else if (id === 226) {
      await button("Connect HubSpot").waitFor();
      await snap("paused");
      if (!branch) {
        await click("Zoom in");
        await click("Zoom out");
        await click("Fit to view");
        let node = root
          .getByRole("listitem")
          .filter({ hasText: "Orchestrator" })
          .first();
        await node.focus();
        await keypress("ArrowDown");
        await keypress("ArrowRight");
        await keypress("Enter");
        await keypress("Escape");
      }
      for (let n of branch
        ? ["Skip the pipeline", "Skip the monthly chart", "Review first"]
        : ["Connect HubSpot", "Retry now", "Approve & send"])
        await click(n);
      await snap("complete", 2300);
      await click("Run again");
    } else if (id === 227) {
      await button("Apply and test").waitFor();
      await snap("failed");
      if (branch) {
        await click("Not now");
        await click("Apply the fix");
        await click("Not yet");
        await click("Save the connection");
      } else {
        await click("Apply and test");
        await click("Save connection");
        await click("Re-run the 3 failed posts");
      }
      await snap("completed", 1500);
    } else if (branch === 0) {
      for (let n of [
        "Good answer",
        "Good answer",
        "Copy answer",
        "Download chart",
        "Try again",
      ])
        await click(n, 190);
      if (id === 228) {
        let r = await root.boundingBox();
        await p.mouse.move(r.x + 328, r.y + 251);
        await snap("hover");
        await p.mouse.down();
        await p.mouse.move(r.x + 469, r.y + 251, { steps: 9 });
        await snap("drag");
        await p.mouse.up();
        await snap("release");
      } else {
        await button("OpenAI: $7,000").hover();
        await snap("hover");
        await click("OpenAI: $7,000");
      }
      await snap("selection", 250);
      await p.keyboard.type("Explain the trend");
      await keypress("Enter", 2900);
    } else {
      await click(
        (id === 228
          ? ["Split it by region", "Forecast Q4", "Why did week 35 jump?"]
          : [
              "Where can we save?",
              "Show the trend",
              "Which team spends most?",
            ])[branch - 1],
      );
      await snap("follow-up", 2800);
      if (id === 229 && branch === 1) {
        for (let [j, k] of ["ArrowRight", "End"].entries()) {
          await root.getByRole("slider").nth(j).focus();
          await keypress(k);
        }
        await root.getByRole("switch").last().click();
        await snap("batch");
      }
    }
  } catch (e) {
    out.errors.push(phase + " " + e.message.slice(0, 240));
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
    for (let branch of process.argv.slice(2)) {
      branch = isNaN(+branch) ? branch : +branch;
      await Promise.all(
        (branch === "header"
          ? [226, 227, 230]
          : branch === "weekly"
            ? [230]
            : branch === "menus"
              ? [226, 227, 228, 229, 230]
              : branch > 1
                ? [228, 229]
                : [226, 227, 228, 229]
        ).map(async (id) => {
          const [reference, local] = await Promise.all([
            run(b, id, false, branch),
            run(b, id, true, branch),
          ]);
          const data = {
            id,
            branch,
            viewport,
            browser: b.version(),
            date: new Date().toISOString(),
            reference,
            local,
          };
          fs.writeFileSync(
            "artifacts/chat-" + id + "-" + branch + ".json",
            JSON.stringify(data) + "\n",
          );
          console.log(
            id,
            branch,
            reference.states.length,
            local.states.length,
            reference.errors,
            local.errors,
          );
        }),
      );
    }
  } finally {
    await b.close();
  }
})();
