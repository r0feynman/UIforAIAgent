const probe = require("./screen-probe.cjs");
probe(
  {
    125: async ({ el, p, wait, out, snap }) => {
      const t = Date.now();
      let last = "";
      out.states = [];
      for (let i = 0; i < 200; i++) {
        const value = (await el.innerText()).replace(/\s+/g, " ");
        if (value !== last) {
          out.states.push([Date.now() - t, value]);
          last = value;
          if (out.states.length < 9)
            await snap("transition" + out.states.length, 0, true);
        }
        await wait(80);
      }
    },
  },
  "queue-progress",
  process.argv.includes("--reference"),
);
