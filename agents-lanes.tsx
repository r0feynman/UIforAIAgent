import React, { useEffect, useRef, useState as state } from "react";
import { useTicker } from "./agents-finder";
const actors = ["Researcher", "Writer", "Reviewer", "Ops"];
const lanes = [
  [
    0,
    "Competitor pricing",
    2.85,
    11,
    "Done",
    [
      "Checked 6 competitors",
      "Collected plans and prices",
      "Handed the table to the Writer",
    ],
  ],
  [
    0,
    "Customer interviews",
    20.85,
    22,
    "Running",
    ["Read 14 interview notes", "Grouping quotes by theme"],
  ],
  [
    1,
    "Draft pricing page",
    14.85,
    19,
    "Running",
    ["Outlined the page", "Wrote plan copy and FAQ"],
  ],
  [
    2,
    "PR #482 billing",
    0.85,
    10,
    "Done",
    ["Read 12 changed files", "214 tests passed", "Left 3 comments"],
  ],
  [
    2,
    "Review pricing copy",
    33.85,
    15,
    "Running",
    ["Checking the plan names", "Verifying the prices"],
  ],
  [
    3,
    "Sync CRM",
    2.85,
    6.5,
    "Failed",
    ["Loaded 18,240 contacts", "Stopped at the API rate limit"],
  ],
  [
    3,
    "Rotate API keys",
    17.85,
    36,
    "Needs you",
    ["Rotate the production Stripe and OpenAI keys? Jobs reconnect in ~30 s."],
  ],
];
function Lanes() {
  const [opened, O] = state(-1),
    [hover, H] = state(-1),
    [decision, D] = state(""),
    [frozen, F] = state(null),
    refs = useRef([]),
    approve = useRef(null),
    host = useRef(null);
  const clock = useTicker(100) % 320,
    t = frozen ?? clock,
    now = t / 20;
  const data = lanes
    .map(([owner, name, start, length, state, steps], id) => {
      const duration = Math.min(length, 30 + now - start),
        x = start - now;
      let status = state;
      if (state === "Running" && duration >= length) status = "Done";
      if (id === 6) status = decision || (now >= 8.8 ? "Running" : "Needs you");
      return {
        id,
        owner,
        name,
        start,
        x,
        left: x * 18.9,
        width: duration * 18.9,
        duration,
        minutes: Math.round(duration) + "m",
        status,
        steps,
      };
    })
    .filter((r) => r.x + r.duration > 0 && r.duration > 0);
  const active = data.find((r) => r.id === (opened >= 0 ? opened : hover)),
    needs = data.some((r) => r.status === "Needs you"),
    dialog = opened === 6 && needs;
  function open(j) {
    O(j);
    H(-1);
    F(j >= 0 ? t : null);
  }
  useEffect(() => {
    if (dialog) approve.current?.focus({ preventScroll: true });
  }, [dialog]);
  useEffect(() => {
    function out(e) {
      if (!host.current?.contains(e.target)) {
        O(-1);
        F(null);
        H(-1);
      }
    }
    document.addEventListener("pointerdown", out, true);
    return () => document.removeEventListener("pointerdown", out, true);
  }, []);
  return (
    <div
      className="alLanes anPanel"
      ref={host}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          refs.current[opened]?.focus({ preventScroll: true });
          open(-1);
        }
      }}
    >
      <header>
        <b>Agents</b>
        <span>{data.filter((r) => r.status === "Running").length} running</span>
        {needs && <span>1 needs you</span>}
        <time>Last 30m</time>
      </header>
      <aside>
        {actors.map((name, j) => (
          <div key={j}>
            <i data-icon={["✳", "✳", "◎", "✦"][j]} />
            <div>
              <b>
                {name}
                {!data.some((r) => r.owner === j && r.status === "Running") && (
                  <small>{j === 3 && needs ? "Needs you" : "Idle"}</small>
                )}
              </b>
              <small>
                {["Opus 5.5", "Sonnet 5.5", "GPT-6 Sol", "Gemini 3.8 Flash"][j]}
              </small>
            </div>
          </div>
        ))}
      </aside>
      <section>
        {[25, 20, 15, 10, 5].map((m) => (
          <time key={m} style={{ left: (30 - m) * 18.9 }}>
            −{m}m
          </time>
        ))}
        <small>now</small>
        <svg
          width="567"
          height="210"
          fill="none"
          stroke="#4288ff"
          strokeDasharray="4 3"
        >
          <path d={"M" + (13.85 - now) * 18.9 + " 47 c14 0 2 50 19 50"} />
          {now > 3.85 && (
            <path d={"M" + (33.85 - now) * 18.9 + " 97 c14 0 -14 50 0 50"} />
          )}
        </svg>
        {data.map(({ id, name, owner, status, left, width, minutes }) => (
          <button
            key={id}
            ref={(n) => (refs.current[id] = n)}
            data-status={status}
            aria-expanded={opened === id}
            aria-label={
              actors[owner] +
              ": " +
              name +
              " – " +
              status +
              ", " +
              (status === "Done" ? "took " : "") +
              minutes
            }
            style={{ left, width, top: 31.75 + owner * 50.4 }}
            onClick={() => open(opened === id ? -1 : id)}
            onMouseEnter={() => H(id)}
            onMouseLeave={() => H(-1)}
          >
            <i />
            {name}
            {status === "Needs you" && <span>Needs you</span>}
          </button>
        ))}
      </section>
      {active && (
        <div
          className="alTip"
          role={dialog ? "dialog" : "tooltip"}
          aria-label={dialog ? "Decide: Rotate API keys" : undefined}
          style={{
            left: dialog
              ? 449
              : Math.max(3, Math.min(520, active.left + active.width / 2 + 68)),
            top: dialog
              ? 114
              : active.owner >= 2
                ? active.owner * 50.4 + 9
                : 122 + active.owner * 50.4,
          }}
        >
          <b>
            {dialog
              ? active.name
              : actors[active.owner] +
                " · " +
                active.status +
                " · " +
                active.minutes}
          </b>
          {active.steps.map((s) => (
            <div key={s}>{s}</div>
          ))}
          {dialog && (
            <footer>
              {["Reject", "Approve"].map((x, j) => (
                <button
                  key={j}
                  ref={j ? approve : null}
                  onClick={() => {
                    D(j ? "Running" : "Failed");
                    open(-1);
                  }}
                >
                  {x}
                </button>
              ))}
            </footer>
          )}
        </div>
      )}
    </div>
  );
}
const updates = [
  ["Merged PR #482", "Pricing page v2", "pricing-v2", "main", "GitHub", [1, 6]],
  ["Deployed", "affectui.com", "#481", "#483 in production", "Vercel", [6]],
  ["Changed price", "Pro plan", "$29 / month", "$34 / month", "Stripe", [5, 7]],
  [
    "Created coupon",
    "LAUNCH20",
    "",
    "20% off the first year · ends in 7 days",
    "Stripe",
    [7],
  ],
  [
    "Updated page",
    "Pricing FAQ",
    "3 answers",
    "3 answers rewritten",
    "Notion",
    [],
  ],
  [
    "Updated 212 deals",
    "Renewals in Q4",
    "$29 per seat",
    "$34 per seat",
    "HubSpot",
    [],
  ],
  [
    "Posted in #launch",
    "New pricing is live",
    "",
    "With a link to the pricing page",
    "Slack",
    [],
  ],
  [
    "Sent email",
    "3,812 customers",
    "",
    "New price and the code LAUNCH20",
    "HubSpot",
    [],
  ],
];
function Ledger() {
  const clock = useTicker(100) % 240,
    [stop, F] = state(null),
    [history, H] = state({}),
    t = stop ?? clock;
  const moments = [0, 14, 26, 37, 47, 57, 67, 77],
    count = moments.filter((x) => x <= t).length;
  const undone = stop === null && t >= 118 ? { 2: 2, 5: 2 } : history,
    working = stop === null && t >= 98 && t < 118;
  function toggle(j) {
    const changed = { ...undone };
    if (j in changed) {
      const root = changed[j];
      Object.keys(changed).forEach((key) => {
        if (changed[key] === root) delete changed[key];
      });
    } else
      for (let k of [j, ...updates[j][5]])
        if (k < count && k !== 7 && !(k in changed)) changed[k] = j;
    F(t);
    H(changed);
  }
  return (
    <section className="alLedger">
      <header>
        <b>Ledger</b>Launch agent
        <span>
          <b>{count}</b> change{count !== 1 ? "s" : ""}
        </span>
        {Object.keys(undone).length > 0 && (
          <small>{Object.keys(undone).length} undone</small>
        )}
      </header>
      <div className="anPanel">
        {updates
          .slice(0, count)
          .map(([name, subject, before, after, service, children], j) => {
            let secs = Math.max(0, Math.round((t - moments[j]) * 2.15)),
              elapsed =
                secs < 4
                  ? "just now"
                  : secs < 60
                    ? secs + "s ago"
                    : Math.floor(secs / 60) + "m ago",
              redo = j in undone,
              dependent = children.filter(
                (k) => k < count && !(k in undone),
              ).length;
            return (
              <div key={j} data-redo={redo}>
                <i data-icon={["◉", "▲", "S", "S", "N", "☼", "✣", "☼"][j]} />
                <section>
                  <div>
                    <b>{name}</b> {subject}
                  </div>
                  <small>
                    {before && (
                      <>
                        <del>{before}</del> → 
                      </>
                    )}
                    {after}
                  </small>
                </section>
                <time>{redo ? "Undone" : elapsed + " · " + service}</time>
                {j < 7 && !(working && (j === 2 || j === 5)) && (
                  <button
                    style={{ width: redo ? 61 : 63 }}
                    aria-label={
                      (redo ? "Redo: " : "Undo: ") +
                      name +
                      " " +
                      subject +
                      (!redo && dependent
                        ? " – and " + dependent + " that build on it"
                        : "")
                    }
                    onClick={() => toggle(j)}
                  >
                    {redo ? "Redo" : "Undo"}
                  </button>
                )}
              </div>
            );
          })
          .reverse()}
      </div>
    </section>
  );
}
export function AgentsLanes({ i }) {
  return (
    <div
      className="anStage"
      style={{ height: i === 39 ? 520 : 660 }}
      onKeyDown={(e) => {
        if (e.key === "Escape") e.stopPropagation();
      }}
    >
      {i === 39 ? <Lanes /> : <Ledger />}
    </div>
  );
}
