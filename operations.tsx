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
function usePanel(shown = false) {
  const [open, show] = useState(shown),
    toggle = useRef<HTMLButtonElement>(null),
    restore = useRef(false);
  useLayoutEffect(() => {
    if (!open && restore.current) toggle.current?.focus();
    restore.current = false;
  }, [open]);
  return { open, show, toggle, restore };
}
function Panel({
  kind,
  tab,
  panel,
  G,
  Separator,
  children,
  initial = 380,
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
