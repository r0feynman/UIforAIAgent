import React, { useEffect, useRef, useState as state } from "react";

const teams = [
  ["Lena Vogel", "Codex", "Billing emails", "#aa4aff"],
  ["Priya Nair", "Claude Code", "Pricing page and plan limits", "#347dff"],
  ["Ava Chen", "Claude Code", "Design tokens", "#fa359c"],
  ["Elif Demir", "Gemini CLI", "Usage-based billing guide", "#b650ff"],
  ["Sam Ortiz", "Claude Code", "Plan comparison table", "#13cb61"],
  ["Marco Rossi", "Gemini CLI", "Invoice PDFs", "#ff8b22"],
  ["Sam Ortiz", "Codex", "Invoice calculation", "#16b6ff"],
  ["Tom Becker", "Claude Code", "Tailwind configuration", "#16b6ff"],
  ["Noah Kim", "Codex", "Usage-based billing guide", "#447cff"],
];
const links = [
  [
    "Same files",
    "Three agents are editing billing/invoice.ts at the same time",
    [6, 0, 5],
    0,
    78,
  ],
  [
    "Out of sync",
    "Marco’s agent still uses the old price IDs Priya’s agent replaced this morning",
    [1, 5],
    1,
    85,
  ],
  [
    "Contradicts",
    "Priya’s agent raises the Pro limit to 50 seats while Lena’s keeps 25 in the emails",
    [1, 0],
    0,
    85,
  ],
  [
    "Contradicts",
    "Elif’s agent rounds invoice totals per line while Marco’s rounds once per invoice",
    [3, 5],
    0,
    85,
  ],
  [
    "Same files",
    "Sam’s and Ava’s agents both touched tokens/colors.css",
    [6, 2],
    2,
    78,
  ],
  [
    "Same files",
    "Tom’s and Ava’s agents both changed tailwind.config.ts",
    [7, 2],
    2,
    78,
  ],
  [
    "Same work",
    "Sam’s and Priya’s agents are both building the plan comparison table",
    [4, 1],
    1,
    83,
  ],
  [
    "Same work",
    "Noah’s and Elif’s agents are both writing the usage-based billing guide",
    [8, 3],
    1,
    83,
  ],
] as const;
const legend = ["Needs a decision", "Heads-up", "Minor"],
  hues = ["#ff3828", "#ed9000", "#999"];
function pin(j) {
  return j < 5
    ? [18, 110 + j * 44]
    : j < 9
      ? [506, 132 + (j - 5) * 44]
      : [360 - links[j - 9][4] / 2, 63 + (j - 9) * 40];
}
function related(j) {
  return links.flatMap((l, k) =>
    (l[2] as readonly number[]).includes(j) ? [9 + k] : [],
  );
}
function useOutside(clear) {
  const el = useRef(null);
  useEffect(() => {
    const outside = (e) => {
      if (!el.current?.contains(e.target)) clear();
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);
  return el;
}
function Overlap({ Brand }) {
  const [open, O] = state(-1),
    [hover, H] = state(-1),
    host = useOutside(() => O(-1)),
    refs = useRef([]),
    active = hover < 0 ? open : hover;
  const selected = active < 0 ? [] : active < 9 ? related(active) : [active];
  function lit(j) {
    return (
      active < 0 ||
      (j >= 9 && selected.includes(j)) ||
      (j < 9 && related(j).some((k) => selected.includes(k)))
    );
  }
  function member(j, full = false) {
    const [name, model, , color] = teams[j];
    return (
      <>
        <i className="awPixel" style={{ color }} />
        <b>{full ? name : name.split(" ")[0]}</b>
        <span>
          {model === "Codex" ? (
            <i aria-hidden="true" className="awCodex" />
          ) : (
            <Brand n={model === "Claude Code" ? 0 : 7} decorative z={14} />
          )}
          {model}
        </span>
      </>
    );
  }
  let pos = open >= 0 ? pin(open) : [0, 0],
    issue = links[open - 9],
    title = (j) => teams[j][0] + "’s " + teams[j][1],
    height =
      open < 0
        ? 0
        : open < 9
          ? 91 + 38 * related(open).length
          : 95 + 24 * issue[2].length;
  return (
    <div className="anStage" style={{ height: 523 }}>
      <section
        className="awOverlap anPanel"
        ref={host}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.stopPropagation();
            if (open >= 9) refs.current[open]?.focus();
            O(-1);
          }
        }}
      >
        <header>
          Agent overlaps <small>8</small>
          {legend.map((x, j) => (
            <span key={x}>
              <i style={{ background: hues[j] }} />
              {x}
            </span>
          ))}
        </header>
        <svg width="720" height="433" aria-hidden="true">
          {links.map((l, k) =>
            l[2].map((j) => {
              let [x, y] = pin(j),
                tx = 360,
                ty = 74 + k * 40;
              x += j < 5 ? 196 : 0;
              y += 16;
              return (
                <path
                  key={j + "-" + k}
                  d={`M${x} ${y} C${(x + tx) / 2} ${y} ${(x + tx) / 2} ${ty} ${tx} ${ty}`}
                  fill="none"
                  stroke={hues[l[3]]}
                  strokeDasharray={l[3] === 2 ? "4 3" : ""}
                  opacity={
                    active < 0 ? 0.39 : selected.includes(k + 9) ? 1 : 0.18
                  }
                />
              );
            }),
          )}
        </svg>
        {Array.from({ length: 17 }, (_, j) => {
          const [left, top] = pin(j),
            m = teams[j],
            l = links[j - 9],
            num = related(j).length;
          return (
            <button
              key={j}
              ref={(el) => (refs.current[j] = el)}
              aria-expanded={open === j}
              aria-label={
                m
                  ? title(j) + ", " + num + " overlap" + (num > 1 ? "s" : "")
                  : l[0] + " – " + l[1]
              }
              onMouseEnter={() => H(j)}
              onMouseLeave={() => H(-1)}
              onClick={() => O(j === open ? -1 : j)}
              data-chip={l?.[3]}
              style={{
                left,
                top,
                width: m ? 196 : l[4],
                opacity: lit(j) ? 1 : 0.42,
              }}
            >
              {m ? member(j) : l[0]}
            </button>
          );
        })}
        {open >= 0 && (
          <aside
            role="group"
            aria-label={issue ? issue[0] : title(open)}
            style={{
              left: issue ? 224 : open < 5 ? 18 : 430,
              top:
                pos[1] + height + 38 > 430
                  ? pos[1] - height - 6
                  : pos[1] + (issue ? 28 : 38),
              height,
            }}
          >
            {issue ? (
              <>
                <header>
                  <small data-chip={issue[3]}>{issue[0]}</small>
                  {legend[issue[3]]}
                </header>
                <p>{issue[1]}</p>
                {issue[2].map((j) => (
                  <div key={j}>{member(j)}</div>
                ))}
              </>
            ) : (
              <>
                <div>{member(open, true)}</div>
                <p>{teams[open][2]}</p>
                {related(open)
                  .reverse()
                  .map((j) => (
                    <div className="awNote" key={j}>
                      <small data-chip={links[j - 9][3]}>
                        {links[j - 9][0]}
                      </small>
                      <span>{links[j - 9][1]}</span>
                    </div>
                  ))}
              </>
            )}
          </aside>
        )}
        <footer>
          <i className="awPixel" />
          Jonas is in sync
        </footer>
      </section>
    </div>
  );
}
const tasks = [
  [
    "Refund $240 to Acme Corp",
    "Support agent · over the $200 auto-approve limit",
    "2:14 AM",
    "Approve",
    null,
    "Approved",
    0,
  ],
  [
    "Merge the checkout fix",
    "All 212 tests green · needs a code owner",
    "4:37 AM",
    "Merge",
    1,
    "Merged",
    0,
  ],
  [
    "Contact sync to the CRM",
    "Token expired after 1,284 of 3,900 contacts",
    "3:02 AM",
    "Retry",
    14,
    "Fixed",
    1,
  ],
  [
    "Answered support tickets",
    "first reply in 2 min",
    "7:05 PM",
    "38",
    null,
    "Done",
    2,
  ],
  ["Closed stale pull requests", "", "8:10 PM", "6", 1, "Done", 2],
  ["Triaged new issues", "4 marked urgent", "10:30 PM", "17", 2, "Done", 2],
] as const;
const points = [
  [433, 32],
  [569, 33],
  [478, 32],
  [24, 13],
  [86, 32],
  [219, 21],
];
function Recap({ Brand }) {
  const [done, D] = state([0, 0, 0, 1, 1, 1]),
    [hover, H] = state(-1),
    [msg, M] = state(""),
    timers = useRef(new Set<number>()),
    selected = tasks[hover];
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  function change(j, v) {
    D((a) => a.map((x, k) => (j === k ? v : x)));
    let title = tasks[j][0];
    M(
      (v === 2
        ? j === 2
          ? "Retrying"
          : "Working on"
        : v === 1
          ? tasks[j][5]
          : "Undone") +
        ": " +
        title,
    );
    if (v === 2) {
      const id = window.setTimeout(
        () => {
          change(j, 1);
          timers.current.delete(id);
        },
        j === 2 ? 1450 : 710,
      );
      timers.current.add(id);
    }
  }
  const counts = [
    done.slice(0, 2).filter((x) => x !== 1).length,
    Number(done[2] !== 1),
    done.filter((x) => x === 1).length,
  ];
  return (
    <div className="anStage" style={{ height: 640 }}>
      <section
        className="awRecap anPanel"
        onKeyDown={(e) => {
          if (e.key === "Escape") e.stopPropagation();
        }}
      >
        <div className="awLive" aria-live="polite">
          {msg}
        </div>
        <header>
          While you were away
          <span>
            ☑ <b>{counts[2]}</b> done　 ♙ <b>{counts[0]}</b> need you　 ⚠{" "}
            <b>{counts[1]}</b> failed
          </span>
        </header>
        <div>
          Since 6:40 PM <small>13h 30m</small>
        </div>
        <div className="awGraph">
          <svg width="772" height="96" aria-hidden="true">
            <defs>
              <linearGradient id="awGray" x2="0" y2="1">
                <stop stopColor="#aaa" stopOpacity=".26" />
                <stop offset="1" stopColor="#aaa" stopOpacity=".02" />
              </linearGradient>
            </defs>
            <path
              stroke="#999"
              strokeWidth="1.5"
              fill="url(#awGray)"
              d="M0 63 C24 -9 24 6 37 36 S57 78 72 51 S91 25 106 59 S127 91 164 91 S200 36 219 21 S238 91 279 91 H375 C415 91 409 58 433 32 C450 26 450 61 478 32 C494 29 493 85 524 89 S553 41 569 33 S583 91 625 91 H754"
            />
            {points.map(([x, y], j) => (
              <circle
                key={j}
                cx={x}
                cy={y}
                r={hover === j ? 4.5 : 3}
                stroke="white"
                fill={done[j] === 1 ? "#595959" : j === 2 ? "#f33" : "#ee8c23"}
              />
            ))}
          </svg>
          {selected && (
            <label
              style={{
                left: Math.max(5, Math.min(554, points[hover][0] - 95)),
                top: points[hover][1] + 10,
              }}
            >
              {selected[2]} · {selected[0]}
            </label>
          )}
        </div>
        <div className="awTimes">
          6:40 PM <span>8:10 AM</span>
        </div>
        <div className="awGroups">
          {["Needs you", "Failed", "Done"].map((name, g) => (
            <section key={name}>
              <header>
                {["♙", "⚠", "☑"][g]}　{name}
                <small>{counts[g]}</small>
              </header>
              {tasks.map(
                ([title, txt, time, action, icon, status, group], j) => {
                  if (g !== group) return null;
                  const busy = done[j] === 2,
                    complete = done[j] === 1,
                    resolved = complete || g === 2,
                    verb = resolved ? (complete ? "Undo" : "Redo") : action;
                  return (
                    <article
                      key={title}
                      onMouseEnter={() => H(j)}
                      onMouseLeave={() => H(-1)}
                      onFocus={() => H(j)}
                      onBlur={() => H(-1)}
                    >
                      <i>
                        {icon == null ? (
                          <i className="awSlack" />
                        ) : (
                          <Brand decorative n={icon} z={12} />
                        )}
                      </i>
                      <strong>{title}</strong>
                      <div>
                        <span
                          style={{
                            color: g === 1 && !complete ? "#ff3227" : "",
                          }}
                        >
                          {txt}
                        </span>
                        {g === 2 && <small>{action}</small>}
                        <time>{time}</time>
                      </div>
                      <footer>
                        {(resolved || busy) && (
                          <small data-done={complete}>
                            {busy
                              ? g === 1
                                ? "Retrying…"
                                : "Working…"
                              : complete
                                ? status
                                : "Undone"}
                          </small>
                        )}
                        {g === 0 && !resolved && (
                          <button
                            disabled={busy}
                            aria-label={"Review: " + title}
                          >
                            Review
                          </button>
                        )}
                        <button
                          className={resolved ? "" : "awDo"}
                          disabled={busy}
                          style={{ width: !resolved ? [66, 54, 48][j] : 47 }}
                          aria-label={verb + ": " + title}
                          onClick={(e) => {
                            const first =
                              e.currentTarget.parentElement.querySelector(
                                "button",
                              );
                            change(j, complete ? 0 : resolved ? 1 : 2);
                            if (j < 2 && complete)
                              requestAnimationFrame(() =>
                                first.parentElement
                                  ?.querySelector("button")
                                  ?.focus({ preventScroll: true }),
                              );
                          }}
                        >
                          {verb}
                        </button>
                      </footer>
                    </article>
                  );
                },
              )}
            </section>
          ))}
        </div>
      </section>
    </div>
  );
}
const plans = [
  [
    "Migrate 1,284 repos to Node 22",
    "Off track",
    78,
    "Migrator",
    "May 15",
    "6 weeks late",
    -28,
    605,
    "1,002 of 1,284 repos",
    "Repo 1,003 – fixing 2 failing tests",
    "Jun 26 · 6 weeks late",
    217,
  ],
  [
    "Backfill product embeddings",
    "At risk",
    12,
    "Indexer",
    "Jul 31",
    "7 days late",
    440,
    353,
    "1.4M of 11.8M items",
    "Waiting on the Node 22 migration for 3 services",
    "Aug 7 · 7 days late",
    159,
  ],
  [
    "Translate the docs into 6 languages",
    "On track",
    64,
    "Writer",
    "Jul 3",
    "",
    152,
    461,
    "4 of 6 languages",
    "Japanese – 212 of 340 pages",
    "",
    197,
  ],
  [
    "Security review of 340 pull requests",
    "Needs you",
    55,
    "Reviewer",
    "Jul 3",
    "",
    296,
    317,
    "187 of 340 pull requests",
    "Paused at 3 dependency upgrades",
    "",
    177,
  ],
  [
    "Write the v4 release notes",
    "On track",
    0,
    "Writer",
    "Aug 7",
    "",
    656,
    137,
    "Starts when docs and review are done",
    "Queued",
    "",
    139,
  ],
  [
    "Churn analysis for Q2",
    "Done",
    100,
    "Analyst",
    "Jun 5",
    "",
    44,
    425,
    "Report sent to 4 people",
    "Done – 3 accounts flagged",
    "Jun 3",
    217,
  ],
] as const;
function Road() {
  const [open, O] = state(-1),
    [hover, H] = state(-1),
    [idx, I] = state(0),
    [dx, X] = state(0),
    refs = useRef([]),
    drag = useRef(null),
    host = useOutside(() => O(-1)),
    active = open < 0 ? hover : open,
    stopHover = useRef(false),
    p = plans[active];
  function select(j) {
    I(j);
    H(-1);
    O(open === j ? -1 : j);
    refs.current[j]?.focus({ preventScroll: true });
    if (plans[j][6] + dx < 61) X(101 - plans[j][6] + (j === 0 ? 28 : 0));
  }
  function key(e) {
    if (
      open === 3 &&
      e.key === "Tab" &&
      e.target === refs.current[3] &&
      !e.shiftKey
    ) {
      e.preventDefault();
      host.current
        .querySelector("aside button")
        ?.focus({ preventScroll: true });
    }
    if (e.key === "Escape") {
      e.stopPropagation();
      O(-1);
      H(-1);
      stopHover.current = true;
      refs.current[idx]?.focus({ preventScroll: true });
      return;
    }
    const n = {
      ArrowDown: Math.min(5, idx + 1),
      ArrowUp: Math.max(0, idx - 1),
      Home: 0,
      End: 5,
    }[e.key];
    if (n !== undefined) {
      e.preventDefault();
      I(n);
      O(open < 0 ? -1 : n);
      H(-1);
      refs.current[n]?.focus({ preventScroll: true });
      if (plans[n][6] + dx < 61) X(129 - plans[n][6]);
      else if (plans[n][6] + plans[n][7] + dx > 833) X(0);
    }
  }
  return (
    <div className="anStage" style={{ height: 616 }}>
      <section
        className="awRoad anPanel"
        onMouseMove={() => (stopHover.current = false)}
        ref={host}
        onKeyDown={key}
        onMouseLeave={() => H(-1)}
        onWheel={(e) => {
          if (e.deltaX) X((x) => Math.min(532, Math.max(-352, x - e.deltaX)));
        }}
        onPointerDown={(e) => {
          if (!e.target.closest("button")) drag.current = [e.clientX, dx];
        }}
        onPointerMove={(e) => {
          if (e.buttons && drag.current)
            X(
              Math.min(
                532,
                Math.max(-352, drag.current[1] + e.clientX - drag.current[0]),
              ),
            );
        }}
        onPointerUp={() => (drag.current = null)}
      >
        <div style={{ transform: "translateX(" + dx + "px)" }}>
          {[
            "DEC",
            "JAN 2026",
            "FEB",
            "MAR",
            "APR",
            "MAY",
            "JUN",
            "JUL",
            "AUG",
            "SEP",
            "OCT",
            "NOV",
          ].map((month, j) => (
            <strong
              key={j}
              style={{
                left:
                  -556 +
                  Math.round(
                    (((Date.UTC(2025, 11 + j, 1) - Date.UTC(2025, 11, 1)) /
                      86400000) *
                      36) /
                      7,
                  ),
              }}
            >
              {month}
            </strong>
          ))}
          {Array.from({ length: 53 }, (_, j) => (
            <small key={j} style={{ left: -571 + j * 36 }}>
              {new Date(Date.UTC(2025, 11, 1 + j * 7)).getUTCDate()}
            </small>
          ))}
          <svg width="1200" height="464" aria-hidden="true">
            <path
              fill="none"
              stroke="#ff97cc"
              d="M359 126 V170 Q359 178 367 178 H389"
            />
            <path
              stroke="#c4bfff"
              fill="none"
              d="M544 240 H572 Q579 240 579 247 V357 Q579 364 586 364 H611 M544 302 H571 Q579 302 579 310"
            />
          </svg>
          {plans.map(
            ([name, status, pr, agent, target, late, left, width], j) => (
              <button
                key={name}
                ref={(el) => (refs.current[j] = el)}
                aria-label={
                  name +
                  ", " +
                  status +
                  ", " +
                  pr +
                  "% done, " +
                  agent +
                  ", target " +
                  target +
                  (late ? ", " + late : "")
                }
                aria-expanded={open === j}
                tabIndex={idx === j ? 0 : -1}
                onFocus={() => I(j)}
                onMouseEnter={() => {
                  if (!stopHover.current) H(j);
                }}
                onMouseLeave={() => H(-1)}
                onClick={() => select(j)}
                style={{
                  top: 78 + j * 62,
                  left: left - 61,
                  width,
                  opacity: active < 0 || active === j ? 1 : 0.38,
                }}
              >
                <span>
                  <i aria-hidden="true">{["⑂", "◇", "◍", "♧", "◰", "♩"][j]}</i>
                  {name}
                  <em aria-hidden="true">{["⌁", "⌁", "⌁", "Ⅱ", "", "✓"][j]}</em>
                  {j !== 4 && (
                    <i
                      className="awPixel"
                      style={{
                        color: [
                          "#277bff",
                          "#11bda4",
                          "#bb55ff",
                          "#eb3b97",
                          "",
                          "#f1833d",
                        ][j],
                      }}
                    />
                  )}
                </span>
                <div>
                  <b style={{ width: pr + "%" }} />
                  {late && <i style={{ width: (j === 0 ? 22 : 10) + "%" }} />}
                  {[0, 2].includes(j) && (
                    <em style={{ left: j === 0 ? "34%" : "36%" }} />
                  )}
                  {j === 2 && (
                    <em style={{ left: "84%", background: "white" }} />
                  )}
                </div>
              </button>
            ),
          )}
          <div className="awToday">
            <span>Jun 9</span>
          </div>
        </div>
        {p && (
          <aside
            role="group"
            aria-label={p[0] + " progress"}
            data-preview={open < 0}
            style={{
              left: Math.min(452, Math.max(116, p[6] - 57 + dx)),
              height: p[11],
              top: active < 2 ? 136 + active * 62 : 104 + active * 62 - p[11],
            }}
          >
            <header>
              <i className="awPixel" />
              {p[3]}
              <small>{p[1]}</small>
            </header>
            <p>
              <b>{p[2]}%</b> done · {p[8]}
            </p>
            {[0, 2, 5].includes(active) && (
              <div className="awMini">
                <b style={{ width: p[2] + "%" }} />
              </div>
            )}
            <div>
              Now <span>{p[9]}</span>
            </div>
            <div>
              Target <span>{p[4]}</span>
            </div>
            {p[10] && (
              <div>
                {active === 5 ? "Finished" : "Projected"} <span>{p[10]}</span>
              </div>
            )}
            {active === 3 && (
              <footer>
                3 dependency upgrades need your approval<button>Review</button>
              </footer>
            )}
          </aside>
        )}
      </section>
    </div>
  );
}
export function AgentWork({ i, Brand }) {
  if (i === 49) return <Queue Brand={Brand} />;
  return i === 47 ? (
    <Overlap Brand={Brand} />
  ) : i === 50 ? (
    <Recap Brand={Brand} />
  ) : (
    <Road />
  );
}
const workers = [
  "Sonnet 5.5",
  "GPT-6 Sol",
  "Gemini 3.8 Flash",
  "Haiku 5",
  "GPT-6 mini",
  "Gemini 3.8 Pro",
];
const names = [
  "Embed 240 docs · 5/5",
  "Update roadmap page",
  "Open PR #500",
  "Score lead – Tailspin",
  "Draft reply – Acme VIP",
  "Post digest to #support",
  "Classify 12 support emails",
  "Summarize ticket #4964",
  "Draft reply – Hooli",
  "Extract invoice fields #2215",
  "Search docs: refunds",
  "Embed 240 docs",
  ...Array.from(
    { length: 6 },
    (_, i) => "Classify support emails · " + (i + 1) + "/6",
  ),
  "Classify 12 support emails",
  "Triage new GitHub issues",
  "Search docs: billing",
  "Draft reply – Tailspin",
  "Classify 12 support emails",
  "Append rows to sheet",
  "Sync CRM records",
];
const arrivals = [
  -4, 0, -14, -11, -5, 1, 6, 17, 27, 39, 52, 58, 62, 62, 62, 62, 62, 62, 69, 78,
  84, 92, 103, 112, 118,
];
function job(id) {
  const j = id % names.length,
    agent = [1, 0, -1, -1, 3][j] ?? -1;
  return {
    id,
    name: names[j],
    worker: agent,
    wait: Math.max(0, -arrivals[j]),
    progress: j === 0 ? 4 : j === 4 ? 5 : 0,
    duration: [14, 9, 13, 30, 24, 12, 21, 16, 24][j] ?? 11 + ((j * 7) % 21),
    icon: [15, 3, 1, 15, 4, 0, 4, 2, 4, 14, 3, 15][j] ?? 2,
    tool: [0, 1, 2, 5, 10, 11, 20, 23].includes(j),
  };
}
function queue() {
  return {
    t: 0,
    list: [
      {
        ...job(0),
        id: -2,
        name: "Embed 240 docs · 4/5",
        worker: -2,
        finished: 1,
      },
      ...[0, 1, 2, 3, 4].map(job),
    ],
    done: 132,
    failed: 3,
    history: Array.from({ length: 97 }, (_, j) =>
      Math.max(
        0,
        Math.round(
          3 +
            12 * Math.max(0, 1 - Math.abs(j - 5) / 15) +
            12 * Math.max(0, 1 - Math.abs(j - 39) / 13) +
            16 * Math.max(0, 1 - Math.abs(j - 73) / 16) +
            Math.sin(j * 2) -
            2,
        ),
      ),
    ),
  };
}
function advance(q, count, paused) {
  const t = q.t + 1;
  if (t > 375 && !paused) return queue();
  let done = q.done,
    failed = q.failed;
  const limit = t >= 31 && t < 122;
  let list = q.list.map((j) => ({ ...j }));
  if (t < 120)
    arrivals.forEach((time, id) => {
      if (time === t) list.push(job(id));
    });
  else if (t % 8 === 0) {
    const j = job(25 + (t - 120) / 8);
    list.push({ ...j, worker: -1, progress: 0, wait: 0 });
  }
  for (let j of list) {
    if (j.worker === -2) continue;
    if (j.worker >= count) {
      j.progress = 0;
      j.requeued = true;
      j.worker = -1;
    }
    if (j.worker < 0) {
      j.wait++;
      continue;
    }
    if (!limit && ++j.progress >= j.duration) {
      j.last = j.worker;
      j.worker = -2;
      j.finished = t;
      if (j.id === 27) failed++;
      else done++;
    }
  }
  list = list.filter(
    (j) => !j.finished || t - j.finished < (j.id < 0 ? 14 : 9),
  );
  if (!paused && !limit)
    for (let k = 0; k < count; k++) {
      if (
        (k === 2 && t < 6) ||
        list.some(
          (x) => x.worker === k || (x.last === k && t - x.finished <= 3),
        )
      )
        continue;
      const next =
        list.find((x) => x.worker === -1 && x.id === 4) ??
        list.find((x) => x.worker === -1);
      if (next) {
        next.worker = k;
        next.last = k;
      }
    }
  let waiting = list.filter((j) => j.worker === -1).length;
  return {
    t,
    list,
    done,
    failed,
    history: t % 10 ? q.history : [...q.history.slice(1), waiting],
  };
}
function Queue({ Brand }) {
  const [q, Q] = state(queue),
    [count, N] = state(4),
    [paused, P] = state(false),
    [open, O] = state(-1),
    host = useOutside(() => O(-1)),
    buttons = useRef(new Map());
  useEffect(() => {
    if (![1, 6].includes(count) || !host.current?.closest(".detail")) return;
    function escape(e) {
      if (e.key === "Escape" && e.target === document.body) e.preventDefault();
      document.removeEventListener("keydown", escape, true);
    }
    document.addEventListener("keydown", escape, true);
    return () => document.removeEventListener("keydown", escape, true);
  }, [count]);
  useEffect(() => {
    let timer = setInterval(() => Q((q) => advance(q, count, paused)), 100);
    return () => clearInterval(timer);
  }, [count, paused]);
  const { t, list, history } = q,
    running = list.filter((x) => x.worker >= 0),
    waiting = list.filter((x) => x.worker === -1),
    limit = t >= 31 && t < 122,
    selected = list.find((j) => j.id === open),
    tabJob =
      list.find((j) => j.worker !== -2 && j.requeued && j.id === 4) ??
      waiting[0] ??
      running[0],
    current = running.length + "/" + count,
    extra = (count - 4) * 46,
    rate = limit
      ? "Rate limited · " + Math.ceil((122 - t) / 10) + "s"
      : paused
        ? "Paused"
        : "Live",
    depth = [...history.slice(1), waiting.length],
    curve = depth
      .map(
        (x, j) =>
          (j ? "L" : "M") +
          (j * 698) / 96 +
          " " +
          (112 - (112 * Math.min(24, x)) / 24),
      )
      .join(" ");
  function exit() {
    O(-1);
    buttons.current.get(open)?.focus({ preventScroll: true });
  }
  const type = (j) => (j.tool ? "Tool call" : "LLM call"),
    age = (v) => (v / 10).toFixed(1) + "s";
  return (
    <div className="anStage" style={{ height: 700 }}>
      <section
        className="awQueue anPanel"
        ref={host}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.stopPropagation();
            exit();
          }
        }}
      >
        <header>
          <i aria-hidden="true">▤</i>
          <b>Queue</b>agent-jobs
          <small role={limit ? "status" : undefined} data-limit={limit}>
            {rate}
          </small>
          <button
            aria-label={(paused ? "Resume" : "Pause") + " the queue"}
            aria-pressed={paused}
            onClick={() => P(!paused)}
            style={{ width: paused ? 88 : 76 }}
          >
            {paused ? "▷ Resume" : "Ⅱ Pause"}
          </button>
          <div role="group" aria-label="Workers">
            <button
              aria-label="One worker less"
              disabled={count <= 1}
              onClick={() => N(count - 1)}
            >
              −
            </button>
            <b>{count}</b>
            <button
              aria-label="One worker more"
              disabled={count >= 6}
              onClick={() => N(count + 1)}
            >
              +
            </button>
          </div>
        </header>
        <div className="awStats">
          {["WAITING", "RUNNING", "THROUGHPUT", "WAIT P95"].map((label, j) => (
            <div key={label}>
              {label}
              <b>
                {
                  [
                    waiting.length,
                    current,
                    (t < 31
                      ? 78 + q.done - 132
                      : Math.max(70, 83 - Math.floor((t - 31) / 7)) +
                        Math.max(0, Math.round(Math.sin(t / 9) * 3))) + "/min",
                    "13s",
                  ][j]
                }
              </b>
            </div>
          ))}
        </div>
        <div
          className="awJobs"
          role="group"
          aria-label={
            "Jobs: " +
            running.length +
            " running, " +
            waiting.length +
            " waiting"
          }
          style={{ height: 235 + extra }}
        >
          <header>
            QUEUE <b>{waiting.length}</b>WORKERS <b>{current}</b>
          </header>
          {!waiting.length && <span>Nothing waiting</span>}
          {workers.slice(0, count).map((x, j) => (
            <div key={x} className="awWorker">
              <i>
                {j === 1 || j === 4 ? (
                  <i className="awCodex" />
                ) : (
                  <Brand n={[0, 1, 7, 0, 1, 7][j]} decorative z={14} />
                )}
              </i>
              {x}
              <small>
                {!running.some((v) => v.worker === j) &&
                  (paused ? "Paused" : "Idle")}
              </small>
            </div>
          ))}
          {[q.done, q.failed].map((x, j) => (
            <div
              key={j}
              className="awTotal"
              style={{ top: 40 + j * (93 + extra / 2), height: 85 + extra / 2 }}
            >
              {j ? "❌ FAILED" : "✅ DONE"}
              <b>{x}</b>
            </div>
          ))}
          {list.map((j) => {
            let index = waiting.indexOf(j),
              queued = index >= 0,
              dot = queued && index >= Math.max(3, count - 1),
              done = j.worker === -2,
              ended = done && t - j.finished > 3,
              worker = done
                ? (j.last ?? (j.id === 0 ? 1 : j.id === 4 ? 3 : 0))
                : j.worker;
            const pct = Math.round((j.progress * 100) / j.duration),
              desc = done
                ? ""
                : queued
                  ? ", waiting " +
                    age(j.wait) +
                    ", position " +
                    (index + 1) +
                    " of " +
                    waiting.length
                  : limit
                    ? ", paused by the rate limit"
                    : ", running " + age(j.progress) + ", " + pct + "%",
              priority = j.id === 4;
            return (
              <button
                ref={(n) =>
                  n
                    ? buttons.current.set(j.id, n)
                    : buttons.current.delete(j.id)
                }
                key={j.id}
                className="awJob"
                tabIndex={j === tabJob ? 0 : -1}
                onKeyDown={(e) => {
                  if (e.key === "Tab" && !e.shiftKey && open === j.id) {
                    e.preventDefault();
                    host.current
                      .querySelector("aside button")
                      ?.focus({ preventScroll: true });
                  }
                }}
                aria-label={
                  j.name +
                  ", " +
                  type(j) +
                  desc +
                  (priority ? ", high priority" : "")
                }
                aria-expanded={open === j.id}
                onClick={() => O(open === j.id ? -1 : j.id)}
                style={{
                  left: ended
                    ? 665
                    : dot
                      ? 26 + (index - count + 1) * 16
                      : queued
                        ? 16
                        : 392,
                  top: ended
                    ? 57
                    : dot
                      ? 52 + Math.max(3, count - 1) * 32
                      : queued
                        ? 40 + index * 32
                        : 46 + worker * 46,
                  width: ended ? 10 : dot ? 12 : queued ? 197 : 226,
                  height: ended ? 10 : dot ? 12 : 28,
                  "--shade": done ? "#dff6e9" : j.tool ? "#e7f5ff" : "#efe5ff",
                  background:
                    dot || ended
                      ? "var(--shade)"
                      : "linear-gradient(to right,var(--shade) " +
                        (queued ? 0 : pct) +
                        "%,white " +
                        (queued ? 0 : pct) +
                        "%)",
                }}
              >
                {!(dot || ended) && (
                  <>
                    <i>
                      <Brand n={j.icon} z={11} decorative />
                    </i>
                    <span>{j.name}</span>
                    {priority && "↑"}
                    <time>
                      {done
                        ? "Done"
                        : queued
                          ? age(j.wait)
                          : limit
                            ? "Paused"
                            : age(j.progress)}
                    </time>
                  </>
                )}
              </button>
            );
          })}
          {selected && (
            <aside
              role="dialog"
              aria-label={selected.name + " details"}
              style={{
                left: selected.worker < 0 ? 16 : 392,
                top: selected.worker < 0 ? 75 : 80 + selected.worker * 46,
              }}
            >
              <header>
                <b>{selected.name}</b>
                <button aria-label="Close details" onClick={exit}>
                  ×
                </button>
              </header>
              {type(selected)} ·{" "}
              {["HubSpot", "GitHub", "Notion"][selected.id % 3]}{" "}
              <small>
                {selected.worker === -1
                  ? "Waiting"
                  : limit
                    ? "Paused"
                    : selected.worker === -2
                      ? "Done"
                      : "Running"}
              </small>
              {["WAITED", "RUNNING", "WORKER", "PRIORITY", "ATTEMPT"].map(
                (v, i) => (
                  <div key={v}>
                    {v}{" "}
                    <b>
                      {
                        [
                          age(selected.wait),
                          age(selected.progress),
                          workers[selected.worker] || "–",
                          selected.id === 4 ? "High" : "Normal",
                          "1 of 3",
                        ][i]
                      }
                    </b>
                  </div>
                ),
              )}
              {selected.worker !== -2 && (
                <button
                  onClick={() => {
                    O(-1);
                    Q((q) => ({
                      ...q,
                      list: q.list.filter((j) => j.id !== open),
                    }));
                  }}
                >
                  Cancel
                </button>
              )}
            </aside>
          )}
        </div>
        <footer>
          QUEUE DEPTH<div>0</div>
          <div>24</div>
          <div>12</div>
          <svg
            width="698"
            height="112"
            role="img"
            aria-label={
              "Queue depth over the last 96s: " +
              waiting.length +
              " waiting now, peak " +
              Math.max(...depth) +
              ", average " +
              (depth.reduce((a, b) => a + b, 0) / 97).toFixed(1) +
              ", backpressure line at 12, rate limit periods shaded"
            }
          >
            <defs>
              <linearGradient id="awFill" x2="0" y2="1">
                <stop stopColor="#ac54ff" stopOpacity=".04" />
                <stop offset="1" stopColor="#ac54ff" stopOpacity=".19" />
              </linearGradient>
            </defs>
            {[0, 216, 464].map((x, j) => (
              <rect
                key={x}
                x={x}
                y="0"
                height="112"
                width={j ? 65 : 34}
                fill="#faf9ef"
              />
            ))}
            <path d="M0 56 H698" stroke="#bbb" strokeDasharray="3 3" />
            <path d={curve + " L698 112 H0 Z"} fill="url(#awFill)" />
            <path d={curve} stroke="#a451ff" fill="none" />
            <circle
              cx="696"
              cy={Math.min(109, 112 - (112 * waiting.length) / 24)}
              r="3"
              fill="#ae59ff"
            />
          </svg>
          <span>96s ago</span>
          <span>now</span>
        </footer>
      </section>
    </div>
  );
}
