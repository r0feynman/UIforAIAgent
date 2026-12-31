const probe = require("./screen-probe.cjs");
probe(
  {
    129: async ({ p, by, btn, snap, click, press }) => {
      const list = by("listbox", "Model");
      await list.focus();
      await snap("list", 300, true);
      for (let k of [
        "End",
        "Home",
        "ArrowUp",
        "ArrowDown",
        "ArrowDown",
        "ArrowDown",
        "Enter",
      ])
        await press(k);
      await click("change", btn(/^Model:/));
      await click("auto", by("option", /^Auto/));
      await snap("auto chosen");
    },
    131: async ({ click, by, btn, snap, press }) => {
      await click("quality", by("radio", "Quality"));
      await click("Revert");
      await click("fallback", by("switch", "Fallback"));
      await click("Deploy policy");
      await snap("live", 2500, true);
    },
    132: async ({ click, btn, by, press, snap, p }) => {
      for (let m of ["Tokens", "Cost", "Requests"]) {
        await click(m);
        for (let s of ["Anthropic", "OpenAI", "Google", "xAI"]) {
          let c = btn(new RegExp("^" + s + ":"));
          await c.hover();
          await snap("hover" + s, 400);
          await c.click();
          await snap(m + s, 420);
          await p.mouse.move(1400, 790);
          await snap("leave", 300);
          await press("Escape");
        }
      }
    },
  },
  "model-options",
  process.argv.includes("--reference"),
);
