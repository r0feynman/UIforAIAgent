const probe = require("./screen-probe.cjs");
const jobs = [
  {
    122: async ({ snap, p, click, btn }) => {
      for (let i = 1; i <= 16; i++) await snap("auto" + i, 950, i % 4 === 0);
    },
    123: async ({ btn, click, snap, press }) => {
      for (let name of [
        "Assistant",
        "Prefers",
        "Redesign",
        "GitHub",
        "Vercel",
      ]) {
        await click(name, btn(new RegExp("^" + name)));
        await snap("show" + name, 100, true);
        await press("Escape");
      }
    },
    124: async ({ by, btn, click, press, p, snap }) => {
      await click("switch", by("switch", "Use memory"));
      await snap("off", 100, true);
      await click("switch", by("switch", "Use memory"));
      await click("work", by("radio", /^Work/));
      await press("ArrowRight");
      await press("Home");
      await click("Search memories");
      await p.keyboard.type("design");
      await snap("search", 250, true);
      await press("Escape");
      await click("New memory");
      await snap("add", 250, true);
      await p.keyboard.type("Fixture");
      await press("Enter");
      await snap("saved", 250, true);
    },
  },
  {
    122: async ({ click, btn, press, snap }) => {
      for (let name of ["Lena", "Noah", "Add", "Model"]) {
        await click(name, btn(new RegExp("^" + name)));
        await snap("show" + name, 150, true);
        await press("Escape");
      }
    },
    124: async ({ btn, click, press, snap }) => {
      for (let name of ["Edit", "Pause", "Resume", "Forget"]) {
        await click(name, btn(new RegExp("^" + name)));
        await snap("show" + name, 150, true);
        if (["Edit", "Forget"].includes(name)) await press("Escape");
      }
    },
  },
];
const ids = process.argv.filter((x) => /^\d+$/.test(x));
if (ids.length)
  for (let job of jobs)
    for (let key in job) if (!ids.includes(key)) delete job[key];
jobs.forEach((j, i) =>
  probe(j, "detail-samples" + i, process.argv.includes("--reference")),
);
