const probe = require("./screen-probe.cjs"),
  auto = process.argv.includes("--auto");
const cases = {
  154: async ({ snap }) => await snap("round", 3000, true),
  155: async ({ click, btn, press, snap }) => {
    await click("workspace", btn(/^Choose a workspace/));
    await snap("checked", 180, true);
    await click("bill", btn(/^Set up billing/));
    await click("Edit");
    await snap("editing", 220, true);
    await press("Tab");
    await press("Enter");
    await press("Escape");
    await snap("after", 220, true);
  },
  156: async ({ click, btn, press, snap }) => {
    await btn(/^amount: 4280/).waitFor({ timeout: 10000 });
    await btn("Pause").click();
    await snap("Pause", 300);
    await click("amount", btn(/^amount:/));
    await snap("detail", 180, true);
    await press("Escape");
    await click("Next document");
    await snap("second", 200, true);
    await click("Previous document");
    await snap("back", 300, true);
  },
  157: async ({ click, btn, by, press, snap }) => {
    await click("month", by("radio", "30D"));
    await snap("long", 300, true);
    await click("tokens", btn(/^Tokens/));
    await snap("detail", 180, true);
    await press("Escape");
    await by("group", /^Latency/).focus();
    for (let k of ["Home", "ArrowRight", "End", "ArrowLeft", "Escape"])
      await press(k);
    await snap("end", 120, true);
  },
  158: async ({ p, el, click, snap, press }) => {
    const [n, u] = await el.locator("input").all();
    await n.fill("Sample Team");
    await snap("suggest", 150, true);
    await u.fill("");
    await press("Enter");
    await snap("invalid", 120, true);
    await u.fill("demo-company");
    await click("Continue");
    await snap("invite", 200, true);
    await el.locator("input").first().fill("a@example.com");
    await press("Enter");
    await click("Continue");
    await snap("plan", 200, true);
    await click("Continue");
    await snap("review", 200, true);
    await click("Back");
    await snap("return", 200, true);
  },
  159: async ({ click, btn, snap, press }) => {
    await btn(/Step 1/).focus();
    await press("Enter");
    await snap("one", 220, true);
    await press("ArrowRight");
    await press("Escape");
    await snap("more", 5500, true);
  },
  160: async ({ click, btn, snap, press }) => {
    await click("more", btn(/\+3 more/));
    await snap("list", 120, true);
    await click("fold", btn(/Thinking|Thought/));
    await snap("folded", 160, true);
    await press("Enter");
    await snap("again", 500, true);
  },
  161: async ({ click, btn, snap, press }) => {
    await click("agent", btn(/^Support agent/));
    await snap("pane", 100, true);
    await press("ArrowRight");
    await press("Escape");
    await click("flow", btn(/^Prompt/));
    await snap("line", 180, true);
    await press("Escape");
    await click("slack", btn(/^Slack/));
    await snap("service", 140, true);
  },
};
const ids = process.argv.filter((s) => /^\d+$/.test(s));
probe(
  Object.fromEntries(
    Object.entries(cases)
      .filter(([i]) =>
        ids.length
          ? ids.includes(i)
          : !auto || [154, 156, 159, 160].includes(+i),
      )
      .map(([i, f]) => [
        i,
        auto
          ? async ({ snap }) => {
              for (let j = 0; j < 24; j++)
                await snap("sample" + j, 800, j % 4 === 2);
            }
          : f,
      ]),
  ),
  auto ? "progress-auto" : "progress-probe",
  process.argv.includes("--reference"),
);
