// Local browser regression tests for draft menus, folder controls and message entry.
const { chromium } = require("playwright");
const { pathToFileURL } = require("node:url");
const { resolve } = require("node:path");
const assert = require("node:assert/strict");
const catalog = require("./catalog.json");
const url = pathToFileURL(resolve(__dirname, "index.html")).href;
const list = [
  15, 77, 96, 200, 201, 202, 220, 226, 227, 228, 229, 230, 236, 237,
];
const args = process.argv.slice(2);
const queue = list.filter((i) => !args.length || args.includes(catalog[i].key));
assert(queue.length);
const total = queue.length,
  expected = total * 3 - Number(queue.includes(220));
const scenarios = [
  [
    "Add",
    "menu",
    "Add to the chat",
    "Files and folders",
    "Attach Claude",
    "PDF",
    "Add",
    9,
  ],
  [
    "Request approval",
    "listbox",
    "How should actions be approved?",
    "Request approval",
    "Approve for me",
    "Full access",
    "Approve for me",
    3,
  ],
  [
    "Auto",
    "listbox",
    "Select a model",
    "Auto",
    "Claude Fable 5.1",
    "GPT-5 mini",
    "Claude Fable 5.1",
    7,
  ],
];
async function test(p, i) {
  const key = catalog[i].key;
  await p.goto(url + "#" + key);
  const draft = p
    .locator('.detail [data-demo="' + key + '"] .draftArea')
    .first();
  await draft.waitFor();
  const btn = (name) =>
    draft.getByRole("button", { name, exact: true }).first();
  const press = (k) => p.keyboard.press(k);
  const focused = async (el) =>
    assert.ok(await el.evaluate((b) => document.activeElement === b));
  const current = async (popup, n, title) => {
    await focused(popup);
    const actual = await popup.evaluate((el) => {
      const item = document.getElementById(
        el.getAttribute("aria-activedescendant"),
      );
      if (!item || !el.contains(item)) return null;
      return [
        Array.from(
          el.querySelectorAll("[role=option],[role^=menuitem]"),
        ).indexOf(item),
        item.getAttribute("aria-label") || item.innerText.trim(),
      ];
    });
    assert.ok(actual);
    assert.equal(actual[0], n);
    assert.ok(actual[1].startsWith(title));
  };
  let checks = 0;
  for (const [
    name,
    role,
    heading,
    first,
    second,
    last,
    result,
    length,
  ] of scenarios) {
    if (i === 220 && name === "Auto") {
      assert.equal(await btn(name).count(), 0);
      continue;
    }
    let button = btn(name);
    const popup = draft.getByRole(role, { name: heading, exact: true });
    await button.click();
    await current(popup, 0, first);
    await p.mouse.move(1380, 1150);
    await press("Escape");
    await focused(button);
    await button.press("Enter");
    await current(popup, 0, first);
    for (const [k, n, s] of [
      ["ArrowDown", 1, second],
      ["End", length - 1, last],
      ["ArrowDown", length - 1, last],
      ["Home", 0, first],
      ["ArrowUp", 0, first],
      ["Home", 0, first],
      ["ArrowDown", 1, second],
    ]) {
      await press(k);
      await current(popup, n, s);
    }
    await press("Enter");
    await focused(btn(result));
    assert.equal(await popup.count(), 0);
    checks++;
  }
  await btn("Add").press("Enter");
  const menu = draft.getByRole("menu", { name: "Add to the chat" });
  const plan = draft.getByRole("menuitemcheckbox", { name: /Plan mode/ });
  assert.equal(await plan.getAttribute("aria-checked"), "false");
  await plan.click();
  await btn("Add").press("Enter");
  await current(menu, 4, "Plan mode");
  assert.equal(await plan.getAttribute("aria-checked"), "true");
  await press("Enter");
  await btn("Add").press("Enter");
  await current(menu, 0, "Files and folders");
  await press("Escape");
  const home = [236, 237].includes(i);
  if (home || i === 77) {
    await btn("Work in a folder").press("Enter");
    await press("End");
    await press("ArrowDown");
    if (home)
      await focused(
        draft.getByRole("menuitemradio", { name: "Q3 Campaign", exact: true }),
      );
    else
      await current(
        draft.getByRole("listbox", { name: "Work in a folder" }),
        3,
        "Research",
      );
    await press("End");
    await press("Enter");
    await focused(btn("Research"));
  }
  const openApps = async () => {
    if (home || i === 77) await btn("Connect apps").press("Enter");
    else {
      await btn("Add").press("Enter");
      await press("ArrowDown");
      await press("ArrowDown");
      await press("Enter");
    }
  };
  await openApps();
  await press("ArrowDown");
  await press("Enter");
  await focused(btn(home || i === 77 ? "Connect apps" : "Add"));
  await openApps();
  assert.equal(
    await draft
      .getByRole(home ? "menuitemradio" : "menuitemcheckbox", { name: "Slack" })
      .getAttribute("aria-checked"),
    "true",
  );
  await press("Escape");
  const msg = draft.getByRole("textbox", { name: "Message", exact: true });
  assert.ok(await btn("Send message").isDisabled());
  await msg.fill("Hi");
  await press("Shift+Enter");
  await p.keyboard.insertText("again");
  await msg.evaluate((t) =>
    t.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: "Enter",
        isComposing: true,
        bubbles: true,
        cancelable: true,
      }),
    ),
  );
  assert.equal(await msg.inputValue(), "Hi\nagain");
  assert.ok(await btn("Send message").isEnabled());
  await btn("Voice input").click();
  await p.waitForTimeout(420);
  await btn("Use recording").click();
  await focused(msg);
  assert.ok((await msg.inputValue()).startsWith("Hi\nagain Draft"));
  await press("Enter");
  assert.equal(await msg.inputValue(), "");
  await focused(msg);
  return checks;
}
(async () => {
  const b = await chromium.launch(
    process.env.CHROME_BIN ? { executablePath: process.env.CHROME_BIN } : {},
  );
  try {
    const ctx = await b.newContext({
      viewport: { width: 1440, height: 1430 },
      serviceWorkers: "block",
      acceptDownloads: false,
    });
    await ctx.route(/^https?:/, (r) => r.abort());
    let screens = 0,
      menus = 0;
    const errors = [];
    await Promise.all(
      Array.from({ length: 2 }, async () => {
        const p = await ctx.newPage();
        p.setDefaultTimeout(6000);
        p.on("pageerror", (e) => errors.push(e.message));
        while (queue.length) {
          const i = queue.shift();
          try {
            const count = await test(p, i);
            menus += count;
            screens++;
          } catch (e) {
            errors.push([catalog[i].key, e.stack.slice(0, 480)]);
          }
        }
      }),
    );
    if (errors.length) console.error(errors);
    console.log(
      "Composers",
      screens,
      "of",
      total,
      "menus",
      menus,
      "errors",
      errors.length,
    );
    assert.equal(screens, total);
    assert.equal(menus, expected);
    assert.equal(errors.length, 0);
  } finally {
    await b.close();
  }
})();
