import React, { useState, useEffect, useRef } from "react";

import { Pane } from "./agent-controls";
import { useNotice } from "./insights";
import { icons } from "./assets";
const releases = [
  [
    "Shorter answers, a newer model and an order lookup before every answer",
    "Maya Chen",
    "3h ago",
    [
      ["Model", "Claude Sonnet 5 → Claude Sonnet 5.5"],
      ["Prompt", "Answers in at most four sentences"],
      ["New tool", "orders.lookup"],
    ],
  ],
  [
    "Clearer refund wording, and a person takes over after two failed answers",
    "Leo Park",
    "2d ago",
    [
      ["Prompt", "Refund policy in plain words"],
      ["Hand over to a person", "never → after 2 failed answers"],
    ],
  ],
  [
    "Lower temperature for steadier answers",
    "Maya Chen",
    "5d ago",
    [["Temperature", "0.7 → 0.2"]],
  ],
  [
    "Answers in German, French and Spanish",
    "Sam Rivera",
    "9d ago",
    [["Prompt", "Reply in the customer's language"]],
  ],
  [
    "Order status straight from the shop",
    "Leo Park",
    "14d ago",
    [["New tool", "shop.orderStatus"]],
  ],
  [
    "First release – triage and answers from the help center",
    "Sam Rivera",
    "21d ago",
    [],
  ],
] as const;
const fractions = [5, 25, 50, 100];
function Releases({ G, Resize }) {
  const [visible, show] = useState(true),
    [current, select] = useState(0),
    [phase, progress] = useState(0),
    [paused, pause] = useState(false),
    [left, seconds] = useState(5),
    [ticks, tick] = useState(0),
    [notify, notice] = useNotice();
  const live = phase === 4,
    rolled = phase === -1,
    active = !live && !rolled,
    portion = fractions[phase] ?? (live ? 100 : 0),
    tag = portion === 100 ? "all" : portion + " %",
    next = fractions[phase + 1];
  const labels = [
    live
      ? "Live"
      : rolled
        ? "Rolled back"
        : (paused ? "Paused" : "Rolling out") + " · " + tag,
    live ? "Retired" : "Live",
    "Rolled back",
    "Retired",
    "Retired",
    "Retired",
  ];
  const title = live
    ? "v15 is live for everyone"
    : rolled
      ? "v15 was rolled back"
      : paused
        ? "v15 is paused at " + tag
        : "v15 is rolling out";
  function promote() {
    progress(phase + 1);
    pause(false);
    seconds(next === 100 ? 6 : 8);
    notify(
      phase === 3
        ? "v15 is live for everyone"
        : next === 100
          ? "v15 goes to everyone"
          : "v15 takes " + next + " % of the runs",
    );
  }
  useEffect(() => {
    if (!active) return;
    const t = setInterval(() => {
      tick((v) => v + 1);
      if (!paused) seconds((v) => v - 1);
    }, 2000);
    return () => clearInterval(t);
  }, [paused, active, phase]);
  useEffect(() => {
    if (left <= 0 && active && !paused) promote();
  }, [left]);
  const [desc, author, time, changes] = releases[current];
  const tools = (
    <button
      className="insOutline"
      onClick={() =>
        notify(
          "New release – change the prompt, model or tools, then roll it out",
        )
      }
    >
      <G n={3} z={13} />
      New release
    </button>
  );
  const detail = (
    <div className="apRelInfo">
      <b>{desc}</b>
      <div>
        <span className="apTag" data-type={labels[current].split(" ")[0]}>
          {labels[current]}
        </span>{" "}
        {author} · {time}
      </div>
      {current === 2 && (
        <div>
          Thumbs down rose to 6.1 % at 25 % – above its 5 % gate, so it rolled
          back by itself
        </div>
      )}
      {current <= 2 && (
        <>
          <h4>Rollout</h4>
          <section>
            {(current === 2
              ? ["5 %", "25 %", "Rolled back"]
              : ["5 %", "25 %", "50 %", "Everyone"]
            ).map((text, j) => (
              <div key={j}>
                <span>
                  {current
                    ? time
                    : j <= phase
                      ? "now"
                      : j === phase + 1
                        ? paused
                          ? "Paused"
                          : "Next"
                        : ""}
                </span>
                <i className={current || j <= phase ? "done" : ""} />
                {text}
              </div>
            ))}
          </section>
        </>
      )}
      {!!changes.length && (
        <>
          <h4>What changed　{changes.length}</h4>
          <section>
            {changes.map(([field, value]) => (
              <div key={field}>
                <G n={14} z={14} />
                <small>{field}</small>
                {value}
              </div>
            ))}
          </section>
        </>
      )}
      {current <= 1 && (
        <>
          <h4>
            <span>+{current ? 1 : 2}　−1</span>Prompt
          </h4>
          <section className="acCard">
            <div>You are the support agent for Northwind.</div>
            <div className="minus">
              −　
              {current
                ? "Refunds follow policy RF-2."
                : "Answer as completely as you can."}
            </div>
            <div className="plus">
              +　
              {current
                ? "Refunds up to $200 are fine – above that, ask a person."
                : "Answer in at most four sentences. Offer details on request."}
            </div>
            {!current && (
              <>
                <div>Never promise a delivery date.</div>
                <div className="plus">
                  +　Look the order up before you answer anything about it.
                </div>
              </>
            )}
          </section>
        </>
      )}
    </div>
  );
  const a = 1855 + ticks * 8,
    b = 96 + ticks * 2;
  return (
    <Pane
      kind="release"
      name={"Release v" + (15 - current)}
      icon={<G n={24} z={13} />}
      visible={visible}
      show={show}
      G={G}
      Resize={Resize}
      tools={tools}
      details={detail}
    >
      <div className="apRelease">
        <div className="acCard apRoll">
          <div>
            <G n={22} z={21} />
            <div>
              <b>{title}</b>
              <small>Support agent</small>
            </div>
            {active && (
              <>
                <button
                  onClick={() => {
                    pause(!paused);
                    notify(
                      paused
                        ? "v15 is rolling out"
                        : "Paused at " +
                            tag +
                            " – nothing moves until you go on",
                    );
                  }}
                >
                  <G n={paused ? 27 : 26} z={12} />
                  {paused ? "Resume" : "Pause"}
                </button>
                <button
                  className="insOutline"
                  onClick={() => {
                    progress(-1);
                    notify("Rolled back – v14 serves everyone");
                  }}
                >
                  <G n={25} z={12} />
                  Roll back
                </button>
                <button onClick={promote}>
                  <G n={8} z={12} />
                  {phase === 3 ? "Finish" : "Promote to " + next + " %"}
                </button>
              </>
            )}
          </div>
          <div
            className="apTimeline"
            role="img"
            aria-label={portion + " % of the runs on v15"}
          >
            <div>
              <i style={{ width: portion + "%" }} />
            </div>
            {fractions.map((x) => (
              <span key={x} style={{ left: x + "%" }}>
                {x === 100 ? "All" : x + " %"}
              </span>
            ))}
          </div>
          <small>
            {live
              ? "Every gate held"
              : rolled
                ? ""
                : paused
                  ? "Waiting on you"
                  : (phase === 3 ? "Done" : "Next: " + next + " %") +
                    " in " +
                    left +
                    "s"}
          </small>
        </div>
        <div className="apMetrics">
          {[
            ["Metric", "v14", "v15", "Change", "Gate"],
            [
              "Runs",
              a.toLocaleString("en-US"),
              b.toLocaleString("en-US"),
              "",
              "",
            ],
            [
              "Success rate",
              "94.1 %",
              (96.6 + Math.sin(ticks) * 0.3).toFixed(1) + " %",
              "+2.5 pts",
              "≥ 93.0 %",
            ],
            ["Thumbs down", "3.2 %", "1.6 %", "−1.6 pts", "≤ 5.0 %"],
            ["Latency, p95", "6.8s", "4.8s", "−29.7 %", "≤ 8.0s"],
            ["Cost per run", "$0.042", "$0.050", "+20.0 %", "≤ $0.060"],
            ["Guardrail catches", "1.9 %", "1.1 %", "−0.8 pts", "—"],
          ].map(([m, x, y, z, g], i) => (
            <div key={i}>
              <span>{m}</span>
              <span>{x}</span>
              <b>{y}</b>
              <span>
                <em>{z}</em>
              </span>
              <span>{g}</span>
            </div>
          ))}
        </div>
        <h4>All releases</h4>
        {releases.map(([desc, who, when], j) => (
          <button
            key={j}
            aria-expanded={visible && current === j}
            tabIndex={j === current ? 0 : -1}
            onKeyDown={(e) => {
              const k = {
                ArrowUp: j - 1,
                ArrowDown: j + 1,
                Home: 0,
                End: releases.length - 1,
              }[e.key];
              if (k !== undefined) {
                e.preventDefault();
                const idx = Math.min(releases.length - 1, Math.max(0, k));
                e.currentTarget.parentElement
                  .querySelectorAll(".apReleaseRow")
                  [idx]?.focus();
              }
            }}
            className={"apReleaseRow " + (visible && j === current ? "on" : "")}
            aria-label={
              "v" +
              (15 - j) +
              " – " +
              desc +
              ". " +
              labels[j] +
              ", by " +
              who +
              ", " +
              when
            }
            onClick={() => {
              show(!visible || j !== current);
              select(j);
            }}
          >
            <code>v{15 - j}</code>
            <span>{desc}</span>
            <span>{who}</span>
            <span className="apTag" data-type={labels[j].split(" ")[0]}>
              {labels[j]}
            </span>
            <span>{when}</span>
          </button>
        ))}
      </div>
      {notice}
    </Pane>
  );
}
import { tasks } from "./agent-roadmap-data";
const states = ["On track", "At risk", "Needs you", "Done"],
  agents = [...new Set(tasks.map((t) => t.actor))],
  tone = ["#119552", "#f9871c", "#c17810", "#0078e9"],
  tints = [
    "#ff8222",
    "#179bff",
    "#0cba9b",
    "#9a55ff",
    "#199cff",
    "#0bb7b3",
    "#984aff",
    "#fa458d",
    "#0db7a3",
    "#0cb5af",
    "#e65a8a",
    "#9d51ff",
  ];
function Roadmap({ G }) {
  const [cursor, move] = useState(0),
    [focused, focusFilter] = useState("State"),
    [menu, show] = useState(false),
    [filter, choose] = useState<string[]>([]),
    [collapsed, fold] = useState([false, false]),
    [open, set] = useState(-1),
    [hover, point] = useState(-1),
    [xy, pos] = useState([0, 0]),
    wrap = useRef(null),
    anchor = useRef(null),
    links = useRef(null),
    bars = useRef([]),
    grid = useRef(null);
  const filters = [states, agents].map((items) =>
      items.filter((n) => filter.includes(n)),
    ),
    visible = tasks.filter((t) =>
      filters.every((f, j) => !f.length || f.includes(j ? t.actor : t.state)),
    );
  const current = visible[open],
    highlight = open >= 0 ? open : hover;
  const close = () => {
    show(false);
    anchor.current?.focus();
  };
  useEffect(() => {
    if (menu) links.current?.querySelector("button:enabled")?.focus();
  }, [menu]);
  useEffect(() => {
    const outside = (e) => {
      if (!wrap.current?.contains(e.target)) show(false);
      if (!grid.current?.contains(e.target)) set(-1);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);
  function clear() {
    move(0);
    choose([]);
    set(-1);
    point(-1);
  }
  function toggle(i, keep = false) {
    if (open === i && !keep) {
      set(-1);
      return;
    }
    const el = bars.current[i],
      parent = grid.current,
      rect = el.getBoundingClientRect(),
      outer = parent.getBoundingClientRect(),
      scale = outer.width / parent.offsetWidth;
    pos([
      Math.max(
        6,
        Math.min(
          (rect.left - outer.left) / scale + 5,
          parent.offsetWidth - 265,
        ),
      ),
      (rect.bottom - outer.top) / scale +
        (rect.bottom < outer.bottom - 132 ? 5 : -225),
    ]);
    set(i);
    el.focus({ preventScroll: true });
  }
  function arrows(e, items, j) {
    const idx = {
      ArrowDown: j + 1,
      ArrowUp: j - 1,
      Home: 0,
      End: items.length - 1,
    }[e.key];
    if (idx !== undefined) {
      e.preventDefault();
      items[Math.min(items.length - 1, Math.max(0, idx))]?.focus();
    }
  }
  return (
    <div
      className="insights apRoad"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          if (menu) close();
          else set(-1);
          e.stopPropagation();
        }
      }}
    >
      <div className="insBar">
        <b>Roadmap</b>
        <div ref={wrap}>
          <button
            ref={anchor}
            className="insOutline"
            aria-label="Filter"
            aria-expanded={menu}
            onClick={() => show(!menu)}
          >
            <G n={18} z={13} />
            Filter
            <G n={15} z={11} />
          </button>
          {!!filter.length && (
            <button aria-label="Clear filter" onClick={clear}>
              ×
            </button>
          )}
          {menu && (
            <div
              role="dialog"
              aria-label="Filter"
              ref={links}
              onKeyDown={(e) => {
                const items = Array.from(
                  e.currentTarget.querySelectorAll(
                    ":scope > section button:enabled",
                  ),
                );
                arrows(e, items, items.indexOf(document.activeElement));
                if (
                  ["ArrowLeft", "ArrowRight"].includes(e.key) &&
                  document.activeElement.hasAttribute("aria-expanded")
                ) {
                  const k = Array.from(
                    e.currentTarget.querySelectorAll("button[aria-expanded]"),
                  ).indexOf(document.activeElement);
                  fold(
                    collapsed.map((x, j) =>
                      j === k ? e.key === "ArrowLeft" : x,
                    ),
                  );
                }
              }}
            >
              <div className="insBar">
                <b>Filter</b>
                <button disabled={!filter.length} onClick={clear}>
                  Clear all
                </button>
              </div>
              {!!filter.length && (
                <div className="apChips">
                  {filter.map((n) => (
                    <button
                      key={n}
                      aria-label={"Remove " + n}
                      onClick={() => choose(filter.filter((x) => x !== n))}
                    >
                      {n} ×
                    </button>
                  ))}
                </div>
              )}
              {[states, agents].map((xs, k) => (
                <section key={k}>
                  <button
                    tabIndex={focused === (k ? "Agent" : "State") ? 0 : -1}
                    onFocus={() => focusFilter(k ? "Agent" : "State")}
                    aria-expanded={!collapsed[k]}
                    onClick={() =>
                      fold(collapsed.map((v, j) => (k === j ? !v : v)))
                    }
                  >
                    <G n={collapsed[k] ? 21 : 15} z={15} />
                    {k ? "Agent" : "State"} <span>{xs.length}</span>
                    {!!filters[k].length && (
                      <span>
                        {filters[k].length} filter
                        {filters[k].length === 1 ? "" : "s"}
                      </span>
                    )}
                  </button>
                  {!collapsed[k] && (
                    <div
                      role="group"
                      tabIndex={k === 1 ? 0 : undefined}
                      aria-label={k ? "Agent" : "State"}
                    >
                      {xs.map((n, j) => (
                        <button
                          key={n}
                          tabIndex={focused === n ? 0 : -1}
                          onFocus={() => focusFilter(n)}
                          role="checkbox"
                          aria-label={n}
                          aria-checked={filter.includes(n)}
                          onClick={() => {
                            move(0);
                            set(-1);
                            point(-1);
                            choose(
                              filter.includes(n)
                                ? filter.filter((x) => x !== n)
                                : filter.concat(n),
                            );
                          }}
                        >
                          <i>{filter.includes(n) ? "✓" : ""}</i>
                          <i style={{ background: (k ? tints : tone)[j] }} />
                          {n}
                        </button>
                      ))}
                    </div>
                  )}
                </section>
              ))}
            </div>
          )}
        </div>
      </div>
      {!visible.length ? (
        <div className="apNothing">
          Nothing matches these filters.{" "}
          <button onClick={clear}>Clear filters</button>
        </div>
      ) : (
        <div className="apRoadViewport" ref={grid}>
          <div onScroll={() => set(-1)} className="apRoadScroll">
            <div className="apCanvas">
              <div className="apCalendar">
                {Array.from({ length: 42 }, (_, j) => (
                  <span key={j}>
                    {(j === 7 || j === 37) && (
                      <em>{j === 7 ? "JUN" : "JUL"}</em>
                    )}
                    {j === 15 ? (
                      <b>Jun 9</b>
                    ) : j < 7 ? (
                      j + 25
                    ) : j < 37 ? (
                      j - 6
                    ) : (
                      j - 36
                    )}
                  </span>
                ))}
              </div>
              <div className="apToday" />
              <svg
                className="apLinks"
                width="100%"
                height="100%"
                aria-hidden="true"
              >
                {[
                  [1, 3],
                  [5, 12],
                  [6, 16],
                  [7, 19],
                  [8, 13],
                  [9, 14],
                  [10, 16],
                  [11, 18],
                ].map(([a, b]) => {
                  const y = visible.indexOf(tasks[a]),
                    v = visible.indexOf(tasks[b]);
                  if (y < 0 || v < 0) return null;
                  const x = (tasks[a].days + tasks[a].start) * 28.89 + 20,
                    w = tasks[b].start * 28.89 + 20,
                    m = x + (w - x) / 2;
                  return (
                    <path
                      key={a}
                      d={[
                        "M",
                        x,
                        y * 56 + 106,
                        "H",
                        m - 6,
                        "q6 0 6 6 V",
                        v * 56 + 100,
                        "q0 6 6 6 H",
                        w,
                      ].join(" ")}
                      fill="none"
                      stroke="#9b8bff"
                      strokeOpacity=".42"
                    />
                  );
                })}
              </svg>
              {visible.map((t, i) => {
                const id = tasks.indexOf(t),
                  ic = [
                    14, -1, 12, -1, 12, 1, -1, -1, 1, 15, -1, 14, -1, -1, 1, 5,
                    3, -1, 12, 4, -1,
                  ][id],
                  state = states.indexOf(t.state),
                  x = 16.5 + t.start * 28.89,
                  w = 7.2 + 28.89 * t.days;
                const start = () => toggle(i);
                return (
                  <div
                    className="apTask"
                    key={t.name}
                    style={{
                      opacity: highlight >= 0 && i !== highlight ? 0.26 : 1,
                      marginLeft: x,
                    }}
                    onMouseEnter={() => point(i)}
                    onMouseLeave={() => point(-1)}
                  >
                    <div
                      className="apLabel"
                      onClick={start}
                      style={{ width: t.width }}
                    >
                      {ic >= 0 ? (
                        <svg width={12} height={12} viewBox="0 0 24 24">
                          <path fill={"#" + icons[ic][2]} d={icons[ic][1]} />
                        </svg>
                      ) : (
                        <G n={id % 2 ? 24 : 29} z={12} />
                      )}
                      {t.name}
                      <span
                        style={{
                          background: tone[state] + "20",
                          color: tone[state],
                        }}
                      >
                        <G n={[8, 8, 26, 12][state]} z={10} />
                      </span>
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill={tints[agents.indexOf(t.actor)]}
                      >
                        {[1, 2, 3, 4, 5].map((j) => (
                          <circle
                            key={j}
                            cx={(j % 3) * 4 + 2}
                            cy={j * 2.1}
                            r={1.4}
                          />
                        ))}
                      </svg>
                    </div>
                    <button
                      tabIndex={cursor === i ? 0 : -1}
                      onFocus={() => move(i)}
                      ref={(e) => (bars.current[i] = e)}
                      aria-label={t.label}
                      aria-expanded={open === i}
                      style={{ width: w }}
                      onClick={start}
                      onKeyDown={(e) => {
                        if (e.key === "ArrowRight" || e.key === "ArrowLeft")
                          e.preventDefault();
                        arrows(e, bars.current.slice(0, visible.length), i);
                        let idx = bars.current.indexOf(document.activeElement);
                        if (open >= 0 && idx >= 0 && idx !== i)
                          requestAnimationFrame(() => toggle(idx, true));
                      }}
                    >
                      <i
                        style={{
                          width: t.percent + "%",
                          borderRightColor: state === 1 ? "#ff2682" : "#b8b1fc",
                        }}
                      />
                      {state === 1 && <em />}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
          {current && (
            <div
              role="group"
              aria-label={current.name + " progress"}
              className="apTip"
              style={{ left: xy[0], top: xy[1] }}
            >
              <b>{current.actor}</b>
              <span>{current.state}</span>
              <div>{current.progress}</div>
              {current.fields.map(
                (v, j) =>
                  j % 2 === 0 && (
                    <div key={j}>
                      {v}
                      <span>{current.fields[j + 1]}</span>
                    </div>
                  ),
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
export function Planning({ id, ...props }) {
  const Component = id === 213 ? Releases : id === 224 ? Roadmap : Schedules;
  return <Component {...props} />;
}

const jobs = [
  [
    "Competitor scan",
    "",
    "Northwind",
    "€3.10",
    "Check the nine makers' sites and shops for new prices, models and campaigns – and tell me what changed since last week.",
    [
      ["2 makers cut prices, 1 new model", "€3.42", "Done"],
      ["Nothing changed", "€2.80", "Done"],
      ["Three shops blocked the browser", "€1.20", "Failed"],
    ],
  ],
  [
    "Inbox triage",
    "Every 2 hours, 8:00 – 20:00",
    "Platform",
    "€0.18",
    "Sort new support emails: answer the easy ones, label the rest and put anything urgent in my Inbox.",
    [
      ["Answered 6, labeled 11", "€0.21", "Done"],
      ["1 refund over 50 € waits for you", "€0.16", "Needs you"],
    ],
  ],
  [
    "Standup notes",
    "Every weekday at 16:30",
    "Platform",
    "€0.26",
    "Collect what moved since yesterday from GitHub and Slack and post a short note in #platform.",
    [["Posted in #platform", "€0.24", "Done"]],
  ],
  [
    "Northwind numbers",
    "Every weekday at 7:45",
    "Northwind",
    "€0.42",
    "Refresh the client dashboard so it's ready before their team opens it at 8:30.",
    [["Dashboard ready 4 minutes later", "€0.40", "Done"]],
  ],
  [
    "Invoice reminders",
    "On the 1st of every month",
    "Internal",
    "€0.30",
    "Remind clients whose invoices are more than 14 days late – politely, once.",
    [["Stripe didn't answer – try again", "€0.02", "Failed"]],
  ],
  [
    "Weekly update",
    "Every Friday at 16:00",
    "Northwind",
    "€0.55",
    "Draft the weekly update for Priya – what shipped, what needs her answer – and ask me before sending it.",
    [["Draft waits for your OK", "€0.51", "Needs you"]],
  ],
  [
    "Nightly evals",
    "Every night at 2:00",
    "Evalkit",
    "€4.80",
    "Run the benchmark suite on the latest build and post the scores.",
    [["Scores up 1.2 on average", "€5.10", "Done"]],
  ],
] as const;
const colors = [
  "#ff8928",
  "#af51ff",
  "#a653ff",
  "#fa8722",
  "#aaa",
  "#ff8b2b",
  "#00b99b",
];
const minute = 60000,
  day = 1440 * minute,
  hhmm = (x) => new Date(x).toTimeString().slice(0, 5);
function recurrences(id, now, first) {
  const date = new Date(now),
    events = [];
  for (let k = -36; k <= 36; k++) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate() + k),
      dow = d.getDay(),
      weekday = dow !== 0 && dow !== 6;
    const times = [
      [],
      [8, 10, 12, 14, 16, 18, 20],
      weekday ? [16.5] : [],
      weekday ? [7.75] : [],
      d.getDate() === 1 ? [9] : [],
      dow === 5 ? [16] : [],
      [2],
    ][id];
    for (let time of times) events.push(+d + time * 60 * minute);
    if (id === 0 && k % 7 === 0) events.push(first + k * day);
  }
  return events;
}
function Schedules({ G, Resize }) {
  const [visible, show] = useState(true),
    [current, select] = useState(0),
    [pause, hold] = useState([6]),
    [skips, skip] = useState<string[]>([]),
    [now, clock] = useState(Date.now),
    [first] = useState(() => Date.now() + 6000),
    [started, run] = useState<Record<number, number>>({}),
    [notice, announce] = useState("");
  useEffect(() => {
    const timer = setInterval(() => clock(Date.now()), 500);
    return () => clearInterval(timer);
  }, []);
  const d = new Date(now),
    midnight = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const fmt = (t) => {
    let n = Math.floor((t - midnight) / day);
    return (
      (n === 0
        ? "Today"
        : n === 1
          ? "Tomorrow"
          : n === -1
            ? "Yesterday"
            : new Date(t).toLocaleDateString(
                "en-US",
                Math.abs(n) < 7
                  ? { weekday: "short" }
                  : { month: "short", day: "numeric" },
              )) +
      " " +
      hhmm(t)
    );
  };
  const due = (t) => {
    const min = (t - now) / minute;
    return min < 1
      ? "in a moment"
      : min < 60
        ? "in " + Math.round(min) + " min"
        : min < 2880
          ? "in " + Math.round(min / 60) + " h"
          : "in " + Math.round(min / 1440) + " days";
  };
  const schedule = jobs.map(([name, desc, project, cost, body, log], id) => {
    const list = recurrences(id, now, first),
      held = pause.includes(id);
    const full = id
      ? desc
      : "Every " +
        new Date(first).toLocaleDateString("en-US", { weekday: "long" }) +
        " at " +
        hhmm(first);
    const future = list.filter((t) => t > now),
      past = list.filter((t) => t <= now).reverse(),
      upcoming = future.slice(0, [first <= now ? 1 : 2, 5, 4, 4, 1, 2, 4][id]);
    const skipped = (t) => skips.includes(id + "-" + t),
      next = held ? Infinity : (future.find((t) => !skipped(t)) ?? Infinity);
    const latest =
        started[id] ??
        (!held && past[0] === first && !skipped(first) ? first : 0),
      progress = latest ? Math.max(0, Math.floor((now - latest) / 90)) : 100,
      running = progress < 100,
      done = latest && !running;
    return {
      id,
      name,
      full,
      project,
      cost,
      body,
      log,
      held,
      future,
      past,
      next,
      skipped,
      upcoming,
      progress,
      running,
      done,
      latest,
      last: done ? "Done" : log[0][2],
      verb: held ? "Resume" : "Pause",
    };
  });
  const ordered = schedule.slice().sort((a, b) => a.next - b.next),
    currentJob = schedule[current],
    ongoing = ordered.find((x) => x.running),
    next = ordered[0];
  const markers = schedule
    .flatMap((x) =>
      [
        ...x.past.slice(0, 3),
        ...x.future.slice(0, 5),
        ...(x.running && x.latest !== first ? [x.latest] : []),
      ]
        .filter(
          (t) =>
            t >= now - 240 * minute &&
            t < now + 480 * minute &&
            !x.skipped(t) &&
            (!x.held || (t <= now && x.id !== 6 && x.id !== 0)),
        )
        .map((t) => ({ x, t })),
    )
    .sort((a, b) => a.t - b.t);
  function choose(id) {
    show(true);
    select(id);
  }
  function toggle(id) {
    const item = schedule[id];
    hold(item.held ? pause.filter((x) => x !== id) : pause.concat(id));
    announce(item.name + ": " + (item.held ? "Resume" : "Paused"));
  }
  function start() {
    run({ ...started, [current]: Date.now() });
    announce(currentJob.name + ": Running now");
  }
  const {
    name,
    full,
    project,
    cost,
    body,
    log,
    held,
    past,
    running,
    verb,
    skipped,
    upcoming,
    done,
    latest,
  } = currentJob;
  const detail = (
    <div className="apJob">
      <div>
        <b>
          <i style={{ background: colors[current] }} />
          {name}
        </b>
        <small>
          {full} · {project}
        </small>
      </div>
      <div className="apJobActions">
        <button disabled={running} onClick={start}>
          <G n={27} z={12} />
          {running ? "Running now" : "Run now"}
        </button>
        <button className="insOutline" onClick={() => toggle(current)}>
          <G n={held ? 27 : 26} z={12} />
          {verb}
        </button>
        <small>{cost} per run</small>
      </div>
      <h4>What it does</h4>
      <div>{body}</div>
      <h4>Next runs</h4>
      {held ? (
        <small>Paused</small>
      ) : (
        <div className="acCard">
          {upcoming.map((t) => {
            let key = current + "-" + t,
              v = skipped(t),
              action = v ? "Restore" : "Skip";
            return (
              <div key={t}>
                {fmt(t)}
                <small>{v ? "Skipped" : due(t)}</small>
                <button
                  aria-label={action + ": " + fmt(t)}
                  onClick={() =>
                    skip(v ? skips.filter((x) => x !== key) : skips.concat(key))
                  }
                >
                  {action}
                </button>
              </div>
            );
          })}
        </div>
      )}
      <h4>Last runs</h4>
      <div className="acCard apPast">
        {!!done && latest !== first && (
          <div>
            <div>
              {log[0][0]}
              <small>
                {fmt(latest)} · {cost}
              </small>
            </div>
            <span>Done</span>
          </div>
        )}
        {log.map(([t, c, s], i) => (
          <div key={i}>
            <div>
              {t}
              <small>
                {fmt(past.filter((t) => t !== first)[i])} · {c}
              </small>
            </div>
            <span data-result={s}>{s}</span>
          </div>
        ))}
      </div>
    </div>
  );
  const percent = (t) => 100 * (1 / 3 + (t - now) / (720 * minute)) + "%",
    startLabel =
      Math.ceil((now - midnight - 240 * minute) / (120 * minute)) *
        120 *
        minute +
      midnight;
  return (
    <Pane
      kind="schedule"
      icon={<G n={16} z={13} />}
      name={name}
      G={G}
      Resize={Resize}
      visible={visible}
      show={show}
      details={detail}
      status={notice}
      tools={<span className="apTotal">{7 - pause.length} / 7</span>}
    >
      <div className="apSchedules">
        <h4>Around now</h4>
        <div className="acCard apScheduleChart">
          <span>{ongoing ? "6 actions" : "1 action"} / 10 min</span>Agent
          activity
          <div className="apGraph">
            <svg viewBox="0 0 600 75" preserveAspectRatio="none">
              <path
                d="M0 64L20 68L38 69L50 72L55 38Q57 35 64 51L72 64L89 59L104 65L127 67L142 60L149 33Q153 48 166 55L175 37Q185 53 200 64"
                fill="none"
                stroke="#1798ff"
                strokeWidth="1.4"
              />
              <circle cx="200" cy="64" r="7" fill="#1798ff33" />
              <circle cx="200" cy="64" r="3" fill="#1798ff" />
            </svg>
            {markers.map(({ x, t }) => (
              <button
                key={x.id + "-" + t}
                style={{ left: percent(t), color: colors[x.id] }}
                aria-label={
                  x.name +
                  ", " +
                  hhmm(t) +
                  ", " +
                  (x.running && x.latest === t
                    ? "Running now, " + x.progress + "%"
                    : t <= now
                      ? "Done"
                      : due(t))
                }
                onClick={() => choose(x.id)}
              >
                <i data-past={t < now} />
              </button>
            ))}
            {Array.from(
              { length: 6 },
              (_, i) => startLabel + i * 120 * minute,
            ).map((t) => (
              <small key={t} style={{ left: percent(t) }}>
                {hhmm(t)}
              </small>
            ))}
          </div>
          <div role="status">
            {ongoing
              ? "Running now: " + ongoing.name + " · " + ongoing.progress + "%"
              : next.held
                ? "Paused"
                : "Next: " +
                  next.name +
                  " · " +
                  hhmm(next.next) +
                  ", " +
                  due(next.next)}
          </div>
        </div>
        <h4>Schedules</h4>
        {ordered.map((x) => (
          <div
            key={x.id}
            className={
              "apJobRow" + (visible && x.id === current ? " chosen" : "")
            }
          >
            <button
              aria-current={visible && current === x.id ? "true" : undefined}
              onKeyDown={(e) => {
                const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
                if (step) {
                  e.preventDefault();
                  const buttons = e.currentTarget
                    .closest(".apSchedules")
                    .querySelectorAll(".apJobRow>button:first-child");
                  buttons[ordered.indexOf(x) + step]?.focus();
                }
              }}
              aria-label={
                x.name +
                ", " +
                x.full +
                ", " +
                (x.held ? "Paused" : "next " + fmt(x.next)) +
                ", last run " +
                x.last
              }
              onClick={() => choose(x.id)}
            >
              <i style={{ background: colors[x.id] }} />
              <b>{x.name}</b>
              <small>{x.full}</small>
              <span>
                {x.held ? "Paused" : fmt(x.next) + " "}
                <small>{!x.held && due(x.next)}</small>
              </span>
              <span data-result={x.last}>{x.last}</span>
              <span>{x.cost}</span>
            </button>
            <button
              role="switch"
              aria-label={x.name + ": " + x.verb}
              aria-checked={!x.held}
              onClick={() => toggle(x.id)}
            >
              <i />
            </button>
          </div>
        ))}
      </div>
    </Pane>
  );
}
