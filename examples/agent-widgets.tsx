import React, { useState, useEffect, useRef, useId } from "react";
const commands = [
  [
    "Suggestions",
    ["Write an email", "Gmail", "⌘1"],
    ["Ask assistant", "Summaries, drafts, answers", "⌘2"],
    ["Create a task", "ClickUp", "⌘3"],
    ["Add contact to CRM", "HubSpot", "⌘4"],
    ["Schedule a meeting", "Google Calendar", "⌘5"],
  ],
  [
    "Share",
    ["Post an update", "#team-updates"],
    ["Save as page", "Notion · Meeting notes"],
  ],
  [
    "General",
    ["New document", "", "N"],
    ["Invite teammates", "", "I"],
    ["Upload files", "", "U"],
    ["Switch to dark mode", "", "⇧D"],
  ],
  [
    "Go to",
    ["Home", "", "GH"],
    ["Inbox", "", "GI"],
    ["Reports", "", "GR"],
    ["Settings", "", "GS"],
    ["Help & feedback", "", "?"],
  ],
] as [string, ...string[][]][];
function keys(chars: string) {
  return [...(chars || "")].map((c) => <kbd key={c}>{c}</kbd>);
}
export function CommandPalette({ Brand }) {
  const [q, Q] = useState(""),
    [choice, C] = useState(0),
    [note, N] = useState(""),
    [dark, D] = useState(false),
    id = useId(),
    input = useRef(null),
    box = useRef(null),
    timer = useRef(null);
  const groups = commands
    .map(([name, ...rows]) => ({
      name,
      rows: rows
        .map((c) =>
          dark && c[0] === "Switch to dark mode"
            ? ["Switch to light mode", "", c[2]]
            : c,
        )
        .filter((c) =>
          c
            .slice(0, 2)
            .join(" ")
            .toLowerCase()
            .includes(q.trim().toLowerCase()),
        ),
    }))
    .filter((s) => s.rows.length);
  if (q.trim())
    groups.unshift({
      name: "Assistant",
      rows: [["Ask assistant about “" + q.trim() + "”"]],
    });
  const options = groups.flatMap((o) => o.rows),
    active = options[choice] || options[0];
  function execute(c = active) {
    N(c[0]);
    if (c[0].startsWith("Switch to ")) D(!dark);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => N(""), 1800);
    input.current.focus({ preventScroll: true });
  }
  function move(i) {
    i = (i + options.length) % options.length;
    C(i);
    const list = box.current,
      el = list.querySelectorAll("[role=option]")[i];
    if (i === 0) list.scrollTop = 0;
    else if (el) el.scrollIntoView({ block: "nearest" });
  }
  useEffect(() => {
    function shortcut(e) {
      if (!input.current || !input.current.closest(".detail")) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        input.current.focus();
      }
    }
    document.addEventListener("keydown", shortcut);
    return () => {
      clearTimeout(timer.current);
      document.removeEventListener("keydown", shortcut);
    };
  }, []);
  return (
    <div className="agWidget agCommands" data-dark={dark}>
      <header>
        <i />
        <input
          ref={input}
          value={q}
          role="combobox"
          aria-label="Command"
          aria-expanded="true"
          aria-autocomplete="list"
          aria-controls={id}
          aria-activedescendant={id + choice}
          placeholder="Type a command or search…"
          onChange={(e) => {
            Q(e.target.value);
            C(0);
            box.current.scrollTop = 0;
          }}
          onKeyDown={(e) => {
            const key = e.key;
            if (key === "Escape") {
              if (q) {
                Q("");
                move(0);
              }
            } else if (key === "Tab") {
              let g = groups.findIndex((g) => g.rows.includes(active));
              move(
                options.indexOf(
                  groups[
                    (g + groups.length + (e.shiftKey ? -1 : 1)) % groups.length
                  ].rows[0],
                ),
              );
            } else if (key === "ArrowDown" || key === "ArrowUp")
              move(choice + (key === "ArrowDown" ? 1 : -1));
            else if (key === "Enter") execute();
            else if (
              (e.metaKey || e.ctrlKey) &&
              /^[1-5]$/.test(key) &&
              groups.find((g) => g.name === "Suggestions")?.rows[+key - 1]
            )
              execute(
                groups.find((g) => g.name === "Suggestions").rows[+key - 1],
              );
            else return;
            e.stopPropagation();
            e.preventDefault();
          }}
        />
        <kbd />
      </header>
      <div ref={box} role="listbox" aria-label="Commands" id={id}>
        {groups.map((g) => (
          <div key={g.name} role="group" aria-label={g.name}>
            {g.name !== "Assistant" && <small>{g.name}</small>}
            {g.rows.map(([s, sub, hot], j) => {
              const i = options.indexOf(g.rows[j]),
                logo = [4, -1, -1, -1, -1, 0, 3][
                  commands
                    .flatMap((g) => g.slice(1))
                    .findIndex((c) => c[0] === s)
                ];
              return (
                <div
                  key={s}
                  id={id + i}
                  role="option"
                  aria-selected={choice === i}
                  onMouseMove={() => C(i)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    C(i);
                    execute(g.rows[j]);
                  }}
                >
                  <i
                    data-glyph={
                      s.startsWith("Ask")
                        ? "✦"
                        : {
                            ClickUp: "◇",
                            HubSpot: "☼",
                            "Google Calendar": "▣",
                          }[sub] || ""
                    }
                  >
                    {logo >= 0 && <Brand decorative n={logo} z={12} />}
                  </i>
                  <span>{s}</span>
                  <em>{sub}</em>
                  {keys(g.name === "Suggestions" ? "⌘" + (j + 1) : hot)}
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <footer>
        {note || (
          <>
            <kbd>Tab</kbd> to jump between sections
          </>
        )}
        <span />
        {keys("⌘K")} to open
      </footer>
    </div>
  );
}
const branches = ["main", "invoice-pdf", "tax-rates"];
const trail = [
  [
    "Bump version in package.json",
    "Mara Lind",
    26,
    "Release",
    "a41c7e2",
    2,
    14,
    3,
    "Bumps the version and closes the 3.1 milestone.",
  ],
  ["Merge invoice-pdf into main", "Tomás Reyes", 38, ", 3 commits"],
  [
    "Render line items as a PDF table",
    "Claude",
    41,
    "",
    "d7a90c4",
    4,
    286,
    22,
    "Columns size to the longest amount; long descriptions wrap inside their cell.",
  ],
  [
    "Embed fonts in invoice exports",
    "Tomás Reyes with Claude",
    43,
    "",
    "53f1b8a",
    3,
    98,
    31,
  ],
  [
    "Add the PDF route in routes.ts",
    "Tomás Reyes",
    46,
    "",
    "2c81e4d",
    2,
    41,
    0,
  ],
  [
    "Fix rounding in proration.ts",
    "Kai Brandt",
    44,
    "Fix",
    "e02c6d9",
    2,
    18,
    9,
    "Prorations now round half to even, so a mid-month upgrade never charges a cent too much.",
  ],
  ["Merge tax-rates into main", "Yuki Sato", 48, ", 2 commits"],
  ["Cache tax rates per region", "Claude", 51, "", "1f9d3a6", 3, 121, 17],
  ["Look up VAT by billing address", "Yuki Sato", 56, "", "c3a5e91", 4, 164, 8],
  [
    "Retry failed webhooks in queue.ts",
    "Claude",
    11,
    "Fix",
    "0e8f2ad",
    3,
    72,
    11,
    "Up to five tries, 2s to 32s apart with a little jitter, then the event goes to the dead-letter queue.",
  ],
  [
    "Add idempotency keys to refunds",
    "Ines Okoro with Claude",
    11,
    "Feature",
    "4ab73c1",
    4,
    58,
    6,
  ],
] as const;
function useTimeline(ticks, paused = false) {
  const [step, S] = useState(0);
  useEffect(() => {
    if (paused || step >= ticks.length) return;
    const id = setTimeout(
      () => S((s) => s + 1),
      ticks[step] - (ticks[step - 1] || 0),
    );
    return () => clearTimeout(id);
  }, [step, paused]);
  return step;
}
function commitTitle(s: string) {
  return s
    .split(/(invoice-pdf|main|tax-rates|\w+\.(?:ts|json))/g)
    .map((w, j) => (j % 2 ? <code key={j}>{w}</code> : w));
}
export function CommitTrail() {
  const [branch, B] = useState(0),
    [menu, M] = useState(-1),
    [expanded, E] = useState([1]),
    [details, H] = useState([]),
    [status, A] = useState(""),
    [pause, P] = useState(false),
    btn = useRef(null),
    list = useRef(null),
    refs = useRef({}),
    timer = useRef(null);
  const step = useTimeline([1050, 3120, 7370, 9350], pause || branch !== 0);
  useEffect(() => {
    if (menu >= 0) list.current.children[menu].focus();
  }, [menu]);
  useEffect(() => () => clearTimeout(timer.current), []);
  const groups = [
      [2, 3, 4],
      [7, 8],
    ],
    ids = branch
      ? groups[branch - 1]
      : [...(step === 4 ? [10] : []), ...(step >= 2 ? [9] : []), 0, 1, 5, 6],
    shown = ids.flatMap((n) => [
      n,
      ...(expanded.includes(n) ? groups[n === 1 ? 0 : 1] : []),
    ]);
  function close() {
    M(-1);
    btn.current.focus();
  }
  function row(n, child = false) {
    const [title, by, age, badge, hash, count, plus, minus, description] =
        trail[n],
      merge = !hash,
      open = (merge ? expanded : details).includes(n),
      mins = age + (step === 4 && n === 9 ? 3 : 0);
    const when = new Date(Date.now() - mins * 60000).toLocaleString("en-US", {
      dateStyle: "medium",
      timeStyle: "short",
    });
    return (
      <React.Fragment key={n}>
        <div className="awTrailEntry" data-child={child}>
          <button
            aria-label={[title, "–", by, badge, mins + "m"]
              .filter(Boolean)
              .join(" ")}
            ref={(el) => (refs.current[n] = el)}
            aria-expanded={open}
            onKeyDown={(e) => {
              let j = shown.indexOf(n),
                i = {
                  ArrowDown: j + 1,
                  ArrowUp: j - 1,
                  Home: 0,
                  End: shown.length - 1,
                }[e.key];
              if (i != null) {
                e.preventDefault();
                e.stopPropagation();
                refs.current[
                  shown[Math.min(shown.length - 1, Math.max(0, i))]
                ]?.focus();
              }
            }}
            onClick={() => {
              if (merge)
                E(open ? expanded.filter((x) => x !== n) : [...expanded, n]);
              else H(open ? details.filter((x) => x !== n) : [...details, n]);
            }}
          >
            <i />
            <span>{commitTitle(title)}</span>
            <span className="awHidden">– {by}</span>
            {badge && (
              <span className={merge ? "awHidden" : "awBadge"} data-tag={badge}>
                {badge}
              </span>
            )}
            <time>{mins}m</time>
          </button>
          {!merge && (
            <div className="awFold" data-open={open}>
              <div>
                <section>
                  <div>
                    {by} · {when}
                  </div>
                  <div>
                    <code>{hash}</code>
                    <button
                      tabIndex={open ? 0 : -1}
                      aria-label="Copy hash"
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(hash);
                          A("Copied");
                        } catch {
                          A("Copy failed");
                        }
                        clearTimeout(timer.current);
                        timer.current = setTimeout(() => A(""), 1800);
                      }}
                    />{" "}
                    · {count} files <span>+{plus}</span> <em>−{minus}</em>
                  </div>
                  {description}
                </section>
              </div>
            </div>
          )}
        </div>
        {merge && (
          <div className="awFold" data-open={open}>
            <div>
              <div className="awChildren">
                {groups[n === 1 ? 0 : 1].map((k) => row(k, true))}
              </div>
            </div>
          </div>
        )}
      </React.Fragment>
    );
  }
  return (
    <div style={{ height: 458 }}>
      <div
        className="agWidget awTrail"
        onMouseEnter={() => P(true)}
        onMouseLeave={() => P(false)}
        onFocus={() => P(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            M(-1);
            P(false);
          }
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.stopPropagation();
            if (menu >= 0) close();
            else H([]);
          }
        }}
      >
        <header>
          <button
            aria-label={"Switch branch: " + branches[branch]}
            aria-haspopup="menu"
            aria-expanded={menu >= 0}
            ref={btn}
            onClick={() => M(menu >= 0 ? -1 : branch)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") M(branch);
            }}
          >
            {branches[branch]}
          </button>
          {menu >= 0 && (
            <div
              role="menu"
              ref={list}
              onKeyDown={(e) => {
                let j = {
                  ArrowDown: (menu + 1) % 3,
                  ArrowUp: (menu + 2) % 3,
                  Home: 0,
                  End: 2,
                }[e.key];
                if (j != null) {
                  e.preventDefault();
                  e.stopPropagation();
                  M(j);
                }
              }}
            >
              {branches.map((s, j) => (
                <button
                  role="menuitemradio"
                  tabIndex={-1}
                  key={s}
                  aria-checked={branch === j}
                  onClick={() => {
                    B(j);
                    H([]);
                    close();
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          )}
          <small>
            {branch ? ids.length : 9 + Math.floor(step / 2)} commits
          </small>
        </header>
        {!branch && step % 2 === 1 && (
          <div
            className="awIncoming"
            role="group"
            aria-label={"Claude: Committing – " + trail[step === 1 ? 9 : 10][0]}
          >
            {commitTitle(trail[step === 1 ? 9 : 10][0])}
            <small>Committing</small>
          </div>
        )}
        {ids.map((n) => row(n))}
        <div role="status" className="awHidden">
          {status}
        </div>
      </div>
    </div>
  );
}
const tasks = [
  ["Open the setup", "app.lumen.ai/setup"],
  ["Type the company name", "Lumen Labs"],
  ["Add a short form", "Lumen"],
  ["Continue"],
  ["Choose the tone", "Friendly"],
  ["Finish the setup"],
  ["All steps done"],
];
const tones = ["Friendly", "Neutral", "Formal"],
  lengths = ["Short", "Balanced", "Detailed"];
export function WebAssistant() {
  const [paused, P] = useState(false),
    [ms, T] = useState(0),
    [stage, S] = useState(0),
    [text, Q] = useState(""),
    [names, L] = useState([]),
    [name, N] = useState(""),
    [tone, A] = useState(1),
    [len, B] = useState(1),
    [dash, D] = useState(false);
  const step = [900, 2850, 4100, 5250, 7750, 8400].filter(
      (t) => ms >= t,
    ).length,
    done = step === 6;
  const add = () => {
    if (text.trim() && !names.includes(text.trim())) L([...names, text.trim()]);
    Q("");
  };
  function next() {
    if (!stage) {
      add();
      N((names[0] || text.trim() || "Lumen Labs") + " Assistant");
    }
    S(stage + 1);
  }
  useEffect(() => {
    if (paused) return;
    let t = setInterval(() => T((s) => (s >= 13100 ? 0 : s + 100)), 100);
    return () => clearInterval(t);
  }, [paused]);
  useEffect(() => {
    if (!ms) {
      Q("");
      N("");
      A(1);
      B(1);
      L([]);
      S(0);
      D(false);
    }
    if (!stage && ms >= 1500 && ms < 2600)
      Q("Lumen Labs".slice(0, ms / 100 - 14));
    if (!stage && ms === 2700) add();
    if (!stage && ms >= 3200 && ms <= 3700) Q("Lumen".slice(0, ms / 100 - 31));
    if (!stage && ms === 3900) add();
    if (!stage && ms === 4800) next();
    if (stage === 1 && ms === 6100) A(0);
    if (stage === 1 && ms === 7450) next();
    if (ms === 8400) D(true);
  }, [ms]);
  function options(labels, choice, set) {
    return (
      <div role="radiogroup">
        {labels.map((s, i) => (
          <button
            role="radio"
            aria-checked={i === choice}
            key={s}
            tabIndex={i === choice ? 0 : -1}
            onClick={() => set(i)}
            onKeyDown={(e) => {
              let by = {
                ArrowDown: 1,
                ArrowRight: 1,
                ArrowUp: 2,
                ArrowLeft: 2,
              }[e.key];
              if (by) {
                e.preventDefault();
                e.stopPropagation();
                let j = (i + by) % 3;
                set(j);
                e.currentTarget.parentElement.children[j].focus();
              }
            }}
          >
            {s}
          </button>
        ))}
      </div>
    );
  }
  return (
    <div
      className="agWidget awBrowser"
      onKeyDown={(e) => {
        if (e.key === "Escape") e.stopPropagation();
      }}
    >
      <header>
        Browser agent <small>Opus 5.5</small>
        <span role="status" data-done={done}>
          {done ? "Done" : paused ? "You're in control" : "Working"}
        </span>
      </header>
      <section>
        <div className="awAddress">
          <span>app.lumen.ai/setup</span>
        </div>
        <aside data-finished={dash}>
          <div>{dash ? "Overview" : ""}</div>
          <div />
          {dash && (
            <article>
              Knowledge　 1 source　　 Conversations　 0　　 Status　 Live
            </article>
          )}
          <article>
            {dash && (
              <>
                Your assistant
                <br />
                {name}　 Live
                <br />
                Hey! I'm the {names[0]} assistant – what can I help you with
                today?
              </>
            )}
          </article>
          <article>
            <b>{dash ? "Knowledge" : "Draft"}</b>
            <div>lumen-labs.io　　 Learning</div>
          </article>
          <article>{dash && "Test chat"}</article>
        </aside>
        <div className="awMock" inert={!paused}>
          <div role="img" aria-label={"Step " + (stage + 1) + " of 3"}>
            <i style={{ width: 33.3 * (stage + 1) + "%" }} />
          </div>
          <h3>
            {
              [
                "What's your company called?",
                "How should your assistant sound?",
                "Your assistant is ready",
              ][stage]
            }
          </h3>
          <p>
            {
              [
                "Your assistant introduces itself with it. Add short forms, too.",
                "Give it a name, a voice and someone to ask.",
                "Here's what it knows. You can change all of it later.",
              ][stage]
            }
          </p>
          {!stage ? (
            <>
              <div className="awField">
                <input
                  aria-label="Company name"
                  placeholder="Lumen Labs"
                  value={text}
                  onChange={(e) => Q(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") add();
                  }}
                />
                <button
                  aria-label="Add name"
                  disabled={!text.trim()}
                  onClick={add}
                >
                  +
                </button>
                <button
                  disabled={!text.trim() && !names.length}
                  aria-label="Continue"
                  onClick={next}
                >
                  →
                </button>
              </div>
              <div>
                {names.map((n) => (
                  <button
                    key={n}
                    aria-label={"Remove " + n}
                    onClick={() => L(names.filter((x) => x !== n))}
                  >
                    {n} ×
                  </button>
                ))}
              </div>
              {names.length > 1 && (
                <p>The first name is the one your assistant uses</p>
              )}
            </>
          ) : stage === 1 ? (
            <>
              <label>
                Name
                <input value={name} onChange={(e) => N(e.target.value)} />
              </label>
              Tone{options(tones, tone, A)}Reply length
              {options(lengths, len, B)}
              <button onClick={next}>Continue</button>
            </>
          ) : (
            <>
              <div>Learns from　lumen-labs.io</div>
              <div>Name　{name}</div>
              <div>
                Voice　{tones[tone]}, {lengths[len].toLowerCase()} replies
              </div>
              <div>Hands over to　Nobody – it answers itself</div>
              <button onClick={() => D(true)}>Open dashboard</button>
            </>
          )}
        </div>
      </section>
      {!paused && !done && (
        <div
          className="awBrowserCursor"
          style={{
            left: [495, 138, 229, 288, 136, 278][step],
            top: [88, 232, 232, 232, 215, 278][step],
          }}
        >
          Browser agent
        </div>
      )}
      <footer>
        <span>{step}/6</span>
        {tasks[step][0]} <em>{tasks[step][1]}</em>
        {paused && <span>paused</span>}
        {!done && (
          <button
            aria-label={paused ? "Hand back" : "Take over"}
            onClick={() => {
              if (paused && stage === 2) T(7500);
              else if (paused && stage === 1 && ms < 5300) T(5300);
              P(!paused);
            }}
          >
            {paused ? "Hand back" : "Take over"}
          </button>
        )}
      </footer>
    </div>
  );
}
// Counts from the 72 initial decisions, below each threshold from .50 to 1.
const reviewed = [
  0, 0, 0, 0, 0, 0, 0, 2, 2, 4, 4, 5, 6, 6, 8, 10, 10, 11, 11, 12, 13, 15, 16,
  18, 18, 18, 19, 20, 20, 21, 22, 25, 26, 27, 28, 28, 31, 33, 36, 38, 40, 41,
  44, 48, 49, 51, 53, 56, 58, 63, 68, 72,
];
const incoming = [
  [
    "Change my address",
    "We moved last week – please send order #5240 to 14 Elm Street instead.",
    "update_address",
  ],
  [
    "Charged twice for my order",
    "I see two payments of $38.00 for order #4821 on my card. Can you refund one of them?",
    "refund",
  ],
  [
    "Where is my parcel?",
    "Tracking hasn't moved since Monday. The order was #5102 and I need it before Friday.",
    "track_order",
  ],
  [
    "Cancel my subscription",
    "Please stop the monthly plan from next month on, I'm switching to the yearly one.",
    "cancel",
  ],
  [
    "Wrong size arrived",
    "I ordered the jacket in M and got an L. Can I swap it, or do I return it first?",
    "exchange",
  ],
  [
    "Is this still on sale?",
    "The boots were 20% off yesterday. If I order today, do I still get the price?",
    "question",
  ],
];
const scores = [86, 97, 86, 84, 76, 89, 72, 89, 61];
export function Confidence({ Brand }) {
  const [level, S] = useState(85),
    [index, N] = useState(0);
  useEffect(() => {
    const t = setInterval(() => N((i) => (i + 1) % scores.length), 2800);
    return () => clearInterval(t);
  }, []);
  const msgs = scores.slice(1, index + 1),
    score = scores[index],
    item = incoming[index % incoming.length],
    total = 72 + index,
    human = reviewed[level - 50] + msgs.filter((v) => v < level).length,
    auto = total - human,
    errors = [
      56,
      56,
      58,
      61,
      63,
      64,
      66,
      70,
      71,
      82,
      ...(index >= 3 ? [84] : []),
      ...(index >= 8 ? [61] : []),
    ],
    caught = errors.filter((v) => v < level).length;
  const values = [
    Math.round((auto * 100) / total) + "%",
    Math.round((100 * (auto - errors.length + caught)) / auto) + "%",
    caught + " of " + errors.length,
  ];
  const indicate = score >= level;
  return (
    <div
      className="awGate"
      onKeyDown={(e) => {
        if (e.key === "Escape") e.stopPropagation();
      }}
    >
      <svg
        viewBox="0 0 772 300"
        width={772}
        height={300}
        fill="none"
        stroke="#94caff"
        style={{ position: "absolute", left: 0 }}
      >
        <path d="M214 150H250M544 150C582 150 544 110 580 110" />
        <path d="M544 150C582 150 544 190 580 190" strokeDasharray="4 4" />
        {[214, 250, 544, 580, 580].map((x, i) => (
          <circle
            key={i}
            cx={x}
            cy={i > 2 ? (i === 3 ? 110 : 190) : 150}
            r="3.5"
            fill="#fff"
          />
        ))}
      </svg>
      <div className="agWidget awTicket" key={index}>
        <header>
          <i>
            <Brand decorative n={index % 2 ? 3 : 4} z={15} />
          </i>
          <div>
            {index % 2 ? "Intercom" : "Gmail"}
            <small>Just came in</small>
          </div>
        </header>
        <div>
          <strong>{item[0]}</strong>
          {item[1]}
        </div>
        <footer>
          intent: {item[2]}
          <span data-human={!indicate}>{(score / 100).toFixed(2)}</span>
        </footer>
        <div className="awHidden" aria-live="polite">
          {item[0]}: score {(score / 100).toFixed(2)},{" "}
          {indicate ? "On its own" : "Human review"}
        </div>
      </div>
      <div className="agWidget awThreshold">
        <header>
          <i>⁙</i>
          <div>
            Jev<small>Reads the intent, typed</small>
          </div>
          <span>{total} decisions</span>
        </header>
        <section>
          <header>
            Human review <span>On its own</span>
          </header>
          <div className="awCols">
            {Array.from({ length: 29 }, (_, i) => {
              const a = Math.round((i * 51) / 29),
                b = Math.round(((i + 1) * 51) / 29);
              const n =
                reviewed[b] -
                reviewed[a] +
                msgs.filter((v) => v >= 50 + a && v < 50 + b).length;
              return (
                <div key={i} data-human={a + 50 < level}>
                  {Array.from({ length: n }, (_, k) => (
                    <i key={k} />
                  ))}
                </div>
              );
            })}
            <b style={{ left: 2 * (level - 50) + "%" }}>
              <span>{(level / 100).toFixed(2)}</span>
            </b>
            <input
              type="range"
              min=".50"
              max="1"
              step=".01"
              value={level / 100}
              aria-valuetext={(level / 100).toFixed(2)}
              aria-label="Threshold – decisions at or above it run on their own"
              onChange={(e) => S(Math.round(+e.target.value * 100))}
            />
          </div>
          <footer>
            0.50<span>0.75</span>1.00
          </footer>
        </section>
        <footer>
          {["Automated", "Accuracy", "Caught"].map((s, i) => (
            <div key={s}>
              {s}
              <strong key={values[i]}>{values[i]}</strong>
            </div>
          ))}
        </footer>
      </div>
      <div>
        {["On its own", "Human review"].map((s, i) => (
          <div className="agWidget awOutcome" key={s} data-human={!!i}>
            <header>
              <i>{i ? "⠿" : "ϟ"}</i>
              <div>
                {s}
                <small>{i ? "Support team" : "Refund, reply or route"}</small>
              </div>
              <span>{i ? human : auto}</span>
            </header>
          </div>
        ))}
      </div>
    </div>
  );
}
const authors = ["Checkout", "Stripe v2", "Retries"],
  identities = [
    "Opus 5.5 · fix/flaky-checkout",
    "GPT-5 · chore/stripe-v2",
    "Grok 4 · feat/payment-retry",
  ],
  work = [
    [
      "src/checkout/",
      "payment.ts",
      [
        [0, 3100, 6800, "40–68"],
        [1, 5050, 10500, "52–80"],
        [2, 7450, 9900, "44–58"],
      ],
    ],
    [
      "src/checkout/",
      "receipt.tsx",
      [
        [0, 1120, 2950, "12–30"],
        [2, 12200, 13400, "90–104"],
      ],
    ],
    [
      "tests/",
      "checkout.spec.ts",
      [
        [0, 6050, 10000, "20–44"],
        [2, 9450, 11800, "30–52"],
      ],
    ],
    ["src/lib/", "stripe.ts", [[1, 465, 4930, "1–120"]]],
    ["src/lib/", "retry.ts", [[2, 1830, 6000, "1–48"]]],
    ["", "package.json", [[1, 2490, 3080, "18"]]],
  ] as const;
const ways = [
  [
    "Waits for the charge to settle before the receipt renders",
    "Moves to PaymentIntents.confirm with an idempotency key",
    "Wraps the charge in three retries with backoff",
  ],
  [],
  [
    "Waits for the payment before it looks for the receipt",
    "",
    "Adds a case where the first two charges fail",
  ],
];
export function ConflictRadar() {
  const [ms, T] = useState(0),
    [focus, F] = useState(0),
    [choices, C] = useState({}),
    [manual, M] = useState(false),
    [merged, A] = useState(false),
    [tip, H] = useState("");
  useEffect(() => {
    let t = setInterval(() => T((v) => v + 100), 100);
    return () => clearInterval(t);
  }, []);
  const ready = [10700, 11500, 13500],
    remaining = ready.filter((x) => ms < x).length;
  const updates = work.map((row) => row[2].filter((c) => c[1] <= ms)),
    conflicts = [0, 2].filter((j) => updates[j].length > 1),
    pending = conflicts.filter((j) => choices[j] == null);
  useEffect(() => {
    if (manual) return;
    if (ms === 15200) {
      C({ 0: 1 });
      F(2);
    }
    if (ms === 18500) C({ 0: 1, 2: 2 });
    if (ms === 24000) {
      C({});
      F(0);
      T(0);
    }
  }, [ms]);
  const keep = (i) => {
    M(true);
    C({ ...choices, [focus]: i });
    let next = pending.find((n) => n !== focus);
    if (next != null) setTimeout(() => F(next), 350);
  };
  const count = (n, s) => n + " " + s + (n === 1 ? "" : "s");
  const title = pending.length
    ? count(pending.length, "conflict") + " to settle"
    : remaining
      ? "Waiting for " + count(remaining, "agent")
      : "Merge 3 branches";
  const canMerge = !pending.length && !remaining;
  const [path, name] = work[focus];
  return (
    <div
      className="agWidget awRadar"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          H("");
        }
      }}
    >
      <header>
        Parallel work
        <button
          disabled={!canMerge}
          onClick={() => {
            A(true);
            setTimeout(() => A(false), 850);
          }}
          data-merged={merged}
        >
          {title}
        </button>
      </header>
      <div role="table" aria-label="Files by agent">
        <div role="row">
          <div role="columnheader">
            <span className="awHidden">File</span>
            {["Changed", "Conflict", "Kept"].map((s) => (
              <span key={s}>
                <i data-state={s} />
                {s}
              </span>
            ))}
          </div>
          {authors.map((a, i) => {
            const desc = ms >= ready[i] ? "Done" : "Working",
              files = updates.filter((r) => r.some((c) => c[0] === i)).length,
              hits = pending.filter((j) =>
                updates[j].some((c) => c[0] === i),
              ).length;
            return (
              <div
                role="columnheader"
                key={a}
                onMouseEnter={() => H("agent" + i)}
                onMouseLeave={() => H("")}
              >
                <i data-agent={i} />
                {a} <span className="awHidden">, {desc.toLowerCase()}</span>
                <div className={tip === "agent" + i ? "awTip" : "awHidden"}>
                  {a} {desc} {identities[i]} {count(files, "File")}{" "}
                  {count(hits, "Conflict")}{" "}
                  {Object.values(choices).filter((n) => n === i).length} Kept
                </div>
              </div>
            );
          })}
        </div>
        {work.map(([path, file], j) => {
          const conflict = conflicts.includes(j),
            settled = choices[j] != null;
          return (
            <div
              role="row"
              key={file}
              tabIndex={conflict ? 0 : undefined}
              onKeyDown={(e) => {
                if (conflict && ["Enter", " "].includes(e.key)) {
                  e.preventDefault();
                  F(j);
                  M(true);
                }
              }}
              data-target={conflict}
              data-open={conflict && focus === j}
              onClick={() => {
                if (conflict) {
                  F(j);
                  M(true);
                }
              }}
            >
              <div role="cell">
                {conflict && (
                  <span className="awHidden">
                    {settled ? "Settled:" : "Conflict:"}
                  </span>
                )}
                <i
                  data-state={conflict ? (settled ? "Kept" : "Conflict") : ""}
                />
                {path && <span>{path}</span>} {file}
              </div>
              {authors.map((a, i) => {
                const cell = updates[j].find((c) => c[0] === i),
                  what = !cell
                    ? ""
                    : settled
                      ? choices[j] === i
                        ? "Kept"
                        : "Left out"
                      : cell[2] > ms
                        ? "Writing…"
                        : conflict
                          ? "Conflict"
                          : "Changed";
                const detail = cell
                  ? [
                      a,
                      what,
                      cell[3] === "18" ? "Line 18" : "Lines " + cell[3],
                    ].join(" ") +
                    (conflict && !settled
                      ? " · overlaps " +
                        updates[j]
                          .filter((c) => c[0] !== i)
                          .map((c) => authors[c[0]])
                          .join(", ")
                      : "")
                  : "";
                return (
                  <div
                    role="cell"
                    key={i}
                    onMouseEnter={() => H(j + "-" + i)}
                    onMouseLeave={() => H("")}
                  >
                    <i data-state={what} />
                    {cell && (
                      <span
                        className={tip === j + "-" + i ? "awTip" : "awHidden"}
                      >
                        {detail}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
      {conflicts.includes(focus) ? (
        <section>
          <b>{choices[focus] == null ? "Pick a way" : "Settled"}</b> {name} ·
          lines {focus ? "20–52" : "40–80"}
          <div role="radiogroup" aria-label={"Ways to settle " + path + name}>
            {updates[focus].map(([i]) => (
              <button
                key={i}
                role="radio"
                aria-label={[
                  authors[i],
                  choices[focus] === i ? "Kept" : "",
                  ways[focus][i],
                ]
                  .filter(Boolean)
                  .join(" ")}
                aria-checked={choices[focus] === i}
                onClick={() => keep(i)}
              >
                <div>
                  <i data-agent={i} />
                  {authors[i]}
                  {choices[focus] === i && <small>Kept</small>}
                </div>
                {ways[focus][i]}
              </button>
            ))}
          </div>
        </section>
      ) : (
        <footer>Watching 3 agents for overlaps</footer>
      )}
    </div>
  );
}
