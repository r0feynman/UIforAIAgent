const probe = require("./screen-probe.cjs");
const retry = process.argv.includes("--retry");
probe(
  {
    147: async ({ btn, snap, click }) => {
      await btn(/^Attempt 3.*passed/).waitFor({ timeout: 22000 });
      await click("Pause");
      await btn(/^Attempt 1/).hover();
      await snap("hover", 340, true);
      await click("last", btn(/^Attempt 3/));
      await snap("passed", 160, true);
    },
    148: async ({ btn, by, click, snap }) => {
      await btn("Fix it").waitFor({ timeout: 24000 });
      await snap("cause", 160, true);
      await click("cart", by("treeitem", /^Cart/));
      await snap("diff", 500, true);
      await click(retry ? "Retry from here" : "Fix it");
      await snap("after", 700, true);
      await snap("later", 4400, true);
    },
    149: async ({ btn, el, click, p, snap, press }) => {
      await click("input", el.locator("textarea"));
      await p.keyboard.type("Early dinner");
      await press("Alt+Enter");
      await snap("queue", 160, true);
      await press("Escape");
      await snap("stop", 180, true);
      await click("Resume");
      await snap("resumed", 150, true);
      await click("stop2", btn(/^Stop/));
      await click(retry ? "Retry" : "Dismiss");
      await snap("after", 220, true);
    },
  },
  retry ? "run-retry" : "run-paths",
  process.argv.includes("--reference"),
);
