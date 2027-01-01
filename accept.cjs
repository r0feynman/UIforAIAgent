const { chromium } = require("playwright");
const { resolve } = require("node:path");
const { pathToFileURL } = require("node:url");
const assert = require("node:assert/strict");
const cat = require("./catalog.json");
(async () => {
  const browser = await chromium.launch(
    process.env.CHROME_BIN ? { executablePath: process.env.CHROME_BIN } : {},
  );
  try {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 1300 },
    });
    page.setDefaultTimeout(9000);
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const root = page.locator(".detail .xu");
    const button = (text) =>
      root.getByRole("button", { name: text, exact: true }).first();
    const tap = (s) => button(s).click();
    const choose = (s) =>
      root
        .getByRole("menuitem", { name: s, exact: true })
        .or(root.getByRole("option", { name: s, exact: true }))
        .first()
        .click();
    const go = async (i) => {
      await page.goto(
        pathToFileURL(resolve("index.html")).href +
          "?example=" +
          i +
          "#" +
          cat[i].key,
      );
      await root.waitFor();
    };
    for (const screen of [
      202, 212, 214, 216, 218, 219, 220, 222, 223, 224, 226, 228, 229, 230, 232,
      236, 239, 240, 242, 244, 253,
    ]) {
      await go(screen);
      const person = root
        .locator(
          '.workspaceAccount button[title="Alex Morgan"],.workspaceAccount button[aria-label="AM Alex Morgan"]',
        )
        .first();
      await person.press("Enter");
      const menu = root.locator(".secAccount");
      await menu.waitFor();
      assert.equal(await menu.getByRole("menuitem").count(), 8);
      for (const [title, item] of [
        ["Language", "English"],
        ["Appearance", "System"],
        ["Learn more", "Documentation"],
      ]) {
        const entry = menu.getByRole("menuitem", { name: title, exact: true });
        await entry.press("ArrowRight");
        const child = root.locator(".secNested");
        await child.waitFor();
        assert.equal(
          await child.evaluate((n) => n.contains(document.activeElement)),
          true,
        );
        assert.equal(
          await child.evaluate(
            (n) =>
              document.activeElement.getAttribute("aria-label") ||
              document.activeElement.innerText.trim(),
          ),
          item,
        );
        await page.keyboard.press("Escape");
        assert.ok(await entry.evaluate((n) => n === document.activeElement));
      }
      await page.keyboard.press("Escape");
      assert.ok(await person.evaluate((n) => n === document.activeElement));
    }
    for (const [id, links] of [
      [218, ["Overview", "Executions", "Workflows", "Tools"]],
      [223, ["Overview", "Executions", "Guardrails"]],
      [224, ["Overview", "Executions", "Workflows"]],
      [253, ["Overview"]],
    ]) {
      await go(id);
      for (const name of links) {
        const entry = root
          .locator(".xnav")
          .getByRole("button", { name, exact: true });
        const initial = page.url();
        await entry.click();
        await entry.press("Enter");
        await page.waitForTimeout(150);
        assert.equal(page.url(), initial);
        assert.ok(await entry.evaluate((n) => n === document.activeElement));
      }
    }
    for (const id of [226, 230]) {
      await go(id);
      const input = root.getByRole("textbox", { name: "Message" });
      await tap("Voice input");
      await button("Discard recording").press("Enter");
      assert.equal(await input.inputValue(), "");
      assert.ok(await input.evaluate((e) => e === document.activeElement));
      await button("Voice input").press("Enter");
      await page.waitForTimeout(1150);
      await tap("Use recording");
      assert.match(await input.inputValue(), /^Draft a short/);
      assert.ok(await input.evaluate((e) => e === document.activeElement));
    }
    {
      await go(226);
      const graph = root.locator(".rfGraph");
      const cards = graph.getByRole("listitem");
      assert.equal(await cards.count(), 5);
      for (const card of await cards.all()) {
        await card.press("Enter");
        await button("Close").press("Enter");
        await root.locator(".rfDetails").waitFor({ state: "hidden" });
      }
      await cards.first().press("ArrowRight");
      assert.ok(
        await cards.nth(1).evaluate((e) => e === document.activeElement),
      );
      await page.keyboard.press("ArrowUp");
      assert.ok(
        await cards.first().evaluate((e) => e === document.activeElement),
      );
      const size = async () => {
        // Wait for the graph to finish fitting after a details panel closes.
        await graph.evaluate(async (el) => {
          await new Promise(requestAnimationFrame);
          await Promise.all(el.getAnimations().map((a) => a.finished));
        });
        return Math.round((await cards.first().boundingBox()).width);
      };
      const initial = await size();
      await tap("Zoom out");
      await page.waitForTimeout(680);
      assert.ok((await size()) < initial);
      await tap("Fit to view");
      await page.waitForTimeout(680);
      assert.equal(await size(), initial);
      await tap("Run again");
      await tap("Connect");
      await tap("Retry");
      await button("Review").click({ timeout: 15000 });
      await tap("Shorten it to 8 slides");
      assert.equal(await cards.last().getAttribute("tabindex"), "0");
      await button("Skip").waitFor();
      const priorGraph = await graph.elementHandle();
      const initialUrl = page.url();
      const newChat = root
        .locator(".rfHead")
        .getByRole("button", { name: "New chat" });
      await newChat.click();
      await page.waitForFunction((el) => !el.isConnected, priorGraph);
      assert.equal(page.url(), initialUrl);
      assert.ok(await newChat.evaluate((el) => el === document.activeElement));
      assert.equal(await cards.count(), 5);
      assert.equal(await button("Skip").count(), 0);
      await priorGraph.dispose();
      await root
        .locator(".xnav")
        .getByRole("button", { name: "New chat", exact: true })
        .click();
      await page.waitForURL("**#assistant-home");
    }
    for (const screen of [228, 229]) {
      await go(screen);
      const research = root.locator('button[title="Research"]').first();
      await research.press("Enter");
      await page.keyboard.press("Tab");
      await page.keyboard.press("ArrowDown");
      await root
        .getByRole("menuitem", { name: "Language", exact: true })
        .waitFor();
      await page.keyboard.press("Escape");
      assert.ok(
        await root
          .locator('button[title="Alex Morgan"]')
          .evaluate((n) => document.activeElement === n),
      );
      await tap("Expand sidebar");
      for (const name of [
        "Q3 launch messaging",
        "Q3 Campaign",
        screen === 228 ? "Q3 revenue review" : "AI spend in November",
        "Ad hooks for the linen overshirt",
        "Q3 budget split by channel",
        "Brand assets",
        "Hiring",
        "Research",
        "Onboarding email draft",
        "August content calendar",
      ]) {
        const options = button("Options for " + name);
        for (const child of [
          "Q3 Campaign",
          "Brand assets",
          "Hiring",
          "Research",
        ].includes(name)
          ? ["Section"]
          : ["Project", "Section"]) {
          await options.press("Enter");
          await root
            .getByRole("menuitem", { name: child, exact: true })
            .press("ArrowRight");
          const items = root.getByRole("menuitemradio");
          await items.first().waitFor();
          assert.equal(await items.count(), child === "Section" ? 2 : 5);
          await page.keyboard.press("End");
          assert.ok(
            await items.last().evaluate((n) => n === document.activeElement),
          );
          await page.keyboard.press("Home");
          assert.ok(
            await items.first().evaluate((n) => n === document.activeElement),
          );
          assert.equal(await items.first().getAttribute("tabindex"), "-1");
          await page.keyboard.press("Escape");
          assert.ok(
            await options.evaluate((n) => n === document.activeElement),
          );
        }
      }
    }
    {
      await go(228);
      await button("Split it by region").press("Enter");
      const europe = button("Europe: $613k");
      await europe.press("End");
      await page.keyboard.press("ArrowLeft");
      assert.ok(
        await button("Asia-Pacific: $161k").evaluate(
          (n) => document.activeElement === n,
        ),
      );
      await page.keyboard.press("Enter");
      await root
        .getByRole("dialog", { name: "Ask about Asia-Pacific" })
        .waitFor();
      await page.keyboard.press("Escape");
      await button("Forecast Q4").press("Enter");
      const month = root.getByRole("group", { name: /^Monthly revenue/ });
      await month.press("End");
      await root.getByText("Dec", { exact: true }).first().waitFor();
      await button("Good answer").nth(0).press("Enter");
    }
    {
      await go(229);
      await button("Where can we save?").press("Enter");
      const plan = root.locator(".costPlan");
      await plan.waitFor();
      assert.match(await plan.innerText(), /\$260K instead of \$357K/);
      const slide = plan.getByRole("slider");
      await slide.first().press("Home");
      await slide.first().press("ArrowRight");
      assert.match(await plan.innerText(), /−\$765/);
      await slide.last().press("End");
      await page.keyboard.press("Tab");
      await page.keyboard.press("Space");
      assert.equal(
        await plan.getByRole("switch").getAttribute("aria-checked"),
        "false",
      );
      await page.keyboard.press("Tab");
      await page.keyboard.press("End");
      await page.keyboard.press("ArrowLeft");
      await page.keyboard.press("Escape");
      assert.match(await plan.getByRole("status").last().innerText(), /51\.9K/);
      await button("Turn into rules").press("Enter");
      await root.getByText("Permissions", { exact: true }).last().waitFor();
    }
    {
      await go(229);
      await button("Show the trend").press("Enter");
      const weeks = root.getByRole("group", { name: /^Weekly AI spend/ });
      await weeks.press("Home");
      for (const key of [
        "ArrowRight",
        "Enter",
        "ArrowRight",
        "ArrowRight",
        "Enter",
      ])
        await page.keyboard.press(key);
      const ask = root.getByRole("dialog", { name: "Ask about W37 – W39" });
      await ask.waitFor();
      await page.keyboard.type("Why?");
      await page.keyboard.press("Enter");
      await root
        .getByRole("group", { name: /^Weekly AI spend · W37/ })
        .waitFor();
      assert.match(await root.locator(".revTurn").last().innerText(), /22\.9K/);
    }
    for (const screen of [232, 233, 234, 235]) {
      await go(screen);
      const tabs = root.getByRole("tab");
      const focused = async (n) =>
        assert.ok(await n.evaluate((el) => el === document.activeElement));
      await tap("New tab");
      await focused(button("New tab"));
      await button("New tab").press("Enter");
      assert.equal(await tabs.count(), 3);
      await focused(tabs.nth(2));
      for (const [key, position] of [
        ["ArrowRight", 0],
        ["ArrowLeft", 2],
        ["Home", 0],
        ["End", 2],
        ["Delete", 1],
      ]) {
        await page.keyboard.press(key);
        await focused(tabs.nth(position));
        assert.equal(
          await tabs.nth(position).getAttribute("aria-selected"),
          "true",
        );
      }
      await button("Close New tab").press("Enter");
      await button("Close New tab").press("Enter");
      await focused(button("Open workspace"));
      await button("Open workspace").press("Enter");
      await button("Search or enter URL")
        .or(root.getByLabel("Search or enter URL"))
        .first()
        .waitFor();
      await root
        .getByRole("button", { name: /notion.so/ })
        .first()
        .press("Enter");
      const editor = root.getByRole("textbox", { name: /document/ });
      const styles = root.getByRole("button", { name: /^Block style/ }).first();
      await styles.press("Enter");
      await page.keyboard.press("End");
      await focused(
        root.getByRole("menuitemradio", { name: "Quote", exact: true }),
      );
      await page.keyboard.press("Escape");
      await focused(styles);
      await editor.press("Control+End");
      await page.keyboard.type(" XYZ");
      await button("New tab").press("Enter");
      await root
        .getByRole("button", { name: /sheets.google.com/ })
        .first()
        .press("Enter");
      await button("Bold").press("Enter");
      await button("Undo").press("Enter");
      await button("Redo").press("Enter");
      await button("Sort A to Z by A").press("Enter");
      await button("Sort Z to A by A").press("Enter");
      const reference = root.getByLabel(/Cell reference/);
      await reference.fill("B3");
      await reference.press("Enter");
      for (const key of ["ArrowDown", "ArrowRight", "Tab"])
        await page.keyboard.press(key);
      assert.equal(await reference.inputValue(), "D4");
      assert.equal(
        await root.getByLabel("Contents of D4").inputValue(),
        "=B2*C2",
      );
      const grid = root.getByRole("grid");
      assert.equal(
        await grid.evaluate(
          (g) =>
            document.getElementById(g.getAttribute("aria-activedescendant"))
              .innerText,
        ),
        "#REF!",
      );
      await tabs.first().press("Enter");
      await button("Close workspace").press("Enter");
      await button("Open workspace").press("Enter");
      assert.ok((await editor.innerText()).includes("XYZ"));
      await root
        .getByRole("button", { name: /^Getting started/ })
        .first()
        .press("Enter");
      await focused(button("Close setup guide"));
      await button("Start working").press("Enter");
      assert.equal(await button("Start your first chat").isDisabled(), true);
      await button("Create a folder").press("Enter");
      assert.equal(await button("Start your first chat").isDisabled(), false);
      await button("Close setup guide").press("Enter");
      await focused(root.getByRole("button", { name: /^Getting started 25%/ }));
    }
    await go(0);
    await tap("Next agent");
    await root.getByRole("group", { name: /Agents, 5 of 7/ }).waitFor();
    await go(6);
    await tap("Credit invoice");
    const fullCredit = root.getByLabel("Credit amount for Growth plan");
    await fullCredit.focus();
    await fullCredit.fill("2345");
    await fullCredit.press("Enter");
    assert.equal(await fullCredit.inputValue(), "1,250.00");
    assert.match(
      await root.locator(".ivNote .ivTotals").innerText(),
      /-\$11,359\.68 USD/,
    );
    await tap("Issue credit note");
    await root.getByText("Issued", { exact: true }).waitFor();
    await tap("Edit credit note");
    assert.ok(await fullCredit.isEnabled());
    await go(18);
    const projectCard = root.locator('article[aria-label^="NW-214 "]');
    await tap("Filter by label");
    await page.keyboard.press("ArrowUp");
    assert.ok(
      await root
        .getByRole("menuitemcheckbox", { name: "Feature" })
        .evaluate((n) => n === document.activeElement),
    );
    await page.keyboard.press("Space");
    assert.equal(await root.locator("article").count(), 4);
    await root.getByRole("menuitem", { name: "Clear filter" }).click();
    await page.keyboard.press("Escape");
    assert.ok(
      await button("Filter by label").evaluate(
        (n) => n === document.activeElement,
      ),
    );
    await projectCard.press("Space");
    const sheet = root.getByRole("dialog");
    await sheet.getByRole("radio", { name: "Todo" }).press("ArrowRight");
    assert.equal(
      await sheet
        .getByRole("radio", { name: "In review" })
        .getAttribute("aria-checked"),
      "true",
    );
    await sheet.getByRole("button", { name: "Sofia" }).click();
    await page.keyboard.press("Escape");
    await root.locator("article:focus").waitFor();
    assert.ok(await projectCard.evaluate((n) => document.activeElement === n));
    await sheet.waitFor({ state: "detached" });
    await tap("Add task to Todo");
    const input = root.getByLabel("New task in Todo");
    await input.fill("Test item");
    await input.press("Enter");
    const newTask = root.locator('article[aria-label="NW-312 Test item"]');
    await newTask.press("Escape");
    await newTask.press("Enter");
    await sheet.getByRole("radio", { name: "Done" }).click();
    await tap("Delete task");
    await sheet.waitFor({ state: "detached" });
    assert.equal(await newTask.count(), 0);
    assert.equal(await root.locator("article").count(), 11);
    await go(63);
    const researcher = root.getByRole("treeitem", { name: /^Researcher:/ });
    await researcher.waitFor();
    await tap("Fold the sub-agents of Orchestrator");
    assert.equal(
      await root.getByText("Researcher", { exact: true }).count(),
      0,
    );
    await root
      .getByRole("button", { name: /^Show .+ sub-agents of Orchestrator$/ })
      .click();
    await researcher.waitFor();
    await go(66);
    await root.getByRole("button", { name: /Deny/ }).focus();
    await page.keyboard.press("Escape");
    await tap("Replay");
    await go(77);
    await tap("Add");
    await root.getByRole("menuitem", { name: /^Work in a folder/ }).click();
    await choose("Research");
    await tap("Request approval");
    await root.getByRole("option", { name: /^Full access/ }).click();
    await tap("Voice input");
    await page.waitForTimeout(420);
    await tap("Use recording");
    await tap("Send message");
    await root
      .getByRole("status")
      .filter({ hasText: "Message sent." })
      .waitFor();
    await go(82);
    await root.locator("input").fill("Test question?");
    await tap("Send comment");
    await root.getByRole("tab", { name: "Questions", exact: true }).click();
    await root.getByText("Test question?").first().waitFor();
    await go(151);
    const range = root.locator(".timeBand");
    let b = await range.boundingBox();
    let x = b.x + b.width / 2,
      y = b.y + b.height / 2;
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + b.width / 3, y, { steps: 8 });
    await page.mouse.up();
    assert.equal(await range.getAttribute("aria-valuenow"), "560");
    await range.press("Shift+ArrowLeft");
    assert.equal(await range.getAttribute("aria-valuenow"), "530");
    await root
      .getByRole("slider", { name: "Start", exact: true })
      .press("ArrowDown");
    assert.equal(await range.getAttribute("aria-valuenow"), "525");
    await root
      .getByRole("slider", { name: "End", exact: true })
      .press("Shift+ArrowLeft");
    assert.equal(await range.getAttribute("aria-valuemax"), "655");
    await go(2);
    const openCards = root.getByRole("button", { name: "Open", exact: true });
    assert.equal(await openCards.count(), 6);
    for (const item of await openCards.all()) {
      await item.press("Enter");
      assert.ok(await item.evaluate((n) => n === document.activeElement));
    }
    for (const id of [167, 121, 163]) {
      await go(id);
      const plot = root.getByRole("group");
      const tip =
        id === 121 ? plot.locator(".anTip") : root.getByRole("tooltip");
      await plot.press("End");
      await tip.waitFor();
      if (id === 121) assert.match(await tip.innerText(), /p95[\s\S]*p50/);
      await plot.press("Home");
      if (id === 167) {
        await plot.press("ArrowDown");
        assert.match(
          await root.getByRole("tooltip").innerText(),
          /Code runner/,
        );
      }
      await plot.press("Escape");
      assert.equal(await tip.count(), 0);
      assert.ok(await plot.evaluate((n) => n === document.activeElement));
    }
    await go(60);
    const statRows = root.locator("li[aria-label]");
    await page.mouse.move(2, 2);
    await statRows.nth(1).hover();
    assert.ok(await statRows.nth(1).evaluate((el) => el.matches(":hover")));
    assert.equal(
      await statRows
        .first()
        .evaluate((el) => getComputedStyle(el).transitionDuration),
      "0.2s",
    );
    await page.waitForFunction(
      (el) => getComputedStyle(el).opacity === "0.4",
      await statRows.first().elementHandle(),
      { timeout: 1400 },
    );
    assert.equal(
      await statRows.first().evaluate((el) => getComputedStyle(el).opacity),
      "0.4",
    );
    await go(150);
    await tap("Open");
    assert.equal(await button("Open").count(), 1);
    await go(225);
    const teamPanel = root.locator(".teamPanel");
    await tap("Show all");
    await tap("Close agent");
    await tap("Open agent");
    await button("Show less").waitFor();
    await root
      .getByRole("tab", { name: "Builder", exact: true })
      .press("Delete");
    assert.ok(
      await button("Open agent").evaluate((n) => n === document.activeElement),
    );
    await tap("Open agent");
    await button("Show all").waitFor();
    const teamDivider = root.getByRole("separator", { name: "Resize agent" });
    await teamDivider.press("Shift+ArrowLeft");
    assert.equal(await teamDivider.getAttribute("aria-valuenow"), "408");
    await teamDivider.press("Home");
    assert.equal(await teamDivider.getAttribute("aria-valuenow"), "300");
    await root.getByRole("radio", { name: "List", exact: true }).press("Enter");
    await root.getByRole("button", { name: /^Ops,/ }).press("ArrowDown");
    assert.ok(
      await root
        .getByRole("button", { name: /^Researcher,/ })
        .evaluate((n) => n === document.activeElement),
    );
    await page.keyboard.press("Enter");
    await teamPanel.getByRole("tab", { name: "Researcher" }).waitFor();
    await tap("Pause");
    await tap("Resume");
    await root.getByRole("button", { name: /^Researcher,.*Idle$/ }).waitFor();
    await tap("New agent");
    const teamDialog = root.getByRole("dialog");
    await teamDialog.getByLabel("Name", { exact: true }).fill("Test agent");
    assert.ok(await button("Create agent").isDisabled());
    await teamDialog
      .getByRole("textbox", { name: "What does it do?" })
      .fill("Review examples");
    await teamDialog
      .getByRole("radio", { name: "GPT-6", exact: true })
      .press("Space");
    await tap("Create agent");
    await teamPanel
      .getByRole("tab", { name: "Test agent", exact: true })
      .waitFor();
    await root
      .getByText("Test agent joined the team", { exact: true })
      .waitFor();
    await go(232);
    await tap("Collapse sidebar");
    await tap("Expand sidebar");
    await tap("New tab");
    await tap("Close workspace");
    await tap("Open workspace");
    await page.keyboard.press("Control+k");
    await root.getByLabel("Command", { exact: true }).fill("Permissions");
    const palette = root.getByLabel("Command", { exact: true });
    await root
      .getByRole("option", { name: /Ask assistant about .*Permissions/ })
      .waitFor();
    await palette.fill("Folders");
    await palette.press("ArrowDown");
    await palette.press("Enter");
    await page.waitForURL("**#files");
    await go(1);
    await tap("Close sidebar");
    await tap("Open sidebar");
    const invoice = root.getByRole("switch", { name: "Invoice logger on" });
    assert.equal(await invoice.isChecked(), false);
    await invoice.locator("..").click();
    assert.equal(await invoice.isChecked(), true);
    await invoice.press("Space");
    await root.getByText("Paused").waitFor();
    await go(4);
    await tap("New workflow");
    assert.equal(await root.getByRole("dialog").count(), 0);
    assert.equal(
      await button("New workflow").evaluate(
        (e) => e === document.activeElement,
      ),
      true,
    );
    await tap("Templates");
    assert.equal(await root.locator("b.big").innerText(), "Templates");
    await go(12);
    await root.getByRole("tab", { name: "Ask" }).click();
    await tap("Private cloud");
    assert.equal(await root.locator("b.big").innerText(), "Private cloud");
    await go(14);
    await tap("Urban mobility");
    assert.equal(await button("Evidence board 27").count(), 0);
    await tap("Urban mobility");
    await tap("Evidence board 27");
    await go(17);
    await tap("Hide All conversations");
    await tap("Show All conversations");
    await tap("Channels");
    assert.equal(await button("Slack Connect 3").count(), 0);
    await tap("Channels");
    await tap("Slack Connect 3");
    await go(77);
    await tap("Voice input");
    await tap("Discard recording");
    const focusedMessage = () =>
      root
        .getByLabel("Message", { exact: true })
        .evaluate((b) => document.activeElement === b);
    assert.ok(await focusedMessage());
    await tap("Voice input");
    await page.keyboard.press("Escape");
    await button("Discard recording").waitFor();
    await button("Discard recording").press("Enter");
    assert.ok(await focusedMessage());
    await button("Auto").focus();
    await page.keyboard.press("Enter");
    const popup = root.getByRole("listbox", { name: "Select a model" });
    await popup.waitFor();
    assert.ok(await popup.evaluate((p) => p === document.activeElement));
    await page.keyboard.press("End");
    assert.equal(
      await popup.evaluate((p) =>
        document
          .getElementById(p.getAttribute("aria-activedescendant"))
          .textContent.trim(),
      ),
      "GPT-5 mini",
    );
    await page.keyboard.press("Escape");
    assert.ok(
      await button("Auto").evaluate((p) => p === document.activeElement),
    );
    await button("Add").press("Enter");
    await page.keyboard.press("Home");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowRight");
    const addMenu = root.getByRole("menu", { name: "Add to the chat" });
    await addMenu.waitFor();
    await page.keyboard.press("Enter");
    const folders = root.getByRole("listbox", { name: "Work in a folder" });
    await folders.waitFor();
    await page.keyboard.press("End");
    await page.keyboard.press("ArrowDown");
    assert.equal(
      await folders.evaluate((el) =>
        document
          .getElementById(el.getAttribute("aria-activedescendant"))
          .innerText.trim(),
      ),
      "Research",
    );
    await page.keyboard.press("Escape");
    assert.ok(
      await button("Work in a folder").evaluate(
        (p) => p === document.activeElement,
      ),
    );
    await button("Add").press("Enter");
    await root.getByRole("menuitemcheckbox", { name: /Plan mode/ }).click();
    await button("Add").press("Enter");
    assert.equal(
      await root
        .getByRole("menuitemcheckbox", { name: /Plan mode/ })
        .getAttribute("aria-checked"),
      "true",
    );
    await page.keyboard.press("Escape");
    assert.ok(
      await button("Add").evaluate((p) => p === document.activeElement),
    );
    await tap("Auto");
    await root
      .getByRole("option", { name: "Claude Fable 5.1", exact: true })
      .press("Enter");
    assert.ok(
      await button("Claude Fable 5.1").evaluate(
        (b) => b === document.activeElement,
      ),
    );
    await go(220);
    assert.equal(await button("Auto").count(), 0);
    await button("Add").press("Enter");
    await root.getByRole("menuitem", { name: /^Connect apps/ }).click();
    const appMenu = root.getByRole("menu", { name: "Apps" });
    await appMenu.waitFor();
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
    assert.ok(
      await button("Add").evaluate((p) => p === document.activeElement),
    );
    await button("Add").press("Enter");
    await root.getByRole("menuitem", { name: /^Connect apps/ }).click();
    assert.equal(
      await appMenu
        .getByRole("menuitemcheckbox", { name: "Slack" })
        .getAttribute("aria-checked"),
      "true",
    );
    await page.keyboard.press("Escape");
    await go(236);
    await tap("Work in a folder");
    await page.keyboard.press("End");
    await page.keyboard.press("ArrowDown");
    assert.ok(
      await root
        .getByRole("menuitemradio", { name: "Q3 Campaign" })
        .evaluate((b) => b === document.activeElement),
    );
    await page.keyboard.press("Escape");
    await go(9);
    await root.getByRole("radio", { name: "Week" }).press("End");
    assert.equal(
      await root
        .getByRole("radio", { name: "Quarter" })
        .getAttribute("aria-checked"),
      "true",
    );
    await page.keyboard.press("ArrowRight");
    assert.equal(
      await root
        .getByRole("radio", { name: "Week" })
        .getAttribute("aria-checked"),
      "true",
    );
    await go(5);
    await tap("Sync now");
    assert.ok(
      await button("Sync now").evaluate(
        (e) => e === document.activeElement && !e.disabled,
      ),
    );
    const bookTab = (name) => root.getByRole("tab", { name, exact: true });
    await root.getByLabel("Search context").fill("zzzempty");
    await tap("Show everything");
    assert.equal(await root.getByLabel("Search context").inputValue(), "");
    await tap("Switch client");
    await page.keyboard.press("End");
    await page.keyboard.press("Enter");
    await root.getByLabel("New client name").fill("Delta Design");
    await page.keyboard.press("Enter");
    assert.ok(
      await button("Switch client").evaluate(
        (e) =>
          e === document.activeElement &&
          e.getAttribute("aria-expanded") === "false",
      ),
    );
    await bookTab("Settings").click();
    await tap("Connect");
    await tap("Disconnect");
    await bookTab("Context").click();
    await tap("All");
    await root.getByRole("option", { name: "Integrations 2" }).waitFor();
    await page.keyboard.press("Escape");
    await tap("Switch client");
    await page.keyboard.press("Home");
    await page.keyboard.press("Enter");
    await root.getByLabel("New context").fill("@");
    await page.keyboard.press("ArrowUp");
    await page.keyboard.press("Enter");
    assert.equal(
      await root.getByLabel("New context").inputValue(),
      "@Board pack Q3 ",
    );
    for (let j = 0; j < 3; j++) await tap("Attach a file");
    assert.ok(await button("Attach a file").isDisabled());
    await tap("Add context");
    await tap("Remove entry");
    await bookTab("Reports").click();
    await root
      .getByRole("button", { name: /^Monthly P/ })
      .first()
      .click();
    await tap("Regenerate");
    await button("Regenerate").waitFor();
    await tap("Mention in context");
    await root.locator("textarea:focus").waitFor();
    assert.ok(
      await root
        .getByLabel("New context")
        .evaluate((e) => e === document.activeElement),
    );
    await root.getByRole("tab", { name: "Reports" }).press("ArrowRight");
    assert.equal(
      await root
        .getByRole("tab", { name: "Financials" })
        .getAttribute("aria-selected"),
      "true",
    );

    await go(44);
    await tap("Pause");
    await tap("Fold away");
    const pausedMonitor = button("Claude Opus 5.5: Paused – open");
    await pausedMonitor.waitFor();
    assert.ok(
      await pausedMonitor.evaluate((n) => n === document.activeElement),
    );
    await pausedMonitor.press("Enter");
    await button("Resume").press("Space");
    await button("Cancel").press("Enter");
    const cancelledStep = root
      .getByRole("button", { name: / – details$/ })
      .first();
    await cancelledStep.press("Enter");
    await root.locator('button[aria-label="Close"]:focus').waitFor();
    await page.keyboard.press("Escape");
    assert.ok(
      await cancelledStep.evaluate((n) => document.activeElement === n),
    );
    assert.equal(await root.getByRole("dialog").count(), 0);
    await go(263);
    const secMenu = root.getByRole("combobox", { name: "Session length" });
    await secMenu.click();
    await page.keyboard.press("Home");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
    assert.equal((await secMenu.innerText()).trim(), "1 day");
    const idp = root.locator("input[placeholder^=https]");
    await idp.fill("https://example.test/metadata");
    await idp.press("Enter");
    assert.ok(await idp.evaluate((el) => el === document.activeElement));
    await idp.press("Tab");
    await root.getByText("Metadata URL saved", { exact: true }).waitFor();
    await tap("Remove acme.com");
    const join = root.getByRole("switch", { name: "Join by domain" });
    assert.equal(await join.isChecked(), false);
    assert.ok(await join.isDisabled());
    assert.equal(await idp.count(), 0);
    await tap("Verify");
    await root.getByText("acme.io verified", { exact: true }).waitFor();
    assert.equal(await join.isDisabled(), false);
    await join.press("Space");
    assert.ok(await join.isChecked());
    await tap("Remove acme.io");
    const adds = root.getByRole("button", { name: "Add domain", exact: true });
    assert.ok(await adds.last().evaluate((n) => n === document.activeElement));
    await adds.last().press("Enter");
    await page.keyboard.press("Escape");
    assert.ok(await adds.first().evaluate((n) => n === document.activeElement));
    await root.getByRole("button", { name: "Add range" }).last().click();
    const ip = root.getByLabel("IP range");
    await ip.fill("192.0.2.0/24");
    await ip.press("Enter");
    await tap("Remove 192.0.2.0/24");
    await tap("Sign out everyone");
    await page.keyboard.press("Escape");
    assert.ok(
      await button("Sign out everyone").evaluate(
        (n) => n === document.activeElement,
      ),
    );
    await tap("AM Alex Morgan");
    await page.keyboard.press("Enter");
    await page.keyboard.press("ArrowDown");
    assert.ok(
      await root
        .getByRole("menuitemradio", { name: "Deutsch" })
        .evaluate((n) => n === document.activeElement),
    );
    await page.keyboard.press("Enter");
    await page.keyboard.press("Escape");
    assert.ok(
      await button("AM Alex Morgan").evaluate(
        (n) => n === document.activeElement,
      ),
    );
    await tap("Search… ⌘K");
    const cmd263 = root.getByRole("combobox", { name: "Command" });
    await cmd263.fill("sec");
    assert.equal(await root.getByRole("option").count(), 2);
    await cmd263.press("Escape");
    assert.equal(await cmd263.inputValue(), "");
    await cmd263.press("Escape");
    await go(96);
    const decision = root.getByRole("option", { name: /^1 Kafka/ }).first();
    await decision.press("5");
    const custom = root.locator('input[aria-label^="Something else"]');
    assert.equal(await custom.inputValue(), "");
    await custom.fill("Manual choice");
    await custom.press("Enter");
    await root.getByText("“Manual choice” – on it.", { exact: true }).waitFor();
    const checklist = root.locator(".decisionOption[aria-selected=true]");
    assert.match(await checklist.innerText(), /Setup checklist/);
    await checklist.press("Escape");
    await button("Show").press("Enter");
    await checklist.press("ArrowRight");
    assert.match(await checklist.innerText(), /Sample data/);
    await checklist.press("Enter");
    await root
      .getByText("Send the weekly update to Northwind?", { exact: true })
      .waitFor();
    await go(79);
    const research = root
      .locator('div[aria-label^="Researcher to Orchestrator"]')
      .first();
    for (const key of ["Enter", "Space"]) {
      await research.press(key);
      await root.locator(".streamInsight[data-open=true]").waitFor();
      assert.match(await research.innerText(), /web_search/);
      await page.keyboard.press("Escape");
      assert.equal(
        await root.locator(".streamInsight[data-open=true]").count(),
        0,
      );
      assert.ok(await research.evaluate((n) => document.activeElement === n));
    }
    await tap("Name an agent");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
    assert.match(
      await root
        .getByRole("textbox", { name: "Message the agents" })
        .inputValue(),
      /^@/,
    );
    await go(8);
    const streamInput = root.getByRole("textbox", {
      name: "Message the agents",
    });
    await tap("You");
    await page.keyboard.press("ArrowRight");
    assert.ok(
      await button("Researcher").evaluate((e) => e === document.activeElement),
    );
    assert.equal(await button("You").getAttribute("aria-pressed"), "true");
    await page.keyboard.press("Enter");
    assert.equal(
      await button("Researcher").getAttribute("aria-pressed"),
      "true",
    );
    await tap("Everyone");
    const previewFile = async (el, key) => {
      const opener = await el.elementHandle();
      await el.press("Enter");
      await root.locator('button[aria-label="Close preview"]:focus').waitFor();
      await page.keyboard.press("Tab");
      assert.ok(
        await root
          .getByRole("dialog")
          .evaluate(
            (e) =>
              e.contains(document.activeElement) &&
              document.activeElement.tagName === "DIV",
          ),
      );
      await page.keyboard.press("Shift+Tab");
      assert.ok(
        await button("Close preview").evaluate(
          (e) => e === document.activeElement,
        ),
      );
      if (key === "Escape") await page.keyboard.press(key);
      else await tap("Close preview");
      assert.ok(await opener.evaluate((e) => e === document.activeElement));
    };
    await previewFile(button("Open web_search ×6"), "Escape");
    await previewFile(button("Open pricing-table.csv"), "click");
    const shared = root
      .getByRole("button", { name: "Open plans-copy.md", exact: true })
      .nth(1);
    await shared.waitFor({ timeout: 12000 });
    await previewFile(shared, "Escape");
    await page.keyboard.press("ArrowUp");
    assert.ok(await shared.evaluate((e) => e === document.activeElement));
    await tap("Name an agent");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
    assert.equal(await streamInput.inputValue(), "@Researcher ");
    await streamInput.fill("@cod");
    await streamInput.press("Tab");
    assert.equal(await streamInput.inputValue(), "@Coder ");
    await streamInput.fill("@Coder Update");
    await streamInput.press("Shift+Enter");
    assert.equal(await streamInput.inputValue(), "@Coder Update\n");
    await streamInput.press("Enter");
    await root
      .getByText(/Done – switching it over/)
      .first()
      .waitFor();
    assert.equal(await streamInput.inputValue(), "");
    await go(227);
    const provider = page.getByRole("button", {
      name: "Test connection",
      exact: true,
    });
    const projectName = root.getByTitle("Brand assets", { exact: true });
    await projectName.press("Enter");
    assert.equal(await projectName.getAttribute("aria-expanded"), "true");
    assert.ok(await button("Expand sidebar").isVisible());
    await tap("Expand sidebar");
    await button("Logo usage on partner sites").waitFor();
    await tap("Options for Fix the OpenAI connection");
    for (let n = 0; n < 3; n++) await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowRight");
    await root.getByRole("menuitemradio", { name: "Q3 Campaign" }).waitFor();
    await page.keyboard.press("ArrowLeft");
    assert.ok(
      await root
        .getByRole("menuitem", { name: "Project", exact: true })
        .evaluate((e) => e === document.activeElement),
    );
    await page.keyboard.press("Escape");
    await tap("Collapse sidebar");
    const grip = root.getByRole("separator", { name: "Resize the chat" });
    await grip.press("Home");
    const minimum = +(await grip.getAttribute("aria-valuenow"));
    await grip.press("End");
    assert.ok(+(await grip.getAttribute("aria-valuenow")) > minimum);
    await grip.dblclick();
    await root
      .getByText(/^Found it:/)
      .first()
      .waitFor();
    await provider.click();
    await button("Apply and test").waitFor();
    await tap("Apply and test");
    await tap("Not yet");
    await tap("Save the connection");
    await root
      .getByText(/Saved – it's live for the next run/)
      .first()
      .waitFor();
    assert.equal(await button("Re-run the 3 failed posts").count(), 0);
    await page.goto("about:blank");
    await go(227);
    await tap("Not now");
    await tap("Apply the fix");
    await tap("Save connection");
    await tap("Test the Slack connection");
    await root
      .getByText(/Slack is fine/)
      .first()
      .waitFor();
    await go(228);
    await tap("Expand sidebar");
    await tap("AM Alex Morgan");
    const menuItem = (name) =>
      root.getByRole("menuitem", { name, exact: true });
    await menuItem("Language").waitFor();
    await menuItem("Language").press("ArrowDown");
    await page.keyboard.press("ArrowRight");
    await root.getByRole("menuitemradio", { name: "System" }).waitFor();
    await page.keyboard.press("Escape");
    await menuItem("Language").waitFor();
    await page.keyboard.press("Escape");
    await page.evaluate(
      () => new Promise((resolve) => requestAnimationFrame(() => resolve())),
    );
    assert.ok(
      await button("AM Alex Morgan").evaluate(
        (b) => document.activeElement === b,
      ),
    );
    await page.keyboard.press("Control+k");
    await root.getByRole("combobox", { name: "Command" }).fill("Billing");
    await root
      .getByRole("option", { name: /Ask assistant about .*Billing/ })
      .waitFor();
    await page.keyboard.press("Enter");
    await page.waitForURL("**#assistant-home");
    await go(265);
    await tap("Zoom in");
    await tap("Zoom 113%, reset to 100%");
    await button("Zoom 100%, reset to 100%").waitFor();
    const canvas = root.getByLabel("Workflow canvas", { exact: true });
    const nodeCount = () => canvas.locator("[data-node]").count();
    assert.equal(await nodeCount(), 7);
    await button("Add node after Notify team").click();
    await root.getByLabel("Search nodes", { exact: true }).fill("HTTP request");
    await page.keyboard.press("Enter");
    assert.equal(await nodeCount(), 8);
    await tap("Undo");
    assert.equal(await nodeCount(), 7);
    await tap("Redo");
    assert.equal(await nodeCount(), 8);
    await tap("Undo");
    await tap("Comment");
    assert.equal(await button("Comment").getAttribute("aria-pressed"), "true");
    await page.keyboard.press("v");
    assert.equal(await button("Select").getAttribute("aria-pressed"), "true");
    await tap("Run workflow");
    await root.getByRole("tab", { name: "Timeline" }).click();
    await tap("Close run panel");
    await go(265);
    const source = button("AI Agent");
    await source.dragTo(canvas);
    await button("AI Agent, Agent, 0 tools").waitFor();
    assert.equal(await nodeCount(), 8);
    await page.keyboard.press("Control+z");
    assert.equal(await nodeCount(), 8);
    await tap("Undo");
    assert.equal(await nodeCount(), 7);

    await go(95);
    const calendarToggle = root.locator("button[aria-haspopup=dialog]").first();
    const prior = await calendarToggle.innerText();
    await root.getByRole("option", { name: "Yesterday", exact: true }).click();
    await root.getByRole("radio", { name: "Previous period" }).click();
    await tap("Cancel");
    assert.equal(await calendarToggle.innerText(), prior);
    await calendarToggle.click();
    const day = root.locator('button[data-day][tabindex="0"]');
    const originalDay = Number(await day.getAttribute("data-day"));
    await day.press("PageUp");
    assert.ok(Number(await day.getAttribute("data-day")) < originalDay - 25);
    await day.press("Home");
    await day.press("Enter");
    assert.equal(await button("Apply").isDisabled(), true);
    await day.press("ArrowRight");
    await day.press("Enter");
    await tap("Apply");
    assert.notEqual(await calendarToggle.innerText(), prior);
    assert.equal(await calendarToggle.getAttribute("aria-expanded"), "false");
    await go(82);
    await tap("Sort comments");
    await root
      .getByRole("menuitemradio", { name: "Newest first" })
      .press("ArrowDown");
    await page.keyboard.press("Enter");
    assert.equal(
      await button("Sort comments").getAttribute("aria-expanded"),
      "false",
    );
    await go(9);
    await root.getByRole("tab", { name: /Revenue:/ }).press("ArrowRight");
    assert.equal(
      await root
        .getByRole("tab", { name: /Orders:/ })
        .getAttribute("aria-selected"),
      "true",
    );
    await root.getByRole("group", { name: /Orders over/ }).press("End");
    await root.getByRole("status").filter({ hasText: "Thu, Dec 31" }).waitFor();
    await go(166);
    await root.getByRole("tab", { name: "Coder" }).press("ArrowLeft");
    assert.equal(
      await root
        .getByRole("tab", { name: "Researcher" })
        .getAttribute("aria-selected"),
      "true",
    );
    await go(155);
    const billing = root.getByRole("button", { name: /Set up billing/ });
    await billing.click();
    assert.equal(await billing.getAttribute("aria-expanded"), "true");
    await billing.click();
    assert.equal(await billing.getAttribute("aria-expanded"), "false");

    await go(71);
    await tap("Add product");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
    await root.getByLabel("Platform licence price").waitFor();
    await tap("Add discount");
    const discountField = root.getByLabel("Discount percent", { exact: true });
    await discountField.focus();
    await discountField.fill("20");
    await discountField.press("Enter");
    const billingFigures = root.locator(".bsTotal b");
    assert.deepEqual(await billingFigures.allTextContents(), [
      "$4,959.20",
      "$4,959.20",
    ]);
    await discountField.focus();
    await discountField.fill("10");
    await discountField.press("Enter");
    assert.deepEqual(await billingFigures.allTextContents(), [
      "$5,579.10",
      "$5,579.10",
    ]);
    await tap("Remove Platform licence");
    assert.deepEqual(await billingFigures.allTextContents(), [
      "$4,499.10",
      "$4,499.10",
    ]);
    await go(13);
    await tap("Hide details");
    assert.equal(
      await button("Show details").getAttribute("aria-expanded"),
      "false",
    );
    await tap("Show details");
    assert.equal(
      await button("Hide details").getAttribute("aria-expanded"),
      "true",
    );
    await go(38);
    const issues = root.getByRole("region", {
      name: "Issues the agents found",
    });
    await issues.press("Home");
    await issues.press("ArrowLeft");
    assert.equal(await root.locator(".issueNav span").innerText(), "6 / 6");
    await tap("Next issue");
    assert.equal(await root.locator(".issueNav span").innerText(), "1 / 6");
    await tap("Cycle");
    assert.equal(await button("Previous issue").count(), 0);
    await issues.press("End");
    assert.match(await root.locator(".issueSR").innerText(), /^6 of 6/);
    await tap("Stack");
    const stripBounds = await issues.boundingBox();
    const px = stripBounds.x + stripBounds.width / 2,
      py = stripBounds.y + stripBounds.height / 2;
    await page.mouse.move(px, py);
    await page.mouse.down();
    await page.mouse.move(px - 95, py, { steps: 8 });
    await page.mouse.up();
    assert.equal(await root.locator(".issueNav span").innerText(), "2 / 6");
    await go(15);
    const weeks = root.getByRole("group", { name: /Weekly revenue/ }).first();
    await weeks.press("Home");
    await page.keyboard.press("Enter");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("Enter");
    const rangeBox = root.getByRole("dialog", { name: "Ask about W27 – W29" });
    assert.equal(
      await rangeBox.locator("input").getAttribute("aria-label"),
      "Ask about W27 – W29 – $252K · +13.5% on last year",
    );
    await page.keyboard.press("Escape");
    assert.ok(await weeks.evaluate((n) => n === document.activeElement));
    await page.keyboard.press("End");
    await page.keyboard.press("Enter");
    await page.keyboard.press("Enter");
    const lastWeek = root
      .getByRole("dialog", { name: "Ask about W39" })
      .locator("input");
    await lastWeek.fill("How did it change?");
    await lastWeek.press("Enter");
    await root.getByText("$109K", { exact: true }).last().waitFor();
    await button("Split it by region").press("Enter");
    const europe = button("Europe: $613k");
    await europe.waitFor();
    await europe.press("ArrowRight");
    assert.ok(
      await button("North America: $421k").evaluate(
        (n) => n === document.activeElement,
      ),
    );
    await page.keyboard.press("Space");
    const north = root
      .getByRole("dialog", { name: "Ask about North America" })
      .locator("input");
    await north.fill("Show plans");
    await north.press("Enter");
    await button("Business: $236k").waitFor();
    await button("Business: $236k").press("End");
    await page.keyboard.press("Enter");
    await root.getByRole("dialog", { name: "Ask about Starter" }).waitFor();
    await page.keyboard.press("Escape");
    assert.ok(
      await button("Starter: $57,000").evaluate(
        (n) => n === document.activeElement,
      ),
    );
    await button("Forecast Q4").press("Enter");
    const months = root.getByRole("group", { name: /Monthly revenue/ });
    await months.waitFor();
    await months.press("End");
    await page.keyboard.press("Enter");
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("Enter");
    await root
      .getByLabel("Ask about Nov – Dec – $958K · partly forecast", {
        exact: true,
      })
      .waitFor();
    await page.keyboard.press("Escape");
    assert.ok(await months.evaluate((n) => n === document.activeElement));
    await go(3);
    const findApp = root.getByPlaceholder("Search apps");
    await button("Filter").press("ArrowDown");
    const appChoice = root.getByRole("menuitemradio");
    assert.ok(
      await appChoice.first().evaluate((n) => n === document.activeElement),
    );
    await page.keyboard.press("ArrowUp");
    assert.ok(
      await appChoice.last().evaluate((n) => n === document.activeElement),
    );
    await page.keyboard.press("Home");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
    assert.ok(
      await button("Connected").evaluate((n) => n === document.activeElement),
    );
    await tap("Disconnect Slack");
    await tap("Clear search");
    assert.equal(await button("Filter").count(), 1);
    await tap("Docs 2");
    await findApp.fill("  ZoOm ");
    await button("Connect Zoom").waitFor();
    await findApp.fill("meetings");
    assert.equal(await root.locator(".dirCard").count(), 3);
    await findApp.press("Escape");
    assert.equal(await root.locator(".dirCard").count(), 2);
    await tap("Scheduling 3");
    await tap("Connect Calendly");
    assert.equal(
      await button("Connect Calendly").getAttribute("aria-busy"),
      "true",
    );
    await button("Disconnect Calendly").waitFor();
    await button("Disconnect Calendly").press("Enter");
    assert.ok(
      await button("Connect Calendly").evaluate(
        (b) => b === document.activeElement,
      ),
    );
    await tap("Filter");
    await root
      .getByRole("menuitemradio", { name: "All apps", exact: true })
      .press("Enter");
    assert.ok(
      await button("Filter").evaluate((b) => b === document.activeElement),
    );
    await tap("Product 3");
    await button("Connect Jira").waitFor();
    await tap("Development 2");
    await button("Connect Jira").waitFor();
    const cards = root.getByRole("group", { name: /Agents, / });
    await go(0);
    await cards.press("End");
    await root.getByRole("group", { name: /Agents, 7 of 7/ }).waitFor();
    await cards.press("ArrowRight");
    await root.getByRole("group", { name: /Agents, 1 of 7/ }).waitFor();
    await cards.press("ArrowLeft");
    await root.getByRole("group", { name: /Agents, 7 of 7/ }).waitFor();
    await cards.press("Home");
    await root.getByRole("group", { name: /Agents, 1 of 7/ }).waitFor();
    await go(82);
    await tap("Sort comments");
    await root
      .getByRole("menuitemradio", { name: "Oldest first" })
      .press("Enter");
    await tap("Sort comments");
    assert.equal(
      await root
        .getByRole("menuitemradio", { name: "Oldest first" })
        .getAttribute("aria-checked"),
      "true",
    );
    await tap("Sort comments");
    for (let j = 0; j < 5; j++) {
      await root
        .getByRole("button", { name: "Resolve comment" })
        .nth(j)
        .press("Enter");
      await button("Reopen comment").press("Enter");
    }
    await root.getByRole("tab", { name: /Edits/ }).click();
    for (let j = 0; j < 2; j++) {
      await root.getByRole("button", { name: "Run edit" }).nth(j).click();
      await root
        .getByRole("status")
        .getByText("Edit applied")
        .or(root.getByText("Edit applied", { exact: true }))
        .first()
        .waitFor();
      await button("Undo").press("Enter");
    }
    await root.getByRole("textbox").fill("/edit Shorten this?");
    await root.getByRole("textbox").press("Enter");
    await root.getByRole("tab", { name: /Edits/ }).click();
    assert.equal(
      await root.getByRole("button", { name: "Run edit" }).count(),
      3,
    );
    await page.mouse.move(1390, 1270);
    await go(116);
    const suggest = (j) =>
      root.getByRole("button", {
        name: new RegExp("^Suggestion " + j + " of"),
      });
    await suggest(1).focus();
    for (let j = 1; j <= 4; j++) {
      assert.ok(await suggest(j).evaluate((b) => b === document.activeElement));
      await page.keyboard.press(j % 2 ? "y" : "n");
    }
    await button("Undo").press("Enter");
    assert.ok(await suggest(4).evaluate((b) => b === document.activeElement));
    await suggest(4).press("Enter");
    await button("Undo").waitFor();
    await page.goto("about:blank");
    await go(116);
    await tap("Reject all");
    await tap("Undo");
    await suggest(1).waitFor();
    await tap("Accept all");
    await button("Undo").waitFor();
    assert.match(
      await root.getByRole("status").textContent(),
      /Accepted: 4 suggestions/,
    );

    await go(68);
    const level = (name) => root.getByRole("radio", { name, exact: true });
    await level("If risky").click();
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowRight");
    assert.equal(await level("Full auto").getAttribute("aria-checked"), "true");
    await page.keyboard.press("ArrowLeft");
    for (const key of ["Home", "End"]) await page.keyboard.press(key);
    assert.equal(await level("If risky").getAttribute("aria-checked"), "true");
    await page.keyboard.press("Tab");
    assert.ok(
      await button("Always ask before: Read files and docs").evaluate(
        (b) => b === document.activeElement,
      ),
    );
    const tasks = [
      "Read files and docs",
      "Draft emails",
      "Update CRM records",
      "Send emails",
      "Delete files",
      "Spend money",
    ];
    for (const mode of ["Always ask", "If risky", "Full auto"]) {
      await level(mode).click();
      for (const name of [...tasks, ...tasks.slice().reverse()]) {
        const target = root.getByRole("button", { name: new RegExp(name) });
        const before = await target.getAttribute("aria-pressed");
        await target.press(before === "true" ? "Space" : "Enter");
        assert.equal(
          await target.getAttribute("aria-pressed"),
          before === "true" ? "false" : "true",
        );
      }
      assert.equal(
        await root.getByRole("button", { pressed: true }).count(),
        1,
      );
      assert.equal(
        await button("Spend money: always asks – unlock").getAttribute(
          "aria-pressed",
        ),
        "true",
      );
    }
    await button("Spend money: always asks – unlock").click();
    await root.getByText("The agent runs everything itself").waitFor();
    await level("Always ask").click();
    await root.getByText("Every action waits for you").waitFor();

    await page.goto("about:blank");
    await go(265);
    const libraryStart = button("New signup");
    await libraryStart.focus();
    await page.keyboard.press("ArrowUp");
    assert.ok(await libraryStart.evaluate((b) => b === document.activeElement));
    await page.keyboard.press("End");
    await page.keyboard.press("ArrowDown");
    assert.ok(
      await button("End").evaluate((b) => b === document.activeElement),
    );
    await page.keyboard.press("Home");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
    await button("Schedule, Trigger, Not configured").waitFor();
    await page.waitForFunction(
      (e) => e === document.activeElement,
      await button("Schedule, Trigger, Not configured").elementHandle(),
      { timeout: 1200 },
    );
    assert.ok(
      await button("Schedule, Trigger, Not configured").evaluate(
        (b) => b === document.activeElement,
      ),
    );
    assert.equal(await button("Close details").count(), 0);
    await tap("Undo");
    await button("Notify team, Action, Ready").press("a");
    const searchNodes = root.getByRole("textbox", { name: "Search nodes" });
    assert.equal(await searchNodes.inputValue(), "");
    await page.keyboard.press("Escape");
    assert.ok(
      await button("Add node after Notify team").evaluate(
        (b) => b === document.activeElement,
      ),
    );
    await page.keyboard.press("Enter");
    await searchNodes.fill("file");
    await searchNodes.press("ArrowDown");
    await page.keyboard.press("Enter");
    await button("Add node after File parser").waitFor();
    assert.equal(await button("Add node after Notify team").count(), 0);
    await tap("Undo");
    for (const title of ["Customer onboarding", "Main", "affectui"]) {
      const trigger = root
        .locator(".wfHead")
        .getByRole("button", { name: title, exact: true });
      await trigger.click();
      await page.keyboard.press("ArrowDown");
      await page.keyboard.press("End");
      await page.keyboard.press("Home");
      await page.keyboard.press("ArrowUp");
      await page.keyboard.press("Escape");
      assert.ok(await trigger.evaluate((b) => b === document.activeElement));
    }
    await tap("Run workflow");
    await button("Run again").waitFor({ timeout: 16500 });
    await root.getByText("Test run finished: 5 steps in 1.96s").waitFor();
    for (const name of [
      "Payload",
      "Triggers",
      "Errors 1",
      "Timeline",
      "Runs",
    ]) {
      const tab = root.getByRole("tab", { name, exact: true });
      await tab.click();
      assert.equal(await tab.getAttribute("aria-selected"), "true");
    }
    await tap("Close run panel");
    await button("Create record, Action, Ready").press("Delete");
    await button("Branch, Logic, 2ms")
      .or(button("Branch, Logic, 2 paths"))
      .first()
      .press("a");
    await searchNodes.press("Enter");
    await button("AI Agent, Agent, 0 tools").waitFor();
    const leftNode = await button("Notify team, Action, Ready").boundingBox();
    const rightNode = await button("AI Agent, Agent, 0 tools").boundingBox();
    assert.ok(leftNode.x + leftNode.width < rightNode.x);

    await go(236);
    await button("Work in a folder").press("Enter");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Space");
    assert.equal(
      await page.evaluate(() =>
        document.activeElement.getAttribute("aria-label"),
      ),
      "Brand assets",
    );
    await page.keyboard.press("Enter");
    assert.equal(
      await root
        .getByRole("menuitemradio", { name: "Brand assets" })
        .getAttribute("aria-checked"),
      "true",
    );
    await page.keyboard.press("Tab");
    assert.ok(
      await button("Connect apps").evaluate(
        (n) => n === document.activeElement,
      ),
    );
    await page.keyboard.press("Enter");
    await page.keyboard.press("End");
    await page.keyboard.press("Space");
    await button("Connect apps").press("Enter");
    assert.equal(
      await root
        .getByRole("menuitemradio", { name: "ClickUp" })
        .getAttribute("aria-checked"),
      "true",
    );
    await page.keyboard.press("Tab");
    assert.ok(
      await button("Company knowledge").evaluate(
        (n) => n === document.activeElement,
      ),
    );
    await button("Options for Q3 launch messaging").press("Enter");
    for (let k of ["ArrowDown", "ArrowDown", "ArrowDown", "ArrowRight"])
      await page.keyboard.press(k);
    assert.ok(
      await root
        .getByRole("menuitemradio", { name: "Q3 Campaign" })
        .evaluate(
          (n) =>
            n === document.activeElement &&
            n.getAttribute("aria-checked") === "true",
        ),
    );
    for (let k of [
      "ArrowLeft",
      "ArrowDown",
      "ArrowDown",
      "ArrowDown",
      "ArrowRight",
      "End",
    ])
      await page.keyboard.press(k);
    assert.ok(
      await root
        .getByRole("menuitem", { name: "Copy chat ID", exact: true })
        .evaluate((n) => n === document.activeElement),
    );
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("Escape");
    await tap("Open workspace");
    const address236 = root.getByPlaceholder("Search or enter URL");
    await address236.fill("notes");
    await tap("Close workspace");
    await tap("Open workspace");
    assert.equal(await address236.inputValue(), "notes");
    await tap("Close workspace");
    await button("Create document").press("Enter");
    await button("Thinking 0s").waitFor();
    const done236 = button("Worked for 2s");
    await done236.waitFor();
    assert.equal(await done236.getAttribute("aria-expanded"), "false");
    await done236.press("Enter");
    assert.equal(await done236.getAttribute("aria-expanded"), "true");
    await go(201);
    await button("Voice input").press("Enter");
    await button("Discard recording").press("Enter");
    assert.ok(
      await root
        .locator('textarea[aria-label="Message"]')
        .evaluate((n) => n === document.activeElement && n.value === ""),
    );
    assert.ok((await root.textContent()).includes("Recording discarded."));
    await button("Voice input").press("Enter");
    await page.waitForTimeout(760);
    await button("Use recording").press("Enter");
    assert.ok(
      (
        await root.locator('textarea[aria-label="Message"]').inputValue()
      ).startsWith("Draft"),
    );
    assert.ok(
      (await root.textContent()).includes("Recording added to your message."),
    );

    await go(53);
    const seq = button("You");
    await seq.press("Enter");
    const seqPanel = root.getByRole("dialog", { name: "You" });
    await seqPanel.waitFor();
    await page.keyboard.press("Escape");
    assert.ok(await seqPanel.isVisible());
    await tap("Close");
    assert.ok(await seq.evaluate((b) => document.activeElement === b));
    await button("GitHub").click();
    await button("Close").press("Enter");
    assert.ok(
      await button("GitHub").evaluate((b) => document.activeElement === b),
    );
    const messages = root.locator("li[tabindex]");
    await messages.first().focus();
    await messages.nth(14).waitFor({ timeout: 18000 });
    await page.keyboard.press("End");
    await page.keyboard.press("ArrowDown");
    assert.ok(
      await messages.nth(14).evaluate((b) => document.activeElement === b),
    );
    await page.keyboard.press("Home");
    await page.keyboard.press("ArrowUp");
    await page.keyboard.press("Space");
    await root
      .getByRole("dialog", { name: "Fix the checkout crash" })
      .waitFor();
    await page.keyboard.press("Tab");
    assert.ok(
      await button("Close").evaluate((b) => document.activeElement === b),
    );
    await page.keyboard.press("Escape");
    assert.ok(
      await messages.first().evaluate((b) => document.activeElement === b),
    );
    for (let j = 0; j < 15; j++) {
      await messages.nth(j).press("Enter");
      assert.equal(await messages.nth(j).getAttribute("aria-expanded"), "true");
      await button("Close").press("Enter");
      assert.ok(
        await messages.nth(j).evaluate((b) => document.activeElement === b),
      );
    }

    await go(52);
    const refundCard = root
      .locator('div[tabindex][aria-label^="Refund for order #4821"]')
      .first();
    await refundCard.focus();
    await page.keyboard.press("End");
    assert.ok(
      await root
        .locator('div[tabindex][aria-label^="Sales,"]')
        .evaluate((b) => b === document.activeElement),
    );
    await page.keyboard.press("Home");
    await page.keyboard.press("Space");
    await page.keyboard.press("Tab");
    assert.ok(
      await button("Close").evaluate((b) => b === document.activeElement),
    );
    await page.keyboard.press("Escape");
    assert.ok(await refundCard.evaluate((b) => b === document.activeElement));
    const invoiceCard = root
      .locator('div[tabindex][aria-label^="Invoice address change"]')
      .first();
    await invoiceCard.press("Enter");
    await button("Send to Sales, 10%").press("Enter");
    assert.equal(
      await button("Sent to Sales, 10%").getAttribute("aria-pressed"),
      "true",
    );
    const newTicket = root.locator(
      'div[tabindex][aria-label^="Invoice address change"][aria-label*="Sales"]',
    );
    await newTicket.waitFor();
    await button("Close").press("Enter");
    assert.ok(await newTicket.evaluate((b) => b === document.activeElement));
    const gatewayCard = root
      .locator('div[tabindex][aria-label^="API returns 502"]')
      .first();
    await gatewayCard.click();
    await button("Send to Billing, 4%").click();
    assert.equal(
      await button("Sent to Billing, 4%").getAttribute("aria-pressed"),
      "true",
    );
    await root
      .locator(
        'div[tabindex][aria-label^="API returns 502"][aria-label*="Billing"]',
      )
      .waitFor();
    await button("Close").click();
    assert.ok(await gatewayCard.evaluate((b) => b === document.activeElement));

    await go(42);
    const mailCard = button("Can we pause instead of cancel? 5m");
    const mailStatus = root.getByRole("status");
    await mailStatus.filter({ hasText: "is reading “Charged twice" }).waitFor();
    await mailCard.press("Enter");
    const mailDialog = root.getByRole("dialog");
    await mailDialog.waitFor();
    assert.ok(await mailDialog.evaluate((n) => n === document.activeElement));
    assert.match(await mailDialog.innerText(), /Dana Okafor/);
    await page.keyboard.press("Shift+Tab");
    assert.ok(
      await button("Close").evaluate((n) => n === document.activeElement),
    );
    await page.keyboard.press("Tab");
    assert.ok(
      await button("Close").evaluate((n) => n === document.activeElement),
    );
    await page.keyboard.press("Escape");
    assert.ok(await mailCard.evaluate((n) => n === document.activeElement));
    const ssoMail = button(
      "SSO login loops back Kai Fischer Account access 40m",
    );
    await ssoMail.press("Space");
    await mailDialog.waitFor();
    assert.match(await mailDialog.innerText(), /Sorted by/);
    await button("Close").press("Space");
    assert.ok(await ssoMail.evaluate((n) => n === document.activeElement));
    await mailStatus
      .filter({ hasText: "is reading “Need a VAT invoice" })
      .waitFor();
    await button("Need a VAT invoice for Q1 Reading…").press("Enter");
    await mailDialog.waitFor();
    await mailStatus.filter({ hasText: "sends “Need a VAT invoice" }).waitFor();
    assert.match(await mailDialog.innerText(), /On its way/);
    await mailStatus.filter({ hasText: "is reading “Reset link" }).waitFor();
    // The reading card leaves its lane, closing its popup. Reopen the routed card.
    await mailDialog.waitFor({ state: "detached" });
    assert.ok(
      await root.evaluate(() => document.activeElement === document.body),
    );
    const routedMail = root.getByRole("button", {
      name: /Invoices.*Need a VAT invoice/,
    });
    await routedMail.press("Enter");
    assert.match(await mailDialog.innerText(), /Sorted by/);
    await button("Close").click();
    assert.ok(await routedMail.evaluate((el) => el === document.activeElement));

    await go(54);
    const states = root.locator(".atNode");
    const transitions = root.locator(".atCount");
    assert.equal(await states.count(), 10);
    assert.equal(await transitions.count(), 16);
    await states.first().click();
    assert.ok(
      await states.first().evaluate((el) => el === document.activeElement),
    );
    assert.equal(
      await root.getByRole("dialog").getAttribute("aria-label"),
      "Planning",
    );
    await states.first().click();
    assert.equal(await root.getByRole("dialog").count(), 0);
    await states.nth(3).press("Enter");
    assert.ok(
      await button("Close").evaluate((el) => el === document.activeElement),
    );
    await page.keyboard.press("Escape");
    assert.ok(
      await states.nth(3).evaluate((el) => el === document.activeElement),
    );
    for (let j = 0; j < 16; j++) {
      const route = transitions.nth(j);
      const title = (await route.getAttribute("aria-label")).split(":")[0];
      await route.press(j % 2 ? "Space" : "Enter");
      const panel = root.getByRole("dialog");
      assert.equal(await panel.getAttribute("aria-label"), title);
      assert.ok(
        await button("Close").evaluate((el) => el === document.activeElement),
      );
      assert.equal(await route.getAttribute("aria-expanded"), "true");
      assert.match(await panel.innerText(), /Share of exits/);
      await button("Close").press(j % 2 ? "Enter" : "Space");
      assert.equal(await route.getAttribute("aria-expanded"), "false");
      assert.ok(await route.evaluate((el) => el === document.activeElement));
    }
    await states.nth(9).press("Enter");
    await page.keyboard.press("Shift+Tab");
    assert.ok(
      await transitions.last().evaluate((el) => el === document.activeElement),
    );
    await page.keyboard.press("Tab");
    await page.keyboard.press("Escape");
    assert.ok(
      await states.nth(9).evaluate((el) => el === document.activeElement),
    );

    await go(41);
    const loopNodes = root.locator(".dlNode"),
      loopBack = root.locator(".dlBack"),
      loopFiles = root.locator(".dlOutput"),
      loopPanel = root.locator(".dlPopup");
    assert.equal(await loopNodes.count(), 5);
    assert.equal(await loopBack.count(), 3);
    assert.equal(await loopFiles.count(), 5);
    const loopFocused = (el) =>
      el.evaluate((b) => b === document.activeElement);
    await loopNodes.first().press("End");
    assert.ok(await loopFocused(loopNodes.last()));
    await page.keyboard.press("ArrowRight");
    assert.ok(await loopFocused(loopNodes.last()));
    await page.keyboard.press("Home");
    assert.ok(await loopFocused(loopNodes.first()));
    await page.keyboard.press("Enter");
    assert.equal(await loopPanel.getAttribute("aria-label"), "Plan");
    assert.ok(await loopFocused(button("Close")));
    await page.keyboard.press("Shift+Tab");
    assert.ok(await loopFocused(loopFiles.last()));
    await page.keyboard.press("Escape");
    assert.ok(await loopFocused(loopNodes.first()));
    await loopBack.first().press("Space");
    assert.match(await loopPanel.innerText(), /Went back/);
    await button("Close").click();
    assert.ok(await loopFocused(loopBack.first()));
    await loopFiles.nth(3).press("Enter");
    assert.equal(await loopPanel.getAttribute("aria-label"), "Build log");
    await button("Close").press("Enter");
    assert.ok(await loopFocused(loopFiles.nth(3)));
    await button("Checkout · 375px, from QA, failed").press("Enter", {
      timeout: 13000,
    });
    assert.match(await loopPanel.innerText(), /Fail/);
    await page.keyboard.press("Escape");
    assert.ok(await loopFocused(loopFiles.first()));

    await go(123);
    const mind = root.locator(".mmDesk");
    const mindNode = (name) =>
      mind.locator('button[aria-label^="' + name + ',"]').first();
    const hub = mindNode("Assistant"),
      early = mindNode("Redesign ships Dec 4"),
      late = mindNode("Redesign ships Dec 11");
    const mindActive = (el) => el.evaluate((n) => n === document.activeElement);
    await hub.press("ArrowLeft");
    assert.ok(await mindActive(early));
    await page.keyboard.press("End");
    assert.ok(await mindActive(mindNode("Q4 design budget €48k")));
    await page.keyboard.press("ArrowRight");
    assert.ok(await mindActive(hub));
    await page.keyboard.press("ArrowRight");
    assert.ok(await mindActive(mindNode("Vercel")));
    await page.keyboard.press("ArrowDown");
    assert.ok(await mindActive(mindNode("Notion")));
    await page.keyboard.press("Space");
    await button("Redesign ships Dec 4").press("Enter");
    assert.equal(
      await mind.getByRole("dialog").getAttribute("aria-label"),
      "Redesign ships Dec 4",
    );
    const recall = mind.getByRole("switch");
    await recall.press("Space");
    assert.equal(await recall.getAttribute("aria-checked"), "false");
    await recall.press("Enter");
    await page.keyboard.press("Escape");
    assert.ok(await mindActive(early));
    await late.waitFor({ timeout: 12000 });
    await late.press("Enter");
    assert.match(await mind.getByRole("dialog").innerText(), /Replaces/);
    await button("Redesign ships Dec 4").click();
    assert.match(await mind.getByRole("dialog").innerText(), /Replaced by/);
    await button("Forget").press("Enter");
    assert.equal(await early.count(), 0);
    await go(123);
    const mindAdd = async () => {
      await hub.press("Enter");
      await button("Add").press("Enter");
      assert.ok(await mindActive(mind.getByRole("dialog")));
    };
    await mindAdd();
    await button("Close").hover();
    await button("Close").click();
    assert.ok(await mindActive(hub));
    for (const app of [
      "Slack Read · #redesign",
      "Gmail Read · Inbox",
      "Google Drive Read · Lumen",
    ]) {
      await mindAdd();
      await button(app).press("Space");
    }
    await mindAdd();
    assert.equal(await mind.getByRole("dialog").getByRole("button").count(), 2);
    await page.keyboard.press("Escape");
    await button("3 more tools").press("Enter");
    await button("Gmail Read · Inbox").press("Enter");
    assert.equal(
      await mind.getByRole("dialog").getAttribute("aria-label"),
      "Gmail",
    );
    await recall.press("Space");
    assert.equal(await recall.getAttribute("aria-checked"), "false");
    await button("Close").press("Enter");
    await go(123);
    await mindAdd();
    const [filesChosen] = await Promise.all([
      page.waitForEvent("filechooser"),
      button("browse").click(),
    ]);
    assert.ok(filesChosen.isMultiple());
    await filesChosen.setFiles(
      ["notes.md", "budget.csv", "ideas.txt"].map((name) => ({
        name,
        mimeType: "text/plain",
        buffer: Buffer.from("demo"),
      })),
    );
    await mind.getByRole("button", { name: /more memories/ }).press("Space");
    await button("ideas ideas.txt").press("Enter");
    assert.equal(
      await mind.getByRole("dialog").getAttribute("aria-label"),
      "ideas",
    );
    await button("Forget").press("Space");
    assert.equal(await mind.getByRole("dialog").count(), 0);

    await go(6);
    const creditTab = root.getByRole("tab", {
      name: "Credit note",
      exact: true,
    });
    const invoiceTab = root.getByRole("tab", { name: "Invoice", exact: true });
    const creditBox = (j) => root.getByRole("checkbox").nth(j);
    const creditValue = (j) => root.locator("input").nth(j);
    const invoiceActive = (el) =>
      el.evaluate((n) => n === document.activeElement);
    await invoiceTab.press("ArrowUp");
    assert.ok(await invoiceActive(creditTab));
    await page.keyboard.press("ArrowRight");
    assert.ok(await invoiceActive(invoiceTab));
    await button("Credit invoice").press("Enter");
    assert.ok(await invoiceActive(creditTab));
    await creditBox(1).press("Space");
    assert.equal(await creditBox(1).getAttribute("aria-checked"), "true");
    await creditBox(1).press("Space");
    assert.ok(await creditValue(1).isDisabled());
    await creditValue(2).focus();
    await creditValue(2).selectText();
    await page.keyboard.type("36.87");
    await page.keyboard.press("Tab");
    assert.ok(await invoiceActive(button("Issue credit note")));
    const noteTotals = root.locator(".ivNote .ivTotals");
    assert.match(await noteTotals.innerText(), /1,286\.87/);
    assert.match(await noteTotals.innerText(), /257\.37/);
    assert.match(await noteTotals.innerText(), /-\$1,544\.24 USD/);
    await page.keyboard.press("Enter");
    assert.ok(await invoiceActive(button("Edit credit note")));
    for (let j = 0; j < 3; j++) {
      assert.ok(await creditBox(j).isDisabled());
      assert.ok(await creditValue(j).isDisabled());
    }
    await button("INV-2041").press("Enter");
    assert.ok(await invoiceActive(invoiceTab));
    await button("Credit invoice").press("Space");
    assert.equal(await creditValue(2).inputValue(), "36.87");
    await button("Edit credit note").press("Enter");
    await creditValue(0).focus();
    await creditValue(0).fill("125.478");
    await creditValue(0).press("Enter");
    assert.equal(await creditValue(0).inputValue(), "125.48");
    await creditValue(0).focus();
    await creditValue(0).fill("12");
    await creditValue(0).press("Escape");
    assert.equal(await creditValue(0).inputValue(), "125.48");
    await creditValue(0).fill("12500");
    await creditValue(0).press("Enter");
    assert.equal(await creditValue(0).inputValue(), "1,250.00");
    for (const j of [0, 2]) {
      await creditBox(j).press("Enter");
      await creditBox(j).press("Space");
    }
    assert.ok(await button("Issue credit note").isDisabled());
    assert.match(await noteTotals.innerText(), /\$0\.00 USD/);
    await creditBox(1).press("Enter");
    assert.equal(await creditValue(1).inputValue(), "480.00");
    assert.ok(await button("Issue credit note").isEnabled());

    await go(7);
    const boardPeriod = root.getByRole("combobox", { name: "Date range" });
    const boardGroup = root.getByRole("combobox", { name: "Segment" });
    const boardTip = (n) => root.getByRole("status").nth(n);
    const readBoard = (n) =>
      boardTip(n).evaluate((x) => x.innerText.trim().replace(/\s+/g, " "));
    await boardPeriod.press("ArrowDown");
    await page.keyboard.press("Home");
    await page.keyboard.press("Space");
    assert.match(await boardPeriod.innerText(), /Last 7 days/);
    await boardPeriod.press("Enter");
    await page.keyboard.press("ArrowUp");
    assert.equal(
      await boardPeriod.evaluate((x) =>
        document
          .getElementById(x.getAttribute("aria-activedescendant"))
          .innerText.trim(),
      ),
      "Last 90 days",
    );
    await page.keyboard.press("Escape");
    assert.match(await boardPeriod.innerText(), /Last 7 days/);
    const boardGraph = (n) =>
      root.getByRole("group", { name: /use the arrow keys/ }).nth(n);
    await boardGraph(0).press("Home");
    assert.equal(await readBoard(0), "$57.00 5 Oct");
    await page.keyboard.press("ArrowRight");
    assert.equal(await readBoard(0), "$50.00 5 Oct");
    await boardGraph(0).press("End");
    assert.equal(await readBoard(0), "$82.00 Today");
    await boardGroup.click();
    await choose("Pro");
    assert.match(await boardGroup.innerText(), /Pro/);
    await boardPeriod.click();
    await choose("Last 90 days");
    await boardGroup.press("Space");
    await boardGroup.press("Home");
    await boardGroup.press("Enter");
    await boardGraph(3).press("End");
    assert.equal(
      await readBoard(3),
      "Today This period $441.00 Last period $274.00",
    );
    await boardGraph(4).press("ArrowLeft");
    assert.equal(await readBoard(4), "Today: 78 licenses");
    await boardGraph(4).press("Escape");
    assert.equal(await readBoard(4), "");
    await boardGraph(4).press("Tab");
    assert.ok(
      await button("See full analytics").evaluate(
        (e) => e === document.activeElement,
      ),
    );
    await button("Set up").press("Space");
    assert.equal(await root.getByRole("option").count(), 0);

    await go(9);
    const salesTab = (j) => root.getByRole("tab").nth(j);
    const salesRange = (n) => root.getByRole("radio", { name: n, exact: true });
    const salesChart = root.locator("[role=group][tabindex]");
    const salesStatus = () =>
      root
        .getByRole("status")
        .evaluate((e) => e.innerText.trim().replace(/\s+/g, " "));
    await salesRange("Week").press("Space");
    await salesTab(1).press("Enter");
    await salesChart.press("Home");
    assert.equal(await salesStatus(), "Fri, Dec 25 Orders 157");
    const salesToggle = root.getByRole("switch");
    await salesToggle.press("Enter");
    assert.equal(await salesToggle.isChecked(), false);
    await salesToggle.press("Space");
    assert.equal(await salesToggle.isChecked(), true);
    await salesChart.press("Home");
    assert.equal(
      await salesStatus(),
      "Fri, Dec 25 Orders 157 Previous period 176",
    );
    await salesRange("Quarter").click();
    await salesTab(2).click();
    await salesRange("Bar chart").press("Enter");
    await salesChart.press("End");
    assert.equal(
      await salesStatus(),
      "Week of Dec 26 Avg. order $66.26 Previous period $63.88",
    );
    await salesChart.press("Escape");
    assert.equal(
      await root
        .getByRole("radio", { name: "Bar chart" })
        .getAttribute("aria-checked"),
      "true",
    );
    await root.getByText("Compare to previous period", { exact: true }).click();
    assert.equal(await salesToggle.isChecked(), false);
    await salesRange("Month").click();
    await salesTab(3).click();
    const salesBox = await salesChart.boundingBox();
    await page.mouse.move(salesBox.x + salesBox.width * 0.499, salesBox.y + 75);
    assert.match(await salesStatus(), /Wed, Dec 16 Refund rate 2\.2%/);
    await page.mouse.move(salesBox.x + salesBox.width * 0.501, salesBox.y + 75);
    assert.match(await salesStatus(), /Thu, Dec 17 Refund rate 2\.3%/);
    await button("Export").press("Enter");
    await button("Exported").waitFor();
    await button("Export").waitFor();
    assert.equal(await root.getByRole("menu").count(), 0);

    await go(10);
    const mnRadio = (j) => root.getByRole("radio").nth(j);
    const mnTree = (name) =>
      root.getByRole("treeitem", { name }).locator("[tabindex]").first();
    await mnRadio(0).press("ArrowRight");
    assert.equal(await mnRadio(1).getAttribute("aria-checked"), "true");
    await page.keyboard.press("End");
    await mnTree(/^Billing/).press("Enter");
    await root.getByRole("dialog").getByText("Retry").click();
    assert.equal(await mnRadio(3).isDisabled(), true);
    await page.goto("about:blank");
    await go(10);
    await mnTree(/^Release/).press("Enter");
    await page.waitForFunction(
      () =>
        document.activeElement?.matches("button") &&
        document.activeElement.textContent === "Approve",
      null,
      { timeout: 1200 },
    );
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Enter");
    await root.getByRole("dialog").getByText("Dismiss").waitFor();
    await page.waitForFunction(
      () =>
        document.activeElement?.matches("button") &&
        document.activeElement.textContent === "Dismiss",
      null,
      { timeout: 1200 },
    );
    await page.keyboard.press("Enter");
    assert.equal(await root.getByRole("dialog").count(), 0);
    await page.goto("about:blank");
    await go(10);
    await mnTree(/^Release/).press("Enter");
    await page.keyboard.press("Enter");
    assert.equal(
      await root.getByRole("treeitem", { name: /Release: Running/ }).count(),
      1,
    );
    await go(11);
    const mnBtn = (name) => root.getByRole("button", { name }).first();
    await mnBtn(/^Refund \$240/).click();
    await tap("Retry");
    assert.equal(await mnRadio(3).isDisabled(), true);
    await page.goto("about:blank");
    await go(11);
    await mnBtn(/^Release:/).click();
    await page.keyboard.press("Escape");
    assert.equal(await root.getByRole("dialog").count(), 0);
    await page.keyboard.press("Enter");
    await page.keyboard.press("Enter");
    assert.equal(await mnBtn(/^Release:.*Running/).count(), 1);
    await page.goto("about:blank");
    await go(11);
    await mnBtn(/^Rotate the API/).press("Space");
    const openRequest = root.locator(".mnRequest[data-open=true]");
    await openRequest.getByText("Reject", { exact: true }).click();
    assert.equal(
      await mnRadio(3)
        .innerText()
        .then((t) => t.includes("2")),
      true,
    );
    await openRequest.getByText("Retry", { exact: true }).press("Enter");
    assert.equal(
      await mnRadio(3)
        .innerText()
        .then((t) => t.includes("1")),
      true,
    );

    await go(13);
    const priceRadio = root.getByRole("radio");
    await priceRadio.nth(1).press("ArrowRight");
    assert.equal(await priceRadio.first().getAttribute("aria-checked"), "true");
    const prices = () => root.locator(".plPrice").allInnerTexts();
    assert.deepEqual(
      (await prices()).map((x) => x.match(/\$\d+/)[0]),
      ["$29", "$99", "$249"],
    );
    await page.keyboard.press("End");
    assert.deepEqual(
      (await prices()).map((x) => x.match(/\$\d+/)[0]),
      ["$24", "$79", "$199"],
    );
    await page.keyboard.press("Tab");
    assert.equal(
      await root
        .getByRole("button", { name: "Start free trial" })
        .first()
        .evaluate((x) => x === document.activeElement),
      true,
    );
    for (let j = 0; j < 3; j++) {
      await root
        .getByRole("button", { name: "Hide details" })
        .nth(j)
        .press("Space");
      assert.equal(
        await root
          .getByRole("button", { name: "Show details", expanded: false })
          .count(),
        3,
      );
      await root
        .getByRole("button", { name: "Show details" })
        .nth(j)
        .press("Enter");
      assert.equal(
        await root
          .getByRole("button", { name: "Hide details", expanded: true })
          .count(),
        3,
      );
    }
    assert.equal(await root.locator(".plApps [title]").count(), 21);

    await go(19);
    const wmBtn = (n) =>
      root
        .getByRole("button", { name: n, exact: typeof n === "string" })
        .first();
    const wmBox = root.getByRole("textbox").first();
    await wmBtn("Take over").press("Enter");
    await wmBox.fill("");
    assert.equal(await wmBtn("Continue").isDisabled(), true);
    await wmBox.fill("Lake Labs");
    await wmBox.press("Enter");
    await wmBox.fill("LL");
    await wmBtn("Add name").click();
    await wmBox.fill("LL");
    await wmBox.press("Enter");
    assert.equal(
      await root.getByRole("button", { name: /^Remove / }).count(),
      2,
    );
    await wmBox.press("Backspace");
    assert.equal(await wmBtn("Remove LL").count(), 0);
    await wmBtn("Continue").press("Space");
    assert.equal(await wmBox.inputValue(), "Lake Labs Assistant");
    await wmBox.fill("Echo");
    const wmRadio = (n) => root.getByRole("radio", { name: n, exact: true });
    await wmRadio("Neutral").press("ArrowRight");
    assert.equal(await wmRadio("Formal").getAttribute("aria-checked"), "true");
    await wmRadio("Balanced").press("ArrowLeft");
    await page.keyboard.press("Home");
    assert.equal(await wmRadio("Short").getAttribute("aria-checked"), "true");
    await wmBox.press("Enter");
    await root
      .getByText("Formal, balanced replies", { exact: false })
      .first()
      .waitFor();
    await wmBtn("Open dashboard").click();
    assert.equal(await root.getByRole("status").first().innerText(), "Done");
    await page.goto("about:blank");
    await go(19);
    await wmBtn("Take over").press("Space");
    await wmBtn("Hand back").press("Enter");
    await wmBtn("Take over").waitFor();
    await wmBtn(/^Run Tone/).waitFor({ timeout: 14000 });
    await wmBtn("Take over").click();
    assert.equal(await root.getByRole("radio").count(), 6);
    await wmBtn("Hand back").press("Space");
    await root.getByRole("status").filter({ hasText: "Done" }).waitFor();
    for (let section of [/^Run Company/, /^Run Tone/, /^Run Ready/]) {
      await wmBtn(section).press("Enter");
      await page.keyboard.press("Escape");
      await root.getByRole("tooltip").waitFor();
      await root.locator(".wmDesk > header").click();
      assert.equal(await root.getByRole("tooltip").count(), 0);
    }

    await go(31);
    const graphNode = (n) =>
      root.getByRole("button", { name: new RegExp("^" + n) }).first();
    const graphPopup = (n) =>
      root.getByRole("dialog", { name: n, exact: true });
    await graphNode("Orchestrator,").click();
    await graphPopup("Orchestrator").waitFor();
    await button("Close").click();
    assert.equal(await root.getByRole("dialog").count(), 0);
    for (const name of [
      "Researcher",
      "Analyst",
      "Coder",
      "Writer",
      "Web search",
      "Notion",
      "HubSpot",
      "Database",
      "GitHub",
      "Slack",
      "You",
    ]) {
      const node = graphNode(name + ",");
      await node.press("Enter");
      await graphPopup(name).waitFor();
      await page.keyboard.press("Escape");
      assert.equal(
        await node.evaluate((n) => n === document.activeElement),
        true,
      );
    }
    await page.goto("about:blank");
    await go(31);
    const agStripe = graphNode("Stripe,");
    await agStripe.press("Space");
    await graphPopup("Stripe").waitFor();
    await button("Close").press("Enter");
    await graphNode("Writer needs you").press("Enter");
    await graphPopup("Writer").waitFor();
    await page.keyboard.press("Escape");
    assert.equal(
      await graphNode("Writer,").evaluate((n) => n === document.activeElement),
      true,
    );
    await graphNode("Coder failed").click();
    await graphPopup("Coder").waitFor();
    const graphArea = root.getByRole("group", { name: /^Agent graph:/ });
    await graphArea.click({ position: { x: 12, y: 12 } });
    assert.equal(await root.getByRole("dialog").count(), 0);

    await go(37);
    const islandToggle = root.locator(".isToggle");
    await islandToggle.press("Enter");
    await button("Pause").press("Space");
    await button("Resume").waitFor();
    const frozen = await islandToggle.innerText();
    await page.waitForTimeout(1150);
    assert.equal(await islandToggle.innerText(), frozen);
    await page.keyboard.press("Escape");
    assert.equal(await islandToggle.getAttribute("aria-expanded"), "false");
    assert.ok(await islandToggle.evaluate((n) => n === document.activeElement));
    await islandToggle.press("Space");
    await button("Resume").press("Enter");
    await button("Pause").waitFor();
    await button("Stop").press("Enter");
    await root.getByText("No steps yet").waitFor();
    await page.keyboard.press("Escape");
    assert.equal(await islandToggle.getAttribute("aria-expanded"), "false");
    await islandToggle.click();
    await root.getByText("No steps yet").waitFor();
    await root.click({ position: { x: 40, y: 320 } });
    assert.equal(await islandToggle.getAttribute("aria-expanded"), "false");

    await go(59);
    await button("Show all").press("Enter");
    const queuePanel = root.locator(".sqDeck");
    await queuePanel.hover();
    await root.getByText("Paused while you look").waitFor();
    const queueTime = await root.locator(".sqMeta time").first().innerText();
    await page.waitForTimeout(420);
    assert.equal(
      await root.locator(".sqMeta time").first().innerText(),
      queueTime,
    );
    await button("Run Update a shipping address next").press("Space");
    await button("Run Reply about a late delivery next").waitFor();
    await button("Run Reply about a late delivery next").press("Enter");
    await button("Remove Reply about a late delivery").press("Enter");
    assert.equal(await root.getByRole("button", { name: /^Run / }).count(), 0);
    await button("Remove Update a shipping address").press("Space");
    await page.keyboard.press("Escape");
    await root.getByText("0 waiting", { exact: true }).waitFor();
    assert.equal(await root.getByRole("button").count(), 0);
    await root
      .getByText("Summarize the refund policy", { exact: true })
      .waitFor();
    await page.reload();
    await tap("Show all");
    await button("Stack").press("Escape");
    await button("Stack").press("Space");
    assert.equal(
      await button("Show all").getAttribute("aria-expanded"),
      "false",
    );

    await go(48);
    const planRow = (j) => root.locator(".bpCard li").nth(j);
    const planAdd = root.getByRole("textbox", {
      name: "Add a step at the end",
    });
    await button("Cancel").press("Enter");
    await planRow(0).press("Enter");
    await root
      .getByRole("textbox", { name: "Rename step 1" })
      .fill("Renamed step");
    await page.keyboard.press("Escape");
    assert.match(await planRow(0).innerText(), /Pull Q3/);
    await planRow(0).dblclick();
    await root
      .getByRole("textbox", { name: "Rename step 1" })
      .fill("New first step");
    await page.keyboard.press("Enter");
    await root.getByText("New first step", { exact: true }).waitFor();
    await planRow(0).press("Alt+ArrowDown");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Alt+ArrowUp");
    await page.keyboard.press("Alt+ArrowUp");
    await page.keyboard.press("Backspace");
    assert.ok(
      await root
        .locator(".bpCard li:focus")
        .innerText()
        .then((t) => t.includes("Summarize")),
    );
    await button("Remove step 4: Send the draft to Maya for review").waitFor();
    await planRow(3).press("ArrowDown");
    assert.ok(await planAdd.evaluate((z) => z === document.activeElement));
    await planAdd.fill("Draft test");
    await planAdd.press("Escape");
    assert.equal(await planAdd.inputValue(), "");
    await planAdd.fill("  Write an email  ");
    await planAdd.press("Enter");
    await planAdd.press("ArrowUp");
    assert.match(
      await root.locator(".bpCard li:focus").innerText(),
      /Write an email/,
    );
    await button("Cancel").press("Enter");
    const planGrip = planRow(0).locator(".bpGrip");
    await planGrip.dragTo(planRow(3), { targetPosition: { x: 15, y: 24 } });
    await button("Remove step 4: Pull Q3 revenue and ARR").waitFor();
    await button("Cancel").press("Enter");
    await button("Run plan").press("Space");
    await button("Retry from here").waitFor();
    assert.match(await root.innerText(), /Stopped · step 3 failed/);
    await button("Retry from here").press("Enter");
    await button("Run again").waitFor();
    await button("Run again").press("Space");
    await button("Retry from here").waitFor();
    await page.reload();
    await button("Cancel").press("Enter");
    for (let j = 5; j > 0; j--) {
      await root
        .getByRole("button", { name: /^Remove step 1:/ })
        .press("Space");
      await page.waitForFunction(
        (count) =>
          document.querySelectorAll(".detail .bpCard li").length === count,
        j - 1,
      );
    }
    assert.ok(await button("Run plan").isDisabled());
    assert.equal(
      await planAdd.evaluate((n) => n === document.activeElement),
      true,
    );

    await go(65);
    const citeButton = root.getByRole("button", { name: /^Source:/ });
    const answerReady = () => button("Copy answer").waitFor();
    await answerReady();
    const reviewSources = async (n, counts) => {
      assert.equal(await citeButton.count(), n);
      const tip = root.getByRole("tooltip");
      for (let j = 0; j < n; j++) {
        const cite = citeButton.nth(j);
        await cite.focus();
        await tip.waitFor();
        const links = tip.getByRole("link");
        assert.equal(await links.count(), counts[j]);
        for (let k = 0; k < counts[j]; k++) {
          assert.match(await links.nth(k).getAttribute("href"), /^https:\/\//);
          assert.equal(await links.nth(k).getAttribute("target"), "_blank");
        }
        await page.keyboard.press("Escape");
        assert.equal(await tip.count(), 0);
      }
    };
    await reviewSources(5, [2, 1, 2, 1, 1]);
    await button("Compare the houses with the hotel").press("Enter");
    await answerReady();
    await reviewSources(5, [2, 2, 2, 1, 1]);
    await button("Draft a three-day agenda").press("Space");
    await answerReady();
    await reviewSources(4, [1, 2, 2, 1]);
    await button("Good answer").press("Enter");
    assert.equal(
      await button("Good answer").getAttribute("aria-pressed"),
      "true",
    );
    await button("Good answer").press("Space");
    for (const reason of [
      "Not accurate",
      "Wrong source",
      "Too long",
      "Out of date",
    ]) {
      await button("Bad answer").press("Space");
      assert.equal(
        await button("Bad answer").getAttribute("aria-pressed"),
        "true",
      );
      await button(reason).press("Enter");
      await root
        .getByText("Thanks for the feedback", { exact: true })
        .waitFor();
      await button("Bad answer").press("Enter");
    }
    await button("Regenerate").press("Enter");
    await button("Stop").press("Enter");
    await root.getByText("Stopped before answering.").waitFor();
    await root.getByText("Writing", { exact: true }).waitFor();
    await page.waitForTimeout(460);
    await button("Stop").press("Space");
    await root.getByText("Stopped", { exact: true }).waitFor();
    const stoppedText = await root.locator(".laArticle").innerText();
    await page.waitForTimeout(1600);
    assert.equal(await root.locator(".laArticle").innerText(), stoppedText);

    await page.goto("about:blank");
    await go(67);
    const requestGroup = (name) => root.getByRole("group", { name });
    const assertButtonFocus = async (name) =>
      assert.ok(
        await button(name).evaluate((el) => el === document.activeElement),
      );
    await button("Full context").press("Enter");
    await root.getByLabel("Steps before this").waitFor();
    await button("Less context").press("Space");
    await button("Ask for changes").press("Enter");
    const changesInput = root.getByLabel("What should change");
    await changesInput.fill("  ");
    assert.ok(await button("Approve with changes").isDisabled());
    await changesInput.press("Escape");
    await assertButtonFocus("Ask for changes");
    await page.keyboard.press("ArrowRight");
    await assertButtonFocus("Approve");
    await button("Edit").press("Enter");
    const editMessage = root.getByLabel("Edit message");
    assert.ok(
      (await editMessage.inputValue()).startsWith("Subject: New plans"),
    );
    await editMessage.fill("Check prices");
    await button("Cancel").press("Enter");
    await assertButtonFocus("Edit");
    await button("Edit").press("Enter");
    assert.ok(
      (await editMessage.inputValue()).startsWith("Subject: New plans"),
    );
    await editMessage.fill(" Send on Monday. ");
    await editMessage.press("Control+Enter");
    await assertButtonFocus("Approve");
    await button("Reject").press("Space");
    await requestGroup("Nothing waits").waitFor();
    await root
      .locator(".gtEmpty")
      .filter({ hasText: "The run stopped" })
      .waitFor();
    const emailHistory = root.getByRole("button", {
      name: /^Email 1,284 trial users Growth agent Approved with changes/,
    });
    await emailHistory.press("Enter");
    await root
      .getByText("Changed to: Send on Monday.", { exact: true })
      .waitFor();
    await root
      .getByRole("button", { name: /^Run the database/ })
      .press("Space");
    assert.equal(await emailHistory.getAttribute("aria-expanded"), "false");
    await page.goto("about:blank");
    await go(67);
    await button("Previous request").press("Space");
    await page.keyboard.press("ArrowLeft");
    await assertButtonFocus("Previous request");
    await button("Next request").press("Enter");
    await button("Ask for changes").press("Space");
    await changesInput.fill("Keep old price");
    await changesInput.press("Control+Enter");
    await assertButtonFocus("Approve");
    await button("Approve").press("Enter");
    await root
      .locator(".gtEmpty")
      .filter({ hasText: "Nothing waits for you" })
      .waitFor();
    await root
      .getByRole("button", { name: /^Change prices in pricing.ts Coder/ })
      .press("Enter");
    await root
      .getByText("Asked for: Keep old price", { exact: true })
      .waitFor();
    await page.goto("about:blank");
    await go(67);
    await root
      .getByText("Start a browser agent", { exact: true })
      .first()
      .waitFor();
    await button("Next request").press("Enter");
    await button("Edit").press("Enter");
    const promptGate = root.getByLabel("Edit prompt");
    await promptGate.fill("Check public pages only.");
    await promptGate.press("Control+Enter");
    await root
      .getByRole("button", {
        name: /^Start a browser agent Researcher Approved with changes/,
      })
      .waitFor();
    await page.goto("about:blank");
    await go(67);
    await requestGroup("Nothing waits").waitFor({ timeout: 13500 });
    for (const name of [
      "Start a browser agent",
      "Email 1",
      "Change prices",
      "Run the database",
    ]) {
      const toggle = root.getByRole("button", { name: new RegExp("^" + name) });
      await toggle.press("Enter");
      assert.equal(await toggle.getAttribute("aria-expanded"), "true");
      assert.equal(await root.locator("button[aria-expanded=true]").count(), 1);
    }

    await go(71);
    const billButton = (title) => button(title).press("Enter");
    const billOption = async (name, option) => {
      await billButton(name);
      await root
        .getByRole("option", { name: option, exact: true })
        .press("Enter");
      await assertButtonFocus(
        option === "Platform licence $1,200.00 · monthly"
          ? "Add product"
          : name === "Milestone"
            ? option
            : name.split(": ")[0] + ": " + option.replace("Billed ", ""),
      );
    };
    const billCheck = async (first, total) => {
      const values = await root.locator(".bsTotal b").allTextContents();
      assert.deepEqual(values, [first, total]);
    };
    await billButton("1 Jan 2026");
    await page.keyboard.press("ArrowLeft");
    await assertButtonFocus("Wednesday, 31 December 2025");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("Shift+PageDown");
    await assertButtonFocus("Friday, 1 January 2027");
    await page.keyboard.press("Shift+PageUp");
    await page.keyboard.press("Enter");
    await assertButtonFocus("1 Jan 2026");
    await billButton("1 Jan 2026");
    await billButton("Saturday, 31 January 2026");
    await assertButtonFocus("31 Jan 2026");
    await billOption("Milestone", "1 month");
    assert.ok((await root.innerText()).includes("2 Mar 2026"));
    await billButton("31 Jan 2026");
    await page.keyboard.press("PageDown");
    await assertButtonFocus("Saturday, 28 February 2026");
    await page.keyboard.press("Escape");
    await assertButtonFocus("31 Jan 2026");
    await billButton("1 month");
    await page.keyboard.press("End");
    await page.keyboard.press("Enter");
    await assertButtonFocus("12 months");
    await billOption("Set-up fee repeats: Once", "Quarterly");
    await billCheck("$4,999.00", "$19,996.00");
    await billOption("Set-up fee billed: in advance", "Billed in arrears");
    await billCheck("$0.00", "$19,996.00");
    await billOption("Add product", "Platform licence $1,200.00 · monthly");
    await billCheck("$1,200.00", "$34,396.00");
    await billButton("Add discount");
    const billSet = async (label, value) => {
      const q = root.getByLabel(label, { exact: true });
      await q.focus();
      await q.fill(value);
      await q.press("Enter");
    };
    await billSet("Discount percent", "25");
    await billCheck("$900.00", "$25,797.00");
    await billButton("Add minimum");
    await billSet("Minimum commitment", "30000");
    await billCheck("$900.00", "$30,000.00");
    await billButton("Remove Minimum commitment");
    await billButton("Remove Discount");
    await billButton("Remove Platform licence");
    await billSet("Set-up fee price", "1,234.99");
    await billCheck("$0.00", "$4,939.96");
    await billSet("Set-up fee price", "abc");
    await billCheck("$0.00", "$0.00");
    await billButton("Remove Set-up fee");
    await root.getByText("No products yet – add one below.").waitFor();
    for (const name of [
      "Set-up fee",
      "Platform licence",
      "Premium support",
      "Extra seats (10)",
      "Onboarding workshop",
    ]) {
      await billButton("Add product");
      await root
        .getByRole("option", { name: new RegExp("^" + name.split(" (")[0]) })
        .press("Space");
      await assertButtonFocus("Add product");
    }
    await billCheck("$8,289.00", "$27,979.00");
    await billButton("Set-up fee billed: in advance");
    await page.keyboard.press("ArrowUp");
    await page.keyboard.press("Enter");
    await billCheck("$3,290.00", "$27,979.00");

    await go(78);
    const citationButtons = root.getByRole("button", { name: /^Source / });
    const markers = [0, 0, 1, 0, 2, 2, 0, 1, 2];
    assert.equal(await citationButtons.count(), 9);
    for (const [index, id] of markers.entries()) {
      const marker = citationButtons.nth(index);
      if (index < 6) await marker.press("Enter");
      else await marker.click();
      assert.deepEqual(
        await citationButtons.evaluateAll((list) =>
          list.map((b) => b.getAttribute("aria-expanded")),
        ),
        markers.map((item) => String(item === id)),
      );
      const openSource = root.getByRole("link", { name: "Open source" });
      assert.equal(
        new URL(await openSource.getAttribute("href")).hostname,
        ["tokenwise.dev", "latencynotes.io", "inferenceweekly.com"][id],
      );
      assert.equal(await openSource.getAttribute("target"), "_blank");
      if (index === 8) {
        await page.keyboard.press("Tab");
        assert.equal(
          await button("Close source").evaluate(
            (e) => document.activeElement === e,
          ),
          true,
        );
        await page.keyboard.press("Tab");
        assert.equal(
          await openSource.evaluate((e) => document.activeElement === e),
          true,
        );
        await page.keyboard.press("Tab");
        assert.equal(
          await button("Copy quote").evaluate(
            (e) => document.activeElement === e,
          ),
          true,
        );
      }
      await button("Copy quote").press("Space");
      assert.equal((await button("Copy quote").innerText()).trim(), "Copied");
      if (index % 2) await page.keyboard.press("Escape");
      else await button("Close source").press("Space");
      assert.equal(
        await citationButtons
          .nth(6 + id)
          .evaluate((e) => document.activeElement === e),
        true,
      );
      assert.equal(
        await root.locator("a").evaluate((e) => !!e.closest("[inert]")),
        true,
      );
      assert.equal(await marker.getAttribute("aria-expanded"), "false");
    }

    await go(75);
    const diaryMode = async (name) => {
      const option = root.getByRole("radio", { name, exact: true });
      await option.press("Enter");
      assert.equal(await option.getAttribute("aria-checked"), "true");
    };
    const diaryHeading = async (heading) => {
      await root.getByText(heading, { exact: true }).first().waitFor();
    };
    const diaryItem = (name) => root.getByRole("button", { name }).first();
    const diaryPick = async (name) => {
      await diaryItem(name).press("Enter");
      assert.equal(await diaryItem(name).getAttribute("aria-pressed"), "true");
    };
    const diaryDateButtons = () =>
      root.getByRole("button", {
        name: /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday),/,
      });
    await diaryHeading("Feb 2 – 8, 2026");
    assert.equal(await button("Today").isDisabled(), true);
    assert.equal(
      await root.getByRole("link", { name: "Join", exact: true }).count(),
      11,
    );
    await button("Previous week").press("Enter");
    await diaryHeading("Jan 26 – Feb 1, 2026");
    await tap("Today");
    await diaryMode("Day");
    await diaryHeading("Wednesday, February 4, 2026");
    assert.equal(await diaryDateButtons().count(), 42);
    assert.equal(
      await diaryItem(/^Onboarding – Theo,/).getAttribute("aria-pressed"),
      "true",
    );
    await diaryPick(/^Release go/);
    await page.keyboard.press("Tab");
    assert.equal(
      await diaryItem(/^Roadmap review,/).evaluate(
        (e) => e === document.activeElement,
      ),
      true,
    );
    await page.keyboard.press("Space");
    await page.keyboard.press("Tab");
    assert.equal(
      await root.evaluate(
        (e) =>
          e.contains(document.activeElement) &&
          document.activeElement.getAttribute("href"),
      ),
      "https://zoom.us",
    );
    await page.keyboard.press("Escape");
    await diaryHeading("Wednesday, February 4, 2026");
    await button("Previous month").press("Enter");
    await button("Thursday, January 1").press("Enter");
    await diaryHeading("Thursday, January 1, 2026");
    await tap("Today");
    await diaryMode("Month");
    assert.equal(await diaryDateButtons().count(), 35);
    await button("Next month").press("Enter");
    assert.equal(await diaryDateButtons().count(), 42);
    await diaryMode("Day");
    await diaryHeading("Wednesday, March 4, 2026");
    await tap("Today");
    await diaryMode("Month");
    await button("Saturday, February 7, 0 meetings").click();
    await diaryHeading("No meetings on this day");
    await page.keyboard.press("ArrowRight");
    await diaryHeading("Saturday, February 7, 2026");
    await diaryMode("Year");
    assert.equal(await diaryDateButtons().count(), 365);
    await button("Next year").press("Enter");
    await button("Next year").press("Enter");
    assert.equal(await diaryDateButtons().count(), 366);
    await diaryItem(/^Tuesday, February 29/).press("Enter");
    await diaryHeading("Tuesday, February 29, 2028");
    await diaryMode("Year");
    await button("Next year").press("Enter");
    await diaryMode("Day");
    await diaryHeading("Wednesday, February 28, 2029");
    await tap("Today");
    await diaryMode("Year");
    await button("December").press("Space");
    await diaryHeading("December 2026");
    await diaryItem(/^Saturday, January 2,/).press("Enter");
    await diaryMode("Week");
    await diaryHeading("Dec 28, 2026 – Jan 3, 2027");
    await tap("Today");
    await diaryMode("Day");
    await button("Tuesday, February 17").press("Enter");
    await diaryPick(/^Lunch and learn,/);
    assert.ok((await root.innerText()).includes("Jonas Hartmann"));
    await button("Monday, February 23").press("Enter");
    await diaryPick(/^Sprint planning,/);
    assert.ok((await root.innerText()).includes("Theo Laurent"));
    await button("Today").press("Space");
    await diaryPick(/^1:1 Lena and Jonas,/);
    await button("Wednesday, February 4").press("Enter");
    assert.equal(
      await diaryItem(/^1:1 Lena and Jonas,/).getAttribute("aria-pressed"),
      "true",
    );
    await diaryMode("Week");
    await diaryMode("Day");
    assert.equal(
      await diaryItem(/^Onboarding – Theo,/).getAttribute("aria-pressed"),
      "true",
    );

    await go(84);
    const metricRadio = (name) =>
      root.getByRole("radio", { name, exact: true });
    async function checkMetric(name) {
      const q = metricRadio(name);
      assert.equal(await q.getAttribute("aria-checked"), "true");
      assert.equal(
        await q.evaluate(
          (b) => b.tabIndex === 0 && document.activeElement === b,
        ),
        true,
      );
    }
    const channelRows = root.locator(".cbRows>div");
    const channelBars = root.locator(".cbBar>span");
    const waitAmount = async (amount) => {
      await root.locator(".cbNumber").filter({ hasText: amount }).waitFor();
    };
    await metricRadio("7d").press("Enter");
    await checkMetric("7d");
    await waitAmount("$13,590");
    await page.keyboard.press("ArrowRight");
    await checkMetric("30d");
    await waitAmount("$57,600");
    await page.keyboard.press("End");
    await checkMetric("90d");
    await waitAmount("$164,200");
    assert.equal(await channelRows.count(), 5);
    await page.keyboard.press("Tab");
    await waitAmount("$51,200");
    assert.equal(
      await channelRows.first().evaluate((el) => el === document.activeElement),
      true,
    );
    await page.keyboard.press("Tab");
    await waitAmount("$38,600");
    await channelBars.nth(2).hover();
    await waitAmount("$16,900");
    await channelBars.nth(3).hover();
    await waitAmount("$38,600");
    await channelRows.last().hover();
    await waitAmount("$16,900");
    await metricRadio("7d").click();
    await waitAmount("$13,590");
    await page.keyboard.press("ArrowLeft");
    await checkMetric("90d");
    await page.keyboard.press("Escape");
    await checkMetric("90d");
    await go(128);
    await metricRadio("Q4").press("Enter");
    await checkMetric("Q4");
    await root
      .getByText("5 of 6 fit at Q4", { exact: false })
      .first()
      .waitFor();
    for (const [mode, key, count] of [
      ["Q5", "ArrowDown", 5],
      ["Q8", "ArrowRight", 3],
      ["F16", "End", 1],
      ["Q4", "ArrowRight", 5],
      ["F16", "ArrowUp", 1],
    ]) {
      await page.keyboard.press(key);
      await checkMetric(mode);
      assert.ok(
        (await root.innerText()).includes(count + " of 6 fit at " + mode),
      );
    }
    await root.getByText("141", { exact: false }).first().waitFor();
    await metricRadio("Q8").click();
    await checkMetric("Q8");
    await root.getByText("75.0", { exact: false }).first().waitFor();
    await page.keyboard.press("Home");
    await checkMetric("Q4");
    await page.keyboard.press("Escape");
    await checkMetric("Q4");

    await go(132);
    const suppliers = ["Anthropic", "OpenAI", "Google", "xAI"];
    const metrics = ["Tokens", "Cost", "Requests"];
    const expectedTotals = [
      ["4.06M", "2.76M", "1.98M", "960k"],
      ["$25.65", "$25.06", "$6.20", "$3.45"],
      ["1,561", "1,062", "761", "370"],
    ];
    const tip = root.getByRole("tooltip");
    for (const [i, metric] of metrics.entries()) {
      await button(metric).press("Enter");
      assert.equal(await button(metric).getAttribute("aria-pressed"), "true");
      for (const [j, provider] of suppliers.entries()) {
        const total = expectedTotals[i][j];
        const column = button(provider + ": " + total);
        await column.hover();
        await tip.waitFor();
        assert.ok((await tip.innerText()).includes(provider));
        assert.ok((await tip.innerText()).includes(total));
        await column.click();
        assert.equal(await column.getAttribute("tabindex"), "0");
        await page.keyboard.press("Escape");
        assert.equal(await tip.count(), 0);
        await page.keyboard.press("Enter");
        assert.equal(await tip.count(), 0);
        await page.keyboard.press(j === 3 ? "ArrowLeft" : "ArrowRight");
        const next = j === 3 ? 2 : j + 1;
        assert.equal(
          await button(
            suppliers[next] + ": " + expectedTotals[i][next],
          ).evaluate((e) => e === document.activeElement),
          true,
        );
        assert.ok((await tip.innerText()).includes(suppliers[next]));
      }
      await page.keyboard.press("Home");
      assert.ok((await tip.innerText()).includes("Anthropic"));
      await page.keyboard.press("End");
      assert.ok((await tip.innerText()).includes("xAI"));
      await page.keyboard.press("Escape");
      assert.equal(await tip.count(), 0);
    }

    await go(135);
    {
      const radio = (n) => root.getByRole("radio").nth(n);
      const status = root.getByRole("status");
      await radio(0).press("Enter");
      await page.keyboard.press("ArrowLeft");
      assert.equal(await radio(2).getAttribute("aria-checked"), "true");
      await button("Always allow ↵").click();
      assert.match(await status.innerText(), /Always allowed/);
      await tap("Revoke");
      assert.equal(await radio(2).getAttribute("aria-checked"), "true");
      await radio(2).press("ArrowRight");
      assert.equal(await radio(0).getAttribute("aria-checked"), "true");
      await page.keyboard.press("Escape");
      assert.match(await status.innerText(), /Denied/);
      await button("Change").press("Enter");
      await radio(0).press("Enter");
      await page.keyboard.press("Tab");
      await page.keyboard.press("Tab");
      assert.equal(
        await button("Allow once ↵").evaluate(
          (el) => el === document.activeElement,
        ),
        true,
      );
      await page.keyboard.press("Space");
      assert.match(await status.innerText(), /Allowed once/);
      await tap("Change");
      await radio(1).press("Enter");
      await button("Allow for 1 hour ↵").press("Enter");
      assert.match(await status.innerText(), /Allowed for 1 hour/);
      await button("Ask again").waitFor();
      assert.match(await status.innerText(), /Access expired/);
      await tap("Ask again");
      assert.equal(await radio(1).getAttribute("aria-checked"), "true");
      await page.goto("about:blank");
      await go(135);
      await button("37 more").click();
      assert.equal(await root.locator(".pmItems>div").count(), 40);
      await page.keyboard.press("Escape");
      await tap("Change");
      await button("Show less").press("Enter");
      assert.equal(await root.locator(".pmItems>div").count(), 3);
      await page.goto("about:blank");
      await go(135);
      await root
        .getByText(/Ops agent wants/)
        .first()
        .waitFor({ timeout: 14000 });
      await radio(0).press("ArrowLeft");
      assert.equal(await root.getByRole("radio").count(), 2);
      assert.equal(await radio(1).getAttribute("aria-checked"), "true");
      await button("Allow for 1 hour ↵").press("Enter");
      assert.match(await status.last().innerText(), /refund \$240/);
    }

    await go(144);
    {
      const list = root.locator("li[tabindex]");
      const selected = () =>
        list.evaluateAll((items) =>
          items.findIndex((e) => e === document.activeElement),
        );
      await button("Pause").press("Enter");
      assert.equal(
        await button("Play").evaluate((e) => e === document.activeElement),
        true,
      );
      assert.equal(await list.count(), 6);
      const orders = [
        [1, 3, 5, 4, 0, 2],
        [0, 4, 5, 3, 1, 2],
        [1, 2, 3, 5, 0, 4],
      ];
      for (const order of orders) {
        await button("Next question").press("Enter");
        await page.waitForTimeout(800);
        const actual = await list.evaluateAll((items) =>
          items
            .map((e, i) => [i, e.getBoundingClientRect().y])
            .sort((a, b) => a[1] - b[1])
            .map(([i]) => i),
        );
        assert.deepEqual(actual, order);
        await list.nth(order[0]).focus();
        for (const [pos, j] of order.entries()) {
          const row = list.nth(j);
          assert.equal(await selected(), j);
          assert.equal(await row.getAttribute("tabindex"), "0");
          assert.equal(
            (await row.getAttribute("aria-label")).includes("in the prompt"),
            pos < 3,
          );
          await row.hover();
          await row.click();
          await page.keyboard.press("ArrowDown");
          assert.equal(await selected(), order[Math.min(pos + 1, 5)]);
        }
        await page.keyboard.press("Home");
        assert.equal(await selected(), order[0]);
        await page.keyboard.press("End");
        assert.equal(await selected(), order[5]);
        await page.keyboard.press("ArrowUp");
        assert.equal(await selected(), order[4]);
        await page.keyboard.press("Tab");
        assert.equal(
          await button("Previous question").evaluate(
            (e) => e === document.activeElement,
          ),
          true,
        );
      }
      await button("Previous question").press("Space");
      assert.ok(
        (await root.innerText()).includes("Can I export my data to CSV?"),
      );
      await button("Play").press("Enter");
      assert.equal(
        await button("Pause").evaluate((e) => e === document.activeElement),
        true,
      );
      await page.keyboard.press("Tab");
      assert.ok(
        await list.evaluateAll((rows) => rows.includes(document.activeElement)),
      );
      await page.keyboard.press("Tab");
      assert.ok(
        await root.evaluate((el) => !el.contains(document.activeElement)),
      );
    }

    await go(145);
    {
      const stop = button("Stop Esc");
      const status = root.getByRole("status");
      await stop.press("Enter");
      assert.equal(await status.innerText(), "Answer stopped");
      await page.keyboard.press("Tab");
      assert.equal(
        await button("Continue").evaluate(
          (el) => el === document.activeElement,
        ),
        true,
      );
      await page.keyboard.press("Tab");
      assert.equal(
        await button("Dismiss").evaluate((el) => el === document.activeElement),
        true,
      );
      await page.keyboard.press("Space");
      await root
        .getByText("Answer dismissed", { exact: true })
        .waitFor({ state: "attached" });
      await stop.waitFor();
      await page.keyboard.press("Escape");
      assert.equal(await status.innerText(), "Answer stopped");
      await button("Continue").press("Enter");
      assert.equal(await status.innerText(), "Writing an answer");
      await button("Continue").waitFor();
      await tap("Continue");
      await button("Remove “Keep it shorter”").press("Enter");
      assert.equal(await button("Remove “Keep it shorter”").count(), 0);
      await button("Retry").waitFor();
      assert.match(await status.innerText(), /^Answer failed/);
      await button("Remove “Then draft the email to the finance team”").press(
        "Enter",
      );
      await button("Retry").press("Space");
      await button("Copy answer").waitFor();
      assert.equal(await status.innerText(), "Answer finished");
      await page.evaluate(() => {
        window.copiedText = "";
        const clipboard = navigator.clipboard;
        Object.defineProperty(clipboard, "writeText", {
          value: async (text) => {
            window.copiedText = text;
          },
          configurable: true,
        });
      });
      await button("Copy answer").press("Enter");
      assert.equal(await button("Copied").count(), 1);
      assert.equal(
        await page.evaluate(() => window.copiedText),
        await root
          .locator(".rsWords")
          .evaluateAll((els) => els.map((el) => el.innerText).join(" ")),
      );
      await button("Copy answer").waitFor();
      await button("Regenerate answer").press("Enter");
      assert.equal(await status.innerText(), "Writing an answer");
      await stop.press("Enter");
      assert.equal(await status.innerText(), "Answer stopped");
      await stop.waitFor();
      assert.equal(await status.innerText(), "Writing an answer");
    }

    await go(155);
    {
      const group = button("Set up your workspace");
      const steps = [
        "Choose a workspace name",
        "Invite your teammates to collaborate",
        "Connect your calendar",
        "Add a payment method",
        "Choose a plan",
      ];
      const total = (n) => root.getByText(n + "/6", { exact: true });
      await total(1).waitFor();
      assert.equal(await button(steps[1]).isDisabled(), true);
      assert.equal(await button(steps[2]).isDisabled(), true);
      await tap("Minimize setup guide");
      assert.equal(
        await button("Expand setup guide").getAttribute("aria-expanded"),
        "false",
      );
      await tap("Expand setup guide");
      for (const [j, name] of steps.entries()) {
        if (j === 3) {
          await page.waitForTimeout(900);
          assert.equal(
            await button("Set up billing").getAttribute("aria-expanded"),
            "true",
          );
        }
        await button(name).waitFor();
        assert.equal(await button(name).isEnabled(), true);
        await button(name).press(j % 2 ? "Space" : "Enter");
        await total(j + 2).waitFor();
      }
      await page.waitForTimeout(950);
      assert.equal(await group.getAttribute("aria-expanded"), "false");
      assert.equal(
        await button("Set up billing").getAttribute("aria-expanded"),
        "false",
      );
      await group.click();
      await page.waitForTimeout(480);
      await tap(steps[0]);
      await total(5).waitFor();
      assert.equal(await button(steps[1]).getAttribute("aria-pressed"), "true");
      await tap(steps[1]);
      assert.equal(await button(steps[1]).isDisabled(), true);
      await tap("Verify your account");
      await page.waitForTimeout(480);
      await tap("Confirm your email address");
      await total(3).waitFor();
      await tap("Edit");
      await total(3).waitFor();
      await button("Close setup guide").press("Enter");
      await total(1).waitFor();
      assert.equal(await group.getAttribute("aria-expanded"), "true");
      assert.equal(
        await button(steps[0]).getAttribute("aria-pressed"),
        "false",
      );
    }

    await go(162);
    {
      const stack = root.getByRole("region", { name: "Notifications (F8)" });
      const alerts = stack.locator("li:not([inert])");
      const first = alerts.first();
      const active = () =>
        first.evaluate((el) => el === document.activeElement);
      const current = async (title) => {
        await first.getByText(title, { exact: true }).waitFor();
      };
      await current("Report uploaded");
      await page.waitForTimeout(480);
      assert.equal(await alerts.count(), 3);
      await button("Sync").press("Enter");
      await current("Syncing with Google Drive…");
      await page.keyboard.press("F8");
      assert.ok(await active());
      await page.keyboard.press("Tab");
      assert.equal(
        await first
          .getByRole("button")
          .evaluate((el) => el === document.activeElement),
        true,
      );
      await page.keyboard.press("Shift+Tab");
      await current("Couldn't sync");
      await page.keyboard.press("Escape");
      await current("Report uploaded");
      await page.waitForTimeout(490);
      assert.ok(await active());
      await page.keyboard.press("Escape");
      await current("File moved to trash");
      await page.waitForTimeout(510);
      assert.ok(await active());
      await page.keyboard.press("Tab");
      assert.ok(
        await button("Undo").evaluate((el) => el === document.activeElement),
      );
      await page.keyboard.press("Enter");
      await current("File restored");
      await page.waitForTimeout(640);
      await first.hover();
      const b = await first.boundingBox();
      const slide = async (dx) => {
        await page.mouse.move(b.x + 120, b.y + 28);
        await page.mouse.down();
        await page.mouse.move(b.x + 120 + dx, b.y + 28, { steps: 10 });
        await page.mouse.up();
        await page.waitForTimeout(550);
      };
      await slide(64);
      await current("File restored");
      await slide(68);
      await current("Draft saved");
      await tap("Delete file");
      await current("File moved to trash");
      await tap("Save draft");
      await current("Draft saved");
      await tap("Upload report");
      await current("Uploading report…");
      await page.keyboard.press("F8");
      await page.keyboard.press("Tab");
      await page.keyboard.press("Space");
      await page.waitForTimeout(2600);
      assert.equal(
        await stack.getByText("Report uploaded", { exact: true }).count(),
        0,
      );
      await current("Draft saved");
      assert.equal(await alerts.count(), 3);
    }

    await go(171);
    {
      const graphs = root.locator("[role=group][tabindex]");
      const tips = root.getByRole("status");
      const radio = (name) => root.getByRole("radio", { name, exact: true });
      const date = async (text) => {
        await page.waitForFunction(
          (text) =>
            Array.from(document.querySelectorAll(".detail .spTip")).filter(
              (n) => n.innerText.includes(text),
            ).length === 4,
          text,
        );
      };
      assert.equal(await graphs.count(), 4);
      assert.equal(await radio("Area").getAttribute("aria-checked"), "true");
      await radio("Bar").press("Space");
      assert.equal(await radio("Bar").getAttribute("aria-checked"), "true");
      await radio("Bar").press("ArrowLeft");
      assert.equal(
        await radio("Bar").evaluate((el) => el === document.activeElement),
        true,
      );
      await radio("30D").click();
      await date("Feb 8");
      const g = graphs.first();
      await g.focus();
      await page.keyboard.press("ArrowLeft");
      await date("Mar 9");
      assert.ok((await tips.first().innerText()).includes("$581"));
      await page.keyboard.press("Home");
      await date("Feb 8");
      await page.keyboard.press("ArrowRight");
      await date("Feb 9");
      await page.keyboard.press("Escape");
      await page.waitForTimeout(260);
      assert.equal(
        await tips.first().evaluate((el) => getComputedStyle(el).opacity),
        "0",
      );
      await graphs.nth(3).press("ArrowRight");
      await date("Feb 8");
      await graphs.nth(3).press("End");
      await date("Mar 9");
      await radio("7D").press("Enter");
      await date("Mar 9");
      assert.ok((await tips.first().innerText()).includes("$420"));
      await radio("Line").click();
      await graphs.nth(1).hover();
      await date("Mar 6");
      await radio("Area").click();
      await graphs.nth(2).press("Home");
      await date("Mar 3");
      await graphs.nth(2).press("ArrowRight");
      await date("Mar 4");
      await radio("30D").click();
      await date("Feb 9");
    }

    await go(166);
    {
      const tab = (name) => root.getByRole("tab", { name, exact: true });
      const tool = (name) =>
        root
          .getByRole("button", { name: new RegExp("^" + name + ",") })
          .first();
      const input = root.getByRole("textbox", { name: "Input to replay with" });
      const history = root.locator("button[aria-pressed]");
      await tab("Coder").press("ArrowLeft");
      assert.equal(
        await tab("Researcher").getAttribute("aria-selected"),
        "true",
      );
      const blocked = tool("GitHub");
      assert.equal(await blocked.getAttribute("aria-disabled"), "true");
      await blocked.press("Enter");
      assert.equal(await button("Back to the map").count(), 0);
      await tool("Database").press("Enter");
      await button("Back to the map").waitFor();
      await root
        .getByText("permission denied for table accounts", { exact: true })
        .waitFor();
      await tap("Edit input");
      await input.fill("{");
      assert.ok(await button("Run").isDisabled());
      await root.getByText("Not valid JSON", { exact: true }).waitFor();
      await input.fill('{"query":"example"}');
      await tab("Researcher").click();
      assert.equal(await input.inputValue(), '{"query":"example"}');
      await tap("Cancel");
      assert.ok(
        await button("Edit input").evaluate(
          (n) => n === document.activeElement,
        ),
      );
      await tap("Edit input");
      await input.fill('{"query":"preview"}');
      await input.press("Control+Enter");
      assert.equal(await history.count(), 2);
      await button("Replay").waitFor();
      assert.equal(await button("Replay").isDisabled(), true);
      await page.waitForFunction(
        () =>
          document.querySelector(".detail .acFooter button:last-child")
            ?.disabled === false,
      );
      await tap("Replay");
      assert.equal(await history.count(), 3);
      await history.first().press("End");
      assert.equal(await history.last().getAttribute("aria-pressed"), "true");
      await history.last().press("Home");
      assert.equal(await history.first().getAttribute("aria-pressed"), "true");
      await page.keyboard.press("Escape");
      await button("Back to the map").waitFor({ state: "hidden" });
      await page.waitForFunction(() =>
        document.activeElement
          ?.getAttribute("aria-label")
          ?.startsWith("Database,"),
      );
      await tab("Coder").click();
      await tool("Web search").press("Enter");
      await root
        .getByText("Coder hasn't called it yet", { exact: true })
        .waitFor();
      await tab("Writer").click();
      assert.equal(await button("Back to the map").count(), 0);
      await tab("Writer").press("End");
      assert.equal(await tab("Analyst").getAttribute("aria-selected"), "true");
    }

    await go(175);
    {
      const msg = root.getByRole("textbox", { name: "Message" });
      const reset = button("New chat");
      const mic = button("Dictate");
      const speech =
        "Write a friendly reminder that the report is due on Friday";
      const waitResponse = async () =>
        page.waitForFunction(
          () =>
            document.querySelector(".detail .qlLine button[aria-label=Dictate]")
              ?.disabled === false,
        );
      assert.equal(await reset.getAttribute("tabindex"), "-1");
      await button("Polish my email").focus();
      await page.keyboard.press("Tab");
      assert.ok(
        await button("Make it shorter").evaluate(
          (el) => el === document.activeElement,
        ),
      );
      await page.keyboard.press("Space");
      await root.getByText("Writing…", { exact: true }).waitFor();
      assert.ok(await mic.isDisabled());
      await msg.fill("Keep this draft");
      await msg.press("Enter");
      assert.equal(await msg.inputValue(), "Keep this draft");
      await waitResponse();
      assert.match(await root.innerText(), /Here's a tighter version/);
      await reset.press("Enter");
      assert.equal(await msg.inputValue(), "");
      assert.equal(await reset.getAttribute("tabindex"), "-1");
      await msg.fill("   ");
      await tap("Send");
      assert.equal(await msg.inputValue(), "   ");
      await msg.fill("Change the tone");
      await msg.press("Shift+Enter");
      assert.equal(await msg.inputValue(), "Change the tone\n");
      await msg.press("Control+Enter");
      await waitResponse();
      assert.match(await root.innerText(), /I softened the opening/);
      await tap("Dictate");
      const stop = button("Stop dictation");
      assert.equal(await stop.getAttribute("aria-pressed"), "true");
      await stop.press("Escape");
      await stop.press("Enter");
      assert.ok(await msg.evaluate((el) => el.readOnly));
      await root.locator(".qlAsk").filter({ hasText: speech }).waitFor();
      assert.ok(await mic.isDisabled());
      await waitResponse();
      assert.match(await root.innerText(), /Hi team, just a friendly nudge/);
      await reset.click();
      await button("Draft a reply").press("Enter");
      await reset.click();
      await page.waitForTimeout(950);
      assert.equal(await root.locator(".qlThread").count(), 0);
      await button("Polish my email").click();
      await waitResponse();
      assert.match(await root.innerText(), /I fixed two typos/);
      await mic.click();
      await reset.press("Space");
      await page.waitForTimeout(3300);
      assert.equal(await msg.inputValue(), "");
      assert.equal(await root.locator(".qlThread").count(), 0);
    }

    await go(173);
    {
      const pause = button("Pause"),
        resume = button("Resume");
      const settings = button("Call settings");
      const menu = root.getByRole("menu", { name: "Call settings" });
      const toggles = menu.getByRole("menuitemcheckbox");
      const state = root.getByRole("status");
      const metric = root.locator(".bcMetric");
      await pause.press("Enter");
      await root.getByText("Paused", { exact: true }).waitFor();
      assert.equal(await resume.getAttribute("aria-pressed"), "true");
      await settings.click();
      assert.equal(await toggles.count(), 6);
      assert.equal(await menu.getByRole("menuitem").count(), 2);
      assert.ok(
        await toggles.first().evaluate((el) => el === document.activeElement),
      );
      await page.keyboard.press("ArrowUp");
      assert.ok(
        await menu
          .getByRole("menuitem", { name: "Download recording" })
          .evaluate((el) => el === document.activeElement),
      );
      await page.keyboard.press("Home");
      await page.keyboard.press("Space");
      assert.equal(await toggles.first().getAttribute("aria-checked"), "false");
      await page.keyboard.press("ArrowDown");
      await page.keyboard.press("Enter");
      assert.equal(await toggles.nth(1).getAttribute("aria-checked"), "false");
      await toggles.nth(2).click();
      await toggles.nth(3).click();
      assert.equal(await toggles.nth(3).getAttribute("aria-checked"), "true");
      assert.equal(await toggles.nth(4).getAttribute("aria-checked"), "false");
      await root.getByText("25 ms over", { exact: true }).first().waitFor();
      await page.keyboard.press("Escape");
      assert.equal(await settings.getAttribute("aria-expanded"), "false");
      assert.ok(await settings.evaluate((el) => el === document.activeElement));
      await settings.press("Enter");
      assert.deepEqual(
        await toggles.evaluateAll((a) =>
          a.map((n) => n.getAttribute("aria-checked")),
        ),
        ["false", "false", "true", "true", "false", "false"],
      );
      await toggles.first().click();
      await page.keyboard.press("Tab");
      assert.ok(
        await metric.first().evaluate((el) => el === document.activeElement),
      );
      for (let k = 0; k < 5; k++) {
        await metric.nth(k).focus();
        assert.equal(await metric.nth(k).getAttribute("data-active"), "true");
      }
      await root.evaluate((el) => {
        el.textWrites = [];
        Object.defineProperty(navigator, "clipboard", {
          configurable: true,
          value: { writeText: async (text) => el.textWrites.push(text) },
        });
      });
      await settings.click();
      await menu.getByRole("menuitem", { name: "Copy transcript" }).click();
      assert.match(
        await root.evaluate((el) => el.textWrites[0]),
        /annual plan renewal/,
      );
      await resume.click();
      await root.getByText("Speaking", { exact: true }).waitFor();
      await pause.click();
      const answer = root.getByRole("button", { name: /^Answered in/ }).first();
      await page.mouse.move(1, 1);
      await answer.focus();
      assert.match(await answer.getAttribute("aria-label"), /over budget/);
      await answer.press("Escape");
      const hint = root.locator(".bcTip").first();
      await page.waitForTimeout(220);
      assert.equal(
        await hint.evaluate((el) => getComputedStyle(el).opacity),
        "1",
      );
      await page.keyboard.press("Tab");
      await page.waitForTimeout(220);
      assert.equal(
        await hint.evaluate((el) => getComputedStyle(el).opacity),
        "0",
      );
      const before = await root.locator(".bcDialog").innerText();
      await tap("Barge in");
      assert.equal(await root.locator(".bcDialog").innerText(), before);
      assert.equal(await state.innerText(), "Paused");
      await tap("Resume");
      await root.getByText("Interrupted", { exact: true }).first().waitFor();
      await root.getByText("Turn 7", { exact: true }).waitFor();
    }

    await go(168);
    {
      const graph = root.getByRole("group", { name: /tool call/ });
      const start = root.getByRole("slider", { name: "Window start" }),
        end = root.getByRole("slider", { name: "Window end" });
      const clear = button("Clear the window");
      const rows = root.getByRole("radio"),
        ok = root.getByRole("button", { name: /^OK/ }),
        slow = root.getByRole("button", { name: /^Slow/ }),
        error = root.getByRole("button", { name: /^Error/ });
      const label = () => graph.getAttribute("aria-label");
      const focused = async (loc) =>
        assert.ok(await loc.evaluate((el) => el === document.activeElement));
      await root
        .getByText(
          "Slack API rate-limited from 03:12 – 41 retries, backoff up to 2.4s",
          { exact: true },
        )
        .first()
        .waitFor();
      assert.match(
        await label(),
        /marked Fri 03:00 to Fri 18:00: 354 calls, p95 573 ms/,
      );
      await ok.press("Enter");
      assert.equal(await ok.getAttribute("aria-pressed"), "true");
      assert.match(await label(), /260 calls, p95 378 ms/);
      await slow.press("Space");
      assert.equal(await ok.getAttribute("aria-pressed"), "false");
      assert.match(await label(), /89 calls, p95 720 ms/);
      await error.click();
      await page.keyboard.press("Escape");
      assert.equal(await error.getAttribute("aria-pressed"), "true");
      assert.match(await label(), /5 calls, p95 352 ms/);
      await clear.press("Enter");
      await focused(graph);
      assert.equal(await start.count(), 0);
      await error.click();
      await graph.press("Enter");
      await focused(start);
      assert.match(await label(), /Sun 00:00 to Mon 00:00: 439 calls/);
      await page.keyboard.press("Shift+ArrowRight");
      assert.equal(await start.getAttribute("aria-valuetext"), "Sun 06:00");
      await end.press("Home");
      assert.equal(await end.getAttribute("aria-valuetext"), "Sun 06:50");
      await page.keyboard.press("ArrowUp");
      assert.equal(await end.getAttribute("aria-valuetext"), "Sun 07:45");
      await page.keyboard.press("Escape");
      await focused(graph);
      await rows.nth(1).press("ArrowRight");
      await focused(rows.last());
      assert.match(await label(), /^3947 tool calls last 30 days/);
      await graph.press("Space");
      assert.equal(await start.getAttribute("aria-valuetext"), "Nov 29 21:00");
      await rows.last().press("ArrowRight");
      await focused(rows.first());
      assert.match(await label(), /^491 tool calls last 24 hours/);
      await slow.click();
      assert.match(await label(), /^1 tool call last 24 hours/);
      await error.click();
      assert.match(await label(), /p95 351 ms, 7 errors/);
      await error.click();
      assert.equal(
        await root
          .locator(".tlError .tlRoll")
          .last()
          .evaluate((n) => n.innerText.split(".").length),
        2,
      );
      const box = await graph.boundingBox();
      await page.mouse.move(box.x + box.width * 0.31, box.y + 60);
      await page.mouse.down();
      await page.mouse.move(box.x + box.width * 0.57, box.y + 60, { steps: 6 });
      await page.mouse.up();
      assert.match(await label(), /07:25 to 13:40: 240 calls/);
      await clear.click();
      await focused(graph);
    }

    await go(5);
    {
      const area = root.getByLabel("New context"),
        tab = (name) => root.getByRole("tab", { name, exact: true });
      const option = (name) =>
        root.getByRole("option", { name: new RegExp(name + "$") });
      const pick = async (name) => {
        await tap("Switch client");
        await option(name).click();
      };
      const report = (title) =>
        root.getByRole("button", { name: new RegExp("^" + title) }).first();
      const add = async (name) => {
        await tap("Switch client");
        await tap("New client");
        await page.keyboard.type(name);
        await page.keyboard.press("Enter");
      };
      const regenerate = root.getByRole("button", {
        name: "Regenerate",
        exact: true,
      });
      await area.fill("suffix");
      await area.press("Home");
      await page.keyboard.type("@");
      await area.press("ArrowDown");
      await area.press("Tab");
      assert.equal(await area.inputValue(), "@Cash runway suffix");
      // Mention insertion restores the selection on the next animation frame.
      assert.deepEqual(
        await area.evaluate(async (el) => {
          await new Promise(requestAnimationFrame);
          return [
            el.selectionStart,
            el.selectionEnd,
            el === document.activeElement,
          ];
        }),
        [13, 13, true],
      );
      await area.fill("@");
      await area.press("ArrowUp");
      await area.press("Shift+Tab");
      assert.equal(await area.inputValue(), "@Board pack Q3 ");
      await area.fill("@");
      await option("Board pack Q3").hover();
      assert.equal(
        await option("Monthly P&L").getAttribute("aria-selected"),
        "true",
      );
      await area.press("Control+Enter");
      assert.equal(await area.inputValue(), "@Monthly P&L ");
      await area.fill("@");
      await area.press("Escape");
      assert.equal(await root.getByRole("option").count(), 0);
      await area.fill("");
      await tab("Reports").click();
      await report("Monthly P").click();
      await tab("Context").click();
      await tab("Reports").press("Space");
      assert.equal(
        await report("Monthly P").getAttribute("aria-expanded"),
        "true",
      );
      await regenerate.click();
      await report("Cash runway").click();
      await regenerate.press("Enter");
      assert.match(await report("Monthly P").innerText(), /Regenerating/);
      assert.match(await report("Cash runway").innerText(), /6d ago/);
      await root.getByRole("button", { name: /Monthly P.*just now/ }).waitFor();
      await regenerate.press("Space");
      await root
        .getByRole("button", { name: /Cash runway.*just now/ })
        .waitFor();
      await tap("Mention in context");
      assert.equal(await area.inputValue(), "@Cash runway ");
      await tab("Reports").click();
      assert.equal(
        await report("Cash runway").getAttribute("aria-expanded"),
        "true",
      );
      await tap("Sync now");
      await pick("Lumen Labs");
      assert.match(await button("Sync now").innerText(), /3m ago/);
      assert.equal(
        await report("Runway forecast").getAttribute("aria-expanded"),
        "false",
      );
      await pick("Northwind Logistics");
      await root.getByText("Synced just now", { exact: true }).waitFor();
      assert.equal(
        await report("Cash runway").getAttribute("aria-expanded"),
        "false",
      );
      await pick("Halcyon Health");
      await tap("Switch client");
      await tap("New client");
      await page.keyboard.type("  Newco  ");
      await page.keyboard.press("Escape");
      await tap("Switch client");
      await tap("New client");
      assert.equal(
        await root.getByLabel("New client name").inputValue(),
        "  Newco  ",
      );
      await page.keyboard.press("Enter");
      assert.match(await root.innerText(), /Revenue/);
      assert.match(await root.innerText(), /Net profit/);
      await add("Fifth");
      await tap("Switch client");
      assert.equal(await option("Fifth").getAttribute("aria-selected"), "true");
      await page.keyboard.press("Escape");
    }

    await go(88);
    {
      const compact = button("Compact now"),
        list = root.locator("li[tabindex]"),
        tools = list.nth(1);
      const focus = async (e) =>
        assert.ok(await e.evaluate((n) => n === document.activeElement));
      await list.nth(7).waitFor();
      await compact.focus();
      const n = await list.count();
      assert.ok(n >= 8 && n <= 15);
      await page.keyboard.press("Shift+Tab");
      await focus(list.nth(n - 1));
      await page.keyboard.press("ArrowDown");
      await focus(list.nth(n - 1));
      await page.keyboard.press("Home");
      await page.keyboard.press("ArrowUp");
      await focus(list.first());
      await page.keyboard.press("ArrowDown");
      await focus(tools);
      const tooltip = root.getByRole("tooltip");
      assert.match(await tooltip.innerText(), /GitHub/);
      await page.keyboard.press("Enter");
      await page.keyboard.press("ArrowDown");
      assert.equal(await tools.getAttribute("aria-expanded"), "true");
      await page.keyboard.press("Escape");
      assert.equal(await tools.getAttribute("aria-expanded"), "false");
      await focus(list.nth(2));
      await tools.hover();
      assert.equal(await tools.getAttribute("aria-expanded"), "true");
      await tools.click();
      await page.mouse.move(5, 15);
      assert.equal(await tools.getAttribute("aria-expanded"), "true");
      await page.keyboard.press("Escape");
      await page.keyboard.press("End");
      await page.keyboard.press("Tab");
      await focus(compact);
      await compact.press("Space");
      assert.equal(await compact.isDisabled(), true);
      assert.equal(
        await root.locator('li[aria-label$="being compacted"]').count(),
        (await list.count()) - 4,
      );
      const fold = root.locator('li[aria-label^="Summary,"]');
      await fold.waitFor();
      assert.equal(await fold.getAttribute("aria-expanded"), null);
      await root
        .locator('li[aria-label^="Summary,"][aria-expanded=false]')
        .waitFor();
      assert.equal(await compact.isEnabled(), true);
      await fold.focus();
      await fold.press("Space");
      await page.keyboard.press("ArrowDown");
      assert.match(await tooltip.innerText(), /entries in one summary/);
      await page.keyboard.press("Escape");
      assert.equal(await tooltip.count(), 0);
      assert.match(await root.getByRole("status").innerText(), /Compacted/);
    }

    assert.deepEqual(errors, []);
    console.log("396 interaction scenarios passed");
  } finally {
    await browser.close();
  }
})();
