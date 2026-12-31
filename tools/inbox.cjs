const probe = require("./screen-probe.cjs");
const fns = [
  async ({ by, btn, click, snap, p, el, press }) => {
    let t = el.getByRole("option");
    for (let j = 1; j < 5; j++) {
      await click("option" + j, t.nth(j));
      await snap("item" + j, 150, true);
    }
    await click("done", by("tab", "Done"));
    await snap("history", 150, true);
    for (let j = 0; j < (await t.count()); j++)
      await click("done" + j, t.nth(j));
  },
  async ({ by, btn, click, snap, p, el, press }) => {
    await click("sqs", el.getByRole("radio").nth(1));
    await press("ArrowDown");
    await press("1");
    await click("Send");
    await snap("sent", 300, true);
    await snap("next", 1300, true);
    await click("Later");
    await snap("later", 150, true);
  },
  async ({ by, btn, click, snap, p, el, press }) => {
    await click("read", by("option", /^Decision/));
    for (let k of ["ArrowDown", "ArrowDown", "End", "Home", "2", "3", "Enter"])
      await press(k);
    await snap("end", 150, true);
  },
  async ({ by, btn, click, snap, p, el, press }) => {
    let q = el.locator("input[aria-label='Tell it something else']").first();
    await q.fill("Use our existing queue");
    await snap("custom", 250, true);
    await press("Enter");
    await snap("sent", 500, true);
    await click("done", by("tab", "Done"));
    await snap("history", 300, true);
  },
];

fns.push(
  async ({ el, click, press, snap, by, btn }) => {
    await click("Later");
    await snap("deferred", 1300, true);
    if (await btn("Undo").isVisible()) await click("Undo");
    await click("done", by("tab", "Done"));
    await click("Reopen");
    await snap("reopened", 1350, true);
  },
  async ({ el, click, press, snap, by, btn }) => {
    await click("approval", el.getByRole("option").nth(2));
    await click("Approve");
    await snap("next", 1200, true);
    await click("Calm and factual");
    await click("Send");
    await snap("next2", 1500, true);
  },
  async ({ el, click, press, snap, by, btn }) => {
    await click("pick", el.getByRole("option").nth(1));
    await click("choice", el.getByRole("radio").nth(1));
    await click("Send");
    await snap("approval", 1500, true);
    await click("Decline");
    await snap("result", 1500, true);
  },
);
const remote = process.argv.includes("--reference");
const only = process.argv.slice(2).filter((k) => /^\d+$/.test(k));
Promise.all(
  fns.map((fn, j) =>
    !only.length || only.includes(String(j))
      ? probe({ 244: fn }, "ib" + j, remote)
      : null,
  ),
);
