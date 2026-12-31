const probe = require("./screen-probe.cjs");
probe(
  {
    130: async ({ p, el, btn, click, snap }) => {
      await btn("Run").waitFor({ timeout: 20000 });
      await snap("ready", 200, true);
      await click("Run");
      await snap("after", 500, true);
      await snap("later", 2500, true);
    },
  },
  "model-run",
  process.argv.includes("--reference"),
);
