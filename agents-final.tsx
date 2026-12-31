import React, {
  useState as state,
  useRef,
  useEffect,
  useLayoutEffect,
} from "react";
import { useTicker } from "./agents-finder";
import { portrait } from "./data";
function useOutside(clear) {
  const ref = useRef(null);
  useEffect(() => {
    const onDown = (e) => {
      if (!ref.current?.contains(e.target)) clear();
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);
  return ref;
}
const phases = [
  [
    "Reading payment-form.tsx",
    "Reproduced it in Safari 18",
    "Editing payment-form.tsx",
    "Running 24 tests",
  ],
  [
    "Comparing with the design",
    "Rewriting the plan names",
    "Checking it at 375 px",
    "Building a preview",
  ],
];
function Log() {
  const [rows, R] = state([
      "Fix checkout on Safari",
      "Redesign the pricing page",
    ]),
    [open, O] = state(true),
    [menu, M] = state(false),
    [idx, I] = state(0),
    [paused, P] = state(false),
    [read, A] = state(false),
    [edit, E] = state(false),
    [draft, D] = state(""),
    host = useOutside(() => M(false)),
    items = useRef(null),
    more = useRef(null),
    add = useRef(null),
    tick = useTicker(3800);
  function close() {
    M(false);
    more.current?.focus({ preventScroll: true });
  }
  useLayoutEffect(() => {
    if (menu) items.current.children[idx].focus({ preventScroll: true });
  }, [menu, idx]);
  function key(e) {
    if (e.key === "Escape") {
      e.stopPropagation();
      if (menu) close();
      if (edit) {
        E(false);
        requestAnimationFrame(() => add.current?.focus());
      }
    }
    if (menu && ["ArrowDown", "ArrowUp", "End", "Home"].includes(e.key)) {
      e.preventDefault();
      I(e.key === "End" ? 1 : e.key === "Home" ? 0 : 1 - idx);
    }
    if (e.key === "Tab") M(false);
  }
  function submit() {
    if (!draft.trim()) return;
    R([...rows, draft]);
    D("");
    E(false);
    requestAnimationFrame(() => add.current?.focus());
  }
  return (
    <div
      className="anStage"
      style={{ height: 522 + (open ? rows.length - 2 : 0) * 143 }}
    >
      <section className="afLog" onKeyDown={key} ref={host}>
        <header>
          <button
            aria-label={"In Progress, " + rows.length + " tasks"}
            aria-expanded={open}
            onClick={() => O(!open)}
          >
            <i />
            In Progress <span>{rows.length}　⌄</span>
          </button>
          <button
            ref={more}
            aria-label="In Progress actions"
            aria-expanded={menu}
            onClick={() => {
              M(!menu);
              I(0);
            }}
          >
            ···
          </button>
        </header>
        {menu && (
          <div role="menu" ref={items} aria-label="In Progress actions">
            {[paused ? "Resume all" : "Pause all", "Mark chats as read"].map(
              (x, j) => (
                <button
                  key={j}
                  tabIndex={idx === j ? 0 : -1}
                  role="menuitem"
                  onClick={() => {
                    if (!j) P(!paused);
                    else A(true);
                    close();
                  }}
                >
                  {x}
                </button>
              ),
            )}
          </div>
        )}
        {open && (
          <>
            {rows.map((v, j) => (
              <article key={j}>
                <div>
                  <small>⚑　TASK-{j < 2 ? 194 - j : 193 + j}</small>
                  <small>{j === 0 ? "High" : "Normal"}</small>
                </div>
                <b>{v}</b>
                <p>
                  ↳　
                  {paused
                    ? "Paused"
                    : j > 1
                      ? "Looking through the repo"
                      : phases[j % 2][tick % 4]}
                </p>
                <footer>
                  {j === 1 ? (
                    <div
                      role="img"
                      aria-label="Reviewer, Orchestrator, Writer, Ops"
                    >
                      {["#aa59ff", "#16bdb0", "#ed3694"].map((c) => (
                        <i key={c} className="awPixel" style={{ color: c }} />
                      ))}{" "}
                      +1
                    </div>
                  ) : (
                    <span>
                      <i className="awPixel" />
                      Builder
                    </span>
                  )}
                  <time>
                    ◷　{j === 0 ? 4 : j === 1 ? 18 + Math.floor(tick / 3) : 0}{" "}
                    {j > 1 ? "s" : "min"}
                  </time>
                  <button
                    aria-label={
                      "Chat about " + v + (!j && !read ? ", 2 unread" : "")
                    }
                    style={{ width: !j && !read ? 79 : 62 }}
                    onClick={() => {
                      if (!j) A(true);
                    }}
                  >
                    ◌　Chat{!j && !read && <small>2</small>}
                  </button>
                </footer>
              </article>
            ))}
            {edit ? (
              <div className="afEdit">
                <input
                  autoFocus
                  placeholder="New task"
                  aria-label="New task"
                  value={draft}
                  onChange={(e) => D(e.target.value)}
                  onBlur={(e) => {
                    if (!e.relatedTarget?.closest(".afEdit")) E(false);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") submit();
                  }}
                />
                <button
                  aria-label="Add task"
                  disabled={!draft.trim()}
                  onClick={submit}
                >
                  ↑
                </button>
              </div>
            ) : (
              <button aria-label="New Task" ref={add} onClick={() => E(true)}>
                ＋　New Task
              </button>
            )}
          </>
        )}
      </section>
    </div>
  );
}
const crew = ["You", "Lead", "Coder", "Tester", "Reviewer", "Docs"],
  color = ["#222", "#367dff", "#a756ff", "#00b0ff", "#24c875", "#fa3f98"];
const periods = [
  [1, 0.6, 3.4, "Planning the fix"],
  [1, 4, 4, "search_code"],
  [1, 9, 1.5, "Splitting the work"],
  [2, 9, 2.5, "Reading the cart code"],
  [2, 11.5, 3.5, "read_file"],
  [2, 15, 2, "Finding the rounding error"],
  [2, 17, 5.5, "edit_file"],
  [3, 23.5, 5.5, "run_tests"],
  [4, 25, 1.5, "Reading the diff"],
  [4, 26.5, 3, "review_diff"],
  [3, 29, 1, "Reading the results"],
  [4, 29.5, 1.7, "Writing notes"],
  [1, 30.5, 2.5, "Checking the change"],
  [1, 33.5, 6, "Approve the fix?"],
  [1, 40, 4, "open_pull_request"],
  [5, 40.6, 1, "Reading the change"],
  [5, 41.6, 2, "update_changelog"],
] as const;
const transfers = [
  [0, 1, 0, "Fix the cart total bug"],
  [1, 2, 8.6, "Fix rounding in cart.ts"],
  [2, 3, 23, "Run the cart tests"],
  [2, 4, 24.6, "Review the rounding fix"],
  [3, 1, 30.2, "All 48 tests pass"],
  [4, 1, 31.5, "Looks good, one nit"],
  [1, 0, 33.2, "Approve the fix?"],
  [0, 1, 39.5, "Approved"],
  [1, 5, 40.2, "Add it to the changelog"],
  [5, 1, 43.8, "Changelog updated"],
  [1, 0, 44.3, "Pull request #482 is ready"],
] as const;
const clock = (t) => "0:" + String(Math.round(t)).padStart(2, "0");
function Timing() {
  const [frame, advance] = state(0),
    [hold, freeze] = state(false),
    [tab, setTab] = state("Fix the cart total bug"),
    t = Math.min(44.5, frame * 0.15),
    [tooltip, H] = state(null),
    running = periods.filter(([, a, d]) => t >= a && t < a + d),
    work = running.filter((x) => x[3].includes("_")).length;
  useEffect(() => {
    if (hold) return;
    const id = setInterval(() => advance((f) => (f + 1) % 370), 50);
    return () => clearInterval(id);
  }, [hold]);
  useEffect(() => {
    if (!frame) setTab("Fix the cart total bug");
  }, [frame]);
  function bind(left, top, title, detail, stamp) {
    const show = () => H({ left, top, title, detail, stamp });
    return {
      tabIndex: tab === detail ? 0 : -1,
      onFocus: (e) => {
        setTab(detail);
        if (
          e.target.matches(":focus-visible") &&
          (!title.startsWith("You → Lead") || hold)
        )
          show();
      },
      onPointerEnter: show,
      onBlur: () => H(null),
      onPointerLeave: () => H(null),
    };
  }
  return (
    <div className="anStage" style={{ height: 600 }}>
      <section
        className="afTiming anPanel"
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) freeze(false);
        }}
        onKeyDown={(e) => {
          if (e.key === "Tab") H(null);
          if (
            [
              "ArrowLeft",
              "ArrowRight",
              "ArrowDown",
              "ArrowUp",
              "Home",
              "End",
            ].includes(e.key)
          ) {
            e.preventDefault();
            freeze(true);
            const all = Array.from(
                e.currentTarget.querySelectorAll("li[data-line]"),
              ) as HTMLElement[],
              row = Number(e.target.dataset.line);
            let same = all.filter((el) => Number(el.dataset.line) === row),
              idx = same.indexOf(e.target);
            const k = {
              ArrowLeft: Math.max(0, idx - 1),
              ArrowRight: Math.min(idx + 1, same.length - 1),
              Home: 0,
              End: same.length - 1,
            }[e.key];
            const next =
              k === undefined
                ? all
                    .filter(
                      (el) =>
                        Number(el.dataset.line) ===
                        row + (e.key === "ArrowDown" ? 1 : -1),
                    )
                    .sort(
                      (a, b) =>
                        Math.abs(a.offsetLeft - e.target.offsetLeft) -
                        Math.abs(b.offsetLeft - e.target.offsetLeft),
                    )[0]
                : same[k];
            next?.focus({ preventScroll: true });
          }
          if (e.key === "Escape") {
            e.stopPropagation();
            H(null);
          }
        }}
      >
        <header>
          Fix the cart total
          <span>
            {t >= 33.5 && t < 39.5
              ? "Waiting on you"
              : work
                ? work + " tool call" + (work === 1 ? "" : "s")
                : ""}
          </span>
          {clock(Math.min(t, 44))}
        </header>
        {crew.map((x, j) => (
          <div className="afPerson" key={x} style={{ top: 52 + 64 * j }}>
            <i className="awPixel" style={{ color: color[j] }} />
            <b>
              {x}
              {j > 0 && (
                <small>
                  {t >= 44
                    ? [0, 15, 14, 6.5, 6.2, 3][j] + "s busy"
                    : running.find((s) => s[0] === j)?.[3] || "Idle"}
                </small>
              )}
            </b>
          </div>
        ))}
        {[0, 10, 20, 30, 40].map((n, j) => (
          <label key={j} style={{ left: 136 + n * 12.3 }}>
            {clock(n)}
          </label>
        ))}
        <ol>
          {periods.map(([k, a, d, s], j) => {
            if (t <= a) return null;
            const tool = s.includes("_"),
              wait = j === 13,
              type = tool ? "tool call" : wait ? "waiting on you" : "thinking",
              h = tool ? 42 : 25,
              x = 136 + a * 12.3,
              y = 94 + 64 * k - h,
              w = Math.max(1, Math.min(t - a, d) * 12.3);
            return (
              <li
                key={j}
                data-line={k}
                {...bind(x, y + h + 4, crew[k] + " · " + type, s, clock(a))}
                aria-label={
                  crew[k] +
                  ", " +
                  type +
                  ", " +
                  s +
                  ", from " +
                  clock(a) +
                  (t >= a + d ? " for " + d + "s" : ", still running")
                }
                style={{
                  left: x,
                  top: y,
                  width: w,
                  height: h,
                  "--tone": wait ? "#ff9710" : color[k],
                }}
              >
                {w > 36 && s}
              </li>
            );
          })}
          {transfers.map(([a, b, z, s], j) => {
            const x = 133 + 12.3 * z + (j === 0 ? 0 : -2),
              y = 90 + 64 * Math.min(a, b),
              h = 8 + 64 * Math.abs(a - b);
            return (
              t >= z && (
                <li
                  data-line={a}
                  className="afTransfer"
                  key={"t" + j}
                  {...bind(
                    x,
                    y + h + 4,
                    crew[a] + " → " + crew[b],
                    s,
                    "Handed over at " + clock(z),
                  )}
                  aria-label={
                    crew[a] +
                    " handed “" +
                    s +
                    "” to " +
                    crew[b] +
                    " at " +
                    clock(z)
                  }
                  style={{ left: x, top: y, width: 10, height: h }}
                />
              )
            );
          })}
        </ol>
        <div className="afNow" style={{ left: 136 + t * 12.3 }}>
          <span>{clock(Math.min(t, 44))}</span>
        </div>
        {tooltip && (
          <aside
            role="tooltip"
            style={{
              left: Math.min(535, tooltip.left - 80),
              top: Math.min(385, tooltip.top),
            }}
          >
            {tooltip.title}
            <b>{tooltip.detail}</b>
            {tooltip.stamp}
          </aside>
        )}
      </section>
    </div>
  );
}
const trail = [
  ["Read the bug report", "Linear", 2],
  ["Reproduce the crash", "Vercel", 13],
  ["Patch the checkout form", "GitHub", 1],
  ["Write the release note", "Notion", 3],
  ["Open a pull request", "GitHub", 1],
] as const;
const edits = [
  ["Found the empty-cart case", "cart.ts:142"],
  ["Added a guard and 2 tests", "+18 −3"],
  ["Running the test suite", "182/214"],
  ["All tests pass", "214/214"],
  ["Added a 2.4.1 entry", "CHANGELOG.md"],
  ["Linked issue #318", ""],
];
function Trail({ Brand }) {
  const t = useTicker(100) / 10,
    n = t < 15.3 ? 2 : t < 25.4 ? 3 : 4,
    [expand, E] = state(2),
    [prompt, P] = state(false),
    [answer, A] = state(""),
    yes = useRef(null),
    gate = useRef(null);
  useEffect(() => E(n < 4 ? n : -1), [n]);
  useLayoutEffect(() => {
    if (prompt) yes.current?.focus({ preventScroll: true });
  }, [prompt]);
  useEffect(() => {
    if (answer !== "Opening") return;
    const id = setTimeout(() => A("Done, 6s"), 1550);
    return () => clearTimeout(id);
  }, [answer]);
  const states = [
    "Done, 8s",
    "Done, 34s",
    n === 2 ? (t >= 5.3 && t < 12.3 ? "Testing" : "Editing") : "Done, 52s",
    n < 3 ? "Up next" : n === 3 ? "Writing" : "Done, 11s",
    answer || (n === 4 ? "Needs you" : "Approval"),
  ];
  return (
    <div className="anStage" style={{ height: 520 }}>
      <section
        className="afTrail anPanel"
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.stopPropagation();
            if (prompt) {
              P(false);
              gate.current?.focus({ preventScroll: true });
            }
          }
        }}
      >
        <header>
          Fix the checkout crash
          <small>
            <Brand decorative z={12} />
            Claude Code
          </small>
          {answer.startsWith("Done") ? 5 : n}/5
        </header>
        {trail.map(([v, tool, icon], j) => {
          let show = j >= 2 && j <= 3 && j <= n,
            Tag = show ? "button" : "div",
            active = expand === j,
            st = states[j],
            needs = st === "Needs you",
            events =
              j === 2
                ? edits.slice(0, t < 5.3 ? 2 : t < 12.3 ? 3 : 4)
                : edits.slice(4, t < 21 ? 5 : 6);
          return (
            <React.Fragment key={v}>
              <Tag
                className="afStep"
                role={show ? undefined : "group"}
                aria-label={v + " (" + tool + ") – " + st}
                aria-expanded={show ? active : undefined}
                onClick={show ? () => E(active ? -1 : j) : undefined}
              >
                <i data-done={st.startsWith("Done")} data-on={j === n} />
                <Brand n={icon} z={12} decorative />
                {v}
                {needs ? (
                  <button
                    aria-expanded={prompt}
                    ref={gate}
                    onClick={() => P(!prompt)}
                  >
                    Needs you
                  </button>
                ) : (
                  <>
                    <small>
                      {st.startsWith("Done") ? "" : st === "Up next" ? "" : st}
                    </small>
                    <time>
                      {st.startsWith("Done")
                        ? st.slice(6)
                        : j === 2
                          ? Math.round(20 + t) + "s"
                          : j === 3 && n === 3
                            ? Math.round(t - 15) + "s"
                            : ""}
                    </time>
                  </>
                )}
              </Tag>
              {show && active && (
                <div className="afEvents">
                  {events.map(([a, b]) => (
                    <div key={a}>
                      {a}
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              )}
              {needs && prompt && (
                <aside>
                  Open PR #482 “Fix crash on empty cart” against main – 3 files,
                  214 tests passing
                  <footer>
                    <button
                      onClick={() => {
                        P(false);
                        A("Declined");
                      }}
                    >
                      Decline
                    </button>
                    <button
                      ref={yes}
                      onClick={() => {
                        P(false);
                        A("Opening");
                      }}
                    >
                      Approve
                    </button>
                  </footer>
                </aside>
              )}
            </React.Fragment>
          );
        })}
        <div className="afNotice" role="status">
          {answer === "Declined"
            ? "Open a pull request: declined"
            : answer.startsWith("Done")
              ? "Open a pull request: done"
              : n === 4
                ? "Write the release note: done. Open a pull request: needs you"
                : n === 3
                  ? "Patch the checkout form: done"
                  : ""}
        </div>
      </section>
    </div>
  );
}
const team = [
    [
      "Orchestrator",
      "Opus 5.5",
      "Launch the new pricing page by Friday",
      0,
      13,
      2.26,
      0,
    ],
    [
      "Researcher",
      "Sonnet 5.5",
      "Compare the pricing of five competitors",
      0.8,
      6.4,
      0.29,
      0,
    ],
    [
      "Scraper",
      "Gemini 3.8 Flash",
      "Read the pricing pages of Linear, Notion and three more",
      1.55,
      4.8,
      0.03,
      7,
    ],
    [
      "Analyst",
      "Sonnet 5.5",
      "Summarize 120 G2 reviews that mention price",
      2.45,
      5.9,
      0.08,
      0,
    ],
    [
      "Writer",
      "Sonnet 5.5",
      "Write the copy for the three plans",
      1.3,
      9.7,
      0.18,
      0,
    ],
    [
      "Coder",
      "GPT-6 Sol",
      "Build the page and wire up checkout",
      1.8,
      11.8,
      0.54,
      1,
    ],
    [
      "Tester",
      "GPT-6 Mini",
      "Write and run the checkout tests",
      3.6,
      6.9,
      0.04,
      1,
    ],
    [
      "Tester",
      "GPT-6 Mini",
      "Fix the coupon test and run all again",
      7.6,
      10.8,
      0.07,
      1,
    ],
  ] as const,
  children = [[1, 4, 5], [2, 3], [], [], [], [6, 7], [], []];
function Tree({ Brand }) {
  const t = Math.max(0, (useTicker(100) % 185) / 10 - 0.15),
    [fold, F] = state({}),
    [popup, P] = state(""),
    [resolved, R] = state({}),
    host = useOutside(() => P("")),
    ok = useRef(null),
    trigger = useRef(null),
    exists = (j) => team[j][3] <= t,
    needs = t >= 5.7 && t < 7.4 && !resolved.Writer,
    failed = t >= 6.9 && !resolved.Tester;
  useEffect(() => {
    if (!t) {
      F({});
      P("");
      R({});
    }
  }, [t]);
  useLayoutEffect(() => {
    if (popup) ok.current?.focus({ preventScroll: true });
  }, [popup]);
  const status = (j) =>
      j === 6 && t >= 6.9
        ? resolved.Tester
          ? "Stopped"
          : "Failed"
        : j === 4 && needs
          ? "Needs you"
          : j === 4 && resolved.reject
            ? "Stopped"
            : t >= team[j][4]
              ? "Done"
              : "Running",
    cost = (j) =>
      "$" +
      (
        team[j][5] * Math.min(1, (t - team[j][3]) / (team[j][4] - team[j][3]))
      ).toFixed(2),
    members = team.filter((_, j) => exists(j));
  function node(j) {
    const [name, model, desc, start, end, , icon] = team[j],
      sub = children[j].filter(exists),
      expanded = fold[j] ?? !(j === 1 && t >= 9 && t < 16),
      s = status(j),
      seconds = Math.floor(8 * Math.min(t - start, end - start)),
      root = !j,
      has = !!sub.length;
    const card = (
      <article>
        <header>
          <Brand n={icon} z={14} decorative />
          <b>
            {name}
            <small>{model}</small>
          </b>
          <em data-status={s}>{s}</em>
        </header>
        <p>
          <Brand n={3} z={11} decorative />　{desc}
        </p>
        <footer>
          {cost(j)} · {seconds >= 60 ? Math.floor(seconds / 60) + "m " : ""}
          {seconds % 60}s
          {has && (
            <button
              aria-expanded={expanded}
              aria-label={
                expanded
                  ? "Fold the sub-agents of " + name
                  : "Show " +
                    (root ? members.length - 1 : sub.length) +
                    " sub-agents of " +
                    name
              }
              onClick={() => F({ ...fold, [j]: !expanded })}
            >
              {sub.length} {expanded ? "⌄" : "›"}
            </button>
          )}
        </footer>
      </article>
    );
    const next = has && expanded && (
      <div role="group" className={root ? "afChildren" : "afSub"}>
        {sub.map(node)}
      </div>
    );
    return (
      <React.Fragment key={j}>
        <div
          role="treeitem"
          className={
            "afNode " +
            (root ? "afRoot" : children[0].includes(j) ? "afMain" : "")
          }
          aria-label={name + ": " + s}
          aria-expanded={has ? expanded : undefined}
        >
          {card}
          {!root && next}
        </div>
        {root && next}
      </React.Fragment>
    );
  }
  useEffect(() => {
    const el = host.current;
    if (!el?.closest(".detail")) return;
    let inside = false;
    const watch = (e) => {
      inside = el.contains(e.target);
    };
    const key = (e) => {
      if (e.key === "Tab") inside = false;
      if (
        inside &&
        e.target === document.body &&
        ["ArrowRight", "ArrowLeft", "Escape"].includes(e.key)
      )
        e.preventDefault();
    };
    document.addEventListener("pointerdown", watch, true);
    document.addEventListener("keydown", key, true);
    return () => {
      document.removeEventListener("pointerdown", watch, true);
      document.removeEventListener("keydown", key, true);
    };
  }, []);
  function resolve(primary) {
    R({ ...resolved, [popup]: true, reject: popup === "Writer" && !primary });
    P("");
  }
  return (
    <div className="anStage" style={{ height: 760 }}>
      <section
        className="afTree"
        ref={host}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.stopPropagation();
            if (
              popup &&
              (e.target.closest("aside") || trigger.current === e.target)
            ) {
              P("");
              if (e.target.closest("aside"))
                trigger.current?.focus({ preventScroll: true });
            }
          }
        }}
      >
        <header>
          ✦　Agents <span>{members.length} agents</span>
          <b>
            {team.filter((_, j) => exists(j) && status(j) === "Running").length}{" "}
            running
          </b>
          {[needs ? "1 needs you" : "", failed ? "1 failed" : ""].map(
            (label, j) =>
              label && (
                <button
                  key={j}
                  aria-expanded={popup === (j ? "Tester" : "Writer")}
                  onClick={(e) => {
                    trigger.current = e.currentTarget;
                    P(j ? "Tester" : "Writer");
                  }}
                >
                  {label}
                </button>
              ),
          )}
          {cost(0)}
        </header>
        {popup && (
          <aside
            role="dialog"
            aria-label={
              popup === "Writer" ? "Agents that need you" : "Agents that failed"
            }
          >
            <b>{popup}</b>
            <p>
              {popup === "Writer"
                ? "Formal or friendly for the plan names? Both drafts are in Notion."
                : "2 of 14 checkout tests fail – coupon codes aren't applied"}
            </p>
            <footer>
              <button onClick={() => resolve(false)}>
                {popup === "Writer" ? "Reject" : "Dismiss"}
              </button>
              <button ref={ok} onClick={() => resolve(true)}>
                {popup === "Writer" ? "Approve" : "Retry"}
              </button>
            </footer>
          </aside>
        )}
        <div role="tree" aria-label="Agents">
          {node(0)}
        </div>
      </section>
    </div>
  );
}
const titles = [
    "Assistant",
    "budget-q4.xlsx",
    "kickoff-brief.docx",
    "vendor-contract.pdf",
    "Gmail",
    "Google Calendar",
    "Google Drive",
  ],
  subs = [
    "Works in your Google account",
    "48 KB",
    "6 pages",
    "12 pages",
    "Read & send · ryan@lumen.co",
    "Read & book · Work",
    "Read & share · Finance",
  ],
  work = [
    "Waiting for a request",
    "Reading Ryan's request",
    "Reading budget-q4.xlsx",
    "Checking Marc's calendar next week",
    "Booking Tue 10:30 – 11:00",
    "Sharing budget-q4.xlsx with Marc",
    "Sending the invite to Marc",
  ],
  events = [
    "Sent the weekly digest",
    "Moved the design review",
    "Found the Q3 report",
    "Sent the invite to Marc",
    "Booked Tue 10:30 – 11:00",
    "Shared budget-q4.xlsx with Marc",
  ];
function Workbench({ Brand }) {
  const t = (useTicker(100) % 161) / 10,
    n = [0.7, 2.4, 4.4, 6.8, 8.5, 10.3, 12.3].filter((x) => t >= x).length,
    [open, O] = state(-1),
    host = useOutside(() => O(-1)),
    buttons = useRef([]);
  function item(j) {
    const name = titles[j],
      file = j > 0 && j < 4,
      used = n >= [7, 5, 6][j - 4],
      label = name + " – details",
      details = !j
        ? [
            ["Model", "Claude Sonnet 4.5"],
            ["Asks first", "Before it sends mail"],
            ["Started", "9:41 AM"],
            ["Now", work[Math.min(6, n)]],
            ["Steps", Math.min(n, 6) + " done"],
            ["Tools used", Math.max(0, n - 4) + " of 3"],
          ]
        : file
          ? [
              [
                "Type",
                ["", "Excel spreadsheet", "Word document", "PDF document"][j],
              ],
              [j === 1 ? "Sheets" : "Pages", [0, 3, 6, 12][j]],
              ["Added by", "Ryan Brooks"],
              ["Added", "Today, 9:40"],
            ]
          : [
              [
                "May",
                ["Read, draft, send", "Read, book", "Read, share"][j - 4],
              ],
              ["Account", "ryan@lumen.co"],
              ["Connected", "Mar 4"],
              ["This request", used ? events[j - 1] : "Not called yet"],
            ];
    return (
      <React.Fragment key={j}>
        <button
          ref={(el) => (buttons.current[j] = el)}
          className={!j ? "afAssistant" : file ? "afFile" : "afApp"}
          aria-label={label}
          aria-expanded={open === j}
          onClick={() => O(open === j ? -1 : j)}
          style={
            !j
              ? { left: 242, top: 3 }
              : file
                ? { left: 587, top: 58 + (j - 1) * 28 }
                : { left: (j - 4) * 273.333, top: 222 }
          }
        >
          {file ? (
            <>
              <i style={{ color: ["", "#097b44", "#2584dd", "#cf3319"][j] }}>
                ▤
              </i>
              <b>{name}</b>
              <small>{subs[j]}</small>
            </>
          ) : (
            <>
              <header>
                {j ? (
                  <Brand n={[4, 19, 14][j - 4]} z={16} decorative />
                ) : (
                  <i className="awPixel" />
                )}
                <b>
                  {name}
                  <small>{subs[j]}</small>
                </b>
                <em>
                  {j
                    ? used
                      ? "Used"
                      : "Ready"
                    : n === 0
                      ? "Idle"
                      : n === 7
                        ? "Done"
                        : "Working"}
                </em>
              </header>
              {!j ? (
                <div>
                  {work
                    .slice(Math.max(0, Math.min(6, n) - 2), n + 1)
                    .reverse()
                    .filter((x) => n === 0 || x !== work[0])
                    .map((v) => (
                      <p key={v}>◌　{v}</p>
                    ))}
                </div>
              ) : (
                <footer>
                  {events[j - 4 + (used ? 3 : 0)]}
                  <small>
                    {used ? "Just now" : ["2h ago", "Yesterday", "Mon"][j - 4]}
                  </small>
                </footer>
              )}
            </>
          )}
        </button>
        {open === j && (
          <aside
            role="dialog"
            aria-label={label}
            style={
              !j
                ? { left: 242, top: 163, width: 299, height: 218 }
                : file
                  ? {
                      left: 577,
                      top: 92 + (j - 1) * 28,
                      width: 227,
                      height: 170,
                    }
                  : {
                      left: (j - 4) * 273.333,
                      top: 316,
                      width: 257,
                      height: 200,
                    }
            }
          >
            <b>{name}</b>
            <small>{subs[j]}</small>
            {details.map(([k, v]) => (
              <div key={k}>
                {k}
                <span>{v}</span>
              </div>
            ))}
          </aside>
        )}
      </React.Fragment>
    );
  }
  return (
    <div className="anStage" style={{ height: 638 }}>
      <section
        ref={host}
        className="afBench"
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.stopPropagation();
            buttons.current[open]?.focus({ preventScroll: true });
            O(-1);
          }
        }}
      >
        <svg width="804" height="310" aria-hidden="true">
          <path
            d="M206 79H577 M402 155V222 M317 155V180Q317 189 308 189H137Q128 189 128 198V222 M467 155V180Q467 189 476 189H667Q676 189 676 198V222"
            fill="none"
            stroke="#bdd5ff"
          />
        </svg>
        <article>
          <header>
            <img src={portrait(0)} width="26" height="26" alt="" />
            Ryan Brooks
          </header>
          <p>
            Find 30 minutes with Marc next week and send him the Q4 budget
            before we meet.
          </p>
        </article>
        {item(0)}
        <div className="afFolder">
          ▣　Uploaded files <small>3 files</small>
        </div>
        {[1, 2, 3, 4, 5, 6].map(item)}
      </section>
    </div>
  );
}
export function AgentFinal({ i, Brand }) {
  if (i === 58) return <Log />;
  if (i === 61) return <Timing />;
  if (i === 62) return <Trail Brand={Brand} />;
  if (i === 63) return <Tree Brand={Brand} />;
  return <Workbench Brand={Brand} />;
}
