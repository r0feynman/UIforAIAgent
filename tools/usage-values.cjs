const probe = require("./screen-probe.cjs");
probe(
  {
    157: async ({ el, by, p, out, snap, wait }) => {
      out.series = {};
      for (let count of [7, 30]) {
        await by("radio", count + "D").click();
        await wait(850);
        const chart = by("group", /^Latency/);
        await chart.focus();
        const samples = (out.series[count] = []);
        for (let j = 0; j < count; j++) {
          await p.keyboard.press(j ? "ArrowRight" : "Home");
          await wait(145);
          samples.push(await el.getByRole("status").allTextContents());
        }
        await snap(count + "days", 180, true);
      }
    },
    158: async ({ el, p, press, snap, click, by, btn }) => {
      await click("Continue");
      await snap("empty", 160, true);
      let inputs = el.locator("input");
      await inputs.first().fill("Delta Q");
      await snap("name", 100, true);
      await click("Continue");
      await inputs.first().fill("bad");
      await press("Enter");
      await snap("invalid", 180, true);
      await inputs.first().fill("");
      await click("Continue");
      await click("business", by("radio", /^Business/));
      await press("ArrowUp");
      await click("Continue");
      await snap("review", 180, true);
      await click("Edit workspace");
      await snap("edit", 200, true);
      await click("Back to review");
      await snap("updated", 200, true);
    },
  },
  "usage-values",
  process.argv.includes("--reference"),
);
