const probe = require("./screen-probe.cjs");
probe(
  {
    138: async ({ btn, by, click, press, snap }) => {
      await click("status", btn("In progress"));
      await snap("menu", 120, true);
      await click("done", by("radio", "Done"));
      await snap("complete", 200, true);
      await click("close", btn(/^Onboarding/));
      await snap("closed", 300, true);
      await click("reopen", btn(/^Onboarding/));
      await click("check", by("checkbox", /^Workspace/));
      await snap("checked", 100, true);
    },
    139: async ({ btn, el, click, press, snap }) => {
      await btn(/^Add a P\.S\./).waitFor({ timeout: 9000 });
      await click("edit", btn(/^Draft/));
      await el.getByLabel("Edit the prompt").fill("Revise launch");
      await press("Enter");
      await snap("branch", 300, true);
      await snap("later", 3000, true);
      await click("old", btn(/^Draft/));
      await snap("back", 300, true);
    },
    140: async ({ btn, el, by, click, press, snap, out }) => {
      for (let [i, n] of [
        "Summarize",
        "Write release",
        "Explain",
        "Draft",
      ].entries()) {
        await click(n, by("option", new RegExp("^" + n)));
        await snap("template" + i, 200, true);
        out.steps.at(-1).fields = await el
          .locator("input")
          .evaluateAll((xs) =>
            xs.map((x) => [
              x.placeholder,
              x.value,
              x.getAttribute("aria-label"),
            ]),
          );
      }
      await el.getByLabel("Search templates").fill("zzz");
      await snap("none", 200, true);
      await press("Escape");
      await click("copy", btn(/Copy/));
      await snap("copied", 120, true);
    },
  },
  "prompt-extra",
  process.argv.includes("--reference"),
);
