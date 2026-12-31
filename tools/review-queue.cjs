const probe = require("./screen-probe.cjs");
probe(
  {
    146: async ({ el, btn, click, press, snap, p }) => {
      await click("merge", btn(/^Merge/));
      await press("r");
      await press("2");
      await snap("reason", 200, true);
      await press("z");
      await snap("undo", 200, true);
      await click("refund", btn(/^Refund/));
      await press("e");
      await el.getByLabel("Amount", { exact: true }).fill("99");
      await click("approveEdit", btn(/^Approve with edits/));
      await snap("edited", 220, true);
      await click("undoClick", btn(/^Undo/));
      await click("skip", btn(/^Skip/));
      await press("ArrowUp");
      await press("a");
      await snap("approve", 220, true);
    },
  },
  "queue",
  process.argv.includes("--reference"),
);
