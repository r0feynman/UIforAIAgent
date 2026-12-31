const probe = require("./screen-probe.cjs");
const paths = [
  "Send",
  "Discard",
  "Draft with AI",
  "change",
  "people",
  "model",
].map((s, i) => async ({ el, p, by, btn, click, snap, wait, press }) => {
  if (i < 4) {
    await wait(5800);
    await snap("ready", 50, true);
    if (i === 3) {
      await by("textbox", "Subject").fill("Demo");
      await btn("Noah Bennett").hover();
      await btn("Remove Noah Bennett").click();
      await snap("remove");
      await snap("changed", 300, true);
      return;
    }
    await click(s);
    await snap("after", 250, true);
    await snap("later", 1800, true);
  } else if (i === 4) {
    await click("Add");
    await p.keyboard.type("Jonas");
    await snap("filtered", 250);
    await press("ArrowDown");
    await press("Enter");
    await snap("selected", 250, true);
    await click("Done");
    await snap("done", 150, true);
  } else {
    await click("model", btn(/^Model:/));
    for (let k of ["ArrowDown", "End", "Home", "Enter"]) await press(k);
    await snap("selected", 150, true);
  }
});
const ids = process.argv.filter((x) => /^\d+$/.test(x));
paths.forEach(
  (fn, i) =>
    (!ids.length || ids.includes(String(i))) &&
    probe({ 122: fn }, "outreach" + i, process.argv.includes("--reference")),
);
