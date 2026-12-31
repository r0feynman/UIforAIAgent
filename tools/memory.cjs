const probe = require("./screen-probe.cjs");
const memory = [
  async ({ by, btn, click, snap, p, el, press }) => {
    let t = el.getByRole("treeitem");
    for (let j of [1, 2, 4, 5, 7, 8, 9, 11, 12, 14])
      await click("row" + j, t.nth(j));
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
  async ({ by, btn, click, snap, p, el, press }) => {
    await click("Remember");
    let input = el.locator("textarea").first();
    await input.fill("Use short summaries");
    await snap("filled", 400, true);
    await press("Enter");
    await snap("new", 250, true);
    await click("review", by("tab", /^To review/));
    await snap("choices", 300, true);

    await click("keep", el.getByText("Keep", { exact: true }).first());
    await snap("kept", 700, true);
    await click("skip", el.getByText("Don't keep", { exact: true }).first());
    await snap("finished", 350, true);
  },
  async ({ by, btn, click, snap, p, el, press }) => {
    await click("scope", btn(/^Applies to/));
    await press("ArrowDown");
    await press("Enter");
    await snap("moved", 400, true);
    const input = el.locator("textarea").last();
    await input.fill("Don't email on Friday");
    await press("Enter");
    await snap("edited", 350, true);
    await click("Forget");
    await click("Undo");
    await snap("restored", 350, true);
    let sep = by("separator", "Resize memory");
    await sep.focus();
    for (let k of ["Home", "End"]) await press(k);
    await sep.dblclick();
    await snap("reset");
  },
];
memory.push(
  async ({ p, by, btn, click, snap, el, press }) => {
    await click("review", by("tab", /^To review/));
    await click("choice", by("treeitem", /^Priya/));
    await snap("pending", 100, true);
    await click("first", btn("Keep"));
    await click("second", btn("Don't keep"));
    await click("Undo");
    await press("Escape");
  },
  async ({ p, by, btn, click, snap, el, press }) => {
    let q = el.getByPlaceholder("Search memory");
    await q.fill("northwind");
    await snap("north");
    await q.fill("zzxxyy");
    await snap("none", 120, true);
    await press("Escape");
    await press("Escape");
    await click("focus", by("treeitem", /^Nothing/));
    await click("focusagain", by("treeitem", /^Nothing/));
    await btn("Open").click();
    await p.waitForURL(/(screens\/|#)inbox$/);
    await snap("open");
  },
);
const remote = process.argv.includes("--reference");
Promise.all(memory.map((fn, j) => probe({ 210: fn }, "mem" + j, remote)));
