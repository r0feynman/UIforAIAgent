const probe = require("./screen-probe.cjs");
const paths = [
  async ({ btn, click, snap, press }) => {
    for (let s of ["Assistant", "Prefers", "Redesign", "GitHub", "Vercel"]) {
      await click(s, btn(new RegExp("^" + s)));
      await snap("show" + s, 100, true);
      await press("Escape");
    }
  },
  async ({ click, btn, press, by, snap }) => {
    await click("GitHub", btn(/^GitHub,/));
    await click("revoke", by("switch", "Allow access"));
    await press("Escape");
    for (let k of [
      "ArrowDown",
      "End",
      "Home",
      "ArrowLeft",
      "ArrowLeft",
      "End",
      "Home",
      "ArrowRight",
    ])
      await press(k);
    await click("Assistant", btn(/^Assistant,/));
    await click("Add");
    await snap("dialog", 200, true);
    await press("Escape");
  },
  async ({ click, btn, press, by, snap }) => {
    await click("Prefers", btn(/^Prefers short/));
    await click("pause", by("switch", "Use this memory"));
    await press("Escape");
    await click("budget", btn(/^Q4 design/));
    await click("Forget");
    await snap("forgot", 250, true);
  },
];
paths.forEach((path, i) =>
  probe({ 123: path }, "map-path" + i, process.argv.includes("--reference")),
);
