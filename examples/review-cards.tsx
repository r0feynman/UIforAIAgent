import React, { useState, useRef, useEffect, useLayoutEffect } from "react";
const studies = [
  [
    "Does the AI Act apply to our support chatbot?",
    "Yes · 88%",
    [
      [
        "AI Act overview",
        "+18",
        "68",
        "Chatbots must tell people they talk to an AI",
      ],
      [
        "#legal – are support bots minimal risk?",
        "−13",
        "55",
        "A teammate argues support bots fall outside the strict rules",
      ],
      [
        "Commission Q&A on the AI Act.pdf",
        "+16",
        "71",
        "Confirms the disclosure duty applies to customer chat",
      ],
      [
        "support-bot · model setup",
        "−7",
        "64",
        "We host the model ourselves – we are the deployer",
      ],
      [
        "Law firm memo on customer-facing bots",
        "+18",
        "82",
        "Disclosure needed from August 2026",
      ],
      [
        "LEGAL-112 · Chatbot risk review",
        "+6",
        "88",
        "No exemption for support use",
      ],
    ],
  ],
  [
    "Can our pricing page say we are SOC 2 certified?",
    "No · 91%",
    [
      [
        "#sales – “we're SOC 2, right?”",
        "+22",
        "72",
        "Sales has been telling customers yes",
      ],
      ["Security overview", "−26", "46", "Says the audit is still in progress"],
      [
        "Auditor engagement letter.pdf",
        "−22",
        "24",
        "The Type I audit is booked for Q1",
      ],
      [
        "trust-page · add SOC 2 badge",
        "+9",
        "33",
        "Marketing added the badge – no report linked",
      ],
      [
        "SEC-41 · Evidence collection",
        "−15",
        "18",
        "60% of the controls have evidence so far",
      ],
      [
        "Compliance status export.pdf",
        "−9",
        "9",
        "No report issued yet – the claim isn't true",
      ],
    ],
  ],
  [
    "Should we move the launch to March?",
    "Undecided · 52%",
    [
      ["Launch plan Q1", "+14", "64", "Two features are still marked at risk"],
      [
        "REL-208 · Release checklist",
        "−26",
        "38",
        "Most items are already done",
      ],
      [
        "#eng – payments migration",
        "+33",
        "71",
        "The migration slipped by two weeks",
      ],
      [
        "payments · migration PR",
        "−29",
        "42",
        "The PR is up and the tests pass",
      ],
      [
        "Press embargo dates.pdf",
        "−9",
        "33",
        "Two outlets are booked for February",
      ],
      [
        "#leadership – launch sync",
        "+19",
        "52",
        "Leadership is split – no call made",
      ],
    ],
  ],
];
function reduced() {
  return matchMedia("(prefers-reduced-motion:reduce)").matches;
}
export function CampaignApproval() {
  const [mode, set] = useState(""),
    [auto, play] = useState(!reduced()),
    [always, check] = useState(false),
    ref = useRef(null);
  const pending = mode === "Working",
    done = !!mode && !pending;
  useEffect(() => {
    if (!auto) return;
    const id = setTimeout(() => set(mode ? "" : "Working"), mode ? 3200 : 2600);
    return () => clearTimeout(id);
  }, [auto, mode]);
  useEffect(() => {
    if (pending) {
      let id = setTimeout(() => set("Approved"), 670);
      return () => clearTimeout(id);
    }
    if (done && !auto) ref.current?.focus({ preventScroll: true });
  }, [mode, auto]);
  const act = (ok) => {
    if (mode) return;
    play(false);
    set(ok ? "Working" : "Denied");
  };
  return (
    <div
      className="rc rcMail"
      onMouseEnter={() => play(false)}
      onFocus={() => play(false)}
      onKeyDown={(e) => {
        if (
          !mode &&
          (e.key === "Escape" ||
            (e.key === "Enter" && (e.ctrlKey || e.metaKey)))
        ) {
          e.preventDefault();
          e.stopPropagation();
          act(e.key === "Enter");
        }
      }}
    >
      <header>
        <i />I drafted the October newsletter. Ready to send?
      </header>
      <section
        className={done ? "resolved" : ""}
        role="group"
        aria-label={
          done
            ? "Send campaign email " +
              mode +
              (always && mode === "Approved" ? " · Always" : "") +
              " · just now"
            : undefined
        }
        tabIndex={-1}
        ref={ref}
      >
        {done ? (
          <div>
            <i className={mode === "Denied" ? "denied" : ""} />
            <b>Send campaign email</b>
            <span>
              {mode}
              {always && mode === "Approved" ? " · Always" : ""} · just now
            </span>
          </div>
        ) : (
          <>
            <div>
              <i />
              <div>
                <b>Send campaign email</b>
                <small>October product update · Newsletter</small>
              </div>
              <span>Medium　risk</span>
            </div>
            <article>
              <div>
                {["M", "J", "S", "A"].map((x, j) => (
                  <i
                    style={{
                      background: ["#eee4f8", "#e4f2ff", "#f6ebde", "#e4f4eb"][
                        j
                      ],
                    }}
                    key={x}
                  >
                    {x}
                  </i>
                ))}
                Mia, Jonas, Sara, Alex <small>+38 more</small>
              </div>
              <div>
                <small>Subject</small>What's new in October
              </div>
              <div>
                <small>Send</small>Today, 9:00 AM
              </div>
            </article>
            <footer>
              <label>
                <input
                  type="checkbox"
                  checked={always}
                  onChange={(e) => check(e.target.checked)}
                />
                Always allow this action
              </label>
              <button aria-disabled={pending} onClick={() => act(false)}>
                Deny <kbd>Esc</kbd>
              </button>
              <button aria-disabled={pending} onClick={() => act(true)}>
                Approve {pending ? <i /> : <kbd>⌘↵</kbd>}
              </button>
            </footer>
          </>
        )}
        <span className="rcHidden" role="status">
          {done ? mode + ": Send campaign email" : ""}
        </span>
      </section>
      {done && !auto && (
        <button
          onClick={() => {
            set("");
            check(false);
          }}
        >
          Replay
        </button>
      )}
    </div>
  );
}
const updates = [
  [
    "Ingest pipeline",
    "Waiting on: Which queue – Kafka or SQS?",
    "Answered: Kafka · deploying to staging",
  ],
  [
    "Weekly report",
    "Waiting on: Send it to Dana or the whole team?",
    "Answered: the whole team · sent",
  ],
  [
    "Billing sync",
    "Failed: rate limit on Stripe after 1,284 invoices",
    "Retried · synced all 3,900 invoices",
  ],
  ["Auth refactor", "Opened PR #482 · on staging"],
  ["Usage page", "Shipped to Northwind"],
  ["Evalkit docs", "Published 14 pages"],
  ["Load test", "Passed at 20k events a minute"],
  ["Flaky tests", "Quarantined 3 tests in checkout"],
];
export function AwaySummary() {
  const [expanded, grow] = useState(false),
    [open, toggle] = useState(true),
    [done, finish] = useState([]),
    [busy, retry] = useState(false),
    [message, announce] = useState(""),
    [clicked, mark] = useState(-1),
    top = useRef(null),
    buttons = useRef([]),
    timer = useRef(null);
  const left = 2 - done.filter((i) => i < 2).length,
    needs = left ? left + (left === 1 ? " needs you" : " need you") : "",
    failed = !done.includes(2);
  useEffect(() => () => clearTimeout(timer.current), []);
  const switchPanel = (next) => {
    toggle(next);
    requestAnimationFrame(() => {
      (next
        ? buttons.current[[0, 1, 2].find((j) => !done.includes(j)) ?? 0]
        : top.current
      )?.focus({ preventScroll: true });
    });
  };
  function action(i) {
    if (i > 2 || done.includes(i)) {
      mark(i);
      return;
    }
    if (i === 2 && busy) return;
    function complete() {
      finish((prev) => prev.concat(i));
      retry(false);
      announce(
        updates[i][0] +
          ": done. " +
          (i === 2
            ? needs || "Nothing needs you"
            : left === 2
              ? "1 needs you"
              : "Nothing needs you"),
      );
    }
    if (i === 2) {
      retry(true);
      timer.current = setTimeout(complete, 930);
    } else complete();
  }
  return (
    <div
      className="rc rcAway"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.stopPropagation();
          switchPanel(false);
        }
      }}
    >
      <div>Get ingest onto staging today – ping me if you need anything.</div>
      <header>
        <i />
        On it. I’ll split it into tasks and keep going while you’re out.
      </header>
      <div
        className="rcStack"
        style={{ height: open ? (expanded ? 471 : 327) : 28 }}
      >
        <span className="rcHidden" role="status">
          {message}
        </span>
        <div
          className="rcAwayLink"
          style={{
            opacity: open ? 0 : 1,
            pointerEvents: open ? "none" : undefined,
          }}
        >
          <button
            ref={top}
            tabIndex={open ? -1 : 0}
            aria-expanded={open}
            onClick={() => switchPanel(true)}
          >
            You were away 2h 14m · 8 updates
            {needs && <span className="rcHidden">, {needs}</span>}
          </button>
        </div>
        <section
          style={{
            opacity: open ? 1 : 0,
            pointerEvents: open ? undefined : "none",
          }}
        >
          <header>
            <span>
              <b>While you were away</b> · 2h 14m
            </span>
            {needs && <small>{needs}</small>}
            {failed && <small>1 failed</small>}
            <small>{5 + done.length} done</small>
          </header>
          <article style={{ height: expanded ? 384 : 240 }}>
            {updates.map(([name, detail, answer], i) => {
              const complete = !answer || done.includes(i),
                actionName = complete ? "Open" : i === 2 ? "Retry" : "Decide";
              return (
                <div
                  key={i}
                  className={
                    "rc" + actionName + (clicked === i ? " rcSelected" : "")
                  }
                >
                  <i />
                  <span>
                    <b>{name}</b>
                    <small>{done.includes(i) ? answer : detail}</small>
                  </span>
                  <button
                    ref={(el) => (buttons.current[i] = el)}
                    tabIndex={open && (expanded || i < 5) ? 0 : -1}
                    aria-label={actionName + ": " + name}
                    aria-busy={busy && i === 2}
                    onClick={() => action(i)}
                  >
                    {busy && i === 2 ? <i /> : actionName}
                  </button>
                </div>
              );
            })}
          </article>
          <footer>
            <button
              aria-label={expanded ? "Show less" : "Show 3 more"}
              aria-expanded={expanded}
              tabIndex={open ? 0 : -1}
              onClick={() => {
                grow(!expanded);
                if (!expanded)
                  requestAnimationFrame(() =>
                    buttons.current[5]?.focus({ preventScroll: true }),
                  );
              }}
            >
              {expanded ? "Show less" : "Show 3 more"}
            </button>
            <button
              aria-label="Got it"
              aria-expanded={open}
              tabIndex={open ? 0 : -1}
              onClick={() => switchPanel(false)}
            >
              Got it
            </button>
          </footer>
        </section>
      </div>
      <footer>
        Reply to the agent…
        <i />
      </footer>
    </div>
  );
}
export function BeliefTrail() {
  const [research, pick] = useState(0),
    [key, restart] = useState(0),
    [elapsed, track] = useState(0);
  const [question, result, sources] = studies[research],
    count = Math.max(0, Math.min(6, Math.floor(elapsed / 1600))),
    complete = count === 6,
    reading = elapsed % 1600 >= 810,
    progress = complete
      ? result
      : elapsed < 810
        ? "Waiting for sources"
        : "Reading " + (count + 1) + "/6";
  useEffect(() => {
    if (reduced()) {
      track(9600);
      return;
    }
    let start = performance.now(),
      id = setInterval(() => {
        let n = performance.now() - start;
        track(n);
        if (n >= 9600) clearInterval(id);
      }, 70);
    return () => clearInterval(id);
  }, [key]);
  return (
    <div className="rc rcBelief">
      <div role="group" aria-label="Research">
        {["AI Act", "SOC 2 claim", "Launch date"].map((name, i) => (
          <button
            style={{ width: [58.4, 94, 94.6][i] }}
            aria-pressed={research === i}
            key={name}
            onClick={() => {
              pick(i);
              restart(key + 1);
              track(0);
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <section>
        <header>
          <b>Belief trail</b>
          {question}
          <div role="status" className={complete ? "final" : ""}>
            <span className="rcHidden">{progress} </span>
            {progress}
          </div>
        </header>
        <div className="rcScale">
          No<span>Yes</span>
        </div>
        <svg width="112" height="234">
          <line x1="56" x2="56" y2="234" stroke="#8883" />
          {sources.slice(0, count).map(([, delta, pct], j) => {
            const x = 56 + (+pct - 50) * 0.94,
              last = j ? 56 + (+sources[j - 1][2] - 50) * 0.94 : 56,
              y = 18 + j * 36,
              c = delta.startsWith("+") ? "#1685ff" : "#f3469d";
            return (
              <g key={j}>
                <path
                  d={"M0 " + y + "h112"}
                  stroke="#8885"
                  strokeDasharray="2 3"
                />
                <path
                  d={
                    "M" +
                    last +
                    " " +
                    Math.max(0, y - 36) +
                    " C" +
                    last +
                    " " +
                    (y - 9) +
                    ", " +
                    x +
                    " " +
                    (y - 24) +
                    ", " +
                    x +
                    " " +
                    y
                  }
                  stroke={c}
                  fill="none"
                />
                <circle cx={x} cy={y} r="3" fill={c} stroke="white" />
                {j === 5 && <line x1={x} x2={x} y1={y} y2={234} stroke={c} />}
              </g>
            );
          })}
        </svg>
        {Array.from({ length: 7 }, (_, i) => {
          const [name, change, pct, desc] = sources[i] || [];
          return (
            <div key={i} className="rcRead">
              {i < count || (reading && i === count) || complete ? (
                <>
                  <i /> <span className="rcHidden">Researcher </span>
                  {i === 6 ? "concluded" : i === count ? "is reading" : "read"}
                  <b className={i === 6 ? "final" : ""}>
                    {i === 6 ? result : name}
                  </b>
                  {i < count && (
                    <>
                      <code
                        style={{
                          color: change.startsWith("+") ? "#1685ff" : "#ed1587",
                        }}
                      >
                        {change}
                      </code>
                      <span className="rcHidden">
                        , now {pct}% yes. {desc}
                      </span>
                    </>
                  )}
                </>
              ) : (
                <em style={{ width: [275, 213, 311, 195, 249, 293, 151][i] }} />
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
}
const lanes = ["Research agent", "Code agent", "Deploy agent", "Support agent"];
const waits = [
  [
    0,
    38,
    61,
    "Pick sources",
    "Which three of the eight sources should the brief rely on?",
  ],
  [
    0,
    118,
    141,
    "Review brief",
    "The brief is ready – read it and approve, or tell me what to change.",
  ],
  [
    1,
    70,
    79,
    "Merge PR #482",
    "Merge PR #482 – the checkout fix, all checks green?",
  ],
  [
    1,
    148,
    166,
    "Run DB migration",
    "Run the billing migration on production? It locks the invoices table for about 40 seconds.",
  ],
  [2, 45, 112, "Approve prod deploy", "Deploy v2.4 to production?"],
  [
    2,
    132,
    158,
    "Confirm rollback plan",
    "Error rate is up 0.4% since the deploy – keep v2.4, or roll back to v2.3?",
  ],
  [
    3,
    90,
    104,
    "Refund $240",
    "Refund $240 to Northwind for the double charge in November?",
  ],
];
const minuteLabel = (n) =>
    n >= 60
      ? Math.floor(n / 60) +
        "h" +
        (n % 60 ? " " + Math.round(n % 60) + "m" : "")
      : Math.round(n) + "m",
  clockTime = (n) =>
    9 + Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0");
export function BlockedOnYou() {
  const [time, tick] = useState(126),
    [active, open] = useState(null),
    [answers, store] = useState({}),
    links = useRef([]),
    popup = useRef(null);
  const events = waits
    .map(([lane, start, limit, title, question], i) => {
      const end = answers[i] ?? limit,
        ongoing = end > time;
      return {
        lane,
        start,
        title,
        question,
        i,
        end,
        ongoing,
        minutes: Math.max(0, Math.min(time, end) - start),
      };
    })
    .filter((a) => a.start <= time);
  const waiting = events.filter((e) => e.ongoing).length,
    lost = events.reduce((s, e) => s + e.minutes, 0),
    current = events.find((e) => e.i === active);
  const jobs = [
    [
      [0, 38, "Market scan"],
      [61, 118, "Draft brief"],
      [answers[1] ?? 141, 180, "Final brief"],
    ],
    [
      [4, 70, "Fix checkout bug"],
      [79, 148, "Refactor billing"],
    ],
    [
      [18, 45, "Build v2.4"],
      [112, 132, "Deploy v2.4"],
    ],
    [
      [0, 24, "Triage inbox"],
      [28, 90, "Answer 14 tickets"],
      [104, 180, "Inbox sweep"],
    ],
  ];
  useEffect(() => {
    if (reduced()) return;
    const start = performance.now(),
      id = setInterval(() => {
        const t = 126 + Math.max(0, performance.now() - start - 220) / 400;
        if (t >= 180) {
          tick(180);
          clearInterval(id);
        } else tick(t);
      }, 100);
    return () => clearInterval(id);
  }, []);
  const close = () => {
    links.current[active]?.focus({ preventScroll: true });
    open(null);
  };
  useEffect(() => {
    if (!current) return;
    const outside = (e) => {
        if (
          !popup.current?.contains(e.target) &&
          !links.current[active]?.contains(e.target)
        )
          open(null);
      },
      escape = (e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          close();
        }
      };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape, true);
    if (current.ongoing)
      popup.current
        .querySelector("button:last-child")
        ?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape, true);
    };
  }, [active]);
  const scale = 520 / 180;
  return (
    <div
      className="rc rcBlocked"
      onKeyDown={(e) => {
        if (e.key === "Escape") e.stopPropagation();
      }}
    >
      <section>
        <header>
          <b>Blocked on you</b>
          <div role="status">
            <em>{waiting ? waiting + " waiting" : "Nothing waiting"}</em>{" "}
            {minuteLabel(lost)} lost
          </div>
        </header>
        <div className="rcTimes">
          {[0, 30, 60, 90, 120, 150, 180].map((t) => (
            <span key={t} style={{ left: 150 + scale * t }}>
              {Math.abs(t - time) < 10 ? "" : clockTime(t)}
            </span>
          ))}
          Waited
        </div>
        <div className="rcNow" style={{ left: 166 + time * scale }}>
          <small>Now</small>
        </div>
        {lanes.map((name, j) => {
          let own = events.filter((e) => e.lane === j);
          return (
            <article
              key={name}
              style={{
                "--lane": ["#4286ff", "#9f59ff", "#00ad97", "#ff8000"][j],
              }}
            >
              <i />
              <b>{name}</b>
              <div>
                {jobs[j]
                  .filter(([from]) => time > from)
                  .map(([from, to, job]) => (
                    <span
                      key={job}
                      style={{
                        left: from * scale + 1,
                        width: Math.max(
                          0,
                          (Math.min(time, to) - from) * scale - 2,
                        ),
                      }}
                    >
                      {job}
                    </span>
                  ))}
                {own.map(
                  ({ start, end, ongoing, minutes, title, question, i }) => {
                    const label = minuteLabel(minutes),
                      width = Math.max(1, minutes * scale - (ongoing ? 4.6 : 2));
                    return (
                      <React.Fragment key={i}>
                        <button
                          ref={(el) => (links.current[i] = el)}
                          aria-expanded={active === i}
                          aria-label={
                            name +
                            (ongoing ? " waits on you " : " waited on you ") +
                            label +
                            ": " +
                            title
                          }
                          style={{ left: start * scale + 1, width }}
                          onClick={() => open(active === i ? null : i)}
                        >
                          {width > 126 && <span>{title}</span>}
                          {width > 37 && label}
                        </button>
                        {active === i && (
                          <div
                            ref={popup}
                            role="dialog"
                            aria-label={name + " asks"}
                            className="rcInfo"
                            style={{
                              left: Math.max(
                                -130,
                                Math.min(289, start * scale + width - 279),
                              ),
                              ...(j > 1 ? { bottom: 35 } : { top: 43 }),
                            }}
                          >
                            <header>
                              <i />
                              <b>{name}</b>
                              <em>{ongoing ? "Waiting" : "Resolved"}</em>
                            </header>
                            {question}
                            <div>
                              <span>
                                <small>Asked</small>
                                {clockTime(start)}
                              </span>
                              <span>
                                <small>{ongoing ? "Waiting" : "Waited"}</small>
                                {label}
                              </span>
                              {!ongoing && (
                                <span>
                                  <small>Answered</small>
                                  {clockTime(end)}
                                </span>
                              )}
                            </div>
                            {ongoing && (
                              <footer>
                                <button onClick={close}>Later</button>
                                <button
                                  onClick={() => {
                                    store({
                                      ...answers,
                                      [i]: Math.round(time),
                                    });
                                    close();
                                  }}
                                >
                                  Approve
                                </button>
                              </footer>
                            )}
                          </div>
                        )}
                      </React.Fragment>
                    );
                  },
                )}
              </div>
              <small
                style={{
                  color: own.some((e) => e.ongoing) ? "#f10579" : undefined,
                }}
              >
                {minuteLabel(own.reduce((s, e) => s + e.minutes, 0))}
              </small>
            </article>
          );
        })}
      </section>
    </div>
  );
}
