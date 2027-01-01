import { callDetails, prompts } from "./call-details";
import React, { useState, useRef, useEffect, useLayoutEffect } from "react";

const fmt = (x: number) => Math.round(x).toLocaleString("en-US");
const periods = [
  {
    label: "This month",
    sum: 7420,
    avg: 337,
    values: [3980, 1640, 1120, 680],
    start: -21,
    days: [
      251, 158, 147, 272, 462, 364, 395, 388, 178, 159, 343, 471, 332, 398, 457,
      237, 186, 338, 378, 526, 492, 488, 0, 0, 0, 0, 0, 0, 0, 0,
    ],
  },
  {
    label: "Last month",
    sum: 10000,
    avg: 333,
    values: [5210, 2140, 1690, 960],
    start: -51,
    days: [
      243, 417, 443, 142, 158, 333, 340, 416, 423, 292, 134, 129, 298, 279, 413,
      371, 400, 155, 145, 531, 324, 535, 323, 562, 202, 173, 492, 577, 336, 414,
    ],
  },
  {
    label: "7 days",
    sum: 2140,
    avg: 306,
    values: [1260, 540, 0, 340],
    start: -6,
    days: [105, 172, 425, 333, 435, 312, 358],
  },
];
const hideEscape = (e) => {
  if (e.key === "Escape") e.stopPropagation();
};
function useCounter(value) {
  const [current, set] = useState(0);
  useEffect(() => {
    const first = current,
      start = performance.now();
    let id;
    function frame(now) {
      const t = Math.max(0, Math.min(1, (now - start) / 760));
      set(value + (first - value) * Math.pow(1 - t, 4));
      if (t < 1) id = requestAnimationFrame(frame);
    }
    id = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(id);
  }, [value]);
  return current;
}
export function UsageMeter() {
  const [p, select] = useState(0),
    [category, pick] = useState(-1),
    [day, highlight] = useState(-1);
  const { values, days, avg, sum, start } = periods[p],
    full = p === 1,
    credits = useCounter(sum);
  const names = ["Chat", "Search", "Image", "API"],
    active = names.map((_, i) => i).filter((i) => values[i]);
  const pct = (i) => Math.round((values[i] / sum) * 100) + "%";
  const usage = fmt(sum) + " of 10,000 credits used";
  function update(i) {
    select(i);
    pick(-1);
    highlight(-1);
  }
  function read(e, isDay) {
    const step = ["ArrowRight", "ArrowDown"].includes(e.key)
      ? 1
      : ["ArrowLeft", "ArrowUp"].includes(e.key)
        ? -1
        : 0;
    if (e.key === "Escape" && isDay) highlight(-1);
    if (!step) return;
    e.preventDefault();
    if (isDay) highlight(Math.max(0, Math.min(day + step, days.length - 1)));
    else
      pick(
        active[
          category < 0
            ? 0
            : (active.indexOf(category) + active.length + step) % active.length
        ],
      );
  }
  const label = () => {
    if (day < 0)
      return (
        <>
          Avg <b>{avg}</b> / day
        </>
      );
    const d = new Date();
    d.setDate(d.getDate() + start + day);
    return (
      d.toLocaleDateString("en-US", { month: "short", day: "numeric" }) +
      " · " +
      (days[day] ? days[day] + " credits" : "–")
    );
  };
  return (
    <div className="isDesk fw fw172" onKeyDown={hideEscape}>
      <section className="fwCard fwUsage">
        <div
          className="fwPeriods"
          role="radiogroup"
          aria-label="Period"
          onKeyDown={(e) => {
            const step =
              e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
            if (step) {
              e.preventDefault();
              const i = (p + step + 3) % 3;
              update(i);
              e.currentTarget.children[i].focus();
            }
          }}
        >
          {periods.map(({ label }, i) => (
            <button
              key={i}
              role="radio"
              aria-checked={p === i}
              tabIndex={p === i ? 0 : -1}
              style={{ width: [89.53, 89.11, 60.59][i] }}
              onClick={() => update(i)}
            >
              {label}
            </button>
          ))}
        </div>
        <strong>Acme AI</strong>
        <small>Pro plan · Resets in 9 days</small>
        <div className="fwTotal">
          <span>{fmt(credits)}</span> of 10,000 credits{" "}
          <b>{fmt(credits / 100)}%</b>
        </div>
        <div
          className="fwBar"
          tabIndex={0}
          role="group"
          aria-label={usage + " – arrow keys read each category"}
          onKeyDown={(e) => read(e, false)}
          onMouseLeave={() => pick(-1)}
        >
          <div
            role="meter"
            aria-valuemax={10000}
            aria-valuemin={0}
            aria-valuenow={sum}
          >
            {active.map((i) => (
              <i
                key={i}
                data-tone={i}
                style={{ width: values[i] / 100 + "%" }}
                onMouseEnter={() => pick(i)}
              />
            ))}
          </div>
          {category >= 0 && (
            <div
              className="fwUsageTip"
              style={{
                left:
                  Math.min(
                    72,
                    values.slice(0, category).reduce((a, b) => a + b, 0) / 100,
                  ) + "%",
              }}
            >
              {names[category]}
              <br />
              {fmt(values[category])} credits · {pct(category)}
            </div>
          )}
        </div>
        <div className="fwTypes" onMouseLeave={() => pick(-1)}>
          {active.map((i) => (
            <div key={i} onMouseEnter={() => pick(i)}>
              <i data-tone={i} />
              {names[i]}
              <b>{fmt((values[i] * credits) / sum)}</b>
              <span>{pct(i)}</span>
            </div>
          ))}
        </div>
        <div className="fwAverage">
          PER DAY<span>{label()}</span>
        </div>
        <div
          className="fwDays"
          role="img"
          tabIndex={0}
          aria-label={
            "Acme AI per day, " +
            avg +
            " credits on average – arrow keys read each day"
          }
          onKeyDown={(e) => read(e, true)}
          onMouseLeave={() => highlight(-1)}
        >
          {days.map((v, i) => (
            <i
              key={p + "-" + i}
              data-read={day === i}
              style={{
                height: v ? (32 * v) / Math.max(...days) : 2,
                opacity: v ? 1 : 0.5,
              }}
              onMouseEnter={() => highlight(i)}
            />
          ))}
        </div>
        <div className="fwLimits">
          {[
            ["Seats", full ? 10 : 8, 10],
            ["Storage", full ? 2.9 : 3.2, 5],
            ["Projects", full ? 11 : 12, 0],
          ].map(([name, val, max], i) => (
            <div key={i}>
              {name}
              {!i && <i />}
              <div>
                <b>{val}</b> of {max ? max + (i === 1 ? " GB" : "") : "∞"}
              </div>
              {max ? (
                <div
                  role="meter"
                  aria-label={name}
                  aria-valuemin={0}
                  aria-valuemax={max}
                  aria-valuenow={val}
                >
                  <div
                    style={{
                      width: (val / max) * 100 + "%",
                      background: i ? "#3f81fc" : full ? "#ef4c4c" : "#eeb000",
                    }}
                  />
                </div>
              ) : (
                <div
                  role="img"
                  aria-label={"Projects: " + val + ", unlimited"}
                />
              )}
            </div>
          ))}
        </div>
        <footer>
          {full ? "Limit reached" : fmt(10000 - credits) + " credits left"}
          <button>{full ? "Add credits" : "Upgrade"}</button>
        </footer>
        <span className="isHidden" aria-live="polite">
          Acme AI: {full ? "limit reached, " : ""}
          {usage}
        </span>
      </section>
    </div>
  );
}
function useRunClock(period, step = 68, loop = true) {
  const [time, tick] = useState(0);
  useEffect(() => {
    const start = performance.now(),
      id = setInterval(() => {
        const elapsed = performance.now() - start;
        tick(loop ? elapsed % period : Math.min(period, elapsed));
        if (!loop && elapsed >= period) clearInterval(id);
      }, step);
    return () => clearInterval(id);
  }, [period, step, loop]);
  return time / 1000;
}
const hours = (x) =>
  String(Math.floor(x) % 24).padStart(2, "0") +
  ":" +
  String(Math.floor((x % 1) * 60)).padStart(2, "0");
const duration = (x) =>
  x >= 24
    ? Math.floor(x / 24) + "d " + Math.floor(x % 24) + "h"
    : (x >= 1 ? Math.floor(x) + "h " : "") + Math.round((x % 1) * 60) + "m";
const workflowRuns = [
  {
    name: "Northwind",
    start: 2,
    end: 39.5,
    steps: [
      [0, 0],
      [1.2, 2],
      [7, 3],
      [7.6, 4],
      [36, 5],
      [37.5, 3],
    ],
    history: [
      ["Draft", "58 words · personalized", "1h 12m"],
      ["Approval", "Approved by Mara", "5h 48m"],
      ["Sent", "Gmail", "36m"],
    ],
  },
  {
    name: "Helix Labs",
    start: 14,
    end: 71.5,
    steps: [
      [0, 1],
      [1.4, 2],
      [7, 3],
      [8.2, 3],
      [9, 4],
      [56, 5],
    ],
    history: [
      ["Draft", "64 words", "1h 24m"],
      ["Approval", "Approved by Mara", "5h 36m"],
      ["Send", "Rate limited · 429", "1h 12m"],
      ["Retry", "Sent on retry", "48m"],
    ],
  },
  {
    name: "Vela Freight",
    start: 29.5,
    end: 88,
    steps: [
      [0, 0],
      [0.9, 1],
      [2.3, 2],
      [30.5, 3],
      [31.1, 4],
      [57, 5],
    ],
    history: [
      ["Enrich", "4 new fields", "54m"],
      ["Draft", "71 words", "1h 24m"],
    ],
  },
  {
    name: "Orbit Supply",
    start: 46,
    end: 92,
    steps: [
      [0, 0],
      [1.2, 2],
      [5, 3],
      [6, 4],
      [45, 5],
    ],
    history: [["Enrich", "4 new fields", "1h 12m"]],
  },
  {
    name: "12 leads",
    start: 82,
    end: 90,
    steps: [
      [0, 0],
      [1, 1],
      [3, 2],
      [8, 3],
    ],
    history: [
      ["Enrich", "", "10:00"],
      ["Draft", "", "11:00"],
      ["Approval", "", "13:00"],
    ],
  },
];
const runColors = [
  "#08b6ef",
  "#4188ff",
  "#ff8e24",
  "#51d090",
  "#b049fc",
  "#13b9aa",
];
export function WorkflowTimeline() {
  const elapsed = useRunClock(30500),
    now = Math.min(96, 30 + elapsed * 1.92),
    extra = now >= 46;
  const [pinned, pin] = useState(-1),
    [over, hover] = useState(-1);
  const hot = pinned < 0 ? over : pinned,
    scale = 700 / 96;
  const marker = (h) => 28 + h * scale;
  const rows = workflowRuns.flatMap(
    ({ name, start, end, steps, history }, id) => {
      if (id === 3 && !extra) return [];
      const future = id === 4,
        t = now - start,
        done = now >= end,
        needs = id === 2 ? t > 2.3 && t < 30.5 : id === 3 && t >= 1.2 && t < 5;
      const state = future
          ? "Scheduled"
          : done
            ? "Done"
            : needs
              ? "Needs you"
              : "Running",
        title = future ? "Upcoming" : "#" + (1281 + id);
      const description =
        (future ? "Upcoming run" : "Run " + title) +
        ", " +
        name +
        " – " +
        state +
        ", " +
        hours(start) +
        " to " +
        (future || done ? hours(end) : "now");
      const width = 20 + scale * ((id >= 2 ? end : Math.min(end, now)) - start),
        x = marker(start) - 10;
      const data = [...history];
      if (id === 2 || id === 3) {
        if (needs)
          data.push([
            "Approval",
            "Waiting for Mara",
            duration(t - steps[id === 2 ? 2 : 1][0]) + " so far",
          ]);
        else if (t > 5)
          data.push(
            ["Approval", "Approved by Mara", id === 2 ? "1d 4h" : "3h 48m"],
            ["Sent", "Gmail", "36m"],
          );
      }
      const waiting = steps.find(([_, k]) => k === 4)?.[0] ?? Infinity;
      if (t > waiting)
        data.push([
          "Waiting for reply",
          "",
          duration(Math.min(now, end) - start - waiting) +
            (done ? "" : " so far"),
        ]);
      return [
        {
          id,
          name,
          steps,
          start,
          end,
          done,
          needs,
          state,
          title,
          description,
          width,
          x,
          data,
          future,
          t,
          waiting,
        },
      ];
    },
  );
  const detail = rows.find((r) => r.id === hot);
  return (
    <div
      className="isDesk fw fw174"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
        }
      }}
      onPointerDown={(e) => {
        if (!e.target.closest("button")) pin(-1);
      }}
    >
      <section
        className="fwCard fwSchedule"
        style={{ height: extra ? 437 : 373, marginTop: extra ? 3 : 0 }}
      >
        {["MON 14", "TUE 15", "WED 16", "THU 17"].map((d, i) => (
          <b key={d} style={{ left: 29 + i * 175 }}>
            {d}
          </b>
        ))}
        {Array.from({ length: 9 }, (_, i) => (
          <i key={i} style={{ left: 28 + i * 87.5 }}>
            {i % 2 ? "12:00" : "00:00"}
          </i>
        ))}
        <div className="fwCurrent" style={{ left: marker(now) }}>
          <span>{hours(now)}</span>
        </div>
        {rows.map(
          (
            {
              id,
              name,
              title,
              x,
              width,
              description,
              done,
              needs,
              future,
              steps,
              t,
              waiting,
            },
            j,
          ) => {
            const active = Math.min(width - 20, Math.max(0, t * scale));
            return (
              <div
                className="fwRunBar"
                key={id}
                style={{
                  top: 92 + j * 64,
                  left: x,
                  width,
                  opacity: hot < 0 || hot === id ? 1 : 0.38,
                }}
              >
                <div
                  style={{
                    right: future ? 92 : undefined,
                    left: future ? undefined : 4,
                  }}
                >
                  <b>{title}</b> {name}
                  {needs && <em>Needs you</em>}
                </div>
                <button
                  aria-label={description}
                  data-future={future}
                  onFocus={(e) => {
                    if (e.currentTarget.matches(":focus-visible")) pin(id);
                  }}
                  onBlur={() => {
                    hover(-1);
                    pin(-1);
                  }}
                  onMouseEnter={() => hover(id)}
                  onMouseLeave={() => hover(-1)}
                  onClick={() => pin(pinned === id ? -1 : id)}
                >
                  <span
                    style={{
                      width: future ? width - 20 : active,
                      color: done ? "#6965a3" : needs ? "#ff8b21" : "#ff2681",
                    }}
                  >
                    {steps.map(([at, k], i) =>
                      at <= t || future ? (
                        <i
                          key={i}
                          style={{
                            left: at * scale,
                            background: future ? "#aaa" : runColors[k],
                          }}
                        />
                      ) : null,
                    )}
                    {!done && !future && <i className="fwNow" />}
                  </span>
                </button>
                {t > waiting + 13 && (
                  <small
                    style={{
                      left: waiting * scale + 12,
                      width: Math.max(105, active - waiting * scale),
                      color: done ? "#909090" : "#ef2763",
                    }}
                  >
                    Waiting for reply
                  </small>
                )}
                {id === 2 && t > 10 && (
                  <small style={{ left: 36, color: "#f80" }}>Approval</small>
                )}
              </div>
            );
          },
        )}
        {detail && (
          <>
            <i style={{ left: marker(detail.start) }}>{hours(detail.start)}</i>
            {detail.future && (
              <i style={{ left: marker(detail.end) }}>{hours(detail.end)}</i>
            )}
            <article
              role="tooltip"
              className="fwRunTip"
              style={{
                left: Math.min(475, detail.x),
                top: detail.id < 2 ? 124 : 64,
              }}
            >
              <header>
                <b>{detail.future ? "Upcoming run" : detail.title}</b>
                {detail.name}
                <em>{detail.state}</em>
              </header>
              {detail.data.map(([step, note, delay], i) => (
                <div key={i}>
                  <span style={{ background: runColors[i % 6] }} />
                  {step}
                  <small>{delay}</small>
                  {note && <small>{note}</small>}
                </div>
              ))}
            </article>
          </>
        )}
        <footer>
          {["Lookup", "Agent", "Approval", "Send", "Waiting for reply", "CRM"]
            .slice(0, now < 38 ? 5 : 6)
            .map((n, i) => (
              <span key={n}>
                <i style={{ background: runColors[i] }} />
                {n}
              </span>
            ))}
          <span>Dec 14 – Dec 17</span>
        </footer>
      </section>
    </div>
  );
}
const spans: Array<[string, string, number, number, number, string?, number?]> =
  [
    [
      "Orchestrator",
      "Opus 5.5",
      0,
      82,
      -1,
      "Launch the new pricing page by Friday",
      0.49,
    ],
    [
      "Plan the launch",
      "Opus 5.5",
      0.9,
      6.9,
      0,
      "Split “launch the new pricing page” into research, copy and build",
      0.12,
    ],
    ["Researcher", "Sonnet 5.5", 8.1, 30, 0, "Compare plans", 0.05],
    ["web_search", "Linear pricing", 9, 5.4, 2, "Linear pricing", 0.005],
    ["web_search", "Notion pricing", 9.3, 7.2, 2, "Notion pricing", 0.005],
    ["Query plan usage", "Postgres", 9.72, 3.5, 2],
    ["Read G2 reviews", "120 pages", 15, 13, 2, "120 pages", 0.02],
    [
      "Summarize findings",
      "Gemini 3.8 Flash",
      28.5,
      9.3,
      2,
      "Pricing findings",
      0.02,
    ],
    ["Writer", "Sonnet 5.5", 11.4, 37, 0, "Draft pricing copy", 0.09],
    ["Read brand voice", "Notion", 11.9, 3.6, 8],
    ["Read pricing frames", "Figma", 12.5, 5.1, 8],
    ["Draft plan copy", "Sonnet 5.5", 18, 23, 8, "Pricing", 0.09],
    ["Save draft", "Notion", 42, 3.6, 8],
    ["Coder", "GPT-6 Sol", 15.6, 59, 0, "Build and test", 0.23],
    ["Create branch", "GitHub", 16.2, 2.1, 13],
    ["Write pricing page", "GPT-6 Sol", 18.6, 20, 13, "Pricing", 0.16],
    ["Create prices", "Stripe", 39.2, 3, 13],
    ["Run checkout tests", "GitHub", 42.6, 8.4, 13, "pnpm test checkout"],
    ["Fix coupon handling", "GPT-6 Sol", 51.6, 7.8, 13, "Coupon codes", 0.07],
    ["Run checkout tests", "retry", 59.9, 7.2, 13, "pnpm test checkout"],
    ["Open pull request", "#482", 67.5, 5.4, 13],
    ["Update plans", "HubSpot", 74.5, 3.3, 0],
    ["Post to #launch", "Slack", 75, 4.8, 0],
  ];
const seconds = (n) =>
  n >= 60
    ? Math.floor(n / 60) +
      "m " +
      String(Math.floor(n % 60)).padStart(2, "0") +
      "s"
    : n < 1
      ? Math.round(n * 1000) + "ms"
      : n.toFixed(n < 10 ? 1 : 0) + "s";
const cash = (n) => "$" + n.toFixed(n === 0.005 ? 3 : 2);
const byTime = (t, seq) => {
  const i = seq.findIndex((v) => v[0] >= t);
  if (i <= 0) return seq[i === 0 ? 0 : seq.length - 1][1];
  const [s, v] = seq[i - 1],
    [end, z] = seq[i];
  return v + ((z - v) * (t - s)) / (end - s);
};
export function Waterfall() {
  const timer = useRunClock(16500, 55),
    t = Math.min(82, timer * 6.2);
  const [exp, fold] = useState({}),
    [selected, pick] = useState(null),
    [focus, mark] = useState(0);
  const refs = useRef([]);
  const total = byTime(t, [
    [0, 0],
    [0.9, 0.02],
    [7.8, 0.12],
    [15, 0.12],
    [18, 0.13],
    [23, 0.23],
    [28, 0.29],
    [38, 0.4],
    [41, 0.42],
    [51, 0.42],
    [59.4, 0.49],
  ]);
  const tokens = byTime(t, [
    [0, 3.2],
    [0.9, 3.2],
    [7.8, 4.1],
    [18, 4.1],
    [18.05, 13.9],
    [18.6, 14.1],
    [18.65, 32.3],
    [28, 36.9],
    [28.5, 37],
    [28.55, 78.9],
    [39, 85.2],
    [51.6, 85.2],
    [51.65, 97.7],
    [59.4, 99.7],
  ]);
  const list = spans.flatMap(
    ([name, sub, start, duration, parent, input, cost], id) => {
      if (start > t) return [];
      const branch = [0, 2, 8, 13].includes(id),
        llm = [1, 7, 11, 15, 18].includes(id);
      const mode = !id
          ? "Agent run"
          : branch
            ? "Sub-agent"
            : llm
              ? "LLM call"
              : "Tool call",
        len = Math.min(t - start, duration);
      const status = len < duration ? "Running" : id === 17 ? "Failed" : "Done";
      const price = cost
        ? !id
          ? total
          : id === 1
            ? byTime(t, [
                [0, 0],
                [0.9, 0.02],
                [7.8, 0.12],
              ])
            : (cost * len) / duration
        : 0;
      const summary =
        seconds(len) + (price >= 0.0049 ? " · " + cash(price) : "");
      const open =
        branch && (exp[id] ?? !((id === 2 && t > 40) || (id === 8 && t > 50)));
      return [
        {
          id,
          name,
          sub,
          start,
          parent,
          input,
          price,
          len,
          mode,
          status,
          summary,
          branch,
          open,
          llm,
        },
      ];
    },
  );
  const visible = list.filter(
    (x) =>
      x.id === 0 ||
      (list[0].open &&
        (!x.parent || list.find((q) => q.id === x.parent)?.open)),
  );
  const active = visible.find(
    (x) => x.id === (selected ?? (t > 55.8 && t < 65.4 ? 17 : -1)),
  );
  const index = visible.findIndex((x) => x.id === active?.id);
  const next = (id) => {
    mark(id);
    refs.current[id]?.focus({ preventScroll: true });
  };
  const close = () => {
    pick(-1);
    if (active) next(active.id);
  };
  const ticks =
    t <= 8
      ? [2, 10]
      : t < 15
        ? [3, 15]
        : t < 20
          ? [5, 20]
          : t < 42
            ? [10, Math.max(30, Math.ceil(t / 10) * 10)]
            : t < 60
              ? [15, 60]
              : t < 75
                ? [20, 80]
                : [30, 90];
  const ratio = 484 / ticks[1],
    slow = list
      .filter((v) => !v.branch && v.status === "Done")
      .sort((a, b) => b.len - a.len)[0]?.id;
  const metrics = [
    ["DURATION", seconds(t)],
    ["COST", cash(total)],
    ["TOKENS", tokens.toFixed(1) + "k"],
    ["LLM CALLS", list.filter((x) => x.llm).length],
    ["TOOL CALLS", list.filter((x) => !x.llm && !x.branch).length],
    ["ERRORS", t >= 51 ? 1 : 0],
  ];
  useEffect(() => {
    if (timer < 0.09) {
      fold({});
      mark(0);
      pick(null);
    }
  }, [timer]);
  return (
    <div
      className="isDesk fw fw170"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          if (active) close();
        }
      }}
      onPointerDown={(e) => {
        if (!e.target.closest("[role=treeitem],[role=dialog]")) pick(-1);
      }}
    >
      <section className="fwCard fwTrace">
        <header>
          <i>✦</i>
          <b>Trace</b>Launch the new pricing page by Friday
          <span className="fwLive">{t >= 82 ? "Done" : "Live"}</span>
        </header>
        <div className="fwStats">
          {metrics.map(([k, v]) => (
            <div key={k}>
              {k}
              <b>{v}</b>
            </div>
          ))}
        </div>
        <div className="fwAxis">
          SPAN
          {Array.from({ length: Math.ceil(ticks[1] / ticks[0]) }, (_, i) => (
            <span key={i} style={{ left: 256 + i * ratio * ticks[0] }}>
              {i ? (i * ticks[0] === 60 ? "1m" : i * ticks[0] + "s") : "0s"}
            </span>
          ))}
          <i style={{ left: 256 + ratio * t }} />
        </div>
        <div role="tree" aria-label="Trace" className="fwTree">
          {visible.map(
            (
              {
                id,
                mode,
                name,
                sub,
                parent,
                summary,
                open,
                start,
                len,
                branch,
                status,
                llm,
              },
              i,
            ) => {
              const depth = parent < 0 ? 0 : parent === 0 ? 1 : 2;
              const title = name + ", " + mode + ", " + status + ", " + summary;
              const toggle = () => fold({ ...exp, [id]: !open });
              const details = () => pick(active?.id === id ? -1 : id);
              function key(e) {
                let target = i;
                switch (e.key) {
                  case "ArrowDown":
                    target++;
                    break;
                  case "ArrowUp":
                    target--;
                    break;
                  case "Home":
                    target = 0;
                    break;
                  case "End":
                    target = visible.length - 1;
                    break;
                  case "ArrowRight":
                    if (branch && !open) toggle();
                    else if (branch && visible[i + 1]?.parent === id) target++;
                    break;
                  case "ArrowLeft":
                    if (open) toggle();
                    else if (parent >= 0)
                      target = visible.findIndex((x) => x.id === parent);
                    break;
                  case "Enter":
                  case " ":
                    details();
                    break;
                  default:
                    return;
                }
                e.preventDefault();
                next(visible[target]?.id ?? id);
              }
              return (
                <div
                  role="treeitem"
                  key={id}
                  tabIndex={focus === id ? 0 : -1}
                  ref={(el) => (refs.current[id] = el)}
                  aria-level={depth + 1}
                  aria-label={title}
                  aria-selected={active?.id === id}
                  aria-expanded={branch ? open : undefined}
                  onClick={() => {
                    next(id);
                    details();
                  }}
                  onKeyDown={key}
                  onFocus={() => mark(id)}
                >
                  <div style={{ paddingLeft: 8 + 14 * depth }}>
                    <i
                      onClick={(e) => {
                        if (branch) {
                          e.stopPropagation();
                          toggle();
                        }
                      }}
                    >
                      {branch ? (open ? "⌄" : "›") : ""}
                    </i>
                    <strong
                      style={{
                        color:
                          sub.startsWith("Sonnet") || sub.startsWith("Opus")
                            ? "#e66c3e"
                            : "#218cff",
                      }}
                    >
                      {llm || branch ? "✳" : "◎"}
                    </strong>
                    <span style={{ fontWeight: branch ? 500 : 400 }}>
                      {name}
                    </span>
                    <small>{sub}</small>
                    {branch && !open && (
                      <em>+{list.filter((x) => x.parent === id).length}</em>
                    )}
                    {status === "Running" && !branch && <u />}
                  </div>
                  <div
                    className="fwSpan"
                    data-active={status === "Running"}
                    data-kind={
                      status === "Failed"
                        ? "error"
                        : branch
                          ? "agent"
                          : llm
                            ? "llm"
                            : "tool"
                    }
                    style={{
                      width: Math.max(2, len * ratio),
                      left: 256 + start * ratio,
                    }}
                  >
                    <small>
                      {summary}
                      {id === slow && <mark>SLOWEST</mark>}
                    </small>
                  </div>
                </div>
              );
            },
          )}
        </div>
        {active && (
          <aside
            role="dialog"
            aria-label={active.name + " details"}
            style={{ top: Math.min(390, 177 + index * 30) }}
          >
            <button aria-label="Close details" onClick={close}>
              ×
            </button>
            <span className="fwLive">{active.status}</span>
            <b>{active.name}</b>
            <small>
              {active.mode} · {active.sub}
            </small>
            <div>
              {[
                ["DURATION", seconds(active.len)],
                ["STARTED", "+" + seconds(active.start)],
                ...(active.price
                  ? [
                      ["COST", cash(active.price)],
                      [
                        "TOKENS IN",
                        active.id === 1
                          ? "3.2k"
                          : (tokens * 0.9).toFixed(1) + "k",
                      ],
                      [
                        "TOKENS OUT",
                        active.id === 1
                          ? "880"
                          : (tokens * 0.1).toFixed(1) + "k",
                      ],
                    ]
                  : []),
                ...(active.branch ? [["SPANS", list.length - 1]] : []),
              ].map(([label, val]) => (
                <span key={label}>
                  {label}
                  <b>{val}</b>
                </span>
              ))}
            </div>
            {active.status === "Failed" && (
              <p>
                2 of 14 checkout tests fail – coupon codes aren't applied to
                seat prices
              </p>
            )}
            <small>INPUT</small>
            {active.input || active.sub}
            {active.id === 1 && active.status === "Done" && (
              <>
                <small>OUTPUT</small>3 sub-agents: Researcher, Writer, Coder –
                Slack and HubSpot at the end
              </>
            )}
          </aside>
        )}
      </section>
    </div>
  );
}

const calls = [
  ["claude-opus-5.5", "plan the release", "Planner", "6.1K tok", "7.4s"],
  ["notion.fetch_page", "Release checklist", "Planner", "24.8 KB", "1.1s"],
  ["claude-opus-5.5", "split into tasks", "Planner", "7.4K tok", "5.2s"],
  ["gemini-3-pro", "find the rounding bug", "Researcher", "4.4K tok", "4.6s"],
  ["github.search_code", "round( in billing/", "Researcher", "18.4 KB", "1.3s"],
  [
    "github.search_code",
    "toFixed( in billing/",
    "Researcher",
    "9.6 KB",
    "1.1s",
  ],
  [
    "github.search_code",
    "taxRate in billing/",
    "Researcher",
    "31.2 KB",
    "1.6s",
  ],
  ["notion.fetch_page", "Billing rules", "Researcher", "142 KB", "1.8s"],
  [
    "browser.open",
    "stripe.com/docs/currencies",
    "Researcher",
    "486 KB",
    "3.4s",
  ],
  ["gemini-3-pro", "summarize the findings", "Researcher", "13.9K tok", "6.1s"],
  ["gpt-5.5-codex", "read billing/totals.ts", "Coder", "10K tok", "5.4s"],
  ["shell.run", "git checkout -b fix/rounding", "Coder", "312 B", "600ms"],
  ["github.search_code", "callers of lineTotal", "Coder", "12.1 KB", "1.2s"],
  ["gpt-5.5-codex", "write the fix", "Coder", "16.3K tok", "12s"],
  ["shell.run", "apply patch – 5 files", "Coder", "1.8 KB", "900ms"],
  ["shell.run", "npm test -- billing", "Test Runner", "64.2 KB", "9.8s"],
  ["gpt-5.5-mini", "read the failures", "Test Runner", "8.2K tok", "3.1s"],
  ["gpt-5.5-codex", "fix half-to-even", "Coder", "10.8K tok", "6.4s"],
  ["shell.run", "apply patch – 1 file", "Coder", "420 B", "500ms"],
  ["shell.run", "npm test -- billing", "Test Runner", "61.8 KB", "8.9s"],
  [
    "browser.open",
    "staging.acme.dev/invoices",
    "Test Runner",
    "1.2 KB",
    "1.4s",
  ],
  ["gpt-5.5-mini", "skip the visual check", "Test Runner", "3.4K tok", "2.2s"],
  [
    "github.create_pull_request",
    "#482 Round once per invoice",
    "Coder",
    "24.1 KB",
    "2.6s",
  ],
  ["claude-sonnet-5.5", "draft the changelog", "Writer", "8.7K tok", "7.6s"],
  ["notion.fetch_page", "Changelog template", "Writer", "8.2 KB", "900ms"],
  ["github.search_code", "merged since v2.3", "Writer", "14.6 KB", "1.4s"],
  ["claude-opus-5.5", "review PR #482", "Planner", "18.8K tok", "9.6s"],
  ["gemini-3-pro", "check the edge cases", "Researcher", "9.8K tok", "5.8s"],
  ["claude-sonnet-5.5", "write the help article", "Writer", "12K tok", "10s"],
  [
    "browser.open",
    "en.wikipedia.org/wiki/Rounding",
    "Researcher",
    "312 KB",
    "2.1s",
  ],
  ["github.search_code", "tests touching tax", "Planner", "7.9 KB", "1.0s"],
  [
    "linear.create_issue",
    "BIL-519 Backfill rounded totals",
    "Planner",
    "2.1 KB",
    "900ms",
  ],
  [
    "linear.create_issue",
    "BIL-520 Staging login for bots",
    "Planner",
    "2 KB",
    "800ms",
  ],
  ["gpt-5.5-codex", "address the review", "Coder", "11.4K tok", "7.2s"],
  ["notion.fetch_page", "Help center – Invoices", "Writer", "56 KB", "1.3s"],
  ["shell.run", "git push", "Coder", "640 B", "1.6s"],
  ["claude-sonnet-5.5", "tighten the copy", "Writer", "6.4K tok", "4.8s"],
  ["shell.run", "npm test -- billing", "Test Runner", "62.4 KB", "8.4s"],
  ["slack.post_message", "#releases – draft", "Writer", "1.2 KB", "700ms"],
  ["claude-opus-5.5", "go / no-go", "Planner", "12.5K tok", "6.2s"],
  ["shell.run", "npm run build", "Coder", "9.4 KB", "7.8s"],
  ["gemini-3-pro", "final check", "Researcher", "6.8K tok", "4.4s"],
  ["slack.post_message", "#releases – Ship v2.4", "Planner", "1.4 KB", "800ms"],
  [
    "linear.create_issue",
    "BIL-521 Watch rounding",
    "Planner",
    "2.1 KB",
    "700ms",
  ],
  ["claude-sonnet-5.5", "summary for the team", "Writer", "5.6K tok", "5.6s"],
  ["slack.post_message", "#support – heads-up", "Writer", "1.3 KB", "900ms"],
  ["shell.run", "smoke test", "Test Runner", "12.6 KB", "4.1s"],
  ["claude-opus-5.5", "wrap up", "Planner", "10K tok", "5.6s"],
];
const starts = [
  0, 7.6, 8.9, 14.3, 19.1, 19.2, 19.4, 21.1, 21.2, 24.9, 31.4, 37, 37.8, 39.3,
  51.4, 52.6, 62.8, 66.2, 72.9, 73.8, 83, 84.6, 87, 88.1, 89.9, 90.1, 90.2,
  92.4, 97.8, 98.2, 100, 100.2, 100.4, 101.6, 108.1, 109, 109.6, 110.9, 115.4,
  119.6, 119.9, 120.3, 126, 126.1, 126.4, 126.8, 127.5, 128.6,
];
const secName = (t) =>
  t < 60 ? Math.round(t) + "s" : seconds(t).replace(" 00s", "");
function callRecord([name, detail, agent, size, span], id, now) {
  const start = starts[id],
    length = parseFloat(span) / (span.endsWith("ms") ? 1000 : 1),
    taken = Math.min(length, now - start);
  const llm = size.includes("tok"),
    live = taken < length,
    fail = !live && (id === 15 || id === 20),
    retry = id === 23,
    code = id === 15 ? "exit 1" : id === 20 ? "401" : "200";
  const state = live ? "Running" : fail ? "Failed" : "Done";
  const data = live
    ? llm
      ? +(parseFloat(size) * (0.84 + (0.16 * taken) / length)).toFixed(1) +
        "K tok"
      : "–"
    : size;
  const duration = live ? seconds(taken) : span,
    mode = llm ? "LLM call" : "Tool call";
  return {
    id,
    start,
    length,
    name,
    detail,
    agent,
    mode,
    llm,
    live,
    fail,
    retry,
    code,
    state,
    data,
    taken,
    duration,
    label:
      name +
      " " +
      detail +
      ", " +
      mode +
      " by " +
      agent +
      ", " +
      state +
      (live ? "" : " " + code) +
      ", " +
      duration,
  };
}
const tabs = ["Request", "Response", "Timing", "Retries"];
function CallDetail({ row, close, tab, select }) {
  const { id, name, agent, mode, detail, live, state, code, duration } = row;
  const sample = callDetails[id];
  const request = sample.args || {
    model: name,
    max_tokens: 4096,
    temperature: 0.2,
    messages: [
      { role: "system", content: prompts[agent] },
      {
        role: "user",
        content:
          detail[0].toUpperCase() +
          detail.slice(1) +
          " – Ship v2.4: invoice totals are off by 1¢ when a line has three decimals.",
      },
    ],
    tools: ["github.search_code", "notion.fetch_page", "shell.run"],
  };
  const response = sample.body ?? {
    stop_reason: "end_turn",
    content: "Done – " + detail + ".",
  };
  const json =
    tab === 1 && typeof response === "string"
      ? response
      : JSON.stringify(tab === 0 ? request : response, null, 2);
  const times = (!live && sample.breakdown) || [
    "Queued",
    "50ms",
    row.llm ? "Streaming" : "Tool exec",
    seconds(Math.max(0, row.taken - 0.05)),
  ];
  return (
    <aside role="region" aria-label={name + " details"} className="fwDetail">
      <header>
        <button aria-label="Close details" onClick={close}>
          ×
        </button>
        <span>{state}</span>
        <b>{name}</b> {detail}
        <small>
          {mode} · {agent} · {!live && code + " · "}
          {duration}
        </small>
      </header>
      <div role="tablist" aria-label="Call details">
        {tabs.map((s, i) => (
          <button
            key={s}
            role="tab"
            aria-selected={tab === i}
            tabIndex={tab === i ? 0 : -1}
            onClick={() => select(i)}
            onKeyDown={(e) => {
              const j = {
                Home: 0,
                End: 3,
                ArrowRight: (i + 1) % 4,
                ArrowLeft: (i + 3) % 4,
              }[e.key];
              if (j != null) {
                e.preventDefault();
                select(j);
                e.currentTarget.parentElement.children[j].focus();
              }
            }}
          >
            {s}
          </button>
        ))}
      </div>
      <div role="tabpanel">
        {tab < 2 ? (
          <>
            {tab === 1 && !live && sample.error && <p>{sample.error}</p>}
            <pre>
              <button
                aria-label={"Copy " + tabs[tab].toLowerCase()}
                onClick={() =>
                  navigator.clipboard?.writeText(json).catch(() => {})
                }
              >
                <svg
                  aria-hidden="true"
                  width={14}
                  height={14}
                  fill="none"
                  stroke="currentColor"
                >
                  <rect x="5" y="5" width="7" height="7" rx="1.5" />
                  <path d="M4 9H2V2H9V4" />
                </svg>
              </button>
              {tab && live ? "Waiting for the response…" : json}
            </pre>
          </>
        ) : tab === 2 ? (
          <>
            <small>Started at +{seconds(row.start)} into the run</small>
            {times.map((v, i) =>
              i % 2 ? null : (
                <p key={i}>
                  {v} <b>{times[i + 1]}</b>
                </p>
              ),
            )}
            <p>
              Total {live ? row.data : sample.summary || row.data}{" "}
              <b>{duration}</b>
            </p>
          </>
        ) : row.retry ? (
          <ol>
            <li>
              <b>429</b> Too Many Requests – retry after 2s
              <small>+1m 27s · took 320ms · waited 2.1s</small>
            </li>
            <li>
              <b>200</b> Went through<small>+1m 29s · took 7.6s</small>
            </li>
          </ol>
        ) : (
          <p>No retries – it went through on the first try.</p>
        )}
      </div>
    </aside>
  );
}
export function ToolCalls() {
  const [tab, select] = useState(0);
  const t = useRunClock(49100, 80, false),
    now = Math.min(134.2, 58.2 + t * 1.55),
    live = now < 134.2;
  const [filter, pick] = useState(0),
    [search, query] = useState(""),
    [sort, order] = useState([5, 1]),
    [range, slide] = useState(null),
    [opened, show] = useState(-1),
    [hot, highlight] = useState(0);
  const drag = useRef(null),
    body = useRef(null),
    refs = useRef([]);
  const pending = starts.findIndex((start) => start > now);
  const all = calls
    .slice(0, pending < 0 ? calls.length : pending)
    .map((r, i) => callRecord(r, i, now));
  const test = (r, i) => [true, r.llm, !r.llm, r.fail, r.retry][i];
  const sortKey = (x) =>
    [
      0,
      x.name,
      x.agent,
      (parseFloat(x.data) || 0) * (/K/.test(x.data) ? 1000 : 1),
      x.taken,
      x.start,
    ][sort[0]];
  const rows = all
    .filter(
      (r) =>
        test(r, filter) &&
        (r.name + " " + r.detail + " " + r.agent)
          .toLowerCase()
          .includes(search.trim().toLowerCase()) &&
        (!range || (r.start <= range[1] && r.start + r.taken >= range[0])),
    )
    .sort((a, b) => {
      let x = sortKey(a),
        y = sortKey(b);
      return sort[1] * (typeof x === "number" ? x - y : x.localeCompare(y));
    });
  const selected = rows.find((r) => r.id === opened);
  const tokens = rows.reduce((s, x) => {
    if (!x.llm) return s;
    const usage = callDetails[x.id].body?.usage;
    return (
      s +
      (usage
        ? usage.input_tokens +
          usage.output_tokens * Math.min(1, x.taken / x.length)
        : parseFloat(x.data) * 1000)
    );
  }, 0);
  const total = +(tokens / 1000).toFixed(1);
  const [period, tick] =
    now < 83 ? [90, 15] : now < 110 ? [120, 20] : [150, 30];
  const low = range ? range[0] : live ? Math.max(0, now - 33.5) : 0,
    high = range ? range[1] : live ? low + 36 : period;
  const rangeText = range ? secName(range[0]) + " – " + secName(range[1]) : "";
  function clear() {
    slide(null);
    show(-1);
  }
  function move(i) {
    const row = rows[i];
    if (row) {
      refs.current[row.id]?.focus({ preventScroll: true });
      body.current.scrollTop = Math.max(0, i * 28 - 150);
      if (selected) show(row.id);
    }
  }
  function close() {
    show(-1);
    refs.current[opened]?.focus({ preventScroll: true });
  }
  function timelineKeys(e) {
    if (e.key === "Escape") {
      clear();
      return;
    }
    const step = e.key === "ArrowLeft" ? -2 : e.key === "ArrowRight" ? 2 : 0;
    if (!step) return;
    e.preventDefault();
    if (!range) return slide([0, 18]);
    let [l, h] = range;
    if (e.shiftKey) slide([l, Math.max(l + 2, Math.min(period, h + step))]);
    else if (l + step >= 0 && h + step <= period) slide([l + step, h + step]);
  }
  const pos = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return Math.max(
      0,
      Math.min(
        period,
        Math.round(((e.clientX - rect.left) * period) / rect.width),
      ),
    );
  };
  useLayoutEffect(() => {
    if (body.current && !selected)
      body.current.scrollTop =
        live && sort[0] === 5 && sort[1] === 1 ? body.current.scrollHeight : 0;
  }, [all.length, sort, search, filter, range]);
  return (
    <div
      className="isDesk fw fw169"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          if (selected) close();
          else if (search) query("");
          else clear();
        }
      }}
    >
      <section className="fwCard fwNetwork">
        <header>
          <div role="radiogroup" aria-label="Show">
            {["All", "LLM", "Tools", "Errors", "Retries"].map((s, i) => (
              <button
                key={i}
                role="radio"
                aria-checked={filter === i}
                tabIndex={i === filter ? 0 : -1}
                style={{ width: [53.13, 55.31, 69.45, 65.59, 70.8][i] }}
                onClick={() => {
                  pick(i);
                  show(-1);
                }}
                onKeyDown={(e) => {
                  const n =
                    e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
                  if (n) {
                    e.preventDefault();
                    let j = (i + 5 + n) % 5;
                    pick(j);
                    show(-1);
                    e.currentTarget.parentElement.children[j].focus();
                  }
                }}
              >
                {s} <span>{all.filter((r) => test(r, i)).length}</span>
              </button>
            ))}
          </div>
          <label>
            <input
              aria-label="Filter calls by name or agent"
              placeholder="Filter calls"
              value={search}
              onChange={(e) => {
                query(e.target.value);
                show(-1);
              }}
            />
          </label>
        </header>
        <div
          role="group"
          aria-label={
            range
              ? "Time range " +
                secName(range[0]) +
                " to " +
                secName(range[1]) +
                " – arrows move it, Shift arrows resize it, Escape clears it"
              : "Timeline – drag to pick a time range, or press an arrow key"
          }
          tabIndex={0}
          className="fwTimeline"
          onKeyDown={timelineKeys}
          onPointerDown={(e) => {
            drag.current = pos(e);
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (drag.current === null) return;
            const a = drag.current,
              b = pos(e);
            if (Math.abs(a - b) > 1) slide([Math.min(a, b), Math.max(a, b)]);
          }}
          onPointerUp={() => (drag.current = null)}
          onPointerCancel={() => (drag.current = null)}
        >
          {Array.from({ length: period / tick - 1 }, (_, i) => (
            <span
              key={i}
              style={{ left: (((i + 1) * tick) / period) * 100 + "%" }}
            >
              {secName((i + 1) * tick)}
            </span>
          ))}
          {all.map((x) => (
            <i
              key={x.id}
              style={{
                left: (x.start / period) * 100 + "%",
                top:
                  19 +
                  ([3, 8, 11, 24].includes(x.id) ? 7 : x.id === 6 ? 14 : 0),
                width: (x.taken / period) * 100 + "%",
                background: x.fail ? "#eb7759" : x.llm ? "#b1b2ef" : "#96cde0",
              }}
            />
          ))}
          <div
            style={{
              left: (low / period) * 100 + "%",
              width: ((high - low) / period) * 100 + "%",
            }}
          />
          {live && <u style={{ left: (now / period) * 100 + "%" }} />}
        </div>
        {range && (
          <div className="fwRange">
            {rangeText} <button onClick={clear}>Clear</button>
          </div>
        )}
        <div role="treegrid" aria-label="Ship v2.4 – tool calls">
          <div role="row" className="fwHead">
            {["Status", "Name", "Agent", "Size", "Time", "Waterfall"].map(
              (n, i) => (
                <div
                  key={n}
                  role="columnheader"
                  aria-label={i ? undefined : n}
                  aria-sort={
                    sort[0] === i
                      ? sort[1] < 0
                        ? "descending"
                        : "ascending"
                      : undefined
                  }
                >
                  {i === 0 ? null : i === 2 ? (
                    n
                  ) : (
                    <button
                      style={{ width: [0, 56.61, 0, 47.34, 51.56, 74.28][i] }}
                      onClick={() =>
                        order([
                          i,
                          sort[0] === i
                            ? -sort[1]
                            : i === 5 || i === 1
                              ? 1
                              : -1,
                        ])
                      }
                    >
                      {n}
                      <i data-sort={sort[0] === i ? sort[1] : null} />
                    </button>
                  )}
                </div>
              ),
            )}
          </div>
          <div ref={body} role="rowgroup">
            {rows.map((row, i) => {
              const {
                id,
                name,
                label,
                agent,
                detail,
                data,
                duration,
                live,
                fail,
                retry,
                code,
              } = row;
              const start = Math.max(row.start, low),
                end = Math.min(row.start + row.taken, high);
              return (
                <div
                  key={id}
                  ref={(el) => (refs.current[id] = el)}
                  role="row"
                  tabIndex={
                    id === hot || (i === 0 && !rows.some((x) => x.id === hot))
                      ? 0
                      : -1
                  }
                  aria-label={label}
                  aria-selected={selected?.id === id}
                  onFocus={() => highlight(id)}
                  onClick={(e) => {
                    e.currentTarget.focus({ preventScroll: true });
                    show(opened === id ? -1 : id);
                  }}
                  onKeyDown={(e) => {
                    const next = {
                      ArrowUp: i - 1,
                      ArrowDown: i + 1,
                      End: rows.length - 1,
                      Home: 0,
                    }[e.key];
                    if (next != null) {
                      e.preventDefault();
                      move(next);
                    }
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      show(opened === id ? -1 : id);
                    }
                  }}
                >
                  <div role="gridcell">
                    <i
                      style={{
                        background: live
                          ? "#498fff"
                          : fail
                            ? "#fe503e"
                            : "#ccc",
                      }}
                    />
                  </div>
                  <div role="gridcell">
                    <i data-icon={name.split(".")[0]} />
                    {name} <small>{detail}</small>
                    {fail && <em>{code}</em>}
                    {retry && <em>×2</em>}
                  </div>
                  <div role="gridcell">
                    <i
                      style={{
                        color: {
                          Planner: "#3c85f8",
                          Coder: "#00b797",
                          Writer: "#f56aba",
                          Researcher: "#ad57ff",
                          "Test Runner": "#ff9334",
                        }[agent],
                      }}
                    />
                    {agent}
                  </div>
                  <div role="gridcell">{data}</div>
                  <div role="gridcell">{duration}</div>
                  <div role="gridcell">
                    {end > start && (
                      <i
                        style={{
                          left: ((start - low) / (high - low)) * 100 + "%",
                          width: ((end - start) / (high - low)) * 100 + "%",
                          background: fail
                            ? "#ff503d22"
                            : row.llm
                              ? "#aaaaff36"
                              : "#79c5ee34",
                        }}
                        data-live={live}
                      />
                    )}
                  </div>
                </div>
              );
            })}
            {!rows.length && <div className="fwEmpty">No calls match</div>}
          </div>
        </div>
        {selected && (
          <CallDetail row={selected} close={close} tab={tab} select={select} />
        )}
        <footer>
          {rows.length}
          {rows.length !== all.length ? "/" + all.length : ""} calls{" "}
          <span>{rows.filter((x) => x.fail).length} failed</span>{" "}
          <span>{total ? total + "K" : 0} tokens</span> {seconds(now)}{" "}
          {live && <span className="fwLive">Live</span>}
        </footer>
      </section>
    </div>
  );
}
