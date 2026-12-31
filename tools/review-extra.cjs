const probe = require("./screen-probe.cjs");
const paths = {
  146: async ({ btn, el, press, click, snap, out }) => {
    let names = [
      "Merge",
      "Redline",
      "Split",
      "Rotate",
      "Refund",
      "Tag",
      "Bump",
      "Post",
    ];
    for (let n of names) {
      await btn(new RegExp("^" + n)).click();
      await snap(n, 320, true);
      const e = btn(/^Edit/);
      if (await e.isEnabled()) {
        await e.click();
        await snap("edit" + n, 260, true);
        await press("Escape");
      }
    }
    await click("unsure", btn(/^Unsure/));
    await press("ArrowDown");
    await press("s");
    await press("r");
    await snap("reject", 220, true);
  },
  147: async ({ btn, snap, click, press }) => {
    await snap("finish", 11000, true);
    await click("Pause");
    await click("from", btn(/^Attempt 2/));
    await snap("past", 260, true);
    await press("Escape");
  },
  148: async ({ by, press, snap }) => {
    await snap("ready", 8700, true);
    await by("treeitem", /^Coupon/).focus();
    await press("Enter");
    await snap("info", 180, true);
    await press("Escape");
  },
  149: async ({ btn, by, click, press, snap, p, el }) => {
    await click("remove", btn(/^Remove/));
    await click("input", el.locator("textarea"));
    await p.keyboard.type("Shorter");
    await press("Tab");
    await snap("mode", 200, true);
    await press("Escape");
    await snap("stop", 150, true);
  },
};
let ids = process.argv.filter((x) => /^\d+$/.test(x));
probe(
  Object.fromEntries(
    Object.entries(paths).filter(([id]) => !ids.length || ids.includes(id)),
  ),
  "review-extra",
  process.argv.includes("--reference"),
);
