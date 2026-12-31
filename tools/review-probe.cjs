const probe = require("./screen-probe.cjs");
const paths = {
  146: async ({ btn, click, press, snap }) => {
    await click("risk", btn(/^High risk/));
    await press("ArrowDown");
    await snap("risk2", 200, true);
    await click("all", btn(/^All/));
    await click("merge", btn(/^Merge/));
    await click("post", btn(/^Post release/));
    await click("edit", btn(/^Edit/));
    await snap("editing", 200, true);
    await press("Escape");
    await press("s");
    await press("a");
    await snap("approved", 200, true);
    await press("r");
    await snap("rejected", 200, true);
  },
  147: async ({ btn, click, press, snap }) => {
    await click("Pause");
    await click("first", btn(/^Attempt 1/));
    await press("ArrowRight");
    await snap("info", 200, true);
    await press("Escape");
    await click("Play");
    await snap("later", 3600, true);
    await click("second", btn(/^Attempt 2/));
    await snap("secondinfo", 250, true);
  },
  148: async ({ by, press, click, snap }) => {
    await click("root", by("treeitem", /^Checkout/));
    for (let k of [
      "ArrowDown",
      "ArrowRight",
      "ArrowRight",
      "End",
      "Home",
      "Enter",
      "Escape",
    ])
      await press(k);
    await snap("tree", 100, true);
    await click("cart", by("treeitem", /^Cart/));
    await snap("cartinfo", 200, true);
  },
  149: async ({ el, p, press, click, btn, by, snap }) => {
    await click("act", by("radio", "Act"));
    await click("permission", btn(/^Permissions/));
    await snap("options", 200, true);
    await press("ArrowDown");
    await press("Enter");
    await click("input", el.locator("textarea"));
    await p.keyboard.type("Add a day trip");
    await snap("filled", 180, true);
    await press("Enter");
    await snap("reply", 240, true);
    await press("Escape");
    await snap("stopped", 300, true);
  },
  150: async ({ btn, click, snap, press }) => {
    await click("Open");
    await snap("expanded", 200, true);
    await press("Tab");
    await press("Enter");
    await press("Escape");
    await snap("closed", 180, true);
  },
  151: async ({ btn, by, click, press, snap }) => {
    await by("slider", "Start").focus();
    await press("ArrowRight");
    await press("Shift+ArrowRight");
    await press("Tab");
    await press("ArrowLeft");
    await snap("change", 120, true);
    await click("Open");
    await snap("expanded", 120, true);
  },
  152: async ({ btn, press, click, snap }) => {
    await click("pause", btn(/^Pause Ingest/));
    await click("resume", btn(/^Resume Ingest/));
    await click("refund", btn(/^Open Refund/));
    await snap("refundinfo", 100, true);
    await press("Escape");
    await press("ArrowDown");
    await press("Enter");
    await snap("task", 180, true);
  },
  153: async ({ btn, press, click, snap }) => {
    await press("Tab");
    await snap("second", 3600, true);
  },
};
const ids = process.argv.filter((x) => /^\d+$/.test(x));
probe(
  Object.fromEntries(
    Object.entries(paths).filter(([id]) => !ids.length || ids.includes(id)),
  ),
  "review-probe",
  process.argv.includes("--reference"),
);
