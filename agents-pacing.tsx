import React, {
  useState as state,
  useEffect,
  useRef,
  useLayoutEffect,
} from "react";
import { useTicker } from "./agents-finder";
const notes = [
  "Use Postgres 16 syntax – prod isn't on 17 yet",
  "Keep the old users view for a week",
];
const steps = [
  "Read schema and 14 migrations",
  "Plan the split into accounts and profiles",
  "Write migration 0042_split_users",
  "Dry run on staging",
  "Open a pull request for review",
];
function Steering() {
  const [tick, T] = state(0),
    [pause, P] = state(false),
    [auto, A] = state(true),
    [draft, D] = state(""),
    [queue, Q] = state([]),
    [taken, R] = state([]),
    [msg, M] = state(""),
    [delay, L] = state(0),
    [reset, Z] = state(0),
    host = useRef(null);
  const t = tick / 10,
    starts = [0, 0.5, 5.1, 13.9, 16.5, 18.3],
    active = starts.filter((v) => v <= t - delay).length - 1 || 1,
    done = active === 5;
  function interact() {
    A(false);
  }
  function interrupt(text, remove = false) {
    if (!text.trim()) return;
    if (remove) Q((q) => q.filter((x) => x !== text));
    else D("");
    R((q) => [...q, [text, active, true]]);
    M("Opus 5.5 picked up: " + text);
    Z(t);
    L(t - starts[active]);
  }
  function enqueue(text) {
    if (!text.trim()) return;
    Q((a) => [...a, text]);
    D("");
    M("Queued for the next step: " + text);
  }
  useEffect(() => {
    if (pause) return;
    const id = setInterval(() => T((x) => x + 1), 100);
    return () => clearInterval(id);
  }, [pause]);
  useEffect(() => {
    if (done && t - delay > 22) {
      T(0);
      P(false);
      A(true);
      D("");
      Q([]);
      R([]);
      M("");
      L(0);
      Z(0);
      return;
    }
    if (!auto) return;
    if (tick >= 9 && tick < 34) D(notes[0].slice(0, (tick - 8) * 2));
    if (tick === 34) enqueue(notes[0]);
    if (tick >= 57 && tick < 79)
      D(notes[1].slice(0, Math.ceil((tick - 56) * 1.55)));
    if (tick === 79) enqueue(notes[1]);
    if (tick === 88) {
      Q([]);
      R((q) => [...q, [notes[1], 2, true]]);
      Z(t);
      M("Opus 5.5 picked up: " + notes[1]);
    }
  }, [tick]);
  useEffect(() => {
    if (!queue.length || done) return;
    R((q) => [...q, ...queue.map((x) => [x, active, false])]);
    M("Opus 5.5 picked up: " + queue.at(-1));
    Q([]);
  }, [active]);
  function retain() {
    if (!host.current?.closest(".detail")) return;
    const key = (e) => {
      if (e.key === "Escape" && e.target === document.body) e.preventDefault();
      document.removeEventListener("keydown", key, true);
    };
    document.addEventListener("keydown", key, true);
    setTimeout(() => document.removeEventListener("keydown", key, true), 2000);
  }
  return (
    <div className="anStage" style={{ height: 600 }}>
      <section
        ref={host}
        className="apSteer anPanel"
        onKeyDown={(e) => {
          if (e.key === "Escape") e.stopPropagation();
        }}
      >
        <header>
          <i aria-hidden="true">✦</i>
          <div>
            <b>Migrate users table</b>Opus 5.5　·　
            {done ? "5 steps" : "Step " + (active + 1) + " of 5"}
          </div>
          <span>
            {done
              ? "Done in 2m 24s"
              : pause
                ? "Paused"
                : "Running · 2m " +
                  String(6 + Math.floor(t)).padStart(2, "0") +
                  "s"}
          </span>
          {!done && (
            <button
              key={String(pause)}
              aria-label={pause ? "Resume the run" : "Pause the run"}
              onClick={() => {
                interact();
                P(!pause);
                retain();
              }}
            >
              {pause ? "▷" : "Ⅱ"}
            </button>
          )}
        </header>
        <div className="apSteps">
          {steps.map((text, j) => (
            <React.Fragment key={j}>
              <div
                data-progress={
                  active > j ? "done" : active === j ? "running" : "next"
                }
              >
                <i aria-hidden="true" />
                <span>
                  {j === 2 && taken.some(([v, k]) => v === notes[0] && k === 2)
                    ? "Write migration 0042 for Postgres 16"
                    : text}
                </span>
                <time>
                  {active > j
                    ? [1.4, 4.6, 5.2, 2.6, 1.8][j] + "s"
                    : active === j && !pause
                      ? Math.max(
                          0,
                          t - Math.max(starts[j] + delay, reset),
                        ).toFixed(1) + "s"
                      : ""}
                </time>
              </div>
              {taken
                .filter(([, k]) => k === j)
                .map(([v, , now], k) => (
                  <p key={k}>
                    {v}
                    <small>{now ? "Interrupted" : "Picked up"}</small>
                  </p>
                ))}
            </React.Fragment>
          ))}
        </div>
        {!!queue.length && (
          <div className="apWait">
            QUEUED FOR THE NEXT STEP　{queue.length}
            {queue.map((v, j) => (
              <div key={j}>
                <span>{v}</span>
                <button
                  onClick={() => {
                    interact();
                    interrupt(v, true);
                    retain();
                  }}
                >
                  Now
                </button>
                <button
                  aria-label={"Remove “" + v + "”"}
                  onClick={() => {
                    interact();
                    Q((a) => a.filter((_, k) => k !== j));
                    retain();
                  }}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
        <footer>
          <div>
            <textarea
              aria-label="Steer the agent"
              placeholder="Steer the agent…"
              disabled={done}
              value={draft}
              onChange={(e) => {
                interact();
                D(e.target.value);
              }}
              onKeyDown={(e) => {
                if (
                  e.key === "Enter" &&
                  !e.shiftKey &&
                  !e.nativeEvent.isComposing
                ) {
                  e.preventDefault();
                  interact();
                  if (e.metaKey || e.ctrlKey) interrupt(draft);
                  else enqueue(draft);
                }
              }}
            />
            <button
              aria-label="Queue for the next step"
              disabled={done || !draft.trim()}
              onClick={() => {
                interact();
                enqueue(draft);
                retain();
              }}
            >
              ↑
            </button>
          </div>
          {done ? (
            "Notes still in the queue were not used"
          ) : (
            <>
              <kbd>↵</kbd> next step　<kbd>⌘</kbd> <kbd>↵</kbd> interrupt now
            </>
          )}
        </footer>
        <span aria-live="polite" className="apLive">
          {msg}
        </span>
      </section>
    </div>
  );
}
const team = ["Orchestrator", "Builder", "Reviewer"],
  spans = [
    [0.6, 5.9, 0],
    [6.9, 17.9, 1],
    [12.4, 21.35, 2],
    [22.8, 30, 0],
  ],
  tasks = [
    "Plan issue",
    "Build pricing page",
    "Compare design",
    "Ship preview",
  ],
  models = ["Gemini", "Claude", "Codex", "Claude"],
  todo = [
    "Research competitor pricing",
    "Write the plan copy",
    "Build the pricing page",
    "Run the QA pass",
  ],
  detail = [
    [
      "Reading 14 pricing pages",
      "Comparing seat-based plans",
      "Noting the price anchors",
    ],
    [
      "Drafting three plan names",
      "Tone check failed – writing it again",
      "Still too long – trimming the copy",
    ],
    [
      "Scaffolding the plan cards",
      "Wiring the monthly / yearly toggle",
      "Running the type check",
    ],
    [
      "Checking contrast and focus",
      "Testing the sign-up buttons",
      "Writing up 2 small fixes",
    ],
  ];
function Pricing({ lanes, Brand }) {
  const [fold, F] = state(false),
    [menu, M] = state(false),
    [current, C] = state(0),
    [selected, S] = state(-1),
    head = useRef(null),
    toggle = useRef(null),
    menuRoot = useRef(null);
  const t = (useTicker(100) / 10) % (lanes ? 35 : 24.2),
    secs = Math.floor(Math.min(lanes ? 30 : 20, Math.max(0, t - 0.5))),
    pct = lanes
      ? Math.round(
          (spans.reduce((s, [a, b]) => s + Math.max(0, Math.min(t, b) - a), 0) /
            32.45) *
            100,
        )
      : Math.max(0, Math.min(100, Math.round((t - 0.6) * 5.16))),
    done = lanes ? spans.filter((s) => s[1] <= t).length : Math.floor(pct / 25),
    slot = spans.find(([a, b]) => t >= a && t < b),
    status = (j) =>
      spans.some(([a, b, k]) => k === j && t >= a && t < b)
        ? "at work"
        : spans.some(([a, , k]) => k === j && t > a)
          ? "resting"
          : "not started";
  function collapse() {
    F(!fold);
    requestAnimationFrame(() => head.current?.focus({ preventScroll: true }));
  }
  function dismiss() {
    M(false);
    toggle.current?.focus({ preventScroll: true });
  }
  useLayoutEffect(() => {
    if (menu)
      menuRoot.current?.children[current]?.focus({ preventScroll: true });
  }, [menu, current]);
  useEffect(() => {
    if (!menu) return;
    const outside = (e) => {
      if (
        !menuRoot.current?.contains(e.target) &&
        !toggle.current?.contains(e.target)
      )
        M(false);
    };
    document.addEventListener("pointerdown", outside, true);
    return () => document.removeEventListener("pointerdown", outside, true);
  }, [menu]);
  function key(e) {
    if (e.key === "Escape") {
      e.stopPropagation();
      if (menu) dismiss();
      else if (!fold) collapse();
    }
    if (!menu) return;
    const k = {
      ArrowDown: (current + 1) % 3,
      ArrowUp: (current + 2) % 3,
      Home: 0,
      End: 2,
    }[e.key];
    if (k != null) {
      e.preventDefault();
      C(k);
    }
    if (e.key === "Tab") M(false);
  }
  const name = fold
    ? "Pricing Page. " +
      pct +
      "% done, " +
      (lanes
        ? (slot
            ? team[slot[2]] + " is on it: " + tasks[spans.indexOf(slot)] + ", "
            : "") +
          "running for " +
          secs +
          " s, Urgent priority. Show the lanes"
        : "Urgent priority, running for " +
          secs +
          " s, Claude, Codex, Gemini. Show details")
    : "Pricing Page. Hide " + (lanes ? "the lanes" : "details");
  const slide = Math.max(0, Math.min(254, (t - 13) * 17));
  return (
    <div className="anStage" style={{ height: 520 }}>
      <section
        className="apPrice anPanel"
        data-fold={fold}
        style={{ top: lanes ? 133 : 93, height: fold ? 79 : lanes ? 250 : 294 }}
        role={fold ? undefined : "group"}
        aria-label={fold ? undefined : "Pricing Page"}
        onKeyDown={key}
      >
        <header>
          <button
            ref={head}
            style={{ width: fold ? 360 : lanes ? 188 : 194 }}
            aria-label={name}
            aria-expanded={!fold}
            onClick={collapse}
          >
            <i aria-hidden="true">⬢</i>Pricing Page
            {fold && (
              <span>
                {pct}%　{lanes ? team[slot?.[2] ?? 0] : "Urgent"}　{secs} s
              </span>
            )}
          </button>
          {!fold && (
            <div
              role="img"
              aria-label={
                pct + "% done" + (lanes ? "" : ", " + done + " of 4 subtasks")
              }
              style={{ width: lanes ? 108 : 102 }}
            >
              <i>
                <b style={{ width: pct + "%" }} />
              </i>
              {pct}%
            </div>
          )}
          <button
            aria-label="More actions"
            ref={toggle}
            aria-expanded={menu}
            aria-haspopup="menu"
            onClick={() => {
              M(!menu);
              C(0);
            }}
          >
            ···
          </button>
          {menu && (
            <aside role="menu" aria-label="Pricing Page actions" ref={menuRoot}>
              {["Copy link", "Duplicate", "Archive"].map((x, j) => (
                <button
                  role="menuitem"
                  key={x}
                  tabIndex={current === j ? 0 : -1}
                  onClick={dismiss}
                >
                  {x}
                </button>
              ))}
            </aside>
          )}
        </header>
        {!fold && (
          <>
            {lanes ? (
              <div className="apLanes">
                {team.map((v, j) => (
                  <button
                    key={v}
                    aria-label={v + ", " + status(j)}
                    onClick={() => S(selected === j ? -1 : j)}
                    style={{
                      color: ["#298aff", "#9c58ff", "#00b599"][j],
                      opacity: status(j) === "at work" ? 1 : 0.5,
                    }}
                  >
                    <i className="awPixel" />
                  </button>
                ))}
                <div className="apTrack">
                  <div style={{ transform: "translateX(" + -slide + "px)" }}>
                    {Array.from({ length: 9 }, (_, j) => (
                      <span key={j} style={{ left: j * 86.5 }}>
                        0:{String(j * 5).padStart(2, "0")}
                      </span>
                    ))}
                    {spans.map(([a, b, k], j) => (
                      <section
                        key={j}
                        style={{
                          left: a * 17.3,
                          top: 26 + 34 * k,
                          width: (b - a) * 17.3,
                          opacity: selected < 0 || k === selected ? 1 : 0.32,
                        }}
                      >
                        <i
                          style={{
                            width:
                              Math.max(
                                0,
                                Math.min(100, ((t - a) / (b - a)) * 100),
                              ) + "%",
                          }}
                        />
                        <Brand n={[2, 1, 5, 13][j]} decorative z={12} />
                        {tasks[j]}
                      </section>
                    ))}
                    <em style={{ left: Math.min(30, t) * 17.3 }} />
                  </div>
                </div>
              </div>
            ) : (
              <div className="apTodo">
                {todo.map((v, j) => {
                  const running = j === done,
                    completed = j < done,
                    part = Math.min(2, Math.floor((pct % 25) / 8.5));
                  return (
                    <div
                      key={v}
                      data-state={
                        running ? "active" : completed ? "done" : "next"
                      }
                    >
                      <i />
                      {running ? detail[j][part] : v}
                      <Model name={models[j]} Brand={Brand} />
                    </div>
                  );
                })}
              </div>
            )}
            <footer>
              <div>
                Priority <b>▥　Urgent</b>
              </div>
              <div>
                Runtime <b>◷　{secs} s</b>
              </div>
              {lanes && (
                <>
                  <div>
                    Handoffs{" "}
                    <b>
                      ⇄　
                      {spans
                        .slice(1)
                        .reduce(
                          (v, [a], j) => v + (t >= a ? (j === 2 ? 2 : 1) : 0),
                          0,
                        )}
                      /4
                    </b>
                  </div>
                  <div>
                    Steps <b>☷　{done}/4</b>
                  </div>
                </>
              )}
            </footer>
            {!lanes && (
              <div className="apModels">
                {["Claude", "Codex", "Gemini"].map((v) => (
                  <span key={v}>
                    <Model name={v} Brand={Brand} />
                    {v}
                  </span>
                ))}
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
function Model({ name, Brand }) {
  return name === "Codex" ? (
    <em aria-hidden="true">◎</em>
  ) : (
    <Brand n={name === "Claude" ? 0 : 7} z={14} decorative />
  );
}
export function AgentPacing({ i, Brand }) {
  return i === 55 ? <Steering /> : <Pricing lanes={i === 56} Brand={Brand} />;
}
