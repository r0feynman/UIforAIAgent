// Static display data from the public call details. No calls are executed.
export const prompts = {
  Planner:
    "You are the Planner. Break the release into tasks, hand them out and decide when it ships.",
  Researcher:
    "You are the Researcher. Find the cause, cite the code and the docs, keep it short.",
  Coder:
    "You are the Coder. Make the smallest change that fixes it, with tests.",
  "Test Runner":
    "You are the Test Runner. Run the suite, read the failures, report what broke and why.",
  Writer:
    "You are the Writer. Plain words, one idea per sentence, no marketing.",
};
export const callDetails: Array<{
  args?: object;
  body?: any;
  error?: string;
  breakdown?: string[];
  summary?: string;
}> = [
  {
    body: {
      id: "msg_p17f3a",
      stop_reason: "end_turn",
      content:
        "Five tasks: find the cause, fix it, test it, write the changelog and the help article, ship behind a review.",
      usage: { input_tokens: 4210, output_tokens: 1850 },
    },
    breakdown: [
      "Queued",
      "120ms",
      "Waiting (TTFT)",
      "1.4s",
      "Streaming",
      "5.9s",
    ],
    summary: "4.2K in · 1.9K out · 315 tok/s",
  },
  {
    args: { page_id: "c41f…9e2", format: "markdown" },
    body: { title: "Release checklist", last_edited: "2026-11-21", blocks: 38 },
    breakdown: ["Queued", "50ms", "Tool exec", "1.1s"],
  },
  {
    body: {
      id: "msg_p27f3a",
      stop_reason: "end_turn",
      content: "Done – split into tasks.",
      usage: { input_tokens: 6120, output_tokens: 1240 },
    },
    breakdown: [
      "Queued",
      "80ms",
      "Waiting (TTFT)",
      "900ms",
      "Streaming",
      "4.2s",
    ],
    summary: "6.1K in · 1.2K out · 294 tok/s",
  },
  {
    body: {
      id: "msg_r17f3a",
      stop_reason: "end_turn",
      content: "Done – find the rounding bug.",
      usage: { input_tokens: 3820, output_tokens: 620 },
    },
    breakdown: [
      "Queued",
      "400ms",
      "Waiting (TTFT)",
      "1.1s",
      "Streaming",
      "3.1s",
    ],
    summary: "3.8K in · 620 out · 200 tok/s",
  },
  {
    args: { q: "round( path:billing/", repo: "acme/billing", per_page: 30 },
    body: {
      total_count: 14,
      items: [
        { path: "billing/totals.ts", line: 42 },
        { path: "billing/totals.ts", line: 88 },
        { path: "billing/tax.ts", line: 17 },
      ],
    },
    breakdown: ["Queued", "50ms", "Tool exec", "1.3s"],
  },
  {
    args: { q: "toFixed( path:billing/", repo: "acme/billing", per_page: 30 },
    body: {
      total_count: 6,
      items: [
        { path: "billing/format.ts", line: 12 },
        { path: "billing/totals.ts", line: 91 },
      ],
    },
    breakdown: ["Queued", "50ms", "Tool exec", "1.1s"],
  },
  {
    args: { q: "taxRate path:billing/", repo: "acme/billing", per_page: 30 },
    body: {
      total_count: 22,
      items: [
        { path: "billing/tax.ts", line: 8 },
        { path: "billing/tax.ts", line: 31 },
        { path: "billing/invoice.ts", line: 140 },
      ],
    },
    breakdown: ["Queued", "50ms", "Tool exec", "1.6s"],
  },
  {
    args: { page_id: "a9d2…41c", format: "markdown" },
    body: {
      title: "Billing rules",
      content:
        "Taxes are added per line, then rounded. Discounts are applied before tax.",
    },
    breakdown: ["Queued", "50ms", "Tool exec", "1.8s"],
  },
  {
    args: {
      url: "https://stripe.com/docs/currencies",
      wait_until: "networkidle",
    },
    body: {
      status: 200,
      title: "Supported currencies",
      text: "Amounts are integers in the smallest currency unit…",
    },
    breakdown: ["Queued", "50ms", "Tool exec", "3.3s"],
  },
  {
    body: {
      id: "msg_r77f3a",
      stop_reason: "end_turn",
      content:
        "Totals round per line in billing/totals.ts:42, then again per invoice – a line with three decimals loses a cent.",
      usage: { input_tokens: 12400, output_tokens: 1480 },
    },
    breakdown: [
      "Queued",
      "80ms",
      "Waiting (TTFT)",
      "1.3s",
      "Streaming",
      "4.7s",
    ],
    summary: "12.4K in · 1.5K out · 314 tok/s",
  },
  {
    body: {
      id: "msg_c17f3a",
      stop_reason: "end_turn",
      content: "Done – read billing/totals.ts.",
      usage: { input_tokens: 9080, output_tokens: 940 },
    },
    breakdown: [
      "Queued",
      "300ms",
      "Waiting (TTFT)",
      "800ms",
      "Streaming",
      "4.3s",
    ],
    summary: "9.1K in · 940 out · 219 tok/s",
  },
  {
    args: {
      cmd: "git checkout -b fix/invoice-rounding",
      cwd: "~/acme/billing",
      timeout_ms: 120000,
    },
    body: {
      exit_code: 0,
      stdout: "Switched to a new branch 'fix/invoice-rounding'",
    },
    breakdown: ["Queued", "50ms", "Tool exec", "550ms"],
  },
  {
    args: { q: "lineTotal(", repo: "acme/billing", per_page: 30 },
    body: {
      total_count: 9,
      items: [
        { path: "billing/invoice.ts", line: 64 },
        { path: "billing/credit-note.ts", line: 22 },
      ],
    },
    breakdown: ["Queued", "50ms", "Tool exec", "1.1s"],
  },
  {
    body: {
      id: "msg_c47f3a",
      stop_reason: "end_turn",
      content:
        "Round once per invoice, after tax, half to even. Lines keep full precision. 5 files, +128 −41.",
      usage: { input_tokens: 12200, output_tokens: 4120 },
    },
    breakdown: ["Queued", "80ms", "Waiting (TTFT)", "1.0s", "Streaming", "11s"],
    summary: "12.2K in · 4.1K out · 384 tok/s",
  },
  {
    args: {
      cmd: "git apply fix.patch",
      cwd: "~/acme/billing",
      timeout_ms: 120000,
    },
    body: {
      exit_code: 0,
      stdout: "5 files changed, 128 insertions(+), 41 deletions(-)",
    },
    breakdown: ["Queued", "50ms", "Tool exec", "850ms"],
  },
  {
    args: {
      cmd: "npm test -- billing",
      cwd: "~/acme/billing",
      timeout_ms: 120000,
    },
    body: '{\n  "exit_code": 1,\n  "stdout": "FAIL billing/tax.test.ts\n      ✕ rounds half to even (12 ms)\n      ✕ keeps the line precision (4 ms)\n    \n    Tests: 2 failed, 310 passed, 312 total"\n}',
    error:
      "2 of 312 tests failed – billing/tax.test.ts: rounds half to even, keeps the line precision.",
    breakdown: ["Queued", "50ms", "Tool exec", "9.8s"],
  },
  {
    body: {
      id: "msg_t27f3a",
      stop_reason: "end_turn",
      content:
        "tax.test.ts expects 48.00 – the fix rounds half up, the spec says half to even.",
      usage: { input_tokens: 7800, output_tokens: 410 },
    },
    breakdown: [
      "Queued",
      "80ms",
      "Waiting (TTFT)",
      "500ms",
      "Streaming",
      "2.5s",
    ],
    summary: "7.8K in · 410 out · 163 tok/s",
  },
  {
    body: {
      id: "msg_c67f3a",
      stop_reason: "end_turn",
      content: "Done – fix half-to-even.",
      usage: { input_tokens: 9100, output_tokens: 1650 },
    },
    breakdown: [
      "Queued",
      "80ms",
      "Waiting (TTFT)",
      "900ms",
      "Streaming",
      "5.4s",
    ],
    summary: "9.1K in · 1.6K out · 304 tok/s",
  },
  {
    args: {
      cmd: "git apply fix-2.patch",
      cwd: "~/acme/billing",
      timeout_ms: 120000,
    },
    body: {
      exit_code: 0,
      stdout: "1 file changed, 6 insertions(+), 3 deletions(-)",
    },
    breakdown: ["Queued", "50ms", "Tool exec", "450ms"],
  },
  {
    args: {
      cmd: "npm test -- billing",
      cwd: "~/acme/billing",
      timeout_ms: 120000,
    },
    body: '{\n  "exit_code": 0,\n  "stdout": "PASS billing/totals.test.ts (88)\n    PASS billing/tax.test.ts (64)\n    PASS billing/invoice.test.ts (160)\n    \n    Tests: 312 passed, 312 total"\n}',
    breakdown: ["Queued", "50ms", "Tool exec", "8.9s"],
  },
  {
    args: {
      url: "https://staging.acme.dev/invoices/INV-2041",
      wait_until: "networkidle",
      screenshot: true,
    },
    body: {
      status: 401,
      error: "unauthorized",
      message: "The session expired at 10:41. Sign in again.",
    },
    error:
      "401 Unauthorized – the staging session expired, so the invoice screenshot wasn't taken.",
    breakdown: ["Queued", "50ms", "Tool exec", "1.4s"],
  },
  {
    body: {
      id: "msg_t57f3a",
      stop_reason: "end_turn",
      content: "Done – skip the visual check.",
      usage: { input_tokens: 3200, output_tokens: 180 },
    },
    breakdown: [
      "Queued",
      "80ms",
      "Waiting (TTFT)",
      "400ms",
      "Streaming",
      "1.7s",
    ],
    summary: "3.2K in · 180 out · 105 tok/s",
  },
  {
    args: {
      head: "fix/invoice-rounding",
      base: "main",
      title: "Round once per invoice",
      draft: false,
    },
    body: {
      number: 482,
      url: "https://github.com/acme/billing/pull/482",
      files_changed: 6,
      additions: 134,
      deletions: 44,
    },
    breakdown: ["Queued", "50ms", "Tool exec", "2.5s"],
  },
  {
    body: {
      id: "msg_w17f3a",
      stop_reason: "end_turn",
      content:
        "Invoice totals now round once, after tax – no more cent-off totals on lines with three decimals.",
      usage: { input_tokens: 7400, output_tokens: 1320 },
    },
    breakdown: [
      "Queued",
      "80ms",
      "Waiting (TTFT)",
      "1.2s",
      "Streaming",
      "6.3s",
    ],
    summary: "7.4K in · 1.3K out · 209 tok/s",
  },
  {
    args: { page_id: "77be…0aa", format: "markdown" },
    body: { title: "Changelog template", blocks: 9 },
    breakdown: ["Queued", "50ms", "Tool exec", "850ms"],
  },
  {
    args: {
      q: "is:merged merged:>2026-11-18",
      repo: "acme/billing",
      per_page: 30,
    },
    body: {
      total_count: 7,
      items: [
        { path: "#471", line: null },
        { path: "#474", line: null },
        { path: "#478", line: null },
      ],
    },
    breakdown: ["Queued", "50ms", "Tool exec", "1.4s"],
  },
  {
    body: {
      id: "msg_p37f3a",
      stop_reason: "end_turn",
      content:
        "Approve with one nit: name the rounding mode in the function, not in a comment.",
      usage: { input_tokens: 16800, output_tokens: 1960 },
    },
    breakdown: [
      "Queued",
      "80ms",
      "Waiting (TTFT)",
      "2.1s",
      "Streaming",
      "7.4s",
    ],
    summary: "16.8K in · 2K out · 264 tok/s",
  },
  {
    body: {
      id: "msg_r87f3a",
      stop_reason: "end_turn",
      content: "Done – check the edge cases.",
      usage: { input_tokens: 8800, output_tokens: 960 },
    },
    breakdown: [
      "Queued",
      "80ms",
      "Waiting (TTFT)",
      "900ms",
      "Streaming",
      "4.8s",
    ],
    summary: "8.8K in · 960 out · 199 tok/s",
  },
  {
    body: {
      id: "msg_w47f3a",
      stop_reason: "end_turn",
      content: "Done – write the help article.",
      usage: { input_tokens: 9200, output_tokens: 2840 },
    },
    breakdown: [
      "Queued",
      "80ms",
      "Waiting (TTFT)",
      "900ms",
      "Streaming",
      "9.2s",
    ],
    summary: "9.2K in · 2.8K out · 308 tok/s",
  },
  {
    args: {
      url: "https://en.wikipedia.org/wiki/Rounding#Rounding_half_to_even",
    },
    body: { status: 200, title: "Rounding – Wikipedia" },
    breakdown: ["Queued", "50ms", "Tool exec", "2.0s"],
  },
  {
    args: {
      q: "tax path:billing/**/*.test.ts",
      repo: "acme/billing",
      per_page: 30,
    },
    body: {
      total_count: 4,
      items: [
        { path: "billing/tax.test.ts", line: 1 },
        { path: "billing/invoice.test.ts", line: 12 },
      ],
    },
    breakdown: ["Queued", "50ms", "Tool exec", "950ms"],
  },
  {
    args: { team: "BIL", title: "Backfill rounded totals", priority: 2 },
    body: { id: "BIL-519", url: "https://linear.app/acme/issue/BIL-519" },
    breakdown: ["Queued", "50ms", "Tool exec", "850ms"],
  },
  {
    args: { team: "BIL", title: "Staging login for bots", priority: 3 },
    body: { id: "BIL-520", url: "https://linear.app/acme/issue/BIL-520" },
    breakdown: ["Queued", "50ms", "Tool exec", "750ms"],
  },
  {
    body: {
      id: "msg_c97f3a",
      stop_reason: "end_turn",
      content: "Done – address the review.",
      usage: { input_tokens: 10200, output_tokens: 1180 },
    },
    breakdown: [
      "Queued",
      "80ms",
      "Waiting (TTFT)",
      "900ms",
      "Streaming",
      "6.2s",
    ],
    summary: "10.2K in · 1.2K out · 190 tok/s",
  },
  {
    args: { page_id: "e012…7c4", format: "markdown" },
    body: { title: "Help center – Invoices", blocks: 64 },
    breakdown: ["Queued", "50ms", "Tool exec", "1.3s"],
  },
  {
    args: {
      cmd: "git push origin fix/invoice-rounding",
      cwd: "~/acme/billing",
      timeout_ms: 120000,
    },
    body: '{\n  "exit_code": 0,\n  "stdout": "To github.com:acme/billing.git\n       3f2a1c0..9b41e7d  fix/invoice-rounding"\n}',
    breakdown: ["Queued", "50ms", "Tool exec", "1.6s"],
  },
  {
    body: {
      id: "msg_w67f3a",
      stop_reason: "end_turn",
      content: "Done – tighten the copy.",
      usage: { input_tokens: 5600, output_tokens: 820 },
    },
    breakdown: [
      "Queued",
      "80ms",
      "Waiting (TTFT)",
      "900ms",
      "Streaming",
      "3.8s",
    ],
    summary: "5.6K in · 820 out · 215 tok/s",
  },
  {
    args: {
      cmd: "npm test -- billing",
      cwd: "~/acme/billing",
      timeout_ms: 120000,
    },
    body: { exit_code: 0, stdout: "Tests: 312 passed, 312 total" },
    breakdown: ["Queued", "50ms", "Tool exec", "8.3s"],
  },
  {
    args: {
      channel: "#releases",
      text: "Draft changelog for v2.4 – have a look before 3pm.",
    },
    body: { ok: true, ts: "1764062210.4" },
    breakdown: ["Queued", "50ms", "Tool exec", "650ms"],
  },
  {
    body: {
      id: "msg_p77f3a",
      stop_reason: "end_turn",
      content:
        "Go. Tests pass, the review is addressed, the changelog is ready.",
      usage: { input_tokens: 11600, output_tokens: 940 },
    },
    breakdown: [
      "Queued",
      "80ms",
      "Waiting (TTFT)",
      "1.6s",
      "Streaming",
      "4.5s",
    ],
    summary: "11.6K in · 940 out · 208 tok/s",
  },
  {
    args: { cmd: "npm run build", cwd: "~/acme/billing", timeout_ms: 120000 },
    body: { exit_code: 0, stdout: "✓ built in 7.6s" },
    breakdown: ["Queued", "50ms", "Tool exec", "7.7s"],
  },
  {
    body: {
      id: "msg_r107f3a",
      stop_reason: "end_turn",
      content: "Done – final check.",
      usage: { input_tokens: 6400, output_tokens: 380 },
    },
    breakdown: [
      "Queued",
      "80ms",
      "Waiting (TTFT)",
      "900ms",
      "Streaming",
      "3.4s",
    ],
    summary: "6.4K in · 380 out · 111 tok/s",
  },
  {
    args: {
      channel: "#releases",
      text: "v2.4 is out – invoice totals round once, after tax.",
    },
    body: { ok: true, ts: "1764062290.1" },
    breakdown: ["Queued", "50ms", "Tool exec", "750ms"],
  },
  {
    args: {
      team: "BIL",
      title: "Watch rounding complaints for a week",
      priority: 3,
    },
    body: { id: "BIL-521" },
    breakdown: ["Queued", "50ms", "Tool exec", "650ms"],
  },
  {
    body: {
      id: "msg_w97f3a",
      stop_reason: "end_turn",
      content: "Done – summary for the team.",
      usage: { input_tokens: 4800, output_tokens: 760 },
    },
    breakdown: [
      "Queued",
      "80ms",
      "Waiting (TTFT)",
      "900ms",
      "Streaming",
      "4.6s",
    ],
    summary: "4.8K in · 760 out · 165 tok/s",
  },
  {
    args: {
      channel: "#support",
      text: "Heads-up: totals on old invoices may change by 1¢ after the backfill.",
    },
    body: { ok: true, ts: "1764062301.8" },
    breakdown: ["Queued", "50ms", "Tool exec", "850ms"],
  },
  {
    args: { cmd: "npm run smoke", cwd: "~/acme/billing", timeout_ms: 120000 },
    body: { exit_code: 0, stdout: "✓ 18 checks" },
    breakdown: ["Queued", "50ms", "Tool exec", "4.0s"],
  },
  {
    body: {
      id: "msg_p107f3a",
      stop_reason: "end_turn",
      content: "Done – wrap up.",
      usage: { input_tokens: 9400, output_tokens: 620 },
    },
    breakdown: [
      "Queued",
      "80ms",
      "Waiting (TTFT)",
      "800ms",
      "Streaming",
      "4.7s",
    ],
    summary: "9.4K in · 620 out · 131 tok/s",
  },
];
