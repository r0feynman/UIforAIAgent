import React, {
  useState as state,
  useRef,
  useEffect,
  useLayoutEffect,
} from "react";
const visit = (detail) =>
  window.dispatchEvent(new CustomEvent("gallery:navigate", { detail }));
const taskTitle = "Prepare the Q3 board update";
const taskFiles = ["board-memo-q3.md", "q3-revenue.csv", "churn-chart.png"];
const threadFiles = [
  "deploy.yaml",
  "load-test-results.csv",
  "ingest-design.md",
];
const question = "Which queue should the ingest service use?";
const queues = [
  ["Kafka", "A durable log – a day of events to replay after a bad deploy"],
  ["SQS", "Managed, nothing to run – but no replay"],
  [
    "Postgres queue",
    "The database you already have – won't keep up with the bursts",
  ],
  ["NATS JetStream", "Light, with replay – a smaller community"],
];
const localTime = (offset = 0) =>
  new Date(Date.now() - offset * 60000).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
function useTimer(limit, initial = 0) {
  const [t, T] = state(initial);
  useEffect(() => {
    if (t >= limit) return;
    const handle = setInterval(
      () => T((n) => Math.min(limit, Math.round((n + 0.1) * 10) / 10)),
      100,
    );
    return () => clearInterval(handle);
  }, [limit, t >= limit]);
  return [t, T];
}
export const files = {
  "load-test-results.csv": [
    ["Events / min", "p50", "p95", "p99", "Errors", "Retries", "CPU", "Memory"],
    ["5,000", "21 ms", "38 ms", "61 ms", "0", "0", "18%", "1.1 GB"],
    ["10,000", "27 ms", "52 ms", "88 ms", "0", "3", "31%", "1.4 GB"],
    ["20,000", "41 ms", "96 ms", "180 ms", "0.02%", "41", "58%", "2.0 GB"],
    ["30,000", "160 ms", "410 ms", "1,240 ms", "1.8%", "1,912", "94%", "3.6 GB"],
  ],
  "q3-revenue.csv": [
    ["Month", "Revenue", "Churn"],
    ["July", "1,380,000", "1.9%"],
    ["August", "1,420,000", "1.8%"],
    ["September", "1,510,000", "1.7%"],
  ],
  "board-memo-q3.md": (
    <>
      <h1>Board memo – Q3 2026</h1>
      <p>
        Revenue grew 21% in Q3 to $4.31M. Six new enterprise customers helped
        drive growth. Churn fell to 1.8%.
      </p>
      <p>
        The structure follows the Q2 memo: revenue, retention, pipeline, then
        the ask.
      </p>
      <ul>
        <li>Revenue: $4.31M, up 21%</li>
        <li>Churn: 1.8%, down from 2.1%</li>
        <li>Ask: raise the Q4 target by 5%</li>
      </ul>
    </>
  ),
  "ingest-design.md": (
    <>
      <h1>Ingest pipeline</h1>
      <p>
        The service takes events in, checks them against the schema and hands
        them to the pipeline.
      </p>
      <ul>
        <li>Bursts up to 20k events a minute</li>
        <li>Retries with backoff, then a dead letter</li>
        <li>A day of events kept for replays</li>
      </ul>
    </>
  ),
  "deploy.yaml": (
    <pre>
      name: ingest{"\n"}environment: staging{"\n"}replicas: 3{"\n"}queue:
      pending
    </pre>
  ),
};
const jobs = [
  [
    "Client dashboard",
    "Drawing the empty states",
    1,
    3,
    ["Usage page", "Empty state", "Alerts page"],
  ],
  [
    "API migration",
    "Moving our own apps",
    1,
    4,
    ["Publish API", "Migrate apps", "Test integrations", "Remove old API"],
  ],
  [
    "Ingest pipeline",
    "Picking a queue",
    2,
    4,
    [
      "Draft the event schema",
      "Load test at 20k a minute",
      "Pick a queue",
      "Deploy to staging",
    ],
  ],
];
export function FileChips({ items, go }) {
  return (
    <div className="arFiles">
      {items.map((s) => (
        <button key={s} aria-label={s} onClick={() => go(s)}>
          <i
            style={{
              color: s.endsWith("csv")
                ? "#34b680"
                : s.endsWith("md")
                  ? "#49f"
                  : "#fa7",
            }}
          >
            ▣
          </i>
          {s}
        </button>
      ))}
    </div>
  );
}
function TaskInfo({ job }) {
  const [title, sub, n, total, list] = job;
  return (
    <section className="arTask">
      <h3>{title}</h3>
      <p>
        {title === "Client dashboard"
          ? "A usage dashboard Northwind's team opens every morning."
          : sub}
      </p>
      <dl>
        <dt>Status</dt>
        <dd>
          {sub}　{n}/{total}
        </dd>
        <dt>Project</dt>
        <dd>Northwind</dd>
        <dt>Started</dt>
        <dd>Tue, Oct 28</dd>
      </dl>
      <h4>Steps</h4>
      {list.map((s, j) => (
        <p key={s}>
          {j < n ? "✓" : j === n ? "◔" : "○"}　{s}
        </p>
      ))}
      {title === "Client dashboard" && (
        <>
          <h4>What happened so far</h4>
          <p>Drew three empty states for you to pick from</p>
          <p>Usage page shipped with daily bars</p>
          <p>Northwind opened it 31 times this week</p>
          <h4>Decided</h4>Which chart for the usage page?　Bars
        </>
      )}
      <button onClick={() => visit(219)}>Show in Tasks</button>
    </section>
  );
}
export function AgentRuns({
  id,
  Composer,
  ToolEditor,
  ToolStart,
  ResizeHandle,
  G,
}) {
  const thread = id === 220,
    detail = id === 214,
    docs = thread ? threadFiles : taskFiles,
    name = thread ? "artifacts" : detail ? "step" : "run details";
  const [open, Open] = state(!thread),
    [width, W] = state(thread ? 420 : 360),
    [tabs, Tabs] = state(
      thread ? [] : detail ? ["Write migration 0042"] : ["Needs your input"],
    ),
    [tab, Tab] = state(0),
    [queries, Q] = state({}),
    [selected, Select] = state(3);
  const [clock, Tick] = useTimer(id === 215 ? 6.6 : 0),
    [status, Status] = state("running"),
    [decision, Decision] = state(""),
    [restart, Restart] = state(0);
  const waiting = clock >= 6.6 && !decision && status === "running";
  useEffect(() => {
    if (status !== "retrying") return;
    const handle = setTimeout(() => Status("running"), 1100);
    return () => clearTimeout(handle);
  }, [status]);
  const refs = useRef([]),
    reopen = useRef(null),
    focus = useRef(false);
  function go(s) {
    let n = tabs.indexOf(s);
    if (detail) {
      Tabs([s]);
      Tab(0);
    } else if (s === "New tab" || n < 0) {
      Tab(tabs.length);
      Tabs([...tabs, s]);
    } else Tab(n);
    Open(true);
  }
  function close() {
    Open(false);
  }
  function remove(j) {
    if (tabs.length === 1) {
      focus.current = true;
      Tabs([]);
      Tab(0);
      close();
      if (detail) Select(-1);
    } else {
      Tab(Math.max(0, tab - (j <= tab ? 1 : 0)));
      Tabs(tabs.filter((_, k) => k !== j));
    }
  }
  function nav(e, j) {
    let n = {
      Home: 0,
      End: tabs.length - 1,
      ArrowLeft: (j + tabs.length - 1) % tabs.length,
      ArrowRight: (j + 1) % tabs.length,
    }[e.key];
    if (n != null) {
      e.preventDefault();
      Tab(n);
      refs.current[n]?.focus();
    }
    if (e.key === "Delete") remove(j);
  }
  useLayoutEffect(() => {
    if (focus.current) {
      (tabs.length ? refs.current[tab] : reopen.current)?.focus();
      focus.current = false;
    }
  }, [tabs, tab]);
  function decide(value) {
    Decision(value);
    Status(value === "yes" ? "finishing" : "denied");
  }
  useEffect(() => {
    if (status === "finishing") {
      const t = setTimeout(() => Status("done"), 2300);
      return () => clearTimeout(t);
    }
  }, [status]);
  useEffect(() => {
    if (status === "retrying") Decision("");
  }, [status]);
  function rerun() {
    Status("running");
    Decision("");
    Tick(0);
    Restart((n) => n + 1);
  }
  const [time, Time] = useTimer(detail ? 60 : 0, detail ? 41.25 : 0);
  function selectStep(j) {
    Select(j);
    go(j < 0 ? "Step" : steps[j][0]);
  }
  return (
    <>
      {thread ? (
        <Thread {...{ go, Composer, open }} />
      ) : detail ? (
        <Trace {...{ time, Time, selected, selectStep }} />
      ) : (
        <Board
          {...{ clock, Tick, status, Status, waiting, rerun, restart, go }}
        />
      )}
      {!open && (
        <button
          ref={reopen}
          className="arReopen"
          aria-label={"Open " + name}
          onClick={() =>
            tabs.length ? Open(true) : go(detail ? "Step" : "New tab")
          }
        >
          <G n={22} z={14} />
        </button>
      )}
      <div
        className="cwDock wtDock"
        data-open={open}
        style={{
          gridTemplateColumns: (open ? (width * 1300) / 1440 - 4 : 0) + "px",
        }}
      >
        <aside
          className="wtPanel"
          inert={!open}
          style={{ width: (width * 1300) / 1440 - 4 }}
        >
          <ResizeHandle
            label={name}
            size={width}
            set={W}
            workspace
            side={-1}
            home={thread ? 420 : 360}
            lo={300}
            hi={thread ? 640 : detail ? 520 : 480}
          />
          <div className="wtHead">
            <div
              className="wtStrip"
              role="tablist"
              aria-label={name[0].toUpperCase() + name.slice(1)}
            >
              {tabs.map((s, j) => (
                <div
                  className="wtSlot"
                  key={j}
                  style={{
                    width: s === "New tab" ? 103 : s === "Step" ? 83 : 142,
                  }}
                >
                  <button
                    role="tab"
                    aria-label={s}
                    ref={(el) => (refs.current[j] = el)}
                    aria-selected={j === tab}
                    tabIndex={j === tab ? 0 : -1}
                    onClick={() => Tab(j)}
                    onKeyDown={(e) => nav(e, j)}
                  >
                    <G n={14} z={12} />
                    <span>
                      {s}
                      {s === "Needs your input" && waiting ? " 1" : ""}
                    </span>
                  </button>
                  <button
                    aria-label={"Close " + s}
                    tabIndex={-1}
                    onClick={() => remove(j)}
                  >
                    <G n={17} z={9} />
                  </button>
                </div>
              ))}
            </div>
            {!detail && (
              <button
                aria-label="New tab"
                onClick={() => {
                  focus.current = true;
                  go("New tab");
                }}
              >
                <G n={3} z={14} />
              </button>
            )}
            <span style={{ flex: 1 }} />
            <button aria-label={"Close " + name} onClick={close}>
              <G n={22} z={14} />
            </button>
          </div>
          {tabs.map((s, j) => {
            let job = jobs.find((a) => a[0] === s);
            return (
              <div
                className="wtBody"
                role="tabpanel"
                aria-label={s}
                key={s + j}
                style={{ display: j === tab ? "block" : "none" }}
              >
                {detail ? (
                  <StepInfo {...{ time, selected }} />
                ) : s === "Needs your input" ? (
                  <Approval {...{ decision, waiting, decide, go }} />
                ) : job ? (
                  <TaskInfo job={job} />
                ) : s === "New tab" ? (
                  <ToolStart
                    item={{
                      query: queries[j] || "",
                      suggestions: docs.map((s) => [
                        "",
                        s,
                        thread ? "Ingest pipeline" : taskTitle,
                      ]),
                    }}
                    change={(v) =>
                      v.type == null
                        ? Q({ ...queries, [j]: v.query })
                        : go(docs[v.type])
                    }
                  />
                ) : (
                  <>
                    <div className="wtFile">
                      <i>
                        <G n={14} z={13} />
                      </i>
                      <div>
                        {s}
                        <small>
                          {thread ? "Today · Updated just now" : taskTitle}
                        </small>
                      </div>
                    </div>
                    {s.endsWith("png") ? (
                      <svg viewBox="0 0 300 160">
                        <path
                          d="M20 25L90 38L140 34L200 58L260 94"
                          fill="none"
                          stroke="#1488fe"
                          strokeWidth="3"
                        />
                        <text x="20" y="130">
                          Churn · 2.1% → 1.8%
                        </text>
                      </svg>
                    ) : (
                      <ToolEditor
                        flat
                        current={j === tab}
                        item={{
                          title: s,
                          type: Array.isArray(files[s]) ? 3 : 1,
                          rows: Array.isArray(files[s]) ? files[s] : undefined,
                          content: Array.isArray(files[s])
                            ? undefined
                            : files[s],
                        }}
                      />
                    )}
                  </>
                )}
              </div>
            );
          })}
        </aside>
      </div>
    </>
  );
}
const toolLists = [
  [
    ["Read the Northwind brief", "0.8s"],
    ["Looked through the open tasks", "1.4s"],
    ["Read last week's thread", "2.1s"],
  ],
  [
    ["Read load-test-results.csv", "0.6s"],
    ["Compared it with last week's run", "1.1s"],
  ],
  [
    ["Read ingest-design.md", "1.2s"],
    ["Checked the staging cluster", "2.6s"],
    ["Compared Kafka, SQS and a Postgres queue", "4.2s"],
  ],
];
function Agent({ i, running = false }) {
  const [open, O] = state(false),
    [at] = state(() => localTime([230, 70, 0][i] || 0));
  return (
    <>
      <div className="arBy">
        <i>⁙</i> Orchestrator <small>{at}</small>
      </div>
      {i < 3 && (
        <>
          <button
            className="arTools"
            aria-label={
              running
                ? "Running 3 tools in parallel"
                : "Ran " +
                  toolLists[i].length +
                  " tools · " +
                  toolLists[i].at(-1)[1]
            }
            aria-expanded={open}
            onClick={() => O(!open)}
          >
            <b aria-hidden>{running ? "◌" : "✓"}</b>
            {running
              ? "Running 3 tools in parallel"
              : "Ran " +
                toolLists[i].length +
                " tools · " +
                toolLists[i].at(-1)[1]}
            <i aria-hidden>{open ? "⌃" : "⌄"}</i>
          </button>
          {open &&
            toolLists[i].map(([s, t]) => (
              <div key={s} className="arToolLine">
                {s}
                <small>{t}</small>
              </div>
            ))}
        </>
      )}
    </>
  );
}
function Thread({ go, Composer, open }) {
  const [time, Time] = useTimer(9.6),
    [text, T] = state(""),
    [messages, M] = state([]),
    [later, L] = state(false),
    [choice, C] = state(""),
    [responding, Respond] = state(false),
    [custom, V] = state(""),
    [pick, P] = state(0),
    [stop, S] = state(false);
  const firstChoice = useRef(null),
    log = useRef(null),
    has = time >= 8.8 && !stop,
    decide = has && !choice && !later;
  useLayoutEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [
    time >= 1.1,
    time >= 2,
    time >= 6.2,
    time >= 7.7,
    decide,
    choice,
    messages,
    open,
  ]);
  useEffect(() => {
    if (!responding) return;
    const t = setTimeout(() => Respond(false), 1450);
    return () => clearTimeout(t);
  }, [responding]);
  function answer(v) {
    if (v.trim()) {
      C(v);
      Respond(true);
    }
  }
  function send() {
    if (text.trim()) {
      M([...messages, text]);
      T("");
    }
  }
  const job = (i) => {
    const [s, sub, n, total] = jobs[i];
    return (
      <div className="arJob">
        <i>◔</i>
        <div>
          {s}
          <small>{sub}</small>
        </div>
        <small>
          {n}/{total}
        </small>
        <button
          aria-label={
            "Open " +
            s +
            " in Tasks – " +
            sub +
            ", " +
            n +
            " of " +
            total +
            " steps"
          }
          onClick={() => go(s)}
        >
          Open
        </button>
      </div>
    );
  };
  return (
    <main className="cwMain arThread">
      {!open && (
        <div className="arThreadTop">
          <button
            aria-label="9 tasks running – open Tasks"
            onClick={() => visit(219)}
          >
            <i />9 running
          </button>
          ·
          <button
            aria-label={
              (choice ? 4 : 5) +
              " questions waiting – " +
              (has && !choice ? "show the decision" : "open Inbox")
            }
            onClick={() => {
              if (has && !choice) {
                L(false);
                requestAnimationFrame(() => firstChoice.current?.focus());
              } else visit(244);
            }}
          >
            <i />
            {choice ? 4 : 5} need you
          </button>
        </div>
      )}
      <div className="cwThread" role="log" aria-label="Conversation" ref={log}>
        <div>
          <div className="cwMine">
            Morning. Northwind first this week – the ingest pipeline, the client
            dashboard and the weekly update. Keep the API migration moving on
            the side.
          </div>
          <Agent i={0} />
          <p>
            On it. I split it into four tasks and started them side by side –
            you'll only hear from me when something needs a decision.
          </p>
          {job(0)}
          {job(1)}
          <div className="cwMine">How did the ingest load test go?</div>
          <Agent i={1} />
          <p>
            It passed at 20k events a minute: p95 stayed under 100 ms and errors
            at 0.02%. Past 30k it starts to fall behind – well above Northwind's
            bursts.
          </p>
          <FileChips items={threadFiles.slice(1)} go={go} />
          {time >= 1.1 && (
            <div className="cwMine">
              Good. Get ingest onto staging today – and tell me what you need
              from me.
            </div>
          )}
          {time >= 2 && <Agent i={2} running={time < 6.2 && !stop} />}
          {time >= 6.2 && !stop && (
            <>
              <p>
                Staging is ready and the load test holds. One thing I can't
                decide for you: which queue the service runs on. Kafka keeps a
                day of events to replay after a bad deploy. SQS is less to run
                but can't replay. I'd pick Kafka.
              </p>
              {job(2)}
              <button
                className="arAsked"
                onClick={() => {
                  L(false);
                  log.current.scrollTop = log.current.scrollHeight;
                }}
              >
                Asked: {question} · {choice ? "answered below" : "waiting"}
              </button>
              {time >= 7.7 && (
                <>
                  <p>
                    Once you've picked, I'll deploy to staging and run the smoke
                    test. The deploy plan is ready:
                  </p>
                  <FileChips items={[threadFiles[0], threadFiles[2]]} go={go} />
                </>
              )}
            </>
          )}
          {choice && (
            <>
              <div className="cwMine">{choice}</div>
              <Agent i={3} />
              <p>
                Going with {choice} – deploying to staging now. I'll run the
                smoke test and tell you here when it's green.
              </p>
            </>
          )}
          {messages.map((s, j) => (
            <React.Fragment key={j}>
              <div className="cwMine">{s}</div>
              <Agent i={3} />
              <p>
                I'll check the latest project updates for “{s}” and report back
                here.
              </p>
            </React.Fragment>
          ))}
        </div>
      </div>
      {decide && (
        <section className="arDecision">
          <div>
            <b>Needs you</b> Ingest pipeline
            <button onClick={() => L(true)}>Later</button>
          </div>
          <strong>{question}</strong>
          <div
            role="listbox"
            tabIndex={0}
            onKeyDown={(e) => {
              let k = {
                ArrowDown: (pick + 1) % 4,
                ArrowUp: (pick + 3) % 4,
                Home: 0,
                End: 3,
              }[e.key];
              if (k != null) {
                e.preventDefault();
                P(k);
              }
              if (e.key === "Enter") answer(queues[pick][0]);
              if (/^[1-4]$/.test(e.key)) answer(queues[+e.key - 1][0]);
              if (e.key === "Escape") L(true);
            }}
          >
            {queues.map(([s, t], j) => (
              <button
                key={s}
                role="option"
                ref={j === 0 ? firstChoice : null}
                aria-selected={j === pick}
                tabIndex={-1}
                onClick={() => answer(s)}
              >
                <span>{j + 1}</span>
                <div>
                  <label>{s}</label>
                  <small>{t}</small>
                </div>
                {!j && <em>Recommended</em>}
              </button>
            ))}
          </div>
          <div>
            <span>5</span>
            <input
              aria-label={"Your own answer: " + question}
              placeholder="Something else…"
              value={custom}
              onChange={(e) => V(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") answer(custom);
              }}
            />
            {custom && <button onClick={() => answer(custom)}>Send</button>}
          </div>
        </section>
      )}
      <div className="cwReply">
        {(responding || (time >= 1.65 && time < 9.6 && !stop)) && (
          <button
            className="arStop"
            onClick={() => (responding ? Respond(false) : S(true))}
          >
            Stop
          </button>
        )}
        <Composer {...{ text, T, send }} screen={220} />
      </div>
    </main>
  );
}
const steps = [
  [
    "Plan the migration",
    0,
    3.2,
    0,
    "Split the users table into accounts and profiles on Postgres 17. Nothing may be lost, and the app has to keep working during the move.",
    "1. Read the schema and the last migrations\n2. Write migration 0042_split_users\n3. Open a pull request and let Reviewer check it\n4. Dry run on staging, post the result",
  ],
  [
    "Read the schema",
    3.2,
    1.4,
    1,
    "GET db/schema.sql",
    "users: 31 columns · 48,210 rows · 6 indexes",
  ],
  ["Read 14 migrations", 4.6, 3.2, 1, "GET db/migrations", "14 migrations"],
  [
    "Write migration 0042",
    7.8,
    6.3,
    0,
    "Write 0042_split_users with an up and a down step. Copy in batches of 5,000 and keep a view named users for old reads.",
    "CREATE TABLE accounts (…);\nCREATE TABLE profiles (…);\nINSERT INTO accounts SELECT … LIMIT 5000;\nCREATE VIEW users AS SELECT … ;",
  ],
  [
    "Open pull request #491",
    14.1,
    0.9,
    1,
    "0042_split_users",
    "Pull request #491 opened",
  ],
  [
    "Reviewer checks the diff",
    15,
    7.4,
    2,
    "Review pull request #491",
    "Check the missing index before deploying.",
  ],
  [
    "Run the test suite",
    15.8,
    5.2,
    1,
    "Test pull request #491",
    "All tests passed",
  ],
  [
    "Write the review",
    20.8,
    1.6,
    0,
    "Summarize the test results",
    "Tests passed. Add an index on profiles.",
  ],
  [
    "Dry run on staging",
    22.4,
    1.6,
    3,
    "BEGIN; RUN 0042 ON staging; ROLLBACK;",
    "Lock timeout – another job held users for 30s",
  ],
  [
    "Dry run on staging · retry",
    24,
    9.6,
    3,
    "Retry on staging",
    "48,210 rows copied",
  ],
  [
    "Add the missing index",
    33.6,
    2.5,
    0,
    "Check profiles",
    "Added index to profiles",
  ],
  [
    "Update pull request #491",
    36.1,
    0.9,
    1,
    "Commit index",
    "Pull request updated",
  ],
  ["Run the test suite again", 37, 5.4, 1, "Run tests", "Tests passed"],
  [
    "Guard checks the data rules",
    37.4,
    7.4,
    2,
    "Check logs and access",
    "No issues",
  ],
  [
    "Scan the logs for personal data",
    37.8,
    3.4,
    3,
    "Scan logs",
    "No personal data found",
  ],
  [
    "Check the access rules",
    41.2,
    3.2,
    0,
    "Verify grants",
    "Permissions unchanged",
  ],
  ["Dry run on staging · final", 44.8, 8.4, 3, "Run 0042 on staging", "OK"],
  [
    "Compare row counts",
    53.2,
    1.4,
    3,
    "Compare accounts and profiles",
    "48,210 rows in each",
  ],
  [
    "Write the summary",
    54.6,
    3.3,
    0,
    "Summarize the migration",
    "All checks passed",
  ],
  ["Post the result", 57.9, 0.9, 4, "Share the staging result", "Posted"],
  ["Ask Alex to approve", 58.8, 0.8, 4, "Ask for approval", "Waiting for Alex"],
];
const kinds = [
  "Thinking",
  "Tool call, GitHub",
  "Sub-agent",
  "Tool call, Postgres",
  "Tool call, Slack",
];
const colors = ["#ab51ff", "#49bcfa", "#999", "#fe5238"];
function badge(k) {
  return (
    <i
      className="arBadge"
      style={{
        color: ["#a13dfa", "#193848", "#3486ff", "#31698b", "#e08c28"][k],
      }}
    >
      {["✺", "◉", "⁙", "▣", "✥"][k]}
    </i>
  );
}
const spanTime = (n) => (n < 10 ? n.toFixed(1) : n.toFixed(0)) + "s";
function Trace({ time, Time, selected, selectStep }) {
  const done = time === 60,
    items = steps.filter((s) => s[1] <= time),
    [started, Start] = state(() => new Date(Date.now() - 42000)),
    [notice, Note] = state("");
  const ratio = time / 60;
  useEffect(() => {
    let t = setTimeout(() => Note(""), 1600);
    return () => clearTimeout(t);
  }, [notice]);
  function toggle() {
    if (done) {
      Time(0);
      Start(new Date());
      selectStep(-1);
      Note("Run started again");
    } else {
      Time(60);
      Note("Stopping the run");
    }
  }
  return (
    <main className="cwMain arTrace">
      <header>
        {badge(2)}
        <div>
          Migrate users table
          <small>
            Builder · Opus 5.5 · started{" "}
            {started.toLocaleTimeString("en-GB", {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </small>
        </div>
        <b className={done ? "arDone" : ""}>{done ? "Done" : "Running"}</b>
        <button aria-label={done ? "Rerun" : "Stop"} onClick={toggle}>
          <span aria-hidden>{done ? "↻" : "▢"}</span>
          {done ? "Rerun" : "Stop"}
        </button>
      </header>
      <div className="arNumbers">
        {["Time", "Cost", "Tokens", "Steps"].map((s, j) => (
          <div key={s}>
            <small>{s}</small>
            {
              [
                done ? "1m 00s" : spanTime(time),
                "€" +
                  (time < 3.2
                    ? 0
                    : time < 42
                      ? (0.76 * time) / 42
                      : time < 45
                        ? 0.76
                        : time < 54
                          ? 0.86
                          : done
                            ? 1
                            : 0.91
                  ).toFixed(2),
                time < 3.2
                  ? "0"
                  : (time >= 41.2 && time < 44.8
                      ? 46.6
                      : time >= 44.8 && time < 54
                        ? 57.7
                        : 66.8 * ratio
                    ).toFixed(1) + "K",
                items.length > 8 ? (
                  <span style={{ color: "#fe4930" }}>
                    {items.length} · 1 failed
                  </span>
                ) : (
                  items.length
                ),
              ][j]
            }
          </div>
        ))}
      </div>
      <div className="arLegend">
        {["Thinking", "Tool call", "Sub-agent", "Failed"].map((s, j) => (
          <span key={s}>
            <i
              style={{
                background: colors[j] + "22",
                border: "1px solid " + colors[j] + "44",
              }}
            />
            {s}
          </span>
        ))}
      </div>
      <div className="arAxis">
        {["0s", "10s", "20s", "30s", "40s", "50s", "1m", "1m 10s"].map((s) => (
          <small key={s}>{s}</small>
        ))}
      </div>
      <div className="arChart">
        {items.map(([s, start, len, k], j) => {
          let active = time < start + len,
            failed = j === 8,
            child = [6, 7, 14, 15].includes(j),
            color = colors[failed ? 3 : k > 2 ? 1 : k],
            duration = Math.min(time - start, len);
          return (
            <button
              key={s}
              aria-label={
                s +
                " – " +
                kinds[k] +
                ", " +
                (failed ? "failed" : active ? "running" : spanTime(len))
              }
              aria-current={j === selected ? "step" : undefined}
              onClick={() => selectStep(j)}
            >
              <span style={{ paddingLeft: child ? 18 : 0 }}>
                {child && <i className="arBranch">└</i>}
                {badge(k)}
                {s}
              </span>
              <span>
                <i
                  style={{
                    marginLeft: (start / 70) * 100 + "%",
                    width: (duration / 70) * 100 + "%",
                    background: color + (active ? "42" : "1b"),
                    border:
                      "1px solid " + color + (selected === j ? "99" : "33"),
                  }}
                />
                <small style={{ color: failed ? "#f53" : undefined }}>
                  {failed ? "failed" : spanTime(duration)}
                </small>
              </span>
            </button>
          );
        })}
        {!done && (
          <div
            className="arPlayhead"
            style={{ left: "calc(254px + (100% - 262px) * " + time / 70 + ")" }}
          />
        )}
      </div>
      {notice && (
        <span className="arToast" role="status">
          {notice}
        </span>
      )}
    </main>
  );
}
function CopyBlock({ title, body }) {
  const [copied, C] = state(false);
  useEffect(() => {
    if (copied) {
      let t = setTimeout(() => C(false), 1200);
      return () => clearTimeout(t);
    }
  }, [copied]);
  return (
    <>
      <div className="arCopy">
        {title}
        <button
          aria-label={"Copy " + title.toLowerCase()}
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(body);
              C(true);
            } catch {}
          }}
        >
          {copied ? "✓ Copied" : "▧ Copy"}
        </button>
      </div>
      <pre>{body}</pre>
    </>
  );
}
function StepInfo({ time, selected }) {
  if (selected < 0)
    return (
      <div className="arNothing">
        <i>▤</i>
        <b>Nothing open</b>Pick a step to see what went in,
        <br />
        what came out and what it cost.
      </div>
    );
  const [s, start, len, k, input, output] = steps[selected],
    active = time < start + len,
    fail = selected === 8;
  return (
    <section className="arStep">
      <header>
        {badge(k)}
        <div>
          {s}
          <small>{kinds[k].replace(", ", " · ")}</small>
        </div>
        <b className={fail ? "arFail" : active ? "" : "arDone"}>
          {fail ? "Failed" : active ? "Running" : "Done"}
        </b>
      </header>
      <dl>
        <dt>Started</dt>
        <dd>+{spanTime(start)}</dd>
        <dt>{active ? "Running" : "Took"}</dt>
        <dd>{spanTime(Math.min(time - start, len))}</dd>
        {!k && (
          <>
            <dt>Tokens</dt>
            <dd>
              {selected === 3 ? "18,640 in · 2,104 out" : "4,210 in · 612 out"}
            </dd>
          </>
        )}
        {!fail && (
          <>
            <dt>Cost</dt>
            <dd>€{k ? "0.00" : selected === 3 ? "0.41" : "0.09"}</dd>
          </>
        )}
      </dl>
      {fail && (
        <>
          <small>Error</small>
          <p className="arFail">{output}</p>
        </>
      )}
      <CopyBlock title="Input" body={input} />
      {!fail && !active && <CopyBlock title="Output" body={output} />}
    </section>
  );
}
const outline = [
  [
    "Pull Q3 revenue and churn",
    "From Stripe, July to September",
    "stripe.query",
    1.9,
    ["Revenue by month, Q3", "Customer churn, Q3"],
  ],
  [
    "Read last quarter's board memo",
    "Keeps the structure the board knows",
    "search",
    2.3,
    ["Drive: “board memo Q2”", "Read the Q2 board memo"],
  ],
  [
    "Update the memo draft",
    "Revenue, churn and the Q4 outlook",
    "docs.write",
    2.4,
    ["Update revenue and churn", "Insert churn chart"],
  ],
  [
    "Send the draft to Maya",
    "Needs your approval first",
    "gmail.send",
    2.1,
    ["Board memo – Q3 2026"],
  ],
  [
    "Book a review with Maya",
    "30 minutes before the board meeting",
    "calendar.create",
    1.2,
    ["Board review"],
  ],
];
function RunMenu() {
  const [open, O] = state(false),
    [toast, N] = state(""),
    ref = useRef(null),
    btn = useRef(null);
  useEffect(() => {
    if (!open) return;
    ref.current.firstElementChild.focus();
    const away = (e) => {
      if (!ref.current?.contains(e.target) && !btn.current.contains(e.target))
        O(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);
  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => N(""), 1500);
      return () => clearTimeout(t);
    }
  }, [toast]);
  function close() {
    O(false);
    btn.current.focus();
  }
  function key(e, j) {
    let n = { ArrowDown: (j + 1) % 3, ArrowUp: (j + 2) % 3, Home: 0, End: 2 }[
      e.key
    ];
    if (n != null) {
      e.preventDefault();
      ref.current.children[n].focus();
    }
    if (e.key === "Escape" || e.key === "Tab") close();
  }
  return (
    <>
      <button
        ref={btn}
        aria-label="Run options"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => O(!open)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") O(true);
        }}
      >
        ···
      </button>
      {open && (
        <div className="arMenu" role="menu" ref={ref}>
          {["Copy run link", "Share", "View in Chat"].map((s, j) => (
            <button
              key={s}
              role="menuitem"
              onKeyDown={(e) => key(e, j)}
              onClick={() => {
                close();
                if (j === 2) visit(202);
                else
                  navigator.clipboard
                    .writeText(location.href)
                    .then(() => N("Link copied"))
                    .catch(() => {});
              }}
            >
              {s}
            </button>
          ))}
        </div>
      )}
      {toast && <span className="arToast">{toast}</span>}
    </>
  );
}
const pairs = [
  ["18", "21"],
  ["2M", "3M"],
  ["mostly", ""],
  ["", "six"],
  ["stayed flat at 2.", "fell to"],
  ["", ".8"],
  ["we expect", ""],
  ["to carry into", "supports raising the"],
  ["without changes to the plan", "target by 5%"],
];
function Draft() {
  const marks = useRef([]);
  const [decide, D] = state({}),
    [history, H] = state([]),
    [active, A] = state(-1);
  function amend(v, i = -1) {
    const next = { ...decide };
    pairs.forEach((_, j) => {
      if ((i === -1 || i === j) && !(j in next)) next[j] = v;
    });
    D(next);
    H([...history, decide]);
    if (i >= 0)
      requestAnimationFrame(() => marks.current.find(Boolean)?.focus());
    A(-1);
  }
  function undo() {
    D(history.at(-1) || {});
    H(history.slice(0, -1));
    requestAnimationFrame(() => marks.current.find(Boolean)?.focus());
    A(-1);
  }
  const n = pairs.length - Object.keys(decide).length;
  function mark(j) {
    const [a, b] = pairs[j];
    if (j in decide) return decide[j] ? b : a;
    return (
      <span
        role="button"
        ref={(e) => (marks.current[j] = e)}
        tabIndex={0}
        aria-label={
          "Suggestion " +
          (j + 1) +
          " of 9: " +
          (a && b
            ? "replace “" + a + "” with “" + b + "”"
            : a
              ? "remove “" + a + "”"
              : "add “" + b + "”") +
          ". Press Y to accept, N to reject"
        }
        onFocus={() => A(j)}
        onClick={() => A(j)}
        onKeyDown={(e) => {
          if (e.key === "Escape") A(-1);
          if (e.key.toLowerCase() === "y") amend(true, j);
          if (e.key.toLowerCase() === "n") amend(false, j);
        }}
      >
        {a && <del>{a}</del>}
        {b && <ins>{b}</ins>}
      </span>
    );
  }
  return (
    <>
      <small>Draft</small>
      <div className="arDraft">
        <div>✧　Board memo – Q3 · Revenue</div>
        <p>
          Revenue grew {mark(0)}% in Q3 to $4.{mark(1)}, {mark(2)} driven by{" "}
          {mark(3)} new enterprise customers. Churn {mark(4)} 1{mark(5)}%, and{" "}
          {mark(6)} the pipeline {mark(7)} Q4 {mark(8)}.
        </p>
        <footer>
          {n > 0 ? (
            <>
              <b>{n}</b>
              <button onClick={() => amend(false)}>Reject all</button>
              <button onClick={() => amend(true)}>Accept all</button>
            </>
          ) : (
            <>
              <b>All changes reviewed</b>
              <button key="undo" onClick={undo}>
                Undo
              </button>
            </>
          )}
        </footer>
        {active >= 0 && (
          <div role="group" aria-label="Review suggestion">
            <button onClick={() => amend(true, active)}>
              Accept suggestion
            </button>
            <button onClick={() => amend(false, active)}>
              Reject suggestion
            </button>
          </div>
        )}
      </div>
    </>
  );
}
function Approval({ decision, waiting, decide, go }) {
  const result = useRef(null);
  useLayoutEffect(() => {
    if (decision) result.current?.focus();
  }, [decision]);
  return (
    <section className="arApproval">
      {waiting || decision ? (
        <div className="arRequest">
          <div>
            Step 4　<code>gmail.send</code>
            <b>Medium risk</b>
          </div>
          <strong>Send the draft to Maya</strong>
          <small>
            Emails the Q3 board memo draft for review before Friday.
          </small>
          <dl>
            <dt>To</dt>
            <dd>Maya Chen (CFO)</dd>
            <dt>Subject</dt>
            <dd>Q3 board update – draft</dd>
            <dt>Attachment</dt>
            <dd>Board memo – Q3 2026</dd>
          </dl>
          <footer ref={result} tabIndex={-1}>
            {decision ? (
              decision === "yes" ? (
                "You approved this step"
              ) : (
                "You denied this step – the run stopped"
              )
            ) : (
              <>
                <button onClick={() => decide("no")}>Deny</button>
                <button onClick={() => decide("yes")}>Approve</button>
              </>
            )}
          </footer>
        </div>
      ) : (
        <div className="arNothing">
          <i>♧</i>
          <b>Nothing needs you yet</b>The agent asks here before it
          <br />
          sends or books anything.
        </div>
      )}
      <Draft />
      <small>Files</small>
      <FileChips items={taskFiles} go={go} />
    </section>
  );
}
function ToolLog({ j, live, elapsed }) {
  const [expanded, E] = state(live),
    [opened, O] = state([]),
    [name, , tool, , calls] = outline[j];
  useEffect(() => {
    E(live);
  }, [live]);
  const durations = [1.2, 1.6, 1.7, 0.6, 0.4],
    duration = durations[j];
  const label =
    (live
      ? "Using tools…"
      : "Used " + calls.length + " tool" + (calls.length === 1 ? "" : "s")) +
    " · " +
    spanTime(
      live ? Math.max(0.1, Math.min(duration, elapsed - 0.3)) : duration,
    );
  return (
    <div className="arToolLog">
      <button
        aria-label={label}
        aria-expanded={expanded}
        onClick={() => E(!expanded)}
      >
        {badge(2)}
        {label}
        <span>{expanded ? "⌃" : "⌄"}</span>
      </button>
      {expanded &&
        calls.slice(0, live && elapsed < 1 ? 1 : 2).map((s, k) => {
          const pending =
              live && elapsed < ((k + 1) * duration) / calls.length + 0.35,
            argumentsText =
              j === 0
                ? k
                  ? { metric: "churn_rate", period: "quarter" }
                  : {
                      metric: "revenue",
                      from: "2026-07-01",
                      to: "2026-09-30",
                      group_by: "month",
                    }
                : { query: s },
            result =
              j === 0
                ? k
                  ? { churn_rate: 0.018, previous: 0.021 }
                  : {
                      total: 4310000,
                      months: [1380000, 1420000, 1510000],
                      growth: 0.21,
                    }
                : { ok: true };
          const t = pending
            ? spanTime(Math.max(0.1, elapsed - 0.3))
            : j === 0
              ? k
                ? "500ms"
                : "700ms"
              : spanTime(duration / 2);
          const show = opened.includes(k);
          return (
            <div key={s}>
              <button
                aria-expanded={show}
                aria-label={tool + " " + s + " " + t}
                onClick={() =>
                  O(show ? opened.filter((v) => v !== k) : [...opened, k])
                }
              >
                {badge(2)}
                <code>{tool}</code>
                {s}
                <small>{t}　⌄</small>
              </button>
              {show && (
                <div className="arCode">
                  ARGUMENTS<pre>{JSON.stringify(argumentsText, null, 2)}</pre>
                  RESULT
                  <pre>
                    {pending
                      ? "Waiting for result…"
                      : JSON.stringify(result, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          );
        })}
    </div>
  );
}
function Board({ clock, Tick, status, Status, waiting, rerun, restart }) {
  const stopped = ["denied", "stopped"].includes(status),
    done = status === "done";
  const [secs, S] = state(0),
    [frozen, F] = state(0),
    [started, Start] = state(() => localTime());
  useEffect(() => {
    S(0);
    Start(localTime());
  }, [restart]);
  useEffect(() => {
    if (stopped || done) return;
    const t = setInterval(() => S((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [stopped, done]);
  const t = status === "stopped" ? frozen : clock;
  const index = done
    ? 5
    : status === "finishing"
      ? 4
      : t >= 6.6
        ? 3
        : t >= 4.2
          ? 2
          : t >= 1.9
            ? 1
            : 0;
  const stateName = done
    ? "Done"
    : stopped
      ? "Stopped"
      : waiting
        ? "Needs input"
        : "Running";

  return (
    <main className="cwMain arBoard">
      <header>
        <span>◎　Runs　/</span>
        {taskTitle}
        <b
          className={
            waiting ? "arAsk" : stopped ? "arFail" : done ? "arDone" : ""
          }
        >
          {stateName}
        </b>
        <button
          aria-label={stopped || done ? "Run again" : "Stop run"}
          onClick={() => {
            if (stopped || done) rerun();
            else {
              F(clock);
              Status("stopped");
            }
          }}
        >
          {stopped || done ? "Run again" : "Stop run"}
        </button>
        <RunMenu />
      </header>
      <div className="arScroll">
        <div>
          <small>
            {badge(1)} Board prep　·　started by Alex Morgan at {started}
          </small>
          <h2>{taskTitle}</h2>
          <div className="arBar">
            <i
              style={{
                width: index * 20 + "%",
                background: waiting ? "#ef7800" : undefined,
              }}
            />
          </div>
          <div className="arUses">
            Uses　
            {["S", "△", "▤", "M", "31"].map((s, j) => (
              <i
                key={s}
                style={{ color: ["#63f", "#fb4", "#28f", "#f65", "#48f"][j] }}
              >
                {s}
              </i>
            ))}
          </div>
          <div className="arNumbers">
            {["Steps", "Tool calls", "Time", "Cost"].map((s, j) => (
              <div key={s}>
                <small>{s}</small>
                {
                  [
                    index + " / 5",
                    "8",
                    done
                      ? secs + "s"
                      : Math.floor(secs / 60) +
                        ":" +
                        String(secs % 60).padStart(2, "0"),
                    "$0.14",
                  ][j]
                }
              </div>
            ))}
          </div>
          <section className="arPlan">
            <header>
              ☷　Plan<small>5 steps</small>
            </header>
            {outline.map(([s, sub, tool, duration], j) => (
              <div key={s} className="arRow" data-current={index === j}>
                <i>
                  {index > j
                    ? "✓"
                    : index === j
                      ? stopped
                        ? "×"
                        : "◌"
                      : j + 1}
                </i>
                <div>
                  {s}
                  <small>
                    {sub}　<code>{tool}</code>
                  </small>
                  {index === j && stopped && (
                    <div className="arFail">
                      {status === "denied"
                        ? "You denied this step"
                        : "Stopped by you"}
                      <button
                        onClick={() => {
                          Status("retrying");
                          Tick(status === "denied" ? 6.6 : frozen);
                        }}
                      >
                        Retry from here
                      </button>
                    </div>
                  )}
                </div>
                <small>
                  {index > j
                    ? duration + "s"
                    : index === j && !stopped
                      ? spanTime(
                          Math.max(
                            0,
                            (j >= 3 ? secs : t) - [0, 1.9, 4.2, 6.6, 8.7][j],
                          ),
                        )
                      : ""}
                </small>
              </div>
            ))}
            <footer>
              {stopped
                ? "Stopped · step " + (index + 1) + " failed"
                : done
                  ? "Done in " + secs + "s"
                  : "◌　Running · " + (index + 1) + " of 5"}
              <small>{secs}s</small>
            </footer>
          </section>
          <section className="arActivity">
            <header>
              ◫　Activity<small>{Math.min(index + 1, 5)} of 5</small>
            </header>
            {outline.slice(0, index + 1).map(([s], j) => (
              <div key={s}>
                <div>
                  {j + 1}　 {s}
                </div>
                {j === 3 && waiting ? (
                  <small>Waiting for your approval</small>
                ) : (
                  <ToolLog
                    j={j}
                    live={index === j && !stopped}
                    elapsed={t - [0, 1.9, 4.2, 6.6, 8.7][j]}
                  />
                )}
              </div>
            ))}
          </section>
        </div>
      </div>
    </main>
  );
}
