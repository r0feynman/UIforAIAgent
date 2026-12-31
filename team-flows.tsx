import React, {
  useRef,
  useEffect,
  useLayoutEffect,
  useState as state,
} from "react";
const unit = 1300 / 1440;
function arrows(e, j, n, set) {
  const k = {
    ArrowDown: (j + 1) % n,
    ArrowUp: (j + n - 1) % n,
    ArrowRight: (j + 1) % n,
    ArrowLeft: (j + n - 1) % n,
    Home: 0,
    End: n - 1,
  }[e.key];
  if (k !== undefined) {
    e.preventDefault();
    set(k);
  }
}
function useElapsed(running = true, delay = 1000) {
  const [elapsed, E] = state(0);
  useEffect(() => {
    if (!running) return;
    let t = setInterval(() => E((n) => n + 1), delay);
    return () => clearInterval(t);
  }, [running, delay]);
  return [elapsed, E];
}
const format = (n) =>
  n < 60
    ? n + "s"
    : Math.floor(n / 60) + "m " + String(n % 60).padStart(2, "0") + "s";
const colors = [
  "#777",
  "#1989ff",
  "#f4a779",
  "#ff4ba0",
  "#b66eff",
  "#23be98",
  "#202020",
];
function icon(i) {
  return <i className="tfIcon" style={{ color: colors[i % 7] }} aria-hidden />;
}
function useToast() {
  const [s, S] = state("");
  useEffect(() => {
    if (!s) return;
    let t = setTimeout(() => S(""), 1800);
    return () => clearTimeout(t);
  }, [s]);
  return [
    s ? (
      <div className="tfToast" role="status">
        {s}
      </div>
    ) : null,
    S,
  ];
}
function Menu({
  label,
  content,
  items,
  select = () => {},
  radio = 0,
  checked = [],
  caption = "",
  className = "",
}) {
  const [open, O] = state(false),
    ref = useRef(null),
    btn = useRef(null);
  useEffect(() => {
    if (!open) return;
    const external = (e) => {
      if (!ref.current?.contains(e.target) && !btn.current?.contains(e.target))
        O(false);
    };
    document.addEventListener("pointerdown", external);
    ref.current.querySelector("button").focus({ preventScroll: true });
    return () => document.removeEventListener("pointerdown", external);
  }, [open]);
  function close() {
    O(false);
    btn.current?.focus({ preventScroll: true });
  }
  return (
    <div className={"tfSelect " + className}>
      <button
        ref={btn}
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => O(!open)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") O(true);
        }}
      >
        {content || label}
      </button>
      {open && (
        <div ref={ref}>
          {caption && <small>{caption}</small>}
          <div role="menu">
            {items.map((s, j) => (
              <button
                role={j < radio ? "menuitemradio" : "menuitem"}
                key={s}
                aria-checked={j < radio ? checked.includes(j) : undefined}
                onClick={() => {
                  close();
                  select(j, s);
                }}
                onKeyDown={(e) => {
                  arrows(e, j, items.length, (k) =>
                    ref.current.querySelectorAll("button")[k].focus(),
                  );
                  if (["Escape", "Tab"].includes(e.key)) {
                    close();
                    e.stopPropagation();
                  }
                }}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
function Radio({ items, value, change, label, children }) {
  const refs = useRef([]);
  return (
    <div className="tfRadios" role="radiogroup" aria-label={label}>
      {items.map((s, j) => (
        <button
          key={s}
          type="button"
          role="radio"
          aria-label={s}
          aria-checked={j === value}
          ref={(el) => (refs.current[j] = el)}
          tabIndex={j === value ? 0 : -1}
          onClick={() => change(j)}
          onKeyDown={(e) =>
            arrows(e, j, items.length, (k) => {
              change(k);
              refs.current[k].focus();
            })
          }
        >
          {children ? children(s, j) : s}
        </button>
      ))}
    </div>
  );
}
function Tabs({ items, active, choose, label, children }) {
  const refs = useRef([]);
  return (
    <div className="tfTabs" role="tablist" aria-label={label}>
      {items.map((s, j) => (
        <button
          role="tab"
          key={s}
          ref={(el) => (refs.current[j] = el)}
          aria-selected={j === active}
          tabIndex={j === active ? 0 : -1}
          aria-label={s}
          onClick={() => choose(j)}
          onKeyDown={(e) =>
            arrows(e, j, items.length, (k) => {
              choose(k);
              refs.current[k]?.focus();
            })
          }
        >
          {children ? children(s, j) : s}
        </button>
      ))}
    </div>
  );
}
function TaskPanel({
  open,
  O,
  coord,
  label,
  clear,
  ResizeHandle,
  G,
  children,
}) {
  const home = coord ? 340 : 360,
    [width, W] = state(home),
    back = useRef(null);
  function remove() {
    O(false);
    clear();
    requestAnimationFrame(() => back.current?.focus());
  }
  return (
    <>
      {!open && (
        <button
          className="arReopen"
          ref={back}
          aria-label="Open task"
          onClick={() => O(true)}
        >
          <G n={22} z={14} />
        </button>
      )}
      <div
        className="cwDock wtDock"
        data-open={open}
        style={{ gridTemplateColumns: (open ? width * unit - 4 : 0) + "px" }}
      >
        <aside className="wtPanel" inert={!open}>
          {open && (
            <ResizeHandle
              workspace
              label="task"
              lo={300}
              hi={520}
              side={-1}
              size={width}
              set={W}
              home={home}
            />
          )}
          <div className="wtHead">
            <div role="tablist" aria-label="Task" className="wtStrip">
              <div
                className="wtSlot"
                style={{ width: Math.min(142, 66 + label.length * 5.7) }}
              >
                <button
                  role="tab"
                  aria-selected="true"
                  aria-label={label}
                  onKeyDown={(e) => {
                    if (e.key === "Delete") remove();
                  }}
                >
                  <G n={14} z={12} />
                  <span>{label}</span>
                </button>
                <button aria-label={"Close " + label} onClick={remove}>
                  ×
                </button>
              </div>
            </div>
            <span style={{ flex: 1 }} />
            <button aria-label="Close task" onClick={() => O(false)}>
              <G n={22} z={14} />
            </button>
          </div>
          <div className="wtBody" role="tabpanel" aria-label={label}>
            {children || (
              <div className="arNothing">
                <b>Nothing open</b>Pick a task to see who had it, what it waits
                for and what comes after it.
              </div>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}
function History({ entries }) {
  return (
    <>
      <h4>What it did</h4>
      <section className="tfHistory">
        {entries.map(([s, t], j) => (
          <div key={j}>
            {s}
            <small>{t}</small>
          </div>
        ))}
      </section>
    </>
  );
}
const roles = ["Builder", "Reviewer", "Ops", "Writer"];
const inboxData = [
  [
    "Migrate users table",
    "Split users into accounts and profiles on Postgres 17. The dry run on staging passed.",
    "Waiting for you",
    0,
    373,
    9,
    14,
    [
      "Read the schema and 14 migrations",
      "Wrote migration 0042_split_users",
      "Dry run on staging – no errors",
      "Wants to run it on production",
    ],
  ],
  [
    "Clean up CRM contacts",
    "Matched 1,312 likely duplicates, then the merge hit the API rate limit.",
    "Failed",
    2,
    420,
    2,
    6,
    [
      "Loaded 18,240 contacts",
      "Matched 1,312 likely duplicates",
      "Merge stopped – API rate limit (429)",
    ],
  ],
  [
    "Review PR #482",
    "Billing webhooks: reading the diff and the test run, writing comments.",
    "Running",
    1,
    221,
    12,
    21,
    [
      "Read 12 changed files",
      "Ran the test suite – 214 passed",
      "Writing review comments",
    ],
  ],
  [
    "Release notes v2.4",
    "Grouping 23 merged pull requests into features and fixes.",
    "Running",
    3,
    79,
    23,
    5,
    ["Read 23 merged pull requests", "Grouping features and fixes"],
  ],
  [
    "Dependency audit",
    "Checking 214 packages for known vulnerabilities and outdated majors.",
    "Running",
    2,
    43,
    3,
    4,
    ["Read package list", "Checked 214 packages"],
  ],
  [
    "Weekly metrics digest",
    "Pulled numbers from three dashboards and posted the summary to #metrics.",
    "Done",
    3,
    252,
    3,
    8,
    ["Read dashboards", "Posted the weekly summary"],
  ],
  [
    "Onboarding emails",
    "Rewrote the three welcome emails in the brand voice and scheduled them.",
    "Done",
    3,
    423,
    5,
    11,
    ["Read the brand voice", "Scheduled onboarding emails"],
  ],
];
function CreateTask({ close, create }) {
  const [text, T] = state(""),
    [agent, A] = state(0);
  function start() {
    if (text.trim()) create(text.trim(), agent);
  }
  return (
    <div
      className="tfMask"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div
        role="dialog"
        aria-label="New task"
        aria-modal="true"
        onKeyDown={(e) => {
          if (e.key === "Escape") close();
          if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) start();
        }}
      >
        <header>
          New task
          <button aria-label="Close" onClick={close}>
            ×
          </button>
        </header>
        <small>It runs in the background and shows up in Running</small>
        <h4>What should it do?</h4>
        <textarea
          autoFocus
          placeholder="e.g. Find every customer who hasn't logged in for 30 days"
          value={text}
          onChange={(e) => T(e.target.value)}
        />
        <h4>Agent</h4>
        <Radio items={roles} value={agent} change={A} />
        <footer>
          <button onClick={close}>Cancel</button>
          <button disabled={!text.trim()} onClick={start}>
            Start task
          </button>
        </footer>
      </div>
    </div>
  );
}
export function InboxBoard({ ResizeHandle, G }) {
  const [time] = useElapsed(),
    [items, I] = state(inboxData),
    [open, O] = state(true),
    [selected, S] = state(0),
    [list, L] = state(0),
    [filter, F] = state(0),
    [enabled, E] = state([0, 1, 2, 3]),
    [modal, M] = state(false),
    [notice, notify] = useToast(),
    newTask = useRef(null),
    primary = useRef(null);
  useEffect(() => {
    const arrivals = {
      17: [
        "Pay October invoices",
        "Matched 14 invoices to purchase orders – wants to send € 18,420 to 9 vendors.",
        "Waiting for you",
        2,
        70,
        14,
        9,
        ["Matched invoices", "Awaiting approval"],
        17,
      ],
      35: [
        "Launch post for LinkedIn",
        "Drafted three versions in the brand voice – wants you to pick one before it posts.",
        "Waiting for you",
        3,
        40,
        4,
        3,
        ["Prepared three drafts", "Awaiting selection"],
        35,
      ],
    };
    const incoming = arrivals[time];
    if (incoming) I((rows) => [...rows, incoming]);
  }, [time]);
  const finish = { 4: 8, 3: 26, 2: 44 };
  const cards = items.map(
    (
      [title, body, status, owner, seconds, sources, tools, history, start = 0],
      id,
    ) => ({
      id,
      title,
      body,
      status: time >= finish[id] ? "Done" : status,
      owner,
      seconds:
        seconds +
        (!["Stopped", "Done", "Failed"].includes(status)
          ? Math.min(finish[id] ?? Infinity, time - start)
          : 0),
      sources,
      tools,
      history,
    }),
  );
  const pool = cards
      .filter((c) => enabled.includes(c.owner))
      .sort((a, b) => Math.max(6, b.id) - Math.max(6, a.id)),
    groups = [
      ["Waiting for you", "Failed"],
      ["Running"],
      ["Done", "Stopped"],
    ].map((names) => pool.filter((c) => names.includes(c.status))),
    labels = ["All tasks", "Needs you", "Running", "Done"],
    counts = [pool.length, ...groups.map((g) => g.length)],
    task = cards[selected];
  function choose(j) {
    S(j);
    O(true);
  }
  function act(action) {
    if (action === "Open") {
      notify("Opened " + task.title);
      return;
    }
    const arr = [...items],
      row = [...arr[selected]],
      stop = action === "Reject";
    row[2] = stop ? "Stopped" : "Running";
    row[4] = stop ? task.seconds : 0;
    row[7] = [
      ...row[7],
      action === "Approve"
        ? "You approved – continuing"
        : stop
          ? "You rejected it – stopped"
          : "Retrying",
    ];
    row[8] = time;
    arr[selected] = row;
    I(arr);
    if (!stop) requestAnimationFrame(() => primary.current?.focus());
  }
  function create(s, a) {
    I([...items, [s, s, "Running", a, 0, 0, 0, ["Task started"], time]]);
    E([0, 1, 2, 3]);
    F(0);
    choose(items.length);
    M(false);
  }
  const actions = !task
    ? []
    : task.status === "Waiting for you"
      ? ["Approve", "Reject"]
      : task.status === "Failed"
        ? ["Retry"]
        : task.status === "Stopped"
          ? []
          : ["Open"];
  return (
    <>
      <main className="cwMain tfInbox" data-panel={open}>
        <header>
          <Tabs
            items={labels.map((s, j) => s + " " + counts[j])}
            label="Tasks"
            active={filter}
            choose={F}
          >
            {(_, j) => (
              <>
                {labels[j]}
                <small>{counts[j]}</small>
              </>
            )}
          </Tabs>
          <Menu
            label={enabled.length === 4 ? "Agents" : "Agents " + enabled.length}
            content={
              <>▽　Agents{enabled.length !== 4 ? " " + enabled.length : ""}</>
            }
            items={roles}
            radio={4}
            checked={enabled}
            caption="Show agents"
            select={(j) =>
              E(
                enabled.includes(j)
                  ? enabled.filter((v) => v !== j)
                  : [...enabled, j],
              )
            }
          />
          <Radio items={["Board", "List"]} label="View" value={list} change={L}>
            {(_, j) => (j ? "☰" : "◫")}
          </Radio>
          <button
            className="tfPrimary"
            ref={newTask}
            aria-label="New task"
            onClick={() => M(true)}
          >
            ＋ New task
          </button>
        </header>
        <div className={"tfInboxGrid" + (list ? " tfAsList" : "")}>
          {groups.map((g, j) =>
            !filter || filter === j + 1 ? (
              <section key={j}>
                <header>
                  {icon(j + 1)}
                  {labels[j + 1]}
                  <b>{g.length}</b>
                </header>
                {!g.length && <p>Nothing here</p>}
                {g.map((c) => (
                  <button
                    className="tfInboxCard"
                    aria-label={
                      c.title + " – " + c.status + ", " + roles[c.owner]
                    }
                    key={c.id}
                    onClick={() => choose(c.id)}
                  >
                    {icon([1, 4, 5, 3][c.owner])}
                    <strong>{c.title}</strong>
                    <span>{c.body}</span>
                    <footer>
                      {c.status === "Failed"
                        ? "⚠ Failed"
                        : ["▲", "◌", "◉"][j] + "　" + format(c.seconds)}
                      <small>
                        ◉　{c.sources}　⚿　{c.tools}
                      </small>
                    </footer>
                  </button>
                ))}
              </section>
            ) : null,
          )}
        </div>
        {notice}
      </main>
      <TaskPanel
        {...{ ResizeHandle, G, open, O }}
        clear={() => S(-1)}
        label={task?.title || "Task"}
      >
        {task && (
          <section className="tfInfo">
            <h3>{task.title}</h3>
            <p>{task.body}</p>
            <footer>
              {actions.map((s, j) => (
                <button
                  key={s}
                  ref={j === 0 ? primary : null}
                  onClick={() => act(s)}
                >
                  {s}
                </button>
              ))}
            </footer>
            <dl>
              <dt>Status</dt>
              <dd>
                {task.status}　
                <small>
                  {task.status !== "Failed" && format(task.seconds)}
                </small>
              </dd>
              <dt>Agent</dt>
              <dd>
                {icon([1, 4, 5, 3][task.owner])} {roles[task.owner]}
              </dd>
              <dt>Sources</dt>
              <dd>◉　{task.sources} read</dd>
              <dt>Tools</dt>
              <dd>⚿　{task.tools} calls</dd>
            </dl>
            <History
              entries={task.history.map((s, j) => [
                s,
                j >= 4 || task.id >= 7
                  ? "now"
                  : ([6, 4, 2, 1][j] || 1) + "m ago",
              ])}
            />
          </section>
        )}
      </TaskPanel>
      {modal && (
        <CreateTask
          close={() => {
            M(false);
            newTask.current?.focus();
          }}
          create={create}
        />
      )}
    </>
  );
}
const lanes = ["Unassigned", "Builder", "Designer", "Writer", "Reviewer"];
const workload = [
  ["Refund rules", "Ready to hand out", 0],
  ["Spend alerts", "Waits for Metering API", 0],
  ["Launch email", "Waits for Invoice lines +1", 0],
  ["Metering API", "Writing the daily roll-up", 1, 134],
  ["Rate limits", "Up next", 1],
  ["Billing webhooks", "Up next", 1],
  ["Invoice lines", "Waits for Metering API", 1],
  ["Usage export", "Waits for Metering API", 1],
  ["Usage page", "Laying out the daily chart", 2, 92],
  ["Empty states", "Up next", 2],
  ["Invoice layout", "Up next", 2],
  ["Plan picker", "Waits for Checkout copy", 2],
  ["Checkout copy", "Rewriting the plan names", 3, 38],
  ["Billing FAQ", "Up next", 3],
  ["Changelog entry", "Up next", 3],
  ["Help article", "Waits for Usage page", 3],
  ["Import past usage", "Comparing 1.2M rows", 4, 48],
  ["Tax rounding", "In line for review", 4, 21],
  ["Budget settings", "In line for review", 4, 9],
];
const fresh = [
  ["Write the brief", "Ready to hand out", 0],
  ["Collect the data", "Ready to hand out", 0],
  ["Design the flow", "Waits for Write the brief", 0],
  ["Build the API", "Waits for Collect the data", 0],
  ["Build the screens", "Waits for Design the flow +1", 0],
  ["Announce it", "Waits for Build the screens", 0],
];
function NewGoal({ cancel, run }) {
  const [goal, T] = state(""),
    input = useRef(null);
  return (
    <main
      className="cwMain tfGoal"
      onKeyDown={(e) => {
        if (e.key === "Escape") cancel();
      }}
    >
      <header>
        New goal<button onClick={cancel}>Cancel</button>
      </header>
      <section>
        <h2>What should the team get done?</h2>
        <p>The lead agent splits it into tasks and hands them out.</p>
        <div>
          <textarea
            aria-label="Goal"
            value={goal}
            autoFocus
            ref={input}
            onChange={(e) => T(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && goal.trim()) {
                e.preventDefault();
                run(goal);
              }
            }}
          />
          <button
            aria-label="Start"
            disabled={!goal.trim()}
            onClick={() => run(goal)}
          >
            ↑
          </button>
        </div>
        <footer>
          {[
            "Move the docs to the new site",
            "Add single sign-on",
            "Cut the sign-up flow to two steps",
          ].map((s) => (
            <button
              key={s}
              onClick={() => {
                T(s);
                input.current.focus();
              }}
            >
              {s}
            </button>
          ))}
        </footer>
      </section>
    </main>
  );
}
export function Coordination({ ResizeHandle, G }) {
  const [age, Age] = useElapsed(),
    [goal, Goal] = state(""),
    [newGoal, New] = state(false),
    [assign, A] = state({}),
    [answer, V] = state(""),
    [expand, E] = state(null),
    [selected, S] = state(-1),
    [open, O] = state(false),
    [offset, F] = state(0),
    [notice, notify] = useToast();
  function start(s) {
    Goal(s);
    Age(0);
    New(false);
    A({});
    V("");
    E(false);
    S(-1);
    O(false);
    F(0);
  }
  const planning = goal && age < 2;
  const tasks = (planning ? [] : goal ? fresh : workload).map(
    ([title, sub, owner, duration], id) => {
      let active = !!duration,
        stage = owner === 4 ? "Review" : active ? "Building" : "Planned";
      if (goal) {
        if (age >= 3 && id === 0) {
          owner = 3;
          sub = "Asking what matters most";
          stage = "Building";
          duration = 0;
        }
        if (age >= 4 && id === 1) {
          owner = 1;
          sub = "Going through the numbers";
          stage = "Building";
          duration = 0;
        }
        if (age >= 5 && id === 2) owner = 2;
      } else {
        for (const [at, target, message, lane] of boardChanges) {
          if (target !== title || age < at) continue;
          const next =
            message === "Done"
              ? "Done"
              : lane === 4
                ? "Review"
                : message === "Up next" || message.startsWith("Waits")
                  ? "Planned"
                  : "Building";
          if (stage !== next) duration = -at;
          owner = lane;
          stage = next;
          sub = message;
        }
        if (id === 16 && answer) {
          stage = answer === "Approve" ? "Done" : "Building";
          owner = 1;
          sub = answer === "Approve" ? "Approved" : "Sent back for changes";
        }
      }
      if (assign[id] != null) {
        owner = assign[id];
        sub = owner === 4 ? "In line for review" : "Up next";
        stage = owner === 4 ? "Review" : "Planned";
      }
      return {
        id,
        title,
        sub,
        owner,
        stage,
        duration: (duration || 0) + age,
        ready: !goal && id === 16 && age >= 4 && !answer,
      };
    },
  );
  const done = goal ? 0 : 2 + tasks.filter((c) => c.stage === "Done").length,
    task = tasks[selected];
  function choose(c) {
    S(c.id);
    O(true);
    F(Math.max(0, Math.min(2, c.owner - 1)));
  }
  function hand(id, j) {
    A({ ...assign, [id]: j });
    notify(lanes[j] + " has “" + tasks[id].title + "” now");
  }
  function decide(s) {
    V(s);
    notify(
      s === "Approve" ? "Approved “Import past usage”" : "Sent back to Builder",
    );
  }
  return (
    <>
      {newGoal ? (
        <NewGoal cancel={() => New(false)} run={start} />
      ) : (
        <main className="cwMain tfCoord" data-panel={open}>
          <header>
            {icon(1)}
            {goal || "Launch usage-based billing"}
            <small>
              {planning ? "Planning…" : done + "/" + (goal ? 6 : 21) + " done"}
            </small>
            <button
              className="tfPrimary"
              aria-label="New goal"
              onClick={() => New(true)}
            >
              ＋ New goal
            </button>
          </header>
          <div className="tfLanes">
            {lanes.map((s, j) => {
              const priority = (c) => {
                if (goal || j === 0) return c.id;
                if (j === 4) return -c.duration;
                if (c.stage === "Building") return -c.duration;
                const backlog =
                  j === 1
                    ? age < 18
                      ? [4, 5, 6, 1, 7]
                      : [6, 1, 5, 0, 7]
                    : j === 2
                      ? age < 22
                        ? [9, 10, 11]
                        : [9, 8, 11, 10]
                      : [13, 14, 15, 2];
                return 1 + backlog.indexOf(c.id);
              };
              const list = tasks
                .filter((c) => c.owner === j && c.stage !== "Done")
                .sort((a, b) => priority(a) - priority(b));
              const finished = [
                ...(j === 1 && !goal
                  ? [
                      { title: "Usage events schema 4m 12s" },
                      { title: "Pricing rules 6m 40s" },
                    ]
                  : []),
                ...tasks.filter((c) => c.owner === j && c.stage === "Done"),
              ];
              const hidden = open && (j < offset || j >= offset + 3);
              if (hidden)
                return (
                  <button
                    key={s}
                    className="tfFold"
                    aria-label={s + ", " + list.length + " tasks"}
                    onClick={() => F(j < offset ? j : j - 2)}
                  >
                    {icon(j)}
                    {s} {list.length}
                  </button>
                );
              return (
                <section
                  key={s}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    let id = e.dataTransfer.getData("application/x-task");
                    if (id !== "" && tasks[+id]) hand(+id, j);
                  }}
                >
                  <header>
                    {icon(j)}
                    {s}
                    {j > 0 && (
                      <small>
                        {list.some((c) => c.stage !== "Planned")
                          ? "Working"
                          : list.length
                            ? "Waiting"
                            : "Free"}
                      </small>
                    )}
                    <b>{list.length}</b>
                  </header>
                  {list.map((c) => (
                    <div key={c.id} className="tfTicket">
                      <button
                        className="tfCard"
                        data-wait={c.sub.startsWith("Waits")}
                        draggable
                        onDragStart={(e) =>
                          e.dataTransfer.setData(
                            "application/x-task",
                            String(c.id),
                          )
                        }
                        onClick={() => choose(c)}
                        aria-label={c.title + " – " + c.sub + ", " + s}
                      >
                        <strong>{c.title}</strong>
                        <small>{c.sub}</small>
                        <footer>
                          ◌　{c.stage}
                          <small>
                            {!c.ready &&
                              c.stage !== "Planned" &&
                              format(c.duration)}
                          </small>
                        </footer>
                      </button>
                      {c.ready && (
                        <button
                          className="tfQuick"
                          aria-label="Approve Import past usage"
                          onClick={() => decide("Approve")}
                        >
                          Approve
                        </button>
                      )}
                    </div>
                  ))}
                  {!list.length && j > 0 && !planning && (
                    <small>Nothing to do</small>
                  )}
                  {finished.length > 0 && (
                    <>
                      <button
                        className="tfDone"
                        aria-label={finished.length + " done"}
                        aria-expanded={expand === j}
                        onClick={() => E(expand === j ? null : j)}
                      >
                        ✓　{finished.length} done　⌄
                      </button>
                      {expand === j &&
                        finished.map((c) => (
                          <button
                            key={c.title}
                            onClick={() =>
                              c.id == null ? notify(c.title) : choose(c)
                            }
                          >
                            {c.title}
                          </button>
                        ))}
                    </>
                  )}
                </section>
              );
            })}
          </div>
          {notice}
        </main>
      )}
      <TaskPanel
        {...{ ResizeHandle, G, open, O }}
        coord
        label={task?.title || "Task"}
        clear={() => S(-1)}
      >
        {task && (
          <section className="tfInfo">
            <h3>{task.title}</h3>
            <p>
              {task.id === 0 && !goal
                ? "What happens to usage when an invoice is refunded."
                : task.sub}
            </p>
            {task.ready && (
              <footer>
                <button onClick={() => decide("Approve")}>Approve</button>
                <button onClick={() => decide("Send back")}>Send back</button>
              </footer>
            )}
            <dl>
              <dt>Stage</dt>
              <dd>{task.stage}</dd>
              <dt>Agent</dt>
              <dd>
                {task.stage === "Done" ? (
                  lanes[task.owner]
                ) : (
                  <Menu
                    label={"Agent: " + lanes[task.owner] + " – hand over"}
                    content={lanes[task.owner]}
                    caption="Hand over to"
                    items={lanes.slice(1)}
                    radio={4}
                    checked={[task.owner - 1]}
                    select={(k) => hand(task.id, k + 1)}
                  />
                )}
              </dd>
            </dl>
            <h4>What happened</h4>
            <p>
              {assign[task.id] != null
                ? "Handed to " + lanes[task.owner]
                : task.stage === "Planned"
                  ? "Nothing yet – it hasn't started"
                  : task.sub}
            </p>
            {task.id === 3 &&
              !goal &&
              [6, 1, 7].map((j) => (
                <button key={j} onClick={() => choose(tasks[j])}>
                  {tasks[j].title}
                </button>
              ))}
          </section>
        )}
      </TaskPanel>
    </>
  );
}
function HorizontalGrip({ value, set, max, label, reset }) {
  const start = useRef(null);
  const limit = (v) => Math.max(max === 370 ? 120 : 160, Math.min(v, max));
  return (
    <div
      role="separator"
      aria-label={label}
      aria-orientation="horizontal"
      aria-valuenow={value}
      aria-valuemin={max === 370 ? 120 : 160}
      aria-valuemax={max}
      className="tfGrip"
      tabIndex={0}
      onDoubleClick={() => set(reset)}
      onKeyDown={(e) => {
        let d = e.shiftKey ? 64 : 16,
          n = {
            ArrowUp: (value || 412) + d,
            ArrowDown: (value || 412) - d,
            Home: max === 370 ? 370 : 160,
            End: max === 370 ? 120 : max,
          }[e.key];
        if (n != null) {
          e.preventDefault();
          set(limit(n));
        }
      }}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        e.currentTarget.focus({ preventScroll: true });
        start.current = [
          e.clientY,
          value || 412,
          1440 /
            e.currentTarget.closest(".xdesktop").getBoundingClientRect().width,
        ];
      }}
      onLostPointerCapture={() => (start.current = null)}
      onPointerMove={(e) => {
        let v = start.current;
        if (v) set(limit(Math.round(v[1] + (v[0] - e.clientY) * v[2])));
      }}
    />
  );
}
const participants = [
  ["You", "Owner"],
  ["Planner", "Splits the work"],
  ["Researcher", "Finds causes"],
  ["Coder", "Writes code"],
  ["Tester", "Runs the tests"],
  ["Writer", "Docs & changelog"],
  ["Vercel", "Deploys"],
];
const phases = [
  ["Start – Ship the billing fix", 0, 109, 0, 0, "Ship the billing fix"],
  [
    "Split into tasks",
    1,
    180,
    0,
    2,
    "Find why invoice totals are off by a cent and fix it, and tell customers in the changelog.",
  ],
  [
    "Trace the rounding bug",
    2,
    287,
    2,
    5,
    "Totals round every line, then add them up – 0.5 cents per line drift into the total.",
  ],
  [
    "Draft the changelog",
    5,
    287,
    2,
    3.6,
    "Invoice totals now match your line items to the cent.",
  ],
  [
    "Fix invoice rounding",
    3,
    393,
    5,
    7.6,
    "Rounds once per invoice instead of per line – 3 files changed, PR #482.",
  ],
  [
    "Run the test suite",
    4,
    500,
    7.6,
    9.6,
    "2 of 312 failed – tests still expect rounding per line.",
  ],
  [
    "Update the old tests",
    3,
    607,
    11.5,
    13.5,
    "The two specs now expect one round per invoice.",
  ],
  ["Rerun the tests", 4, 713, 13.5, 15.5, "312 of 312 passed in 1m 02s."],
  [
    "Approve deploy",
    0,
    794,
    15.5,
    17,
    "PR #482 and the changelog are ready to go out together.",
  ],
  ["Publish the changelog", 5, 874, 17, 19, "Published billing changes."],
  ["Deploy to production", 6, 874, 17, 21.8, "Production deployment complete."],
  ["End – Shipped", 0, 973, 21.8, 21.8, "Shipped"],
];
const transfers = [
  [0, 1, "The request", "14:02:12"],
  [1, 2, "2 tasks", "14:02:26"],
  [1, 3, "2 tasks", "14:02:26"],
  [2, 4, "Root cause", "14:03:40"],
  [4, 5, "Patch", "14:05:02"],
  [5, 6, "2 failing tests", "14:05:31"],
  [6, 7, "Patch v2", "14:06:14"],
  [3, 8, "Changelog draft", "14:07:16"],
  [7, 8, "312 passed · PR #482", "14:07:16"],
  [8, 9, "Approval", "14:07:19"],
  [8, 10, "Approval", "14:07:19"],
];
const person = (j) => participants[phases[j][1]][0];
function transferFile(label, body) {
  const url = URL.createObjectURL(
      new Blob([body], { type: "application/json" }),
    ),
    a = document.createElement("a");
  a.href = url;
  a.download = label + ".json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export function Handoff() {
  const [stopped, Stop] = state(false),
    [decision, V] = state(""),
    [panel, H] = state(0),
    [detail, D] = state(null),
    [expanded, E] = state(-1),
    [notice, notify] = useToast();
  const [ticks, T] = useElapsed(!stopped && decision !== "done", 100),
    clock =
      decision === "approved"
        ? ticks / 10
        : decision === "done"
          ? 21.8
          : Math.min(15.5, ticks / 10);
  const wait = clock >= 15.5 && !decision && !stopped,
    finished = clock >= 21.8 || stopped;
  const area = useRef(null);
  useEffect(() => {
    if (clock >= 2) H((last) => last || 471);
    if (clock >= 21.8) V("done");
  }, [clock]);
  function restart() {
    T(0);
    Stop(false);
    V("");
    D(null);
    E(-1);
  }
  function halt() {
    Stop(true);
    T(Math.round(clock * 10));
    D(null);
  }
  function approve(ok) {
    D(null);
    if (ok) {
      T(170);
      V("approved");
      notify("Deploy approved");
    } else {
      V("rejected");
      halt();
      notify("Deploy rejected");
    }
  }
  function stateOf(j) {
    const [, , , start, end] = phases[j];
    if (j === 8 && decision === "rejected") return "Failed";
    if (clock >= end) return j === 5 ? "Failed" : "Done";
    if (clock < start) return "Queued";
    return stopped ? "Skipped" : j === 8 ? "Waiting" : "Running";
  }
  function menu(j) {
    if (j === 3) restart();
    else if (j === 2) transferFile("billing-fix", JSON.stringify(transfers));
    else {
      navigator.clipboard
        .writeText(j ? "billing-fix" : location.href)
        .then(() => notify(j ? "Run id copied" : "Link copied"))
        .catch(() => {});
    }
  }
  const dims = phases.map(([, a, x], j) => [
    x,
    21.5 + a * 43,
    j === 0 || j === 11 ? 16 : j === 8 ? 22 : 82,
  ]);
  const actions = (row = false) => (
    <div className="tfGate">
      {["Reject", "Approve"].map((s, j) => (
        <button
          key={s}
          aria-label={s + (row ? ": Approve deploy" : "")}
          onClick={() => approve(j === 1)}
        >
          {s}
        </button>
      ))}
    </div>
  );
  return (
    <main
      className="cwMain tfHandoff"
      ref={area}
      onKeyDown={(e) => {
        if (e.key === "Escape") D(null);
      }}
      onPointerDown={(e) => {
        if (!e.target.closest(".tfPopover,button")) D(null);
      }}
    >
      <header>
        Ship the billing fix
        <button
          aria-label={finished ? "Rerun" : "Stop run"}
          onClick={() => (finished ? restart() : halt())}
        >
          {finished ? "⟳ Rerun" : "⊙ Stop run"}
        </button>
        <Menu
          label="More"
          content="···"
          items={[
            "Copy run link",
            "Copy run id",
            "Export trace",
            "Rerun from the start",
          ]}
          select={menu}
        />
      </header>
      <div className="tfMap">
        <div>
          <svg viewBox="0 0 997 301" preserveAspectRatio="none">
            {transfers
              .concat([
                [9, 11],
                [10, 11],
              ])
              .map(([a, b], j) => {
                const [x, y, w] = dims[a],
                  [x2, y2, w2] = dims[b];
                let mid = (x + x2) / 2;
                return (
                  <path
                    key={j}
                    d={
                      "M" +
                      (x + w / 2) +
                      " " +
                      y +
                      " H" +
                      mid +
                      " V" +
                      y2 +
                      " H" +
                      (x2 - w2 / 2)
                    }
                    stroke={stateOf(b) === "Queued" ? "#ddd" : "#94baff"}
                    fill="none"
                    strokeWidth="1.2"
                    strokeDasharray={b === 3 || a === 3 ? "4 4" : undefined}
                  />
                );
              })}
          </svg>
          {participants.map(([s, t], j) => (
            <button
              key={s}
              className="tfLaneHead"
              style={{ top: (100 * j) / 7 + "%" }}
              aria-expanded={detail?.agent === j}
              aria-label={
                s + ", " + t + " – " + (j >= 3 && j <= 5 ? "2 tasks" : "1 task")
              }
              onClick={() => D({ agent: j })}
            >
              {icon(j)}
              <div>
                {s}
                <small>{t}</small>
              </div>
            </button>
          ))}
          {phases.map(([s, a], j) => {
            const [x, y, w] = dims[j];
            return (
              <button
                key={j}
                className="tfNode"
                data-status={stateOf(j)}
                data-type={j === 8 ? "gate" : w === 16 ? "end" : "node"}
                style={{
                  left: (x / 997) * 100 + "%",
                  top: (y / 301) * 100 + "%",
                  width: (w / 997) * 100 + "%",
                }}
                aria-expanded={detail?.step === j}
                aria-label={s + " – " + person(j) + ", " + stateOf(j)}
                onClick={() => D({ step: j })}
              >
                {w === 82 ? s : null}
              </button>
            );
          })}
        </div>
      </div>
      {detail && (
        <section
          className="tfPopover"
          role="dialog"
          aria-label={
            detail.step != null
              ? phases[detail.step][0]
              : participants[detail.agent][0]
          }
        >
          <button aria-label="Close" onClick={() => D(null)}>
            ×
          </button>
          {detail.step != null ? (
            <>
              <small>Task　{stateOf(detail.step)}</small>
              <h3>{phases[detail.step][0]}</h3>
              {person(detail.step)}
              <p>{phases[detail.step][5]}</p>
              {detail.step === 8 && wait && actions()}
            </>
          ) : (
            <>
              <h3>{participants[detail.agent][0]}</h3>
              <small>Agent　{participants[detail.agent][1]}</small>
              <h4>Tasks</h4>
              {phases.map(([s, a], j) =>
                a === detail.agent ? (
                  <button key={j} onClick={() => D({ step: j })}>
                    {s}
                  </button>
                ) : null,
              )}
            </>
          )}
        </section>
      )}
      <section
        className="tfTransfers"
        role="table"
        aria-label="Handoffs"
        style={{ height: panel ? panel * unit : undefined }}
      >
        <HorizontalGrip
          label="Resize the handoffs"
          value={panel}
          set={H}
          max={370}
          reset={454}
        />
        <div role="row" className="tfTransfer">
          {["From", "To", "What changed hands", "State", "At"].map((s) => (
            <small role="columnheader" key={s}>
              {s}
            </small>
          ))}
        </div>
        <div role="rowgroup">
          {transfers
            .map(([a, b, s, t], j) => {
              if (clock < phases[b][3]) return null;
              const value =
                  b === 8 && decision === "rejected" ? "Rejected" : stateOf(b),
                status =
                  value === "Waiting"
                    ? a === 7
                      ? "Needs you"
                      : "Waiting for you"
                    : value === "Running"
                      ? "In progress"
                      : value === "Done"
                        ? "Handed over"
                        : value;
              const toggle = () => E(expanded === j ? -1 : j);
              return (
                <React.Fragment key={j}>
                  <div
                    className="tfTransfer"
                    role="row"
                    tabIndex={0}
                    aria-expanded={expanded === j}
                    aria-label={
                      person(a) +
                      " to " +
                      person(b) +
                      ": " +
                      s +
                      ", " +
                      status +
                      ", " +
                      t
                    }
                    onClick={toggle}
                    onKeyDown={(e) => {
                      if (["Enter", " "].includes(e.key)) {
                        e.preventDefault();
                        toggle();
                      }
                    }}
                  >
                    <span role="cell">
                      {icon(phases[a][1])} {person(a)}
                    </span>
                    <span role="cell">
                      ›　{icon(phases[b][1])} {person(b)}
                    </span>
                    <span role="cell">{s}</span>
                    <span role="cell">
                      <b data-status={status}>{status}</b>
                    </span>
                    <small role="cell">{t}　⌄</small>
                  </div>
                  {j === 8 && wait && (
                    <div className="tfDecision">
                      Approve deploy{actions(true)}
                    </div>
                  )}
                  {expanded === j && (
                    <div className="tfTransferInfo">
                      {[a, b].map((v) => (
                        <div key={v}>
                          <strong>
                            {person(v)} · {phases[v][0]}
                          </strong>
                          <p>{phases[v][5]}</p>
                        </div>
                      ))}
                      <button onClick={() => D({ step: b })}>
                        Show in diagram
                      </button>
                    </div>
                  )}
                </React.Fragment>
              );
            })
            .reverse()}
        </div>
      </section>
      {notice}
    </main>
  );
}
import {
  agents,
  usage,
  events,
  boardChanges,
  rootTasks,
  rootContext,
} from "./team-demo";
const parent = [-1, 0, 1, 2, 1, 4, 0, 6, 6, 6, 0, 10, 10, 0, 13, 13, 0];
const positions = [
  [373, 0],
  [0, 115],
  [18, 210],
  [36, 305],
  [18, 400],
  [36, 495],
  [200, 115],
  [218, 210],
  [218, 305],
  [218, 400],
  [382, 115],
  [400, 210],
  [400, 305],
  [564, 115],
  [582, 210],
  [582, 305],
  [746, 115],
];
const projectOptions = [
  "Market research",
  "Support triage",
  "Code review",
  "New project",
  "Project settings",
];
const runOptions = [
  "run_8f3a2c Live · started 09:41",
  "run_7d10e4 Yesterday · Done in 4m 12s",
  "run_6b92a1 Nov 3 · Failed",
  "Compare runs",
  "Copy run ID",
  "Download trace",
];
const group = (id) =>
  ["Orchestrator", "Research", "Analysis", "Writing", "Review"][
    id === 0 ? 0 : id < 6 ? 1 : id < 10 ? 2 : id < 13 ? 3 : 4
  ];
function BranchDrawer({ selected, select, close, approve, status }) {
  const [tab, T] = state(0),
    [value, V] = state(""),
    header = useRef(null);
  const [, name, , description, model, cost] = agents[selected],
    children = agents.map((_, j) => j).filter((j) => parent[j] === selected);
  useEffect(() => T(0), [selected]);
  function agent(j) {
    return (
      <button
        key={j}
        aria-label={[agents[j][1], agents[j][4], status(j)].join(", ")}
        onClick={() => select(j)}
      >
        {icon((j % 5) + 1)}
        {agents[j][1]}
        <small>{agents[j][4]}</small>
        <small>{status(j)}</small>
      </button>
    );
  }
  return (
    <aside className="tfBranch" tabIndex={-1}>
      <header>
        {icon((selected % 5) + 1)}
        <div>
          {name}
          <small>
            {model} · {group(selected)}
          </small>
          <small>{status(selected)}</small>
        </div>
        <button
          aria-label="Close agent panel"
          onClick={close}
          className="tfClose"
        />
      </header>
      <span ref={header}>
        <Tabs
          label="Agent details"
          items={[
            "Overview",
            "Tasks " + (selected === 0 ? 6 : children.length),
            "Context",
          ]}
          active={tab}
          choose={T}
        />
      </span>
      {!tab ? (
        <>
          <p>{description}</p>
          {status(selected) === "Needs you" && (
            <div className="tfQuote">
              Quote two paywalled analyst reports in section 3? Both are
              licensed for internal use only.
              <footer>
                {["Reject", "Approve"].map((s, j) => (
                  <button
                    key={s}
                    onClick={() => {
                      approve(j);
                      header.current.querySelector("button").focus();
                    }}
                  >
                    {s}
                  </button>
                ))}
              </footer>
            </div>
          )}
          <small>TIME　　 TOKENS　　 COST　　 BRANCH</small>
          <p>
            {cost.split(" · ")[1] || "–"}　　{" "}
            {selected === 0
              ? "44.7K"
              : selected === 10
                ? "33.7K"
                : usage[selected][2]}
            　　 {usage[selected][5]}　　 {cost.split(" · ")[0]}
          </p>
          <small>TOOLS</small>
          <p>
            {selected === 0 ? (
              <>
                Handoff　4 calls
                <br />
                Docs　1 call
                <br />
                Slack　1 call
              </>
            ) : (
              <>
                Docs　1 call
                <br />
                Handoff　1 call
                <br />
                Citations　Not used
              </>
            )}
          </p>
          {!!children.length && (
            <>
              <small>
                SUB-AGENTS　
                {children.filter((j) => status(j) === "Done").length}/
                {children.length}
              </small>
              {children.map(agent)}
            </>
          )}
          {selected > 0 && (
            <>
              <small>STARTED BY</small>
              {agent(parent[selected])}
            </>
          )}
        </>
      ) : selected === 0 ? (
        <div className="tfMetrics">
          {tab === 1 ? (
            <>
              <header>TASKS　5/6</header>
              {rootTasks.map(([name, tool, detail, tokens, time]) => (
                <div key={name}>
                  <b>{name}</b>
                  <small>{tokens}</small>
                  <small>
                    {tool} · {detail}
                  </small>
                  <small>{time}</small>
                </div>
              ))}
            </>
          ) : (
            <>
              <header>Context　Opus 5.5　128k</header>
              <p>32.6k / 128k　25%</p>
              <progress max={128} value={32.6} />
              {rootContext.map(([name, value, kind], i) => (
                <div key={i}>
                  <b>{name}</b>
                  <small>
                    {value} {kind && "· " + kind}
                  </small>
                </div>
              ))}
            </>
          )}
        </div>
      ) : tab === 1 ? (
        <>
          {children.map(agent)}
          {!children.length && <p>{description}</p>}
        </>
      ) : (
        <>
          <p>
            {name} · {model}
          </p>
          <p>{description}</p>
          <p>Input　{usage[selected][2]} tokens</p>
          <p>Output　{usage[selected][3]} tokens</p>
        </>
      )}
    </aside>
  );
}
export function Orchestration() {
  const [run, R] = state("Live"),
    [zoom, Z] = state(70),
    [panel, H] = state(256),
    [tab, T] = state(0),
    [fold, F] = state(false),
    [selected, S] = state(-1),
    [current, J] = state(0),
    [cursor, Next] = state(-1),
    [trace, Expand] = state(-1),
    [review, Review] = state(null),
    [offset, Offset] = state([0, 0]),
    [notice, notify] = useToast();
  const [age, Age] = useElapsed(run === "Live"),
    [time, seconds] = [94 + age, age],
    drag = useRef(null),
    refs = useRef([]),
    toolbar = useRef([]),
    pause = useRef(null),
    origin = useRef(null);
  const stopped = run === "Stopped";
  const status = (j) =>
    stopped && ["Running", "Queued", "Needs you"].includes(agents[j][2])
      ? "Stopped"
      : review != null && (j === 10 || j === 12)
        ? review
          ? "Running"
          : "Stopped"
        : agents[j][2];

  function close() {
    S(-1);
    requestAnimationFrame(() => origin.current?.focus({ preventScroll: true }));
  }
  function select(j, target) {
    if (target) origin.current = target;
    S(j);
    J(j);
    Expand(j);
  }
  function focus(j) {
    J(j);
    refs.current[j]?.focus({ preventScroll: true });
  }
  function key(e, j) {
    if (e.key === "Enter" || e.key === " ") {
      const scope = e.currentTarget.closest(".tfOrch");
      select(j, e.currentTarget);
      requestAnimationFrame(() =>
        scope.querySelector(".tfBranch")?.focus({ preventScroll: true }),
      );
    } else if (e.key === "Home") focus(0);
    else if (e.key === "End") focus(agents.length - 1);
    else if (
      ["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].includes(e.key)
    ) {
      const [x, y] = positions[j],
        axis = ["ArrowRight", "ArrowLeft"].includes(e.key) ? 0 : 1,
        sign = ["ArrowRight", "ArrowDown"].includes(e.key) ? 1 : -1;
      const next = positions
        .map(([xx, yy], k) => {
          const delta = [xx - x, yy - y],
            along = delta[axis] * sign,
            across = Math.abs(delta[1 - axis]);
          return {
            k,
            distance:
              along > 0 && (axis || !y || !across)
                ? Math.hypot(along, across)
                : Infinity,
          };
        })
        .filter(({ k, distance }) => Number.isFinite(distance))
        .sort((a, b) => a.distance - b.distance)[0];
      if (next) focus(next.k);
    } else return;
    e.preventDefault();
  }
  function restart() {
    R("Live");
    Next(-1);
    Review(null);
    Age(0);
    S(-1);
    Expand(-1);
    requestAnimationFrame(() => pause.current?.focus());
  }
  function duration(j) {
    if ([0, 10, 13, 15].includes(j))
      return format({ 0: 94, 10: 50, 13: 22, 15: 11 }[j] + age);
    return agents[j][5].split(" · ")[1] || status(j);
  }
  const controls = [
    "Go to the next running agent",
    "Fit to view",
    "Zoom out",
    "Zoom " + zoom + "%, reset to 100%",
    "Zoom in",
  ];
  function zoomTo(v) {
    Z(Math.max(25, Math.min(180, v)));
  }
  function control(j) {
    if (j === 0) {
      const active = agents
        .map((_, k) => k)
        .filter((k) => ["Running", "Needs you"].includes(status(k)));
      if (!active.length) return;
      const n = active.find((k) => k > cursor) ?? active[0];
      Next(n);
      focus(n);
      Offset([373 - positions[n][0], -positions[n][1]]);
    } else if (j === 1) {
      Z(54);
      Offset([0, 0]);
    } else if (j === 2) zoomTo(Math.round(zoom / 1.2));
    else if (j === 3) {
      zoomTo(100);
      Offset([0, 0]);
    } else zoomTo(Math.round(zoom * 1.2));
  }
  return (
    <main
      className="cwMain tfOrch"
      onKeyDown={(e) => {
        if (e.key === "Escape" && selected >= 0) {
          if (e.target.closest(".tfZoom")) S(-1);
          else close();
        }
      }}
    >
      <div className="tfStudio">
        <div
          className="tfCanvas"
          onPointerDown={(e) => {
            if (e.target.closest("button,[role=treeitem]")) return;
            drag.current = [
              e.clientX,
              e.clientY,
              ...offset,
              1300 /
                e.currentTarget.closest(".xdesktop").getBoundingClientRect()
                  .width,
            ];
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            const a = drag.current;
            if (a)
              Offset([
                a[2] + (e.clientX - a[0]) * a[4],
                a[3] + (e.clientY - a[1]) * a[4],
              ]);
          }}
          onLostPointerCapture={() => (drag.current = null)}
        >
          <header>
            <Menu
              label="Project Market research"
              content="Market research　⌄"
              items={projectOptions}
              radio={1}
              checked={[0]}
              select={(j) => {
                if (j) notify(projectOptions[j]);
              }}
            />{" "}
            /
            <Menu
              label={"Run run_8f3a2c, " + run}
              content={
                <>
                  run_8f3a2c <small>{run.toUpperCase()}</small>⌄
                </>
              }
              items={runOptions}
              radio={1}
              checked={[0]}
              select={(j, s) => {
                if (j === 4)
                  navigator.clipboard
                    .writeText("run_8f3a2c")
                    .then(() => notify("Copied"))
                    .catch(() => {});
                else if (j === 5)
                  transferFile("run_8f3a2c", JSON.stringify(events));
                else if (j) notify(s);
              }}
            />
            <div role="group" aria-label="Run controls">
              {!stopped && (
                <button
                  ref={pause}
                  aria-label={run === "Live" ? "Pause run" : "Resume"}
                  onClick={() => {
                    R(run === "Live" ? "Paused" : "Live");
                    notify(
                      run === "Live"
                        ? "Run paused – agents finish their current call, then wait"
                        : "Run resumed",
                    );
                  }}
                >
                  {run === "Live" ? "Ⅱ Pause run" : "▷ Resume"}
                </button>
              )}
              <button
                aria-label={stopped ? "Run again" : "Stop"}
                onClick={() => (stopped ? restart() : R("Stopped"))}
              >
                {stopped ? "Run again" : "▢ Stop"}
              </button>
            </div>
          </header>
          <div
            className="tfTree"
            role="group"
            aria-label="Agent tree"
            style={{
              transform:
                "translate(" +
                offset[0] +
                "px," +
                offset[1] +
                "px) scale(" +
                zoom / 70 +
                ")",
            }}
          >
            <svg viewBox="0 0 898 580">
              {positions.map(([x, y], j) => {
                if (!j) return null;
                const [sx, sy] = positions[parent[j]],
                  active = j !== 16 && j !== 12;
                return (
                  <path
                    key={j}
                    d={
                      parent[j] === 0
                        ? "M" + (sx + 76) + " 69 V84 H" + (x + 76) + " V115"
                        : "M" +
                          (x - 7) +
                          " " +
                          (sy + 69) +
                          " V" +
                          (y + 35) +
                          " H" +
                          x
                    }
                    stroke={active ? "#8bc2ff" : "#ddd"}
                    fill="none"
                  />
                );
              })}
            </svg>
            {agents.map(([groupName, name, , text, model, cost], j) => (
              <div
                key={j}
                ref={(el) => (refs.current[j] = el)}
                role="treeitem"
                aria-label={[
                  name,
                  group(j),
                  status(j),
                  ...(j ? ["started by " + agents[parent[j]][1]] : []),
                ].join(", ")}
                aria-expanded={parent.includes(j)}
                aria-selected={selected === j}
                tabIndex={current === j ? 0 : -1}
                style={{ left: positions[j][0], top: positions[j][1] }}
                onClick={(e) => select(j, e.currentTarget)}
                onKeyDown={(e) => key(e, j)}
                data-status={status(j)}
              >
                <label>{groupName}</label>
                <header>
                  {icon((j % 5) + 1)}
                  <strong>{name}</strong>
                  <b data-status={status(j)}>{status(j)}</b>
                </header>
                <p>{text}</p>
                <footer>
                  {model}
                  <span>
                    {cost.includes(" · ")
                      ? cost.split(" · ")[0] + " · " + duration(j)
                      : cost}
                  </span>
                </footer>
              </div>
            ))}
          </div>
          <div className="tfZoom" role="toolbar" aria-label="Canvas">
            {controls.map((s, j) => (
              <button
                key={j}
                ref={(el) => (toolbar.current[j] = el)}
                aria-label={s}
                tabIndex={j ? -1 : 0}
                onClick={() => control(j)}
                onKeyDown={(e) =>
                  !["ArrowUp", "ArrowDown"].includes(e.key) &&
                  arrows(e, j, 5, (k) => toolbar.current[k].focus())
                }
              >
                {["◎", "↔", "−", zoom + "%", "+"][j]}
              </button>
            ))}
          </div>
        </div>
        <section
          className="tfTrace"
          style={{ height: (fold ? 43 : panel) * unit }}
        >
          {!fold && (
            <HorizontalGrip
              label="Resize run panel"
              value={panel}
              set={H}
              max={662}
              reset={256}
            />
          )}
          <header>
            <Tabs
              items={[
                "Trace",
                "Tokens & cost",
                stopped ? "Events, 2 errors" : "Events, 1 error",
              ]}
              active={fold ? -1 : tab}
              choose={(j) => {
                F(false);
                T(j);
              }}
              label="Run details"
            >
              {(s, j) => (j === 2 ? "Events " + (stopped ? 2 : 1) : s)}
            </Tabs>
            <small>
              ◉　10/17　　◷　{format(time)}　　{" "}
              {Math.round(578.9 + seconds * 0.3)}K　　$2.17
            </small>
            <button
              aria-label={fold ? "Show run panel" : "Fold run panel"}
              aria-expanded={!fold}
              onClick={() => F(!fold)}
            >
              {fold ? "⌃" : "⌄"}
            </button>
          </header>
          {!fold && (
            <div role="tabpanel">
              {tab === 0 ? (
                <>
                  <div className="tfTicks">
                    AGENT · CALL
                    <span>
                      {[
                        "0s",
                        "15s",
                        "30s",
                        "45s",
                        "1m",
                        "1m 15s",
                        "1m 30s",
                        "1m 45s",
                      ].map((s) => (
                        <small key={s}>{s}</small>
                      ))}
                    </span>
                  </div>
                  <div role="tree" aria-label="Trace">
                    {agents.map(([, s], j) => (
                      <React.Fragment key={j}>
                        <div
                          className="tfSpan"
                          tabIndex={0}
                          role="treeitem"
                          aria-expanded={trace === j}
                          aria-label={[s, status(j), duration(j)].join(", ")}
                          onClick={(e) => select(j, e.currentTarget)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") select(j, e.currentTarget);
                          }}
                        >
                          <strong
                            style={{
                              paddingLeft: j ? (parent[j] === 0 ? 12 : 24) : 0,
                            }}
                          >
                            <i
                              className="tfExpand"
                              onClick={(e) => {
                                e.stopPropagation();
                                Expand(trace === j ? -1 : j);
                              }}
                            />
                            {icon((j % 5) + 1)}
                            {s}
                          </strong>
                          <span>
                            <i
                              style={{
                                height: 6,
                                marginLeft:
                                  [
                                    0, 1, 2, 5, 3, 6, 8, 10, 13, 16, 27, 29, 0,
                                    44, 45, 51, 0,
                                  ][j] + "%",
                                width:
                                  status(j) === "Queued"
                                    ? "0"
                                    : j === 0
                                      ? "90%"
                                      : Math.max(
                                          3,
                                          parseFloat(duration(j)) * 0.9,
                                        ) + "%",
                              }}
                            />
                          </span>
                          <small>{duration(j)}</small>
                        </div>
                        {trace === j && (
                          <div className="tfCallLine">
                            {agents[j][4]}　LLM call　{usage[j][2]} tokens
                          </div>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </>
              ) : tab === 1 ? (
                <table>
                  <thead>
                    <tr>
                      {[
                        "Agent",
                        "Model",
                        "Input",
                        "Output",
                        "Cached",
                        "Cost",
                        "Branch",
                      ].map((s) => (
                        <th key={s}>{s}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {usage.map((row, j) => (
                      <tr key={j} onClick={() => S(j)}>
                        {row.map((v, k) => (
                          <td key={k}>{v}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div>
                  {events.map(([at, name, s, type]) => (
                    <button
                      className="tfEvent"
                      key={at + s}
                      aria-label={at + ", " + name + ", " + type + ": " + s}
                      onClick={() => S(agents.findIndex((a) => a[1] === name))}
                    >
                      {at} <strong>{name}</strong> {s}
                      <small>{type}</small>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      </div>
      {selected >= 0 && (
        <BranchDrawer
          {...{ selected, select, close, status }}
          approve={(j) => Review(!!j)}
        />
      )}
      {notice}
    </main>
  );
}
