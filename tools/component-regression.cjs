const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");
const { resolve } = require("node:path");
const catalog = require("../catalog.json");

async function check(browser, remote) {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    timezoneId: "Asia/Seoul",
    serviceWorkers: "block",
  });
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  if (!remote) await page.route(/^https?:/, (r) => r.abort());
  await page.clock.setFixedTime(new Date("2026-12-29T15:00:00+09:00"));
  await page.goto(
    remote
      ? catalog[95].doc
      : pathToFileURL(resolve(__dirname, "../index.html")).href +
          "#date-range-picker",
    { waitUntil: "domcontentloaded", timeout: 30000 },
  );
  const scope = remote
    ? page
    : page.locator('.detail [data-demo="date-range-picker"]');
  const role = (r, name) => scope.getByRole(r, { name, exact: true }).first();
  const btn = (name) => role("button", name);
  const panel = scope
    .getByRole("dialog")
    .filter({ has: page.getByRole("listbox", { name: "Presets" }) })
    .first();
  await panel.waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(remote ? 2000 : 500);
  await panel.scrollIntoViewIfNeeded();
  const box = await panel.boundingBox();
  console.log(remote ? "Public preview" : "Local", browser.version(), box);
  assert(Math.abs(box.width - 652) <= 3 && Math.abs(box.height - 391) <= 3);
  const summary = async (text) =>
    await panel.getByText(text, { exact: true }).first().waitFor();
  await summary("30 days");
  const grids = panel.getByRole("grid");
  assert.equal(await grids.count(), 2);
  const calendarDays = grids.getByRole("button");
  assert.equal(await calendarDays.count(), 61);
  await btn("Previous month").click();
  await panel.getByRole("grid", {name:"October 2026"}).waitFor();
  await btn("Next month").click();
  await panel.getByRole("grid", {name:"December 2026"}).waitFor();
  const today = btn("Tuesday, December 29, 2026");
  await today.focus();
  for (const [key, label] of [
    ["ArrowLeft", "Monday, December 28, 2026"],
    ["ArrowUp", "Monday, December 21, 2026"],
    ["End", "Sunday, December 27, 2026"],
    ["Home", "Monday, December 21, 2026"],
    ["PageUp", "Saturday, November 21, 2026"],
    ["PageDown", "Monday, December 21, 2026"],
  ]) {
    await page.keyboard.press(key);
    await page.waitForFunction(
      (name) => document.activeElement.getAttribute("aria-label") === name,
      label,
    );
  }
  await role("option", "Last 30 days").click();
  for (let n = 0; n < 61; n++) {
    const day = calendarDays.nth(n);
    await day.hover();
    if (n >= 59) {
      assert(await day.isDisabled());
      continue;
    }
    await day.click();
    assert.equal(await btn("Apply").isDisabled(), n % 2 === 0);
  }
  assert(await btn("Wednesday, December 30, 2026").isDisabled());
  assert.equal(
    await btn("Tuesday, December 29, 2026").getAttribute("aria-current"),
    "date",
  );
  for (const [name, days] of [
    ["Today", 1],
    ["Yesterday", 1],
    ["Last 7 days", 7],
    ["Last 30 days", 30],
    ["Last 90 days", 90],
    ["This month", 29],
    ["Last month", 30],
    ["This quarter", 90],
    ["Year to date", 363],
  ]) {
    await role("option", name).click();
    await summary(days === 1 ? "1 day" : days + " days");
  }
  await btn("Thursday, December 10, 2026").click();
  await summary("Dec 10, 2026 – pick an end");
  assert(await btn("Apply").isDisabled());
  const start = btn("Saturday, November 21, 2026");
  await start.hover();
  await summary("20 days");
  assert(await btn("Apply").isDisabled());
  await start.click();
  await summary("Nov 21 – Dec 10, 2026");
  await role("radio", "Previous year").click();
  await summary("vs. Nov 21 – Dec 10, 2025");
  await role("radio", "Off").click();
  assert.equal(await role("radio","Off").getAttribute("aria-checked"),"true");
  await role("radio", "Previous period").click();
  await summary("vs. Nov 1 – Nov 20, 2026");
  await btn("Apply").click();
  await panel.waitFor({ state: "hidden" });
  const trigger = scope
    .getByRole("button", { name: /Nov 21 – Dec 10, 2026/ })
    .first();
  await trigger.click();
  await role("option", "Today").click();
  await page.keyboard.press("Escape");
  await panel.waitFor({ state: "hidden" });
  assert(await trigger.evaluate((el) => el === document.activeElement));
  await trigger.click();
  await summary("20 days");
  await btn("Cancel").click();
  await panel.waitFor({ state: "hidden" });
  await trigger.click();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(550);
  await panel.scrollIntoViewIfNeeded();
  const mobile = await panel.boundingBox();
  console.log("Mobile", mobile);
  assert(
    Math.abs(mobile.width - 347) <= 3 && Math.abs(mobile.height - 490) <= 3,
  );
  assert.equal(await panel.getByRole("grid").count(), 1);
  assert.equal(
    await panel
      .getByRole("grid")
      .getByRole("button", { name: /November/ })
      .count(),
    0,
  );
  assert.deepEqual(errors, []);
  console.log(
    "Date range presets, preview, reverse selection, comparison, apply and cancellation passed",
  );
  await page.close();
}
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_BIN || undefined,
  });
  try {
    await check(browser, false);
    if (process.argv.includes("--reference")) await check(browser, true);
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
