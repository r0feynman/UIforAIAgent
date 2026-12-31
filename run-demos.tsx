import React, { useEffect, useState, useRef, useLayoutEffect } from "react";
import { icons } from "./assets";
function Logo({ name, size = 12 }) {
  const icon = icons.find((x) => x[0] === name);
  return icon ? (
    <svg
      aria-hidden
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={icon[2] === "-" ? "currentColor" : "#" + icon[2]}
    >
      <path d={icon[1]} />
    </svg>
  ) : (
    <span aria-hidden style={{ fontSize: size }}>
      {{ Grok: "⦸", Cursor: "◩", ChatGPT: "❀" }[name]}
    </span>
  );
}
function useTimer(period, freeze = false) {
  const [time, tick] = useState(0);
  useEffect(() => {
    if (freeze) return;
    let then = performance.now();
    let id = setInterval(() => {
      const now = performance.now(),
        dt = now - then;
      then = now;
      tick((t) => (t + dt / 1000) % period);
    }, 50);
    return () => clearInterval(id);
  }, [period, freeze]);
  return [time, () => tick(0)] as const;
}
const launch = [
  [
    "Pricing page",
    "Claude",
    "Live on staging, all tests pass",
    0.9,
    1.3,
    [
      ["Grok", "Pull competitor prices", 1.7, 4.2],
      ["ChatGPT", "Check the plan names", 2, 5.2],
      ["Cursor", "Wire the yearly toggle", 2.35, 6.5],
      ["Gemini", "Draw the comparison chart", 2.65, 7.7],
    ],
  ],
  [
    "Launch emails",
    "ChatGPT",
    "3 emails in English and German",
    2,
    2.4,
    [
      ["Claude", "Write three drafts", 2.9, 5.95],
      ["Perplexity", "Cite the numbers", 3.2, 7],
      ["Mistral", "Translate to German", 3.55, 8.4],
    ],
  ],
  [
    "Product video",
    "Gemini",
    "45 seconds, ready for review",
    3.55,
    3.95,
    [
      ["Grok", "Collect customer quotes", 4.4, 7.35],
      ["Claude", "Write the script", 4.75, 8.55],
      ["Cursor", "Render the scenes", 5.1, 10.1],
    ],
  ],
  [
    "Bug sweep",
    "Cursor",
    "9 bugs fixed, 2 left for you",
    5,
    5.4,
    [
      ["Claude", "Reproduce the open bugs", 5.9, 9.1],
      ["ChatGPT", "Fix the checkout", 6.23, 10.2],
      ["Gemini", "Compare the screenshots", 6.55, 11.5],
      ["Grok", "Check the error logs", 6.9, 10.4],
    ],
  ],
  [
    "Social posts",
    "Grok",
    "12 posts planned for launch week",
    6.85,
    7.25,
    [
      ["Perplexity", "Find the best times", 7.7, 10.45],
      ["ChatGPT", "Write the posts", 8.05, 12],
      ["Gemini", "Make the images", 8.4, 13.1],
    ],
  ],
] as const;
function Launch() {
  const [stopped, stop] = useState(false),
    [time, reset] = useTimer(17.1, stopped),
    [closed, toggle] = useState<number[]>([]),
    list = useRef<HTMLDivElement>(null);
  const t = Math.min(time, 13.1),
    rows = launch.filter((x) => x[3] <= t),
    tasks = rows.flatMap((x) => (t >= x[4] ? [...x[5]] : [])),
    finished = tasks.filter((x) => x[3] <= t).length,
    done = t === 13.1,
    end = done || stopped;
  const busy = tasks.filter((x) => x[2] <= t && x[3] > t).length;
  useLayoutEffect(() => {
    if (!rows.length) toggle([]);
    const e = list.current;
    if (e && !closed.length)
      e.scrollTo({
        top: e.scrollHeight,
        behavior: rows.length ? "smooth" : "instant",
      });
  }, [rows.length, tasks.length]);
  return (
    <section className="rdBox rdLaunch">
      <header>
        <div>
          <b>Spring launch</b>
          <small>
            {rows.length
              ? rows.length +
                " agent" +
                (rows.length > 1 ? "s" : "") +
                (tasks.length ? " with " + tasks.length + " subagents" : "")
              : "No agents yet"}
          </small>
        </div>
        <em
          style={{
            color: end ? "var(--ink)" : undefined,
            background: end ? "#8882" : undefined,
          }}
        >
          {stopped ? (
            "Stopped"
          ) : done ? (
            "Done"
          ) : busy ? (
            <>
              <i className="rdSpin" /> {busy} at work
            </>
          ) : (
            "Planning"
          )}
        </em>
      </header>
      <div
        role="region"
        aria-label="Agents working on Spring launch"
        className="rdAgents"
        ref={list}
      >
        {!rows.length && (
          <div
            style={{
              textAlign: "center",
              paddingTop: 148,
              color: "var(--mut)",
            }}
          >
            Splitting up the work
          </div>
        )}
        {rows.map(([name, lead, result, at, show, items], j) => {
          const open = !closed.includes(j),
            visible = t >= show,
            n = items.filter((x) => t >= x[2] && t < x[3]).length;
          return (
            <div key={name}>
              <button
                aria-expanded={open}
                onClick={() =>
                  toggle(open ? [...closed, j] : closed.filter((x) => x !== j))
                }
              >
                <span className="rdMark">
                  <Logo name={lead} />
                </span>
                <div>
                  <b>{name}</b>
                  <small>
                    {!visible
                      ? lead + " plans the work"
                      : t >= Math.max(...items.map((x) => x[3]))
                        ? result
                        : lead + " leads " + items.length + " subagents"}{" "}
                    {n && !stopped ? <em>{n} at work</em> : null}
                  </small>
                </div>
                <span style={{ marginLeft: "auto", opacity: 0.38 }} aria-hidden>
                  {open ? "﹀" : "〉"}
                </span>
              </button>
              {visible && open && (
                <div className="rdBranch">
                  {items.map(([model, task, start, finish]) => {
                    let status =
                      t < start
                        ? "queued"
                        : t >= finish
                          ? "done"
                          : stopped
                            ? "stopped"
                            : "at work";
                    return (
                      <div
                        key={task}
                        aria-label={model + ", " + status + ": " + task}
                        style={{ opacity: t < start ? 0.35 : 1 }}
                      >
                        <span className="rdMark">
                          <Logo name={model} size={10} />
                        </span>
                        <b>{model}</b>
                        {task}
                        <i
                          aria-hidden
                          className={status === "at work" ? "rdSpin" : "rdTick"}
                        >
                          {status === "at work"
                            ? ""
                            : t < start
                              ? "◌"
                              : t >= finish
                                ? "✓"
                                : "▪"}
                        </i>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
      <footer>
        {["◷ Time", "☑ Finished", "⛁ Tokens"].map((x, j) => (
          <div key={x}>
            <small>{x}</small>
            <b>
              {
                [
                  t.toFixed(1) + "s",
                  finished + "/" + tasks.length,
                  (t * 3.4).toFixed(1) + "k",
                ][j]
              }
            </b>
          </div>
        ))}
        <button
          aria-label={end ? "Run again" : "Stop the run"}
          onClick={(e) => {
            if (end) {
              reset();
              toggle([]);
              e.currentTarget.blur();
            }
            stop(!end);
          }}
        >
          {end ? "Run again" : "Stop"}
        </button>
      </footer>
    </section>
  );
}
const racers = ["Opus 5.5", "GPT-6 Sol", "Gemini 3.8 Pro"];
function Race() {
  const [choice, pick] = useState(1),
    [manual, hold] = useState(false),
    [time] = useTimer(15, manual);
  const part = [9.1, 7.3, 9.8].map((seconds, j) =>
      Math.min(time / seconds, j === 2 ? 0.62 : 1),
    ),
    complete = part.map((v, j) => v === (j === 2 ? 0.62 : 1)),
    done = complete.every(Boolean),
    cost = part.map((v, j) => v * [0.31, 0.27, 0.29][j]);
  return (
    <section className="rdRace">
      <header>
        <b>
          <span style={{ color: "#498dff" }}>☰</span>　Best of 3
        </b>
          Fix the flaky checkout test
        <span style={{ marginLeft: "auto", fontSize: 12 }}>
          <b>{complete.filter(Boolean).length}</b> of 3 done　{" "}
          <b>${cost.reduce((a, b) => a + b, 0).toFixed(2)}</b>
        </span>
      </header>
      <div role="radiogroup">
        {racers.map((model, j) => {
          const v = part[j],
            ok = complete[j],
            selected = done && choice === j,
            bad = j === 2 && ok,
            score = j ? 94 : 78,
            color = bad ? "#fd5738" : ok ? "#309957" : "#2879ff",
            progress = v / (j === 2 ? 0.62 : 1);
          return (
            <div
              key={model}
              className={
                "rdBox rdRacer" + (selected ? " chosen" : done ? " dim" : "")
              }
            >
              <span className="rdMark">
                <Logo name={["Claude", "ChatGPT", "Gemini"][j]} size={14} />
              </span>
              <div>
                <div style={{ display: "flex", gap: 6 }}>
                  <b style={{ maxWidth: 91 }}>{model}</b>·
                  <span>
                    {
                      [
                        "Add a retry with backoff",
                        "Mock the payment API",
                        "Wait for the network to settle",
                      ][j]
                    }
                  </span>
                </div>
                <small style={{ color: ok && !bad ? "var(--ink)" : color }}>
                  {ok
                    ? [
                        "20/20 runs green · adds 1.4s per test",
                        "20/20 runs green · suite 30% faster",
                        "Still flaky – 3 of 20 runs failed",
                      ][j]
                    : progress < 0.22
                      ? j === 1
                        ? "Reading payment.ts"
                        : "Reading checkout.spec.ts"
                      : progress < 0.46
                        ? [
                            "Writing the retry",
                            "Writing the mock",
                            "Adding the waits",
                          ][j]
                        : "Running tests " +
                          Math.max(1, Math.ceil((progress - 0.46) * 37)) +
                          "/20"}
                </small>
              </div>
              <div className="rdTrack">
                <div
                  style={{
                    background: color + "27",
                    border: "1px solid " + color + "44",
                    width: v * 100 + "%",
                  }}
                />
              </div>
              <div style={{ textAlign: "right" }}>
                {ok ? (
                  <b style={{ color: bad ? color : undefined }}>
                    {j === 1 && done && <em>Best</em>} {bad ? "Failed" : score}
                  </b>
                ) : (
                  Math.round(100 * v) + "%"
                )}
                <small>
                  {ok ? ["2m 36s · ", "2m 06s · ", "1m 44s · "][j] : ""}$
                  {cost[j].toFixed(2)}
                </small>
                {done && !bad && (
                  <button
                    role="radio"
                    aria-checked={selected}
                    aria-label={
                      (selected ? "Using " : "Use ") +
                      model +
                      ", score " +
                      score
                    }
                    onClick={() => {
                      pick(j);
                      hold(true);
                    }}
                  >
                    {selected ? "✓ In use" : "Use this one"}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
export function RunDemos({ i }) {
  return (
    <div
      className="runDemo"
      onKeyDown={(e) => {
        if (e.key === "Escape") e.stopPropagation();
      }}
    >
      {i === 133 ? (
        <Launch />
      ) : i === 134 ? (
        <Race />
      ) : i === 136 ? (
        <Network />
      ) : (
        <Plan />
      )}
    </div>
  );
}
const places = [
  "API to build",
  "UI to build",
  "Docs to write",
  "API ready",
  "UI ready",
  "Docs drafted",
  "Tests pass",
  "Docs approved",
  "Shipped",
];
const dots = [
  [41, 54],
  [41, 154],
  [41, 254],
  [265, 54],
  [265, 154],
  [265, 254],
  [489, 104],
  [489, 254],
  [713, 179],
];
const transitions = [
  ["Build API", "Backend", [0], 80, 14.4, 1.26, "#08ae93"],
  ["Build UI", "Frontend", [1], 80, 114.6, 0.85, "#ec5387"],
  ["Write docs", "Docs", [2], 80, 214.8, 0.85, "#a567eb"],
  ["Integrate", "QA", [3, 4], 304, 64.5, 4.55, "#367dff"],
  ["Review docs", "Review", [5], 304, 214.8, 5.18, "#eba324"],
  ["Release", "Release", [6, 7], 528, 139.6, 8.25, "#2bbe74"],
] as const;
function Network() {
  const [t, resetTime] = useTimer(1e5),
    [paused, pause] = useState(false),
    [starts, set] = useState(Array(6).fill(null)),
    [open, show] = useState(-1),
    [base, offset] = useState(0);
  const root = useRef<HTMLDivElement>(null),
    auto = useRef<number[]>([]);
  const reset = () => {
    show(-1);
    set(Array(6).fill(null));
    auto.current = [];
    offset(0);
    resetTime();
  };
  const phase = starts.map((s, j) => (s === null ? -1 : t - s));
  const done = phase.map((a) => a >= 2.62),
    count = done.filter(Boolean).length;
  const available = (k: number) => k < 3 || done[k - 3];
  const token = (k: number) =>
    available(k) &&
    !transitions.some(
      (r, i) => r[2].some((n) => n === k) && starts[i] !== null,
    );
  const ready = transitions.map((r) => r[2].every(token));
  useEffect(() => {
    if (paused) return;
    if (count === 6 && t - starts[5] > 5.3) {
      reset();
      return;
    }
    const start = starts.map((s, j) => {
      if (s !== null || !ready[j]) return s;
      const due = auto.current[j] ?? base + transitions[j][5];
      if (t >= due) return t;
      return s;
    });
    if (start.some((s, i) => s !== starts[i])) set(start);
  }, [t, paused]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (
        e.key === "Escape" &&
        root.current?.closest(".detail") &&
        (root.current.contains(e.target as Node) ||
          (e.target === document.body &&
            starts.some((s) => s !== null) &&
            paused))
      ) {
        show(-1);
        e.stopPropagation();
      }
    };
    const outside = (e: PointerEvent) => {
      if (!(e.target as Element).closest(".rdNode,.rdPopup")) show(-1);
    };
    document.addEventListener("keydown", key, true);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", key, true);
      document.removeEventListener("pointerdown", outside);
    };
  }, [paused, starts]);
  const tokens = 3 - Number(starts[3] != null) - Number(starts[5] != null);
  return (
    <section className="rdBox rdNetwork" ref={root}>
      <header>
        <b>
          <span style={{ color: "#4e8bff" }}>⠿</span>　Ship v2.4
        </b>
        <small style={{ marginLeft: "auto" }}>
          ⛬  <b>{tokens}</b> {tokens === 1 ? "token" : "tokens"}　 ☑ {" "}
          <b>{count}/6</b> fired　
        </small>
        <button
          aria-label={paused ? "Play" : "Pause"}
          onClick={() => {
            if (paused) {
              offset(t);
              auto.current = transitions.map((r, i) =>
                ready[i]
                  ? t + (i === 0 ? 1.25 : 0.85)
                  : t + (i === 5 ? 4.5 : 3.9),
              );
            }
            pause(!paused);
          }}
        >
          {paused ? "▶" : "Ⅱ"}
        </button>
        <button aria-label="Reset" onClick={reset}>
          ↻
        </button>
      </header>
      <div className="rdNet" role="group" aria-label="Ship v2.4">
        <svg width="754" height="309" aria-hidden>
          <defs>
            <marker
              id="rdTip"
              markerWidth="4"
              markerHeight="4"
              refX="3"
              refY="2"
              orient="auto"
            >
              <path d="M0 0L4 2L0 4Z" fill="#bbb" />
            </marker>
          </defs>
          {transitions.map((r, j) => {
            let y = r[4] + 40,
              x = r[3];
            return [
              ...r[2].map((k) => {
                let [a, b] = dots[k];
                return (
                  "M" +
                  (a + 16) +
                  " " +
                  b +
                  "H" +
                  (x - 16) +
                  "V" +
                  y +
                  "H" +
                  (x - 7)
                );
              }),
              "M" + (x + 150) + " " + y + "h17",
            ].map((d, k) => (
              <g key={j + "-" + k}>
                <path
                  d={d}
                  fill="none"
                  stroke="#8885"
                  markerEnd="url(#rdTip)"
                />
                {phase[j] >= 0 && !done[j] && (
                  <circle r="1.7" fill="#488aff">
                    <animateMotion
                      dur="1.4s"
                      path={d}
                      repeatCount="indefinite"
                    />
                  </circle>
                )}
              </g>
            ));
          })}
        </svg>
        {dots.map(([x, y], i) => (
          <div className="rdDot" key={i} style={{ left: x - 41, top: y - 12 }}>
            <span
              style={{
                boxShadow:
                  i === 8
                    ? "inset 0 0 0 3px var(--card),inset 0 0 0 4px #8883"
                    : undefined,
              }}
            >
              {token(i) ? "▪" : ""}
            </span>
            {places[i]}
          </div>
        ))}
        {transitions.map(([label, agent, needs, left, top, , color], j) => {
          const state = done[j]
              ? "fired"
              : phase[j] >= 0
                ? phase[j] < 0.6 || phase[j] >= 2
                  ? "firing"
                  : "working"
                : ready[j]
                  ? "can fire"
                  : "needs inputs",
            text = {
              "can fire": "Ready",
              "needs inputs": "",
              firing: "Starting",
              working: "Working",
              fired: "Done",
            }[state];
          return (
            <React.Fragment key={label}>
              <button
                className="rdNode rdBox"
                aria-label={label + ", " + agent + " agent – " + state}
                aria-expanded={open === j}
                style={{ left, top }}
                onClick={() => show(open === j ? -1 : j)}
              >
                <div>
                  <strong style={{ color, background: color + "1a" }}>⠿</strong>
                  {agent} agent
                </div>
                <b>{label}</b>
                <div>
                  <span>
                    ○  {done[j] ? 0 : needs.filter(available).length}/
                    {needs.length} input{needs.length === 2 ? "s" : ""}
                  </span>
                  <span
                    style={{
                      marginLeft: "auto",
                      color: done[j] ? "#28935a" : "var(--rdBlue)",
                    }}
                  >
                    {done[j] ? "✓ " : ""}
                    {text}
                  </span>
                </div>
              </button>
              {open === j && (
                <div
                  role="dialog"
                  className="rdPopup rdBox"
                  style={{
                    left: Math.max(13, left - 67),
                    top: top > 125 ? undefined : top + 89,
                    bottom: top > 125 ? 318 - top : undefined,
                  }}
                >
                  <div>
                    <strong style={{ color }}>⠿</strong>
                    <div>
                      <b>{label}</b>
                      <small>{agent} agent</small>
                    </div>
                    <em style={{ marginLeft: "auto" }}>
                      {state[0].toUpperCase() + state.slice(1)}
                    </em>
                  </div>
                  <article>
                    <span>Needs</span>
                    <div>
                      {needs.map((k) => (
                        <div key={k}>
                          {token(k) ? "✓ " : "◌ "}
                          {places[k]}
                        </div>
                      ))}
                    </div>
                    <span>Gives</span>
                    {places[3 + j]}
                  </article>
                  {ready[j] && (
                    <button
                      onClick={() => {
                        show(-1);
                        set(starts.map((v, k) => (k === j ? t : v)));
                      }}
                    >
                      Fire
                    </button>
                  )}
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </section>
  );
}
const work = [
  "Read the brief",
  "Draft the copy",
  "Build the layout",
  "Write the tests",
  "Wire up Stripe",
  "Run tests and fix",
  "Open the pull request",
];
const estimate = [20, 40, 60, 30, 45, 35, 15],
  planned = [0, 20, 20, 60, 80, 125, 160],
  duration = [16, 52, 85, 28, 38, 55, 14],
  actual = [0, 17, 17, 70, 103, 142, 198],
  costs = [0.03, 0.23, 0.46, 0.1, 0.14, 0.31, 0.03],
  deps = [[], [0], [0], [1], [2], [3, 4], [5]];
const fmt = (s: number) =>
  Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
function Plan() {
  const [time] = useTimer(25.2),
    [hover, over] = useState(-1),
    [focus, select] = useState(-1),
    at = hover >= 0 ? hover : focus;
  const t = Math.min(212, Math.floor(time * 10) + 4),
    elapsed = actual.map((start, i) =>
      Math.max(0, Math.min(t - start, duration[i])),
    ),
    spent = costs.map((v, i) => (v * elapsed[i]) / duration[i]),
    total = spent.reduce((s, v) => s + v, 0),
    done = t === 212;
  const eta = done
      ? 212
      : t < 17
        ? 175
        : t < 103
          ? Math.max(172, t + 95)
          : t < 142
            ? 198
            : Math.max(192, Math.min(t + 15, 213)),
    delay = eta - 175,
    unit = delay > 5 ? 58 / 30 : 65.3 / 30,
    x = (s: number) => 218 + s * unit,
    flag = delay > 0 ? "#c26009" : delay < 0 ? "#198448" : "#777",
    bg = delay > 0 ? "#ff891e22" : delay < 0 ? "#27b06012" : "#8881";
  return (
    <section className="rdBox rdPlan">
      <header>
        <b>
          <span style={{ color: "var(--rdBlue)" }}>☷</span>　Plan vs actual
        </b>
          Ship the pricing page{" "}
        <small style={{ marginLeft: "auto" }}>
          Time  <b>{fmt(t)}</b> / 2:55　　 Cost  <b>${total.toFixed(2)}</b> /
          $1.03　
        </small>
        <em style={{ background: bg, color: flag }}>
          {delay > 0
            ? "+" + delay + "s " + (done ? "late" : "behind")
            : delay < 0
              ? -delay + "s ahead"
              : "On plan"}
        </em>
      </header>
      <div role="list" className="rdChart">
        {Array.from({ length: delay > 5 ? 8 : 7 }, (_, i) => (
          <div className="rdGrid" key={i} style={{ left: x((i + 1) * 30) }}>
            {fmt((i + 1) * 30)}
          </div>
        ))}
        <div className="rdAxis">STEP</div>
        {work.map((label, i) => {
          let started = t >= actual[i],
            end = elapsed[i] === duration[i],
            diff = elapsed[i] - estimate[i],
            left = x(actual[i]),
            related =
              at === -1 ||
              i === at ||
              deps[i].includes(at) ||
              deps[at].includes(i);
          const state = started
            ? (end ? "done in " : "running for ") +
              fmt(elapsed[i]) +
              " of " +
              fmt(estimate[i]) +
              " planned, $" +
              spent[i].toFixed(2)
            : "starts in about " + fmt(Math.max(0, planned[i] + delay - t));
          return (
            <div
              key={label}
              role="listitem"
              tabIndex={0}
              aria-label={label + ": " + state}
              onFocus={() => select(i)}
              onBlur={() => select(-1)}
              onMouseEnter={() => over(i)}
              onMouseLeave={() => over(-1)}
              className="rdBar"
              style={{
                opacity: related ? 1 : 0.38,
                background: i === at ? "#8881" : undefined,
              }}
            >
              <span style={{ color: started ? "var(--ink)" : "var(--rdDim)" }}>
                {!started ? "◌" : end ? "✓" : <i className="rdSpin" />}　{label}
              </span>
              <i
                style={{
                  left: x(planned[i]),
                  width: unit * estimate[i],
                  border: "1px dashed #8888",
                  background: "#8881",
                }}
              />
              <i
                style={{
                  left,
                  width: unit * Math.min(estimate[i], elapsed[i]),
                  background: "#ab7afa22",
                  border: elapsed[i] ? "1px solid #ab7afa44" : "",
                }}
              />
              {diff > 0 && (
                <i
                  style={{
                    left: left + unit * estimate[i],
                    width: unit * diff,
                    background: "#f8842526",
                    border: "1px solid #f8842540",
                  }}
                />
              )}
              <small
                style={{
                  left:
                    8 +
                    Math.max(
                      x(planned[i] + estimate[i]),
                      left + unit * elapsed[i],
                    ),
                }}
              >
                {fmt(started ? elapsed[i] : estimate[i])}{" "}
                {diff !== 0 && (end || diff > 0) && (
                  <em
                    style={{
                      background: diff > 0 ? "#ff891e22" : "#27b06012",
                      color: diff > 0 ? "#c26009" : "#198448",
                    }}
                  >
                    {diff > 0 ? "+" : "−"}
                    {Math.abs(diff)}s
                  </em>
                )}
                {i === at && started ? " · $" + spent[i].toFixed(2) : ""}
              </small>
            </div>
          );
        })}
        {at !== -1 && (
          <svg
            width="756"
            height="254"
            style={{ position: "absolute", top: 0, pointerEvents: "none" }}
          >
            {deps.flatMap((parents, i) =>
              parents
                .filter((j) => j === at || i === at)
                .map((j) => {
                  let a = x(actual[j] + duration[j]) - 8,
                    y = 53 + j * 32,
                    b = x(actual[i]),
                    h = i * 32 + 46;
                  return (
                    <g key={j + "-" + i}>
                      <path
                        d={"M" + a + " " + y + "V" + h + "H" + b}
                        stroke="#888"
                        fill="none"
                      />
                      <circle cx={a} cy={y} r={2} fill="gray" />
                      <circle cx={b} cy={h} r={2} fill="gray" />
                    </g>
                  );
                }),
            )}
          </svg>
        )}
        <div className="rdNow" style={{ left: x(t) }} />
        <div className="rdDeadline" style={{ left: x(175) }}>
          <em
            style={{
              left: delay < 0 ? 0 : undefined,
              right: delay >= 0 ? 0 : undefined,
            }}
          >
            Plan 2:55
          </em>
        </div>
        {delay !== 0 && (
          <div
            className="rdDeadline"
            style={{ left: x(eta), borderLeft: "1px solid " + flag + "77" }}
          >
            <em
              style={{
                left: delay >= 0 ? 0 : undefined,
                right: delay < 0 ? 0 : undefined,
                color: flag,
                background: bg,
              }}
            >
              {done ? "Done " : "ETA "}
              {fmt(eta)}
            </em>
          </div>
        )}
        <footer>
          ⬚  Plan　 <span style={{ color: "#c498fb" }}>▭</span>  Actual　{" "}
          <span style={{ color: "#ffa557" }}>▭</span>  Over plan
        </footer>
      </div>
    </section>
  );
}
