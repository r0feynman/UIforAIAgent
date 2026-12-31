import React, { useState, useRef, useLayoutEffect, useEffect } from "react";
import { treeKey, TreeTabs, Scope } from "./memory-tasks";
import { files, FileChips } from "./agent-runs";
import { tasks } from "./task-data";
const projects = ["Northwind", "Platform", "Evalkit"];
const ago = (t) =>
  !t
    ? ""
    : t === "now"
      ? "just now"
      : parseInt(t) +
        " " +
        (t.endsWith("m") ? "minute" : "hour") +
        (parseInt(t) > 1 ? "s" : "") +
        " ago";
const visit = (detail) =>
  window.dispatchEvent(new CustomEvent("gallery:navigate", { detail }));
function Progress({ task: t }) {
  return (
    <i
      className="taskProgress"
      style={{
        "--state": t.request ? "#ffa100" : !t.age ? "#0b9ffa" : "#0bc2a3",
        "--pct": (100 * t.progress) / (t.steps.length || 1) + "%",
      }}
      aria-hidden
    />
  );
}
function taskName(t) {
  const n = t.files.length;
  return [
    t.title,
    t.status,
    t.request && "Needs you",
    t.steps.length > 0 && t.progress + " of " + t.steps.length + " steps",
    n > 0 && n + " artifact" + (n === 1 ? "" : "s"),
    t.age && "updated " + ago(t.age),
  ]
    .filter(Boolean)
    .join(", ");
}
function TaskCard({ task: t, go, inbox }) {
  return (
    <section className="taskCard" data-planning={!t.steps.length}>
      <p>{t.desc}</p>
      {t.request && !inbox && (
        <div className="taskDecide opBorder">
          <div>
            <small>Needs you</small>  1 decision waiting<p>{t.request}</p>
          </div>
          <button
            aria-label={"Decide in Inbox: " + t.request}
            onClick={() => {
              visit(244);
              history.replaceState({ ...history.state, task: t.title }, "");
            }}
          >
            Decide
          </button>
        </div>
      )}
      <dl>
        <dt>Status</dt>
        <dd>
          <Progress task={t} />
          {inbox && t.request ? "Waiting on you" : t.status}
          {!!t.steps.length && (
            <em>
              {t.progress}/{t.steps.length}
            </em>
          )}
        </dd>
        <dt>Project</dt>
        <dd>{t.project}</dd>
        <dt>Started</dt>
        <dd>{t.start}</dd>
      </dl>
      {!!t.steps.length && (
        <>
          <h4>Steps</h4>
          <div className="taskSteps">
            {t.steps.map((s, i) => (
              <div
                key={s}
                data-state={
                  i < t.progress ? "done" : i === t.progress ? "here" : "next"
                }
              >
                <i>{i < t.progress ? "✓" : ""}</i>
                {s}
                {t.request && i === t.progress && (
                  <small>{inbox ? "Needs you" : "⚠"}</small>
                )}
              </div>
            ))}
          </div>
        </>
      )}
      {!inbox && (
        <>
          <h4>What happened so far</h4>
          {t.history.map((s) => (
            <div className="taskLog" key={s}>
              {s}
            </div>
          ))}
        </>
      )}
      {!!t.files.length && (
        <>
          <h4>Artifacts  {t.files.length}</h4>
          <FileChips items={t.files} go={go} />
        </>
      )}
      {inbox && t.decided && (
        <>
          <h4>Decided</h4>
          <button onClick={inbox} className="taskDecided opBorder">
            {t.decided[0]}
            <p>{t.decided[1]}</p>
          </button>
        </>
      )}
      {!inbox && t.decided && (
        <>
          <h4>Decided</h4>
          <div className="taskDecided opBorder">
            {t.decided[0]}
            <p>{t.decided[1]}</p>
          </div>
        </>
      )}
      {!inbox && (
        <button
          aria-label="Show agents"
          className="taskAgents"
          onClick={() => visit(211)}
        >
          Show agents  ›
        </button>
      )}
    </section>
  );
}
const staging = [
  ["canary-metrics.csv", "CSV", "9 KB", "15:04"],
  ["deploy.yaml", "YAML", "1.3 KB", "16:00"],
  ["rollout-plan.md", "Markdown", "4.1 KB", "Dec 29"],
  ["smoke-test.md", "Markdown", "2.9 KB", "15:53"],
];
function TaskFolder({ name, go }) {
  const [chosen, choose] = useState("");
  const [sort, order] = useState(0),
    [asc, direction] = useState(true),
    [icons, grid] = useState(false),
    [q, search] = useState(""),
    [menu, more] = useState(false);
  const folder =
    name === "staging"
      ? staging
      : [
          ["summary.md", "Markdown", "1.2 KB", "Today"],
          ["support.md", "Markdown", "3 KB", "Yesterday"],
        ];
  const list = folder
    .filter((r) => r[0].includes(q.toLowerCase()))
    .sort(
      (a, b) =>
        (asc ? 1 : -1) *
        (sort === 2
          ? parseFloat(a[2]) - parseFloat(b[2])
          : a[sort].localeCompare(b[sort])),
    );
  const keys = ["Name", "Size", "Modified"];
  const change = (i) => {
    order(i);
    direction(sort !== i || !asc);
    more(false);
  };
  return (
    <div className="taskFolder">
      <div role="toolbar" aria-label="Folder">
        <button aria-disabled="true" aria-label="Back">
          ‹
        </button>
        <button aria-disabled="true" aria-label="Forward">
          ›
        </button>
        <button aria-current="location" onClick={() => search("")}>
          {name}
        </button>
        <button
          aria-label="As list"
          aria-pressed={!icons}
          onClick={() => grid(false)}
        >
          ☷
        </button>
        <button
          aria-label="As icons"
          aria-pressed={icons}
          onClick={() => grid(true)}
        >
          ⊞
        </button>
        <button
          aria-expanded={menu}
          aria-label="Sort by"
          onClick={() => more(!menu)}
        >
          ⇅⌄
        </button>
      </div>
      {menu && (
        <div role="menu">
          {keys.map((k, i) => (
            <button key={k} onClick={() => change([0, 2, 3][i])}>
              {k}
            </button>
          ))}
        </div>
      )}
      <input
        value={q}
        onChange={(e) => search(e.target.value)}
        placeholder={"Search " + name}
        onKeyDown={(e) => {
          if (e.key === "Escape") search("");
        }}
      />
      {!icons && (
        <div>
          {keys.map((k, i) => {
            let j = [0, 2, 3][i];
            return (
              <button
                key={k}
                aria-label={
                  k +
                  (j === sort
                    ? ", sorted " + (asc ? "ascending" : "descending")
                    : "") +
                  " – sort by " +
                  k.toLowerCase()
                }
                onClick={() => change(j)}
              >
                {k}
              </button>
            );
          })}
        </div>
      )}
      <section
        className={icons ? "grid" : ""}
        role="listbox"
        aria-label={name + ", " + list.length + " items"}
      >
        {list.map((r) => (
          <button
            role="option"
            aria-selected={chosen === r[0]}
            key={r[0]}
            aria-label={r.slice(0, 3).join(", ")}
            onClick={() => choose(r[0])}
            onDoubleClick={() => go(r[0])}
            onKeyDown={(e) => {
              if (e.key === "Enter") go(r[0]);
            }}
          >
            {r[0]}
            {!icons && (
              <>
                <span>{r[2]}</span>
                <span>{r[3]}</span>
              </>
            )}
          </button>
        ))}
      </section>
      {list.length} items
    </div>
  );
}
const examples = {
  "event-schema.json": (
    <pre>
      {JSON.stringify(
        {
          id: "evt_…",
          type: "order.created",
          shop: "northwind-eu",
          at: "2026-11-06T09:41:00Z",
          total: { amount: 129, currency: "EUR" },
        },
        null,
        2,
      )}
    </pre>
  ),
  "benchmarks.csv": [
    ["Model", "Score"],
    ["Small", "87.4"],
    ["Large", "92.1"],
  ],
  "v1-traffic.csv": [
    ["Client", "API", "Share"],
    ["Northwind", "v1", "3%"],
    ["Evalkit", "v1", "1%"],
  ],
  "usage-sample.csv": [
    ["Day", "Events"],
    ["Mon", 514],
    ["Tue", 693],
  ],
  "triage-eval.csv": [
    ["Queue", "Match"],
    ["Support", "94%"],
  ],
  "canary-metrics.csv": [
    ["Window", "Errors"],
    ["5 min", "0.02%"],
  ],
};
function Artifact({ file, ToolEditor, go, current }) {
  const job = tasks.find((t) => t.files.includes(file)) || tasks[0];
  const content = files[file] || examples[file] || (
    <>
      <h1>{file.split(".")[0].replaceAll("-", " ")}</h1>
      <p>{job.desc}</p>
      <ul>
        {job.steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </>
  );
  return (
    <>
      <div className="wtFile">
        <i>▣</i>
        <div>
          {file}
          <small>
            {job.title}
            {file === "staging" ? " · 4 items" : " · Updated Mon"}
          </small>
        </div>
      </div>
      {file.endsWith(".json") || file.endsWith(".yaml") ? (
        content
      ) : !file.includes(".") ? (
        <TaskFolder name={file} go={go} />
      ) : file.endsWith(".png") ? (
        <div className="taskChart">
          {[28, 38, 57, 46, 75, 89, 68].map((v) => (
            <i key={v} style={{ height: v + "%" }} />
          ))}
        </div>
      ) : (
        <ToolEditor
          flat
          current={current}
          item={{
            toolbarLabel: Array.isArray(content) ? "Sheet" : "Formatting",
            title: file,
            type: Array.isArray(content) ? 3 : 1,
            sheetRows: Array.isArray(content) ? content : undefined,
            content: Array.isArray(content) ? undefined : content,
          }}
        />
      )}
    </>
  );
}
export function TaskDock({
  task,
  open,
  show,
  tab,
  setTab,
  tabs,
  setTabs,
  G,
  ResizeHandle,
  ToolStart,
  ToolEditor,
  restore,
  inbox = false,
}) {
  const [width, resize] = useState(380),
    [queries, update] = useState({});
  const strip = useRef(null),
    focus = useRef(false);
  useLayoutEffect(() => {
    if (!focus.current) {
      if (tab === tabs.length - 1)
        strip.current.scrollLeft = strip.current.scrollWidth;
      return;
    }
    focus.current = false;
    const active = strip.current?.querySelector("[aria-selected=true]");
    active?.focus();
    if (active && tab === tabs.length - 1)
      strip.current.scrollLeft = strip.current.scrollWidth;
  }, [tabs, tab]);
  function go(file) {
    const idx = file === "New tab" ? -1 : tabs.indexOf(file);
    if (idx < 0) {
      setTab(tabs.length);
      setTabs([...tabs, file]);
    } else setTab(idx);
  }
  function close(i) {
    if (tabs.length === 1) {
      show(false);
      requestAnimationFrame(() => restore.current?.focus());
      return;
    }
    focus.current = true;
    setTabs(tabs.filter((_, k) => k !== i));
    setTab(
      Math.max(
        0,
        tab - (tab > i || (tab === i && tab === tabs.length - 1) ? 1 : 0),
      ),
    );
  }
  function key(e, i) {
    if (e.key === "Delete") {
      e.preventDefault();
      close(i);
      return;
    }
    const n = tabs.length,
      j = {
        Home: 0,
        End: n - 1,
        ArrowLeft: (i + n - 1) % n,
        ArrowRight: (i + 1) % n,
      }[e.key];
    if (j != null) {
      e.preventDefault();
      if (j !== tab) {
        focus.current = true;
        setTab(j);
      }
    }
  }
  const size = (width * 1300) / 1440 - 4;
  const suggested = inbox
    ? ["staging", "rollout-plan.md", "canary-metrics.csv"]
    : ["staging", "benchmarks.csv", "migration-plan.md"];
  return (
    <div
      className="cwDock wtDock"
      data-open={open}
      style={{ gridTemplateColumns: (open ? size : 0) + "px" }}
    >
      <aside className="wtPanel" inert={!open} style={{ width: size }}>
        <ResizeHandle
          label="task"
          size={width}
          set={resize}
          workspace
          side={-1}
          home={380}
          lo={300}
          hi={520}
        />
        <div className="wtHead">
          <div
            className="wtStrip"
            data-count={tabs.length}
            role="tablist"
            aria-label="Task"
            ref={strip}
          >
            {tabs.map((name, j) => (
              <div className="wtSlot" key={j}>
                <button
                  role="tab"
                  aria-label={name}
                  aria-selected={j === tab}
                  tabIndex={j === tab ? 0 : -1}
                  onClick={() => setTab(j)}
                  onKeyDown={(e) => key(e, j)}
                >
                  <G n={14} z={12} />
                  <span>{name}</span>
                </button>
                <button
                  aria-label={"Close " + name}
                  tabIndex={-1}
                  onClick={() => close(j)}
                >
                  <G n={17} z={9} />
                </button>
              </div>
            ))}
          </div>
          <button aria-label="New tab" onClick={() => go("New tab")}>
            <G n={3} z={14} />
          </button>
          <span style={{ flex: 1 }} />
          <button aria-label="Close task" onClick={() => show(false)}>
            <G n={22} z={14} />
          </button>
        </div>
        {tabs.map((name, j) => (
          <div
            className="wtBody"
            key={j + name}
            role="tabpanel"
            aria-label={name}
            style={{ display: j === tab ? "block" : "none" }}
          >
            {name === task.title ? (
              <TaskCard task={task} go={go} inbox={inbox} />
            ) : name === "New tab" ? (
              <ToolStart
                item={{
                  query: queries[j] || "",
                  suggestions: suggested.map((n, i) => [
                    "",
                    n,
                    inbox
                      ? "Ingest pipeline"
                      : ["Ingest pipeline", "Benchmark suite", "API migration"][
                          i
                        ],
                  ]),
                }}
                change={(v) =>
                  v.type == null
                    ? update({ ...queries, [j]: v.query })
                    : go(suggested[v.type])
                }
              />
            ) : (
              <Artifact
                file={name}
                ToolEditor={ToolEditor}
                go={go}
                current={j === tab}
              />
            )}
          </div>
        ))}
      </aside>
    </div>
  );
}
export function Tasks(props) {
  const { G } = props;
  const [rows, store] = useState(tasks),
    [task, pick] = useState(rows[0]),
    [done, filter] = useState(0),
    [fold, toggle] = useState({}),
    [open, show] = useState(true),
    [tab, setTab] = useState(0),
    [tabs, setTabs] = useState([task.title]);
  const [project, scope] = useState(0),
    [writing, compose] = useState(false),
    [value, type] = useState(""),
    [notice, notify] = useState("");
  const input = useRef(null),
    add = useRef(null),
    restore = useRef(null);
  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => notify(""), 3500);
    return () => clearTimeout(t);
  }, [notice]);
  const visible = rows.filter((r) => !!r.age !== !!done);
  function select(r) {
    pick(r);
    setTabs([
      r.title,
      ...tabs.filter((s) => s !== task.title && s !== r.title),
    ]);
    setTab(0);
    show(true);
  }
  function create() {
    let title = value.trim();
    if (!title) return;
    const t = {
      title,
      desc: title,
      age: "now",
      project: projects[project],
      status: "Planning",
      steps: [],
      history: ["You asked for it – the orchestrator is planning the steps"],
      progress: 0,
      start: "Today",
      files: [],
    };
    store([t, ...rows]);
    select(t);
    toggle({ ...fold, [project]: false });
    filter(0);
    type("");
    input.current.focus();
    notify("Task created in " + t.project);
  }
  return (
    <>
      {!open && (
        <button
          className="arReopen"
          ref={restore}
          aria-label="Open task"
          onClick={() => show(true)}
        >
          <G n={22} z={14} />
        </button>
      )}
      <section className="opMain treeMain">
        <header>
          Tasks <span>{visible.length}</span>
          <TreeTabs names={["Active", "Done"]} idx={done} set={filter} />
          <button
            aria-label="New task"
            ref={add}
            className="memNew"
            aria-expanded={writing}
            style={{ marginRight: open ? 0 : 41 }}
            onClick={() => {
              filter(0);
              compose(!writing);
            }}
          >
            <span aria-hidden>＋</span>New task
          </button>
        </header>
        {writing && (
          <div
            className="memCompose opBorder"
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                compose(false);
                add.current.focus();
              }
            }}
          >
            <G n={14} z={15} />
            <textarea
              autoFocus
              ref={input}
              value={value}
              placeholder="Describe what you want done…"
              rows={1}
              onChange={(e) => type(e.target.value)}
              onKeyDown={(e) => {
                if (
                  e.key === "Enter" &&
                  !e.shiftKey &&
                  !e.nativeEvent.isComposing
                ) {
                  e.preventDefault();
                  create();
                }
              }}
            />
            <Scope
              task
              scope={project}
              set={(n) => {
                scope(n);
                input.current.focus();
              }}
            />
            <button aria-disabled={!value.trim()} onClick={create}>
              Create
            </button>
          </div>
        )}
        <div className="opScroll" role="tree" aria-label="Tasks">
          {projects.map((p, i) => {
            const list = visible.filter((t) => t.project === p);
            return (
              <div key={p} className="treeBlock" role="group">
                <div
                  role="treeitem"
                  aria-level={1}
                  aria-expanded={!fold[i]}
                  aria-label={
                    p +
                    ", " +
                    list.length +
                    " task" +
                    (list.length === 1 ? "" : "s")
                  }
                  tabIndex={
                    !i &&
                    (!visible.includes(task) ||
                      fold[projects.indexOf(task.project)])
                      ? 0
                      : -1
                  }
                  onKeyDown={treeKey}
                  onClick={() => toggle({ ...fold, [i]: !fold[i] })}
                >
                  <span>{fold[i] ? "›" : "⌄"}</span>
                  <G n={1} z={13} />
                  {p}
                  <b>{list.length}</b>
                </div>
                {!fold[i] &&
                  list.map((r, j) => (
                    <div
                      role="treeitem"
                      key={r.title + j}
                      aria-level={2}
                      aria-selected={task === r}
                      tabIndex={task === r ? 0 : -1}
                      aria-label={taskName(r)}
                      onClick={() => select(r)}
                      onKeyDown={treeKey}
                    >
                      <Progress task={r} />
                      <span>
                        {r.title}
                        <i>{r.status}</i>
                      </span>
                      {r.request && <small>Needs you</small>}
                      <em>
                        {!!r.steps.length && r.progress + "/" + r.steps.length}
                      </em>
                      <em>{!!r.files.length && "▧ " + r.files.length}</em>
                      <em>
                        {r.age ||
                          ["2d", "1d", "4d", "3d"][tasks.indexOf(r) - 9]}
                      </em>
                    </div>
                  ))}
              </div>
            );
          })}
        </div>
        {notice && (
          <div className="treeUndo" role="status">
            {notice}
          </div>
        )}
      </section>
      <TaskDock
        {...props}
        {...{ task, open, show, tab, setTab, tabs, setTabs }}
        restore={restore}
      />
    </>
  );
}
