const probe = require("./screen-probe.cjs");
const fns = [
  async ({ el, click, btn, p, snap, press }) => {
    for (let s of [
      "New signup",
      "Document upload",
      "Classify customer",
      "Enrich company",
      "Branch",
      "Notify team",
      "Create record",
    ]) {
      let item = el.locator('[aria-label^="' + s + ', "]').first();
      await click(s, item);
      await snap(s.replaceAll(" ", ""), 100, true);
      await press("Escape");
    }
  },
  async ({ el, click, btn, p, snap, press }) => {
    for (let s of [/^A affectui/, /^Customer onboarding/, /^Main/i]) {
      await click(
        s.source.slice(1, 6),
        s.source.includes("affectui")
          ? el
              .locator("button[aria-expanded]")
              .filter({ hasText: /TEAM/i })
              .first()
          : btn(s),
      );
      await press("Escape");
    }
    await click("Publish");
    await snap("published", 150, true);
    await click("Comment");
    await snap("comment", 100, true);
    await press("Escape");
    await click("Zoom in");
    await click("Fit to view");
  },
  async ({ el, click, btn, p, snap, press, by }) => {
    await click("Run workflow");
    await snap("running", 100, true);
    for (let s of ["Payload", "Triggers", "Errors", "Timeline", "Runs"])
      await click(s, by("tab", new RegExp("^" + s)));
    await snap("ended", 6000, true);
    const sep = by("separator", "Resize run panel");
    await sep.focus();
    for (let k of ["ArrowUp", "Shift+ArrowDown", "Home", "End"]) await press(k);
    await sep.dblclick();
    await snap("reset");
  },
  async ({ el, btn, click, snap, press, p }) => {
    await click("insert", btn(/^Add node after Document/));
    await snap("inserted", 200, true);
    await press("ArrowDown");
    await press("Enter");
    await snap("added", 300, true);
    await press("Escape");
    await press("Control+z");
    await press("Control+Shift+z");
  },
  async ({ el, btn, click, snap, press, p }) => {
    await click("add", btn("Wait"));
    await snap("added", 200, true);
    await press("Delete");
    await snap("remove", 250, true);
    await click("select", btn(/^Connection from Branch/));
    await press("Delete");
    await snap("unlinked", 120, true);
  },
];
fns.push(
  ...[
    "New signup",
    "Document upload",
    "Classify customer",
    "Enrich company",
    "Branch",
    "Notify team",
    "Create record",
  ].map((s, j) => async ({ p, btn, el, by, click, snap, press, out }) => {
    await click("open", el.locator('[aria-label^="' + s + ', "]').first());
    const panel = el.locator("[role=region]").last();
    out.steps.at(-1).values = await panel
      .locator("input,textarea")
      .evaluateAll((els) => els.map((e) => [e.placeholder, e.value]));
    if (j === 4) await click("Add condition");
    if (j === 5) {
      await panel.locator("input").first().fill("#events");
      await snap("channel");
    } else {
      await click("options", panel.locator("[role=combobox]").first());
      await press("ArrowDown");
      await press("Enter");
    }
    if (j === 2) await click("Calculator");
    if (j === 1) await click(".csv", btn(/^.csv/));
    await click(
      "connect",
      panel.getByText("Connect to…", { exact: true }).first(),
    );
    await snap("menu", 100, true);
    await press("Escape");
    await press("Escape");
  }),
);
const only = process.argv.slice(2).filter((x) => /^\d+$/.test(x));
Promise.all(
  fns.map((fn, j) =>
    only.length && !only.includes(String(j))
      ? null
      : probe({ 265: fn }, "wf" + j, process.argv.includes("--reference")),
  ),
);
