const probe = require("./screen-probe.cjs");
const auto = async ({ snap }) => {
  for (let i = 0; i < 40; i++) await snap("t" + i, 480, i % 5 === 0);
};
const jobs = {
  127: auto,
  128: async ({ by, click, press, snap }) => {
    await click("Q5", by("radio", "Q5"));
    await press("ArrowRight");
    await snap("Q8", 100, true);
    await press("End");
    await snap("F16", 100, true);
    await press("ArrowRight");
    await press("Home");
  },
  129: async ({ by, btn, click, press, snap }) => {
    await click("thinking", by("switch", "Extended thinking"));
    await click("low", by("radio", "Low"));
    await press("ArrowRight");
    await click("web", by("switch", "Web search"));
    await click("opus", by("option", /^Opus/));
    await snap("chosen", 200, true);
    await press("Escape");
    await click("open", btn(/^Model:/));
    await press("ArrowDown");
    await press("Enter");
    await snap("after", 200, true);
  },
  130: auto,
  131: async ({ by, btn, click, press, snap }) => {
    await click("cost", by("radio", "Cost"));
    await press("ArrowRight");
    await press("ArrowRight");
    await click("fallback", by("switch", "Fallback"));
    await snap("off", 150, true);
    await click("fallback", by("switch", "Fallback"));
    await click("from", btn(/^If this/));
    await snap("menu", 150, true);
    await press("ArrowDown");
    await press("Enter");
    await click("retry", btn(/^Retry/));
    await press("Escape");
    await click("Deploy policy");
    await snap("deployed", 1300, true);
  },
  132: async ({ click, press, btn, snap }) => {
    for (let name of ["Cost", "Requests", "Tokens"]) {
      await click(name);
      await click("company", btn(/^OpenAI:/));
      await snap("chosen" + name, 100, true);
      await press("ArrowRight");
      await press("Escape");
    }
  },
};
const ids = process.argv.filter((x) => /^\d+$/.test(x));
for (let key in jobs) if (ids.length && !ids.includes(key)) delete jobs[key];
probe(jobs, "model-probe", process.argv.includes("--reference"));
