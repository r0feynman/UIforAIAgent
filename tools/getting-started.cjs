const probe = require("./screen-probe.cjs");
const flows = [
  async ({ p, btn, by, el, click, snap, press }) => {
    await click("Back");
    await snap("workspace", 100, true);
    let n = el.getByPlaceholder("e.g. Acme");
    await n.fill("");
    await snap("empty");
    await n.fill("Design Team");
    await snap("changed");
    let u = el.getByPlaceholder("acme", { exact: true });
    await u.fill("Design & Admin");
    await snap("slug", 200, true);
    await click("size", by("radio", "11–50"));
    await press("ArrowRight");
    await click("Continue");
  },
  async ({ p, btn, by, el, click, snap, press, out }) => {
    const states = async () => {
      out.steps.at(-1).checked = await el
        .getByRole("switch")
        .evaluateAll((a) =>
          a.map((n) => n.checked ?? n.getAttribute("aria-checked")),
        );
    };
    await states();
    for (let s of [
      "Slack",
      "Notion",
      "Google Drive",
      "HubSpot",
      "Linear",
      "Google Calendar",
    ]) {
      await click(s, by("switch", "Connect " + s));
      await states();
    }
    await click("Continue");
    await snap("team", 120, true);
    await click("Member");
    await snap("roles", 180, true);
    await press("ArrowDown");
    await press("Enter");
  },
  async ({ p, btn, by, el, click, snap, press }) => {
    await click("Skip for now");
    await click("remove", btn(/^Remove jamie/));
    const q = by("textbox", "Email addresses");
    await q.fill("bad");
    await press("Enter");
    await snap("invalid", 150, true);
    await q.fill("alpha@example.com, beta@example.com");
    await press("Enter");
    await snap("emails", 150, true);
    await click("Send invites");
    await snap("agent", 200, true);
    await click("support", by("radio", /^Support triage/));
    await click("Create agent");
    await snap("finish", 1300, true);
  },
  async ({ p, btn, by, el, click, snap, press }) => {
    await click("help", btn(/^Need a hand/));
    await press("Escape");
    await click("agent", btn(/^Your first agent/));
    await click("lead", by("radio", /^Lead research/));
    await press("ArrowRight");
    await click("Create agent");
    await snap("end", 1500, true);
  },
  async ({ btn, click, snap }) => {
    await click("workspace", btn(/^Workspace Acme/));
    for (let i = 0; i < 4; i++) await click("Skip for now");
    await snap("finish", 1200, true);
  },
];
const refs = process.argv.includes("--reference");
Promise.all(flows.map((fn, j) => probe({ 252: fn }, "getstarted" + j, refs)));
