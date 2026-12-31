const probe = require("./screen-probe.cjs");
probe(
  {
    141: async ({ btn, by, el, click, press, p, snap, out }) => {
      for (let name of ["Lead research", "Report writer", "Code review"]) {
        let bar = by("slider", name);
        await bar.focus();
        await press("Home");
        await press("End");
        await press("ArrowLeft");
        await press("Escape");
        await btn("Edit " + name).focus();
        await press("Enter");
        out.steps.at(-1).values = await el
          .locator("input")
          .evaluateAll((xs) => xs.map((x) => x.value));
        await click("Done");
      }
      await by("slider", "Code review").focus();
      await press("Home");
      let b = await by("slider", "Code review").boundingBox();
      await p.mouse.move(b.x + 10, b.y + 6);
      await p.mouse.down();
      await p.mouse.move(b.x + 101.33, b.y + 6, { steps: 15 });
      await p.mouse.up();
      await snap("drag", 450, true);
    },
    142: async ({ click, btn, press, snap }) => {
      for (let n of ["Claude", "GPT-5", "Search", "Analyze"]) {
        await click(n, btn(new RegExp("^" + n)));
        await snap(n, 250, true);
        await press("Escape");
      }
      await snap("end", 3000, true);
    },
    143: async ({ el, by, btn, snap, press, out }) => {
      for (let i = 0; i < 27; i++) {
        await snap("time" + i, 570, i % 8 === 4);
        out.steps.at(-1).tiles = await el
          .locator("[role=img]")
          .evaluateAll((nodes) =>
            nodes.map((x) => x.getAttribute("aria-label")),
          );
      }
      await by("img", /^src\/lib\/auth/).focus();
      await snap("auth", 160, true);
      await press("ArrowRight");
      await press("Enter");
      await press("Escape");
    },
  },
  "planner-details",
  process.argv.includes("--reference"),
);
