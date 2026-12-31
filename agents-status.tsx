import React, { useState as state, useRef, useEffect, useId } from "react";
import { messages, health } from "./agents-status-data";
import { useTicker } from "./agents-finder";
const people = [
    "Claude",
    "Grok",
    "ChatGPT",
    "Cursor",
    "Gemini",
    "Perplexity",
    "Mistral",
  ],
  jobs = [
    "Pull competitor prices",
    "Check the plan names",
    "Wire the yearly toggle",
    "Draw the comparison chart",
    "Cite the sources",
    "Translate to German",
  ];
function Avatar({ name }) {
  let n = people.indexOf(name);
  return (
    <i
      aria-hidden
      data-mark={["✳", "◒", "◎", "◩", "✦", "※", "ᴍ"][n]}
      style={{
        color: [
          "#ee763f",
          "#111",
          "#111",
          "#111",
          "#3478fe",
          "#1ba6b3",
          "#ff572d",
        ][n],
      }}
    />
  );
}
function Group() {
  const t = useTicker(250) % 140,
    [opened, O] = state(null),
    ref = useRef(null),
    open = opened ?? (t >= 5 && t < 128);
  const [, from, to, message, steps] =
      messages.findLast((s) => s[0] * 2 <= t) || messages[0],
    count = steps.filter((x) => x === "at work").length;
  function toggle() {
    O(!open);
    requestAnimationFrame(() => ref.current?.focus({ preventScroll: true }));
  }
  return open ? (
    <div
      className="asGroup anPanel"
      role="group"
      onKeyDown={(e) => {
        if (e.key === "Escape") toggle();
      }}
    >
      <header>
        <Avatar name="Claude" />
        <div>
          <b>Pricing launch</b>
          <small>
            Claude leads 6 subagents {count > 0 && <span>{count} at work</span>}
          </small>
        </div>
        <button
          ref={ref}
          aria-label="Fold the group"
          aria-expanded
          onClick={toggle}
        >
          ×
        </button>
      </header>
      {jobs.map((s, j) => (
        <div key={j} data-state={steps[j]}>
          <Avatar name={people[j + 1]} />
          <b>{people[j + 1]}</b>
          {s}
          <em />
          <span className="asHidden">
            {people[j + 1]}, {steps[j]}: {s}
          </span>
        </div>
      ))}
      <section>
        <small>
          <Avatar name={from} />
          {from} → 
          <Avatar name={to} />
          {to}
        </small>
        <span className="asHidden">
          Last message, from {from} to {to}:{" "}
        </span>
        {message}
      </section>
    </div>
  ) : (
    <button
      className="asFold anPanel"
      ref={ref}
      aria-expanded={false}
      aria-label={
        "Pricing launch: Claude leads 6 subagents" +
        (count ? ", " + count + " at work" : "") +
        ". Show the group"
      }
      onClick={toggle}
    >
      {people.slice(0, 4).map((n) => (
        <Avatar key={n} name={n} />
      ))}
      <span>+3</span>
    </button>
  );
}
const names = ["Support", "Research", "Billing", "Coding"];
function hours(v) {
  let d = new Date();
  d.setMinutes(d.getMinutes() + v);
  return d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
}
function Health() {
  const [open, O] = state(true),
    tick = Math.max(0, ((useTicker(250) % 124) - 1) / 2),
    [selected, S] = state(null),
    ref = useRef(null);
  const [j, percent, runs, delay, research, bill, billRate] = health.findLast(
      (s) => s[0] <= tick,
    ),
    issue =
      tick < 19 || tick >= 44
        ? ""
        : tick < 22 || tick >= 41
          ? "Unstable"
          : "Failing",
    text = issue
      ? "Research agent is " + issue.toLowerCase()
      : "All agents healthy",
    step = Math.floor(tick / 3);
  useEffect(() => {
    S((value) => (value === null || !step ? null : Math.max(0, value - 1)));
  }, [step]);
  const start = -1170 - (new Date().getMinutes() % 30) + step * 30;
  function key(e, n) {
    let pos = selected ?? 39,
      idx = {
        ArrowLeft: selected == null ? 39 : pos - 1,
        ArrowRight: pos + 1,
        Home: 0,
        End: 39,
      }[e.key];
    if (e.key === "Escape") S(null);
    if (idx != null) {
      e.preventDefault();
      S(Math.min(39, Math.max(0, idx)));
    }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      ref.current
        ?.querySelectorAll("[role=slider]")
        [n + (e.key === "ArrowDown" ? 1 : -1)]?.focus({ preventScroll: true });
    }
  }
  return (
    <div className="asStatus anPanel" ref={ref}>
      <button
        aria-expanded={open}
        aria-label={text + " " + percent + "% " + runs + " runs 4 agents"}
        onClick={() => {
          O(!open);
          S(null);
        }}
      >
        <span>
          <i data-mark="♥" data-healthy={!issue} />
          <b>{text}</b>
          <strong>{percent}%</strong>
          <em />
        </span>
        <span>
          <i data-mark="⊙" />
          {runs} runs<strong>4 agents</strong>
        </span>
      </button>
      {open && (
        <section
          className="asHealth"
          onMouseLeave={() => S(null)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) S(null);
          }}
        >
          {names.map((name, n) => (
            <div key={name}>
              <div>
                <i
                  style={{
                    color: ["#3883ff", "#b04aff", "#12b9a3", "#ff457b"][n],
                  }}
                  data-mark="⠿"
                />
                {name} agent{n === 1 && issue && <small>{issue}</small>}
                {selected === null ? (
                  <>
                    <time>{["1.2s", delay, bill, "5.2s"][n]}</time>
                    <strong>{["99.8", research, billRate, "99.7"][n]}%</strong>
                  </>
                ) : (
                  <time>
                    {
                      (selected === 0
                        ? [17, 10, 6, 12]
                        : selected === 38
                          ? [12, 9, 8, 12]
                          : selected === 39
                            ? [12, 11, 7, 9]
                            : [
                                10 + ((selected * 7) % 8),
                                8 + ((selected * 3) % 5),
                                6 + (selected % 3),
                                8 + ((selected * 3) % 6),
                              ])[n]
                    }{" "}
                    runs
                  </time>
                )}
              </div>
              <div
                role="slider"
                aria-label={name + " agent, over time"}
                tabIndex={n === 0 ? 0 : -1}
                aria-valuemin={1}
                aria-valuemax={40}
                aria-valuenow={(selected ?? 39) + 1}
                onKeyDown={(e) => key(e, n)}
                onPointerMove={(e) =>
                  S(
                    Math.min(
                      39,
                      Math.max(
                        0,
                        Math.floor(
                          ((e.clientX -
                            e.currentTarget.getBoundingClientRect().left) *
                            40) /
                            e.currentTarget.getBoundingClientRect().width,
                        ),
                      ),
                    ),
                  )
                }
              >
                {Array.from({ length: 40 }, (_, k) => {
                  const x = k + step,
                    red =
                      (n === 2 && x >= 24 && x <= 26) ||
                      (n === 1 && x >= 46 && x <= 51),
                    amber =
                      x === [17, 8, -1, 31][n] ||
                      (n === 1 && [45, 52].includes(x));
                  return (
                    <span
                      key={k}
                      data-current={selected === k}
                      style={{
                        "--bar": red
                          ? "#ff4e3d"
                          : amber
                            ? "#ff9638"
                            : "transparent",
                        "--h": red ? 50 + (x % 4) * 10 + "%" : "50%",
                      }}
                    />
                  );
                })}
              </div>
            </div>
          ))}
          <footer>
            {hours(start)}
            <span>Now</span>
          </footer>
          {selected !== null && (
            <small
              className="asCursor"
              style={{ left: Math.min(276, selected * 8.5) }}
            >
              {hours(start + selected * 30)}
            </small>
          )}
        </section>
      )}
      <div role="status" className="asHidden">
        {text}
      </div>
    </div>
  );
}
function Incident() {
  const [open, O] = state(true),
    [manual, M] = state(null),
    t = useTicker(250),
    uid = useId(),
    clock = t % 144,
    delta = manual == null ? clock - 55 : t - manual,
    rolled = delta >= 5,
    working = delta >= 0 && !rolled;
  const status =
      delta < 5 ? "Ongoing" : delta >= 39 ? "Resolved" : "Recovering",
    action = working
      ? "Rolling back"
      : rolled
        ? "Rolled back"
        : "Roll back to v13",
    back = [40, 26, 16, 12, 9, 5, 4, 3, 3, 2, 2, 3, 2];
  const percent = rolled
    ? back[Math.min(12, Math.floor((delta - 5) / 4))]
    : [39, 37, 35, 36, 39, 38, 37, 40, 41, 38, 37, 38, 37, 35, 37][
        Math.floor((clock + 1) / 4) % 15
      ];
  const values = [
    2, 3, 2, 2, 2.5, 2, 1.8, 2, 2, 3, 2, 2, 1.5, 2, 2, 2.3, 2.4, 2, 2.5, 2, 2,
    3, 2, 21, 24, 29, 35, 35, 36, 39, 37, 35, 38, 38, 37, 40, 41, 38, 37, 38,
    37, 35, 37,
  ].slice(0, 37 + Math.min(6, Math.floor(clock / 8)));
  if (rolled)
    values.push(
      ...back.slice(0, Math.min(13, 1 + Math.floor((delta - 5) / 4))),
    );
  values[values.length - 1] = percent;
  function line(arr, offset) {
    return arr
      .map(
        (v, j) =>
          (j ? "L" : "M") +
          (330 * (offset + j)) / (values.length - 1) +
          " " +
          (122 - 2.35 * v),
      )
      .join(" ");
  }
  const red = line(values.slice(22), 22),
    promptX = (330 * 19) / (values.length - 1),
    time = hours(-10),
    elapsed = Math.min(21, 10 + Math.floor(clock / 8));
  return (
    <div className="asStatus asIssue anPanel">
      <button
        aria-expanded={open}
        aria-label={
          "Refunds are failing " +
          percent +
          "% Support agent " +
          status +
          " " +
          elapsed +
          "m"
        }
        onClick={() => O(!open)}
      >
        <span>
          <i data-mark="⚠" />
          <b>Refunds are failing</b>
          <strong>{percent}%</strong>
        </span>
        <span>
          <i data-mark="⠿" />
          Support agent<small data-state={status}>{status}</small>
          <strong>{elapsed}m</strong>
          <em />
        </span>
      </button>
      {open && (
        <>
          <section>
            <div
              role="img"
              aria-label={
                percent +
                "% now, usually 2%. Prompt v14 at " +
                time +
                (rolled ? ", Back to v13 at " + hours(0) : "")
              }
            >
              <svg viewBox="0 0 336 128" width="336" height="128" fill="none">
                <defs>
                  <linearGradient x1="0" y1="0" x2="0" y2="1" id={uid}>
                    <stop stopColor="#ff473a" stopOpacity=".18" />
                    <stop offset="1" stopColor="#ff473a" stopOpacity=".03" />
                  </linearGradient>
                </defs>
                <path d="M0 118H336" stroke="#ddd" strokeDasharray="2 2" />
                <path d={"M" + promptX + " 19V122"} stroke="#ddd" />
                <path
                  d={line(values.slice(0, 23), 0)}
                  stroke="#aaa"
                  strokeWidth="1.5"
                />
                <path d={red + " L330 118 Z"} fill={"url(#" + uid + ")"} />
                <path d={red} stroke="#ff3525" strokeWidth="1.5" />
                <circle
                  cx="330"
                  cy={122 - 2.35 * percent}
                  r="4"
                  stroke="white"
                  strokeWidth="3"
                  fill="#fa473b"
                />
              </svg>
              <small style={{ left: promptX }}>Prompt v14</small>
              {rolled && <small style={{ left: 264 }}>Back to v13</small>}
            </div>
            <footer>
              {hours(-20)}
              <span>Usually 2%</span>Now
            </footer>
            <div className="asNotice">
              <i data-mark="✎" />
              <span>
                <b>Prompt v14 went live</b>
                <small>2 minutes before the first error</small>
              </span>
            </div>
            <small>41 runs failed</small>
            {[
              "Refund order 4821",
              "Refund order 4817",
              "Email the receipt",
            ].map((x, j) => (
              <div key={x} className="asRun">
                <i data-mark={j === 2 ? "M" : "S"} />
                {x}
                <small>
                  {j === 2 ? "No refund to attach" : "Amount is missing"}
                </small>
              </div>
            ))}
            <footer>
              <button
                aria-disabled={working || rolled}
                onClick={() => {
                  if (!working && !rolled) M(t);
                }}
              >
                {action}
              </button>
              <button>View runs</button>
            </footer>
          </section>
        </>
      )}
      <div className="asHidden" role="status">
        {rolled ? "Refunds are failing: " + status.toLowerCase() : ""}
      </div>
    </div>
  );
}
export function AgentStatus({ i }) {
  return (
    <div
      className="anStage asStage"
      style={{ height: i === 32 ? 520 : i === 34 ? 480 : 568 }}
      onKeyDown={(e) => {
        if (e.key === "Escape") e.stopPropagation();
      }}
    >
      {i === 32 ? <Group /> : i === 34 ? <Health /> : <Incident />}
    </div>
  );
}
