import React, { useState, useEffect, useRef } from "react";
function useSequence(times: number[], paused = false) {
  const [index, next] = useState(0);
  useEffect(() => {
    if (paused || index >= times.length) return;
    const timer = setTimeout(
      () => next((i) => i + 1),
      times[index] - (times[index - 1] || 0),
    );
    return () => clearTimeout(timer);
  }, [index, paused]);
  return index;
}
const jobs = [
  ["Read Notion's pricing page", "notion.com/pricing", "Pricing", "18k"],
  ["Read Linear's changelog", "linear.app/changelog", "Pricing", "26k"],
  ["Summarize 14 G2 reviews", "g2.com · 14 pages", "Reviews", "31k"],
  ["Compare seat prices", "From the notes", "Pricing", "22k"],
  ["Write the summary for Mia", "report.md", "For Mia", "12k"],
];
export function ContextRelay() {
  const [key, K] = useState(0);
  return <RelayRun key={key} reset={() => K(key + 1)} />;
}
function RelayRun({ reset }) {
  const index = useSequence([
    1480, 2820, 3920, 5950, 7010, 7950, 9230, 10400, 14600,
  ]);
  useEffect(() => {
    if (index === 9) reset();
  }, [index]);
  const n = index === 9 ? 0 : index;
  function group(right) {
    const used = right
        ? n === 8
          ? 43
          : n === 7
            ? 31
            : 9
        : [96, 114, 140, 171, 174, 174, 174, 174, 174][n],
      status = right
        ? n === 8
          ? "Done"
          : n === 4
            ? "Idle"
            : "Working"
        : n >= 5
          ? "Retired"
          : n >= 3
            ? "Handing off"
            : "Working",
      action = right
        ? n <= 5
          ? "Reading the handoff note"
          : n === 6
            ? "Comparing seat prices"
            : n === 7
              ? "Writing the summary for Mia"
              : "All done"
        : n >= 5
          ? "Context full – handed off"
          : n >= 3
            ? "Writing a handoff note"
            : [
                "Reading Notion's pricing page",
                "Reading Linear's changelog",
                "Summarizing 14 G2 reviews",
              ][n],
      title = "Researcher #" + (right ? 2 : 1),
      hint = right
        ? n <= 5
          ? "Picked up from Researcher #1"
          : n === 6
            ? jobs[3][0]
            : jobs[4][0]
        : n >= 5
          ? "Handed 2 tasks to Researcher #2"
          : n === 4
            ? "Passing 2 tasks on"
            : jobs[Math.min(2, n)][0],
      count = right
        ? n < 5
          ? 0
          : Math.min(2, 8 - n)
        : n >= 5
          ? 0
          : Math.max(2, 5 - n);
    return (
      <div role="listitem" key={title}>
        {right && n < 4 ? (
          <div className="cwFresh">
            Fresh instance – starts when the context runs full
          </div>
        ) : (
          <div
            role="group"
            className="cwAgent"
            aria-label={
              title +
              ", Claude Sonnet: " +
              status +
              ", context " +
              used +
              "k of 200k"
            }
          >
            <header>
              <i />
              <strong>
                {title}
                <small>Claude Sonnet</small>
              </strong>
              <span>{status}</span>
            </header>
            <div>{action}</div>
            <div className="cwBar">
              <div>
                <i style={{ width: used / 2 + "%" }} />
              </div>
              {used}k / 200k
            </div>
            <small>{hint}</small>
          </div>
        )}
        <section>
          <header>
            Task queue<span>{count}</span>
          </header>
          <ol style={{ margin: 0, padding: 0, listStyle: "none" }}>
            {right && n >= 4 && (
              <li>
                Handoff note
                <small>
                  Notion $10–15/seat, Linear $8–14/seat, G2: pricing clear, SSO
                  only on top plans. Next: compare seats, then the summary for
                  Mia.
                </small>
                <footer>
                  From Researcher #1<span>3.1k</span>
                </footer>
              </li>
            )}
            {jobs.map(([s, from, tag, cost], i) => {
              if (right ? i < 3 || n < 5 : n >= 5 && i > 2) return null;
              const current = i < 3 ? n === i : n === i + 3,
                done = i < 3 ? n > i : n > i + 3;
              return (
                <li key={s} data-done={done}>
                  {s}
                  <small>{from}</small>
                  <footer>
                    {(current || done) && <b>{current ? "Working" : "Done"}</b>}
                    <em>{tag}</em>
                    <span>{cost}</span>
                  </footer>
                </li>
              );
            })}
          </ol>
        </section>
      </div>
    );
  }
  return (
    <div className="cw cwRelay">
      <div className="cwLink">Handoff</div>
      <div role="list" aria-label="Instances">
        {group(false)}
        {group(true)}
      </div>
      {n >= 4 && (
        <span className="cwHidden" aria-live="polite">
          Researcher #1 handed off to Researcher #2
        </span>
      )}
    </div>
  );
}
const files = [
  ["schema.prisma", 9.4],
  ["billing.ts", 21.3],
  ["meeting-notes.md", 15.4],
] as const;
const fmt = (x: number) => +x.toFixed(1) + "K";
export function ContextWindow() {
  const [key, K] = useState(0);
  return <WindowRun key={key} reset={() => K(key + 1)} />;
}
function WindowRun({ reset }) {
  const [manual, M] = useState(false),
    [open, O] = useState(false),
    [removed, R] = useState([]),
    [fold, F] = useState(0),
    [hover, H] = useState(-1);
  const timer = useRef(null),
    auto = useSequence([3500, 4920, 6400, 7360, 11300], manual);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (manual) return;
    if (auto === 1) O(true);
    if (auto === 2) R([0]);
    if (auto === 3) F(1);
    if (auto === 4) F(2);
    if (auto === 5) reset();
  }, [auto]);
  const labels = ["System prompt", "Tools", "Files", "Conversation", "Memory"],
    colors = ["#438dff", "#79adff", "#b7d6ff", "#b676fc", "#8cdaac"],
    values = [
      4.2,
      12.8,
      files.reduce((s, [, v], i) => s + (removed.includes(i) ? 0 : v), 0),
      fold === 2 ? 30.4 : 108.6,
      3.9,
    ],
    sum = values.reduce((a, b) => a + b),
    used = Math.round(sum / 2),
    cells = values.flatMap((v, i) => Array(Math.round(v * 1.08)).fill(i));

  const hot = (i) => ({ onMouseEnter: () => H(i), onMouseLeave: () => H(-1) });
  return (
    <div className="cw" style={{ height: 440 }}>
      <div
        className="cwWindow"
        role="group"
        onPointerDown={() => M(true)}
        onKeyDown={(e) => {
          M(true);
          if (e.key === "Escape") {
            e.stopPropagation();
            O(false);
          }
        }}
      >
        <header>
          Context window <span>claude-sonnet-5-5</span>
        </header>
        <div className="cwTotal">
          <b>{fmt(hover >= 0 ? values[hover] : sum)}</b>
          {hover >= 0 ? labels[hover] : "of 200K tokens"}
          <span>{used}%</span>
        </div>
        <div className="cwHidden" aria-live="polite">
          {fmt(sum)} of 200K tokens used, {used} percent
        </div>
        <div className="cwCells">
          {Array.from({ length: 216 }, (_, j) => (
            <i
              key={j}
              style={{
                background: colors[cells[j]] || "#8882",
                opacity: hover >= 0 && hover !== cells[j] ? 0.35 : 1,
              }}
              {...hot(cells[j] ?? -1)}
            />
          ))}
        </div>
        {labels.map((s, i) => {
          const text = (
            <>
              <i style={{ background: colors[i] }} />
              {s}
              {i === 3 && (
                <button
                  disabled={!!fold}
                  aria-label={fold === 2 ? "Compacted" : "Compact Conversation"}
                  onClick={() => {
                    F(1);
                    timer.current = setTimeout(() => F(2), 920);
                  }}
                >
                  {fold === 2 ? "Compacted" : "Compact"}
                </button>
              )}
              <span>{fmt(values[i])}</span>
            </>
          );
          if (i !== 2)
            return (
              <div className="cwMetric" key={s} {...hot(i)}>
                {text}
              </div>
            );
          return (
            <React.Fragment key={s}>
              <button
                className="cwMetric"
                aria-label={"Files " + fmt(values[i])}
                aria-expanded={open}
                {...hot(i)}
                onClick={() => O(!open)}
              >
                {text}
              </button>
              <div
                className="cwFiles"
                style={{ height: open ? 28 * (3 - removed.length) : 0 }}
              >
                {files.map(
                  ([s, v], k) =>
                    !removed.includes(k) && (
                      <div key={s}>
                        {s}
                        <span>{fmt(v)}</span>
                        <button
                          aria-label={"Remove " + s}
                          tabIndex={open ? 0 : -1}
                          onClick={() => {
                            R([...removed, k]);
                            H(-1);
                          }}
                        />
                      </div>
                    ),
                )}
              </div>
            </React.Fragment>
          );
        })}
        <footer>
          {fold === 1
            ? "Compacting…"
            : hover >= 0
              ? labels[hover] +
                " · " +
                Math.round(values[hover] / 2) +
                "% of the window"
              : fmt(200 - sum) + " left"}
          <button aria-label="New chat" onClick={() => reset()}>
            New chat
          </button>
        </footer>
      </div>
    </div>
  );
}
const profiles = [
  [
    "Checkout fixer",
    "Opus 5.5",
    200,
    6.2,
    14.8,
    9.4,
    [
      ["checkout.spec.ts", 8.2],
      ["payment.ts", 17.6],
      ["Chat", 42.9, 1],
      ["Test run · 20×", 22.4, 1],
      ["stripe.ts (mock)", 11.8],
      ["Search results", 15.6, 2],
      ["receipt.tsx", 23.8],
      ["Test run · 20×", 21.2, 1],
    ],
    8.6,
    4.4,
    "194k → 105k",
    "7 kept · 91.8k",
    "3 summarized · 86.5k into 8.6k",
  ],
  [
    "Codebase scout",
    "Gemini Pro",
    500,
    5.2,
    9.8,
    7.4,
    [
      ["src/api/", 62],
      ["Chat", 33.8, 1],
      ["src/billing/", 88],
      ["Search results", 38, 2],
      ["src/web/", 104],
      ["packages/ui/", 71],
      ["Dependency graph", 46, 1],
      ["Test coverage", 18, 1],
    ],
    21,
    2.5,
    "483k → 371k",
    "7 kept · 347k",
    "3 summarized · 97.8k into 21k",
  ],
  [
    "Support triage",
    "GPT-5",
    128,
    4.8,
    11.2,
    6.4,
    [
      ["Refund policy", 12.4],
      ["Chat", 29, 1],
      ["Ticket #4821", 9.2, 1],
      ["Stripe charges", 14.6, 1],
      ["HubSpot contact", 8.8, 1],
      ["Order history", 10.6, 2],
      ["Ticket #4830", 16.4, 1],
    ],
    7.2,
    1.7,
    "123k → 43.7k",
    "4 kept · 34.8k",
    "5 summarized · 78k into 7.2k",
  ],
] as const;
const kilo = (x) =>
  x < 1 ? Math.round(x * 1000).toString() : +x.toFixed(x >= 100 ? 0 : 1) + "k";
function divide(sizes, rect = [0, 0, 674, 274]) {
  if (sizes.length === 1) return [rect];
  const [x, y, w, h] = rect,
    total = sizes.reduce((a, b) => a + b);
  let k = 1,
    n = sizes[0];
  while (
    k + 1 < sizes.length &&
    Math.abs(n + sizes[k] - total / 2) < Math.abs(n - total / 2)
  ) {
    n += sizes[k++];
  }
  const f = n / total;
  return [
    ...divide(sizes.slice(0, k), w > h ? [x, y, w * f, h] : [x, y, w, h * f]),
    ...divide(
      sizes.slice(k),
      w > h ? [x + w * f, y, w * (1 - f), h] : [x, y + h * f, w, h * (1 - f)],
    ),
  ];
}
export function ContextMap() {
  const [profile, P] = useState(0),
    [menu, M] = useState(false),
    [session, R] = useState(0),
    button = useRef(null),
    root = useRef(null);
  const close = () => {
    M(false);
    button.current.focus();
  };
  useEffect(() => {
    function dismiss(e) {
      if (!root.current.contains(e.target)) M(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, []);
  return (
    <div
      className="cw cwMap"
      ref={root}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          close();
        }
      }}
    >
      <header>
        Context{" "}
        <button
          ref={button}
          aria-haspopup="menu"
          aria-expanded={menu}
          aria-label={profiles[profile][0] + " " + profiles[profile][2] + "k"}
          onClick={() => M(!menu)}
        >
          {profiles[profile][0]}
          <span>{profiles[profile][2]}k</span>
        </button>
        {menu && (
          <div role="menu">
            {profiles.map(([s, m, n], i) => (
              <button
                key={s}
                role="menuitemradio"
                aria-checked={profile === i}
                onClick={() => {
                  P(i);
                  R(session + 1);
                  close();
                }}
              >
                {s}
                <small>{m}</small>
                <span>{n}k</span>
              </button>
            ))}
          </div>
        )}
      </header>
      <MapRun key={session} profile={profile} />
    </div>
  );
}
function MapRun({ profile }) {
  const [time, T] = useState(0),
    [before, B] = useState(false),
    [manual, M] = useState(false),
    [hot, H] = useState(-1);
  useEffect(() => {
    if (manual) return;
    const t = setInterval(() => T((n) => (n + 100) % 25500), 100);
    return () => clearInterval(t);
  }, [manual]);
  const [
    ,
    ,
    cap,
    system,
    tools,
    memory,
    events,
    summary,
    newChat,
    change,
    kept,
    summarized,
  ] = profiles[profile];
  const complete = time >= 14600,
    compare = manual ? before : time >= 17200 && time < 19500,
    after = (complete && !compare) || (time >= 13700 && !complete);
  const chunks = [
    ["System prompt", system, "System prompt", 0],
    ["Tool definitions", tools, "Tools", 0],
    [
      profile === 2 ? "Support playbook" : "Project memory",
      memory,
      "Memory",
      0,
    ],
  ];
  for (const [j, [s, v, flag = 0]] of events.entries()) {
    const kind = s === "Chat" ? "Chat" : flag ? "Tool result" : "File";
    if (after && flag) continue;
    const start =
      s === "Chat" ? 1050 : [500, 1980, 3150, 4000, 5700, 7250, 8440, 10000][j];
    if (time < start) continue;
    const part = Math.min(
      1,
      (time - start + 30) / (s === "Chat" ? 11900 : 850),
    );
    chunks.push([s, Math.max(0.1, v * part), kind, flag]);
  }
  if (after)
    chunks.push(
      ["Summary", summary, "Summary", 0],
      ["Chat", newChat, "Chat", 0],
    );
  const used = chunks.reduce((sum, a) => sum + a[1], 0),
    pct = Math.round((used / cap) * 100);
  chunks.push(["Free", cap - used, "", 0]);
  const rects = divide(chunks.map((c) => c[1]));
  return (
    <>
      <div className="cwMapTop">
        {complete ? (
          <div role="group" aria-label="Compaction">
            {["Before", "After"].map((s, j) => (
              <button
                key={s}
                aria-pressed={compare === !j}
                onClick={() => {
                  M(true);
                  B(!j);
                }}
              >
                {s}
              </button>
            ))}
          </div>
        ) : time >= 13200 ? (
          "Compacting"
        ) : null}
        <span>
          {kilo(used)} / {cap}k
        </span>
        <b>{pct}%</b>
      </div>
      <div role="list">
        {chunks.map(([name, size, kind, flag], i) => {
          const [x, y, w, h] = rects[i],
            detail =
              complete && compare
                ? ["kept", "summarized", "dropped"][flag]
                : kind;
          return (
            <div
              key={name + i}
              role="listitem"
              aria-label={
                name +
                (kind ? ", " + kind : "") +
                " – " +
                kilo(size) +
                " tokens"
              }
              tabIndex={0}
              onMouseEnter={() => H(i)}
              onMouseLeave={() => H(-1)}
              onFocus={() => H(i)}
              onBlur={() => H(-1)}
              style={{
                left: x + 4.5,
                top: y + 4.5,
                width: Math.max(0, w - 3),
                height: Math.max(0, h - 3),
              }}
              data-kind={kind}
            >
              <div style={{ opacity: w < 42 || h < 24 ? 0 : 1 }}>
                {name}
                <small>
                  {kilo(size)}{" "}
                  {detail && <span className="cwHidden">· {detail}</span>}
                </small>
              </div>
            </div>
          );
        })}
      </div>
      {hot >= 0 && chunks[hot] && (
        <aside>
          {chunks[hot][0]}
          <br />
          {chunks[hot][2]} · {kilo(chunks[hot][1])} tokens ·{" "}
          {+((chunks[hot][1] / cap) * 100).toFixed(1)}%
        </aside>
      )}
      <footer>
        {complete ? (
          <>
            {change}
            <span>{kept}</span>
            <span>{summarized}</span>
            <span>1 dropped · {kilo(events.find((e) => e[2] === 2)[1])}</span>
          </>
        ) : (
          "Not compacted yet – once it is, compare before and after here."
        )}
      </footer>
    </>
  );
}
import { spans } from "./timeline-data";
const agents = [...new Set(spans.map((s) => s.actor))];
const deps = [
  [],
  [0],
  [0],
  [0],
  [2, 1],
  [4],
  [4],
  [6],
  [4],
  [4],
  [0],
  [10, 1],
  [11],
  [11],
  [13, 4],
  [9, 7, 14],
  [15],
  [16],
];
const paths = [
  [0, 10, 11, 13, 14, 15, 16, 17],
  [0, 2, 4, 8, 9, 15, 16, 17],
  [0, 2, 4, 6, 7, 15, 16, 17],
];
const round = (n) => Math.round(n * 10) / 10,
  seconds = (n) =>
    n < 60
      ? round(n) + " s"
      : Math.floor(Math.round(n) / 60) +
        "m " +
        String(Math.round(n) % 60).padStart(2, "0") +
        "s";
export function CriticalPath() {
  const [changes, V] = useState({}),
    [active, A] = useState(-1),
    [here, H] = useState(0),
    nodes = useRef([]),
    drag = useRef(null);
  const duration = (i) => changes[i] ?? spans[i].seconds,
    delta = (i) => round(duration(i) - spans[i].seconds),
    touched = spans.some((s, i) => delta(i) !== 0);
  const effects = paths.map((p, j) =>
      round(p.reduce((n, i) => n + delta(i), -[0, 1.6, 25.9][j])),
    ),
    end = Math.max(...effects),
    path = paths[effects.indexOf(end)];
  const slack = (i) =>
    path.includes(i)
      ? 0
      : [3, 5, 12].includes(i)
        ? Math.max(0, round(spans[i].slack - delta(i)))
        : round(
            Math.max(
              0,
              spans[i].slack +
                end -
                delta(i) -
                (i === 1 ? delta(0) : 0) -
                paths
                  .flat()
                  .filter(
                    (n, j, a) =>
                      n < i &&
                      a.indexOf(n) === j &&
                      paths.some((p) => p.includes(n) && p.includes(i)),
                  )
                  .reduce((s, n) => s + delta(n), 0),
            ),
          );
  const diff =
    end === 0
      ? "Run ends at the same time"
      : "Run ends " +
        seconds(Math.abs(end)) +
        " " +
        (end < 0 ? "earlier" : "later");
  const rects = spans.map((s, i) => {
    const shifts = paths.map((p, j) =>
      !p.includes(i)
        ? -Infinity
        : p
            .filter((x) => x < i)
            .reduce((v, x) => v + delta(x), i >= 15 ? -[0, 1.6, 25.9][j] : 0),
    );
    const shift = Number.isFinite(Math.max(...shifts))
      ? Math.max(...shifts)
      : deps[i].reduce((a, x) => a + delta(x), 0);
    return {
      x: s.x + Math.round(shift * 3.75),
      width: Math.max(5, s.width + Math.round(delta(i) * 3.75)),
      y: s.y,
    };
  });
  const resize = (i, v) =>
    V({ ...changes, [i]: round(Math.max(0.5, Math.min(60, v))) });
  const list = (ids) => ids.map((i) => spans[i].name).join(", ");
  return (
    <div
      className="cw cwTimeline"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          A(-1);
        }
      }}
    >
      <header>
        <div>
          Ship v2.4
          <small>
            Critical path · {path.length} spans ·{" "}
            {seconds(path.reduce((n, i) => n + duration(i), 0))} of{" "}
            {seconds(126.1 + end)}
          </small>
        </div>
        <button
          aria-label="Reset"
          disabled={!touched}
          onClick={() => {
            V({});
            nodes.current[here]?.focus();
          }}
        >
          Reset
        </button>
      </header>
      <section role="group" aria-label="Ship v2.4 – timeline">
        <div>AGENT</div>
        {agents.map((s, i) => (
          <div key={s}>
            <i
              style={{
                color: [
                  "#338dff",
                  "#9a4ff7",
                  "#099",
                  "#ed3489",
                  "#fd8213",
                  "#547efb",
                  "#4ac96b",
                  "#a97dff",
                  "#23bab3",
                ][i],
              }}
            />
            {s}
          </div>
        ))}
        {[0, 1, 2, 3, 4].map((n) => (
          <em key={n} style={{ left: 180 + n * 112.5 }}>
            {["0s", "30s", "1m", "1m 30s", "2m"][n]}
          </em>
        ))}
        <svg
          width="576"
          height="352"
          style={{
            position: "absolute",
            top: 0,
            left: 180,
            pointerEvents: "none",
          }}
        >
          {deps.map((d, i) =>
            d.map((k) => {
              const a = rects[k],
                b = rects[i],
                x = a.x + a.width,
                y = a.y + 11,
                to = b.y + 11,
                mid = (b.x + x) / 2,
                main = path.includes(k) && path.includes(i);
              return (
                <g
                  key={i + "-" + k}
                  stroke={main ? "#888" : "#ccc"}
                  fill="none"
                >
                  <path
                    strokeDasharray={main ? undefined : "4 3"}
                    d={["M", x, y, "C", mid, y, mid, to, b.x, to].join(" ")}
                  />
                  <circle cx={x} cy={y} r={3} fill="white" />
                </g>
              );
            }),
          )}
        </svg>
        {spans.map((s, i) => {
          const { x, y, width } = rects[i],
            selected = i === active,
            main = path.includes(i);
          return (
            <div
              role="button"
              key={s.name}
              ref={(el) => (nodes.current[i] = el)}
              tabIndex={i === here ? 0 : -1}
              aria-label={[
                s.name,
                s.actor,
                seconds(duration(i)),
                ...(delta(i) ? ["was " + seconds(s.seconds)] : []),
                main ? "on the critical path" : seconds(slack(i)) + " slack",
              ].join(", ")}
              data-main={main}
              data-code={s.info[1] === "LLM call"}
              aria-expanded={selected}
              style={{ left: 180 + x, top: y, width }}
              onPointerDown={(e) => {
                H(i);
                A(i);
                e.currentTarget.setPointerCapture(e.pointerId);
                drag.current = [e.clientX, duration(i)];
              }}
              onPointerMove={(e) => {
                if (drag.current && e.buttons) {
                  const [from, v] = drag.current;
                  if (Math.abs(e.clientX - from) > 1)
                    resize(
                      i,
                      v + Math.round(((e.clientX - from) / 3.75) * 2) / 2,
                    );
                }
              }}
              onPointerUp={() => (drag.current = null)}
              onPointerCancel={() => (drag.current = null)}
              onKeyDown={(e) => {
                if (["Enter", " "].includes(e.key)) {
                  e.preventDefault();
                  A(selected ? -1 : i);
                  return;
                }
                if (e.key === "Home" || e.key === "End") {
                  e.preventDefault();
                  const same = spans.flatMap((d, k) =>
                      d.y === s.y ? [k] : [],
                    ),
                    j = e.key === "Home" ? same[0] : same.at(-1);
                  H(j);
                  nodes.current[j]?.focus();
                  return;
                }
                const sign = {
                  ArrowLeft: -1,
                  ArrowRight: 1,
                  ArrowUp: -1,
                  ArrowDown: 1,
                }[e.key];
                if (!sign) return;
                e.stopPropagation();
                e.preventDefault();
                if (e.shiftKey) {
                  resize(i, duration(i) + sign * 0.5);
                  return;
                }
                const j = Math.min(17, Math.max(0, i + sign));
                H(j);
                nodes.current[j]?.focus();
              }}
            >
              {width >= 60 && s.name}
            </div>
          );
        })}
        <div className="cwEnd" style={{ left: 653 + end * 3.75 }} />
        <footer>
          {touched ? diff : "Try it: drag the end of translate to the left"}
        </footer>
      </section>
      <div className="cwHidden" aria-live="polite">
        {diff}
        {touched ? ". Critical path: " + list(path) + "." : ""}
      </div>
      {active >= 0 && (
        <aside
          style={{
            left: Math.min(rects[active].x + 172, 470),
            top:
              rects[active].y > 200
                ? rects[active].y - 120
                : rects[active].y + 88,
          }}
        >
          <b>{spans[active].name}</b> · {spans[active].info[1]}
          <br />
          {spans[active].info.slice(2, 5).join(" ")}
          <p>{spans[active].info[5]}</p>
          <div>
            Duration　
            {delta(active) !== 0 && seconds(spans[active].seconds) + " → "}
            {seconds(duration(active))}
          </div>
          <div>
            Slack　
            {slack(active)
              ? "Could take " +
                seconds(slack(active)) +
                " longer without delaying the run"
              : "None – it is on the critical path"}
          </div>
          {deps[active].length > 0 && <div>After　{list(deps[active])}</div>}
          {deps.some((d) => d.includes(active)) && (
            <div>
              Unblocks　
              {list(deps.flatMap((d, i) => (d.includes(active) ? [i] : [])))}
            </div>
          )}
        </aside>
      )}
    </div>
  );
}
import { details } from "./timeline-data";
const costRows = [
  ["Plan the report", "Opus 5.5", "4.1k", "960", "$0.04", "3.0s", "5.1k", 0, 0],
  [
    "Researcher",
    "Gemini 3.8 Flash",
    "38.4k",
    "1.3k",
    "$0.03",
    "8.5s",
    "39.6k",
    1,
    1500,
  ],
  ["web_search", "API prices 2026", "–", "–", "$0.01", "1.3s", "", 2, 1700],
  ["web_search", "cache discounts", "–", "–", "$0.01", "1.1s", "", 2, 2100],
  ["fetch_pages", "9 pages", "–", "–", "–", "2.1s", "", 2, 2800],
  [
    "Summarize sources",
    "Gemini 3.8 Flash",
    "38.4k",
    "1.3k",
    "$0.01",
    "3.6s",
    "39.6k",
    0,
    3650,
  ],
  [
    "Write the report",
    "Opus 5.5",
    "21.8k",
    "5.6k",
    "$0.25",
    "7.5s",
    "27.4k",
    0,
    5000,
  ],
  ["Reviewer", "Haiku 5.5", "26.0k", "700", "$0.03", "3.3s", "26.7k", 1, 7850],
  [
    "Check facts",
    "Haiku 5.5",
    "26.0k",
    "700",
    "$0.03",
    "2.0s",
    "26.7k",
    0,
    8010,
  ],
  ["check_links", "31 links", "–", "–", "–", "1.1s", "", 2, 8560],
  [
    "Apply review",
    "Sonnet 5.5",
    "24.5k",
    "1.9k",
    "$0.10",
    "2.8s",
    "26.4k",
    0,
    9320,
  ],
  ["Save report", "Notion", "–", "–", "–", "875ms", "", 2, 10700],
] as const;
const milestones = [
  ["$0.03", "4.6k", "4.1k", "518"],
  ["$0.04", "5.1k", "4.1k", "960"],
  ["$0.05", "5.1k", "4.1k", "960"],
  ["$0.06", "5.1k", "4.1k", "960"],
  ["$0.08", "44.3k", "42.5k", "1.8k"],
  ["$0.21", "67.2k", "64.3k", "2.9k"],
  ["$0.25", "69.1k", "64.3k", "4.8k"],
  ["$0.30", "70.9k", "64.3k", "6.6k"],
  ["$0.36", "98.3k", "90.3k", "8k"],
  ["$0.36", "98.8k", "90.3k", "8.5k"],
  ["$0.45", "125k", "115k", "10.0k"],
  ["$0.46", "125k", "115k", "10.4k"],
];
export function RunCost() {
  const [ms, T] = useState(0),
    [tokens, B] = useState(false),
    [selected, S] = useState(-1),
    [here, H] = useState(0),
    [closed, C] = useState([]),
    [manual, M] = useState(false),
    nodes = useRef([]);
  useEffect(() => {
    const t = setInterval(
      () => T((x) => (x >= 17700 ? (manual ? x : 0) : x + 100)),
      100,
    );
    return () => clearInterval(t);
  }, [manual]);
  useEffect(() => {
    if (manual) return;
    if (ms === 0) {
      S(-1);
      C([]);
      B(false);
    }
    if (ms === 11900) S(6);
    if (ms === 13900) {
      C([1]);
      S(-1);
      B(true);
    }
  }, [ms, manual]);
  const phase = Math.min(11, Math.floor(ms / 1000)),
    done = phase === 11,
    top = ms >= 5000 ? 6 : 0,
    [cost, total, input, output] = milestones[phase],
    groups = [-1, -1, 1, 1, 1, 1, -1, -1, 7, 7, -1, -1],
    available = costRows.flatMap((s, i) =>
      s[8] <= ms && !closed.includes(groups[i]) ? [i] : [],
    );
  function reveal(i) {
    S(i === selected ? -1 : i);
    H(i);
    nodes.current[i]?.focus({ preventScroll: true });
  }
  function key(e, i) {
    let k = e.key,
      j = available.indexOf(i),
      parent = groups[i],
      group = i === 1 || i === 7;
    if (k === "Enter" || k === " ") reveal(i);
    else if (k === "Escape") S(-1);
    else if (k === "ArrowRight" && group && closed.includes(i))
      C(closed.filter((n) => n !== i));
    else if (k === "ArrowLeft" && group && !closed.includes(i))
      C([...closed, i]);
    else {
      let n = {
        ArrowDown: available[j + 1],
        ArrowUp: available[j - 1],
        Home: 0,
        End: available.at(-1),
        ArrowLeft: parent,
        ArrowRight: group ? available[j + 1] : undefined,
      }[k];
      if (n == null || n < 0) return;
      H(n);
      nodes.current[n]?.focus();
    }
    e.preventDefault();
    e.stopPropagation();
    M(true);
  }
  return (
    <div className="cw" style={{ height: 550 }}>
      <div
        className="cwCost"
        onKeyDown={(e) => {
          if (e.key === "Escape") e.stopPropagation();
        }}
        onPointerDown={() => M(true)}
      >
        <header>
          Run cost <small>Report on LLM API prices in 2026</small>
          <div role="group" aria-label="Measure by">
            {["Cost", "Tokens"].map((s, i) => (
              <button
                key={s}
                aria-pressed={tokens === !!i}
                onClick={() => B(!!i)}
              >
                {s}
              </button>
            ))}
          </div>
          <span>{done ? "Done" : "Live"}</span>
        </header>
        <section>
          <div>
            <small>TOTAL COST</small>
            {cost}
          </div>
          <div>
            <small>TOTAL TOKENS</small>
            {total}{" "}
            <em>
              {input} in · {output} out
            </em>
          </div>
          <div>
            <small>MOST EXPENSIVE</small>
            <button onClick={() => reveal(top)}>
              {costRows[top][0]}{" "}
              <em>{top === 0 ? (phase === 0 ? "$0.03" : "$0.04") : "$0.25"}</em>
            </button>
          </div>
        </section>
        <div className="cwCostLine">
          <div>STEP</div>
          <div>
            {tokens
              ? "0　　　　50.0k　　　100k"
              : phase < 4
                ? "$0　　　　　$0.05"
                : "$0　　　　$0.20　　　$0.40"}
          </div>
          <span>IN</span>
          <span>OUT</span>
          <span>COST</span>
          <span>TIME</span>
        </div>
        <div role="tree" aria-label="Run cost">
          {costRows.map(
            ([s, model, inc, outc, price, time, count, type, start], i) => {
              if (start > ms) return null;
              const first = i === 0 && phase === 0,
                branch = type === 1,
                child = groups[i] !== -1,
                hidden = closed.includes(groups[i]),
                v = first
                  ? "$0.03"
                  : i === 6 && ms < 7800
                    ? "$" + (0.11 + (0.14 * (ms - 5000)) / 2800).toFixed(2)
                    : price,
                amount = first
                  ? (4.1 + ms * 0.00062).toFixed(1) + "k"
                  : i === 6 && ms < 7800
                    ? (21.8 + (5.6 * (ms - 5000)) / 2800).toFixed(1) + "k"
                    : count,
                duration = first
                  ? (ms * 0.0018).toFixed(1) + "s"
                  : i === 1 && ms < 4900
                    ? ((ms - 1500) * 0.0025).toFixed(1) + "s"
                    : i === 6 && ms < 7800
                      ? ((ms - 5000) * 0.00268).toFixed(1) + "s"
                      : time;
              const display = details[
                [0, 1, 6, 7, 8, 9, 10, 11].indexOf(i)
              ] || [
                "INPUT",
                model,
                "OUTPUT",
                s === "fetch_pages" ? "9 pages" : "API prices and discounts",
              ];
              return (
                <div
                  key={i}
                  style={hidden ? { height: 0, overflow: "hidden" } : undefined}
                >
                  <div
                    className="cwCostLine"
                    ref={(el) => (nodes.current[i] = el)}
                    tabIndex={i === here ? 0 : -1}
                    role="treeitem"
                    aria-level={child ? 2 : 1}
                    aria-expanded={
                      branch ? !closed.includes(i) : selected === i
                    }
                    aria-label={[
                      s,
                      ["LLM call", "Sub-agent", "Tool call"][type],
                      first ||
                      (!done &&
                        ms - start < (i === 1 ? 3400 : i === 6 ? 2800 : 800))
                        ? "Running"
                        : i === 9
                          ? "Failed"
                          : "Done",
                      v === "–" ? "" : v,
                      amount && amount + " tokens",
                      duration,
                      i === 6 ? "most expensive" : "",
                    ]
                      .filter(Boolean)
                      .join(", ")}
                    onKeyDown={(e) => key(e, i)}
                    onClick={() => reveal(i)}
                  >
                    <div style={{ paddingLeft: child ? 45 : 28 }}>
                      {branch && (
                        <i
                          onClick={(e) => {
                            e.stopPropagation();
                            C(
                              closed.includes(i)
                                ? closed.filter((n) => n !== i)
                                : [...closed, i],
                            );
                          }}
                        />
                      )}
                      {s} <em>{model}</em>
                      {i === 6 && <b>TOP</b>}
                      {closed.includes(i) && "+" + (i === 1 ? 4 : 2)}
                    </div>
                    <div>
                      <i
                        style={{
                          width: Math.max(
                            1,
                            tokens
                              ? (parseFloat(amount) || 0) * 2
                              : (parseFloat(v.slice(1)) || 0) *
                                  (phase < 4 ? 2800 : 390),
                          ),
                          marginLeft:
                            phase < 4
                              ? 0
                              : [
                                  0, 16, 16, 20, 25, 25, 30, 128, 128, 140, 141,
                                  181,
                                ][i],
                        }}
                      />
                    </div>
                    <span>{inc}</span>
                    <span>{first ? "518" : outc}</span>
                    <span>{v}</span>
                    <span>{duration}</span>
                  </div>
                  {selected === i && (
                    <article role="region" aria-label={s + " details"}>
                      {display.map((v, j) => (
                        <div key={j}>{v}</div>
                      ))}
                    </article>
                  )}
                </div>
              );
            },
          )}
        </div>
      </div>
    </div>
  );
}
const stack = [
    ["Figma", "Design", "figma.com", "Mar 12, 2026"],
    ["Linear", "Issue tracking", "linear.app", "Jan 4, 2026"],
    ["Vercel", "Hosting", "vercel.com", "Aug 21, 2026"],
    ["Framer", "Website", "framer.com", "May 2, 2026"],
    ["Loom", "Video", "loom.com", "Nov 18, 2026"],
  ],
  columns = ["Tool", "Category", "Website", "Renews"],
  tags = stack.map((c) => c[1]);
export function DataGrid() {
  const [rows, L] = useState(stack),
    [history, U] = useState([]),
    [redo, Y] = useState([]),
    [picked, P] = useState([]),
    [sort, O] = useState(null),
    [cell, G] = useState(null),
    [edit, E] = useState(null),
    [text, T] = useState(""),
    grid = useRef(null),
    field = useRef(null),
    header = useRef([]);
  const ordered = rows.map((_, i) => i);
  if (sort)
    ordered.sort((a, b) => {
      let [k, dir] = sort;
      return (
        dir *
        (k === 3
          ? Date.parse(rows[a][k]) - Date.parse(rows[b][k])
          : rows[a][k].localeCompare(rows[b][k]))
      );
    });
  function save(next) {
    U([...history, rows]);
    Y([]);
    L(next);
  }
  function restore(forward = false) {
    if (forward ? !redo.length : !history.length) return;
    if (forward) {
      L(redo.at(-1));
      Y(redo.slice(0, -1));
      U([...history, rows]);
    } else {
      L(history.at(-1));
      U(history.slice(0, -1));
      Y([...redo, rows]);
    }
    P([]);
    E(null);
    G(null);
    grid.current.focus({ preventScroll: true });
  }
  function select(j, k) {
    G([j, k]);
    grid.current.focus({ preventScroll: true });
  }
  function editCell(j, k, value = rows[ordered[j]]?.[k] || "") {
    select(j, k);
    T(value);
    E([j, k]);
  }
  function close(value = text, commit = true) {
    if (!edit) return;
    const [j, k] = edit;
    if (commit && rows[ordered[j]][k] !== value)
      save(
        rows.map((row, i) =>
          i === ordered[j] ? row.map((v, c) => (c === k ? value : v)) : row,
        ),
      );
    E(null);
    grid.current.focus({ preventScroll: true });
  }
  useEffect(() => {
    if (edit && field.current) {
      field.current.focus();
      field.current.setSelectionRange(
        field.current.value.length,
        field.current.value.length,
      );
    }
  }, [edit]);
  function keys(e) {
    if (e.key === "Escape") {
      e.stopPropagation();
      if (edit) close(text, false);
      else if (cell) G(null);
      return;
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z" && !edit) {
      e.preventDefault();
      restore(e.shiftKey);
      return;
    }
    if (!grid.current.contains(e.target)) return;
    if (edit) {
      if (edit[1] === 1) return;
      if (e.key === "Enter" || e.key === "Tab") {
        e.preventDefault();
        close();
        if (e.key === "Tab")
          select(edit[0], (edit[1] + (e.shiftKey ? 3 : 1)) % 4);
      }
      return;
    }
    if (e.target.closest("button") && e.key !== "Enter") return;
    if (!rows.length) return;
    const [j, k] = cell || [0, 0],
      next = {
        ArrowDown: [j + 1, k],
        ArrowUp: [j - 1, k],
        ArrowLeft: [j, k - 1],
        ArrowRight: [j, k + 1],
        End: [j, 3],
        Home: [j, 0],
      }[e.key];
    if (next) {
      e.preventDefault();
      e.stopPropagation();
      if (!cell) select(0, 0);
      else
        select(
          Math.min(rows.length - 1, Math.max(0, next[0])),
          Math.min(3, Math.max(0, next[1])),
        );
    } else if (e.key === "Enter" || e.key === "F2") {
      e.preventDefault();
      editCell(j, k);
    } else if (e.key === "Delete" || e.key === "Backspace") {
      e.preventDefault();
      save(
        rows.map((r, i) =>
          i === ordered[j] ? r.map((x, h) => (h === k ? "" : x)) : r,
        ),
      );
    } else if (e.key.length === 1 && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      editCell(j, k, e.key);
    }
  }
  function check(name, i = -1) {
    const all = i < 0,
      on = all
        ? picked.length > 0 && picked.length === rows.length
        : picked.includes(i);
    return (
      <button
        role="checkbox"
        aria-label={"Select " + name}
        aria-checked={all && picked.length && !on ? "mixed" : on}
        onClick={() =>
          P(
            all
              ? on
                ? []
                : ordered
              : on
                ? picked.filter((k) => k !== i)
                : [...picked, i],
          )
        }
      />
    );
  }
  return (
    <div className="cw cwData" onKeyDown={keys}>
      <header>
        Design Stack
        <button
          disabled={!history.length}
          aria-label="Undo (⌘ Z)"
          onClick={() => restore()}
        >
          ↶
        </button>
        <button
          disabled={!redo.length}
          aria-label="Redo (⌘ Shift Z)"
          onClick={() => restore(true)}
        >
          ↷
        </button>
      </header>
      <div role="grid" tabIndex={0} aria-label="Design Stack" ref={grid}>
        <div role="presentation">
          <div role="row">
            <div role="columnheader">{check("all rows")}</div>
            {columns.map((s, k) => (
              <div
                key={s}
                role="columnheader"
                aria-sort={
                  sort?.[0] === k
                    ? sort[1] === 1
                      ? "ascending"
                      : "descending"
                    : "none"
                }
              >
                <button
                  aria-label={s}
                  ref={(e) => (header.current[k] = e)}
                  onClick={() => {
                    O(
                      !sort || sort[0] !== k
                        ? [k, 1]
                        : sort[1] === 1
                          ? [k, -1]
                          : null,
                    );
                    G(null);
                  }}
                >
                  {s}
                </button>
              </div>
            ))}
          </div>
          {!rows.length && <div className="cwNone">No rows yet</div>}
          {ordered.map((i, j) => (
            <div role="row" key={i} aria-selected={picked.includes(i)}>
              <div role="gridcell">{check(rows[i][0] || "row", i)}</div>
              {rows[i].map((s, k) => {
                const selected = cell?.[0] === j && cell[1] === k,
                  typing = edit?.[0] === j && edit[1] === k;
                return (
                  <div
                    role="gridcell"
                    key={k}
                    aria-selected={selected}
                    onClick={(e) => {
                      if (!typing && !e.target.closest("a")) select(j, k);
                    }}
                    onDoubleClick={() => editCell(j, k)}
                  >
                    {typing && k !== 1 ? (
                      <input
                        ref={field}
                        aria-label={columns[k]}
                        value={text}
                        onChange={(e) => T(e.target.value)}
                        onBlur={() => {
                          if (edit) close();
                        }}
                      />
                    ) : k === 0 ? (
                      <>
                        <i data-icon={stack.findIndex((r) => r[0] === s)} />
                        {s}
                      </>
                    ) : k === 1 ? (
                      <span data-tag={tags.indexOf(s)}>{s}</span>
                    ) : k === 2 && s ? (
                      <a
                        href={"https://" + s}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        {s}
                      </a>
                    ) : (
                      s
                    )}
                    {typing && k === 1 && (
                      <div role="listbox" aria-label="Category">
                        {tags.map((v, c) => (
                          <button
                            key={v}
                            role="option"
                            aria-selected={v === s}
                            onClick={() => close(v)}
                          >
                            <span data-tag={c}>{v}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <footer>
        {picked.length ? (
          <>
            {picked.length} selected
            <button
              onClick={() => {
                save(rows.filter((_, i) => !picked.includes(i)));
                P([]);
                G(null);
              }}
            >
              Delete
            </button>
            <button onClick={() => P([])}>Clear</button>
          </>
        ) : (
          <button
            aria-label="Add row"
            onClick={() => {
              O(null);
              save([...rows, ["", "", "", ""]]);
              editCell(rows.length, 0, "");
            }}
          >
            Add row
          </button>
        )}
        <small>
          {cell
            ? "ABCD"[cell[1]] + (cell[0] + 1)
            : "Double-click a cell to edit"}
        </small>
      </footer>
    </div>
  );
}
