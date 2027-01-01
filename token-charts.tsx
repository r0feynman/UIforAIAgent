import React, { useEffect, useId, useRef, useState } from "react";

// Thousands of tokens. Each row divides one source or outcome between three models.
const matrix = [
  [9, 3, 2],
  [4.2, 1.2, 0.6],
  [11, 0, 4],
  [104, 46, 32],
  [62, 0, 34],
  [14, 8, 0],
  [159, 31.2, 56.6],
  [33.2, 18, 6],
  [12, 9, 10],
];
const rates = [0.006, 0.005, 0.0006];
const names = [
  "System prompt",
  "You",
  "Agent turns",
  "Tool results",
  "Files",
  "Memory",
  "Claude Sonnet 5.5",
  "GPT-5.5",
  "Gemini 3 Flash",
  "Answer delivered",
  "Retried",
  "Cancelled",
];
const colors = [
  "#b680ff",
  "#ff6298",
  "#3398ff",
  "#4dcaba",
  "#ffbe30",
  "#48bdff",
  "#e98256",
  "#333",
  "#4774ff",
  "#78d49d",
  "#ff9c48",
  "#ff6262",
];
const symbols = ["⚙", "◉", "⠚", "⚿", "▧", "♧", "✳", "◎", "✦", "✓", "↻", "×"];
const compact = (n) =>
  n >= 100
    ? Math.round(n) + "K"
    : n >= 1
      ? n.toFixed(1) + "K"
      : String(Math.round(n * 1000));
const money = (n) => "$" + n.toFixed(2);
const sum = (ns) => ns.reduce((a, b) => a + b, 0);
const limits = (v, a, b) => Math.max(a, Math.min(b, v));
// Sampled allocations at key points in the run. Totals and unit costs are derived from each model's share.
const checkpoints = [
  [0, matrix.map(() => [0, 0, 0])],
  [
    1,
    [
      [7.3, 0, 0],
      [4, 0, 0],
      [0, 0, 0],
      [0, 0, 0],
      [0, 0, 0],
      [2.4, 0, 0],
    ],
  ],
  [
    2,
    [
      [9, 0, 0],
      [4.2, 0, 0],
      [0, 0, 0],
      [2.7, 0, 0],
      [8.9, 0, 0],
      [6.2, 0, 0],
    ],
  ],
  [
    3,
    [
      [9, 2.5, 0],
      [4.2, 1.2, 0],
      [0.921, 0, 0],
      [13.8, 0, 0],
      [17.9, 0, 0],
      [9.2, 1.1, 0],
    ],
  ],
  [
    4,
    [
      [9, 3, 0.2],
      [4.2, 1.2, 0.1],
      [2, 0, 0],
      [24.2, 3.3, 0.1],
      [26.2, 0, 0],
      [11.5, 3.7, 0],
      [0, 0, 0],
      [5.1, 0, 0],
    ],
  ],
  [
    5,
    [
      matrix[0],
      matrix[1],
      [3, 0, 0],
      [34, 9.9, 1],
      [33.5, 0, 5.1],
      [13.1, 5.7, 0],
      [0, 0, 0],
      [11.6, 2.4, 0],
    ],
  ],
  [
    7,
    [
      matrix[0],
      matrix[1],
      [4.9, 0, 0.4],
      [51.6, 21.4, 11.8],
      [45.7, 0, 19.1],
      [14, 7.8, 0],
      [8.2, 0, 0],
      [22, 9.1, 1.1],
    ],
  ],
  [
    8,
    [
      matrix[0],
      matrix[1],
      [5.8, 0, 1.1],
      [59.5, 26.3, 16.2],
      [50.5, 0, 24.4],
      matrix[5],
      [27.6, 0, 2.8],
      [26, 11.7, 3.2],
    ],
  ],
  [
    11,
    [
      matrix[0],
      matrix[1],
      [7.9, 0, 3],
      [79.3, 37.7, 26],
      [60, 0, 33.3],
      matrix[5],
      [77.9, 10.3, 26.8],
      [32.7, 16.9, 6],
    ],
  ],
  [
    13,
    [
      matrix[0],
      matrix[1],
      [9, 0, 3.7],
      [89.2, 42.7, 30.1],
      matrix[4],
      matrix[5],
      [105, 17.9, 38.1],
      matrix[7],
    ],
  ],
  [
    16,
    [
      matrix[0],
      matrix[1],
      [10.2, 0, 4],
      [99.4, 45.9, 31.7],
      matrix[4],
      matrix[5],
      [135, 26.1, 50.9],
      matrix[7],
      [10.4, 5.6, 2.8],
    ],
  ],
  [
    19,
    [
      matrix[0],
      matrix[1],
      [10.9, 0, 4],
      matrix[3],
      matrix[4],
      matrix[5],
      [153, 30.4, 56.6],
      matrix[7],
      [12, 9, 9.9],
    ],
  ],
  [22, matrix],
];
function allocations(t) {
  const k = checkpoints.findIndex(([at]) => t < at);
  if (k < 0) return matrix;
  const [from, a] = checkpoints[k - 1],
    [to, b] = checkpoints[k];
  return matrix.map((row, i) =>
    row.map((_, j) => {
      const start = a[i]?.[j] || 0,
        end = b[i]?.[j] || 0;
      return start + ((end - start) * (t - from)) / (to - from);
    }),
  );
}
const navigate = [
  [0, 6, 0, 1],
  [1, 6, 0, 2],
  [2, 7, 1, 3],
  [3, 7, 2, 4],
  [4, 8, 3, 5],
  [5, 8, 4, 5],
  [1, 9, 6, 7],
  [2, 10, 6, 8],
  [4, 11, 7, 8],
  [6, 9, 9, 10],
  [7, 10, 9, 11],
  [8, 11, 10, 11],
];
export function TokenFlow() {
  const [time, seek] = useState(0),
    [cost, price] = useState(false),
    [active, select] = useState(-1),
    [over, mark] = useState(-1);
  const refs = useRef([]);
  const halted = useRef(false);
  useEffect(() => {
    let value = 0,
      then = performance.now();
    const timer = setInterval(() => {
      let now = performance.now();
      if (!halted.current) {
        value = (value + (now - then) / 1000) % 28;
        seek(value);
      }
      then = now;
    }, 65);
    return () => clearInterval(timer);
  }, []);
  const detail = active < 0 ? over : active;
  const links = allocations(Math.floor(time + 0.32));
  // Display the transition continuously while the accessible node values update once per second.
  const visible = allocations(Math.max(0, time - 0.82));
  const shownTotal = sum(visible.slice(0, 6).map(sum));
  const shownCost = sum(
    visible.slice(0, 6).map((row) => sum(row.map((v, j) => v * rates[j]))),
  );
  const totals = links.map((row) => sum(row)),
    expense = links.map((row) => sum(row.map((n, j) => n * rates[j])));
  const models = rates.map((_, j) =>
    sum(links.slice(0, 6).map((row) => row[j])),
  );
  const total = sum(models),
    dollars = sum(expense.slice(0, 6));
  const values = [...totals.slice(0, 6), ...models, ...totals.slice(6)];
  const costs = [
    ...expense.slice(0, 6),
    ...models.map((v, j) => v * rates[j]),
    ...expense.slice(6),
  ];
  const pct = (i) =>
    Math.round(
      100 * (cost ? costs[i] / (dollars || 1) : values[i] / (total || 1)),
    );
  const points = names.map((_, i) => {
    const middle = i >= 6 && i < 9;
    return {
      left: i < 6 ? 0 : middle ? 268 : 560,
      top:
        i < 6 ? 12 + i * 72 : middle ? 108 + (i - 6) * 80 : 120 + (i - 9) * 72,
      width: middle ? 188 : 164,
      height: middle ? 72 : 64,
    };
  });
  const path = (i, j, amount) => {
    if (!amount) return null;
    const a = points[i],
      b = points[j],
      start = a.left + a.width,
      end = b.left,
      mid = (start + end) / 2;
    const size = Math.max(0.8, Math.min(49, amount * 0.29));
    const y = a.top + a.height / 2 + (j - 7) * (i < 6 ? 2 : 4),
      z = b.top + b.height / 2 + (i < 6 ? (i - 2.5) * 5 : (i - 7) * 8);
    return (
      <path
        key={i + "-" + j}
        d={
          "M" +
          start +
          " " +
          y +
          " C" +
          mid +
          " " +
          y +
          " " +
          mid +
          " " +
          z +
          " " +
          end +
          " " +
          z
        }
        stroke={colors[i < 6 ? i : j]}
        strokeWidth={size}
        opacity={detail < 0 || detail === i || detail === j ? 0.53 : 0.1}
      />
    );
  };
  const adjacent = (i) =>
    i < 6 || i >= 9
      ? links[i < 6 ? i : i - 3].map((n, j) => [j + 6, n])
      : links.slice(6).map((r, j) => [9 + j, r[i - 6]]);
  const label = (i) => {
    const parts = adjacent(i)
      .filter(([, n]) => n > 0)
      .map(([to, n]) => names[to] + " " + compact(n));
    return (
      names[i] +
      ", " +
      compact(values[i]) +
      " tokens, " +
      (costs[i] ? money(costs[i]) : "$0") +
      ", " +
      pct(i) +
      "% of all" +
      (i >= 6 && i < 9
        ? ", $" + rates[i - 6].toFixed(4) + " per 1K tokens"
        : "") +
      (parts.length
        ? " – " + (i >= 9 ? "from " : "to ") + parts.join(", ")
        : "")
    );
  };
  const show = (i) => {
    select(i);
    halted.current = i >= 0;
  };
  function press(e, i) {
    const next = { ArrowLeft: 0, ArrowRight: 1, ArrowUp: 2, ArrowDown: 3 }[
      e.key
    ];
    const dest =
      e.key === "Home" ? 0 : e.key === "End" ? 11 : navigate[i][next];
    if (dest !== undefined) {
      e.preventDefault();
      e.stopPropagation();
      refs.current[dest]?.focus({ preventScroll: true });
    }
  }
  return (
    <div
      className="tkFlow"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          show(-1);
          mark(-1);
        }
      }}
      onPointerDown={(e) => {
        if (!e.target.closest("button,[role=dialog]")) show(-1);
      }}
    >
      <header>
        <span>⠚</span>Answer a refund question
        <div role="radiogroup" aria-label="Show">
          {["Tokens", "Cost in dollars"].map((s, i) => (
            <button
              key={s}
              role="radio"
              aria-label={s}
              tabIndex={cost === !!i ? 0 : -1}
              aria-checked={cost === !!i}
              onClick={() => price(!!i)}
              onKeyDown={(e) => {
                if (!e.key.startsWith("Arrow")) return;
                e.preventDefault();
                e.stopPropagation();
                price(!i);
                e.currentTarget.parentElement.children[1 - i].focus();
              }}
            >
              {i ? "$" : s}
            </button>
          ))}
        </div>
      </header>
      <div className="tkAmount">
        <b>
          {cost
            ? money(shownCost)
            : Math.round(shownTotal) + (shownTotal ? "K" : "")}
        </b>
        {cost ? "" : "tokens"} │ 
        {cost ? compact(shownTotal) + " tokens" : money(shownCost)}
        <span data-end={time > 23}>
          {time > 23 ? "−12% vs last run" : "Last run 381K"}
        </span>
      </div>
      <div
        className="tkGraph"
        role="group"
        aria-label="Answer a refund question: sources, models and outcomes"
      >
        <svg width="724" height="449" aria-hidden="true" fill="none">
          {links.map((r, i) =>
            r.map((n, j) =>
              i < 6 ? path(i, 6 + j, n) : path(6 + j, i + 3, n),
            ),
          )}
        </svg>
        {names.map((name, i) => {
          const model = i >= 6 && i < 9;
          return (
            <button
              key={name}
              ref={(e) => (refs.current[i] = e)}
              style={{ ...points[i], "--accent": colors[i] }}
              aria-label={label(i)}
              aria-expanded={active === i}
              data-dim={detail >= 0 && detail !== i}
              onPointerMove={() => mark(i)}
              onPointerLeave={() => mark(-1)}
              onClick={() => {
                show(active === i ? -1 : i);
                mark(-1);
              }}
              onKeyDown={(e) => press(e, i)}
            >
              <i>{symbols[i]}</i>
              <div>{name}</div>
              <small>
                {cost ? money(costs[i]) : compact(values[i])}{" "}
                {i === 3 ? (
                  <span>◧ ◎ ▨ +6</span>
                ) : (
                  <span>
                    │ {cost ? compact(values[i]) + " tokens" : money(costs[i])}
                  </span>
                )}
              </small>
              <footer>
                <span>
                  <i style={{ width: pct(i) + "%" }} />
                </span>
                {model
                  ? "$" + rates[i - 6].toFixed(4) + " / 1K"
                  : pct(i) + "% of all"}
              </footer>
            </button>
          );
        })}
        {detail >= 0 && (
          <aside
            role="dialog"
            aria-label={names[detail] + " details"}
            style={{
              left: detail < 6 ? 176 : detail < 9 ? 468 : 292,
              top: limits(points[detail].top - 8, 0, 239),
            }}
          >
            <strong>
              <i style={{ color: colors[detail] }}>{symbols[detail]}</i> 
              {names[detail]}
            </strong>
            <section>
              {["TOKENS", "COST", "SHARE"].map((s, k) => (
                <div key={s}>
                  {s}
                  <b>
                    {
                      [
                        compact(values[detail]),
                        money(costs[detail]),
                        pct(detail) + "%",
                      ][k]
                    }
                  </b>
                </div>
              ))}
            </section>
            <small>{detail >= 9 ? "FROM" : "TO"}</small>
            {adjacent(detail).map(([j, n]) => (
              <div key={j}>
                <i style={{ color: colors[j] }}>{symbols[j]}</i>
                {names[j]}
                <span>{compact(n)}</span>
              </div>
            ))}
          </aside>
        )}
      </div>
    </div>
  );
}
const samples = [
  1.6, 1.6, 1.6, 1.6, 1.7, 1.7, 1.7, 1.8, 1.8, 1.8, 1.9, 1.9, 1.9, 2, 2, 2, 2.1,
  2.1, 2.1, 2.2, 2.2, 2.3, 2.3, 2.4, 2.4, 2.5, 2.5, 2.6, 2.6, 2.7, 2.8, 2.9, 3,
  3.1, 3.2, 3.5, 3.9, 4.1, 4.4, 5.2, 6.1, 7.4, 7.9, 8.4, 8.5, 9, 9, 9.4, 9.5,
  9.7, 9.7, 9.8,
];
const intervals = [
  [7.8, 8.1, 7.6, 8.3],
  [8, 8.6, 7.6, 8.9],
  [8.1, 9, 7.7, 9.5],
  [8.3, 9.4, 7.6, 10],
  [8.4, 9.8, 7.7, 10.8],
  [8.5, 10.2, 7.5, 11],
  [8.6, 10.5, 7.6, 11.7],
  [8.5, 10.7, 7.3, 11.9],
  [8.5, 11.1, 7.3, 12.6],
  [8.4, 11.1, 6.8, 12.5],
];
const months = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
function week(j) {
  const d = new Date(2026, 0, 5 + j * 7);
  return "Week of " + months[d.getMonth()] + " " + d.getDate();
}
export function TokenForecast() {
  const [year, setYear] = useState(false),
    [active, read] = useState(-1),
    [badge, mark] = useState(-1);
  const id = useId(),
    first = year ? 0 : 26;
  const x = (i) => 44 + (486 * (i - first)) / (51 - first),
    y = (n) => 282 - (n * 248) / 14;
  const line = (a, b) =>
    samples
      .map((n, i) => (i >= a && i <= b ? x(i) + "," + y(n) : ""))
      .join(" ")
      .trim();
  const area = (j) =>
    [
      x(41) + "," + y(7.4),
      ...intervals.map((v, i) => x(i + 42) + "," + y(v[j])),
      ...intervals.map((v, i) => x(i + 42) + "," + y(v[j + 1])).reverse(),
    ].join(" ");
  const hint =
    active < 0
      ? ""
      : week(active) +
        ": " +
        samples[active] +
        "M tokens" +
        (active <= 41
          ? ""
          : " forecast, likely " +
            intervals[active - 42][0] +
            "M–" +
            intervals[active - 42][1] +
            "M, possible " +
            intervals[active - 42][2] +
            "M–" +
            intervals[active - 42][3] +
            "M");
  const markers = [32, 37];
  return (
    <div
      className="tkForecast"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          read(-1);
          mark(-1);
        }
        if (e.key.startsWith("Arrow")) e.stopPropagation();
      }}
    >
      <header>
        Agent Token Forecast 2026
        <div role="group" aria-label="Period">
          {[6, 12].map((n, k) => (
            <button
              key={n}
              aria-pressed={year === !!k}
              onClick={() => {
                setYear(!!k);
                read(-1);
              }}
            >
              {n} months
            </button>
          ))}
        </div>
      </header>
      <div
        className="tkPlot"
        role="group"
        aria-label="Agent Token Forecast 2026 – chart. Arrows read the weeks"
        tabIndex={0}
        onFocus={(e) => {
          if (e.target === e.currentTarget) read(41);
        }}
        onBlur={() => read(-1)}
        onPointerMove={(e) => {
          if (e.target.closest("button")) return;
          const b = e.currentTarget.getBoundingClientRect();
          read(
            limits(
              Math.round(
                first +
                  ((((e.clientX - b.x) * 536) / b.width - 44) * (51 - first)) /
                    486,
              ),
              first,
              51,
            ),
          );
        }}
        onPointerLeave={() => read(-1)}
        onKeyDown={(e) => {
          if (e.target !== e.currentTarget) return;
          const current = active < 0 ? 41 : active;
          const next = {
            ArrowLeft: current - 1,
            ArrowRight: current + 1,
            Home: first,
            End: 51,
          }[e.key];
          if (next !== undefined) {
            e.preventDefault();
            e.stopPropagation();
            read(limits(next, first, 51));
          }
        }}
      >
        <svg width="536" height="308" aria-hidden="true">
          <defs>
            <linearGradient id={id + "p"}>
              <stop stopColor="#b3aecf" stopOpacity=".5" />
              <stop offset="1" stopColor="#524884" />
            </linearGradient>
            <pattern
              id={id + "g"}
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(-45)"
            >
              <rect width="10" height="7" fill="#9f82ff" opacity=".13" />
            </pattern>
          </defs>
          {Array.from({ length: 8 }, (_, i) => (
            <g key={i}>
              <path stroke="#ededed" d={"M44 " + y(i * 2) + "H530"} />
              <text x={34} y={y(i * 2) + 4} textAnchor="end">
                {i ? i * 2 + "M" : "0"}
              </text>
            </g>
          ))}
          {markers.concat(41).map((i) => (
            <path key={i} stroke="#c5b6ff" d={"M" + x(i) + " 30V282"} />
          ))}
          {months.map((s, i) => {
            const j = samples.findIndex((_, k) => week(k).includes(s));
            return (
              j >= first && (
                <text key={i} textAnchor="middle" x={x(j)} y="301">
                  {s}
                </text>
              )
            );
          })}
          <g key={first} className="tkGrow">
            <polygon
              points={
                x(first) + ",282 " + line(first, 41) + " " + x(41) + ",282"
              }
              fill={"url(#" + id + "g)"}
            />
            <polyline
              fill="none"
              stroke={"url(#" + id + "p)"}
              strokeWidth="1.8"
              points={line(first, 37)}
            />
            <polyline
              fill="none"
              stroke="#ff007e"
              strokeWidth="1.8"
              points={line(37, 41)}
            />
            <polygon points={area(2)} fill="#ec84ba" opacity=".1" />
            <polygon points={area(0)} fill="#9470fa" opacity=".17" />
            <polyline
              fill="none"
              stroke="#7158ea"
              strokeDasharray="4 3"
              strokeWidth="1.5"
              points={line(41, 51)}
            />
            {[38, 39, 40, 41].map((i) => (
              <circle
                key={i}
                cx={x(i)}
                cy={y(samples[i])}
                stroke={i === 41 ? "white" : "#ff007e"}
                strokeWidth="1.5"
                fill={i === 41 ? "#ff007e" : "white"}
                r={i === 41 ? 4 : 2.2}
              />
            ))}
          </g>
          <path
            stroke="#44386f"
            fill="white"
            d={"M" + (x(41) - 4) + " 19h8l-4 6Z"}
          />
          {active >= first && (
            <>
              <path
                d={"M" + x(active) + " 34V282"}
                stroke="#888"
                strokeDasharray="2 3"
              />
              <circle
                cx={x(active)}
                cy={y(samples[active])}
                r="4"
                fill="white"
                stroke="#7051ed"
                strokeWidth="2"
              />
            </>
          )}
        </svg>
        {markers.map((j, k) => (
          <button
            key={j}
            aria-label={
              (k ? "Codex" : "Claude") +
              " added, " +
              week(j) +
              ", +" +
              (k ? 80 : 151) +
              "% since"
            }
            style={{ left: x(j) - 12, top: 6, color: k ? "#222" : "#ed7854" }}
            onPointerEnter={() => {
              read(-1);
              mark(k);
            }}
            onPointerLeave={() => mark(-1)}
            onFocus={() => mark(k)}
            onBlur={() => mark(-1)}
            onClick={() => mark(k)}
          >
            {k ? "◎" : "✳"}
          </button>
        ))}
        {badge >= 0 && (
          <div
            className="tkPopup"
            style={{ left: x(markers[badge]) - 78, top: 36 }}
          >
            {badge ? "Codex" : "Claude"} added
            <br />
            {week(markers[badge])}
            <br />+{badge ? 80 : 151}% since
          </div>
        )}
        {active >= first && (
          <div
            className="tkPopup"
            style={{
              left: x(active) > 320 ? x(active) - 178 : x(active) + 12,
              top: limits(y(samples[active]) - 65, 32, 189),
            }}
            aria-hidden="true"
          >
            {week(active)}
            <b>
              {samples[active]}M {active > 41 ? "forecast" : "tokens"}
            </b>
            {active > 41 &&
              ["Likely", "Possible"].map((s, i) => (
                <small key={s}>
                  {s}
                  <span>
                    {intervals[active - 42][i * 2]}M –{" "}
                    {intervals[active - 42][i * 2 + 1]}M
                  </span>
                </small>
              ))}
          </div>
        )}
      </div>
      <footer>
        {["Used this week", "Forecast by year end", "Since Codex added"].map(
          (s, i) => (
            <section key={s}>
              {s}
              <div>
                <b>{["7.4M", "9.8M", "+80%"][i]}</b>
                {i !== 2 && " tokens"}
                {i === 1 && <span>+32%</span>}
              </div>
            </section>
          ),
        )}
      </footer>
      <span className="tkAnnounce" aria-live="polite">
        {hint}
      </span>
    </div>
  );
}
