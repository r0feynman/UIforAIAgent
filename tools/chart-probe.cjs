const probe = require("./screen-probe.cjs");
const cases = {};
for (let [id, n] of [
  [120, 7],
  [121, 16],
  [126, 21],
])
  cases[id] = async ({ el, p, btn, by, wait, snap, click, out }) => {
    let target = el.getByRole("group").first();
    await wait(id === 121 ? 0 : 950);
    await target.focus();
    await snap("focus", 200, true);
    const key = async (k) => {
      await p.keyboard.press(k);
      await snap(k, id === 121 ? 9 : 65);
    };
    for (let k of [
      "ArrowRight",
      "ArrowLeft",
      "End",
      "Home",
      "ArrowLeft",
      "Home",
      ...Array(n).fill("ArrowRight"),
      "Escape",
    ])
      await key(k);
    for (let t of [0.01, 0.35, 0.58, 0.99]) {
      let b = await target.boundingBox();
      await p.mouse.move(b.x + b.width * t, b.y + b.height / 2);
      await snap("hover" + t, 260, t === 0.58);
    }
    await p.mouse.move(1400, 700);
    await snap("leave", 400);
    if (id === 121) {
      await click("Open");
      await snap("opened", 400, true);
      await key("Escape");
    }
  };
probe(cases, "chart-keys", process.argv.includes("--reference"));
