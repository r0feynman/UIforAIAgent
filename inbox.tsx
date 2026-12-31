import React, { useState, useLayoutEffect, useRef, useEffect } from "react";
import { TaskDock } from "./tasks";
import { TreeTabs } from "./memory-tasks";
import { tasks } from "./task-data";
import { FileChips } from "./agent-runs";
const choices = [
  [
    [
      "Kafka",
      "A durable log – replay is built in",
      "Replays any day after a bad deploy",
      "Takes the bursts with room to spare",
      "One more cluster to run",
      "Overkill below a thousand events a minute",
    ],
    [
      "SQS",
      "Managed, nothing to operate",
      "No servers, pay per message",
      "Retries and dead letters built in",
      "No replay – a message is gone once read",
      "Ordering only in FIFO queues",
    ],
    [
      "Postgres queue",
      "Use the database you already have",
      "Nothing new to deploy",
      "Jobs and data in one transaction",
      "Won't keep up with the bursts",
      "Replay means writing it yourself",
    ],
  ],
  [["Illustration"], ["Setup checklist"], ["Sample data"]],
  [],
  [],
  [
    [
      "Keep it until March",
      "Clients move at their own pace",
      "No rushed migrations for the two clients",
      "Time to ship a migration guide",
      "Every fix lands in two versions",
      "Three more months of v1 tests",
    ],
    [
      "Drop it now",
      "One codebase from next week",
      "Half the surface to maintain",
      "The new auth applies everywhere",
      "Two clients have to move this week",
    ],
  ],
  [
    [
      "The small model",
      "With a weekly eval",
      "A tenth of the cost per ticket",
      "Fast enough to run on every ticket",
    ],
    ["The large model", "Better on long threads"],
  ],
  [],
  [["Bars"], ["Line"], ["Area"]],
];
const styles = [
  "Decision",
  "Pick one",
  "Approval",
  "Question",
  "Decision",
  "Decision",
  "Approval",
  "Pick one",
];
const briefs = [
  "Events arrive in bursts of up to 20k a minute. The service needs retries, and a way to replay a day of events after a bad deploy.",
  "New accounts land on an empty dashboard until their first sync finishes, about ten minutes.",
  "Drafted from this week's merged work and the two open questions. It goes out from your address.",
  "The post announces the client portal on Thursday. The draft is ready apart from its voice.",
  "Two clients still call v1, about 4% of traffic. Keeping it means every fix lands twice.",
];
const items = [0, 1, 2, 7, 5, 6, 10, 1].map((idx, i) => {
  const job = tasks[idx];
  return {
    id: i,
    job,
    type: styles[i],
    title: i < 5 ? job.request : job.decided[0],
    brief: briefs[i],
    age: ["4m", "18m", "42m", "1h", "3h", "Yesterday", "Yesterday", "2d"][i],
    time: [
      "4 minutes ago",
      "18 minutes ago",
      "42 minutes ago",
      "1 hour ago",
      "3 hours ago",
      "yesterday",
      "yesterday",
      "2 days ago",
    ][i],
    answer: [, , , , , "The small model", "Approved", "Bars"][i],
    options: choices[i],
    pick: i === 0 ? 0 : -1,
  };
});
const tones = [
  "Calm and factual",
  "Warm, a little playful",
  "Short, for developers",
];
function Answer({ r, go, reopen }) {
  const recent = r.age === "now",
    opt = r.options[r.pick < 0 ? 0 : r.pick];
  return (
    <>
      <div className="ibAnswer opBorder">
        <div>
          ✓  {r.answer}
          <span>{r.time}</span>
        </div>
        {r.id === 6 ? (
          <p>
            Branch　auth-refactor → main
            <br />
            Change　41 files, all checks green
          </p>
        ) : (
          <>
            <p>{r.id === 7 ? "One bar per day, easy to compare" : opt?.[1]}</p>
            {opt?.slice(2, 4).map((t) => (
              <div key={t}>＋  {t}</div>
            ))}
          </>
        )}
      </div>
      {!recent && (
        <div className="ibSince">
          Since then
          {(r.id === 6
            ? ["Merged into main", "Deployed to staging before the demo"]
            : r.id === 7
              ? [
                  "Usage page shipped with daily bars",
                  "Northwind's team opened it 31 times this week",
                ]
              : r.job.history
          ).map((s) => (
            <p key={s}>•  {s}</p>
          ))}
          <FileChips
            items={
              r.id === 7
                ? ["usage-page.png", "screens"]
                : r.job.files.slice(0, 1)
            }
            go={go}
          />
        </div>
      )}
      <button
        className="ibReopen opBorder"
        aria-label="Reopen"
        onClick={reopen}
      >
        ↩  Reopen
      </button>
    </>
  );
}
function ChoiceList({ r, pick, set }) {
  const variant = r.type === "Pick one";
  return (
    <div
      className={variant ? "ibVariants" : "ibChoices opBorder"}
      role="radiogroup"
      aria-label={variant ? "Variants" : "Options"}
    >
      {r.options.map(([title, desc, ...lines], i) => {
        const rec = !r.id && !i;
        return (
          <button
            key={title}
            role="radio"
            aria-checked={pick === i}
            tabIndex={(pick < 0 ? 0 : pick) === i ? 0 : -1}
            onKeyDown={(e) => {
              const n = r.options.length,
                j = {
                  Home: 0,
                  End: n - 1,
                  ArrowDown: (i + 1) % n,
                  ArrowRight: (i + 1) % n,
                  ArrowUp: (i + n - 1) % n,
                  ArrowLeft: (i + n - 1) % n,
                }[e.key];
              if (j != null) {
                e.preventDefault();
                e.stopPropagation();
                set(j);
                e.currentTarget.parentElement.children[j].focus();
              }
            }}
            onClick={() => set(i)}
            aria-label={[
              i + 1,
              title,
              rec ? "Recommended" : "",
              desc,
              ...lines.map((s, k) => (k < 2 ? "+ Pro: " : "– Con: ") + s),
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {variant && (
              <svg viewBox="0 0 100 64" aria-hidden>
                {i === 0 ? (
                  <>
                    <rect x="40" y="12" width="20" height="17" rx="3" />
                    <path
                      d="M29 37h42M36 43h28M43 51h14"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                  </>
                ) : (
                  Array.from({ length: 6 }, (_, k) => (
                    <rect
                      key={k}
                      x={i === 1 ? 12 : 9 + k * 14}
                      y={
                        i === 1 ? 10 + k * 8 : 55 - [16, 26, 15, 30, 24, 36][k]
                      }
                      width={i === 1 ? 68 - k * 6 : 9}
                      height={i === 1 ? 4 : [16, 26, 15, 30, 24, 36][k]}
                      rx="2"
                    />
                  ))
                )}
              </svg>
            )}
            <b>{i + 1}</b>
            <div>
              {title}
              {rec && <small>Recommended</small>}
              {desc && <p>{desc}</p>}
              {pick === i &&
                lines.map((s, k) => (
                  <div key={k}>
                    {k < 2 ? "+" : "–"}  {s}
                  </div>
                ))}
            </div>
          </button>
        );
      })}
    </div>
  );
}
export function Inbox(props) {
  const start =
    items.slice(0, 5).find((r) => r.job.title === history.state?.task) ||
    items[0];
  const [pending, queue] = useState(items.slice(0, 5)),
    [done, archive] = useState(items.slice(5)),
    [historyTab, mode] = useState(0),
    [r, read] = useState(start),
    [unread, mark] = useState([1, 2]);
  const [tabs, setTabs] = useState([
      start.job.title,
      "ingest-design.md",
      "load-test-results.csv",
    ]),
    [tab, setTab] = useState(0),
    [open, show] = useState(true);
  const [pick, set] = useState(start.pick),
    [value, type] = useState(""),
    [sent, confirm] = useState(null),
    [notice, tell] = useState("");
  const title = useRef(null),
    input = useRef(null),
    restore = useRef(null),
    focus = useRef(false);
  const list = historyTab ? done : pending,
    answer = r?.type === "Question",
    approval = r?.type === "Approval";
  function choose(x, move = false) {
    read(x);
    type("");
    set(x?.pick ?? -1);
    focus.current = move;
    if (x) {
      setTabs([
        x.job.title,
        ...tabs.filter((t) => t !== r?.job.title && t !== x.job.title),
      ]);
      setTab(0);
    }
  }
  function switchTab(j) {
    mode(j);
    choose((j ? done : pending)[0]);
  }
  useLayoutEffect(() => {
    if (focus.current) {
      title.current?.focus();
      focus.current = false;
    }
  }, [r, sent]);
  useEffect(() => {
    if (!unread.includes(r?.id)) return;
    const t = setTimeout(() => mark((v) => v.filter((k) => k !== r.id)), 700);
    return () => clearTimeout(t);
  }, [r]);
  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => tell(""), 2700);
    return () => clearTimeout(t);
  }, [notice]);
  function send(response = "") {
    if (sent || historyTab) return;
    const chosen = response || r.options[pick]?.[0] || "";
    const text = [
      chosen,
      value.trim() && (chosen ? "“" + value.trim() + "”" : value.trim()),
    ]
      .filter(Boolean)
      .join(" – ");
    if (!text) {
      input.current?.focus();
      return;
    }
    confirm({ ...r, pick, answer: text, age: "now", time: "just now" });
    focus.current = true;
    tell("Sent. " + (pending.length - 1) + " left.");
  }
  function advance(now) {
    const rest = pending.filter((x) => x.id !== now.id);
    queue(rest);
    archive([now, ...done]);
    confirm(null);
    if (!historyTab && r.id === now.id)
      choose(rest[pending.indexOf(r)] || rest.at(-1), true);
  }
  useEffect(() => {
    if (!sent) return;
    const t = setTimeout(() => advance(sent), 1120);
    return () => clearTimeout(t);
  }, [sent]);
  function later() {
    const rest = pending.filter((x) => x !== r);
    queue([...rest, r]);
    choose(rest[pending.indexOf(r)] || rest[0] || r, true);
    tell("Moved to the end of the list");
  }
  function reopen() {
    const next = { ...items[r.id], answer: null, pick: -1 };
    archive(done.filter((x) => x !== r));
    queue([next, ...pending]);
    mode(0);
    choose(next, true);
    tell("Reopened. " + (pending.length + 1) + " open.");
  }
  function go(file) {
    let i = tabs.indexOf(file);
    if (i < 0) {
      i = tabs.length;
      setTabs([...tabs, file]);
    }
    setTab(i);
    show(true);
  }
  function key(e) {
    if (
      !r ||
      sent ||
      historyTab ||
      e.target.closest("textarea,input,[role=tab]")
    )
      return;
    if (/^[123]$/.test(e.key) && +e.key <= r.options.length) {
      e.preventDefault();
      set(+e.key - 1);
    }
    if (e.key === "Enter" && !e.target.closest("button:not([role=radio])")) {
      e.preventDefault();
      send(approval ? "Approved" : "");
    }
  }
  const task = r && {
    ...r.job,
    status: r.job.request ? "Waiting on you" : r.job.age ? "Running" : "Done",
    files: r.job.files.map((f) => (f === "usage-page.png" ? "screens" : f)),
    decided: r.id === 1 ? r.job.decided : null,
  };
  return (
    <>
      {!open && (
        <button
          ref={restore}
          className="arReopen"
          aria-label="Open task"
          onClick={() => show(true)}
        >
          <props.G n={22} z={14} />
        </button>
      )}
      <section className="treeMain opMain ibMain" onKeyDown={key}>
        <header>
          Inbox<span>{pending.length}</span>
          <TreeTabs names={["Open", "Done"]} idx={historyTab} set={switchTab} />
        </header>
        <div className="ibList" role="listbox" aria-label="Inbox">
          {list.map((x, i) => (
            <div
              key={x.id}
              role="option"
              tabIndex={r === x ? 0 : -1}
              aria-selected={r === x}
              aria-label={
                x.type +
                ": " +
                x.title +
                ". " +
                x.job.title +
                ", " +
                (historyTab ? "answered " : "") +
                x.time +
                (unread.includes(x.id) ? ", unread" : "")
              }
              onClick={() => !sent && choose(x)}
              onKeyDown={(e) => {
                const j = {
                  ArrowDown: Math.min(i + 1, list.length - 1),
                  ArrowUp: Math.max(i - 1, 0),
                  Home: 0,
                  End: list.length - 1,
                }[e.key];
                if (j != null && !sent) {
                  e.preventDefault();
                  choose(list[j]);
                  e.currentTarget.parentElement.children[j].focus();
                }
              }}
            >
              <i>{historyTab ? "✓" : ["⚶", "⊞", "☑", "?", "⚶"][x.id] || "◇"}</i>
              <div>
                {x.title}
                <p>
                  {x.job.title}  ·  {x.age}
                </p>
              </div>
              {unread.includes(x.id) && <b />}
            </div>
          ))}
        </div>
        {r ? (
          <div className="ibBody">
            <div className="ibContent" data-type={r.type}>
              <div className="ibBy">
                {historyTab ? "✓" : "◇"}  {r.job.title}  · {" "}
                {historyTab ? "Done" : r.time}
              </div>
              <h2 ref={title} tabIndex={-1}>
                {r.title}
              </h2>
              {sent ? (
                <div className="ibAnswer opBorder">
                  Sent – it'll take it from here<p>{sent.answer}</p>
                </div>
              ) : (
                <>
                  {r.brief && <p>{r.brief}</p>}
                  {historyTab ? (
                    <Answer r={r} go={go} reopen={reopen} />
                  ) : (
                    <>
                      {!!r.options.length && (
                        <ChoiceList r={r} pick={pick} set={set} />
                      )}
                      {approval && (
                        <dl className="opBorder">
                          {(r.id === 2
                            ? [
                                ["To", "Dana Reyes, Northwind"],
                                [
                                  "Subject",
                                  "Week 45: ingest is live, dashboard in review",
                                ],
                                [
                                  "Body",
                                  "Ingest runs on staging and took Tuesday's spike without losing an event…",
                                ],
                              ]
                            : [
                                ["Branch", "auth-refactor → main"],
                                ["Change", "41 files, all checks green"],
                              ]
                          ).map(([k, v]) => (
                            <React.Fragment key={k}>
                              <dt>{k}</dt>
                              <dd>{v}</dd>
                            </React.Fragment>
                          ))}
                        </dl>
                      )}
                      {answer && (
                        <>
                          <textarea
                            ref={input}
                            aria-label="Your answer"
                            placeholder="Your answer…"
                            value={value}
                            onChange={(e) => type(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Escape") {
                                e.preventDefault();
                                title.current.focus();
                              }
                              if (e.key === "Enter" && !e.shiftKey) {
                                e.preventDefault();
                                send();
                              }
                            }}
                          />
                          <div className="ibTones">
                            {tones.map((s) => (
                              <button
                                key={s}
                                aria-pressed={value === s}
                                onClick={() => {
                                  type(s);
                                  input.current.focus();
                                }}
                              >
                                {s}
                              </button>
                            ))}
                          </div>
                        </>
                      )}
                      <div className="ibActions">
                        {!answer && (
                          <input
                            ref={input}
                            aria-label="Tell it something else"
                            placeholder="Or tell it something else…"
                            value={value}
                            onChange={(e) => type(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Escape") {
                                e.preventDefault();
                                title.current.focus();
                              }
                              if (e.key === "Enter")
                                send(approval ? "Approved" : "");
                            }}
                          />
                        )}
                        <button onClick={later}>Later</button>
                        {approval ? (
                          <>
                            <button onClick={() => send("Declined")}>
                              Decline
                            </button>
                            <button onClick={() => send("Approved")}>
                              Approve
                            </button>
                          </>
                        ) : (
                          <button
                            aria-disabled={!value.trim() && pick < 0}
                            onClick={() => send()}
                          >
                            Send
                          </button>
                        )}
                      </div>
                    </>
                  )}
                </>
              )}
            </div>
          </div>
        ) : (
          <div className="treeEmpty">Nothing open</div>
        )}
        {notice && (
          <div role="status" className="treeUndo">
            {notice}
          </div>
        )}
      </section>
      {task && (
        <TaskDock
          {...props}
          {...{ task, tabs, setTabs, tab, setTab, open, show, restore }}
          inbox={() => {
            mode(1);
            choose(done.find((x) => x.id === 7));
          }}
        />
      )}
    </>
  );
}
