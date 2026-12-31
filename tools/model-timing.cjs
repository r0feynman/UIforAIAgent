const probe = require("./screen-probe.cjs");
const jobs = {};
for (let id of [127, 129, 130])
  jobs[id] = async ({ el, p, wait, out }) => {
    await wait(id === 129 ? 900 : 50);
    out.samples = await el.evaluate(async (root, id) => {
      const origin = performance.now(),
        samples = [];
      const rect = root.getBoundingClientRect();
      const box = (e) => {
        let b = e.getBoundingClientRect();
        return [b.x - rect.x, b.y - rect.y, b.width, b.height].map(
          (n) => +n.toFixed(2),
        );
      };
      if (id === 129)
        return [
          ...root.querySelectorAll(
            "button,[role=option],[role=dialog],[role=listbox]",
          ),
        ]
          .filter(
            (e) =>
              e.offsetWidth &&
              document.elementFromPoint(
                e.getBoundingClientRect().x +
                  e.getBoundingClientRect().width / 2,
                e.getBoundingClientRect().y +
                  e.getBoundingClientRect().height / 2,
              ) &&
              e.contains(
                document.elementFromPoint(
                  e.getBoundingClientRect().x +
                    e.getBoundingClientRect().width / 2,
                  e.getBoundingClientRect().y +
                    e.getBoundingClientRect().height / 2,
                ),
              ),
          )
          .map((e) => [e.getAttribute("aria-label") || e.innerText, box(e)]);
      let last = "";
      while (performance.now() - origin < 22800) {
        const s = root.innerText;
        let state =
          id === 130
            ? s.match(/Pulling|Verifying|Loading|Ready/)?.[0]
            : s
                .match(
                  /Receipt – Blue Bottle Coffee|Handwritten delivery note|Invoice 7731 · Northwind Freight|Rechnung 2026-77 · Holzbau Maier|Invoice INV-2041 · Acme Supplies|Credit note CN-118|Your Figma receipt/g,
                )
                ?.at(-1);
        if (state && state !== last) {
          samples.push([Math.round(performance.now() - origin), state]);
          last = state;
        }
        await new Promise((r) => setTimeout(r, 30));
      }
      return samples;
    }, id);
  };
probe(jobs, "model-time", process.argv.includes("--reference"));
