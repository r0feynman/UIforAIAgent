const probe = require("./screen-probe.cjs");
async function workload({ el, p, click, snap, press, btn, by, wait, out }) {
  const board = el.locator('[aria-label^="How busy"]').first();
  await click("Open agent");
  for (let n of [
    "Support",
    "Research",
    "Code reviewer",
    "Triage",
    "Billing",
    "Report writer",
  ])
    await click(n, btn(new RegExp("^" + n + " .*limit now")));
  await press("ArrowUp");
  await press("Enter");
  const sep = by("separator", "Resize agent");
  await sep.focus();
  for (let k of ["ArrowRight", "Shift+ArrowLeft", "Home", "End"])
    await press(k);
  await sep.dblclick();
  await snap("reset");
  await btn("Close agent").click();
  await p.mouse.move(1400, 850);
  await snap("close");
  await board.focus();
  for (let k of ["Home", "ArrowRight", "End", "ArrowDown", "Escape"])
    await press(k);
  const r = await board.boundingBox();
  for (const [x, y] of [
    [70, 8],
    [160, 28],
    [320, 57],
  ]) {
    await p.mouse.move(r.x + x, r.y + y);
    await snap("hover" + x, 330);
  }
  await p.mouse.move(1400, 850);
  await board.focus();
  await p.keyboard.press("Home");
  await p.keyboard.press("ArrowUp");
  out.cells = [];
  for (let j = 0; j < 6; j++) {
    if (j) await p.keyboard.press("ArrowDown");
    await p.keyboard.press("Home");
    for (let k = 0; k < 48; k++) {
      if (k) await p.keyboard.press("ArrowRight");
      await wait(20);
      out.cells.push(
        await el.evaluate((e) =>
          e.innerText
            .match(/(\d+) % of its limit, (.+?) · (\d\d:\d\d)/)
            ?.slice(1),
        ),
      );
    }
  }
  await click("Select support", btn(/^Support agent –/));
  await click("Deselect support", btn(/^Support agent –/));
  await click("Reopen", btn("Open agent"));
}
Promise.all(
  [true, false].map((remote) =>
    probe({ 223: workload }, process.env.RUN || "workload", remote),
  ),
);
