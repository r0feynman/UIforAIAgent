const probe = require("./screen-probe.cjs");
const base = process.env.RUN || "executions";
async function manual({ p, by, btn, click, snap, press }) {
  await btn("Live").click();
  await snap("pause");
  for (const s of [
    "Weekly support",
    "Ticket #4821",
    "Look up order",
    "Review digest",
  ]) {
    const row = btn(new RegExp("^" + s + " .* – |^" + s + " – "));
    if ((await row.getAttribute("aria-pressed")) !== "true") await row.click();
    await snap(s);
  }
  await click("Run now");
  await click("Run now");
  const sep = by("separator", "Resize run");
  await sep.focus();
  for (const k of ["ArrowRight", "Home", "End"]) await press(k);
  await sep.dblclick();
  await snap("reset");
  await click("tab close", btn(/^Close Ticket/));
  await click("Open run");
  await click("Paused");
}
function scenario(choice) {
  return async ({ btn, snap, click, p }) => {
    if (choice === "Retry") {
      const carrier = btn(/^Carrier tracking #4822 .*Failed/);
      await carrier.waitFor({ timeout: 15000 });
      await btn("Live").click();
      await carrier.click();
    } else {
      await btn(choice).waitFor({ timeout: 14000 });
      await btn("Live").click();
    }
    await snap("pending", 430, true);
    await click(choice);
    await snap("result", 200, true);
    await click("Paused");
    await snap("progress", choice === "Retry" ? 5200 : 2800, true);
  };
}
const queue =
  process.argv.length > 2
    ? process.argv.slice(2)
    : ["manual", "Approve", "Reject", "Retry"];
async function run() {
  while (queue.length) {
    const k = queue.shift();
    await Promise.all(
      [true, false].map((remote) =>
        probe(
          { 204: k === "manual" ? manual : scenario(k) },
          base + "-" + k,
          remote,
        ),
      ),
    );
  }
}
Promise.all([run(), run()]);
