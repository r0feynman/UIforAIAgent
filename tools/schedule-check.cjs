const probe = require("./screen-probe.cjs"),
  manual = process.argv.includes("--manual");
probe(
  {
    152: async ({ btn, snap, click, press }) => {
      if (manual) {
        await click("refund", btn(/^Refund review/));
        await snap("opened", 220, true);
        await press("Tab");
        await press("Escape");
        await press("ArrowUp");
        await press("ArrowDown");
        await press("End");
        await press("Enter");
      } else
        for (let i = 0; i < 22; i++) await snap("tick" + i, 1000, i % 6 === 5);
    },
    153: async ({ btn, by, p, snap, click, press, el }) => {
      if (!manual) {
        for (let i = 0; i < 11; i++) await snap("tick" + i, 850, i % 3 === 1);
        return;
      }
      await click("manual", by("radio", "Manual"));
      let card = btn(/^Public API/),
        cell = el.getByRole("gridcell").nth(4);
      await card.focus();
      await press("Enter");
      await snap("selected", 150, true);
      await press("ArrowDown");
      await press("ArrowRight");
      await press("Enter");
      await snap("keymove", 180, true);
      await press("Escape");
      let src = await btn(/^Fix the flaky/).boundingBox(),
        dst = await cell.boundingBox();
      await p.mouse.move(src.x + 30, src.y + 30);
      await p.mouse.down();
      await p.mouse.move(dst.x + 50, dst.y + 90, { steps: 20 });
      await snap("drag", 150, true);
      await p.mouse.up();
      await snap("drop", 350, true);
      await click("migrate", btn(/^Migrate auth/));
      await snap("detail", 180, true);
    },
  },
  manual ? "schedule-manual" : "schedule-auto",
  process.argv.includes("--reference"),
);
