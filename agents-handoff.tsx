import React, { useState as state, useEffect, useRef } from "react";
import { useTicker } from "./agents-finder";
const agents = ["Researcher", "Writer", "Reviewer"],
  models = ["Opus 5.5", "GPT-5", "Gemini Pro"],
  descriptions = [
    "Finds the sources, pulls the facts and decides the angle.",
    "Turns the brief into a first draft in the team’s voice.",
    "Checks every claim against its source before it ships.",
  ],
  doing = ["Reading sources", "Drafting", "Checking claims"];
const feeds = [
  [
    "Support macro for refunds",
    ["50 good replies", "refund-policy.md", "2 edge cases"],
    ["Macro draft", "Tone: warm"],
  ],
  [
    "API release notes",
    ["endpoints.yaml", "3 examples", "Write for integrators"],
    ["Draft v2", "3 examples"],
  ],
  [
    "Onboarding email",
    ["first-run.md", "Where teams drop off", "One step only"],
    ["Email draft", "Tone: friendly"],
  ],
  ...[
    "Reply to churned team",
    "Launch post",
    "Pricing page copy",
    "Changelog v2",
  ].map((name, j) => [
    name,
    [
      ["reply", "launch", "pricing", "changelog"][j] + "-brief.md",
      "12 sources",
      "Lead with fallback",
    ],
    ["Draft v1", "Tone: confident", "p95 1.9s → 1.2s"],
  ]),
];
function Handoff() {
  const t = useTicker(250) % 224,
    round = Math.floor(t / 56),
    part = t % 56,
    [open, O] = state(-1),
    [selected, S] = state(""),
    [excluded, X] = state(["002"]),
    ref = useRef(null);
  const active =
    part >= 5 && part < 18
      ? 0
      : part >= 25 && part < 38
        ? 1
        : part >= 43 && part < 56
          ? 2
          : -1;
  useEffect(() => {
    function outside(e) {
      if (!e.target.closest(".ahLead")) O(-1);
    }
    document.addEventListener("pointerdown", outside, true);
    return () => document.removeEventListener("pointerdown", outside, true);
  }, []);
  function icon(j) {
    return <i aria-hidden data-mark={["✳", "◎", "✦"][j]} />;
  }
  return (
    <section
      className="ahHub"
      ref={ref}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open >= 0) {
          O(-1);
          e.stopPropagation();
        }
      }}
    >
      <svg viewBox="0 0 788 72" width="788" height="72" fill="none">
        {[126, 394, 394, 662].map((x, j) => {
          let end = [246, 274, 514, 542][j],
            d =
              "M" +
              x +
              " 0 V26 Q" +
              x +
              " 36 " +
              (x + 10 * (j % 2 ? -1 : 1)) +
              " 36 H" +
              (end + 10 * (j % 2 ? 1 : -1)) +
              " Q" +
              end +
              " 36 " +
              end +
              " 46 V72";
          return (
            <g key={j} stroke="#84bfff" strokeWidth="1.5">
              <path d={d} />
              <path
                d={d}
                className="ahLight"
                stroke="#0577ff"
                pathLength="100"
                strokeDasharray="10 100"
              />
              <circle cx={x} cy="0" r="3" fill="white" />
              <circle cx={end} cy="72" r="3" fill="white" />
            </g>
          );
        })}
      </svg>
      {agents.map((name, j) => {
        let running = active === j,
          task = running ? feeds[3 + round][0] : j === 0 ? "Changelog v2" : "",
          cost =
            [1.24, 0.57, 0.3][j] +
            [0.19, 0.05, 0.03][j] *
              (round + Math.max(0, Math.min(1, (part - [5, 25, 43][j]) / 13)));
        function toggle() {
          if (running || open === j) O(open === j ? -1 : j);
        }
        return (
          <div className="ahLead anPanel" key={j}>
            <div
              role="button"
              tabIndex={0}
              aria-expanded={j === open}
              aria-label={name + (task ? " – " + task : "")}
              onClick={toggle}
              onKeyDown={(e) => {
                if (["Enter", " "].includes(e.key)) {
                  e.preventDefault();
                  toggle();
                }
              }}
            >
              <header>
                {icon(j)}
                <span>
                  <b>{name}</b>
                  <small>{models[j]}</small>
                </span>
                <time>${cost.toFixed(2)}</time>
                <em data-busy={running}>{running ? "Working" : "Idle"}</em>
              </header>
              <p>{descriptions[j]}</p>
              <footer>
                {running ? (
                  <>
                    <b>{task}</b>
                    <span>{doing[j]}</span>
                  </>
                ) : j === 0 ? (
                  <>
                    Up next <b>Changelog v2</b> +
                    {Math.max(0, 3 - round - (part >= 18 ? 1 : 0))}
                  </>
                ) : (
                  "Ready for a task"
                )}
              </footer>
            </div>
            {open === j && (
              <section role="dialog" aria-label={feeds[3 + round][0]}>
                <button aria-label="Close" onClick={() => O(-1)}>
                  ×
                </button>
                <b>{feeds[3 + round][0]}</b>
                <small>{doing[j]}</small>
                <div>
                  {round === 0
                    ? "Acme left after the outage in March – what happened and what changed since."
                    : descriptions[j]}
                  <small>Tools</small>
                  {(j === 0 && round === 0
                    ? [
                        "Read Acme’s support thread",
                        "Look up the March incident",
                        "Read the postmortem",
                      ]
                    : feeds[3 + round][j === 2 ? 2 : 1]
                  ).map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </div>
              </section>
            )}
          </div>
        );
      })}
      {[0, 1].map((k) => {
        const ids = [
          ...Array.from(
            { length: round + (part >= (k ? 38 : 18) ? 1 : 0) },
            (_, n) => n + 3,
          ).reverse(),
          0,
          1,
          2,
        ].slice(0, 5);
        return (
          <div className="ahFeed" key={k} style={{ left: 134 + k * 268 }}>
            <header>
              {icon(k)} {agents[k]} → {icon(k + 1)} {agents[k + 1]}{" "}
              <span>{ids.length}</span>
            </header>
            <section>
              {ids.map((j) => {
                const code = "" + k + j,
                  row = feeds[j],
                  items = row[k + 1],
                  show = selected === code,
                  description = items
                    .filter((_, n) => !excluded.includes(code + n))
                    .join(", "),
                  status =
                    j < 3
                      ? "Looks good"
                      : j === 3 + round
                        ? part < 38
                          ? "With Writer"
                          : "With Reviewer"
                        : "2 claims unchecked";
                return (
                  <div key={j}>
                    <button
                      aria-expanded={show}
                      aria-label={row[0] + " " + description + " " + status}
                      onClick={() => S(show ? "" : code)}
                    >
                      <b>{row[0]}</b>
                      <span>{description}</span>
                      <small>{status}</small>
                    </button>
                    <aside inert={!show}>
                      {items.map((item, n) => (
                        <button
                          key={n}
                          aria-pressed={
                            code + n === "002"
                              ? !excluded.includes(code + n)
                              : undefined
                          }
                          data-excluded={excluded.includes(code + n)}
                          onClick={() =>
                            code + n === "002" &&
                            X(
                              excluded.includes(code + n)
                                ? excluded.filter((t) => t !== code + n)
                                : [...excluded, code + n],
                            )
                          }
                        >
                          {item}
                        </button>
                      ))}
                    </aside>
                  </div>
                );
              })}
            </section>
          </div>
        );
      })}
    </section>
  );
}
const tasks = [
  [
    "Migrate users table",
    "Split users into accounts and profiles on Postgres 17. The dry run on staging passed.",
    "Opus 5.5",
    373,
    9,
    14,
    [
      ["Read schema and 14 migrations", 6],
      ["Wrote migration 0042_split_users", 4],
      ["Dry run on staging – no errors", 2],
      ["Wants to run it on production", 1],
    ],
  ],
  [
    "Clean up CRM contacts",
    "Matched 1,312 likely duplicates, then the merge hit the API rate limit.",
    "Haiku 5.5",
    0,
    2,
    6,
    [
      ["Loaded 18,240 contacts", 9],
      ["Matched 1,312 likely duplicates", 8],
      ["Merge stopped – API rate limit (429)", 7],
    ],
  ],
  [
    "Review PR #482",
    "Billing webhooks: reading the diff and the test run, writing comments.",
    "Sonnet 5.5",
    221,
    12,
    21,
    [
      ["Read 12 changed files", 2],
      ["Ran the test suite – 214 passed", 1],
      ["Writing review comments", 0],
    ],
  ],
  [
    "Release notes v2.4",
    "Grouping 23 merged pull requests into features and fixes.",
    "Sonnet 5.5",
    79,
    23,
    5,
    [
      ["Collected 23 merged pull requests", 1],
      ["Drafting the highlights", 0],
    ],
  ],
  [
    "Weekly metrics digest",
    "Pulled numbers from three dashboards and posted the summary to #metrics.",
    "Haiku 5.5",
    252,
    3,
    8,
    [
      ["Pulled numbers from 3 dashboards", 22],
      ["Posted to #metrics", 18],
    ],
  ],
];
function Inbox() {
  const [list, L] = state(false),
    [open, O] = state(0),
    [decisions, D] = state({}),
    [manual, U] = state(false),
    tick = useTicker(250),
    part = tick % 47;
  const decision =
    decisions[0] ||
    (!manual && part >= 11 ? { name: "Approve", at: tick - part + 11 } : null);
  function group(j) {
    const action = j === 0 ? decision : decisions[j];
    if (j === 4) return 2;
    if (j > 1) return 1;
    if (!action || action.name === "Reject" || tick - action.at < 4) return 0;
    return tick - action.at >= 20 ? 2 : 1;
  }
  const expanded = manual ? open : part < 17 ? 0 : -1;
  const awaitingInput = useRef(false);
  useEffect(() => {
    const key = (e) => {
      if (
        awaitingInput.current &&
        e.target === document.body &&
        ["ArrowRight", "ArrowLeft", "Escape"].includes(e.key)
      ) {
        e.preventDefault();
        if (e.key === "Escape") O(-1);
      } else awaitingInput.current = false;
    };
    const pointer = () => {
      awaitingInput.current = false;
    };
    window.addEventListener("keydown", key, true);
    window.addEventListener("pointerdown", pointer, true);
    return () => {
      window.removeEventListener("keydown", key, true);
      window.removeEventListener("pointerdown", pointer, true);
    };
  }, []);
  function change(j, name) {
    awaitingInput.current = true;
    U(true);
    O(j);
    D({ ...decisions, [j]: { name, at: tick } });
  }
  return (
    <div
      className="ahInbox"
      data-list={list}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          if (expanded >= 0)
            e.currentTarget
              .querySelector('[data-job="' + expanded + '"]')
              ?.focus({ preventScroll: true });
          U(true);
          O(-1);
        }
      }}
      onPointerDown={() => {
        if (!manual) {
          O(expanded);
          U(true);
        }
      }}
    >
      <header>
        Agents / <b>Agent inbox</b>
        <div role="radiogroup" aria-label="Layout">
          {["Board", "List"].map((x, j) => (
            <button
              key={j}
              role="radio"
              aria-label={x}
              aria-checked={+list === j}
              tabIndex={+list === j ? 0 : -1}
              onClick={() => L(!!j)}
            >
              {x}
            </button>
          ))}
        </div>
      </header>
      <section>
        {["Needs you", "Running", "Done"].map((label, k) => {
          const ids = tasks.map((_, j) => j).filter((j) => group(j) === k);
          return (
            <div key={k}>
              <header>
                {label} <span>{ids.length}</span>
              </header>
              {ids.map((j) => {
                const [title, desc, model, secs, reads, tools, entries] =
                    tasks[j],
                  action = j === 0 ? decision : decisions[j],
                  show = j === expanded,
                  failed = action ? action.name === "Reject" : j === 1,
                  waiting = j === 0 && !action;
                const seconds = action
                    ? (action.name === "Approve" ? 359 : 0) +
                      Math.floor((tick - action.at) / 4)
                    : secs + (k === 2 ? 0 : Math.floor(tick / 4)),
                  duration =
                    (seconds >= 60 ? Math.floor(seconds / 60) + "m " : "") +
                    (seconds % 60) +
                    "s";
                const status = waiting
                  ? "Waiting for you · " + duration
                  : failed
                    ? "Failed"
                    : (list ? (k === 2 ? "Done · " : "Running · ") : "") +
                      duration;
                const info = action
                  ? [
                      ...entries.slice(-3),
                      [
                        action.name === "Approve"
                          ? "Approved by you – running on production"
                          : action.name === "Reject"
                            ? "Rejected by you"
                            : "Retrying with a slower pace",
                        0,
                      ],
                    ]
                  : entries;
                return (
                  <article key={j}>
                    <button
                      aria-expanded={show}
                      aria-label={
                        title +
                        " " +
                        desc +
                        " " +
                        status +
                        " " +
                        reads +
                        " " +
                        tools
                      }
                      data-job={j}
                      data-tall={show && j === 0}
                      onClick={() => {
                        U(true);
                        O(show ? -1 : j);
                      }}
                    >
                      <b>{title}</b>
                      <p>{desc}</p>
                      <footer>
                        <span>{status}</span>
                        <span>
                          {reads}  {tools}
                        </span>
                      </footer>
                    </button>
                    {show && (
                      <div>
                        <small>{model}</small>
                        {info.map(([text, t], n) => (
                          <div key={n}>
                            <span>{text}</span>
                            <time>{t ? t + "m ago" : "now"}</time>
                          </div>
                        ))}
                        <footer>
                          {(waiting
                            ? ["Reject", "Approve"]
                            : failed
                              ? ["Retry"]
                              : ["Open"]
                          ).map((x) => (
                            <button
                              key={x}
                              data-action={x}
                              onClick={() => {
                                if (x !== "Open") change(j, x);
                              }}
                            >
                              {x}
                            </button>
                          ))}
                        </footer>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          );
        })}
      </section>
    </div>
  );
}
export function AgentHandoff({ i }) {
  return (
    <div
      className="anStage"
      style={{ height: i === 33 ? 700 : 720 }}
      onKeyDown={(e) => {
        if (e.key === "Escape") e.stopPropagation();
      }}
    >
      {i === 33 ? <Handoff /> : <Inbox />}
    </div>
  );
}
