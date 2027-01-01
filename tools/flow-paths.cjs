const probe = require("./screen-probe.cjs");
const flows = {
  159: async ({ el, p, snap, wait }) => {
    await wait(9300);
    for (let j of [7, 3, 0]) {
      const b = el.locator("button").nth(j);
      await b.focus();
      await p.keyboard.press("Enter");
      await snap("pick" + j, 200, true);
      await p.keyboard.press("Escape");
      await snap("return" + j, 100);
    }
  },
  160: async ({ snap, click, btn, press }) => {
    await snap("done", 7100, true);
    await click("open", btn(/^Worked/));
    await snap("expanded", 150, true);
    await press("Escape");
  },
  161: async ({ click, btn, press, snap }) => {
    for (let s of ["Full transcript", "Prompt"]) {
      await click(s, btn(new RegExp("^" + s)));
      await click("Mark fixed");
      await snap("fixed" + s, 160, true);
      await press("Escape");
    }
    await click("stripe", btn(/^Refund request/));
    await snap("payment", 160, true);
  },
};
const ids = process.argv.filter((v) => /^\d+$/.test(v));
probe(
  Object.fromEntries(
    Object.entries(flows).filter(([i]) => !ids.length || ids.includes(i)),
  ),
  "flow-paths",
  process.argv.includes("--reference"),
);
