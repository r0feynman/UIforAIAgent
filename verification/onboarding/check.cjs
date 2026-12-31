const { chromium } = require("playwright");
const fs = require("node:fs"),
  { resolve } = require("node:path"),
  { pathToFileURL } = require("node:url");
const catalog = require("../../catalog.json"),
  viewport = { width: 1440, height: 900 };
const out = resolve("artifacts", process.env.RUN || "onboarding");
fs.mkdirSync(out, { recursive: true });
async function run(b, id, remote) {
  const ctx = await b.newContext({
    viewport,
    locale: "en-US",
    timezoneId: "Asia/Seoul",
    serviceWorkers: "block",
    acceptDownloads: false,
  });
  await ctx.route(/^https?:/, (r) => {
    const q = r.request(),
      u = new URL(q.url());
    if (
      !remote ||
      q.method() !== "GET" ||
      u.origin !== "https://www.affectui.com" ||
      (q.isNavigationRequest() &&
        !u.pathname.startsWith("/screens/onboarding-"))
    )
      return r.abort();
    return r.continue();
  });
  const p = await ctx.newPage(),
    root = p.locator(
      remote ? ".doc__section--preview .stage" : ".detail .stage",
    ),
    log = {
      id,
      time: new Date().toISOString(),
      browser: b.version(),
      viewport,
      steps: [],
      errors: [],
    };
  p.setDefaultTimeout(4500);
  p.on("pageerror", (e) => log.errors.push(e.message));
  const wait = (n) => p.waitForTimeout(n),
    btn = (s) => root.getByRole("button", { name: s, exact: true }),
    inp = root.locator("input").first();
  const stamp = async (label, delay = 200) => {
    await wait(delay);
    const key = remote
      ? p.url().split("/").pop()
      : new URL(p.url()).hash.slice(1);
    const data = await root.evaluate((e) => {
      const f = e.getBoundingClientRect(),
        els = [
          ...e.querySelectorAll(
            "input,button,a,[role=img],[role=radio],[role=switch],[role=radiogroup]",
          ),
        ];
      const nodes = els
        .filter((n) => n.getBoundingClientRect().width)
        .map((n) => {
          const r = n.getBoundingClientRect(),
            name = (n.getAttribute("aria-label") || n.innerText || "")
              .replace(/\s+/g, " ")
              .trim();
          return [
            name,
            n.value || "",
            !!n.disabled,
            n.getAttribute("aria-checked"),
            n === document.activeElement,
            [r.left - f.left, r.top - f.top, r.width, r.height].map(
              (x) => +x.toFixed(2),
            ),
            n.contains(
              document.elementFromPoint(
                r.left + r.width / 2,
                r.top + r.height / 2,
              ),
            ),
          ];
        });
      const text = e.innerText.replace(/\s+/g, " "),
        answer = text
          .split("mid-month? ")[1]
          ?.split(/ Not sure\?| It answers/)[0];
      return {
        nodes,
        answer,
        invalid: text.includes("doesn't look like a domain"),
        live: text.includes("Live"),
        alias: text.includes("The first name"),
        handover: text.includes("It answers everything itself"),
        motion: [
          ...new Set(
            e
              .getAnimations({ subtree: true })
              .map(
                (a) =>
                  (a.transitionProperty || a.animationName) +
                  "/" +
                  a.effect.getTiming().duration,
              ),
          ),
        ],
      };
    });
    log.steps.push({ label, key, ...data });
  };
  const visit = async () => {
    await p.mouse.move(1400, 380);
    await p.goto("about:blank");
    await p.goto(
      remote
        ? catalog[id].doc
        : pathToFileURL(resolve(process.env.GALLERY || "index.html")).href +
            "#" +
            catalog[id].key,
      { waitUntil: "domcontentloaded", timeout: 20000 },
    );
    await root.locator("button").first().waitFor({ timeout: 10000 });
    await root.evaluate(async (e) => {
      e.scrollIntoView({ block: "center", behavior: "instant" });
      await document.fonts.ready;
    });
    const c = p.getByRole("button", { name: "Decline" }).first();
    if (remote && (await c.isVisible())) await c.click();
    await wait(340);
  };
  const click = async (s, delay) => {
    await btn(s).hover();
    await wait(120);
    await p.mouse.move(1400, 380);
    await btn(s).click();
    if (delay >= 850) {
      await wait(900);
      await root.evaluate((e) =>
        e.scrollIntoView({ block: "center", behavior: "instant" }),
      );
      await p.mouse.move(1400, 380);
      await stamp(s, 3000);
    } else await stamp(s, delay);
  };
  const add = async (v, name) => {
    await inp.fill(v);
    if (name) await btn(name).click();
    else await inp.press("Enter");
    await stamp("add " + v, 480);
  };
  try {
    await visit();
    await stamp("ready", 3650);
    await root.screenshot({
      path: resolve(out, id + (remote ? "-ref" : "-local") + ".png"),
    });
    if (id === 251 || id === 248) {
      await visit();
      await inp.focus();
      if (id === 251) {
        await add("bad");
        await add("https://www.foobar.com/docs");
        await add("FOOBAR.com");
        await add("hi.net", "Add domain");
        await click("Remove foobar.com", 500);
      } else {
        await add("Northwind");
        await add("NORTHWIND");
        await add("Bit", "Add name");
        await click("Remove Northwind", 500);
      }
      await click("Continue", 850);
      await click("Back", 850);
    } else if (id === 250) {
      for (let a of ["Friendly", "Formal", "Neutral"])
        for (let x of ["Short", "Balanced", "Detailed"]) {
          await root.getByRole("radio", { name: a }).click();
          await root.getByRole("radio", { name: x }).click();
          await stamp(a + x, 300);
        }
      await p.keyboard.press("ArrowRight");
      await stamp("wrap");
      await inp.fill("");
      await stamp("empty");
      await inp.fill("Sky");
      const email = root.locator("input").last();
      await email.fill("bad");
      await stamp("invalid");
      const sw = root.getByRole("switch");
      await sw.click();
      await stamp("off", 450);
      await sw.press("Space");
      await stamp("on", 450);
      await email.fill("support@code.com");
      await stamp("valid");
      await click("Continue", 850);
      await click("Back", 850);
    } else {
      for (let k of [
        "Edit learns from",
        "Edit name",
        "Edit voice",
        "Edit hands over to",
        "Open dashboard",
        "Back",
      ]) {
        await visit();
        await click(k, 900);
      }
    }
  } catch (e) {
    log.errors.push(e.message.slice(0, 240));
  } finally {
    fs.writeFileSync(
      resolve(out, id + (remote ? "-ref" : "-local") + ".json"),
      JSON.stringify(log),
    );
    await ctx.close();
  }
  console.log(id, remote, log.steps.length, log.errors);
  if (log.errors.length) process.exitCode = 1;
}
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROME_BIN || undefined,
  });
  try {
    await Promise.all(
      [248, 249, 250, 251].map((i) =>
        run(b, i, process.argv.includes("--reference")),
      ),
    );
  } finally {
    await b.close();
  }
})();
