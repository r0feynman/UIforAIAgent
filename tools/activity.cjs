const probe = require("./screen-probe.cjs");
const titles = [
  "Sent the weekly",
  "Refunded 38",
  "Posted the staging",
  "Opened pull request",
  "Booked a review",
  "Created “Northwind",
  "Merged #479",
  "Sent an invoice",
  "Asked Tom",
];
const queue = {
  rows: async ({ p, by, btn, press, click, snap, el }) => {
    for (const n of titles.slice(1))
      await click(n, btn(new RegExp("^[0-9].*" + n)));
    await press("ArrowUp");
    await press("Home");
    await press("Enter");
  },
  filters: async ({ p, by, btn, press, click, snap, el }) => {
    await click("undo-inline", btn(/^Undo: Posted/));
    await press("Escape");
    await click("own", by("tab", /^On its own/));
    await press("ArrowRight");
    await press("End");
    await press("Home");
    const search = el.getByPlaceholder("Search activity");
    await search.fill("billing");
    await snap("billing");
    await search.fill("nothing-here");
    await snap("empty", 450, true);
    await click("Show all");
    await search.fill("github");
    await snap("github");
    await press("Escape");
    await press("Escape");
  },
  panel: async ({ p, by, btn, press, click, snap, el }) => {
    await click("Undo");
    await snap("undone", 400, true);
    const sep = by("separator", "Resize step");
    await sep.focus();
    for (const key of ["ArrowRight", "Home", "End"]) await press(key);
    await sep.dblclick();
    await snap("reset");
    await btn("Close step").click();
    await p.mouse.move(1400, 800);
    await snap("close");
    await click("Open step");
    await click("select", btn(/^[0-9].*Posted the staging/));
    await click("deselect", btn(/^[0-9].*Posted the staging/));
  },
};
const dirs =
  process.argv.length > 2 ? process.argv.slice(2) : Object.keys(queue);
async function run() {
  while (dirs.length) {
    const k = dirs.shift();
    await Promise.all(
      [true, false].map((remote) =>
        probe(
          { 198: queue[k] },
          (process.env.RUN || "activity") + "-" + k,
          remote,
        ),
      ),
    );
  }
}
Promise.all([run(), run()]);
