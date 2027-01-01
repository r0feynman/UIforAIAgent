// Run after node build.mjs. Requires Playwright, like navigation.cjs.
// The assertions exercise local state transitions. They do not certify visual parity.
const { chromium } = require("playwright");
const { resolve } = require("node:path");
const { pathToFileURL } = require("node:url");
const assert = require("node:assert/strict");
const { key } = require("./catalog.json")[235];
async function run(browser) {
  const p = await browser.newPage({
    viewport: { width: 1440, height: 1430 },
    serviceWorkers: "block",
    acceptDownloads: false,
  });
  await p.route(/^https?:/, (route) => route.abort());
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.setDefaultTimeout(3500);
  const url = pathToFileURL(resolve(__dirname, "index.html")).href + "#" + key;
  const root = p.locator(".detail .xu");
  const role = (role, name) =>
    root.getByRole(role, { name, exact: true }).first();
  const btn = (name) => role("button", name);
  const press = (k) => p.keyboard.press(k);
  const tap = (name) => btn(name).click();
  const expectFocus = async (t) => {
    await t.evaluate((el) => {
      if (el !== document.activeElement)
        throw Error(
          "Unexpected focus on " +
            document.activeElement.outerHTML.slice(0, 110),
        );
    });
  };
  const go = async () => {
    await p.goto(url);
    await root.waitFor();
    await root.evaluate((el) => {
      el.parentElement.style.width = "894px";
      el.scrollIntoView({ block: "center", behavior: "instant" });
    });
    await p.waitForTimeout(480);
  };
  await go();
  for (let [label, home, lo, hi, sign] of [
    ["sidebar", 272, 220, 380, 1],
    ["workspace", 360, 280, 560, -1],
  ]) {
    const separator = role("separator", "Resize " + label);
    const size = async (n) =>
      assert.equal(await separator.getAttribute("aria-valuenow"), String(n));
    await separator.focus();
    await size(home);
    for (let [k, n] of [
      ["ArrowRight", home + 16 * sign],
      ["Shift+ArrowLeft", home - 32 * sign],
      ["End", hi],
      ["Home", lo],
    ]) {
      await press(k);
      await size(n);
    }
    await separator.dblclick();
    await size(home);
    // Wait for the grip to settle at its reset position before dragging.
    await separator.hover();
    const b = await separator.boundingBox(),
      x = b.x + b.width / 2,
      y = b.y + 90;
    await p.mouse.move(x, y);
    await p.mouse.down();
    await p.mouse.move(x + 45, y, { steps: 6 });
    await p.mouse.up();
    await size(home + sign * 72);
    await separator.dblclick();
    await size(home);
  }
  await tap("affectui");
  await expectFocus(role("menuitem", "Invite people"));
  await press("End");
  await press("ArrowRight");
  await expectFocus(role("menuitemradio", "affectui Pro · 8 members"));
  await press("End");
  await expectFocus(role("menuitem", "Create workspace"));
  await press("ArrowLeft");
  await expectFocus(role("menuitem", "Switch workspace"));
  await press("ArrowUp");
  await press("ArrowRight");
  await expectFocus(role("menuitem", "Documentation"));
  await press("Escape");
  await press("Escape");
  await expectFocus(btn("affectui"));
  const logoColor = () =>
    btn("affectui").evaluate((el) => getComputedStyle(el).color);
  const initialColor = await logoColor();
  await tap("AM Alex Morgan");
  await expectFocus(role("menuitem", "Language"));
  assert.equal(
    await role("menu", "AM Alex Morgan").getByRole("separator").count(),
    3,
  );
  await press("ArrowDown");
  await press("ArrowRight");
  const dark = role("menuitemradio", "Dark");
  await dark.hover();
  await expectFocus(dark);
  await press("Enter");
  await expectFocus(btn("AM Alex Morgan"));
  await tap("AM Alex Morgan");
  await press("ArrowDown");
  await press("ArrowRight");
  assert.equal(await dark.getAttribute("aria-checked"), "true");
  assert.equal(await logoColor(), initialColor);
  await press("Escape");
  await press("Escape");
  await tap("Search… ⌘K");
  const cmd = role("combobox", "Command");
  await expectFocus(cmd);
  assert.equal(await root.getByRole("option").count(), 18);
  for (let [k, expected] of [
    ["ArrowUp", "Research"],
    ["Tab", "Write an email"],
    ["Tab", "Post an update"],
    ["Tab", "New document"],
    ["Tab", "New chat"],
    ["ArrowDown", "Folders"],
  ]) {
    await press(k);
    const selected = await cmd.evaluate(
      (e) =>
        document.getElementById(e.getAttribute("aria-activedescendant"))
          .innerText,
    );
    assert.ok(selected.startsWith(expected), k + " " + selected);
  }
  await cmd.fill("q");
  assert.equal(await root.getByRole("option").count(), 3);
  await press("Escape");
  assert.equal(await cmd.inputValue(), "");
  await press("Escape");
  await expectFocus(btn("Search… ⌘K"));
  await tap("Getting started 13% done · Great start!");
  assert.equal(
    await role("heading", "Getting started").getAttribute("aria-level"),
    "3",
  );
  assert.equal(
    await role("progressbar", "Getting started progress").getAttribute(
      "aria-valuenow",
    ),
    "1",
  );
  assert.equal(
    await role("navigation", "Main menu").getByRole("button").count(),
    7,
  );
  await expectFocus(btn("Close setup guide"));
  await tap("Invite your teammates");
  await tap("Name your workspace");
  assert.ok(await btn("Invite your teammates").isEnabled());
  assert.ok(await btn("Connect your first app").isDisabled());
  await tap("Name your workspace");
  assert.ok(await btn("Connect your first app").isEnabled());
  await tap("Collapse sidebar");
  await p.waitForTimeout(520);
  await press("Shift+Tab");
  await expectFocus(btn("affectui"));
  await tap("Expand sidebar");
  await p.waitForTimeout(540);
  await press("Escape");
  await expectFocus(btn("Collapse sidebar"));
  await tap("Getting started 25% done · Great start!");
  for (let title of [
    "Connect your first app",
    "Create a folder",
    "Start your first chat",
    "Upload a file",
    "Add a profile picture",
    "Choose your notifications",
  ]) {
    await btn(title).focus();
    await press("Space");
  }
  await press("Escape");
  await expectFocus(btn("Getting started 100% done · All done!"));
  await tap("Dismiss");
  await tap("Dismiss");
  assert.equal(await btn("Dismiss").count(), 0);
  await tap("New tab");
  assert.equal(await root.getByRole("tab").count(), 2);
  await tap("N Design tokens – naming guide notion.so");
  await root.getByText("46 words · 278 characters", { exact: true }).waitFor();
  await tap("Block style");
  await expectFocus(role("menuitemradio", "Text"));
  await press("End");
  await expectFocus(role("menuitemradio", "Quote"));
  await press("Escape");
  await expectFocus(btn("Block style"));
  await tap("Link");
  await expectFocus(role("textbox", "Link address"));
  await press("Escape");
  await tap("More formatting");
  await press("End");
  await expectFocus(role("menuitem", "Clear formatting"));
  await press("Escape");
  for (let k of ["Bold", "Italic", "Underline"]) await tap(k);
  for (let k of ["Bold", "Italic", "Underline"])
    assert.equal(await btn(k).getAttribute("aria-pressed"), "true");
  const doc = root.locator(".wtDoc:visible");
  await doc.evaluate((el) => {
    el.focus();
    const text = el.querySelector("p").firstChild;
    window.getSelection().setBaseAndExtent(text, 0, text, 7);
  });
  await press("Control+k");
  await expectFocus(role("textbox", "Link address"));
  await press("Escape");
  await expectFocus(doc);
  assert.equal(await p.evaluate(() => getSelection().toString()), "Tokens ");
  await press("Control+Shift+x");
  assert.equal(await doc.locator("strike").textContent(), "Tokens ");
  await press("Control+e");
  const inlineCode = doc.locator("p span").first();
  assert.equal(await inlineCode.textContent(), "Tokens");
  assert.match(
    await inlineCode.evaluate((el) => getComputedStyle(el).fontFamily),
    /monospace/,
  );
  await root
    .getByText("45 words · 277 characters · Edited", { exact: true })
    .waitFor();
  await press("Control+z");
  await press("Control+Shift+8");
  await press("Control+Shift+7");
  await press("Control+Shift+9");
  await doc.locator("ul[data-check] li").first().waitFor();
  await tap("New tab");
  await tap("L Q3 launch checklist linear.app");
  await root.getByText("36 words · 212 characters", { exact: true }).waitFor();
  await tap("New tab");
  await tap("S Q3 launch budget sheets.google.com");
  const grid = root.getByRole("grid");
  await grid.focus();
  await press("ArrowDown");
  await press("F2");
  const edit = role("textbox", "Edit A3");
  await expectFocus(edit);
  await edit.fill("discard");
  await press("Escape");
  await p.waitForTimeout(100);
  await expectFocus(grid);
  assert.equal(await role("textbox", "Contents of A3").inputValue(), "Social");
  await press("3");
  await expectFocus(edit);
  await press("Enter");
  await p.waitForTimeout(120);
  await expectFocus(grid);
  await press("Control+z");
  await press("ArrowUp");
  assert.equal(await role("textbox", "Contents of A3").inputValue(), "Social");
  const ref = root.getByRole("textbox", { name: /^Cell reference/ });
  const selectRange = async (address) => {
    await ref.fill(address);
    await ref.press("Enter");
    await expectFocus(grid);
  };
  const active = async (address) =>
    assert.equal(await ref.inputValue(), address);
  const read = (address) =>
    grid.locator('[id$="' + address + '"]').textContent();
  await press("Control+End");
  await active("D6");
  await press("Control+Home");
  await active("A1");
  await selectRange(" b2 ");
  await press("Shift+ArrowRight");
  await press("Shift+ArrowDown");
  await active("B2:C3");
  assert.equal(await grid.getByRole("gridcell", { selected: true }).count(), 4);
  await press("Control+a");
  assert.equal(
    await grid.getByRole("gridcell", { selected: true }).count(),
    24,
  );
  await selectRange("B3");
  await tap("Rows and columns");
  await press("Enter");
  await expectFocus(grid);
  await active("B4");
  assert.equal(await read("D7"), "$15,700.00");
  await press("Control+z");
  await active("B4");
  await selectRange("D2");
  const formula = role("textbox", "Contents of D2");
  await formula.fill("=B2*C2+2");
  assert.equal(await read("D2"), "=B2*C2+2");
  await formula.press("Enter");
  await active("D3");
  assert.equal(await read("D2"), "$7,202.00");
  assert.equal(await read("D6"), "$15,702.00");
  await press("Control+z");
  assert.equal(await read("D6"), "$15,700.00");
  await selectRange("B3");
  await press("Shift+F10");
  const mod = await p.evaluate(() => navigator.platform.includes("Mac") ? "⌘" : "Ctrl+");
  await expectFocus(role("menuitem", "Cut " + mod + "X"));
  await press("End");
  await press("ArrowRight");
  await expectFocus(role("menuitemcheckbox", "Bold " + mod + "B"));
  await press("End");
  await press("Enter");
  await expectFocus(grid);
  assert.equal(await read("B3"), "$800.00");
  await press("Control+z");
  await selectRange("B2:C3");
  await press("Shift+F10");
  await press("End");
  await press("ArrowUp");
  await press("ArrowUp");
  await press("ArrowRight");
  await press("ArrowDown");
  await expectFocus(role("menuitem", "Delete rows"));
  await press("Enter");
  await expectFocus(grid);
  await active("B2");
  assert.equal(await read("D4"), "$3,700.00");
  await press("Control+z");
  assert.equal(await read("D6"), "$15,700.00");
  await root.getByRole("tab").last().focus();
  await press("Home");
  await expectFocus(role("tab", "New tab"));
  await press("ArrowLeft");
  await expectFocus(role("tab", "q3-launch-budget.csv"));
  await press("ArrowRight");
  for (let i = 0; i < 4; i++) await press("Delete");
  await p.waitForTimeout(480);
  await expectFocus(btn("Open workspace"));
  await tap("Open workspace");
  await p.waitForTimeout(520);
  assert.equal(await root.getByRole("tab").count(), 1);
  const copied = [];
  await p.exposeFunction("testCopy", (text) => copied.push(text));
  await p.evaluate(() =>
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: window.testCopy },
    }),
  );
  for (const [name, files] of [
    [
      "Q3 Campaign",
      [
        "Campaign-Brief",
        "Launch-Plan",
        "Media-Budget",
        "Ad-Copy",
        "Results-Q2",
      ],
    ],
    ["Brand assets", ["Brand-Guidelines", "Tone-of-Voice", "Logo-Usage"]],
    [
      "Hiring",
      ["Job-Description", "Candidates", "Interview-Guide", "Offer-Template"],
    ],
    ["Research", ["Market-Study", "Survey-Results"]],
  ]) {
    await btn(name).press("Enter");
    await role("heading", name).waitFor();
    const tiles = root.locator(".pfTile");
    assert.deepEqual(
      await tiles.evaluateAll((nodes) => nodes.map((n) => n.title)),
      files,
    );
    await role("separator", "Resize sidebar").focus();
    for (const label of ["Files", "Files", "More"]) {
      await press("Tab");
      assert.equal(
        await p.evaluate(
          () =>
            document.activeElement.getAttribute("aria-label") ||
            document.activeElement.innerText,
        ),
        label,
      );
    }
    await press("ArrowUp");
    await expectFocus(role("menuitem", "Delete folder"));
    await press("ArrowDown");
    await expectFocus(role("menuitem", "Rename"));
    await press("c");
    await expectFocus(role("menuitem", "Copy link"));
    await press("Enter");
    await root.getByRole("status").filter({ hasText: "Link copied" }).waitFor();
    await p.waitForFunction(
      () => document.activeElement.getAttribute("aria-label") === "More",
    );
    assert.equal(new URL(copied.at(-1)).searchParams.get("folder"), name);
    await press("Space");
    await press("Tab");
    await expectFocus(btn("Share"));
    assert.equal(await root.getByRole("menu").count(), 0);
    await press("Tab");
    // Subscribe before the focus check so Chromium arms file interception
    // before Enter dispatches a synchronous click on the hidden input.
    const [chooser] = await Promise.all([
      p.waitForEvent("filechooser"),
      (async () => {
        await expectFocus(btn("Upload files"));
        await press("Enter");
      })(),
    ]);
    assert.ok(chooser.isMultiple());
    await chooser.setFiles([]);
    await tiles.first().focus();
    for (let i = 0; i < files.length; i++) {
      if (i) await press("Tab");
      await press("Space");
      await expectFocus(tiles.nth(i));
    }
  }
  await p.goBack();
  await role("heading", "Hiring").waitFor();
  await p.goForward();
  await role("heading", "Research").waitFor();
  await btn("Files").click();
  await p.waitForURL("**#files");
  await p.goto(url);
  await p.reload();
  await root.waitFor();
  for (const [width, expected] of [
    [1440, 894],
    [1024, 702],
    [861, 539],
    [860, 804],
    [641, 585],
    [640, 608],
    [390, 358],
  ]) {
    await p.setViewportSize({ width, height: 844 });
    await p.waitForFunction(
      (target) => {
        const node = document.querySelector(".detail .xu");
        const box = node.getBoundingClientRect();
        return (
          Math.abs(box.width - target) < 0.1 &&
          Math.abs(box.height - target * 0.625) < 0.1 &&
          node.parentElement.scrollWidth === node.parentElement.clientWidth
        );
      },
      expected,
      { timeout: 3500 },
    );
    await tap("AM Alex Morgan");
    await p.waitForTimeout(260);
    const language = role("menuitem", "Language");
    assert.ok(Math.abs((await language.boundingBox()).width - 312) < 1);
    await press("ArrowRight");
    await p.waitForTimeout(220);
    const english = role("menuitemradio", "English");
    assert.ok(Math.abs((await english.boundingBox()).width - 160) < 1);
    await english.click({ trial: true });
    await press("Escape");
    await press("Escape");
  }
  assert.deepEqual(errors, []);
  console.log("App Shell state and keyboard checks passed");
}
(async () => {
  const browser = await chromium.launch(
    process.env.CHROME_BIN ? { executablePath: process.env.CHROME_BIN } : {},
  );
  try {
    await run(browser);
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
