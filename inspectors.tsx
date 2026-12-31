import React, {
  useState as state,
  useEffect,
  useLayoutEffect,
  useRef,
} from "react";
const unit = 1300 / 1440;
function boundedMove(e, n, i, act, keys) {
  const j = {
    Home: 0,
    End: n - 1,
    [keys[0]]: Math.max(i - 1, 0),
    [keys[1]]: Math.min(n - 1, i + 1),
  }[e.key];
  if (j != null) {
    e.preventDefault();
    act(j);
  }
}
function move(e, n, i, act) {
  const j = {
    Home: 0,
    End: n - 1,
    ArrowRight: (i + 1) % n,
    ArrowLeft: (i + n - 1) % n,
    ArrowDown: (i + 1) % n,
    ArrowUp: (i + n - 1) % n,
  }[e.key];
  if (j != null) {
    e.preventDefault();
    act(j);
  }
}
function useTimeout() {
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  return (fn, delay) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(fn, delay);
  };
}
function useNotice() {
  const [text, T] = state(""),
    later = useTimeout();
  return [
    text ? (
      <div role="status" className="ixNotice">
        {text}
      </div>
    ) : null,
    (s) => {
      T(s);
      later(() => T(""), 1750);
    },
  ];
}
const names = [
  "Every Monday",
  "Read ideas",
  "Write post",
  "Check post",
  "Save to sheet",
];
const posts = [
  [
    "Brewing at home: 3 mistakes",
    "168",
    "3 mistakes people make with a French press – friendly, end with a question",
    "Your French press deserves better. 3 mistakes we see every week: water too hot, grind too fine, pressing too soon. Which one are you guilty of? #HomeBrewing #CoffeeTips",
  ],
  [
    "Meet the roaster",
    "178",
    "Introduce Mara, our head roaster – 12 years, her favourite bean, one tip",
    "Meet Mara – 12 years at the roaster and still excited about every batch. Her favourite right now: Ethiopia Guji. Her tip: rest your beans 5 days. #MeetTheRoaster #SpecialtyCoffee",
  ],
  [
    "Holiday gift guide",
    "2,412",
    "Gift ideas for coffee lovers under $30 – list them all with prices",
    "Still looking for a gift? Here are 14 ideas under $30 for the coffee lover in your life: 1. Hand grinder – $28. 2. Pour-over kit – $24. 3. Ethiopia Guji, 250 g – $16. 4. Travel mug – $22. 5. Cupping spoon – $12. 6. Milk frother – $19. 7. Coffee scale – $26. 8. …",
  ],
];
function Fields({ rows, compare = false }) {
  return (
    <div className="ixFields">
      {rows.map(([k, v]) => (
        <div key={k}>
          <small>▧　{k}</small>
          <div>
            {compare && (
              <>
                <del>
                  {k === "post"
                    ? "Tell me which topic to cover, and I'll write it for you."
                    : 101}
                </del>
                <br />
              </>
            )}
            {v}
          </div>
        </div>
      ))}
    </div>
  );
}
export function StepInspector({ ResizeHandle }) {
  const [tab, Tab] = state(2),
    [item, Item] = state(2),
    [fixed, Fix] = state(false),
    [why, Why] = state(false),
    [compare, Compare] = state(false),
    [width, W] = state(280),
    [ask, Ask] = state(""),
    [query, Q] = state(""),
    [busy, B] = state(false),
    [typing, T] = state(false);
  const [notice, notify] = useNotice(),
    later = useTimeout(),
    refs = useRef([]),
    options = useRef([]),
    box = useRef(null);
  const write = tab === 2,
    n = tab === 0 ? 1 : tab === 4 && !fixed ? 2 : 3,
    i = Math.min(n - 1, item),
    error = i === 2 && !fixed;
  const [title, count, brief, post] =
    i === 2 && fixed
      ? [
          posts[i][0],
          "239",
          posts[i][2],
          "Still looking for a gift? Our 5 favourites under $30 for the coffee lover in your life: a hand grinder, a pour-over kit, a bag of Ethiopia Guji, a travel mug and a cupping spoon. Prices and 9 more ideas in our bio. #GiftGuide #CoffeeLovers",
        ]
      : posts[i];
  const date = "2026-12-" + ["07", "09", "11"][i] + " 09:00";
  const lines = [
    [["Schedule fired", "8ms", "Every Monday at 9:00 · Europe/Vienna"]],
    [
      ["Read 11 rows", "398ms", "Content calendar › Ideas · A2:F12"],
      ["Kept rows with status Idea", "14ms", "3 of 11 rows"],
    ],
    [
      [
        "Looked at 6 past posts",
        "820ms",
        "Last 30 days – friendly, short lines, 2 hashtags",
      ],
      [
        "Read Brand voice",
        "310ms",
        "“At most 2 hashtags. No emoji in the first line.”",
      ],
      ...(i === 2
        ? [
            [
              "Read 14 gift ideas",
              "286ms",
              "Content calendar › Gift ideas · all under $30",
            ],
          ]
        : []),
      [
        "Planned the post",
        "1.6s",
        why
          ? "I used the brief to choose the ideas, then matched the style of the recent posts."
          : "",
      ],
      ["Wrote the post", error ? "3.9s" : "1.2s", ""],
    ],
    [
      [
        error ? "Over 2,200 characters" : "Under 2,200 characters",
        "2ms",
        count + " characters",
      ],
      ["At most 2 hashtags", "1ms", "2 hashtags"],
      ["No placeholder text", "3ms", "The post is written out"],
    ],
    [
      [
        "Updated row " + (i + 2),
        "384ms",
        "content, status = Scheduled, scheduled_date",
      ],
    ],
  ][tab];
  function reset() {
    Why(false);
    Compare(false);
    Q("");
    Ask("");
    B(false);
    T(false);
    later(() => {}, 0);
    if (box.current) box.current.scrollTop = 0;
  }
  function choose(j) {
    Tab(j);
    if (j === 4 && !fixed && item === 2) Item(0);
    reset();
  }
  function row(j) {
    Item(j);
    reset();
  }
  function run(fix = false, all = false) {
    B(all ? "all" : "item");
    if (fix) {
      Q("");
      Fix(true);
    }
    notify("Running " + names[tab] + " again");
    later(() => {
      if (fix) {
        Fix(true);
        Q("");
        notify("Row 4 ran again – 239 characters, it passes the check");
      } else notify(names[tab] + " ran again");
      B(false);
    }, 1980);
  }
  function question(v) {
    if (!v.trim()) return;
    Ask("");
    Q(v);
    T(true);
    later(() => T(false), 1350);
  }
  useLayoutEffect(() => {
    if (query && box.current) box.current.scrollTop = box.current.scrollHeight;
  }, [query, typing]);
  const input = [
    [],
    [
      ["range", "Content calendar › Ideas · A2:F12"],
      ["timezone", "Europe/Vienna"],
    ],
    [["brief", brief]],
    [
      ["post", post],
      ["chars", count],
    ],
    [
      ["chars", count],
      ["result", "Ready"],
    ],
  ][tab];
  const output = [
    [
      ["timestamp", "2026-12-07T09:00:00"],
      ["timezone", "Europe/Vienna"],
    ],
    [["brief", brief]],
    [
      ["post", post],
      ["chars", count],
    ],
    [
      ["chars", count],
      ["result", error ? "Too long" : "Ready"],
    ],
    [
      ["status", "Scheduled"],
      ["date", date],
    ],
  ][tab];
  return (
    <main className="cwMain ixStep">
      <header>
        <strong>Weekly content posts</strong>
        <small>Run #1284 · Mon, Dec 7, 09:00</small>
        <button
          aria-label="Re-run step"
          disabled={busy}
          onClick={() => run(false, true)}
        >
          ⟳　{busy ? "Running…" : "Re-run step"}
        </button>
      </header>
      <div className="ixTabs" role="tablist" aria-label="Steps of the run">
        {names.map((s, j) => {
          const warning = !fixed && (j === 2 || j === 3);
          return (
            <button
              role="tab"
              key={s}
              aria-label={
                j + 1 + ". " + s + ", " + (warning ? "needs a fix" : "done")
              }
              aria-selected={j === tab}
              tabIndex={j === tab ? 0 : -1}
              ref={(el) => (refs.current[j] = el)}
              onClick={() => choose(j)}
              onKeyDown={(e) =>
                boundedMove(
                  e,
                  5,
                  j,
                  (k) => {
                    choose(k);
                    refs.current[k].focus();
                  },
                  ["ArrowLeft", "ArrowRight"],
                )
              }
            >
              <i>{["◴", "▤", "⁙", "‹›", "▤"][j]}</i>
              {s}
              {warning && <b />}
            </button>
          );
        })}
      </div>
      <div role="tabpanel" aria-label={names[tab]} className="ixStepBody">
        <aside
          onDoubleClickCapture={(e) => {
            if (e.target.closest("[role=separator]")) e.stopPropagation();
          }}
          style={{ width: width * unit }}
        >
          <header>
            {
              [
                "Run started",
                "Ideas from the sheet",
                "Posts written",
                "Posts checked",
                "Posts scheduled",
              ][tab]
            }
            <span>{n}</span>
          </header>
          <div role="listbox" aria-label={"Items of " + names[tab]}>
            {posts.slice(0, n).map(([s, c, b], j) => {
              const working = busy && (busy === "all" || i === j),
                bad = !working && !fixed && j === 2 && (tab === 2 || tab === 3),
                sub = working
                  ? "Running…"
                  : [
                      "Mon 09:00 · Europe/Vienna",
                      b,
                      (j === 2 && fixed ? "239" : c) + " characters",
                      bad ? "Too long" : "Ready",
                      "Scheduled · 2026-12-" + ["07", "09", "11"][j] + " 09:00",
                    ][tab];
              return (
                <button
                  role="option"
                  key={s}
                  aria-selected={j === i}
                  tabIndex={j === i ? 0 : -1}
                  aria-label={
                    (tab === 0 ? "Monday, Dec 7" : j + 2 + " " + s) +
                    " " +
                    sub +
                    (bad ? " Needs a fix" : "")
                  }
                  onClick={() => row(j)}
                  ref={(el) => (options.current[j] = el)}
                  onKeyDown={(e) =>
                    boundedMove(
                      e,
                      n,
                      j,
                      (k) => {
                        row(k);
                        options.current[k].focus();
                      },
                      ["ArrowUp", "ArrowDown"],
                    )
                  }
                >
                  {tab !== 0 && <b>{j + 2}</b>}
                  <div>
                    {tab === 0 ? "Monday, Dec 7" : s}
                    <small>{sub}</small>
                  </div>
                  {bad && <i className="ixAlert">Needs a fix</i>}
                </button>
              );
            })}
          </div>
          <ResizeHandle
            workspace
            home={280}
            lo={220}
            hi={400}
            size={width}
            set={W}
            label="the items"
          />
        </aside>
        <article>
          <div ref={box} className="ixPaper">
            <div>
              <h3>
                {tab === 0 ? (
                  "Monday, Dec 7"
                ) : (
                  <>
                    <b>{i + 2}</b>
                    {title}
                  </>
                )}
              </h3>
              <header>Input</header>
              {tab === 0 ? (
                "A trigger starts the run – nothing comes in."
              ) : (
                <Fields rows={input} />
              )}
              <header>
                {write ? "What the agent did" : "What it did"}
                {write && <small>Sonnet 5.5</small>}
              </header>
              {lines
                .slice(0, busy ? 1 : lines.length)
                .map(([s, t, desc], j) => (
                  <div
                    className="ixLine"
                    data-bad={error && s === "Wrote the post"}
                    key={s}
                  >
                    <i>{["◉", "▤", "▤", "⁙", "•"][j]}</i>
                    <div>
                      {s}
                      {s === "Planned the post" && (
                        <button aria-expanded={why} onClick={() => Why(!why)}>
                          {why ? "Hide" : "Why"}
                        </button>
                      )}
                      {desc && <small>{desc}</small>}
                    </div>
                    <div className="ixTrack">
                      <i
                        style={{
                          marginLeft: [0, 12, 17, 21, 44][j] + "%",
                          width: [11, 4, 4, 23, 56][j] + "%",
                        }}
                      />
                    </div>
                    <small>{t}</small>
                  </div>
                ))}
              <header>
                Output
                {write && (
                  <button
                    aria-pressed={compare}
                    onClick={() => Compare(!compare)}
                  >
                    {compare ? "Comparing with #1283" : "Compare with #1283"}
                  </button>
                )}
              </header>
              <Fields
                compare={compare}
                rows={
                  busy
                    ? [
                        ["post", ""],
                        ["chars", ""],
                      ]
                    : output
                }
              />
              {error && (write || tab === 3) && !busy && (
                <div className="ixWarn">
                  ⚠　Too long – Instagram cuts captions at 2,200 characters
                  {!query && (
                    <button onClick={() => question("Why is it so long?")}>
                      Ask why
                    </button>
                  )}
                  <button onClick={() => run()}>Re-run</button>
                </div>
              )}
              {query && (
                <div className="ixAnswer">
                  <strong>{query}</strong>
                  <p>
                    {typing
                      ? "The brief says…"
                      : error
                        ? "The brief asks for every price, so the agent listed all 14 ideas. The caption has 2,412 characters and Instagram accepts 2,200. Keep the five best gifts and link to the rest in the bio."
                        : "I used the brief and brand voice to write the post for row " +
                          (i + 2) +
                          "."}
                  </p>
                  {error && !typing && (
                    <button onClick={() => run(true)}>
                      Re-run with the 5 best and a link in bio
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
          {write && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                question(ask);
              }}
            >
              <input
                aria-label={"Ask the agent about row " + (i + 2)}
                placeholder={"Ask the agent about row " + (i + 2) + "…"}
                value={ask}
                onChange={(e) => Ask(e.target.value)}
              />
              <button aria-label="Ask" disabled={!ask.trim()}>
                ↑
              </button>
            </form>
          )}
        </article>
      </div>
      {notice}
    </main>
  );
}
const agents = [
  "Incident lead",
  "Error tracker",
  "Code reader",
  "Database",
  "Fix writer",
];
const hue = ["#1289ff", "#ab48ff", "#04ad9c", "#ff7c17", "#fa4195"];
const flow = [
  [
    "Plan",
    0,
    0,
    2.4,
    "",
    4000,
    "$0.009",
    "Latency spike",
    "Check errors, recent commits and database activity.",
  ],
  [
    "Search Sentry",
    1,
    3,
    4.5,
    "1,284 events",
    9000,
    "$0.01",
    "Errors in checkout-api since 11:30",
    "1,284 timeouts waiting for a database connection, 92 % of them in eu-west.",
  ],
  [
    "Search commits",
    2,
    3,
    3,
    "3 commits",
    6000,
    "$0.012",
    "Recent changes in checkout-api",
    "3 commits since the last deploy",
  ],
  [
    "Query",
    3,
    3,
    2.3,
    "Failed",
    800,
    "$0.001",
    "p95 latency by region, last 2 hours",
    "",
  ],
  [
    "Read diff",
    2,
    6,
    4,
    "PR #4127",
    10000,
    "$0.013",
    "Read PR #4127",
    "Connection pool changed from 40 to 10",
  ],
  [
    "Query again",
    3,
    6.1,
    2.8,
    "24 rows",
    4200,
    "$0.007",
    "Read latency by region",
    "24 rows",
  ],
  [
    "Group errors",
    1,
    7.5,
    3,
    "2 groups",
    6000,
    "$0.009",
    "Group timeout errors",
    "Two groups",
  ],
  [
    "Read slow log",
    3,
    9,
    3.4,
    "10 of 10 busy",
    4000,
    "$0.005",
    "Inspect database pool",
    "All 10 connections taken",
  ],
  [
    "Correlate",
    0,
    12.8,
    2.9,
    "",
    3000,
    "$0.008",
    "Compare the three results",
    "Pool limit reduced in PR #4127",
  ],
  [
    "Draft the fix",
    4,
    16,
    4.6,
    "1 file",
    6000,
    "$0.009",
    "Restore the pool default",
    "config/database.yml",
  ],
  [
    "Decide",
    0,
    22.5,
    3.9,
    "",
    3000,
    "$0.007",
    "Review the proposed change",
    "Needs review",
  ],
];
function glyph(j) {
  return <i style={{ color: hue[j] }}>{["⁙", "⚑", "✣", "♟", "✦"][j]}</i>;
}
function InvestigationDetail({ step }) {
  if (step < 0) return <div className="arNothing">Nothing open</div>;
  const [label, j, start, duration, out, tokens, cost, input, output] =
    flow[step];
  return (
    <div className="ixDetail">
      <strong>
        {glyph(j)} {label}
      </strong>
      <small>{agents[j]}</small>
      {step === 3 && (
        <p className="arFail">
          Query failed while the database was waiting for connections.
        </p>
      )}
      <dl>
        <dt>Time</dt>
        <dd>{duration.toFixed(1)}s</dd>
        <dt>Tokens</dt>
        <dd>{tokens.toLocaleString("en-US")}</dd>
        <dt>Cost</dt>
        <dd>{cost}</dd>
      </dl>
      <div
        role="img"
        aria-label={
          label +
          " ran from " +
          start.toFixed(1) +
          "s to " +
          (start + duration).toFixed(1) +
          "s of 26.4s."
        }
      >
        In the run　{start.toFixed(1)}s – {(start + duration).toFixed(1)}s
        <div className="ixTrack">
          <i
            style={{
              background: hue[j],
              marginLeft: (start / 26.4) * 100 + "%",
              width: (duration / 26.4) * 100 + "%",
            }}
          />
        </div>
        <small>0s　　　　　 13.2s　　　　 26.4s</small>
        <dl>
          {["Time", "Tokens", "Cost"].map((k, n) => (
            <React.Fragment key={k}>
              <dt>{k}</dt>
              <dd>
                {Math.round(
                  [duration / 26.4, tokens / 56000, +cost.slice(1) / 0.09][n] *
                    100,
                )}{" "}
                %
              </dd>
            </React.Fragment>
          ))}
        </dl>
      </div>
      <small>In</small>
      <p>{input}</p>
      {output && (
        <>
          <small>Out</small>
          <p>{output}</p>
        </>
      )}
    </div>
  );
}
export function Investigation({ ResizeHandle, G }) {
  const [time, T] = state(10.05),
    [play, P] = state(true),
    [step, S] = state(-1),
    [open, O] = state(false),
    [result, R] = state(""),
    [width, W] = state(380),
    [agent, A] = state(-1),
    [notice, notify] = useNotice();
  const back = useRef(null),
    origin = useRef(null);
  useEffect(() => {
    if (!play) return;
    const t = setInterval(
      () => T((v) => (v >= 26.4 ? 0 : Math.round((v + 0.1) * 10) / 10)),
      100,
    );
    return () => clearInterval(t);
  }, [play]);
  function select(j) {
    S(j);
    O(true);
  }
  const label = step < 0 ? "Step" : flow[step][0];
  const active = [0, 1, 2, 3, 4].map((a) =>
    flow.some(([, j, t, d]) => j === a && t <= time && time < t + d),
  );
  const running = active.slice(1).filter(Boolean).length;
  function answer(s) {
    R(s);
    notify(
      s === "Approved"
        ? "Approved – the fix goes out with the next deploy"
        : "Denied – nothing changes",
    );
  }
  return (
    <>
      <main className="cwMain ixIncident">
        <header>
          Latency spike
          <button
            aria-label="Replay the run"
            onClick={() => {
              T(0);
              P(true);
            }}
          >
            ⟳　Replay
          </button>
          <button
            aria-label="Share the run"
            onClick={() => {
              navigator.clipboard
                .writeText(location.href)
                .then(() => notify("Link copied"))
                .catch(() => {});
            }}
          >
            ♧　Share
          </button>
          {!open && (
            <button ref={back} aria-label="Open step" onClick={() => O(true)}>
              <G n={22} z={14} />
            </button>
          )}
        </header>
        <div className="ixPage">
          <div>
            <div className="ixMeta">
              <b>{result || "Needs review"}</b>　·　Today, 14:02　·　5
              agents　·　26.4s　·　1 failed step
            </div>
            <section className="ixReplay">
              <header>
                ⑂　Run 4291{" "}
                <small>
                  {running
                    ? running +
                      " sub-agent" +
                      (running > 1 ? "s" : "") +
                      " at work"
                    : "Incident lead at work"}
                </small>
                <code>
                  0:{String(Math.floor(time)).padStart(2, "0")} / 0:26
                </code>
                <button
                  aria-label={play ? "Pause" : "Play"}
                  onClick={() => P(!play)}
                >
                  {play ? "Ⅱ" : "▷"}
                </button>
              </header>
              <div className="ixTime">
                {["−15s", "−10s", "−5s", "now"].map((s, j) => (
                  <small key={s} style={{ left: 25 + j * 25 + "%" }}>
                    {s}
                  </small>
                ))}
                <svg
                  aria-hidden="true"
                  className="ixPaths"
                  viewBox="0 0 860 205"
                  preserveAspectRatio="none"
                >
                  {[1, 2, 3, 4]
                    .filter((j) => time >= (j === 4 ? 16 : 3))
                    .map((j) => {
                      const x = Math.max(
                          0,
                          860 + (j === 4 ? 16 - time : 3 - time) * 43,
                        ),
                        y = j === 4 ? 74 : j * 47 + 49,
                        end = Math.min(860, x + [0, 323, 301, 404, 198][j]);
                      return (
                        <g key={j} stroke={hue[j]} strokeWidth=".8" fill="none">
                          <path
                            d={
                              "M" +
                              Math.max(0, x - 24) +
                              " 49 H" +
                              (x - 14) +
                              " Q" +
                              (x - 6) +
                              " 49 " +
                              (x - 6) +
                              " 57 V" +
                              (y - 8) +
                              " Q" +
                              (x - 6) +
                              " " +
                              y +
                              " " +
                              x +
                              " " +
                              y
                            }
                          />
                          {end < 846 && (
                            <path
                              strokeDasharray="3 3"
                              d={
                                "M" +
                                end +
                                " " +
                                y +
                                " H848 Q854 " +
                                y +
                                " 854 " +
                                (y - 6) +
                                " V49"
                              }
                            />
                          )}
                        </g>
                      );
                    })}
                </svg>
                {agents.map((s, a) => {
                  if (a > 0 && !flow.some(([, n, t]) => n === a && time >= t))
                    return null;
                  const start = a === 0 ? 0 : a === 4 ? 16 : 3,
                    x = a === 0 ? 0 : Math.max(0, 100 + (start - time) * 5),
                    top = a === 4 ? 46 : a * 47 + 21;
                  return (
                    <div key={a} style={{ top, left: 0, color: hue[a] }}>
                      <button
                        style={{
                          left: x + "%",
                          width: [92, 89, 87, 73, 76][a],
                        }}
                        aria-label={
                          s +
                          (a || active[0]
                            ? ", " + (active[a] ? "working" : "done")
                            : "")
                        }
                        onClick={() => A(agent === a ? -1 : a)}
                      >
                        {glyph(a)}
                        {s}
                      </button>
                      {flow.map(([name, j, t, d], k) =>
                        j === a && time >= t && t + d > time - 20 ? (
                          <span
                            key={name}
                            style={{
                              left: Math.max(0, 100 + (t - time) * 5) + "%",
                              width:
                                Math.max(
                                  1,
                                  (Math.min(time, t + d) -
                                    Math.max(time - 20, t)) *
                                    5,
                                ) + "%",
                              background: hue[j] + "1a",
                              borderColor: hue[j] + "42",
                            }}
                          >
                            {name}
                          </span>
                        ) : null,
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
            <section
              className="ixContext"
              role="group"
              aria-label="Context windows"
            >
              <small>
                Context<span>200k window each</span>
              </small>
              {agents.map((s, i) => (
                <div key={s}>
                  {glyph(i)}
                  {s}
                  <i>
                    <b
                      style={{
                        background: hue[i],
                        width:
                          Math.min([6 + time / 2, 17, 18, 11, 6][i], time * 2) /
                            2 +
                          "%",
                      }}
                    />
                  </i>
                  {i === 4 && time < 16
                    ? "–"
                    : [time < 12 ? 6 : 12, 17, 18, 11, 6][i] + "k"}
                </div>
              ))}
            </section>
            <div className="ixSplit">
              <section>
                <small>
                  Steps　
                  {agent < 0 ? 11 : flow.filter((a) => a[1] === agent).length}
                </small>
                <div>
                  {flow.map(([s, j, t, d, v], k) =>
                    agent >= 0 && agent !== j ? null : (
                      <button
                        key={s}
                        aria-label={
                          s +
                          " by " +
                          agents[j] +
                          (k === 3 ? ", failed" : "") +
                          ", " +
                          d.toFixed(1) +
                          "s" +
                          (v && k !== 3 ? ", " + v : "")
                        }
                        aria-expanded={open && step === k}
                        onKeyDown={(e) => {
                          const nodes = Array.from(
                            e.currentTarget.parentElement.children,
                          );
                          boundedMove(
                            e,
                            nodes.length,
                            nodes.indexOf(e.currentTarget),
                            (j) => nodes[j].focus(),
                            ["ArrowUp", "ArrowDown"],
                          );
                        }}
                        onClick={(e) => {
                          origin.current = e.currentTarget;
                          select(k);
                        }}
                      >
                        {glyph(j)}
                        {s}
                        <small>{agents[j]}</small>
                        <small className={k === 3 ? "arFail" : ""}>
                          {k === 3
                            ? "Failed"
                            : time >= t && time < t + d
                              ? "Running"
                              : d.toFixed(1) + "s" + (v ? " · " + v : "")}
                        </small>
                      </button>
                    ),
                  )}
                </div>
              </section>
              <section>
                <small>Usage</small>
                <div className="ixSpend">
                  <strong>✺　Claude Opus 5.5</strong>
                  <small>　　 Anthropic</small>
                  <h3>
                    56.0k　<small>tokens · $0.09</small>
                  </h3>
                  <div
                    role="img"
                    aria-label="Input 16.6k, Cached 30.2k, Output 9.2k"
                  />
                  <small>Input　16.6k　　Cached　30.2k　　Output　9.2k</small>
                  <small>By agent</small>
                  {agents.map((s, i) => (
                    <div key={s}>
                      {glyph(i)}
                      {s}
                      <i>
                        <b
                          style={{
                            background: hue[i],
                            width: [62.5, 93.75, 100, 56.25, 37.5][i] + "%",
                          }}
                        />
                      </i>
                      {[10, 15, 16, 9, 6][i]}.0k
                    </div>
                  ))}
                  <p>
                    First token　420 ms　 Speed　86 tok/s　 From cache　64 %
                  </p>
                </div>
              </section>
            </div>
            <section className="ixResult">
              <small>Result</small>
              <strong>Root cause　from 5 agents</strong>
              <p>
                PR #4127 lowered the database pool from 40 to 10. Under
                eu-west's traffic every connection was taken by 12:09, so
                requests waited for a slot – the queries themselves stayed fast.
              </p>
              <strong>Proposed fix</strong>
              <p>Set the pool's default back to 40 in config/database.yml</p>
              <footer>
                {result ? (
                  <>
                    {result === "Approved"
                      ? "Approved – it goes out with the next deploy"
                      : "Denied – nothing changes"}
                    <button key="undo" onClick={() => R("")}>
                      Undo
                    </button>
                  </>
                ) : (
                  <>
                    <button onClick={() => answer("Denied")}>Deny</button>
                    <button onClick={() => answer("Approved")}>Approve</button>
                  </>
                )}
              </footer>
            </section>
          </div>
        </div>
        {notice}
      </main>
      <div
        className="cwDock wtDock"
        data-open={open}
        style={{ gridTemplateColumns: (open ? width * unit - 4 : 0) + "px" }}
      >
        <aside className="wtPanel" inert={!open}>
          <ResizeHandle
            workspace
            side={-1}
            size={width}
            set={W}
            home={380}
            lo={300}
            hi={560}
            label="step"
          />
          <div className="wtHead">
            <div role="tablist" aria-label="Step" className="wtStrip">
              <div className="wtSlot" style={{ width: 138 }}>
                <button role="tab" aria-selected="true" aria-label={label}>
                  {glyph(step < 0 ? 0 : flow[step][1])}
                  <span>{label}</span>
                </button>
                <button
                  aria-label={"Close " + label}
                  onClick={() => {
                    S(-1);
                    O(false);
                    requestAnimationFrame(() => back.current?.focus());
                  }}
                >
                  ×
                </button>
              </div>
            </div>
            <span style={{ flex: 1 }} />
            <button aria-label="Close step" onClick={() => O(false)}>
              <G n={22} z={14} />
            </button>
          </div>
          <div role="tabpanel" className="wtBody">
            <InvestigationDetail step={step} />
          </div>
        </aside>
      </div>
    </>
  );
}
const tools = [
  "Web",
  "Files",
  "Notion",
  "Stripe",
  "Linear",
  "Slack",
  "Gmail",
  "GitHub",
  "HubSpot",
  "Google Drive",
];
const types = [
  "Built-in · Browser",
  "Workspace",
  "MCP · Notion",
  "API · Stripe",
  "API · Linear",
  "API · Slack",
  "API · Gmail",
  "API · GitHub",
  "API · HubSpot",
  "API · Google Drive",
];
const permissions = ["Allowed", "Ask first", "Paused"];
const calls = [
  [
    "09:40:58",
    0,
    'query="commerzbank card payments declined today"',
    "Running",
    "2.0s",
    "–",
  ],
  [
    "09:40:22",
    5,
    'channel="#ops"  text="Card payments from DE fail since 09:12 – 41 so far, almost all do_not_honor from one issuer. LIN-482 is open."',
    "Needs you",
    "–",
    "–",
  ],
  [
    "09:40:08",
    1,
    'path="exports/failed-payments-2026-11-19.csv"',
    "Done",
    "420ms",
    "2.1K",
  ],
  [
    "09:39:50",
    4,
    'title="Card payments from DE failing since 09:12" team="Payments" priority="High"',
    "Done",
    "820ms",
    "140",
  ],
  ["09:39:20", 3, 'payment_id="pi_3QK8xL2eZvKYlo2C1"', "Done", "640ms", "410"],
  ["09:38:55", 3, 'payment_id="pi_3QK8xL2eZvKYl"', "Failed", "380ms", "60"],
  [
    "09:38:20",
    2,
    'query="card declined do_not_honor" top_k=3',
    "Done",
    "920ms",
    "1.2K",
  ],
  ["09:36:50", 1, 'path="runbooks/issuer-outage.md"', "Done", "180ms", "860"],
  ["09:36:00", 0, 'url="https://status.stripe.com"', "Done", "1.9s", "940"],
  [
    "09:35:20",
    0,
    'query="commerzbank card outage today"',
    "Done",
    "2.3s",
    "1.8K",
  ],
  [
    "09:34:40",
    0,
    'url="https://www.commerzbank.de/status"',
    "Failed",
    "15s",
    "0",
  ],
  [
    "09:19:00",
    5,
    'channel="#general" text="Heads up: payments are down"',
    "Rejected",
    "–",
    "–",
  ],
  [
    "08:53:00",
    4,
    'title="Refund for order 10482 failed twice" team="Support" priority="Medium"',
    "Done",
    "760ms",
    "130",
  ],
  [
    "08:29:00",
    2,
    'query="refund failed insufficient funds" top_k=3',
    "Done",
    "880ms",
    "980",
  ],
  ["08:11:00", 3, 'payment_id="re_3QK2bA2eZvKYlo2R7"', "Done", "640ms", "310"],
  [
    "Nov 18 · 17:21",
    5,
    'channel="#ops" text="Daily check: 12 failed payments yesterday, nothing unusual."',
    "Done",
    "540ms",
    "40",
  ],
  [
    "Nov 18 · 16:59",
    1,
    'path="exports/failed-payments-2026-11-18.csv"',
    "Done",
    "380ms",
    "640",
  ],
  [
    "Nov 18 · 15:11",
    3,
    'payment_id="pi_3QJx0a2eZvKYlo2C9"',
    "Failed",
    "260ms",
    "50",
  ],
  [
    "Nov 18 · 15:10",
    3,
    'payment_id="pi_3QJx0a2eZvKYlo2C9"',
    "Done",
    "590ms",
    "380",
  ],
  [
    "Nov 18 · 13:39",
    0,
    'query="visa 3ds outage europe"',
    "Done",
    "2.5s",
    "1.4K",
  ],
];
function icon(j) {
  return (
    <i
      className="ixAppIcon"
      data-icon={["◉", "◩", "N", "S", "◍", "✣", "M", "◎", "✹", "△"][j]}
      style={{
        color: [
          "#e57",
          "#5af",
          "#111",
          "#65f",
          "#77d",
          "#13b0a0",
          "#e43",
          "#444",
          "#f83",
          "#fa3",
        ][j],
      }}
    ></i>
  );
}
function Menu({ range, setRange, agent, notify }) {
  const [open, O] = state(false),
    button = useRef(null),
    ref = useRef(null);
  const list = agent
    ? [
        "Ops agent Working now",
        "Research agent 5 tools · idle",
        "Support agent 7 tools · idle",
        "Agent settings",
      ]
    : ["Today", "Last 7 days", "Last 30 days"];
  useEffect(() => {
    if (!open) return;
    const outside = (e) => {
      if (
        !ref.current?.contains(e.target) &&
        !button.current.contains(e.target)
      )
        O(false);
    };
    document.addEventListener("pointerdown", outside);
    ref.current.children[agent ? 0 : range].focus();
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  function close() {
    O(false);
    button.current?.focus();
  }
  return (
    <div className="ixSelect">
      <button
        ref={button}
        aria-label={agent ? "Agent Ops agent" : "Time range " + list[range]}
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => O(!open)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") O(true);
        }}
      >
        {agent ? (
          <>
            Ops agent <small>LIVE</small>
          </>
        ) : (
          list[range]
        )}
        ⌄
      </button>
      {open && (
        <div ref={ref} role="menu">
          {list.map((s, j) => (
            <button
              role={agent && j ? "menuitem" : "menuitemradio"}
              aria-checked={
                !agent || j === 0 ? j === (agent ? 0 : range) : undefined
              }
              key={s}
              onClick={() => {
                if (agent && j)
                  notify(
                    j === 3 ? s : "Open " + s.split(" ")[0] + " agent here",
                  );
                else if (!agent) setRange(j);
                close();
              }}
              onKeyDown={(e) => {
                move(e, list.length, j, (k) => ref.current.children[k].focus());
                if (["Escape", "Tab"].includes(e.key)) close();
              }}
            >
              {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
function Connect({ connected, set, close }) {
  const [query, Q] = state(""),
    [choice, C] = state(connected.length % tools.length),
    input = useRef(null);
  const ids = tools
    .map((_, j) => j)
    .filter((j) => tools[j].toLowerCase().includes(query.toLowerCase()));
  const selected = ids.includes(choice) ? choice : ids[0];
  function toggle() {
    if (selected == null) return;
    set(
      connected.includes(selected)
        ? connected.filter((v) => v !== selected)
        : [...connected, selected],
    );
    input.current?.focus();
  }
  useLayoutEffect(() => {
    input.current.focus();
  }, []);
  return (
    <div
      className="ixMask"
      onPointerDown={(e) => {
        if (e.currentTarget === e.target) close();
      }}
    >
      <section
        role="dialog"
        aria-label="Connect a tool to Ops agent"
        className="ixModal"
        onKeyDown={(e) => {
          if (e.key === "Escape") close();
        }}
      >
        <header>
          <button aria-label="Back" onClick={close}>
            ‹
          </button>{" "}
          Tools{" "}
          <input
            role="combobox"
            ref={input}
            aria-label="Search tools"
            placeholder="Search tools"
            value={query}
            onChange={(e) => Q(e.target.value)}
            aria-expanded="true"
            aria-activedescendant={
              selected != null ? "ixOpt" + selected : undefined
            }
            onKeyDown={(e) => {
              if (ids.length && ["ArrowUp", "ArrowDown"].includes(e.key))
                move(e, ids.length, ids.indexOf(selected), (n) => {
                  C(ids[n]);
                  document
                    .getElementById("ixOpt" + ids[n])
                    ?.scrollIntoView({ block: "nearest" });
                });
              if (e.key === "Enter") toggle();
            }}
          />
        </header>
        <aside role="listbox" aria-label="Tools">
          {["Connected", "Available"].map((s, k) => (
            <div role="group" aria-label={s} key={s}>
              <small>{s}</small>
              {ids
                .filter((j) => connected.includes(j) === !k)
                .map((j) => (
                  <button
                    id={"ixOpt" + j}
                    role="option"
                    key={j}
                    aria-selected={j === selected}
                    aria-label={tools[j] + " " + types[j].split(" ")[0]}
                    onClick={() => {
                      C(j);
                      input.current.focus();
                    }}
                  >
                    {icon(j)}
                    {tools[j]} <small>{types[j].split(" ")[0]}</small>
                  </button>
                ))}
            </div>
          ))}
        </aside>
        {selected != null ? (
          <article>
            {icon(selected)}
            <h3>Ops agent + {tools[selected]}</h3>
            <small>{types[selected]}</small>
            <p>
              {selected === 7
                ? "Searches code and reads pull requests and issues"
                : "Use " + tools[selected] + " from the current workspace."}
            </p>
            {selected === 7 && (
              <p>
                Search code across repos
                <br />
                Read pull requests
                <br />
                Comment on issues
              </p>
            )}
            <button onClick={toggle}>
              {connected.includes(selected) ? "Disconnect" : "Connect"}
            </button>
          </article>
        ) : (
          <article>No tools found</article>
        )}
        <footer>
          {connected.length} of 10 connected　 ↑ ↓ to move　 ↵ to switch
        </footer>
      </section>
    </div>
  );
}
function CallsGrip({ height, H }) {
  const start = useRef(null);
  function change(n) {
    H(Math.min(441, Math.max(160, Math.round(n))));
  }
  return (
    <div
      tabIndex={0}
      role="separator"
      className="ixGrip"
      aria-label="Resize tool calls"
      aria-orientation="horizontal"
      aria-valuemin={160}
      aria-valuemax={441}
      aria-valuenow={height}
      onDoubleClick={() => H(280)}
      onKeyDown={(e) => {
        let d = e.shiftKey ? 64 : 16,
          n = {
            ArrowDown: height - d,
            ArrowUp: height + d,
            Home: 160,
            End: 441,
          }[e.key];
        if (n != null) {
          e.preventDefault();
          change(n);
        }
      }}
      onPointerDown={(e) => {
        if (e.button) return;
        e.currentTarget.focus({ preventScroll: true });
        e.currentTarget.setPointerCapture(e.pointerId);
        start.current = [
          height,
          e.clientY,
          1440 /
            e.currentTarget.closest(".xdesktop").getBoundingClientRect().width,
        ];
      }}
      onPointerMove={(e) => {
        const v = start.current;
        if (v) change(v[0] + (v[1] - e.clientY) * v[2]);
      }}
      onLostPointerCapture={() => (start.current = null)}
    />
  );
}
export function ToolCalls() {
  const [range, R] = state(0),
    [paused, P] = state(false),
    [fold, F] = state(false),
    [failed, B] = state(false),
    [height, H] = state(320),
    [tool, S] = state(-1),
    [detail, D] = state(-1),
    [access, A] = state({ 5: 1, 6: 2 }),
    [modal, M] = state(false),
    [connected, C] = state([0, 1, 2, 3, 4, 5, 6]),
    [decision, V] = state(""),
    [age, T] = state(0),
    [notice, notify] = useNotice();
  const side = useRef(null),
    opener = useRef(null),
    tabs = useRef([]),
    refs = useRef([]);
  useEffect(() => {
    const t = setInterval(() => T((n) => n + 1), 1000);
    return () => clearInterval(t);
  }, []);
  const panel = tool >= 0 || detail >= 0,
    chosen = detail >= 0 ? calls[detail][1] : tool,
    rows = calls.slice(0, range ? 20 : 15).map((a, k) => {
      let v = [...a];
      if (k === 0) {
        if (age < 3) v[4] = 2 + age + ".0s";
        else v.splice(3, 3, "Done", "4.4s", "1.8K");
      }
      if (k === 1 && decision) v[3] = decision;
      return [...v, k];
    });
  const filtered = rows.filter(
    (a) => (!failed || a[3] === "Failed") && (tool < 0 || a[1] === tool),
  );
  const history = rows.filter((a) => a[1] === chosen),
    accessMode = access[chosen] || 0;
  const run = (k) =>
    k < 11 ? "run_8f3a2c" : k < 15 ? "run_7d10e4" : "run_6b92a1";
  function close() {
    M(false);
    D(-1);
    S(-1);
    requestAnimationFrame(() => opener.current?.focus({ preventScroll: true }));
  }
  useEffect(() => {
    if (!panel) return;
    function escape(e) {
      if (
        e.key === "Escape" &&
        e.target === document.body &&
        side.current?.closest(".detail")
      ) {
        e.stopPropagation();
        S(-1);
        D(-1);
      }
    }
    window.addEventListener("keydown", escape, true);
    return () => window.removeEventListener("keydown", escape, true);
  }, [panel]);
  function show(e, j, k) {
    opener.current = e.currentTarget;
    S(j);
    D(k);
  }
  function switchTab(j) {
    F(false);
    B(!!j);
    tabs.current[j].focus();
  }
  const permit = (
    <div className="ixPermit">
      <p>
        Card payments from DE fail since 09:12 – 41 so far, almost all
        do_not_honor from one issuer. LIN-482 is open.
      </p>
      <button onClick={() => V("Rejected")}>Reject</button>
      <button onClick={() => V("Done")}>Approve</button>
    </div>
  );
  return (
    <main
      className="cwMain ixCalls"
      onKeyDown={(e) => {
        if (e.key === "Escape" && (panel || modal)) close();
      }}
    >
      <div className="ixWorkspace">
        <div className="ixDots">
          <header>
            <Menu agent notify={notify} /> / <Menu range={range} setRange={R} />
            <div role="group" aria-label="Agent controls">
              <button
                aria-label="Connect tool"
                onClick={(e) => {
                  opener.current = e.currentTarget;
                  M(true);
                }}
              >
                ＋ Connect tool
              </button>
              <button
                aria-label={paused ? "Resume" : "Pause agent"}
                onClick={() => {
                  P(!paused);
                  notify(
                    paused
                      ? "Ops agent resumed"
                      : "Ops agent paused – it finishes the call it's on",
                  );
                }}
              >
                {paused ? "▷ Resume" : "Ⅱ Pause agent"}
              </button>
            </div>
          </header>
          <div className="ixNetwork" role="list" aria-label="Agent and tools">
            <svg viewBox="0 0 662 170" preserveAspectRatio="none">
              {connected.map((j, k) => {
                const x = (k % 4) * 169 + 80,
                  y = 36 + Math.floor(k / 4) * 72;
                return (
                  <path
                    key={j}
                    d={
                      "M331 0 V" +
                      (y - 24) +
                      " Q331 " +
                      (y - 17) +
                      " " +
                      (x < 331 ? 324 : 338) +
                      " " +
                      (y - 17) +
                      " H" +
                      x +
                      " V" +
                      y
                    }
                    stroke="#8bc2ff"
                    strokeWidth="1.4"
                    fill="none"
                  />
                );
              })}
            </svg>
            <button
              role="listitem"
              className="ixCore"
              aria-label={
                "Ops agent, agent, " +
                (paused ? "Paused" : decision ? "Ready" : "Needs you") +
                ", " +
                connected.length +
                " tools, " +
                rows.length +
                " calls today"
              }
              onClick={() => notify("Ops agent")}
            >
              <i>⁙</i>
              <div>
                Ops agent<small>✺ Sonnet 5.5</small>
              </div>
              <b>{paused ? "Paused" : decision ? "Ready" : "Needs you"}</b>
            </button>
            <div>
              {connected.map((j, k) => {
                const n = rows.filter((a) => a[1] === j).length,
                  avg = (
                    range
                      ? [
                          age < 3 ? "5.4s" : "5.2s",
                          "327ms",
                          "900ms",
                          "502ms",
                          "790ms",
                          "540ms",
                        ]
                      : [
                          age < 3 ? "6.4s" : "5.9s",
                          "300ms",
                          "900ms",
                          "553ms",
                          "790ms",
                        ]
                  )[j],
                  mode = permissions[access[j] || 0],
                  status =
                    mode === "Paused"
                      ? "Paused"
                      : j === 0 && age < 3
                        ? "Calling"
                        : j === 5 && !decision
                          ? "Needs you"
                          : "Ready";
                return (
                  <button
                    role="listitem"
                    ref={(el) => (refs.current[k] = el)}
                    key={j}
                    aria-label={
                      tools[j] +
                      ", " +
                      types[j] +
                      ", " +
                      status +
                      ", " +
                      mode +
                      ", " +
                      n +
                      " calls" +
                      (avg ? ", " + avg + " on average" : "")
                    }
                    onClick={(e) => show(e, j, -1)}
                    onKeyDown={(e) =>
                      move(e, connected.length, k, (n) =>
                        refs.current[n].focus(),
                      )
                    }
                  >
                    {icon(j)}
                    <div>
                      {tools[j]}
                      <small>
                        {n || "No"} calls　
                        {mode === "Ask first" ? "Ask first" : avg}
                      </small>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
        <section
          className="ixTable"
          style={{ height: (fold ? 41 : height) * unit }}
        >
          {!fold && <CallsGrip height={height} H={H} />}
          <header>
            <div role="tablist" aria-label="Tool calls">
              {["Tool calls", "Failed"].map((s, j) => (
                <button
                  role="tab"
                  key={s}
                  ref={(el) => (tabs.current[j] = el)}
                  aria-selected={!fold && failed === !!j}
                  aria-label={j ? s + ", " + (range ? 3 : 2) : s}
                  onClick={() => switchTab(j)}
                  onKeyDown={(e) => move(e, 2, j, switchTab)}
                >
                  {j ? "△" : "⚒"} {s} {j === 1 && <b>{range ? 3 : 2}</b>}
                </button>
              ))}
            </div>
            {tool >= 0 && (
              <button
                aria-label={"Showing " + tools[tool] + " only – show all tools"}
                onClick={() => S(-1)}
              >
                {tools[tool]} ×
              </button>
            )}
            <small>
              ⚒　{rows.length}　 ◉　{range ? 85 : 87}%　 ◷　2.1s　　
              8.9K　tokens
            </small>
            <button
              aria-label={fold ? "Show tool calls" : "Fold tool calls"}
              aria-expanded={!fold}
              onClick={() => F(!fold)}
            >
              {fold ? "⌃" : "⌄"}
            </button>
          </header>
          {!fold && (
            <div role="tabpanel">
              <table>
                <thead>
                  <tr>
                    {[
                      "Time",
                      "Tool",
                      "Input",
                      "Status",
                      "Duration",
                      "Tokens",
                      "Run",
                    ].map((s) => (
                      <th key={s}>{s}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(
                    ([time, j, input, status, duration, tokens, k]) => (
                      <tr
                        key={k}
                        tabIndex={0}
                        aria-label={[
                          time,
                          tools[j],
                          status,
                          ...(duration === "–" ? [] : [duration]),
                          input,
                        ].join(", ")}
                        onClick={(e) => show(e, tool, k)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") show(e, tool, k);
                          if (e.key === "ArrowDown")
                            e.currentTarget.nextElementSibling?.focus();
                          if (e.key === "ArrowUp")
                            e.currentTarget.previousElementSibling?.focus();
                        }}
                      >
                        <td>{time}</td>
                        <td>
                          {icon(j)} {tools[j]}
                        </td>
                        <td>{input}</td>
                        <td>
                          <b data-s={status}>{status}</b>
                        </td>
                        <td>{duration}</td>
                        <td>{tokens}</td>
                        <td>{run(k)}</td>
                      </tr>
                    ),
                  )}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
      {panel && (
        <aside role="region" tabIndex={-1} ref={side} className="ixSide">
          <header>
            {icon(chosen)}
            {tools[chosen]} <small>{types[chosen]}</small>
            {detail < 0 && (
              <small>
                {accessMode === 2
                  ? "Paused"
                  : chosen === 5 && !decision
                    ? "Needs you"
                    : "Ready"}
              </small>
            )}
            <button
              aria-label={detail >= 0 ? "Close call panel" : "Close tool panel"}
              onClick={close}
            >
              <i className="ixDismiss" />
            </button>
          </header>
          {detail >= 0 ? (
            <>
              <h3>{rows[detail]?.[3] || calls[detail][3]}</h3>
              {detail === 1 && !decision && permit}
              <small>DURATION　　 TOKENS　　 RUN</small>
              <p>
                {calls[detail][4]}　　　 {calls[detail][5]}　　　 {run(detail)}
              </p>
              <small>INPUT</small>
              <button
                aria-label="Copy the input"
                onClick={() =>
                  navigator.clipboard
                    .writeText(calls[detail][2])
                    .then(() => notify("Copied"))
                    .catch(() => {})
                }
              >
                Copy
              </button>
              <pre>{calls[detail][2]}</pre>
              <small>OUTPUT</small>
              <p>
                {detail === 1 && !decision
                  ? "Runs once someone approves it."
                  : calls[detail][3] === "Failed"
                    ? "Nothing came back."
                    : "Call completed"}
              </p>
              <button
                onClick={() => {
                  S(chosen);
                  D(-1);
                  requestAnimationFrame(() => side.current?.focus());
                }}
              >
                All calls to {tools[chosen]}
              </button>
            </>
          ) : (
            <>
              <p>
                {chosen === 0
                  ? "Searches the web and reads the pages it finds"
                  : chosen === 3
                    ? "Looks up a payment, its customer and why it failed"
                    : "Ops agent uses " + tools[chosen] + " in this workspace."}
              </p>
              {chosen === 5 && !decision && permit}
              <small>AGENT ACCESS</small>
              <div role="radiogroup">
                {permissions.map((s, j) => (
                  <button
                    key={s}
                    role="radio"
                    aria-checked={accessMode === j}
                    onClick={() => A({ ...access, [chosen]: j })}
                    onKeyDown={(e) => {
                      let parent = e.currentTarget.parentElement;
                      move(e, 3, j, (k) => {
                        A({ ...access, [chosen]: k });
                        parent.children[k].focus();
                      });
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <p>
                {accessMode === 1
                  ? "Approve each call to " + tools[chosen] + "."
                  : accessMode === 2
                    ? "Calls are paused."
                    : "Ops agent calls " +
                      tools[chosen] +
                      " on its own whenever it needs to."}
              </p>
              <small>HISTORY</small>
              <p>{history.length} calls today</p>
              {history
                .filter((v) => v[3] !== "Needs you")
                .map(([time, j, input, status, , , k]) => (
                  <button
                    key={k}
                    aria-label={time + ", " + status + ", " + input}
                    onClick={() => D(k)}
                  >
                    {input}
                  </button>
                ))}
              <small>TECHNICAL DETAILS</small>
              <button
                onClick={() => {
                  C(connected.filter((v) => v !== chosen));
                  close();
                }}
              >
                Disconnect {tools[chosen]}
              </button>
            </>
          )}
        </aside>
      )}
      {notice}
      {modal && <Connect connected={connected} set={C} close={close} />}
    </main>
  );
}
