const probe = require("./screen-probe.cjs");
const auto = async ({ snap, el }) => {
  for (let i = 0; i < 38; i++) await snap("auto" + i, 600, i % 6 === 0);
};
const paths = [
  { 133: auto, 134: auto, 136: auto, 137: auto },
  {
    133: async ({ click, btn, press, snap }) => {
      await click("lead", btn(/^Pricing page/));
      await snap("opened", 80, true);
      await press("Escape");
      await click("Stop the run");
      await snap("stopped", 300, true);
      await click("Run again");
    },
    135: async ({ click, by, btn, press, snap }) => {
      await click("hour", by("radio", "1 hour"));
      await press("ArrowRight");
      await snap("always", 120, true);
      await press("ArrowLeft");
      await click("allow", btn(/^Allow/));
      await snap("allowed", 300, true);
      await click("Revoke");
    },
    136: async ({ click, btn, press, snap }) => {
      await click("Pause");
      await click("Build", btn(/^Build API/));
      await snap("open", 200, true);
      await press("ArrowRight");
      await press("Escape");
      await click("Reset");
      await snap("reset", 500, true);
      await click("manual", btn(/^Build API/));
      await click("Fire");
      await snap("fired", 2000, true);
      await press("Escape");
      await click("Play");
      await snap("playing", 3000, true);
    },
    137: async ({ click, by, press, snap }) => {
      await click("build", by("listitem", /^Build the layout/));
      await snap("show", 250, true);
      await press("ArrowRight");
      await press("Escape");
    },
    138: async ({ click, btn, by, press, snap }) => {
      await btn(/^Only Mara/).focus();
      await press("Space");
      await click("welcome", by("checkbox", /^Welcome/));
      await btn(/Mara/).focus();
      await press("Space");
      await click("status", btn("In progress"));
      await press("ArrowDown");
      await press("Enter");
      await snap("state", 200, true);
      await click("Open");
      await snap("expanded", 200, true);
    },
    139: async ({ click, btn, press, snap }) => {
      await btn(/^Add a P\.S\./).waitFor({ timeout: 9000 });
      for (let n of [
        "Draft",
        "Make it shorter",
        "Add a line",
        "Make it more playful",
      ]) {
        await click("open", btn(new RegExp("^" + n)));
        await snap(n.slice(0, 8), 180, true);
        await press("Escape");
      }
    },
    140: async ({ el, p, by, btn, click, press, snap }) => {
      await click("search", el.getByLabel("Search templates"));
      await p.keyboard.type("cold");
      await snap("filter", 250, true);
      await press("Escape");
      await click("first", by("option", /^Summarize/));
      await snap("notes", 200, true);
      await press("ArrowDown");
      await press("Enter");
      for (let n of await el.locator("input,textarea").all())
        if (
          !(await n.inputValue()) &&
          (await n.isEditable()) &&
          (await n.getAttribute("aria-label")) !== "Search templates"
        )
          await n.fill("Sample");
      await click("Use prompt");
      await snap("used", 300, true);
    },
    134: async ({ by, press, click, snap }) => {
      await snap("scores", 9300, true);
      await click("use", by("radio", /^Use Opus/));
      await snap("used", 400, true);
      await click("switch", by("radio", /^Use GPT/));
      await press("ArrowLeft");
      await press("End");
    },
  },
  {
    135: async ({ click, btn, snap }) => {
      await click("deny", btn(/^Deny/));
      await snap("denied", 350, true);
    },
  },
  { 135: auto },
];
let ids = process.argv.filter((x) => /^\d+$/.test(x));
for (let j = 0; j < paths.length; j++) {
  let selected = Object.fromEntries(
    Object.entries(paths[j]).filter(([id]) => !ids.length || ids.includes(id)),
  );
  if (Object.keys(selected).length)
    probe(selected, "run-probe" + j, process.argv.includes("--reference"));
}
