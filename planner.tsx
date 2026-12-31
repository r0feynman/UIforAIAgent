import React, { useRef, useEffect, useState } from "react";
import { files } from "./repo-files";
function useClock(seconds: number) {
  const [t, T] = useState(0);
  useEffect(() => {
    let start = performance.now();
    let h = setInterval(
      () => T(((performance.now() - start) / 1000) % seconds),
      100,
    );
    return () => clearInterval(h);
  }, [seconds]);
  return t;
}
const clip = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const agents = ["Auth agent", "UI agent", "Test agent"],
  hues = ["#ac53ff", "#35a4f4", "#32bd78"];
const waves = [
  [5],
  [11, 2],
  [13, 10, 16],
  [12, 17],
  [4, 6, 18],
  [9],
  [19, 3, 21],
  [15, 22],
];
const edits = {
  2: [1, 19, 7],
  3: [1, 31, 11],
  4: [0, 22, 4],
  5: [1, 36, 14],
  6: [1, 15, 5],
  9: [1, 24, 2],
  10: [1, 12, 0],
  11: [0, 64, 12],
  12: [0, 49, 12],
  13: [0, 28, 6],
  15: [0, 14, 2],
  16: [2, 58, 3],
  17: [2, 44, 0],
  18: [2, 37, 8],
  19: [0, 18, 2],
  21: [2, 2, 1],
  22: [2, 12, 1],
};
function Repo() {
  const time = useClock(13.5),
    phase = [1, 2.1, 3.1, 4.85, 6.45, 7.9, 9.5].filter((t) => time >= t).length;
  const [agent, A] = useState(-1),
    [hover, H] = useState(-1),
    [focus, F] = useState(-1),
    [pin, P] = useState(-1),
    [idx, I] = useState(0),
    refs = useRef([]),
    active = pin >= 0 ? pin : hover >= 0 ? hover : focus;
  const status = files.map(([path, lines, x, y, w, h], j) => {
    const stage = waves.findIndex((r) => r.includes(j)),
      changed = stage !== -1 && stage < phase,
      editing = phase === stage,
      reading = ({ 1: { 11: 2 }, 5: { 5: 2, 14: 0 }, 7: { 7: 1 } }[phase] ||
        {})[j];
    const [owner, plus, minus] = edits[j] ?? [],
      owners = changed || editing ? [owner, ...(j === 12 ? [1] : [])] : [];
    const conflict = j === 12 && editing;
    const diff = "+" + plus + " −" + minus;
    const summary = [
      path,
      lines + " lines",
      editing
        ? conflict
          ? "conflict, Auth agent and UI agent editing"
          : agents[owner] + " editing"
        : "",
      reading != null ? agents[reading] + " reading" : "",
      changed
        ? "changed by " + owners.map((i) => agents[i]).join(", ") + ", " + diff
        : "",
    ]
      .filter(Boolean)
      .join(", ");
    return {
      path,
      lines,
      x,
      y,
      w,
      h,
      changed,
      editing,
      reading,
      conflict,
      diff,
      owner,
      owners,
      summary,
    };
  });
  const selected = status[active];
  function key(e, j) {
    let k = e.key;
    if (k === "Enter" || k === " ") {
      e.preventDefault();
      P(pin === j ? -1 : j);
      return;
    }
    let [, , x, y, w, h] = files[j],
      dx = Number(k === "ArrowRight") - Number(k === "ArrowLeft"),
      dy = Number(k === "ArrowDown") - Number(k === "ArrowUp");
    if (!dx && !dy && k !== "Home" && k !== "End") return;
    e.preventDefault();
    let d = Infinity,
      next = j;
    files.forEach(([, , a, b, c, l], i) => {
      let X = a + c / 2 - x - w / 2,
        Y = b + l / 2 - y - h / 2,
        v = X * dx + Y * dy,
        off = Math.abs(X * dy - Y * dx);
      if (
        v > 0 &&
        (dx ? Math.abs(X) > w / 2 : Math.abs(Y) > h / 2) &&
        v + 2 * off < d
      ) {
        d = v + 2 * off;
        next = i;
      }
    });
    refs.current[k === "Home" ? 0 : k === "End" ? 22 : next]?.focus();
  }
  return (
    <section
      className="plRepo"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          P(-1);
          A(-1);
          F(-1);
          H(-1);
        }
      }}
    >
      <header>
        <b>▱　acme/web</b>
        <small>⑂  feat/token-refresh</small>
        <span>
          <b>{status.filter((x) => x.changed || x.editing).length}</b> of 23
          files changed
        </span>
      </header>
      <div role="group" aria-label="Agents" className="plAgents">
        {agents.map((label, j) => (
          <button
            key={j}
            aria-label={
              label +
              " " +
              status.filter((x) => x.owners.includes(j) || x.reading === j)
                .length
            }
            aria-pressed={agent === j}
            onClick={() => {
              A(j === agent ? -1 : j);
              P(-1);
            }}
            style={{
              width: [119.84, 104.95, 117.28][j],
              opacity: agent === -1 || agent === j ? 1 : 0.45,
              boxShadow: "0 0 0 1px " + (agent === j ? hues[j] : "#8882"),
            }}
          >
            <span aria-hidden style={{ color: hues[j] }}>
              ⠿
            </span>
            {label}
            <small>
              {
                status.filter((x) => x.owners.includes(j) || x.reading === j)
                  .length
              }
            </small>
          </button>
        ))}
      </div>
      <div className="plTree plBox" role="group">
        {["src/app", "src/components", "src/lib", "tests", "docs", "/"].map(
          (s, j) => (
            <div
              key={s}
              style={{
                position: "absolute",
                left: [11, 11, 346, 551, 551, 648][j],
                top: [5, 176, 5, 5, 201, 201][j],
                fontSize: 11,
                color: "#999",
              }}
            >
              {s}
            </div>
          ),
        )}
        {status.map(
          (
            {
              path,
              summary,
              lines,
              x,
              y,
              w,
              h,
              owner,
              owners,
              changed,
              editing,
              reading,
              conflict,
            },
            j,
          ) => {
            const color = conflict ? "#f47b28" : hues[owner] || "#888",
              tone = changed || editing;
            return (
              <div
                key={path}
                role="img"
                aria-label={summary}
                ref={(el) => (refs.current[j] = el)}
                tabIndex={idx === j ? 0 : -1}
                className="plFile"
                style={{
                  left: x,
                  top: y,
                  width: w,
                  height: h,
                  opacity:
                    agent === -1 || owners.includes(agent) || reading === agent
                      ? 1
                      : 0.42,
                  background: tone ? color + "16" : "#8881",
                  border:
                    "1px solid " +
                    (active === j
                      ? color
                      : tone
                        ? color + "29"
                        : "transparent"),
                }}
                onClick={() => P(pin === j ? -1 : j)}
                onMouseEnter={() => H(j)}
                onMouseLeave={() => H(-1)}
                onFocus={() => {
                  F(j);
                  I(j);
                  P(-1);
                }}
                onBlur={() => {
                  F(-1);
                  P(-1);
                }}
                onKeyDown={(e) => key(e, j)}
              >
                <b>{path.split("/").at(-1)}</b>
                {changed ? (
                  <div>
                    <span style={{ color: "#209853" }}>+{edits[j][1]}</span>{" "}
                    <span style={{ color: "#de4f3a" }}>−{edits[j][2]}</span>
                  </div>
                ) : (
                  <div>{lines} lines</div>
                )}
                {(editing || reading != null) && (
                  <strong
                    style={{ color: reading != null ? hues[reading] : color }}
                  >
                    {conflict ? "!" : "⠿"}
                  </strong>
                )}
              </div>
            );
          },
        )}
        {selected && (
          <div
            className="plFileTip plBox"
            style={{
              left: clip(selected.x, 4, 480),
              top:
                selected.y + selected.h < 258
                  ? selected.y + selected.h + 9
                  : selected.y - 69,
            }}
          >
            {selected.path}
            <small>
              {selected.lines} lines{" "}
              {selected.changed
                ? selected.diff
                : selected.conflict
                  ? "Conflict"
                  : selected.editing
                    ? agents[selected.owner] + " editing"
                    : ""}
            </small>
          </div>
        )}
      </div>
    </section>
  );
}
const actions = ["Search", "Analyze", "Code", "Test"],
  intervals = [1.8, 1.5, 2.2, 1.6, 2.6, 1.1],
  tags = [0, 0, 1, 2, 3, 3],
  colors = ["#ff4a38", "#e8b015", "#4bbf84", "#408eff"],
  models = ["Claude Opus 5.5", "Grok 5", "GPT-5.5"],
  verbs = ["Researching", "Analyzing", "Solving"];
function Reasoning({ Brand }) {
  const [modelAt, setModel] = useState(0),
    [stageAt, setStage] = useState(0);
  const modelRefs = useRef([]),
    stageRefs = useRef([]);
  function navigate(e, j, stage) {
    const last = stage ? totals.filter((t) => t > 0.01).length - 1 : 2;
    const target = (
      stage
        ? {
            ArrowUp: j - 2,
            ArrowDown: j + 2,
            ArrowLeft: j - 1,
            ArrowRight: j + 1,
            Home: 0,
            End: last,
          }
        : { ArrowUp: j - 1, ArrowDown: j + 1 }
    )[e.key];
    if (target === undefined) return;
    e.preventDefault();
    (stage ? stageRefs : modelRefs).current[clip(target, 0, last)]?.focus();
  }
  const time = useClock(14.8),
    t = Math.min(10.8, time + 2),
    [tab, open] = useState(-1),
    [filter, pick] = useState(-1),
    [hover, H] = useState(-1),
    hot = hover < 0 ? filter : hover;
  const spans = intervals.map((s, j) =>
    clip(t - intervals.slice(0, j).reduce((a, b) => a + b, 0), 0, s),
  );
  const totals = actions.map((a, j) =>
    spans.reduce((sum, v, k) => sum + (tags[k] === j ? v : 0), 0),
  );
  const fmt = (v) => v.toFixed(1) + "s",
    symbol = (j) => (
      <i style={{ color: colors[j], background: colors[j] + "14" }}>
        {["⚲", "▥", "‹›", "♙"][j]}
      </i>
    );
  const steps = [
    "Searched the docs for rate limits",
    "Searched GitHub issues for 429 errors",
    "Compared the limits across three plans",
    "Wrote a retry with backoff",
    "Ran it against the sandbox",
    "Checked it stays under the limit",
  ];
  const toggle = (j: number) => open(tab === j ? -1 : j);
  return (
    <section
      className="plReason plBox"
      onKeyDown={(e) => {
        if (e.key === "Escape") open(-1);
      }}
    >
      <header>
        <span style={{ color: "#458cff" }}>⠿</span>{" "}
        {t >= 10.8 ? "Reasoned for" : "Reasoning"}
        <b>{t >= 10.8 ? "11s" : fmt(t)}</b>
      </header>
      <div
        role="img"
        className="plTrack"
        aria-label={actions
          .map((s, j) => (totals[j] > 0 ? s + " " + fmt(totals[j]) : ""))
          .filter(Boolean)
          .join(", ")}
      >
        {spans.map((s, j) => (
          <div
            key={j}
            style={{
              width: s * 35 + "px",
              background: colors[tags[j]],
              opacity: hot < 0 || hot === tags[j] ? 1 : 0.3,
            }}
          />
        ))}
      </div>
      <div className="plLegend">
        {actions.map(
          (s, j) =>
            totals[j] > 0.01 && (
              <button
                key={j}
                aria-label={s + " " + fmt(totals[j])}
                ref={(el) => (stageRefs.current[j] = el)}
                tabIndex={
                  j ===
                  Math.min(stageAt, totals.filter((t) => t > 0.01).length - 1)
                    ? 0
                    : -1
                }
                onFocus={() => setStage(j)}
                onKeyDown={(e) => navigate(e, j, true)}
                aria-pressed={filter === j}
                onMouseEnter={() => H(j)}
                onMouseLeave={() => H(-1)}
                onClick={() => pick(filter === j ? -1 : j)}
                style={{ opacity: hot < 0 || hot === j ? 1 : 0.44 }}
              >
                {symbol(j)}
                {s}
                <span>{fmt(totals[j])}</span>
              </button>
            ),
        )}
      </div>
      <article>
        {models.map((s, j) => {
          const elapsed = fmt(j === 2 ? totals[2] + totals[3] : totals[j]);
          return (
            <React.Fragment key={s}>
              <button
                aria-label={[
                  s,
                  verbs[j],
                  elapsed,
                  ["medium", "high", "max"][j] + " effort",
                ].join(", ")}
                ref={(el) => (modelRefs.current[j] = el)}
                tabIndex={j === modelAt ? 0 : -1}
                onFocus={() => setModel(j)}
                onKeyDown={(e) => navigate(e, j, false)}
                onClick={() => toggle(j)}
                aria-expanded={tab === j}
                style={{ opacity: hot < 0 || Math.min(2, hot) === j ? 1 : 0.4 }}
              >
                <i>
                  {j === 0 ? (
                    <Brand n={0} z={13} decorative />
                  ) : j === 1 ? (
                    "⦸"
                  ) : (
                    "❀"
                  )}
                </i>
                <b>{s}</b>
                <span aria-hidden style={{ color: colors[j] }}>
                  ▮▮
                </span>
                <span>
                  {verbs[j]}  <b>{elapsed}</b>
                </span>
              </button>
              {tab === j && (
                <div className="plStats">
                  {
                    [
                      "Anthropic　2 steps　20.5k tokens　$0.06",
                      "xAI　1 step　10.8k tokens　$0.03",
                      "OpenAI　" +
                        (totals[3] > 2.6
                          ? "3 steps　43.1k"
                          : totals[3]
                            ? "2 steps　37.0k"
                            : "1 step　28.0k") +
                        " tokens　$0.09",
                    ][j]
                  }
                  <small>
                    Picked for{" "}
                    {
                      [
                        "long docs and issue threads",
                        "comparing numbers across sources",
                        "writing and running code",
                      ][j]
                    }
                  </small>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </article>
      <footer>
        <button
          aria-label="Searched 24 sources"
          aria-expanded={tab === 3}
          onClick={() => toggle(3)}
        >
          {[1, 3, 2, 5].map((n) => (
            <i key={n}>
              <Brand n={n} z={12} decorative />
            </i>
          ))}
            Searched 24 sources
        </button>
        <button
          aria-label="Steps"
          aria-expanded={tab === 4}
          onClick={() => toggle(4)}
        >
          ☷
        </button>
      </footer>
      {tab >= 3 && (
        <aside>
          {tab === 3 ? (
            <>
              {" "}
              {["GitHub", "Notion", "Linear", "Figma"].map((s, j) => (
                <div key={s}>
                  <i>
                    <Brand n={[1, 3, 2, 5][j]} z={12} decorative />
                  </i>
                  {s}
                  <small>
                    {
                      [
                        "11 issues · 3 PRs",
                        "API limits",
                        "6 tickets",
                        "Rate limit banner",
                      ][j]
                    }
                  </small>
                </div>
              ))}
              <div>+20 more</div>
            </>
          ) : (
            steps.map(
              (s, j) =>
                spans[j] > 0 && (
                  <div key={s}>
                    {symbol(tags[j])}
                    {s}
                    <small>{fmt(spans[j])}</small>
                  </div>
                ),
            )
          )}
        </aside>
      )}
    </section>
  );
}
// Approximate the separate decay curves observed for the example workloads.
const schedule = [
  {
    name: "Inbox triage",
    start: 120,
    peak: 46,
    rise: 40,
    half: 70,
    width: 290,
    tail: 1.145,
  },
  {
    name: "Lead research",
    start: 305,
    peak: 82,
    rise: 60,
    half: 90,
    width: 365,
    tail: 1,
  },
  {
    name: "Report writer",
    start: 570,
    peak: 74,
    rise: 55,
    half: 100,
    width: 390,
    tail: 1.28,
  },
  {
    name: "Code review",
    start: 750,
    peak: 36,
    rise: 30,
    half: 60,
    width: 240,
    tail: 1,
  },
];
const clock = (m) =>
  [Math.floor((m + 360) / 60) % 24, Math.floor(m) % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
const px = 548 / 1440,
  palette = ["#929292", "#b35aff", "#08b4a1", "#ff4d9d", "#389dff"];
function usage(row, m) {
  const x = m - row.start;
  return x < 0
    ? 0
    : row.peak *
        (x < row.rise
          ? 0.5 - 0.5 * Math.cos((x / row.rise) * Math.PI)
          : Math.pow(0.5, (x - row.rise) / (row.half * row.tail)));
}
function Schedule() {
  const [jobs, set] = useState(schedule),
    [edit, E] = useState(-1),
    [hot, H] = useState(-1),
    controls = useRef([]),
    bars = useRef([]),
    field = useRef<HTMLInputElement>(null),
    drag = useRef(null),
    frame = useRef(null);
  const t = useClock(14),
    [manual, stop] = useState(false),
    n = edit >= 0 ? edit : hot,
    selected = jobs[edit];
  const change = (j, p) =>
    set((all) => all.map((r, k) => (k === j ? { ...r, ...p } : r)));
  const close = () => {
    E(-1);
    controls.current[edit]?.focus();
  };
  useEffect(() => {
    if (edit >= 0) field.current?.select();
  }, [edit]);
  useEffect(() => {
    function outside(e) {
      if (!frame.current?.contains(e.target)) E(-1);
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);
  const runs = jobs.map((r, k) =>
    k !== 1 || manual
      ? r
      : {
          ...r,
          start: Math.round(
            305 + 160 * (1 - Math.cos((Math.max(0, t - 1) * Math.PI) / 5)),
          ),
        },
  );
  const values = Array.from({ length: 1440 }, (_, m) =>
    runs.reduce((a, r) => a + usage(r, m), 0),
  );
  const peak = Math.max(...values.slice(270)),
    when = values.indexOf(peak),
    excess = values.findIndex((x) => x > 120),
    last = values.findLastIndex((x) => x > 120);
  const pct = Math.round(peak / 1.2),
    millions = Math.round((values.reduce((a, b) => a + b, 0) * 1.05) / 1000);
  const y = (v) => 131 - (100 * v) / Math.max(120, peak),
    path = (fn) =>
      Array.from(
        { length: 289 },
        (_, j) =>
          (j ? "L" : "M") +
          (5 * j * px).toFixed(2) +
          " " +
          y(fn(5 * j)).toFixed(2),
      ).join("");
  const spread = () => {
    stop(true);
    E(-1);
    set(
      jobs.map((r, j) =>
        j === 0
          ? r
          : {
              ...r,
              start:
                [0, 435, 750, 930][j] ?? Math.min(1380, 930 + 150 * (j - 3)),
            },
      ),
    );
  };
  const go = (j, v) => {
    if (j) change(j, { start: clip(v, 270, 1380) });
  };
  return (
    <section
      className="plBox plSchedule"
      ref={frame}
      onPointerDown={() => {
        if (!manual) {
          set(runs);
          stop(true);
        }
      }}
      onKeyDown={(e) => {
        stop(true);
        if (e.key === "Escape" && edit >= 0) close();
      }}
    >
      <header>
        <div>
          <b>Rate limit</b>
          <small>
            {runs.length} runs · {millions}M tokens · 120k / min
          </small>
        </div>
        <span
          style={{
            color: excess < 0 ? "#189650" : "#ef5641",
            background: excess < 0 ? "#1acd7015" : "#ff4d3415",
          }}
        >
          {excess < 0
            ? "Under limit · peak " + pct + "%"
            : "Over limit · " +
              clock(excess) +
              "–" +
              (last === 1439 ? "06:00" : clock(last))}
        </span>
        <button aria-label="Spread out" onClick={spread}>
          ⌁  Spread out
        </button>
      </header>
      <div className="plGraph">
        <svg width="548" height="131" style={{ overflow: "visible" }}>
          {[120, 96].map((v) => (
            <g key={v}>
              <path
                d={"M0 " + y(v) + "h548"}
                stroke={v === 120 ? "#ff7160" : "#ddd"}
                strokeDasharray="3 4"
              />
              <text
                x={-9}
                y={y(v) + 4}
                textAnchor="end"
                fill={v === 120 ? "#eb5630" : "#999"}
              >
                {v}k
              </text>
            </g>
          ))}
          <path
            d={path((m) => values[m] || 0) + "V131H0Z"}
            stroke="#999"
            fill="#8881"
            strokeDasharray="4 3"
          />
          {runs.map((r, j) => (
            <path
              key={j}
              d={path((m) => usage(r, m)) + "V131H0Z"}
              stroke={palette[j % 5]}
              opacity={n < 0 || n === j || j === 0 ? 1 : 0.12}
              fill={palette[j % 5] + "10"}
            />
          ))}
        </svg>
        {[270, 1020].map((m) => (
          <span key={m} style={{ left: m * px }}>
            {m === 270 ? "Now 10:30" : "Nightly batch 23:00"}
          </span>
        ))}
        <strong style={{ left: clip(when * px, 56, 490), top: y(peak) - 24 }}>
          Peak {Math.round(peak)}k · {clock(when)}
        </strong>
        {Array.from({ length: 8 }, (_, j) => (
          <small key={j} style={{ left: Math.max(0, j * 68.5 - 16) }}>
            {clock(j * 180)}
          </small>
        ))}
      </div>
      <article role="group" aria-label="Scheduled runs">
        {runs.map((r, j) => {
          let color = palette[j % 5];
          return (
            <div
              className="plRow"
              key={j}
              onMouseEnter={() => H(j)}
              onMouseLeave={() => H(-1)}
              style={{ background: n === j ? color + "0d" : undefined }}
            >
              <span style={{ color }}>⠿</span>
              {r.name}
              <small>{j ? clock(r.start) : "Running"}</small>
              <div
                role="slider"
                aria-label={r.name}
                tabIndex={j ? 0 : -1}
                aria-valuemin={j ? 270 : 0}
                aria-valuemax={1380}
                aria-valuenow={r.start}
                aria-valuetext={clock(r.start)}
                onPointerDown={(e) => {
                  if (!j) return;
                  e.currentTarget.setPointerCapture(e.pointerId);
                  drag.current = [e.clientX, r.start];
                }}
                onPointerMove={(e) => {
                  if (
                    drag.current &&
                    e.currentTarget.hasPointerCapture(e.pointerId)
                  )
                    go(
                      j,
                      Math.round(
                        (drag.current[1] + (e.clientX - drag.current[0]) / px) /
                          15,
                      ) * 15,
                    );
                }}
                onPointerUp={() => (drag.current = null)}
                onKeyDown={(e) => {
                  let step = e.shiftKey ? 60 : 15,
                    v = {
                      Home: 270,
                      End: 1380,
                      ArrowLeft: r.start - step,
                      ArrowDown: r.start - step,
                      ArrowRight: r.start + step,
                      ArrowUp: r.start + step,
                    }[e.key];
                  if (v !== undefined) {
                    e.preventDefault();
                    go(j, v);
                  } else if (e.key === "Enter") E(j);
                }}
                ref={(e) => (bars.current[j] = e)}
                style={{
                  left: 196 + r.start * px,
                  width: Math.min(1440 - r.start, r.width) * px,
                  color,
                  background: color + "20",
                  borderColor: color + "44",
                }}
              >
                {r.peak}k
              </div>
              {!!j && (
                <aside>
                  <button
                    aria-label={"Remove " + r.name}
                    onClick={() => {
                      E(-1);
                      set(jobs.filter((_, i) => i !== j));
                      requestAnimationFrame(() =>
                        bars.current[Math.min(j, jobs.length - 2)]?.focus(),
                      );
                    }}
                  >
                    ×
                  </button>
                  <button
                    ref={(e) => (controls.current[j] = e)}
                    aria-label={"Edit " + r.name}
                    aria-expanded={edit === j}
                    onClick={() => E(edit === j ? -1 : j)}
                  >
                    ···
                  </button>
                </aside>
              )}
            </div>
          );
        })}
        <div className="plRow">
          <button
            aria-label="Add run"
            onClick={() => {
              set([...jobs, { ...schedule[0], start: 270, name: "New run" }]);
              E(jobs.length);
            }}
          >
            ＋  Add run
          </button>
        </div>
      </article>
      <footer>
        Today runs 12% above plan – at this pace the peak reaches{" "}
        {Math.round((peak * 1.12) / 1.2)}% of the limit at {clock(when)}
      </footer>
      {selected && (
        <form
          role="dialog"
          aria-label={"Edit " + selected.name}
          className="plBox plEditor"
          style={{ top: Math.max(18, 127 + (edit - 3) * 34) }}
          onSubmit={(e) => {
            e.preventDefault();
            close();
          }}
        >
          {["name", "start", "peak", "rise", "half"].map((s, j) => (
            <label key={s}>
              {["Name", "Starts", "Peak", "Climbs for", "Halves every"][j]}
              <input
                ref={j === 0 ? field : null}
                type={j === 0 ? "text" : j === 1 ? "time" : "number"}
                min={j >= 2 ? 1 : undefined}
                value={j === 1 ? clock(selected.start) : selected[s]}
                onChange={(e) => {
                  let v = e.target.value;
                  if (j === 1) {
                    let [h, m] = v.split(":").map(Number);
                    if (v) go(edit, ((h + 18) % 24) * 60 + m);
                  } else
                    change(edit, { [s]: j === 0 ? v : Math.max(1, Number(v)) });
                }}
              />
              {j > 1 && <span>{j === 2 ? "k / min" : "min"}</span>}
            </label>
          ))}
          <button>Done</button>
        </form>
      )}
    </section>
  );
}
export function Planner({ i, Brand }) {
  return (
    <div
      className={"plDemo plDemo" + i}
      onKeyDown={(e) => {
        if (e.key === "Escape") e.stopPropagation();
      }}
    >
      {i === 141 ? (
        <Schedule />
      ) : i === 142 ? (
        <Reasoning Brand={Brand} />
      ) : (
        <Repo />
      )}
    </div>
  );
}
