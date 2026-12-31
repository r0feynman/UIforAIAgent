const probe = require("./screen-probe.cjs");
const tasks = [
  async ({ by, btn, click, snap, p, el, press }) => {
    await click("done", by("tab", "Done"));
    for (let j of [1, 3, 4, 6])
      await click("done" + j, el.getByRole("treeitem").nth(j));
  },
  async ({ by, btn, click, snap, p, el, press }) => {
    await click("New task");
    await click("project", btn(/^Project:/));
    await press("ArrowDown");
    await press("Enter");
    await el.locator("textarea").first().fill("Review design tokens");
    await snap("filled", 150, true);
    await press("Enter");
    await snap("result", 500, true);
    await snap("later", 4100, true);
  },
  async ({ by, btn, click, snap, p, el, press }) => {
    await click("ingest-design.md");
    await snap("file", 200, true);
    await click("Ingest", by("tab", "Ingest pipeline"));
    await click("staging");
    await snap("staging-open", 150, true);
    await click("client", by("treeitem", /^Client/));
    await click("New tab");
    await click("Terminal", btn(/^Terminal/));
    await snap("tools", 250, true);
  },
  async ({ by, btn, click, snap, p, el, press }) => {
    const sep = by("separator", "Resize task");
    await sep.focus();
    for (let k of ["Home", "End"]) await press(k);
    await sep.dblclick();
    await snap("reset");
    await click("Close Ingest pipeline");
    await snap("empty", 250, true);
    await click("rea", by("treeitem", /^Ingest/));
    await click("close", btn("Close task"));
    await snap("closed", 120, true);
  },
  async ({ by, btn, click, snap, p, el, press }) => {
    await click("decide", btn(/^Decide in Inbox/));
    if (!/(screens\/|#)inbox/.test(p.url())) throw Error(p.url());
  },
];
tasks.push(
  async ({ by, btn, click, snap, p, el, press }) => {
    await click("Done", by("tab", "Done"));
    await snap("done", 120, true);
    await click("New task");
    await snap("new", 100, true);
    await press("Escape");
    await click("New tab");
    await snap("tabs", 100, true);
  },
  async ({ by, btn, click, snap, p, el, press }) => {
    let t = el.getByRole("treeitem");
    for (let j of [2, 3, 4, 6, 7, 8, 10, 11]) await click("row" + j, t.nth(j));
    await snap("last", 200, true);
    for (let k of [
      "ArrowUp",
      "Home",
      "End",
      "ArrowLeft",
      "ArrowLeft",
      "ArrowRight",
      "Enter",
    ])
      await press(k);
  },
  async ({ btn, p, wait }) => {
    await btn("Show agents").click();
    await wait(550);
    if (!p.url().endsWith("agent-orchestration")) throw Error(p.url());
  },
);
const reference = process.argv.includes("--reference");
Promise.all(tasks.map((fn, j) => probe({ 219: fn }, "tasks" + j, reference)));
