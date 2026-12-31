const probe = require("./screen-probe.cjs");
const tasks = {
  150: async ({ snap }) => {
    for (let i = 0; i < 20; i++)
      await snap("tick" + i, 1000, [10, 14, 18].includes(i));
  },
  151: async ({ by, p, snap, press }) => {
    for (let name of [/^Move/, "Start", "End"]) {
      const target = by("slider", name),
        b = await target.boundingBox();
      await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
      await p.mouse.down();
      await p.mouse.move(
        b.x + b.width / 2 + (name == "Start" ? -38 : 38),
        b.y + b.height / 2,
        { steps: 8 },
      );
      await p.mouse.up();
      await snap("drag" + name, 150, true);
      await target.focus();
      for (let k of ["ArrowDown", "Shift+ArrowUp", "Home", "End"])
        await press(k);
    }
  },
  152: async ({ btn, click, snap, press }) => {
    await click("resume", btn(/^Resume Dependency/));
    await click("row", btn(/^Ingest pipeline/));
    await snap("rowinfo", 100, true);
    await press("Escape");
    await press("Enter");
    await snap("list", 100, true);
    await press("End");
    await press("Home");
    await press("ArrowDown");
    await press("Escape");
    await press("Enter");
    await click("Open Tasks");
    await snap("tasks", 200, true);
  },
  153: async ({ by, click, snap, btn, press }) => {
    await click("manual", by("radio", "Manual"));
    await snap("manualinfo", 200, true);
    await click("codex", btn("Codex"));
    await snap("filtered", 200, true);
    await click("all", btn("Codex"));
    await click("react", btn(/^Upgrade to React/));
    await snap("detail", 200, true);
    await press("Escape");
    await press("ArrowRight");
    await press("ArrowDown");
    await press("Enter");
    await snap("choose", 200, true);
  },
};
let ids = process.argv.filter((s) => /^\d+$/.test(s));
probe(
  Object.fromEntries(
    Object.entries(tasks).filter(([i]) => !ids.length || ids.includes(i)),
  ),
  "task-check",
  process.argv.includes("--reference"),
);
