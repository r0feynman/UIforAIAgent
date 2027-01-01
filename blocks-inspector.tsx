import React, { useState, useEffect, useRef, useLayoutEffect } from "react";

const title = "Launch the new pricing page by Friday";
const roles = [
  ["Orchestrator", "Opus 5.5", title, 0, 82, 0.49],
  [
    "Inspector",
    "Haiku 5.5",
    "Watches cost, errors and what reaches main",
    0.6,
    80,
    0.004,
  ],
  [
    "Researcher",
    "Sonnet 5.5",
    "Compare the pricing of five competitors",
    8,
    30,
    0.05,
  ],
  ["Writer", "Sonnet 5.5", "Write the copy for the three plans", 12, 37, 0.09],
  ["Coder", "GPT-6 Sol", "Build the page and wire up checkout", 16, 59, 0.23],
];
// The sample plays six seconds of activity per second.
const calls = [
  [
    [
      0.8,
      6.9,
      "Plan the launch",
      "Opus 5.5",
      "3 sub-agents: Researcher, Writer, Coder – Slack and HubSpot at the end",
      "Split “launch the new pricing page” into research, copy and build",
    ],
    [
      74,
      3.3,
      "Update plans",
      "HubSpot",
      "Plan updates saved",
      "Per-seat prices",
    ],
    [77, 4.8, "Post to #launch", "Slack", "Launch update posted", "#launch"],
  ],
  [
    [
      5.7,
      2.4,
      "Check budget",
      "budget.check",
      "Within budget – 6% used",
      '{limit: "$2.00", spent: "$0.12"}',
    ],
    [
      39.3,
      2.4,
      "Scan for secrets",
      "GitHub",
      "No secrets found",
      "Pricing branch",
    ],
    [
      52,
      4.5,
      "Review failed tests",
      "Haiku 5.5",
      "Coupon handling needs an update",
      "Checkout tests",
    ],
    [
      74,
      2.7,
      "Check PR diff",
      "GitHub",
      "Pricing changes reviewed",
      "Pricing pull request",
    ],
  ],
  [
    [
      8.5,
      5.4,
      "Search Linear pricing",
      "Search",
      "Linear pricing reviewed",
      "Linear pricing",
    ],
    [
      9.2,
      7.2,
      "Search Notion pricing",
      "Search",
      "Notion pricing reviewed",
      "Notion pricing",
    ],
    [10, 3.5, "Query plan usage", "SQL", "Plan usage received", "Plan usage"],
    [
      14.4,
      13,
      "Read G2 reviews",
      "Web",
      "Customer feedback collected",
      "G2 reviews",
    ],
    [
      28.1,
      9.3,
      "Summarize findings",
      "Sonnet 5.5",
      "Five competitors compared",
      "Pricing research",
    ],
  ],
  [
    [
      12.3,
      3.6,
      "Read brand voice",
      "Notion",
      "Brand guidelines loaded",
      "Brand voice",
    ],
    [
      12.7,
      5.1,
      "Read pricing frames",
      "Figma",
      "Pricing frames loaded",
      "Pricing frames",
    ],
    [
      18,
      23,
      "Draft plan copy",
      "Sonnet 5.5",
      "Three plan descriptions drafted",
      "Pricing plans",
    ],
    [42, 3.6, "Save draft", "Notion", "Draft saved", "Pricing copy"],
  ],
  [
    [16.5, 2.1, "Create branch", "GitHub", "Branch created", "pricing"],
    [
      19,
      20,
      "Write pricing page",
      "GPT-6 Sol",
      "Pricing page ready",
      "Pricing page",
    ],
    [39, 3, "Create prices", "Stripe", "Prices ready", "Per-seat plans"],
    [
      42.5,
      8.4,
      "Run checkout tests",
      "run_tests",
      "2 of 14 checkout tests fail – coupon codes aren't applied to seat prices",
      '{command: "pnpm test checkout"}',
    ],
    [
      51.4,
      7.8,
      "Fix coupon handling",
      "GPT-6 Sol",
      "Coupon codes applied to seat prices",
      "Checkout",
    ],
    [
      60,
      7.2,
      "Run checkout tests",
      "run_tests",
      "14 of 14 checkout tests pass",
      '{command: "pnpm test checkout"}',
    ],
    [
      68,
      5.4,
      "Open pull request",
      "GitHub",
      "Pull request opened",
      "Pricing page",
    ],
  ],
];
const money = (n) =>
  "$" + (n === 0 ? "0" : n < 0.01 ? n.toFixed(3) : n.toFixed(2));
const clock = (n) =>
  n < 60
    ? Math.round(n) + "s"
    : Math.floor(n / 60) +
      "m " +
      String(Math.floor(n % 60)).padStart(2, "0") +
      "s";
const stateName = (i, t) =>
  t >= roles[i][3] + roles[i][4] ? "Done" : "Running";
const failed = (i, j) => i === 4 && j === 3;
const tools = ["✳", "♢", "⌕", "▨", "◉"];
function estimate(t) {
  const points = [
    [0, 0, 3.1],
    [8, 0.12, 4.1],
    [17, 0.12, 4.1],
    [21, 0.21, 34],
    [27, 0.27, 37],
    [30, 0.32, 79],
    [38, 0.41, 85],
    [50, 0.42, 85],
    [58, 0.48, 97],
    [61, 0.49, 100],
    [83, 0.49, 100],
  ];
  const j = points.findIndex((row) => row[0] > t),
    a = points[j - 1],
    b = points[j];
  return [1, 2].map((k) => a[k] + ((b[k] - a[k]) * (t - a[0])) / (b[0] - a[0]));
}
export function RunInspector() {
  const inspector = useRef(null);
  const [t, seek] = useState(0),
    [chosen, choose] = useState(null),
    [fold, setFold] = useState(false),
    [more, setMore] = useState(false),
    [hover, mark] = useState(null);
  useEffect(() => {
    const start = performance.now();
    let prev = 0;
    const id = setInterval(() => {
      const elapsed = ((performance.now() - start) * 0.006) % 105;
      if (elapsed < prev) {
        choose(null);
        setFold(false);
        setMore(false);
        mark(null);
      }
      seek(Math.min(82, elapsed));
      prev = elapsed;
    }, 50);
    return () => clearInterval(id);
  }, []);
  const count = roles.filter((r) => t >= r[3]).length;
  const children = Math.max(0, count - 2);
  const running = roles.filter(
    (r, i) => t >= r[3] && stateName(i, t) === "Running",
  ).length;
  const detail = chosen ?? (t > 51.5 && t < 76 ? "4-3" : "");
  // Keep the expanded tree height while switching call details.
  useLayoutEffect(() => {
    const panel = inspector.current;
    if (!panel) return;
    if (!more || fold) panel.style.minHeight = "";
    else if (detail) panel.style.minHeight = panel.offsetHeight + "px";
  }, [more, fold, detail]);
  const context = hover ?? (detail ? Number(detail[0]) : 0);
  const [price, tokens] = estimate(t);
  const costs = roles.map((row, i) =>
    i === 0
      ? price
      : i === 1
        ? t >= 57
          ? 0.004
          : 0
        : row[5] * Math.max(0, Math.min(1, (t - row[3] - 6) / (row[4] - 6))),
  );
  const current = roles[context],
    duration = Math.max(0, Math.min(current[4], t - current[3]));
  const activeCalls = calls.flatMap((row, i) =>
    (!context ? i !== 1 : i === context) ? row.filter((c) => t >= c[0]) : [],
  );
  const modelCalls = activeCalls.filter((c) =>
    /Opus|Sonnet|GPT|Haiku/.test(c[3]),
  ).length;
  const stats = [
    duration < 10 ? duration.toFixed(1) + "s" : clock(duration),
    money(costs[context]),
    context
      ? Math.max(
          0,
          Math.round(([0, 2, 14, 29, 39][context] * duration) / current[4]),
        ) + "k"
      : +tokens.toFixed(tokens < 10 ? 1 : 0) + "k",
    modelCalls,
    Math.max(0, activeCalls.length - modelCalls),
    (!context || context === 4) && t >= 51 ? 1 : 0,
  ];
  const show = (i, j) => choose(detail === i + "-" + j ? "" : i + "-" + j);
  function card(i) {
    const [name, model, job, start, length] = roles[i];
    const status = stateName(i, t),
      age = Math.min(length, Math.max(0, t - start)),
      active = calls[i].filter((c) => t >= c[0]),
      extra = active.length > 5;
    const visible = extra && !more ? active.slice(0, 4) : active;
    return (
      <div
        className="biCard"
        tabIndex={0}
        data-muted={!!context && i !== context}
        onMouseEnter={() => mark(i)}
        onMouseLeave={() => mark(null)}
        onFocus={() => mark(i)}
        onBlur={() => mark(null)}
      >
        <header>
          <i style={{ color: i === 4 ? "#171717" : "#e67b53" }}>
            {tools[i === 4 ? 4 : 0]}
          </i>
          <div>
            <b>{name}</b>
            <small>{model}</small>
          </div>
          <span data-done={status === "Done"}>{status}</span>
        </header>
        <p>{job}</p>
        {!!visible.length && (
          <div role="list" aria-label={"Calls of " + name} className="biCalls">
            {visible.map(([start, span, label, tool, result, arg], j) => {
              const open = detail === i + "-" + j,
                done = t >= start + span,
                fail = done && failed(i, j);
              const value = done ? span.toFixed(span >= 10 ? 0 : 1) + "s" : "…";
              const model = /Opus|GPT|Sonnet|Haiku/.test(tool);
              return (
                <div role="listitem" key={label + j}>
                  <button
                    aria-label={
                      label +
                      ", " +
                      (done ? value : "running") +
                      (fail ? ", failed" : "")
                    }
                    aria-expanded={open}
                    onClick={() => show(i, j)}
                  >
                    <i
                      style={{
                        color: fail ? "#f33" : model ? "#d67455" : "#669bf4",
                      }}
                    >
                      {tools[model ? 0 : i]}
                    </i>
                    {label}
                    <span className="biBar">
                      <i
                        style={{
                          background: fail
                            ? "#eb6b5c50"
                            : model
                              ? "#cba8f86b"
                              : "#8ed9ff66",
                          width:
                            Math.max(
                              4,
                              (Math.min(span, t - start) / Math.max(8, age)) *
                                100,
                            ) + "%",
                          left:
                            ((start - roles[i][3]) / Math.max(8, age)) * 100 +
                            "%",
                        }}
                      />
                    </span>
                    <span data-error={fail}>{value}</span>
                  </button>
                  {open && (
                    <div className="biDetail" data-error={fail}>
                      <div>
                        {tool}
                        <span>
                          {fail ? "Failed" : done ? "Done" : "Running"}
                        </span>
                      </div>
                      {done ? result : "…"}
                      <small>
                        {model ? "Prompt" : "Called with"} {arg}
                      </small>
                    </div>
                  )}
                </div>
              );
            })}
            {extra && (
              <button className="biMore" onClick={() => setMore(!more)}>
                {more ? "Show less" : "+" + (active.length - 4) + " more"}
              </button>
            )}
          </div>
        )}
        <footer>
          {money(costs[i])}
          <span>· {clock(age)}</span>
          {i === 0 && !!children && (
            <button
              aria-expanded={!fold}
              aria-label={
                fold
                  ? "Show " + children + " sub-agents of Orchestrator"
                  : "Fold the sub-agents of Orchestrator"
              }
              onClick={() => setFold(!fold)}
            >
              {fold ? "+" : ""}
              {children}
            </button>
          )}
        </footer>
      </div>
    );
  }
  const item = (i) => (
    <div
      key={i}
      role="treeitem"
      aria-label={
        roles[i][0] +
        ": " +
        stateName(i, t) +
        (i === 1 ? ", beside Orchestrator" : "")
      }
    >
      {card(i)}
    </div>
  );
  return (
    <div
      ref={inspector}
      className="biInspector"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          if (e.target.closest("button")?.closest(".biCalls")) choose("");
          e.stopPropagation();
        }
        if (e.key.startsWith("Arrow") || ["Home", "End"].includes(e.key)) {
          e.preventDefault();
          e.stopPropagation();
        }
      }}
    >
      <header>
        <i>✦</i>
        <b>{title}</b>
        <span>{count} agents</span>
        {running > 0 && <span>{running} running</span>}
        <strong>{money(price)}</strong>
      </header>
      <section>
        {[
          "Duration",
          "Cost",
          "Tokens",
          "Model calls",
          "Tool calls",
          "Errors",
        ].map((x, i) => (
          <div key={x}>
            {x}
            <b data-error={i === 5 && !!stats[i]}>{stats[i]}</b>
          </div>
        ))}
      </section>
      <div
        role="tree"
        aria-label={title}
        style={{ "--origin": children ? "298.3px" : "310.65px" }}
      >
        <div
          className="biParent"
          role="treeitem"
          aria-expanded={children ? !fold : undefined}
          aria-label={"Orchestrator: " + stateName(0, t)}
        >
          {card(0)}
          {count > 1 && item(1)}
        </div>
        {!!children && !fold && (
          <div role="group" className="biChildren">
            <svg width="846" height="32" aria-hidden="true">
              {Array.from({ length: children }, (_, j) => (
                <path
                  key={j}
                  fill="none"
                  stroke="#76b5ff"
                  strokeWidth=".9"
                  d={
                    "M410 0 V10 Q410 16 " +
                    (410 + (j - 1) * 6) +
                    " 16 H" +
                    (423 + (j - (children - 1) / 2) * 255.5) +
                    " V32"
                  }
                />
              ))}
            </svg>
            {Array.from({ length: children }, (_, j) => item(j + 2))}
          </div>
        )}
      </div>
    </div>
  );
}
