import React, { useState, useEffect, useRef } from "react";
const jobs = [
  [
    "Ingest pipeline",
    ["Loading", "Reading", "Embedding chunks", "Writing the index", "Done"],
  ],
  [
    "Refund review",
    ["Read", "Checking the order", "Processing the refund", "Done"],
  ],
  [
    "Weekly report",
    [
      "Read",
      "Drafting the summary",
      "Building 4 charts",
      "Checking numbers",
      "Formatting the PDF",
      "Done",
    ],
  ],
  [
    "Dependency upgrade",
    [
      "Read",
      "Running 212 tests",
      "Fixing 3 type errors",
      "Checking the build",
      "Done",
    ],
  ],
  [
    "Lead enrichment",
    [
      "Loading 420 leads",
      "Matching companies",
      "Finding titles",
      "Checking fields",
      "Adding scores",
      "Sending to CRM",
      "Done",
    ],
  ],
] as const;
const stepsAt = [
  [0, 0, 0, 5700, 11900],
  [0, 0, 5300, 10700],
  [0, 0, 2150, 7900, 14500, 17800],
  [0, 0, 5500, 11200, 16200],
  [0, 3500, 9500, 14200, 19900, 25600, 30700],
];
function Background() {
  const [opened, open] = useState(true),
    [tasks, set] = useState(() =>
      jobs.map((_, j) => ({ ms: 0, pause: j === 3, accepted: false })),
    ),
    [notice, announce] = useState("");
  const refs = useRef([]),
    trigger = useRef(null),
    frame = useRef(null);
  function details(t, j) {
    const step = stepsAt[j].findLastIndex((x) => x <= t.ms),
      total = jobs[j][1].length - 1;
    const waiting = !t.accepted && (j === 1 || (j === 4 && step === 3)),
      done = step === total;
    const line = waiting
      ? j === 1
        ? "Approve a $240 refund to Acme"
        : "Which CRM field gets the score?"
      : jobs[j][1][step];
    const status = done
      ? "Done"
      : waiting
        ? "Needs you"
        : t.pause
          ? "Paused"
          : "running";
    return { step, total, line, status, done, waiting };
  }
  useEffect(() => {
    const id = setInterval(
      () =>
        set((a) =>
          a.map((t, j) =>
            details(t, j).status === "running" ? { ...t, ms: t.ms + 150 } : t,
          ),
        ),
      150,
    );
    const outside = (e) => {
      if (!frame.current?.contains(e.target)) open(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => {
      clearInterval(id);
      document.removeEventListener("pointerdown", outside);
    };
  }, []);
  const stats = tasks.map(details),
    running = stats.filter((t) => t.status === "running").length,
    needs = stats.filter((t) => t.waiting).length;
  const counts = [
    running ? running + " running" : "",
    needs ? needs + (needs === 1 ? " needs you" : " need you") : "",
  ].filter(Boolean);
  function action(j) {
    const t = tasks[j],
      waiting = stats[j].waiting;
    set((a) =>
      a.map((v, k) =>
        k !== j
          ? v
          : waiting
            ? { ...v, accepted: true }
            : { ...v, pause: !v.pause },
      ),
    );
    announce(
      jobs[j][0] + (waiting ? " opened" : t.pause ? " resumed" : " paused"),
    );
  }
  const focus = (j) => {
    open(true);
    requestAnimationFrame(() => refs.current[j]?.focus());
  };
  return (
    <div className="rvDemo schJobs">
      <div className="rvBox schBar">
        ◩  <span>Acme / </span> <b>Agents</b>
        <div
          ref={frame}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.stopPropagation();
              open(false);
              trigger.current.focus();
              return;
            }
            if (!["ArrowDown", "ArrowUp", "End", "Home"].includes(e.key))
              return;
            e.preventDefault();
            const j = refs.current.findIndex((r) =>
              r?.parentElement?.contains(e.target),
            );
            focus(
              e.key === "End"
                ? 4
                : e.key === "Home"
                  ? 0
                  : e.key === "ArrowUp"
                    ? j === -1
                      ? 4
                      : Math.max(0, j - 1)
                    : Math.min(4, j + 1),
            );
          }}
        >
          <button
            className="schTrigger"
            ref={trigger}
            aria-label={"Background tasks: " + counts.join(", ")}
            aria-expanded={opened}
            onClick={(e) => {
              if (opened) open(false);
              else if (e.detail === 0) focus(0);
              else open(true);
            }}
          >
            <span style={{ color: "#0bb" }}>◦</span>
            {counts[0]}
            {counts[1] && (
              <>
                {" "}
                · <span style={{ color: "#e4a300" }}>●</span>
                {counts[1]}
              </>
            )}{" "}
            {opened ? "⌃" : "⌄"}
          </button>
          {opened && (
            <div
              className="rvBox schPanel"
              role="dialog"
              aria-label="Background tasks"
            >
              <header>BACKGROUND TASKS  {jobs.length}</header>
              {jobs.map(([name], j) => {
                const { line, status, step, total, waiting, done } = stats[j],
                  paused = tasks[j].pause;
                return (
                  <div className="schJob" key={j}>
                    <button
                      ref={(n) => (refs.current[j] = n)}
                      aria-label={
                        name +
                        " – " +
                        status +
                        ". " +
                        (done ? "" : line + ". ") +
                        step +
                        " of " +
                        total +
                        " steps"
                      }
                      onClick={() =>
                        waiting ? action(j) : announce(name + " opened")
                      }
                    >
                      <i
                        style={{
                          color: paused ? "#999" : done ? "#00ae88" : "#ed9500",
                        }}
                      >
                        {done
                          ? "✓"
                          : ["○", "◔", "◑", "◕"][
                              Math.floor((step * 4) / total)
                            ]}
                      </i>
                      <div>
                        <b>{name}</b>
                        <small>
                          {paused ? "Paused · " : ""}
                          {line}
                        </small>
                      </div>
                      {waiting ? (
                        <mark>Needs you</mark>
                      ) : (
                        <small>
                          {step}/{total}
                        </small>
                      )}
                    </button>
                    {!done && (
                      <button
                        className="schAction"
                        style={{ width: waiting ? 46.89 : 28 }}
                        aria-label={
                          waiting
                            ? "Open " + name + " – needs you"
                            : (paused ? "Resume " : "Pause ") + name
                        }
                        onClick={() => action(j)}
                      >
                        {waiting ? "Open" : paused ? "▷" : "Ⅱ"}
                      </button>
                    )}
                  </div>
                );
              })}
              <footer>
                <button
                  aria-label="Open Tasks"
                  onClick={() => announce("Open Tasks")}
                >
                  ☷  Open Tasks<span>›</span>
                </button>
              </footer>
            </div>
          )}
          <span
            role="status"
            style={{
              position: "absolute",
              left: "100%",
              top: 0,
              overflow: "hidden",
              width: 1,
              height: 1,
            }}
          >
            {notice}
          </span>
        </div>
      </div>
    </div>
  );
}
export function Schedule({ i, Brand }) {
  return i === 152 ? <Background /> : <Week Brand={Brand} />;
}
const agents = ["Claude Code", "Codex", "Gemini CLI"];
const jobsWeek = [
  [
    1,
    0,
    "Migrate auth to OAuth 2.1",
    "Move every login to PKCE and keep the old tokens working",
    63,
    210,
    140,
  ],
  [
    3,
    1,
    "Public API reference",
    "Every endpoint with a curl and an SDK example",
    38,
    52,
    45,
  ],
  [
    1,
    0,
    "Fix the flaky checkout suite",
    "Find why 12 tests fail one run in twenty and fix them",
    12,
    1,
    35,
  ],
  [
    6,
    2,
    "Support themes for October",
    "Cluster 480 tickets into themes, with quotes for each",
    480,
    0,
    25,
  ],
  [
    2,
    0,
    "Split billing into a service",
    "Move invoices, usage and webhooks out of the monolith",
    112,
    3,
    90,
  ],
  [
    3,
    2,
    "November changelog",
    "Everything merged since November 1, grouped for skimmers",
    46,
    0,
    20,
  ],
  [
    1,
    0,
    "Upgrade to React 19",
    "Bump every package and fix the breaking changes across the app",
    48,
    1,
    30,
  ],
  [
    2,
    1,
    "Triage 120 open issues",
    "Label, size and route every issue older than 30 days",
    120,
    0,
    25,
  ],
  [
    1,
    0,
    "Ship the v3.0 release",
    "Changelog, migration guide, tags and the npm publish",
    14,
    22,
    60,
  ],
  [
    14,
    0,
    "Q4 metrics report",
    "Signups, activation and churn with a one-page summary for the board",
    6,
    3,
    40,
  ],
  [
    3,
    2,
    "Rebuild help center search",
    "Index 340 articles and tune ranking on the top 50 queries",
    340,
    50,
    20,
  ],
] as const;
const weekdays = ["TUE 27", "WED 28", "THU 29"],
  hours = ["07:00", "12:00", "17:00"];
const initial = [-1, -1, -1, -1, -1, -1, 0, 1, 2, 3, 7];
const spots = [3, 1, 4, 4, 5, 6];
function Week({ Brand }) {
  const [places, place] = useState(initial),
    [auto, mode] = useState(true),
    [filter, select] = useState(-1),
    [info, show] = useState(null),
    [drag, pull] = useState(null),
    [hover, over] = useState(-2),
    [fly, animate] = useState(-1),
    [message, say] = useState("");
  const frame = useRef(null),
    pointer = useRef(null),
    switches = useRef([]),
    tip = useRef(null),
    locked = useRef(false);
  function close() {
    clearTimeout(tip.current);
    show(null);
    locked.current = false;
  }
  useEffect(() => {
    if (!auto) {
      animate(-1);
      return;
    }
    let timers = [];
    function loop() {
      const next = (fn, ms) => timers.push(setTimeout(fn, ms));
      for (let j = 0; j < 6; j++) {
        next(() => animate(j), 980 + 830 * j);
        next(
          () => {
            place((a) => a.map((x, k) => (k === j ? spots[j] : x)));
            animate(-1);
          },
          1650 + 830 * j,
        );
      }
      next(() => {
        say("Auto-schedule is done");
      }, 5900);
      next(() => {
        close();
        place(initial);
        say("");
        loop();
      }, 9600);
    }
    loop();
    return () => timers.forEach(clearTimeout);
  }, [auto]);
  useEffect(() => () => clearTimeout(tip.current), []);
  function change(v) {
    mode(v);
    close();
    if (v || auto) place(initial);
    say(v ? "" : "Auto-schedule is done");
  }
  const cards = (k) =>
    places
      .flatMap((pos, j) =>
        pos === k || (j === 0 && pos === 3 && k === 6) ? [j] : [],
      )
      .sort((a, b) => Number(b >= 6) - Number(a >= 6));
  const weight = (j, k) =>
    j === 0 && places[j] === 3 ? (k === 3 ? 60 : 80) : jobsWeek[j][6];
  const total = (k) => cards(k).reduce((t, j) => t + weight(j, k), 0);
  function coords(e) {
    const b = frame.current.getBoundingClientRect(),
      scale = 804 / b.width;
    return [(e.clientX - b.left) * scale, (e.clientY - b.top) * scale];
  }
  function hit(x, y) {
    return x <= 220 && x >= 0
      ? -1
      : x >= 270 && x <= 804 && y >= 74 && y < 550
        ? Math.floor((y - 74) / 160) * 3 + Math.floor((x - 270) / 179.33)
        : -2;
  }
  function details(el, j, k, stick = false) {
    clearTimeout(tip.current);
    if (locked.current && !stick) return;
    const r = el.getBoundingClientRect(),
      b = frame.current.getBoundingClientRect(),
      scale = 804 / b.width;
    const x = (r.left - b.left) * scale,
      y = (r.top - b.top) * scale;
    show({ j, k, left: Math.min(536, x), top: y < 258 ? y + 70 : y - 226 });
    locked.current = stick;
  }
  function move(j, k) {
    if (k === -2 || k === places[j]) return;
    if (
      k >= 0 &&
      (cards(k).length >= 2 || total(k) + jobsWeek[j][6] > 100) &&
      !(j === 0 && k === 3 && total(k) <= 40 && total(6) <= 20)
    ) {
      say("Not enough room in this session");
      return;
    }
    place((a) => a.map((pos, n) => (j === n ? k : pos)));
    say(jobsWeek[j][2] + (k < 0 ? " returned to the queue" : " scheduled"));
  }
  function card(j, k, ghost = false) {
    const [icon, agent, title, desc, a, b] = jobsWeek[j],
      pct = weight(j, k),
      part = j === 0 && places[0] === 3 ? (k === 3 ? "1/2" : "2/2") : "";
    const name = [title, part, agents[agent], "·", desc, a, b || "", pct + "%"]
      .filter(Boolean)
      .join(" ");
    const selected = info?.j === j && info.k === k;
    return (
      <div
        key={j}
        className="schCard rvBox"
        role={ghost ? undefined : "button"}
        aria-expanded={ghost ? undefined : selected}
        tabIndex={ghost ? undefined : 0}
        aria-label={name}
        style={{
          opacity: ghost
            ? 1
            : fly === j || drag?.j === j
              ? 0.08
              : (filter >= 0 && filter !== agent) || k === 0
                ? 0.44
                : 1,
        }}
        onPointerEnter={(e) => {
          if (ghost || pointer.current) return;
          const el = e.currentTarget;
          tip.current = setTimeout(() => {
            if (el.isConnected) details(el, j, k);
          }, 420);
        }}
        onPointerLeave={() => {
          if (!locked.current) close();
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            if (selected && locked.current) close();
            else details(e.currentTarget, j, k, true);
          }
        }}
        onPointerDown={(e) => {
          if (e.button || ghost) return;
          e.preventDefault();
          e.currentTarget.setPointerCapture(e.pointerId);
          close();
          const [x, y] = coords(e);
          pointer.current = { x, y, j, k };
        }}
        onPointerMove={(e) => {
          const p = pointer.current;
          if (!p || p.j !== j) return;
          const [x, y] = coords(e);
          if (Math.hypot(x - p.x, y - p.y) > 5) {
            mode(false);
            pull({ x, y, j, k });
            over(hit(x, y));
          }
        }}
        onLostPointerCapture={() => {
          pointer.current = null;
          pull(null);
          over(-2);
        }}
        onPointerUp={(e) => {
          if (!pointer.current) return;
          if (drag) move(j, hover);
          else details(e.currentTarget, j, k, true);
          pointer.current = null;
          pull(null);
          over(-2);
        }}
      >
        <div>
          <Brand n={icon} z={13} decorative />
          <b>{title}</b>
          {part && <span>{part}</span>}
        </div>
        <small>
          {agents[agent]} · {desc}
        </small>
        <footer>
          <span>{a}</span>
          {!!b && <span>{b}</span>}
          <em>{pct}%</em>
        </footer>
      </div>
    );
  }
  const waiting = cards(-1),
    entry = info && jobsWeek[info.j];
  return (
    <div
      ref={frame}
      className="rvDemo schWeek"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          close();
          pull(null);
          pointer.current = null;
          over(-2);
        }
      }}
      onPointerDown={(e) => {
        if (!e.target.closest(".schCard")) close();
      }}
    >
      <header>
        <b>This week</b>  5-hour sessions
        <div role="group" aria-label="Show one agent's tasks">
          {agents.map((a, j) => (
            <button
              key={a}
              aria-label={a}
              aria-pressed={filter === j}
              onClick={() => select(j === filter ? -1 : j)}
            >
              <Brand n={[0, 10, 7][j]} z={14} decorative />
            </button>
          ))}
        </div>
        <span>
          {jobsWeek.filter((x) => filter < 0 || x[1] === filter).length} tasks
        </span>
        <div role="radiogroup" aria-label="Scheduling">
          {["Auto", "Manual"].map((name, j) => (
            <button
              ref={(n) => (switches.current[j] = n)}
              key={name}
              role="radio"
              aria-label={name}
              aria-checked={auto === !j}
              tabIndex={auto === !j ? 0 : -1}
              onClick={() => change(!j)}
              onKeyDown={(e) => {
                if (e.key.startsWith("Arrow")) {
                  e.preventDefault();
                  change(!!j);
                  switches.current[1 - j].focus();
                }
              }}
            >
              {j ? "Manual" : "✦  Auto"}
            </button>
          ))}
        </div>
      </header>
      <section>
        <div className="schWait" data-over={hover === -1}>
          <header>
            To schedule<span>{waiting.length - (fly >= 0 ? 1 : 0)}</span>
          </header>
          {waiting.map((j) => card(j, -1))}
          {!waiting.length && <p>Everything's scheduled</p>}
        </div>
        <div role="grid" aria-label="This week">
          <div role="row">
            {weekdays.map((d) => (
              <div role="columnheader" key={d}>
                {d}
              </div>
            ))}
          </div>
          {hours.map((h, r) => (
            <div role="row" key={r}>
              <div role="rowheader">{h}</div>
              {weekdays.map((_, c) => {
                const k = r * 3 + c;
                return (
                  <div
                    role="gridcell"
                    aria-label={
                      cards(k).length
                        ? undefined
                        : "0% of the session limit booked"
                    }
                    key={k}
                    data-over={hover === k}
                  >
                    {cards(k).map((j) => card(j, k))}
                    <div className="schLoad">
                      <div style={{ width: total(k) + "%" }} />
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </section>
      {fly >= 0 && (
        <div
          key={fly}
          className="schFloat"
          style={{
            "--dx": 270 + (spots[fly] % 3) * 179.33 + "px",
            "--dy":
              Math.floor(spots[fly] / 3) * 160 +
              ([0, 1, 3, 5].includes(fly) ? 67 : 0) +
              "px",
          }}
        >
          {card(fly, -1, true)}
        </div>
      )}
      {drag && (
        <div
          className="schFloat"
          style={{
            left: drag.x - 92,
            top: drag.y - 28,
            animation: "none",
            width: 184,
          }}
        >
          {card(drag.j, drag.k, true)}
        </div>
      )}
      {entry && (
        <div
          className="rvBox schDetail"
          style={{ left: info.left, top: info.top }}
        >
          <b>{entry[2]}</b>
          <p>{entry[3]}</p>
          <div>
            Agent <span>{agents[entry[1]]}</span>Session{" "}
            <span>
              {info.k < 0
                ? "Not scheduled yet"
                : weekdays[info.k % 3] + " " + hours[Math.floor(info.k / 3)]}
            </span>
            {info.j === 1 ? "Pages" : "Items"} <span>{entry[4]}</span>
            {!!entry[5] && (
              <>
                {info.j === 1 ? "Endpoints" : "Files"} <span>{entry[5]}</span>
              </>
            )}
            Needs <span>{weight(info.j, info.k)}% of a session</span>
          </div>
          <small>
            {info.k < 0
              ? "Drag it into a session to book it"
              : "Drag to move this task"}
          </small>
        </div>
      )}
      <span className="schLive" aria-live="polite">
        {message}
      </span>
    </div>
  );
}
