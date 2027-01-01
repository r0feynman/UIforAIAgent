const probe = require("./screen-probe.cjs");
const reference = process.argv.includes("--reference");
async function inspect({ el, p, snap, btn, wait, out }) {
  const nodes = [
    "Customer,",
    "Support agent",
    "Help docs",
    "Customers",
    "Claude",
    "Stripe",
    "Slack",
    "Chat message",
    "Search query",
    "Order lookup",
    "Prompt",
    "Refund request",
    "Full transcript",
  ];
  for (let [i, n] of nodes.entries()) {
    let b = btn(new RegExp("^" + n));
    await b.click();
    await snap(n, 260, true);
    const current = out.steps.at(-1);
    current.detail = await el.evaluate((e) => {
      let rect = e.getBoundingClientRect();
      return [
        ...e.querySelectorAll(
          "[role=dialog],button[aria-expanded],button[aria-pressed],button[aria-haspopup]",
        ),
      ].map((b) => {
        let r = b.getBoundingClientRect();
        return [
          b.getAttribute("aria-label"),
          b.getAttribute("role"),
          b.getAttribute("aria-expanded"),
          b.getAttribute("aria-pressed"),
          b.getAttribute("aria-haspopup"),
          b.tabIndex,
          ...[r.x - rect.x, r.y - rect.y, r.width, r.height].map(
            (v) => +v.toFixed(2),
          ),
        ];
      });
    });
    if ([0, 1, 10].includes(i)) {
      await p.keyboard.press("Tab");
      await snap(n + " tab", 140);
      await p.keyboard.press("Shift+Tab");
      await snap(n + " back", 140);
    }
    await p.keyboard.press("Escape");
    await wait(180);
  }
}
async function resolveRisks({ click, btn, press, snap }) {
  for (let s of ["Full transcript", "Prompt"]) {
    await click(s, btn(new RegExp("^" + s)));
    await click("Mark fixed");
    await snap("fixed" + s, 160, true);
    await press("Escape");
  }
  await click("stripe", btn(/^Refund request/));
  await snap("payment", 160, true);
}
async function drill({ el, btn, click, snap, press, wait }) {
  for (const [node, flow] of [
    ["Support agent", "Prompt"],
    ["Slack", "Full transcript"],
    ["Customer,", "Chat message"],
  ]) {
    await click(node, btn(new RegExp("^" + node)));
    await click(
      flow,
      el
        .getByRole("dialog")
        .getByRole("button", { name: new RegExp("^" + flow) }),
    );
    await snap(flow + " drill", 200, true);
    await press("Escape");
  }
}
async function cycle({ el, snap, p, btn, wait, out }) {
  const start = Date.now();
  for (let i = 0; i < 32; i++) {
    await snap("cycle" + i, 350);
    const s = out.steps.at(-1);
    s.elapsed = Date.now() - start;
  }
  await btn(/^Prompt/).hover();
  await snap("hover", 700, true);
}
const job = process.argv.includes("--cycle")
  ? [cycle, "threat-cycle"]
  : process.argv.includes("--inspect")
    ? [inspect, "threat-details"]
    : process.argv.includes("--drill")
      ? [drill, "threat-drill"]
      : [resolveRisks, "flow-paths"];
probe({ 161: job[0] }, job[1], reference);
