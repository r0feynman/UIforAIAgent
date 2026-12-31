import React, {
  useRef,
  useState as state,
  useEffect,
  useLayoutEffect,
} from "react";
import { crewUpdates, boardUpdates } from "./agents-first-data";
const ink = ["#3284ff", "#995bff", "#ff4698", "#ff870a", "#0cb4a1", "#39cc75"];
function Mark({ c = 0 }) {
  return (
    <i className="afMark" aria-hidden style={{ color: ink[c % ink.length] }} />
  );
}
function useClock(period, paused = false, delay = 100) {
  const [tick, T] = state(0);
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => T((t) => (t + delay) % period), delay);
    return () => clearInterval(id);
  }, [period, paused, delay]);
  return [tick, T];
}
function keys(e, j, n, choose) {
  let k = {
    ArrowUp: j - 1,
    ArrowLeft: j - 1,
    ArrowRight: j + 1,
    ArrowDown: j + 1,
    Home: 0,
    End: n - 1,
  }[e.key];
  if (k != null) {
    e.preventDefault();
    choose(Math.min(n - 1, Math.max(0, k)));
  }
}
const logs = [
  ["read the brief in", "#pricing-launch", 12, "Plan"],
  ["pulled the frames from", "Pricing / Desktop", 13],
  ["handed checkout and copy to two sub-agents", "", 14],
  ["set up the plans in", "Pro · Team", 15, "Build", 1],
  ["drafted the plan copy in", "Pricing copy", 15, "", 2],
  ["created", "PricingTable.tsx", 17, "", 0, "+184"],
  ["added Stripe checkout to", "checkout.ts", 18, "", 1, "+62 −8"],
  ["left a note", "", 19, "", 2],
  ["merged both into", "PR #482", 20],
  ["ran the tests", "4 of 12 failed", 21, "Test"],
  ["fixed the currency format in", "format.ts", 22, "", 0, "+6 −2"],
  ["ran the tests again", "12 of 12 passed", 23],
  ["wants to deploy", "pricing-v2", 24, "Ship"],
  ["Deployed", "pricing-v2", 25, "", 0, "to production"],
];
function Activity() {
  const [time, reset] = useClock(16000),
    [decision, D] = state(""),
    pane = useRef(null),
    [follow, F] = state(true);
  useEffect(() => {
    if (!decision) return;
    const id = setTimeout(() => reset(0), 2200);
    return () => clearTimeout(id);
  }, [decision]);
  const count =
    4 +
    [700, 2200, 3500, 4900, 5850, 6600, 7900, 9200, 10700, 13700].filter(
      (x) => time >= x,
    ).length;
  const answer = decision || (time >= 13400 ? "You approved" : "");
  const total =
    answer === "You said not now"
      ? 13
      : decision === "You approved"
        ? 14
        : count;
  useEffect(() => {
    if (time === 0) {
      D("");
      F(true);
    }
  }, [time]);
  useLayoutEffect(() => {
    let el = pane.current;
    if (follow) el.scrollTop = el.scrollHeight;
  }, [total, answer]);
  return (
    <section className="afCard afActivity">
      <header>
        <b>Activity</b>Ship the pricing page
        <small>
          {total > 4 && total < 13 && time % 1300 < 630
            ? "Working"
            : total + " events"}
        </small>
      </header>
      <div
        ref={pane}
        role="region"
        aria-label="Activity – Ship the pricing page"
        tabIndex={0}
        onScroll={(e) => {
          let el = e.currentTarget;
          F(el.scrollTop + el.clientHeight + 12 >= el.scrollHeight);
        }}
      >
        {logs.slice(0, total).map(([s, tag, min, phase, c = 0, tail], j) => {
          let link = [0, 1, 4, 8].includes(j),
            content = (
              <>
                {[0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 13].includes(j) && (
                  <i aria-hidden>
                    {
                      [
                        "✣",
                        "◈",
                        "",
                        "S",
                        "▣",
                        "◫",
                        "◫",
                        "",
                        "◉",
                        "",
                        "◫",
                        "",
                        "◉",
                        "◉",
                      ][j]
                    }
                  </i>
                )}
                {tag}
              </>
            );
          return (
            <article key={j} style={{ "--lane": c * 14 + "px" }}>
              {phase && <small>{phase}</small>}
              <div>
                <i className="afPoint" />
                <Mark c={c} />
                <span>
                  {j !== 13 && (
                    <b>{["Builder", "Checkout agent", "Copy agent"][c]} </b>
                  )}
                  {s}{" "}
                  {tag &&
                    (link ? (
                      <a
                        aria-label={tag}
                        href={"#" + tag}
                        onClick={(e) => e.preventDefault()}
                      >
                        {content}
                      </a>
                    ) : (
                      <em
                        data-tone={j === 9 ? "red" : j === 11 ? "green" : null}
                      >
                        {content}
                      </em>
                    ))}{" "}
                  {tail}
                </span>
                <time>9:{min} AM</time>
              </div>
              {j === 7 && (
                <p>
                  Kept the annual toggle – <span>@maya</span> asked for it last
                  week – and put the savings right next to it.
                </p>
              )}
              {j === 12 && (
                <>
                  <p>
                    All 12 tests pass and the PR is merged. Deploy to production
                    now?
                  </p>
                  <footer>
                    {answer ||
                      ["Approve", "Not now"].map((s, k) => (
                        <button
                          key={s}
                          onClick={() =>
                            D(k ? "You said not now" : "You approved")
                          }
                        >
                          {s}
                        </button>
                      ))}
                  </footer>
                </>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
const systems = ["Claude Code", "Kenny", "Codex", "Keith"],
  sources = ["Support inbox", "billing-api", "Onboarding", "Design system"],
  dest = ["Replies", "Pull requests", "Tickets", "Docs"];
function Board() {
  const [time] = useClock(18500),
    [signed, S] = state(false),
    [hover, H] = state(-1);
  useEffect(() => {
    if (!time) S(false);
  }, [time]);
  const entries = [
    ...["2 updates", "1 update", "1 update", "2 updates"].map((s) => [
      "idle",
      s,
    ]),
    ...[
      "Answered 14 billing tickets",
      "Wrote the Stripe v2 migration",
      "Rewrote the welcome checklist",
      "Documented the new Button tokens",
    ].map((s) => ["last update", s]),
    ["1", "latest #4812"],
    ["2", "latest #601"],
    ["1", "latest ENG-212"],
    ["2", "latest Welcome"],
  ];
  let owners = [0, 0, 3, 3],
    counts = [1, 2, 2, 1],
    last = 0;
  for (const [at, j, s, t] of boardUpdates) {
    if (time < at * 1000) break;
    if (j < 4 && s === "working") last = j;
    if (j >= 4 && j < 8) {
      owners[j - 4] = last;
      counts[j - 4]++;
    }
    entries[j] = [s, t];
  }
  if (signed && entries[5][0] === "needs you")
    entries[5] = ["last update", "Backfilled 2,184 invoices"];
  function user(j) {
    return (
      <i
        aria-hidden
        className="afUser"
        style={{ color: [ink[3], ink[1], "#222", ink[2]][j] }}
      >
        {["✳", "◕", "◎", "❻"][j]}
      </i>
    );
  }
  function props(j) {
    return {
      tabIndex: 0,
      onFocus: () => H(j),
      onBlur: () => H(-1),
      onMouseEnter: () => H(j),
      onMouseLeave: () => H(-1),
    };
  }
  return (
    <div className="afNetwork">
      <svg width="772" height="434">
        {[
          [0, 0],
          [0, 1],
          [1, 1],
          [1, 2],
          [2, 1],
          [2, 2],
          [3, 2],
          [3, 3],
          [0, 0, 1],
          [1, 1, 1],
          [2, 2, 1],
          [2, 3, 1],
          [3, 3, 1],
        ].map(([a, b, lower], j) => {
          const x = a * 195.5 + 93,
            y = lower ? 314 : 48,
            end = b * 195.5 + 93,
            h = lower ? 43 : 14 + a * 14,
            active =
              hover < 0 ||
              hover === (lower ? 4 : 0) + a ||
              hover === (lower ? 8 : 4) + b;
          return (
            <g
              key={j}
              stroke={ink[[3, 1, 0, 2][a]]}
              opacity={active ? 0.75 : 0.12}
              fill="white"
            >
              <path
                d={
                  x === end
                    ? "M" + x + " " + y + "v72"
                    : "M" +
                      x +
                      " " +
                      y +
                      "v" +
                      (h - 5) +
                      "q0 5 " +
                      Math.sign(end - x) * 5 +
                      " 5H" +
                      (end - 5 * Math.sign(end - x)) +
                      "Q" +
                      end +
                      " " +
                      (y + h) +
                      " " +
                      end +
                      " " +
                      (y + h + 5) +
                      "V" +
                      (y + 72)
                }
                fill="none"
              />
              {[0, 1].map((k) => (
                <circle key={k} cx={k ? end : x} cy={y + 72 * k} r={3.3} />
              ))}
            </g>
          );
        })}
      </svg>
      {entries.map(([s, t], j) => {
        const k = j % 4,
          name = [...systems, ...sources, ...dest][j],
          middle = j >= 4 && j < 8;
        return (
          <div
            key={name}
            className="afCard"
            {...props(j)}
            aria-label={
              middle ? name + ", " + s + ": " + t : name + ": " + s + ", " + t
            }
          >
            <header>
              {j < 4 ? (
                user(k)
              ) : j < 8 ? (
                <Mark c={k} />
              ) : (
                <i className="afFolder" />
              )}
              <div>
                <b>{name}</b>
                <small>
                  {j < 4
                    ? t
                    : j < 8
                      ? ["Intercom", "GitHub", "Linear", "Figma"][k]
                      : s + " today · " + t.slice(7)}
                </small>
              </div>
              {j < 4 && <i className="afLamp" data-busy={s === "working"} />}
            </header>
            {middle && (
              <>
                <p key={t}>
                  <small style={{ color: ink[[3, 1, 0, 2][owners[k]]] }}>
                    {systems[owners[k]]}
                  </small>
                  {t}
                </p>
                <div className="afHeat">
                  {Array.from({ length: 14 }, (_, n) => (
                    <i
                      key={n}
                      style={{
                        background:
                          n < 14 - counts[k] ? "#f3f3f3" : ink[(k + n) % 5],
                      }}
                    />
                  ))}
                </div>
                <footer>
                  {user(owners[k])}
                  {s === "needs you" ? (
                    <button onClick={() => S(true)}>Review</button>
                  ) : (
                    <small>
                      {counts[k]} update{counts[k] === 1 ? "" : "s"}
                    </small>
                  )}
                </footer>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}
const history = [
  ["Read the brief", 9, 2, 0],
  ["Scaffolded the pricing page", 30, 8, 4],
  ["Wrote the plan copy", 47, 13, 1],
  ["Built the pricing table", 81, 24, 3],
  ["Added Stripe checkout", 122, 38, 5],
  ["Tests failing – 4 of 12", 148, 42, 0],
  ["Switched to Stripe Elements", 186, 54, 3],
  ["Tests pass – 12 of 12", 210, 58, 0],
  ["Opened the pull request", 221, 61, 1],
];
const clock = (n) => Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0");
function Checkpoints() {
  const [time, T] = useClock(16000),
    [branch, B] = state(null),
    refs = useRef([]);
  useEffect(() => {
    if (!time) B(null);
  }, [time]);
  let n = Math.min(9, 1 + Math.floor(time / 1400)),
    past = branch ? branch.n : Math.min(n, 6),
    extra = branch
      ? Math.min(3, 1 + Math.floor((time - branch.time) / 1400))
      : n - past;
  let rows = [...history.slice(0, past), ...history.slice(6, 6 + extra)];
  let cost = history[past - 1][2] + (extra ? [12, 16, 19][extra - 1] : 0),
    left = branch ? branch.j : 3;
  function rewind(j) {
    if (j === rows.length - 1) return;
    B({ j, n: past, time });
  }
  return (
    <section className="afCard afCheck">
      <header>
        ⚑ <b>Checkpoints</b>Ship the pricing page
        <small>
          {rows.length} checkpoint{rows.length === 1 ? "" : "s"} ·{" "}
          {extra ? "2 attempts · " : ""}${(cost / 100).toFixed(2)}
        </small>
      </header>
      <ol>
        {rows.map(([name, seconds, , files], j) => {
          let same = j === rows.length - 1,
            running = same && time % 1400 < 700 && time < 12200,
            dropped = extra > 0 && j > left && j < past,
            failed = name.startsWith("Tests failing") && !running,
            attempt = extra > 0 && j === past;
          let status = running
            ? ", running"
            : failed
              ? ", failed"
              : dropped && branch && j === past - 1
                ? ", stopped"
                : "";
          return (
            <li
              key={name}
              ref={(el) => (refs.current[j] = el)}
              tabIndex={j === 0 ? 0 : -1}
              data-branch={extra > 0 && j >= past}
              data-left={dropped}
              aria-label={
                name +
                status +
                (dropped ? ", left behind" : "") +
                (attempt ? ", attempt 2" : "") +
                (same ? ", current" : " – press Enter to rewind here")
              }
              onClick={() => rewind(j)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  rewind(j);
                } else keys(e, j, rows.length, (k) => refs.current[k].focus());
              }}
            >
              <i className="afPoint" />
              <i className="afService">
                {
                  ["✣", "◉", "▣", "◈", "S", "◉", "S", "◉", "◉"][
                    history.findIndex((h) => h[0] === name)
                  ]
                }
              </i>
              {name}
              {failed && <em data-tone="red">Failed</em>}
              {attempt && <em>Attempt 2</em>}
              {status === ", stopped" && <em>Stopped</em>}
              <small>
                {files ? "▰　" + files + " file" + (files > 1 ? "s" : "") : ""}
              </small>
              <time>
                {clock(seconds - (j >= past ? 148 - history[past - 1][1] : 0))}
              </time>
              {!same && <button tabIndex={-1}>Rewind</button>}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
function Consensus() {
  const [age] = useClock(13200);
  const stage =
    age < 1000
      ? 7
      : age < 1900
        ? 0
        : age < 2800
          ? 1
          : age < 3650
            ? 2
            : age < 4400
              ? 3
              : age < 5100
                ? 4
                : age < 7300
                  ? 5
                  : age < 8350
                    ? 6
                    : 7;
  const votes = [0, stage === 7 ? 0 : 1, 1, 0, stage >= 6 ? 0 : 2].map(
    (v, j) => (j >= stage ? -1 : v),
  );
  const label =
    stage < 5
      ? "Round 1 · " + stage + "/5 answered"
      : stage === 5
        ? "No consensus"
        : stage - 3 + "/5 agree";
  return (
    <section className="afCard afVote">
      <header>
        <b>Consensus</b>Which database for the analytics events?
        <small
          role="status"
          style={{ width: stage < 5 ? 154 : stage === 5 ? 96 : 86 }}
          aria-label={label.replace("/5", " of 5") + " " + label}
          data-tone={stage >= 6 ? "green" : ""}
        >
          {label}
        </small>
      </header>
      <div className="afVoting">
        <svg width="608" height="204">
          {votes.map((v, j) =>
            v < 0 ? null : (
              <path
                key={j}
                stroke={ink[j]}
                fill="none"
                strokeDasharray={stage >= 6 && v !== 0 ? "3 2" : null}
                d={
                  "M168 " +
                  (18 + 42 * j) +
                  "C290 " +
                  (18 + 42 * j) +
                  " 280 " +
                  (33 + v * 68 + (j - 2) * 4) +
                  " 392 " +
                  (33 + v * 68 + (j - 2) * 4)
                }
              />
            ),
          )}
        </svg>
        <div>
          {[
            "Architect",
            "Cost agent",
            "Security agent",
            "Data agent",
            "Ops agent",
          ].map((s, j) => (
            <div key={s} style={{ "--v": ink[j] }}>
              <Mark c={j} />
              <b>{s}</b>
            </div>
          ))}
        </div>
        <div>
          {["ClickHouse", "Postgres + Timescale", "BigQuery"].map((s, j) => {
            let count = votes.filter((v) => v === j).length;
            return (
              <div key={s} data-win={count >= 3}>
                <header>
                  <b>{s}</b>
                  {count >= 3 && <em data-tone="green">Consensus</em>}
                </header>
                <small>
                  {votes.map((v, k) =>
                    v === j ? (
                      <i key={k} style={{ background: ink[k] }} />
                    ) : null,
                  )}
                  　{count} vote{count === 1 ? "" : "s"}
                  <span>{["column store", "self-hosted", "managed"][j]}</span>
                </small>
              </div>
            );
          })}
        </div>
      </div>
      {stage >= 6 && (
        <footer>
          <Mark c={2} />
          Security agent　disagrees – keeps customer events inside our own VPC
        </footer>
      )}
    </section>
  );
}
const agents = [
  "Report lead",
  "Market research",
  "Competitors",
  "Customer voice",
  "Fact check",
  "Style edit",
];
function Branches() {
  const [pause, P] = state(false),
    [t] = useClock(16800, pause, 50),
    [active, A] = state(-1);
  const pos = (21 + t / 250) % 67.2,
    sec = Math.min(64, Math.floor(pos)),
    x = 518 - (pos - 25) * 15.2;
  const tasks = [
    ["Search", "Read 12 sources", "Sum up"],
    ["Crawl 5 sites", "Compare pricing"],
    ["Query CRM", "Cluster 1,284 tickets"],
    ["Check 18 claims"],
    ["Tone"],
  ];
  const cycles = [-1014, 0, 1014];
  const work =
    pos < 24
      ? 3
      : pos < 28
        ? 2
        : pos < 30
          ? 1
          : pos < 46
            ? 0
            : pos < 55
              ? 2
              : 0;
  const tokens = [
    7 + Math.max(0, sec - 29),
    Math.min(119, sec * 4.72),
    Math.min(81, sec * 2.8),
    Math.min(55, sec * 2.4),
    Math.max(0, sec - 45) * 2,
    Math.max(0, sec - 46) * 1.5,
  ];
  function label(j, left, top, done, old = false) {
    return (
      <button
        style={{ left, top, width: [94, 120, 97, 116, 89, 80][j] }}
        tabIndex={old ? -1 : 0}
        aria-label={agents[j] + (!j ? "" : done ? ", done" : ", working")}
        onFocus={() => A(j)}
        onBlur={() => A(-1)}
        onMouseEnter={() => A(j)}
        onMouseLeave={() => A(-1)}
      >
        <Mark c={[0, 1, 4, 3, 2, 5][j]} />
        {agents[j]}
      </button>
    );
  }
  return (
    <section className="afBranches">
      <div className="afCard">
        <header>
          ⑂ <b>Q4 market report</b>
          <small>
            {work
              ? work + " sub-agent" + (work === 1 ? "" : "s") + " at work"
              : "Report lead at work"}
          </small>
          <time>{clock(sec)} / 1:04</time>
          <button
            aria-label={pause ? "Play" : "Pause"}
            onClick={() => P(!pause)}
          >
            {pause ? "▷" : "Ⅱ"}
          </button>
        </header>
        <div className="afChart">
          {[45, 30, 15].map((n) => (
            <i key={n} style={{ right: 20 + n * 15.2 }}>
              −{n}s
            </i>
          ))}
          <i className="afNow">now</i>
          {label(0, 20, 32, false)}
          {cycles.map((offset, n) => (
            <React.Fragment key={n}>
              {tasks.map((items, j) => {
                let left = x + offset + (j > 2 ? 604 : 0),
                  top = 84 + (j % 3) * 52;
                if (left > 751 || left < -500) return null;
                const done =
                  n === 0 || (pos >= [28, 29, 25, 55, 55][j] && n === 1);
                return (
                  <div key={j} data-dim={active > 0 && active !== j + 1}>
                    {label(j + 1, left, top, done, n === 0 || left < 0)}
                    <div
                      className="afBars"
                      style={{
                        left: left - 22,
                        top: top + 21,
                        color: ink[j + 1],
                      }}
                    >
                      {items.map((s, k) => (
                        <span
                          key={s}
                          style={{ width: Math.max(57, 28 + s.length * 6) }}
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
              {["Plan", "Write the draft", "Final edit"].map((s, j) => (
                <span
                  key={s}
                  className="afBar"
                  style={{ left: x + offset + [-144, 486, 740][j], top: 53 }}
                >
                  {s}
                </span>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>
      <div role="group" aria-label="Context windows" className="afContext">
        <header>
          Context<small>200k window each</small>
        </header>
        {agents.map((s, j) => (
          <div key={s} style={{ opacity: tokens[j] ? 1 : 0.4 }}>
            <Mark c={j} />
            {s}
            <i>
              <span
                style={{ background: ink[j], width: tokens[j] / 2 + "%" }}
              />
            </i>
            <b>{tokens[j] ? Math.round(tokens[j]) + "k" : "–"}</b>
          </div>
        ))}
      </div>
    </section>
  );
}
const projects = [
    "Fix the checkout crash",
    "Write the launch post",
    "Migrate to Postgres 17",
  ],
  crewNames = [
    [
      "Lead",
      "Researcher",
      "Web search",
      "Coder",
      "Linter",
      "Test runner",
      "Reviewer",
      "Docs writer",
    ],
    ["Editor", "Researcher", "Writer", "Fact checker", "SEO"],
    ["Lead", "Planner", "Migrator", "Backup", "Verifier", "Monitor"],
  ];
function Crew() {
  const [project, P] = state(0),
    [time, T] = useClock(32000),
    [menu, M] = state(false),
    [index, I] = state(0),
    [selected, S] = state(-1),
    [focus, F] = state(0),
    [overrides, V] = state({}),
    [send, B] = state(false),
    [note, N] = state(""),
    [message, Q] = state("");
  const refs = useRef([]),
    trigger = useRef(null),
    list = useRef(null),
    popup = useRef(null);
  const names = crewNames[project],
    tree =
      project === 1
        ? [[1], [2, 3, 4]]
        : project === 2
          ? [[1], [2, 3, 4], [5]]
          : [
              [1, 2],
              [3, 4, 5],
              [6, 7],
            ],
    children = tree.flatMap((g) => g.slice(1));
  const data = names.map((_, i) => [
    "Idle",
    children.includes(i) ? "Idle" : "Waiting for work",
    4,
    "8k",
  ]);
  for (let [at, j, status, info, value, tokens] of crewUpdates)
    if (at * 1000 <= time && (!project || j <= 1))
      data[j] = [status, info, value, tokens];
  if (project === 1) {
    data[0] = [
      "Working",
      time < 1450 ? "Outlining the post" : "Delegating",
      12,
      "24k",
    ];
    if (time > 1400) data[1] = ["Working", "Reading 42 tickets", 24, "48k"];
    data[3] = ["Idle", "Idle", 2, "1k"];
    data[4] = ["Idle", "Idle", 2, "640"];
  } else if (project === 2) {
    data[0] = [
      "Working",
      time < 1450 ? "Reading the runbook" : "Watching the copy",
      16,
      "32k",
    ];
    data[1] = ["Done", "Plan with 7 steps", 38, "76k"];
    if (time > 1400) data[2] = ["Working", "Preparing the copy", 20, "40k"];
    data[3] =
      time < 2700
        ? ["Idle", "Idle", 2, "640"]
        : ["Working", "Snapshot 38%", 22, "7k"];
    data[4] = ["Idle", "Idle", 2, "1k"];
    data[5] = ["Working", "p95 at 84ms", 13, "8k"];
  }
  Object.entries(overrides).forEach(([k, s]) => {
    if (data[k]) data[k] = [s, s + " by you", ...data[k].slice(2)];
  });
  useLayoutEffect(() => {
    if (menu) list.current.focus({ preventScroll: true });
  }, [menu]);
  useEffect(() => {
    function outside(e) {
      if (!e.target.closest(".afCrew header,.afProjectMenu")) M(false);
      if (!e.target.closest(".afPeek,.afPerson")) S(-1);
    }
    function esc(e) {
      if (e.key !== "Escape" || (!menu && selected < 0)) return;
      e.preventDefault();
      e.stopPropagation();
      if (e.target === document.body && !menu && !send) return;
      if (menu) {
        M(false);
        trigger.current.focus();
      } else if (send) B(false);
      else S(-1);
    }
    if (menu || selected >= 0) {
      document.addEventListener("pointerdown", outside);
      document.addEventListener("keydown", esc, true);
    }
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", esc, true);
    };
  }, [menu, selected, send]);
  const busy = data.filter((r) => r[0] === "Working").length;
  function pick(j) {
    P(j);
    I(j);
    M(false);
    V({});
    T(0);
    S(-1);
    F(0);
    trigger.current.focus();
  }
  function card(j) {
    let child = children.includes(j),
      [status, info, pct, tokens] = data[j],
      model =
        project === 2 && j === 5
          ? "Claude Haiku"
          : j === 0 || j === 6
            ? "Claude Opus"
            : "Claude Sonnet";
    const name = names[j];
    return (
      <div
        className="afCard afPerson"
        data-child={child}
        ref={(el) => (refs.current[j] = el)}
        tabIndex={focus === j ? 0 : -1}
        aria-label={
          name + ": " + status + ", " + info + ", context " + pct + "%"
        }
        onClick={() => {
          F(j);
          S(j);
          B(false);
          N("");
        }}
        onKeyDown={(e) => {
          if (["Enter", " "].includes(e.key)) {
            e.preventDefault();
            if (selected === j) {
              S(-1);
            } else S(j);
          } else
            keys(e, j, names.length, (k) => {
              if (j === 0 && e.key === "ArrowLeft") k = names.length - 1;
              if (j === names.length - 1 && e.key === "ArrowRight") k = 0;
              F(k);
              S(k);
              refs.current[k]?.focus({ preventScroll: true });
            });
        }}
      >
        <header>
          <Mark c={j === 6 || j === 7 ? 5 : j === 0 ? 0 : j <= 2 ? 1 : 4} />
          <div>
            <b>{name}</b>
            {!child && <small>{model}</small>}
          </div>
          <em
            data-tone={
              status === "Working" ? "blue" : status === "Done" ? "green" : null
            }
          >
            {child ? null : status}
          </em>
        </header>
        <div>{info}</div>
        <footer>
          <i>
            <i style={{ width: pct + "%", background: ink[j % 6] }} />
          </i>
          {tokens} /{" "}
          {child
            ? (project === 2 ? j === 3 : j === 4)
              ? "32k"
              : j === 7
                ? "128k"
                : "64k"
            : project === 2 && j === 5
              ? "64k"
              : "200k"}
        </footer>
        {!child && <small className="afBadges" />}
      </div>
    );
  }
  return (
    <section className="afCrew">
      <header>
        <button
          ref={trigger}
          aria-label={projects[project]}
          aria-haspopup="listbox"
          aria-expanded={menu}
          onClick={() => M(!menu)}
        >
          ▱　{projects[project]}　⌄
        </button>
        <small>
          {busy ? busy + " working" : "1 needs you"}　 {names.length} agents
        </small>
      </header>
      {menu && (
        <div
          className="afProjectMenu afCard"
          role="listbox"
          aria-label="Projects"
          ref={list}
          tabIndex={-1}
          aria-activedescendant={"afp-" + index}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              pick(index);
            } else keys(e, index, 3, I);
          }}
        >
          {projects.map((s, j) => (
            <div
              role="option"
              id={"afp-" + j}
              key={s}
              aria-selected={project === j}
              data-focus={j === index}
              onClick={() => pick(j)}
            >
              {s} <small>{[busy, 1, 2][j]} working</small>
            </div>
          ))}
        </div>
      )}
      <div role="tree" aria-label={projects[project]}>
        <div role="treeitem" aria-label={names[0]} tabIndex={-1}>
          {card(0)}
        </div>
        <div role="group" className="afTeam">
          {tree.map(([j, ...rest]) => (
            <div role="treeitem" key={j} aria-label={names[j]} tabIndex={-1}>
              {card(j)}
              {!!rest.length && (
                <div role="group">
                  {rest.map((k) => (
                    <div
                      role="treeitem"
                      key={k}
                      tabIndex={-1}
                      aria-label={names[k]}
                    >
                      {card(k)}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      {selected >= 0 && (
        <aside
          ref={popup}
          className="afPeek afCard"
          style={{
            left: Math.min(
              552,
              Math.max(0, refs.current[selected]?.offsetLeft || 0),
            ),
            top: selected > 0 ? 86 : 166,
          }}
        >
          <header>
            <b>{names[selected]}</b>
            <button aria-label="Close" onClick={() => S(-1)}>
              ×
            </button>
          </header>
          <p>
            {selected
              ? data[selected][1]
              : project
                ? "Get the 2.4 launch post written, checked and ready to publish"
                : "Fix the checkout crash on empty carts, get it reviewed and merged"}
          </p>
          <small>Claude Opus　 Running　{Math.floor(time / 1000) + 4}s</small>
          <p>Cost　$0.54　 Tokens　{data[selected][3]}</p>
          <p>Linear　GitHub</p>
          {message && <p>{message}</p>}
          {send ? (
            <footer>
              <input
                autoFocus
                aria-label={"Message to " + names[selected]}
                value={note}
                onChange={(e) => N(e.target.value)}
              />
              <button
                disabled={!note.trim()}
                onClick={() => {
                  Q(note);
                  B(false);
                  N("");
                }}
              >
                Send
              </button>
            </footer>
          ) : (
            <footer>
              <button onClick={() => B(true)}>Message</button>
              {overrides[selected] !== "Stopped" && (
                <>
                  <button
                    key={overrides[selected]}
                    onClick={() =>
                      V({
                        ...overrides,
                        [selected]:
                          overrides[selected] === "Paused"
                            ? "Working"
                            : "Paused",
                      })
                    }
                  >
                    {overrides[selected] === "Paused" ? "Resume" : "Pause"}
                  </button>
                  <button
                    onClick={() => V({ ...overrides, [selected]: "Stopped" })}
                  >
                    Stop
                  </button>
                </>
              )}
            </footer>
          )}
        </aside>
      )}
    </section>
  );
}
import { cursorUpdates } from "./agents-first-data";
const docs = ["Researcher", "Designer", "Coder", "Writer"],
  table = ["Planner", "Analyst", "Ops", "Reviewer"];
function Cursors() {
  const [mode, M] = state(0),
    [time, T] = useClock(14400),
    [follow, F] = state(-1),
    [visible, V] = state(false),
    [resolved, R] = state(false),
    [accepted, A] = state(false),
    [reply, Q] = state(""),
    [posted, P] = state("");
  const names = mode ? table : docs,
    info = ["", "", "", ""];
  for (let [t, j, name] of cursorUpdates)
    if (1000 * t + 350 <= time) info[j] = name;
  if (mode && time > 750) {
    info[0] = time < 2150 ? "Checking the dates" : "Fixing the date";
    info[1] = time < 2150 ? "Finding an owner" : "Assigning";
    info[2] = time < 1500 ? "" : "Updating the status";
    info[3] =
      time < 1500 ? "" : time < 2500 ? "Reading the tasks" : "Leaving a note";
  }
  const on = time >= 2300,
    pending = on && !accepted,
    writer = mode ? "Reviewer" : "Coder",
    question = mode
      ? "Draft the launch email first?"
      : 'Should waitlist and everyone share one date format? I\'d use "Nov 3" everywhere.';
  function start(k) {
    M(k);
    T(0);
    R(false);
    A(false);
    V(false);
    F(-1);
    P("");
  }
  useEffect(() => {
    if (!time) {
      A(false);
      R(false);
    }
  }, [time]);
  const rows = [
    ["Write the launch post", "Writer", "Nov 3", "Doing"],
    ["Record the demo video", "Designer", "Nov 5", "To do"],
    ["Email the waitlist", "Ops", "Nov 12", "To do"],
    ["Live Q&A", "—", "Nov 14", "Idea"],
  ];
  return (
    <section className="afCursors">
      <div role="tablist" aria-label="Views">
        {["Doc", "Table"].map((s, j) => (
          <button
            key={s}
            role="tab"
            aria-selected={mode === j}
            onClick={() => start(j)}
          >
            {s}
          </button>
        ))}
      </div>
      <div className="afDocument afCard">
        <header>
          ▧　Product / Launches
          <div
            role="group"
            aria-label="Agents in this document"
            style={{ left: time < 700 ? 451 : 409 }}
          >
            {names.map((s, j) => (
              <button
                key={s}
                aria-label={
                  info[j]
                    ? (j === follow ? "Stop following " : "Follow ") +
                      s +
                      " – " +
                      info[j]
                    : "Follow " + s + " (not in the document)"
                }
                aria-pressed={j === follow}
                style={{ color: ink[[3, 0, 2, 4][j]] }}
                onClick={() => F(follow === j ? -1 : j)}
              >
                {["✳", "✦", "▥", "◎"][j]}
              </button>
            ))}
          </div>
          <small>
            {pending ? "2 suggestions" : info.filter(Boolean).length + " here"}{" "}
            {time > 450 && "$" + Math.min(1.09, time * 0.00012).toFixed(2)}
          </small>
          <button disabled={!pending} onClick={() => A(true)}>
            Accept all
          </button>
        </header>
        {mode ? (
          <article>
            <h2>Pulse 2.0 – launch tasks</h2>
            <table>
              <thead>
                <tr>
                  {["Task", "Owner", "Due", "Status"].map((s) => (
                    <th key={s}>{s}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r, j) => (
                  <tr key={j}>
                    {r.map((s, k) => (
                      <td key={k}>
                        {on &&
                        ((j === 2 && k === 2) || (j === 3 && k === 1)) ? (
                          <>
                            {pending && <del>{s}</del>}
                            <ins>{j === 2 ? "Nov 10" : "Maya"}</ins>
                          </>
                        ) : (
                          s
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p>＋　Add row</p>
          </article>
        ) : (
          <article>
            <h2>
              Pulse 2.0 – launch{" "}
              {time >= 3880 ? (
                <>
                  {pending && <del>brief</del>}
                  <ins>plan</ins>
                </>
              ) : (
                "brief"
              )}
            </h2>
            <p>
              Teams lose{" "}
              {on ? (
                <>
                  {pending && <del>about 40%</del>}
                  <ins>38%</ins>
                </>
              ) : (
                "about 40%"
              )}{" "}
              of their week to status updates. Pulse turns that work into a
              short daily brief, so nobody has to write one.
            </p>
            <div className="afHero">
              <div
                role="img"
                aria-label={time > 5000 ? "Product preview" : "Image loading"}
              />
              <p>
                The hero is the brief itself: one calm screen a team lead reads
                on Monday morning. Short, current and written from the work, so
                the week starts without a status meeting.
              </p>
            </div>
            <h3>Rollout</h3>
            <pre>
              {
                'const rollout = {\n  waitlist: "Nov 3",\n  everyone: "second week of November",\n};'
              }
            </pre>
            <p>
              Launch week: one short post, a demo video and an email to the
              waitlist.
            </p>
            <h3>What ships</h3>
            <ul>
              <li>
                Daily briefs for every project, written from the work itself
              </li>
              <li>Nudges when a task has been quiet for too long</li>
            </ul>
          </article>
        )}
        {info.map((s, j) =>
          !s || (j > 1 && time < 1200) ? null : (
            <aside
              key={j}
              style={{
                left: [135, 220, 327, 440][j] + (on ? 38 : 0),
                top: (mode ? 130 : 148) + j * 82,
                opacity: follow < 0 || follow === j ? 1 : 0.32,
              }}
            >
              <b>{names[j]}</b>
              <br />
              {s}
            </aside>
          ),
        )}
        {!resolved && (!mode || time >= 2200) && (
          <div
            className="afComment"
            data-open={visible}
            onMouseEnter={() => V(true)}
            onMouseLeave={() => V(false)}
          >
            <button
              aria-label={"Comment from " + writer + ": " + question}
              aria-expanded={visible}
              onClick={() => V(true)}
            >
              ◉
            </button>
            {
              <div
                role="group"
                aria-hidden={!visible}
                aria-label={"Comment from " + writer}
              >
                <b>{writer}</b>　 now<p>{question}</p>
                {posted}
                <footer>
                  <input
                    placeholder={"Reply to " + writer}
                    aria-label={"Reply to " + writer}
                    value={reply}
                    onChange={(e) => Q(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        P(reply);
                        Q("");
                      }
                    }}
                  />
                  <button aria-label="Resolve" onClick={() => R(true)}>
                    ✓
                  </button>
                </footer>
              </div>
            }
          </div>
        )}
        <div role="status" className="afStatus">
          {accepted ? "Accepted all suggestions" : ""}
        </div>
      </div>
    </section>
  );
}
const views = [
  Activity,
  Board,
  Branches,
  Checkpoints,
  Consensus,
  Crew,
  Cursors,
];
export function AgentsFirst({ i }) {
  const Demo = views[i - 20];
  return (
    <div
      className="afStage"
      style={{ height: [667, 546, 560, 560, 520, 700, 790][i - 20] }}
      onKeyDown={(e) => {
        if (e.key === "Escape") e.stopPropagation();
      }}
    >
      <Demo />
    </div>
  );
}
