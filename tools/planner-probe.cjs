const probe = require("./screen-probe.cjs");
const auto = async ({ snap }) => {
  for (let i = 0; i < 24; i++) await snap("auto" + i, 700, i % 7 === 1);
};
const actions = {
  141: async ({ click, press, by, btn, snap }) => {
    await click("Spread out");
    await snap("spread", 250, true);
    await by("slider", "Code review").focus();
    await press("ArrowRight");
    await press("Shift+ArrowLeft");
    await click("edit", btn(/^Edit Code/));
    await snap("editor", 180, true);
    await press("Escape");
    await btn(/^Remove Lead/).focus();
    await press("Enter");
    await click("Add run");
    await snap("add", 250, true);
  },
  142: async ({ click, press, by, btn, snap }) => {
    await click("Steps");
    await snap("details", 180, true);
    await press("Escape");
    await click("sources", btn(/^Searched/));
    await snap("files", 200, true);
    await press("Escape");
    await click("grok", btn(/^Grok/));
    await snap("grokinfo", 180, true);
  },
  143: async ({ click, btn, press, snap, by }) => {
    await click("Auth", btn(/^Auth agent/));
    await snap("selected", 180, true);
    await press("ArrowRight");
    await press("Escape");
    await click("UI", btn(/^UI agent/));
    await click("file", by("img", /^src\/app\/layout/));
    await snap("info", 300, true);
  },
  144: async ({ click, press, btn, snap }) => {
    await click("Pause");
    await click("Next question");
    await snap("next", 300, true);
    await press("ArrowRight");
    await press("ArrowLeft");
    await click("Previous question");
    await click("resume", btn(/Play|Resume/));
    await snap("playing", 3000, true);
  },
  145: async ({ click, press, btn, snap }) => {
    await click("stop", btn(/^Stop/));
    await snap("stopped", 400, true);
    await click("continue", btn(/Continue|Resume/));
    await snap("end", 6300, true);
  },
};
const ids = process.argv.filter((x) => /^\d+$/.test(x));
const run = (cases, name) => {
  const selected = Object.fromEntries(
    Object.entries(cases).filter(([i]) => !ids.length || ids.includes(i)),
  );
  if (Object.keys(selected).length)
    probe(selected, name, process.argv.includes("--reference"));
};
run(actions, "planner-probe");
run(
  { 142: auto, 144: auto, 145: auto, 147: auto, 148: auto, 149: auto },
  "planner-auto",
);
