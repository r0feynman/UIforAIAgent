// A bounded sample, never a claim of exhaustive interaction coverage.
// The caller disconnects this browser context before issuing pointer input.
function candidates(data) {
  const names = data.controls
    .filter(
      (c) =>
        c.hit &&
        !c.disabled &&
        ["BUTTON", "button", "tab", "switch", "option", "checkbox"].includes(
          c.role,
        ) &&
        c.name &&
        c.name.length <= 60,
    )
    .map((c) => c.name);
  return names.filter((n) => names.indexOf(n) === names.lastIndexOf(n));
}
function snapshot(root) {
  const name = (e) =>
    e?.getAttribute("aria-label") ||
    e?.innerText?.trim().replace(/\s+/g, " ").slice(0, 80) ||
    e?.tagName;
  return {
    focus: name(document.activeElement),
    menus: [
      ...document.querySelectorAll("[role=menu],[role=dialog],[role=listbox]"),
    ]
      .filter((e) => e.getClientRects().length)
      .map(name)
      .slice(0, 6),
    state: [
      ...root.querySelectorAll(
        "[aria-expanded=true],[aria-selected=true],[aria-checked=true],[aria-pressed=true]",
      ),
    ]
      .map(name)
      .slice(0, 12),
    text: root.innerText.trim().replace(/\s+/g, " ").slice(0, 700),
    animations: root
      .getAnimations({ subtree: true })
      .map((a) => [
        a.animationName || a.transitionProperty || "web",
        a.effect?.getTiming().duration,
        a.effect?.getTiming().delay,
      ])
      .slice(0, 16),
  };
}
async function locate(root, name) {
  return root.evaluateHandle((scope, n) => {
    const found = [
      ...scope.querySelectorAll(
        "button,[role=button],[role=tab],[role=switch],[role=option],[role=checkbox]",
      ),
    ].filter((e) => {
      if (
        e.disabled ||
        e.closest("a,form,[aria-disabled=true]") ||
        e.querySelector("a,input[type=file]")
      )
        return false;
      if (
        (e.getAttribute("aria-label") || e.innerText || e.title || "")
          .trim()
          .replace(/\s+/g, " ") !== n
      )
        return false;
      const r = e.getBoundingClientRect();
      return e.contains(
        document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2),
      );
    });
    return found.length === 1 ? found[0] : null;
  }, name);
}
async function play(page, root, button) {
  const out = { errors: [] };
  const error = (e) => out.errors.push(e.message);
  page.on("pageerror", error);
  try {
    await button.evaluate((e) => {
      window.proTrace = [];
      for (const type of ["pointerenter", "pointerleave", "click"])
        e.addEventListener(
          type,
          (ev) =>
            window.proTrace.push({
              type,
              target: ev.target.tagName,
              at: performance.now(),
            }),
          { once: true },
        );
    });
    out.before = await root.evaluate(snapshot);
    await button.hover({ timeout: 1500 });
    await page.waitForTimeout(55);
    out.hover = await root.evaluate(snapshot);
    await page.mouse.move(2, 2);
    await page.waitForTimeout(90);
    out.leave = await root.evaluate(snapshot);
    await button.click({ timeout: 1500 });
    await page.waitForTimeout(100);
    out.click = await root.evaluate(snapshot);
    await page.waitForTimeout(400);
    out.settled = await root.evaluate(snapshot);
    out.trace = await page.evaluate(() => window.proTrace);
    if (!out.trace?.some((e) => e.type === "click"))
      throw Error("No click received");
    if (out.settled.menus.length > out.before.menus.length) {
      await page.keyboard.press("Escape");
      await page.waitForTimeout(300);
      out.escape = await root.evaluate(snapshot);
    }
  } catch (e) {
    out.failure = e.message.slice(0, 180);
  } finally {
    page.off("pageerror", error);
  }
  return out;
}
module.exports = async function sample(pub, demo, row) {
  const a = pub.locator(".doc__section--preview .stage"),
    b = demo.locator(".detail .stage");
  const local = new Set(candidates(row.local));
  const choices = candidates(row.public).filter(
    (n) =>
      local.has(n) &&
      !/upload|file|delete|export|download|payment|subscribe|billing|log out|sign out|send|record|microphone|share|invite|camera|copy|open link/i.test(
        n,
      ),
  );
  for (const n of choices) {
    const [x, y] = await Promise.all([locate(a, n), locate(b, n)]);
    if (!x.asElement() || !y.asElement()) continue;
    const [ref, test] = await Promise.all([
      play(pub, a, x.asElement()),
      play(demo, b, y.asElement()),
    ]);
    return { name: n, public: ref, local: test };
  }
  return { skip: "No unique shared visible button after exclusions" };
};
