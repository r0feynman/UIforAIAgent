import { GoogleDriveIcon, SlackIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import React, { useRef, useState, useEffect, useLayoutEffect } from "react";

// Half-hour samples read with the public heatmap's keyboard navigation.
const occupancy = [
  [
    8, 13, 10, 6, 4, 6, 15, 11, 0, 0, 8, 10, 19, 18, 27, 30, 47, 42, 55, 57, 87,
    86, 92, 93, 100, 100, 100, 99, 99, 100, 100, 96, 72, 75, 90, 91, 74, 72, 46,
    47, 38, 33, 20, 23, 16, 15, 8, 10,
  ],
  [
    29, 31, 69, 64, 85, 88, 87, 87, 68, 69, 36, 38, 18, 13, 5, 8, 14, 11, 15,
    19, 16, 16, 25, 22, 25, 27, 21, 16, 16, 21, 22, 21, 18, 20, 15, 15, 9, 5,
    11, 14, 5, 3, 4, 8, 9, 8, 16, 14,
  ],
  [
    1, 5, 1, 0, 3, 6, 10, 10, 1, 0, 2, 4, 4, 1, 17, 22, 30, 29, 47, 47, 74, 73,
    70, 67, 72, 76, 74, 72, 81, 84, 90, 87, 61, 59, 76, 78, 48, 46, 25, 30, 17,
    14, 5, 5, 8, 7, 0, 0,
  ],
  [
    25, 29, 40, 38, 25, 24, 30, 30, 29, 27, 40, 45, 52, 50, 52, 54, 76, 74, 67,
    66, 68, 72, 70, 68, 67, 71, 72, 68, 52, 52, 62, 62, 47, 46, 49, 54, 51, 48,
    39, 40, 42, 38, 22, 23, 28, 31, 37, 35,
  ],
  [
    87, 88, 78, 76, 17, 17, 3, 7, 8, 6, 1, 4, 8, 4, 0, 1, 0, 1, 4, 4, 17, 21,
    49, 44, 50, 52, 39, 37, 17, 19, 3, 6, 5, 2, 2, 4, 6, 1, 0, 0, 1, 2, 8, 8, 8,
    9, 29, 24,
  ],
  [
    0, 0, 1, 3, 4, 3, 2, 5, 3, 0, 24, 26, 71, 71, 72, 74, 26, 28, 6, 2, 0, 1, 0,
    0, 1, 5, 4, 4, 1, 0, 6, 7, 13, 8, 41, 45, 40, 39, 18, 20, 11, 11, 0, 0, 0,
    1, 0, 0,
  ],
];
const people = [
  ["Support agent", 40, 13, 100, 1175, 13, "4m 04s"],
  ["Research agent", 16, 2, 91, 315, 2, "38s"],
  ["Code reviewer", 12, 15, 84, 266, 15, "18s"],
  ["Triage agent", 24, 8, 73, 721, 8, "None"],
  ["Billing agent", 8, 0, 88, 103, 0, "26s"],
  ["Report writer", 6, 7, 75, 48, 6, "None"],
] as const;
const colors = [
  "#0090ff",
  "#8260ff",
  "#25b779",
  "#fb9600",
  "#ff549b",
  "#0cc7dd",
];
const hour = (n: number) =>
  String(Math.floor(n)).padStart(2, "0") + ":" + (n % 1 ? "30" : "00");
const bounded = (n, min, max) => Math.max(min, Math.min(max, n));
function useTick(ms = 2000) {
  const [tick, advance] = useState(0);
  useEffect(() => {
    const id = setInterval(() => advance((n) => n + 1), ms);
    return () => clearInterval(id);
  }, [ms]);
  return tick;
}
function Mark({ id }) {
  const pattern = [0x1d7, 0x155, 0x172, 0x12d, 0x1bb, 0x17e][id % 6];
  return (
    <span
      aria-hidden="true"
      className="opMark"
      style={{ color: colors[id % 6] }}
    >
      {Array.from({ length: 9 }, (_, j) => (
        <i key={j} style={{ opacity: pattern & (1 << j) ? 1 : 0.22 }} />
      ))}
    </span>
  );
}
export function usePanel(shown = false) {
  const [open, show] = useState(shown),
    toggle = useRef<HTMLButtonElement>(null),
    restore = useRef(false);
  useLayoutEffect(() => {
    if (!open && restore.current) toggle.current?.focus();
    restore.current = false;
  }, [open]);
  return { open, show, toggle, restore };
}
export function Panel({
  kind,
  tab,
  panel,
  G,
  Separator,
  children,
  initial = 380,
  min = 300,
  max = 560,
}) {
  const [width, resize] = useState(initial);
  const close = () => {
    panel.restore.current = true;
    panel.show(false);
  };
  return (
    <div className={"opDock" + (panel.open ? "" : " folded")}>
      <div className="opClip" inert={!panel.open || undefined}>
        <aside style={{ width: (width * 1300) / 1440 - 12 }}>
          <Separator
            width={width}
            setWidth={resize}
            initial={initial}
            min={min}
            max={max}
            label={"Resize " + kind}
          />
          <header>
            <div
              role="tablist"
              aria-label={kind[0].toUpperCase() + kind.slice(1)}
            >
              <button
                role="tab"
                aria-selected="true"
                onKeyDown={(e) => {
                  if (e.key === "Delete") {
                    e.preventDefault();
                    close();
                  }
                }}
              >
                <G n={kind === "agent" ? 9 : 6} z={13} />
                <span>{tab}</span>
              </button>
              <button tabIndex={-1} aria-label={"Close " + tab} onClick={close}>
                ×
              </button>
            </div>
            <button
              className="opToggle"
              aria-label={"Close " + kind}
              onClick={() => panel.show(false)}
            >
              <G n={22} z={14} />
            </button>
          </header>
          <div className="opPaper">
            <section role="tabpanel">{children}</section>
          </div>
        </aside>
      </div>
    </div>
  );
}
function move(event, j) {
  const rows = [
    ...event.currentTarget.parentElement.querySelectorAll(":scope > button"),
  ];
  const target = {
    ArrowUp: Math.max(0, j - 1),
    ArrowDown: Math.min(rows.length - 1, j + 1),
    Home: 0,
    End: rows.length - 1,
  }[event.key];
  if (target != null) {
    event.preventDefault();
    rows[target]?.focus({ preventScroll: true });
    rows[target]?.scrollIntoView({ block: "nearest" });
  }
}
function HeatMap({ idx, minute, values }) {
  const [cursor, set] = useState(null);
  const now = (idx * 100) / 48;
  function key(e) {
    const [r, c] = cursor || [0, idx];
    const next = {
      ArrowRight: [r, Math.min(47, c + 1)],
      ArrowLeft: [r, Math.max(0, c - 1)],
      ArrowUp: [Math.max(0, r - 1), c],
      ArrowDown: [Math.min(5, r + 1), c],
      Escape: null,
      Home: [r, 0],
      End: [r, 47],
    };
    if (e.key in next) {
      e.preventDefault();
      e.stopPropagation();
      set(next[e.key]);
    }
  }
  const [r, c] = cursor || [0, 0];
  const value = c === idx ? values[r] : occupancy[r][c];
  const time = hour(c / 2) + (c > idx ? " · expected" : "");
  return (
    <div className="opHeatBox opBorder">
      <div
        className="opHeat"
        role="img"
        aria-label="How busy each of 6 agents was, half hour by half hour today – arrow keys go through the squares"
        tabIndex={0}
        onBlur={() => set(null)}
        onKeyDown={key}
        onMouseLeave={() => set(null)}
      >
        {occupancy.map((row, j) => (
          <div className="heatRow" key={j}>
            <Mark id={j} />
            {row.map((v, k) => {
              const n = k === idx ? values[j] : v;
              return (
                <i
                  key={k}
                  onMouseEnter={() => set([j, k])}
                  onMouseLeave={() => set(null)}
                  className={cursor && j === r && c === k ? "lit" : ""}
                  style={{
                    backgroundColor:
                      n < 4
                        ? "var(--opSoft)"
                        : "rgba(0,144,255," +
                          [0.21, 0.44, 0.68, 1][
                            Math.min(3, Math.floor(n / 25))
                          ] +
                          ")",
                    opacity: k > idx ? 0.46 : 1,
                  }}
                />
              );
            })}
          </div>
        ))}
        <div className="heatClock">
          <span>00:00</span>
          <span>06:00</span>
          <span>12:00</span>
          {idx < 35 && idx > 30 ? null : <span>18:00</span>}
          <b style={{ left: now + "%" }}>{minute}</b>
        </div>
        {cursor && (
          <div
            className="heatBubble"
            style={{
              left:
                "clamp(99px,calc(23px + (100% - 23px) * " +
                (c + 0.5) / 48 +
                "),100% - 101px)",
              top: "calc((100% - 19px) * " + r / 6 + " - 5px)",
            }}
          >
            {value} % · {people[r][0]} · {time}
          </div>
        )}
      </div>
      <p>
        <span>2,628 runs today · 6 agents</span>
        <span>Paler squares are expected</span>
      </p>
      <span className="opSr" aria-live="polite">
        {cursor &&
          value +
            " % of its limit, " +
            people[r][0] +
            " · " +
            time +
            (value >= 95 ? ", at its limit" : "")}
      </span>
    </div>
  );
}
function Person({ index: j, values, idx }) {
  if (j === null)
    return (
      <div className="opEmpty">
        <span>♧</span>
        <b>Nothing open</b>Pick an agent to see its day hour by hour.
      </div>
    );
  const [name, limit, peak, busy, runs, most, wait] = people[j];
  const load = values[j];
  return (
    <div className="opPerson" key={j}>
      <strong>
        <Mark id={j} />
        {name}
        {j === 0 && <small>6h at limit</small>}
      </strong>
      <p>Up to {limit} runs at once</p>
      <h4>Today</h4>
      <div className="opStats">
        {[
          [
            "Now",
            load + " %",
            Math.round((load * limit) / 100) + " of " + limit,
          ],
          ["Peak", hour(peak), busy + " %"],
          ["Runs", runs.toLocaleString("en-US"), "most at " + hour(most)],
          ["Longest wait", wait, ""],
        ].map(([name, v, s]) => (
          <div key={name}>
            {name}
            <p>
              <b>{v}</b> {s}
            </p>
          </div>
        ))}
      </div>
      <h4>Hour by hour</h4>
      <div className="opBars opBorder">
        <div>
          {Array.from({ length: 24 }, (_, h) => {
            const [a, b] = occupancy[j].slice(h * 2, h * 2 + 2);
            return (
              <i
                key={h}
                style={{
                  height: Math.max(4, (a + b) / 2) + "%",
                  opacity: h * 2 > idx ? 0.3 : 1,
                }}
                className={h === Math.floor(idx / 2) ? "now" : ""}
              />
            );
          })}
        </div>
        <div className="heatClock">
          {[0, 6, 12, 18].map((h) => (
            <span key={h}>{hour(h)}</span>
          ))}
        </div>
      </div>
      <h4>At its limit</h4>
      <div className="opLimit">
        {j
          ? "Not at its limit today"
          : "1   11:00 – 17:00   waits up to 4m 04s"}
      </div>
    </div>
  );
}
export function Workload({ G, Separator }) {
  const [ready, appear] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => appear(true), 50);
    return () => clearTimeout(timer);
  }, []);
  const [chosen, select] = useState(null),
    panel = usePanel(),
    tick = useTick();
  const clock = new Date(),
    iso = clock.toTimeString().slice(0, 5),
    idx = 2 * clock.getHours() + Math.floor(clock.getMinutes() / 30);
  const values = occupancy.map((row, j) =>
    bounded(
      Math.round(
        (row[idx] + row[idx ^ 1]) / 2 + Math.sin(tick * 1.6 + j * 0.41) * 2,
      ),
      0,
      100,
    ),
  );
  return (
    <>
      <div className="opMain">
        <header>
          Workload
          {!panel.open && (
            <button
              ref={panel.toggle}
              className="opToggle"
              aria-label="Open agent"
              onClick={() => panel.show(true)}
            >
              <G n={22} z={15} />
            </button>
          )}
        </header>
        <div className="opScroll">
          <div className="opLoad">
            <h4>Today</h4>
            <div className="opKpis">
              {[
                ["Runs", "2,628", "+12 % on yesterday"],
                ["Busiest hour", "12:00", "246 runs"],
                ["Longest wait", "4m 04s", "Support agent · 12:00"],
              ].map(([title, v, n], k) => (
                <div className="opBorder" key={title}>
                  <strong>
                    <G n={k === 0 ? 6 : 12} z={12} />
                    {title}
                  </strong>
                  <div>
                    <b>{v}</b>
                    <span>{n}</span>
                  </div>
                </div>
              ))}
            </div>
            <h4>
              Activity
              <span>
                Less{" "}
                {[0, 1, 2, 3, 4].map((j) => (
                  <i key={j} style={{ opacity: j * 0.24 + 0.04 }} />
                ))}{" "}
                At limit
              </span>
            </h4>
            <HeatMap idx={idx} minute={iso} values={values} />
            <h4>Agents</h4>
            <div className="opRows opBorder">
              <div>
                <span />
                <span>Now</span>
                <span>Peak</span>
                <span>Runs</span>
              </div>
              {people.map(([name, limit, peak, busy, runs], j) => {
                const val = values[j],
                  count = runs.toLocaleString("en-US");
                return (
                  <button
                    key={name}
                    aria-label={
                      name +
                      " – " +
                      val +
                      " % of its limit now, " +
                      (!j ? "at its limit for 6 hours today, " : "") +
                      "peak at " +
                      hour(peak) +
                      ", " +
                      count +
                      " runs"
                    }
                    aria-pressed={j === chosen}
                    onKeyDown={(e) => move(e, j)}
                    onClick={() => {
                      const deselect = panel.open && j === chosen;
                      select(deselect ? null : j);
                      panel.show(!deselect);
                    }}
                  >
                    <span>
                      <Mark id={j} />
                      {name}
                      {!j && <small>6h at limit</small>}
                      <em>
                        <i style={{ width: (ready ? val : 0) + "%" }} />
                      </em>
                    </span>
                    <span>{val} %</span>
                    <span>{hour(peak)}</span>
                    <span>{count}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <Panel
        kind="agent"
        tab={people[chosen]?.[0] || "Agent"}
        panel={panel}
        G={G}
        Separator={Separator}
      >
        <Person index={chosen} values={values} idx={idx} />
      </Panel>
    </>
  );
}

// Start offsets are seconds on the demo clock, relative to the first frame.
const runTypes = [
  [
    "Triage agent",
    "Claude Haiku",
    "Read ticket",
    "Classify",
    "Route",
    2,
    2100,
    0.01,
  ],
  [
    "Research agent",
    "Claude Sonnet",
    "Plan search",
    "Call tools",
    "Summarize",
    5,
    8600,
    0.07,
  ],
  [
    "Billing agent",
    "GPT-4.1",
    "Check policy",
    "Approve refund",
    "Issue refund",
    6,
    4300,
    0.05,
  ],
  [
    "Writer agent",
    "Claude Sonnet",
    "Gather context",
    "Draft reply",
    "Tone check",
    9,
    38200,
    0.42,
  ],
  [
    "QA reviewer",
    "Gemini Flash",
    "Check facts",
    "Score reply",
    "Send",
    4,
    9900,
    0.04,
  ],
] as const;
const testTickets = [
  "Invoice copy",
  "Change address",
  "Damaged item",
  "Where is my parcel?",
];
function execution(
  id: string,
  title: string,
  type: number,
  start: number,
  trigger: string,
  parent = "",
  duration: number = runTypes[type][5],
  appear = start,
) {
  return { id, title, type, start, trigger, parent, duration, appear };
}
const initialRuns = [
  execution("digest", "Weekly support digest", 3, -7.55, "Schedule"),
  execution("ticket", "Ticket #4821 · Refund request", 0, -2.8, "Webhook"),
  execution("order", "Look up order #1043", 1, -0.8, "Handoff", "ticket"),
  execution("review", "Review digest", 4, 1.45, "Handoff", "digest", 4, 0),
  execution("parcel", "Ticket #4822 · Parcel missing", 0, 2.1, "Webhook"),
  execution("refund", "Refund $240 · order #1043", 2, 3.7, "Handoff", "order"),
  execution("carrier", "Carrier tracking #4822", 1, 4.3, "Handoff", "parcel"),
  execution("pricing", "Competitor pricing scan", 1, 11.1, "Schedule", "", 15),
];
const labelClock = (n: number) => new Date(n).toTimeString().slice(0, 8);
const compactTokens = (n: number) =>
  n >= 1000 ? (n / 1000).toFixed(1) + "k" : String(n);
function useDemoClock() {
  const [now, advance] = useState(0),
    [live, setLive] = useState(true);
  useEffect(() => {
    if (!live) return;
    let prev = performance.now();
    const timer = setInterval(() => {
      const t = performance.now();
      const dt = Math.min(1, (t - prev) * 0.0015);
      prev = t;
      advance((n) => n + dt);
    }, 90);
    return () => clearInterval(timer);
  }, [live]);
  return { now, live, setLive };
}
export function Executions({ G, Separator }) {
  const panel = usePanel(true),
    { now, live, setLive } = useDemoClock();
  const [epoch] = useState(Date.now);
  const [active, pick] = useState("order"),
    [manual, add] = useState([]),
    [retry, restart] = useState<number | null>(null);
  const [answer, respond] = useState(null),
    [auto, follow] = useState(true);
  const [toast, say] = useState("");
  const list = useRef(null);
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => say(""), 2300);
    return () => clearTimeout(id);
  }, [toast]);
  const decision = answer || (now >= 13.4 ? { time: 13.4, yes: true } : null);
  const waiting = !decision && now >= 5.75;
  const runs = [...initialRuns];
  if (retry !== null)
    runs.push(
      execution(
        "retry",
        "Retry · Carrier tracking #4822",
        1,
        retry,
        "Manual · retry",
      ),
    );
  const tickets = [...manual];
  const generated = Math.max(0, Math.floor((now - 5.5) / 3.8));
  const skipped = Math.max(0, generated - 18);
  for (let n = skipped; n < generated; n++) tickets.push(9.3 + n * 3.8);
  tickets
    .sort((a, b) => a - b)
    .forEach((t, index) => {
      const k =
        index + Math.min(skipped, Math.max(0, Math.floor((t - 5.5) / 3.8)));
      const ticketIndex = k + (retry !== null && retry < t ? 1 : 0);
      const name = testTickets[ticketIndex % 4],
        tag = "#" + (4826 + ticketIndex),
        id = "sample" + k;
      runs.push(
        execution(
          id,
          "Ticket " + tag + " · " + name,
          0,
          t,
          manual.includes(t) ? "Manual" : "Webhook",
        ),
      );
      runs.push(
        execution(
          id + "reply",
          "Reply · " + name.toLowerCase() + " " + tag,
          3,
          t + 2,
          "Handoff",
          id,
          4,
        ),
      );
      runs.push(
        execution(
          id + "review",
          "Review reply " + tag,
          4,
          t + 6,
          "Handoff",
          id + "reply",
        ),
      );
    });
  const refundNext = decision?.yes ? Math.max(9.5, decision.time + 3) : 11.4;
  runs.push(
    execution(
      "next",
      "Reply · refund #4821",
      3,
      refundNext,
      "Handoff",
      "refund",
      5,
      Math.min(refundNext, 9.35),
    ),
  );
  runs.push(
    execution(
      "next-review",
      "Review reply #4821",
      4,
      refundNext + 5,
      "Handoff",
      "next",
      4,
      Math.max(12.8, refundNext - 3),
    ),
  );
  runs.push(
    execution(
      "ship",
      "Reply · parcel #4822",
      3,
      retry === null ? 11.55 : retry + 5,
      "Handoff",
      retry === null ? "carrier" : "retry",
      5,
      11.3,
    ),
  );
  const rows = runs
    .filter((r) => now >= r.appear)
    .sort((a, b) => a.start - b.start);
  const selected = auto
    ? now < 1.45
      ? "order"
      : now < 3.7
        ? "review"
        : "refund"
    : active;
  function choose(id, open = true) {
    pick(id);
    follow(false);
    panel.show(open);
  }
  function info(r) {
    const isRefund = r.id === "refund",
      abandoned = isRefund && decision && !decision.yes;
    const time = now - r.start;
    const blocked =
      (r.id === "next" && (!decision || !decision.yes)) ||
      (r.id === "ship" && retry === null);
    const duration =
      isRefund && decision
        ? decision.time - r.start + (decision.yes ? 3 : 0)
        : r.duration;
    const progress = bounded(
      isRefund
        ? decision
          ? 0.4 + (now - decision.time) / 5
          : Math.min(0.4, time / 5)
        : time / duration,
      0,
      1,
    );
    const finished = time >= duration;
    const state = blocked
      ? "Blocked"
      : abandoned
        ? "Canceled"
        : time < 0
          ? "Queued"
          : isRefund && waiting
            ? "Needs you"
            : finished
              ? r.id === "carrier"
                ? "Failed"
                : "Done"
              : "Running";
    const percent = Math.min(99, Math.floor(progress * 100));
    const display =
      state === "Done"
        ? Math.round(duration) + "s"
        : state === "Running"
          ? percent + "%"
          : state === "Queued"
            ? time > -0.5
              ? "now"
              : "in " + Math.round(-time) + "s"
            : state.toLowerCase();
    const started = labelClock(epoch + 1000 * r.start);
    const future = state === "Queued" || blocked;
    return {
      progress,
      duration,
      time,
      state,
      display,
      future,
      started,
      description:
        r.title +
        " – " +
        runTypes[r.type][0] +
        ", " +
        state +
        (state === "Running" ? " " + display : "") +
        ", " +
        (future ? "starts " : "started ") +
        started,
    };
  }
  function runNow() {
    const k = tickets.length + skipped;
    add((a) => [...a, now]);
    choose("sample" + k);
    say("Started a run with the last test ticket");
  }
  const item = rows.find((r) => r.id === selected) ?? rows[0];
  const data = info(item);
  const types = runTypes[item.type];
  const steps =
    data.state === "Failed"
      ? 2
      : data.state === "Canceled"
        ? 1
        : Math.floor(data.progress * 3);
  const cost = types[7] * data.progress,
    tokens = Math.round(
      types[6] * (data.future ? 0 : Math.max(0.15, data.progress)),
    );
  const badge = (
    <span className="runTag" data-status={data.state}>
      {data.state}
    </span>
  );
  const clock = epoch + now * 1000;
  const start = Math.floor(clock / 10000) * 10000;
  const handoffs = rows.filter(
    (r) => r.parent === item.id || r.id === item.parent,
  );
  const action = data.state === "Failed" || data.state === "Needs you";
  useLayoutEffect(() => {
    if (!auto)
      list.current
        ?.querySelector("[aria-pressed=true]")
        ?.scrollIntoView({ block: "nearest" });
  }, [selected, auto]);
  return (
    <>
      <div className="opMain runView">
        <header>
          Support Ops
          <button
            className="opLive"
            aria-label={live ? "Live" : "Paused"}
            aria-pressed={live}
            onClick={() => setLive(!live)}
          >
            {live ? <i /> : <span aria-hidden>Ⅱ</span>}
            {live ? "Live" : "Paused"}
          </button>
          <button className="opLaunch" aria-label="Run now" onClick={runNow}>
            <span aria-hidden>▷</span>Run now
          </button>
          {!panel.open && (
            <button
              ref={panel.toggle}
              className="opToggle"
              aria-label="Open run"
              onClick={() => panel.show(true)}
            >
              <G n={22} z={15} />
            </button>
          )}
        </header>
        <div className="runTimeline">
          <div className="runTicks">
            {Array.from({ length: 8 }, (_, k) => (
              <span
                key={k}
                style={{
                  left:
                    "calc(60% + " +
                    ((start - clock) / 1000 + (k - 4) * 10) * 7.25 +
                    "px)",
                }}
              >
                {labelClock(start + (k - 4) * 10000)}
              </span>
            ))}
          </div>
          <div className="runList" ref={list}>
            {rows.map((r, j) => {
              const d = info(r);
              return (
                <button
                  key={r.id}
                  aria-label={d.description}
                  aria-pressed={r.id === selected}
                  onKeyDown={(e) => move(e, j)}
                  onClick={() =>
                    choose(r.id, !(panel.open && r.id === selected))
                  }
                >
                  <span>
                    <Mark id={r.type} />
                    {r.title}
                  </span>
                  <div className="runTrack">
                    <div
                      style={{
                        left: "calc(60% + " + (r.start - now) * 7.25 + "px)",
                        color: colors[r.type],
                      }}
                      data-status={d.state}
                    >
                      <i
                        style={{
                          width: Math.max(
                            3,
                            (d.state === "Needs you" ? d.time : d.duration) *
                              7.25,
                          ),
                        }}
                      >
                        <b style={{ width: d.progress * 100 + "%" }} />
                      </i>
                      <span>{d.display}</span>
                    </div>
                  </div>
                </button>
              );
            })}
            <div className="clockLine" />
          </div>
        </div>
        <span className="opSr" role="status">
          {waiting ? "1 run waiting on you" : ""}
        </span>
        {toast && (
          <div className="runToast" role="status">
            {toast}
          </div>
        )}
      </div>
      <Panel
        G={G}
        Separator={Separator}
        panel={panel}
        tab={item.title}
        kind="run"
        initial={360}
        max={520}
      >
        <div className="runDetail">
          <div className="runIntro">
            <Mark id={item.type} />
            <div>
              <strong>{item.title}</strong>
              {types[0]} · {types[1]}
            </div>
            {badge}
          </div>
          <dl>
            {[
              [
                data.future ? "Starts" : "Started",
                data.started,
                data.future
                  ? data.display
                  : data.time < 0.5
                    ? "now"
                    : Math.round(data.time) + "s ago",
              ],
              [
                "Took",
                data.future
                  ? "–"
                  : Math.round(
                      data.state === "Needs you" ? data.time : data.duration,
                    ) +
                    "s" +
                    (["Running", "Needs you"].includes(data.state)
                      ? " so far"
                      : ""),
              ],
              ["Trigger", item.trigger],
              [
                "Cost",
                data.future
                  ? "$0"
                  : cost < 0.01
                    ? "<$0.01"
                    : "$" + cost.toFixed(2),
                compactTokens(tokens) + " tokens",
              ],
            ].map(([k, v, h]) => (
              <React.Fragment key={k}>
                <dt>{k}</dt>
                <dd>
                  {v} <span>{h}</span>
                </dd>
              </React.Fragment>
            ))}
          </dl>
          {action && (
            <div className="runDecision" data-fail={data.state === "Failed"}>
              {data.state === "Failed" ? (
                <>
                  DHL tracking API answered 504 Gateway Timeout – gave up after
                  3 tries
                  <div>
                    <button
                      onClick={() => {
                        restart(now);
                        choose("retry");
                      }}
                    >
                      Retry
                    </button>
                  </div>
                </>
              ) : (
                <>
                  The refund is $240 – over the $200 an agent may give on its
                  own.
                  <div>
                    {[false, true].map((yes) => (
                      <button
                        key={String(yes)}
                        onClick={() => {
                          respond({ yes, time: now });
                          choose("refund");
                        }}
                      >
                        {yes ? "Approve" : "Reject"}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
          <h4>Steps  {steps}/3</h4>
          {types.slice(2, 5).map((s, k) => (
            <div
              className="runStep"
              key={k}
              data-future={k > steps || data.future}
            >
              <i />
              {s}
              {k === steps &&
                !data.future &&
                data.state !== "Canceled" &&
                badge}
            </div>
          ))}
          {handoffs.length > 0 && (
            <>
              <h4>Handoffs</h4>
              {handoffs.map((r) => (
                <button
                  className="runLink"
                  key={r.id}
                  onClick={() => choose(r.id)}
                >
                  <Mark id={r.type} />
                  {r.title}
                </button>
              ))}
            </>
          )}
        </div>
      </Panel>
    </>
  );
}

const activity = [
  [
    "Sent the weekly update to Priya Shah",
    "Gmail",
    "Weekly update",
    12,
    4,
    "Send email to clients",
    "Recalls the email – it's still unread",
    "18 more minutes",
  ],
  [
    "Refunded 38 € to Hannah Kim",
    "Stripe",
    "Billing webhooks",
    38,
    2,
    "Issue refunds · up to 50 €",
    "Refunds can't be taken back – the money is on its way",
    "",
  ],
  [
    "Posted the staging link in #platform",
    "Slack",
    "Billing webhooks",
    64,
    1,
    "Post in project channels",
    "Deletes the message from #platform",
    "23 more hours",
  ],
  [
    "Opened pull request #482 – Retry failed billing webhooks",
    "GitHub",
    "Billing webhooks",
    95,
    31,
    "Open pull requests",
    "Closes the pull request",
    "7 more days",
  ],
  [
    "Booked a review call with Tom Becker for Thursday 10:30",
    "Google Calendar",
    "Onboarding emails",
    180,
    1,
    "Book meetings with clients",
    "Cancels the meeting and tells Tom",
    "45 more hours",
  ],
  [
    "Created “Northwind – ingest design” in Clients",
    "Google Drive",
    "Ingest pipeline",
    240,
    12,
    "Create documents",
    "Moves the document to the trash",
    "30 more days",
  ],
  [
    "Merged #479 – Move our apps to API v2",
    "GitHub",
    "API migration",
    1560,
    8,
    "Merge to main",
    "Merged code can't be unmerged here – revert it in GitHub",
    "",
  ],
  [
    "Sent an invoice reminder to Lumen Studio",
    "Gmail",
    "Billing webhooks",
    1740,
    3,
    "Send email to clients",
    "Recalled – Lumen Studio paid an hour later",
    "",
  ],
  [
    "Asked Tom Becker for the staging keys",
    "Slack",
    "Billing webhooks",
    1860,
    1,
    "Send direct messages",
    "Too long ago to take back",
    "",
  ],
] as const;
const appOrigin = {
  Gmail: "alex@fieldwork.co",
  Stripe: "Fieldwork GmbH",
  Slack: "affectui workspace",
  GitHub: "fieldwork-labs",
  "Google Calendar": "alex@fieldwork.co",
  "Google Drive": "Shared drive · Clients",
};
const details = [
  [
    ["To", "priya.shah@northwind.com"],
    ["Subject", "Northwind – week 46"],
    [
      "",
      "Hi Priya – three things shipped this week, and one needs your answer: the v1 end date. Details below.",
    ],
  ],
  [
    ["Customer", "Hannah Kim"],
    ["Amount", "38,00 €"],
    ["Reason", "Charged twice on Nov 18"],
  ],
  [
    [
      "",
      "Staging is up with the retry fix – 48 of 48 tests pass. https://staging.fieldwork.co/billing",
    ],
  ],
  [
    ["Repository", "fieldwork-labs/platform"],
    ["Changes", "6 files · +214 −38"],
  ],
];
const own = (i: number) => [1, 2, 3, 5].includes(i);
const permission = (i: number) => (own(i) ? "On its own" : "You approved");
function ViewTabs({ options, current, set }) {
  return (
    <div className="opTabs" role="tablist" aria-label="Show">
      {options.map(([s, count], i) => (
        <button
          key={s}
          role="tab"
          aria-selected={current === i}
          tabIndex={current === i ? 0 : -1}
          onClick={() => set(i)}
          onKeyDown={(e) => {
            const total = options.length;
            const next = {
              Home: 0,
              End: total - 1,
              ArrowLeft: (i - 1 + total) % total,
              ArrowRight: (i + 1) % total,
            }[e.key];
            if (next != null) {
              e.preventDefault();
              set(next);
              e.currentTarget.parentElement.children[next].focus();
            }
          }}
        >
          {s}
          {count != null && (
            <>
              {" "}
              <span>{count}</span>
            </>
          )}
        </button>
      ))}
    </div>
  );
}
export function Activity({ G, Separator, Brand, appNames, visit }) {
  const [filter, choose] = useState(0),
    [query, search] = useState(""),
    [selected, select] = useState(0),
    [undone, mark] = useState([7]),
    [status, notify] = useState("");
  const panel = usePanel(true);
  const rows = useRef([]),
    [time] = useState(Date.now);
  const clock = (j) => labelClock(time - activity[j][3] * 60000).slice(0, 5);
  const visible = activity
    .map((_, j) => j)
    .filter(
      (j) =>
        [true, own(j), !own(j), undone.includes(j)][filter] &&
        [...activity[j].slice(0, 3), permission(j)]
          .join(" ")
          .toLowerCase()
          .includes(query.toLowerCase().trim()),
    );
  function logo(app: string, large = false) {
    const k = appNames.findIndex((n) => n.toLowerCase() === app.toLowerCase());
    return (
      <span className="actApp" aria-hidden="true" data-app={app}>
        {app === "Google Drive" || app === "Slack" ? (
          <HugeiconsIcon
            icon={app === "Slack" ? SlackIcon : GoogleDriveIcon}
            size={large ? 20 : 15}
          />
        ) : k >= 0 ? (
          <Brand n={k} z={large ? 19 : 14} />
        ) : app === "Google Calendar" ? (
          "31"
        ) : (
          app.slice(0, 1)
        )}
      </span>
    );
  }
  function undo(j) {
    if (undone.includes(j)) return;
    mark((v) => v.concat(j));
    notify("Undone: " + activity[j][0]);
  }
  function selectStep(j) {
    panel.show(true);
    select(j);
  }
  const [title, app, task, minutes, price, rule, reason, remaining] =
    activity[selected];
  const isTaken = undone.includes(selected);
  const age =
    minutes >= 1440
      ? "yesterday"
      : minutes < 60
        ? minutes + " minutes ago"
        : Math.round(minutes / 60) +
          " hour" +
          (minutes < 90 ? "" : "s") +
          " ago";
  const detailsRef = useRef(null);
  useLayoutEffect(() => {
    if (detailsRef.current)
      detailsRef.current.closest("[role=tabpanel]").scrollTop = 0;
  }, [selected]);
  return (
    <>
      <div className="opMain actMain">
        <header>
          {!panel.open && (
            <button
              ref={panel.toggle}
              className="opToggle"
              aria-label="Open step"
              onClick={() => panel.show(true)}
            >
              <G n={22} z={15} />
            </button>
          )}
          Activity
          <ViewTabs
            options={[
              ["All", 9],
              ["On its own", 4],
              ["You approved", 5],
              ["Undone", undone.length],
            ]}
            current={filter}
            set={choose}
          />
          <label>
            <G n={2} z={12} />
            <input
              placeholder="Search activity"
              aria-label="Search activity"
              value={query}
              onChange={(e) => search(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  e.preventDefault();
                  if (query) search("");
                  else e.currentTarget.blur();
                }
              }}
            />
          </label>
        </header>
        <div className="actBody">
          {["Today", "Yesterday"].map((day, d) => {
            const group = visible.filter((j) => Number(j >= 6) === d);
            return (
              group.length > 0 && (
                <section key={day}>
                  <h3>
                    {day}
                    <span>{group.length}</span>
                  </h3>
                  {group.map((j) => {
                    const [label, service, taskName] = activity[j],
                      gone = undone.includes(j),
                      can = !!activity[j][7] && !gone;
                    return (
                      <div
                        key={label}
                        className="actRow"
                        data-current={selected === j}
                        data-gone={gone}
                      >
                        <button
                          ref={(n) => (rows.current[j] = n)}
                          aria-current={selected === j ? "true" : undefined}
                          aria-label={
                            clock(j) +
                            ", " +
                            label +
                            ", in " +
                            service +
                            ", for " +
                            taskName +
                            ", " +
                            permission(j) +
                            (gone ? ", Undone" : "")
                          }
                          onClick={() => selectStep(j)}
                          onKeyDown={(e) => {
                            const n = visible.indexOf(j),
                              delta = { ArrowDown: 1, ArrowUp: -1 }[e.key];
                            if (delta) {
                              e.preventDefault();
                              rows.current[visible[n + delta]]?.focus();
                            }
                          }}
                        >
                          <time>{clock(j)}</time>
                          {logo(service)}
                          <span>
                            <b>{label}</b>
                            <span className="actRule" data-own={own(j)}>
                              {permission(j)} <span>· {taskName}</span>
                            </span>
                          </span>
                        </button>
                        {can ? (
                          <button
                            className="actUndo"
                            aria-label={"Undo: " + label}
                            onClick={() => {
                              rows.current[j]?.focus();
                              undo(j);
                            }}
                          >
                            <span aria-hidden>↩</span>Undo
                          </button>
                        ) : (
                          <span>{gone ? "Undone" : "ⓘ Final"}</span>
                        )}
                      </div>
                    );
                  })}
                </section>
              )
            );
          })}
          {!visible.length && (
            <div className="opEmpty">
              <b>Nothing matches</b>Try other words – or show everything.
              <button
                onClick={() => {
                  choose(0);
                  search("");
                }}
              >
                Show all
              </button>
            </div>
          )}
          <span role="status" className="opSr">
            {status}
          </span>
        </div>
      </div>
      <Panel
        G={G}
        Separator={Separator}
        initial={400}
        min={320}
        max={540}
        kind="step"
        panel={panel}
        tab={title}
      >
        <div className="actDetail" ref={detailsRef}>
          <div className="actTitle">
            {logo(app, true)}
            <div>
              <b>{title}</b>
              <p>
                {app} · {appOrigin[app]}
              </p>
            </div>
          </div>
          <dl>
            <dt>When</dt>
            <dd>
              {selected >= 6 ? "Yesterday" : "Today"} {clock(selected)}{" "}
              <span>· {age}</span>
            </dd>
            <dt>Task</dt>
            <dd>
              {task}
              <button
                aria-label={"Open task: " + task}
                onClick={() => visit(219)}
              >
                ↗
              </button>
            </dd>
            <dt>Cost</dt>
            <dd>€{(price / 100).toFixed(2)}</dd>
          </dl>
          {details[selected] && (
            <>
              <h4>What happened</h4>
              <div className="opBorder actWhat">
                {details[selected].map(([k, v]) =>
                  k ? (
                    <div key={k}>
                      <span>{k}</span>
                      {v}
                    </div>
                  ) : (
                    <p key={v}>{v}</p>
                  ),
                )}
              </div>
            </>
          )}
          <h4>Why it could</h4>
          <div className="opBorder actWhy">
            <b className="actRule" data-own={own(selected)}>
              {permission(selected)}
            </b>
            <p>
              {own(selected)
                ? "It did this on its own – the rule allows it"
                : "You approved it " +
                  (selected === 0 ? "14 minutes ago" : age)}
            </p>
            <div>
              {rule}
              <button onClick={() => visit(212)} aria-label="Permissions">
                Permissions ›
              </button>
            </div>
          </div>
          <h4>Taking it back</h4>
          <div className="opBorder actBack">
            <div>
              {isTaken && selected !== 7 ? "Taken back just now" : reason}
              {!isTaken && remaining && <p>Possible for {remaining}</p>}
            </div>
            {!isTaken && remaining && (
              <button aria-label="Undo" onClick={() => undo(selected)}>
                ↩  Undo
              </button>
            )}
          </div>
        </div>
      </Panel>
    </>
  );
}
