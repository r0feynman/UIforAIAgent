import React, {
  useEffect,
  useRef,
  useLayoutEffect,
  useState as state,
} from "react";
import {
  mails as inbox,
  issues,
  requests,
  billing,
  support,
} from "./worklists-data";

const unit = 1300 / 1440;
const px = (n) => (n * 1300) / 894;
const match = (name, q) => name.toLowerCase().includes(q.trim().toLowerCase());
const toggle = (arr, item) =>
  arr.includes(item) ? arr.filter((a) => a !== item) : [...arr, item];
function move(e, i, len, set) {
  const next = {
    Home: 0,
    End: len - 1,
    ArrowRight: (i + 1) % len,
    ArrowDown: (i + 1) % len,
    ArrowLeft: (i + len - 1) % len,
    ArrowUp: (i + len - 1) % len,
  }[e.key];
  if (next != null) {
    e.preventDefault();
    set(next);
  }
}
function Choice({
  items,
  widths,
  active,
  change,
  label,
  radio = false,
  icons = null,
}) {
  const refs = useRef([]);
  return (
    <div
      className="wlChoice"
      role={radio ? "radiogroup" : "tablist"}
      aria-label={label}
    >
      {items.map((name, j) => (
        <button
          key={j}
          role={radio ? "radio" : "tab"}
          tabIndex={active === j ? 0 : -1}
          aria-checked={radio ? active === j : undefined}
          aria-selected={radio ? undefined : active === j}
          ref={(el) => (refs.current[j] = el)}
          style={{ width: px(widths[j]) }}
          aria-label={name}
          onKeyDown={(e) =>
            move(e, j, items.length, (k) => {
              change(k);
              refs.current[k]?.focus();
            })
          }
          onClick={() => change(j)}
        >
          {icons ? icons[j] : name}
        </button>
      ))}
    </div>
  );
}
function Search({ label, value, set }) {
  return (
    <label className="wlSearch">
      ⚲
      <input
        placeholder={label}
        aria-label={label}
        value={value}
        onChange={(e) => set(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape") set("");
        }}
      />
      {value && (
        <button aria-label="Clear" onClick={() => set("")}>
          ×
        </button>
      )}
    </label>
  );
}
function useMenu() {
  const [open, O] = state(false),
    root = useRef(null);
  useLayoutEffect(() => {
    if (!open) return;
    (
      root.current.querySelector("[role=menuitemradio][aria-checked=true]") ||
      root.current.querySelector(".wlPopup button:not(:disabled)")
    )?.focus({ preventScroll: true });
    function outside(e) {
      if (!root.current?.contains(e.target)) O(false);
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  function close() {
    O(false);
    root.current.querySelector("button")?.focus({ preventScroll: true });
  }
  function keys(e) {
    if (e.key === "Escape") {
      e.stopPropagation();
      close();
      return;
    }
    let options = [
      ...root.current.querySelectorAll(".wlPopup button:not(:disabled)"),
    ].filter((x) => x.getAttribute("data-clear") == null);
    if (!["ArrowLeft", "ArrowRight"].includes(e.key))
      move(e, options.indexOf(e.target), options.length, (k) =>
        options[k]?.focus(),
      );
  }
  return { open, root, close, keys, O };
}
function Menu({
  label,
  items,
  current,
  change,
  children,
  checked,
  side = "right",
}) {
  const { open, root, close, keys, O } = useMenu();
  return (
    <div className="wlMenu" ref={root}>
      <button
        aria-haspopup="menu"
        aria-label={label}
        aria-expanded={open}
        onClick={() => O(!open)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") O(true);
        }}
      >
        {children || label}
      </button>
      {open && (
        <div role="menu" className="wlPopup" data-side={side} onKeyDown={keys}>
          {items.map((s, j) => (
            <button
              key={j}
              role="menuitemradio"
              aria-checked={checked ? !checked.includes(j) : j === current}
              onClick={() => {
                change(j);
                close();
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
function Filter({ groups, chosen, set, title = "Filter", left = false }) {
  const { root, open, close, keys, O } = useMenu(),
    [fold, F] = state([]);
  useEffect(() => {
    if (!open) F([]);
  }, [open]);
  return (
    <div className="wlMenu wlFilter" ref={root}>
      <button
        aria-haspopup="dialog"
        aria-label={
          title + (chosen.length && title === "Type" ? " " + chosen.length : "")
        }
        aria-expanded={open}
        onClick={() => O(!open)}
      >
        ▽ {title}
        {chosen.length && title === "Type" ? " " + chosen.length : ""} ﹀
      </button>
      {open && (
        <div
          className="wlPopup"
          role="dialog"
          aria-label={title}
          data-side={left ? "left" : "right"}
          onKeyDown={keys}
        >
          <header>
            {title}
            <button
              data-clear=""
              disabled={!chosen.length}
              onClick={() => set([])}
            >
              Clear all
            </button>
          </header>
          {Object.entries(groups).map(([name, items]) => {
            const count = items.filter((s) => chosen.includes(s)).length;
            return (
              <React.Fragment key={name}>
                <button
                  aria-expanded={!fold.includes(name)}
                  onClick={() => F(toggle(fold, name))}
                >
                  {name} {items.length}
                  {count
                    ? " " + count + " filter" + (count > 1 ? "s" : "")
                    : ""}
                </button>
                {!fold.includes(name) &&
                  items.map((s) => (
                    <button
                      key={s}
                      role="checkbox"
                      aria-checked={chosen.includes(s)}
                      onClick={() => set(toggle(chosen, s))}
                    >
                      {s}
                    </button>
                  ))}
              </React.Fragment>
            );
          })}
        </div>
      )}
    </div>
  );
}
function Chips({ chosen, set }) {
  return chosen.length ? (
    <div className="wlChips">
      {chosen.map((s) => (
        <button
          key={s}
          aria-label={"Remove " + s}
          onClick={() => set(toggle(chosen, s))}
        >
          {s} ×
        </button>
      ))}
      <button onClick={() => set([])}>Clear filter</button>
    </div>
  ) : null;
}
function useNotice() {
  const [msg, M] = state("");
  useEffect(() => {
    if (msg) {
      let t = setTimeout(() => M(""), 2400);
      return () => clearTimeout(t);
    }
  }, [msg]);
  return [
    msg ? (
      <div className="wlNotice" role="status">
        {msg}
      </div>
    ) : null,
    M,
  ];
}
const sources = [
  ["Brand assets", true, 3],
  ["Hiring", false, 4],
  ["Q3 Campaign", true, 5],
  ["Research", false, 2],
];
const templates = [
  ["Brand-Guidelines", true, "PDF"],
  ["Campaign-Budget", true, "Spreadsheet"],
  ["Design-Book", false, "Document"],
  ["Weekly-Report", false, "Spreadsheet"],
];
function Library({ folders = false, go }) {
  const [source, update] = state(folders ? sources : templates),
    [tab, T] = state(0),
    [desc, D] = state(false),
    [list, L] = state(0),
    [query, Q] = state(""),
    [types, F] = state([]);
  const rows = source
    .filter(
      ([s, shared, type]) =>
        match(s, query) &&
        (!tab || (folders ? shared : !shared) === (tab === 1)) &&
        (!types.length || types.includes(type)),
    )
    .sort(([a], [b]) => a.localeCompare(b) * (desc ? -1 : 1));
  function add() {
    let name = folders ? "Untitled folder" : "Untitled",
      n = source.filter(([s]) => s.startsWith(name)).length;
    update([
      ...source,
      [
        name + (n ? (folders ? " " : "-") + (n + 1) : ""),
        false,
        folders ? 0 : "Document",
      ],
    ]);
    T(0);
    Q("");
    F([]);
  }
  return (
    <section className={folders ? "wlFolders" : "wlTemplates"}>
      <h3>
        {folders ? "FOLDERS" : "FILE TEMPLATES"}　{rows.length}
      </h3>
      <header>
        <Choice
          label={folders ? "Folders" : "File templates"}
          items={
            folders
              ? ["All", "Shared", "Private"]
              : ["All", "Mine", "Shared with me"]
          }
          active={tab}
          change={T}
          widths={folders ? [22, 39, 39] : [22, 31, 72]}
        />
        {!folders && (
          <Filter
            groups={{ Type: ["Document", "PDF", "Spreadsheet"] }}
            title="Type"
            chosen={types}
            set={F}
          />
        )}
        <button
          className="wlSort"
          aria-label={
            desc ? "Sorted Z to A – sort A to Z" : "Sorted A to Z – sort Z to A"
          }
          onClick={() => D(!desc)}
        >
          ⇅
        </button>
        {folders && (
          <Choice
            radio
            items={["Grid", "List"]}
            icons={["⊞", "☰"]}
            widths={[17, 17]}
            label="View"
            active={list}
            change={L}
          />
        )}
        <Search
          label={folders ? "Search folders..." : "Search templates..."}
          value={query}
          set={Q}
        />
        <button
          className={folders ? "wlBlack" : "wlCreate"}
          aria-label={folders ? "Create folder" : "Add template"}
          onClick={add}
        >
          ＋ {folders ? "Create folder" : "Add template"}
        </button>
      </header>
      <Chips chosen={types} set={F} />
      <div className="wlTiles" data-list={list === 1}>
        {rows.map(([s, shared, type]) => {
          let mode = shared ? "Shared" : "Private",
            ext = { PDF: "PDF", Spreadsheet: "XLS", Document: "DOC" }[type],
            by = shared ? "Jonas Weber" : "Alex Morgan";
          if (folders)
            return (
              <button key={s} onClick={() => go(s)}>
                <i />
                <div>
                  {s}
                  <small>
                    {mode} · {type} files
                  </small>
                </div>
              </button>
            );
          return (
            <button key={s} title={s}>
              <div>
                <i data-ext={ext}>
                  <b>{ext}</b>
                </i>
              </div>
              {s}
              <small>
                {type} · {by}　{mode}
              </small>
            </button>
          );
        })}
      </div>
      {!rows.length && (
        <p>
          No {folders ? "folders" : "templates"} found
          <br />
          Nothing matches “{query}”.
        </p>
      )}
    </section>
  );
}
function Files({ go }) {
  return (
    <main className="cwMain wlFiles">
      <h1>Files</h1>
      <p>
        See files you recently used in chats and manage files saved in folders.
        Learn more
      </p>
      <Library folders go={go} />
      <Library />
    </main>
  );
}
const priorities = [
  "Low priority",
  "Medium priority",
  "High priority",
  "Completed",
];
const states = ["Ready for review", "Needs attention", "In progress", "Fixed"];
function IssueFields({ entry, set }) {
  let [id, , , status, lane] = entry;
  return (
    <aside>
      {[
        ["Status", states, states.indexOf(status), 3],
        ["Priority", priorities, lane, 4],
        [
          "Assignee",
          ["Nobody", "JW Jonas Weber", "LB Lea Braun", "AM Alex Morgan"],
          entry[7] ?? (id === 101 ? 1 : id === 102 ? 2 : 0),
          7,
        ],
        [
          "Labels",
          ["None", "Auth", "Billing", "Product"],
          entry[8] ?? (id ? 1 : 0),
          8,
        ],
        [
          "Project",
          ["None", "Checkout revamp", "Onboarding"],
          entry[9] ?? (id === 102 ? 2 : id ? 1 : 0),
          9,
        ],
      ].map(([name, items, current, index]) => (
        <div key={name}>
          <small>{name}</small>
          <Menu
            label={name === "Labels" && id ? "Edit labels" : items[current]}
            items={items}
            current={current}
            change={(k) => {
              if (k >= 0) set(index, index === 3 ? items[k] : k);
            }}
          >
            {items[current]}
          </Menu>
        </div>
      ))}
    </aside>
  );
}
function TaskDialog({ lane, close, add }) {
  const [row, R] = state([0, "", "", "In progress", lane, 0, 0]),
    [large, L] = state(false),
    [again, A] = state(false),
    input = useRef(null),
    file = useRef(null);
  function set(index, value) {
    let v = [...row];
    v[index] = value;
    R(v);
  }
  function submit() {
    if (!row[1].trim()) return;
    add(row);
    if (again) {
      set(1, "");
      input.current.focus();
    } else close();
  }
  return (
    <div
      className="wlMask"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
        if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) submit();
      }}
    >
      <div
        role="dialog"
        className="wlTaskDialog"
        data-large={large}
        aria-label="Create task"
        aria-modal="true"
      >
        <header>
          <div>
            Create task
            <small>Goes to the {priorities[row[4]].toLowerCase()} column</small>
          </div>
          <button
            aria-label={large ? "Smaller window" : "Bigger window"}
            onClick={() => L(!large)}
          >
            ⤢
          </button>
          <button aria-label="Close" onClick={close}>
            ×
          </button>
        </header>
        <div className="wlIssueBody">
          <div>
            <label>
              Title
              <input
                ref={input}
                autoFocus
                value={row[1]}
                onChange={(e) => set(1, e.target.value)}
                placeholder="What needs to happen?"
              />
            </label>
            <label>
              Description
              <textarea
                placeholder="Add details, steps or links…"
                value={row[2]}
                onChange={(e) => set(2, e.target.value)}
              />
            </label>
            <button onClick={() => file.current.click()}>Attach files</button>
            <input
              hidden
              multiple
              type="file"
              ref={file}
              onChange={(e) => set(6, e.target.files.length)}
            />
          </div>
          <IssueFields entry={row} set={set} />
        </div>
        <footer>
          <button
            role="switch"
            aria-checked={again}
            aria-label=""
            onClick={() => A(!again)}
          >
            {again ? "◉" : "○"}
          </button>
          Create another<button onClick={close}>Cancel</button>
          <button
            className="wlBlack"
            disabled={!row[1].trim()}
            onClick={submit}
          >
            Create task ⌘↵
          </button>
        </footer>
      </div>
    </div>
  );
}
function Kanban() {
  const [notice, publish] = useNotice(),
    [data, D] = state(issues),
    [fav, F] = state(false),
    [filter, H] = state([]),
    [sort, B] = state(0),
    [tab, T] = state(0),
    [list, L] = state(0),
    [dialog, M] = state(-1),
    [detail, J] = state(-1),
    [subs, U] = state(["Reproduce it on staging", "Write a fix and a test"]),
    [adding, Add] = state(false),
    [comment, Q] = state(""),
    [notes, N] = state({}),
    [notify, P] = state(true);
  const origin = useRef(null),
    cardRefs = useRef({}),
    file = useRef(null),
    drag = useRef(null),
    content = useRef(null);
  const finished = data.filter((r) => r[4] === 3).length,
    row = data[detail];
  function open(i, target) {
    origin.current = target;
    J(i);
  }
  useEffect(() => {
    if (!row) return;
    // A removed sub-issue input returns focus to the document.
    function exit(e) {
      if (e.key === "Escape" && e.target === document.body) {
        e.preventDefault();
        e.stopPropagation();
        close();
      }
    }
    document.addEventListener("keydown", exit, true);
    return () => document.removeEventListener("keydown", exit, true);
  }, [row]);
  function close() {
    Add(false);
    M(-1);
    J(-1);
    requestAnimationFrame(() => {
      let t = origin.current;
      (t?.isConnected ? t : cardRefs.current[t?.dataset?.id])?.focus({
        preventScroll: true,
      });
    });
  }
  useLayoutEffect(() => {
    if (row) content.current?.focus({ preventScroll: true });
  }, [!!row]);
  function update(index, value) {
    D(
      data.map((v, j) => {
        if (j !== detail) return v;
        let a = [...v];
        a[index] = value;
        if (index === 4 && value === 3) a[3] = "Fixed";
        return a;
      }),
    );
  }
  function task(j) {
    return (
      <button
        key={j}
        className={j < 0 ? "wlBlack" : "wlAdd"}
        aria-label={j < 0 ? "New task" : "New task in " + priorities[j]}
        onClick={(e) => {
          origin.current = e.currentTarget;
          M(Math.max(0, j));
        }}
      >
        ＋ New task
      </button>
    );
  }
  const star = (
    <button
      className="wlFav"
      aria-label={fav ? "Remove from favorites" : "Add to favorites"}
      onClick={() => F(!fav)}
    >
      {fav ? "★" : "☆"}
    </button>
  );
  if (row)
    return (
      <main
        className="cwMain wlBoard"
        onKeyDown={(e) => {
          if (e.key === "Escape") close();
        }}
      >
        <header>
          Inbox / <button onClick={close}>Overview</button> / #{row[0]} {row[1]}{" "}
          {star}
          <span style={{ marginLeft: "auto" }}>
            {detail + 1} / {data.length}
          </span>
          <button
            aria-label="Previous issue"
            disabled={!detail}
            onClick={() => J(detail - 1)}
          >
            ←
          </button>
          <button
            aria-label="Next issue"
            disabled={detail === data.length - 1}
            onClick={() => J(detail + 1)}
          >
            →
          </button>
          <button aria-label="Close issue" onClick={close}>
            ×
          </button>
        </header>
        <div
          className="wlIssueBody"
          tabIndex={-1}
          aria-label={"Issue #" + row[0]}
          ref={content}
        >
          <section>
            <textarea
              aria-label="Title"
              value={row[1]}
              onChange={(e) => update(1, e.target.value)}
            />
            <textarea
              aria-label="Description"
              value={row[2]}
              onChange={(e) => update(2, e.target.value)}
            />
            <header>
              <button onClick={() => file.current.click()}>Attach</button>
              <button
                onClick={() =>
                  navigator.clipboard
                    .writeText(location.href + "-" + row[0])
                    .catch(() => {})
                }
              >
                Copy link
              </button>
            </header>
            <input
              type="file"
              hidden
              ref={file}
              onChange={(e) => update(6, row[6] + e.target.files.length)}
            />
            <h3>Sub-issues</h3>
            {subs.map((s, j) => (
              <label key={j}>
                <input type="checkbox" defaultChecked={!j} />
                {s}
              </label>
            ))}
            {adding ? (
              <input
                autoFocus
                aria-label="New sub-issue"
                placeholder="New sub-issue"
                onKeyDown={(e) => {
                  if (["Escape", "Enter"].includes(e.key)) {
                    e.stopPropagation();
                    if (e.key === "Enter" && e.currentTarget.value.trim())
                      U([...subs, e.currentTarget.value]);
                    Add(false);
                  }
                }}
              />
            ) : (
              <button onClick={() => Add(true)}>Add sub-issue</button>
            )}
            <header>
              <h3>Activity</h3>
              <button aria-pressed={notify} onClick={() => P(!notify)}>
                {notify ? "Unsubscribe" : "Subscribe"}
              </button>
            </header>
            <p>JW　Jonas Weber created the issue · 3 days ago</p>
            <p>
              TF　Tom Fischer set the priority to{" "}
              {priorities[row[4]].toLowerCase()} · 2 days ago
            </p>
            <p>LB　Lea Braun　Yesterday</p>
            <p>I can reproduce it on staging – the logs are attached.</p>
            {notes[detail]?.map((n, j) => (
              <p key={j}>{n}</p>
            ))}
            <textarea
              aria-label="Comment"
              placeholder="Comment"
              value={comment}
              onChange={(e) => Q(e.target.value)}
            />
            <header>
              <button
                aria-label="Attach a file"
                onClick={() => file.current.click()}
              >
                ＋
              </button>
              <button
                aria-label="Send comment"
                disabled={!comment.trim()}
                onClick={() => {
                  N({
                    ...notes,
                    [detail]: [...(notes[detail] || []), comment],
                  });
                  Q("");
                }}
              >
                ↑
              </button>
            </header>
          </section>
          <div>
            <h3>Details</h3>
            <IssueFields entry={row} set={update} />
            <small>#{row[0]} · created 3 days ago</small>
          </div>
        </div>
      </main>
    );
  return (
    <main className="cwMain wlBoard">
      <header>
        Inbox　/　Overview{star}
        <Menu
          label={"Filter" + (filter.length ? " " + filter.length : "")}
          items={priorities}
          current={priorities.findIndex((_, j) => !filter.includes(j))}
          checked={filter}
          change={(j) => H(toggle(filter, j))}
        >
          ▽ Filter {filter.length || ""}
        </Menu>
        <Menu
          label="Sort by"
          items={["Manual", "Title", "Most comments"]}
          current={sort}
          change={(j) => B(j)}
        >
          ⇅ Sort by ﹀
        </Menu>
        <Choice
          radio
          items={["Board", "List"]}
          widths={[38, 29]}
          label="View"
          active={list}
          change={L}
        />
      </header>
      <header>
        <Choice
          label="Issues"
          items={[
            "All tasks " + data.length,
            "Open " + (data.length - finished),
            "Completed " + finished,
          ]}
          widths={[58, 42, 63]}
          active={tab}
          change={T}
        />
        {task(-1)}
      </header>
      <div className="wlColumns" data-list={!!list}>
        {priorities.map((p, j) => {
          if (
            filter.includes(j) ||
            (tab === 1 && j === 3) ||
            (tab === 2 && j !== 3)
          )
            return null;
          const entries = data
            .filter((r) => r[4] === j)
            .sort((a, b) =>
              sort === 1
                ? a[1].localeCompare(b[1])
                : sort === 2
                  ? b[5] - a[5]
                  : 0,
            );
          return (
            <section
              key={j}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                let from = drag.current;
                if (from == null) return;
                D(
                  data.map((r, k) =>
                    k === from
                      ? [
                          ...r.slice(0, 3),
                          j === 3 ? "Fixed" : r[4] === 3 ? "In progress" : r[3],
                          j,
                          ...r.slice(5),
                        ]
                      : r,
                  ),
                );
                drag.current = null;
              }}
            >
              <header>
                <i>{j === 3 ? "✓" : "▴"}</i>
                {p}
                <small>{entries.length}</small>
              </header>
              {entries.map((r) => {
                let [id, title, description, status, , comments, files] = r;
                let index = data.indexOf(r);
                return (
                  <div
                    key={id}
                    role="button"
                    tabIndex={0}
                    draggable
                    data-id={id}
                    ref={(el) => (cardRefs.current[id] = el)}
                    aria-label={!list ? title : undefined}
                    className="wlIssue"
                    onDragStart={(e) => {
                      drag.current = index;
                      e.dataTransfer.setData("text/plain", title);
                    }}
                    onDragEnd={() => (drag.current = null)}
                    onClick={(e) => open(index, e.currentTarget)}
                    onKeyDown={(e) => {
                      if (["Enter", " "].includes(e.key)) {
                        e.preventDefault();
                        open(index, e.currentTarget);
                      }
                    }}
                  >
                    {list ? <small>#{id}</small> : <i aria-hidden />}
                    <strong>{title}</strong>
                    <p>{description}</p>
                    <footer>
                      <span>{status}</span>
                      <small>{comments}</small>
                      {!!files && <small>{files}</small>}
                    </footer>
                  </div>
                );
              })}
              {!list && task(j)}
            </section>
          );
        })}
      </div>
      {notice}
      {dialog >= 0 && (
        <TaskDialog
          lane={dialog}
          close={close}
          add={(a) => {
            D([...data, [101 + data.length, ...a.slice(1)]]);
            publish("#" + (101 + data.length) + " created");
          }}
        />
      )}
    </main>
  );
}
function narrowBy(groups, filters, values) {
  return Object.values(groups).every((names) => {
    let set = names.filter((n) => filters.includes(n));
    return !set.length || set.some((n) => values.includes(n));
  });
}
function PullRequests({ setCounts }) {
  const [phase, Tick] = state(0);
  useEffect(() => {
    let timers = [2, 4, 6, 8].map((s, j) =>
      setTimeout(() => Tick(j + 1), s * 1000),
    );
    return () => timers.forEach(clearTimeout);
  }, []);
  useEffect(
    () => setCounts({ "Pull requests": phase >= 2 ? 11 : 10 }),
    [phase],
  );
  const incoming = [
    487,
    "Let owners pick their own alert threshold",
    "Codex",
    "feat/usage-alert-threshold into feat/usage-alerts-email",
    phase === 4 ? "Needs you" : "Review required",
    "feature",
    phase === 4 ? "6/6 passed" : phase === 3 ? "4/6" : "0/6",
    "+96",
    "−7",
    "now",
  ];
  const live = [
    ...(phase >= 2 ? [incoming] : []),
    ...requests.map((r) =>
      phase && r[0] === 485
        ? [...r.slice(0, 6), "6/6 passed", r[7], r[8], "now"]
        : r,
    ),
  ];

  const [tab, T] = state(0),
    [query, Q] = state(""),
    [filters, F] = state([]),
    [notice, N] = useNotice(),
    refs = useRef([]);
  const groups = {
    Status: tab === 2 ? ["Merged", "Not merged"] : ["Ready", "Draft"],
    Author: [
      "Claude Code",
      "Theo Park",
      "Codex",
      "Lena Fischer",
      "Mara Lindqvist",
      "Noah Kim",
      "Jonas Weber",
      "Sofia Reyes",
    ],
    Label: ["feature", "refactor", "bug", "deps", "spike"],
    Checks: ["Passing", "Failing", "Running"],
  };
  const rows = live.filter(
    ([no, title, who, branch, status, label, checks], j) =>
      ["Closed", "Merged"].includes(status) === (tab === 2) &&
      (tab !== 1 || status === "Needs you") &&
      match([title, who, branch, "#" + no, label].join(" "), query) &&
      narrowBy(groups, filters, [
        who,
        label,
        tab === 2
          ? status === "Merged"
            ? "Merged"
            : "Not merged"
          : status === "Draft"
            ? "Draft"
            : "Ready",
        checks.includes("passed")
          ? "Passing"
          : checks.includes("failing")
            ? "Failing"
            : checks === "No checks yet"
              ? ""
              : "Running",
      ]),
  );
  return (
    <main className="cwMain wlPull">
      <header>
        web　/　Pull requests
        <button
          className="wlBlack"
          aria-label="New pull request"
          onClick={() => N("New pull request – pick a branch to compare")}
        >
          ＋ New pull request
        </button>
      </header>
      <header>
        <Choice
          radio
          label="Which pull requests"
          items={["Open", "Needs you " + (phase === 4 ? 4 : 3), "Closed"]}
          widths={[35, 65, 42]}
          active={tab}
          change={(k) => {
            T(k);
            F([]);
            Q("");
          }}
        />
        <Filter groups={groups} chosen={filters} set={F} />
        <Search label="Search pull requests" value={query} set={Q} />
      </header>
      <Chips chosen={filters} set={F} />
      <div role="table" aria-label="Pull requests in web">
        <div role="row">
          {[
            "main",
            "Pull request",
            "Checks",
            "Review",
            "Changes",
            "Updated",
          ].map((s) => (
            <div role="columnheader" key={s}>
              {s}
            </div>
          ))}
        </div>
        {rows.map(
          (
            [no, title, who, branch, status, label, checks, plus, minus, time],
            j,
          ) => {
            const visit = () => N("Opens #" + no + " – " + title);
            return (
              <div
                key={no}
                role="row"
                aria-label={
                  "#" +
                  no +
                  " " +
                  title +
                  ", by " +
                  who +
                  ", " +
                  branch +
                  ", " +
                  status
                }
                ref={(el) => (refs.current[j] = el)}
                tabIndex={0}
                onClick={visit}
                onKeyDown={(e) => {
                  if (["Enter", " "].includes(e.key)) {
                    e.preventDefault();
                    visit();
                  } else if (["Home", "End"].includes(e.key)) {
                    e.preventDefault();
                  } else if (["ArrowDown", "ArrowUp"].includes(e.key)) {
                    e.preventDefault();
                    refs.current[j + (e.key === "ArrowDown" ? 1 : -1)]?.focus();
                  }
                }}
              >
                <div role="cell">
                  <i
                    data-level={
                      no === 485 ? 1 : no === 483 ? 3 : no === 481 ? 2 : 0
                    }
                  />
                </div>
                <div role="cell">
                  <b className="wlAvatar" aria-label={who}>
                    {who
                      .split(" ")
                      .map((s) => s[0])
                      .join("")}
                  </b>
                  <strong>{title}</strong>
                  <em data-name={label}>{label}</em>
                  <small>#{no}</small>
                </div>
                <div role="cell">
                  <em
                    aria-label={checks}
                    title={checks}
                    data-name={checks.includes("failing") ? "bug" : "pass"}
                  >
                    {checks === "No checks yet"
                      ? ""
                      : checks.includes("passed")
                        ? "✓"
                        : checks.includes("failing")
                          ? "× " + checks
                          : "◐ " + checks}
                  </em>
                </div>
                <div role="cell">
                  <em data-name={status}>{status}</em>
                </div>
                <div role="cell">
                  <span>{plus}</span>
                  <span>{minus}</span>
                </div>
                <div role="cell">{time}</div>
              </div>
            );
          },
        )}
        {!rows.length && <p>No pull requests found</p>}
      </div>
      {notice}
    </main>
  );
}
const mailGroups = {
  Label: ["Customer", "Billing", "Product", "Partner", "Team", "Security"],
  Status: ["Unread", "Has attachment"],
};
function Mail({ ResizeHandle, setCounts }) {
  const [addr, A] = state(0),
    [filter, F] = state([]),
    [smart, S] = state(true),
    [fold, H] = state([]),
    [picked, P] = state([]),
    [focused, Focus] = state(0),
    [unread, U] = state([0, 1, 3, 4]),
    [hidden, D] = state([]),
    [star, B] = state([4]),
    [open, O] = state(false),
    [tabs, T] = state([]),
    [active, J] = state(-1),
    [width, W] = state(400),
    [draft, L] = state(true),
    [notice, N] = useNotice(),
    [ai, G] = state(false),
    [to, Y] = state(false),
    [body, V] = state(""),
    [busy, R] = state(false),
    [model, M] = state(0),
    [sender, Z] = state(0);
  const drafts = useRef({}),
    file = useRef(null),
    aiBtn = useRef(null),
    back = useRef(null);
  useEffect(() => {
    const id = setTimeout(() => L(false), 5300);
    return () => clearTimeout(id);
  }, []);
  useEffect(() => setCounts({ Inbox: unread.length || "" }), [unread]);
  const addresses = [
    "hello@affectui.com",
    "support@affectui.com",
    "billing@affectui.com",
  ];
  const mails = [inbox, support, billing][addr],
    needs = [3, 2, 0][addr],
    afterDrafts = [7, 2, 2][addr];
  const ids = mails
    .map((_, j) => j)
    .filter(
      (j) =>
        !hidden.includes(j) &&
        narrowBy(mailGroups, filter, [
          mails[j][4],
          mails[j][6] ? "Has attachment" : "",
          unread.includes(j) ? "Unread" : "",
        ]),
    );
  const groups = smart
    ? [
        ids.filter((j) => j < needs),
        ids.filter((j) => j >= needs && j < afterDrafts),
        ids.filter((j) => j >= afterDrafts),
      ]
    : addr
      ? [ids]
      : [[3, 0, 4, 1, 5, 2, 6, 7, 8, 9, 10].filter((j) => ids.includes(j))];
  function show(j) {
    if (j >= 0) U(unread.filter((n) => n !== j));
    if (!tabs.includes(j)) T([...tabs, j]);
    drafts.current[active] = body;
    V(drafts.current[j] || "");
    G(false);
    J(j);
    O(true);
  }
  function remove(j) {
    let next = tabs.filter((n) => n !== j);
    T(next);
    if (active === j) J(next.at(-1) ?? -1);
  }
  function action(label, rows) {
    if (["Archive", "Delete", "Snooze until tomorrow"].includes(label))
      D([...hidden, ...rows]);
    U(
      label === "Mark as unread"
        ? [...new Set([...unread, ...rows])]
        : unread.filter((j) => !rows.includes(j)),
    );
    P([]);
    if (rows.includes(active)) {
      remove(active);
      back.current?.focus();
    }
  }
  const title = (j) => (j === -2 ? "New mail" : mails[j]?.[2] || "Mail");
  const current = mails[active];
  function reply() {
    R(true);
    setTimeout(() => {
      V(
        "Hi " +
          (current?.[1].split(" ")[0] || "there") +
          ", thanks for your message. I’ll check the details and get back to you shortly.",
      );
      R(false);
    }, 1500);
  }
  return (
    <>
      <main className="cwMain wlMail">
        <header>
          Mail　/　Inbox
          {!open && (
            <button aria-label="Open mail" ref={back} onClick={() => O(true)}>
              ◫
            </button>
          )}
        </header>
        <header>
          <Menu
            side="left"
            label={addresses[addr]}
            items={addresses}
            current={addr}
            change={(next) => {
              if (next === addr) return;
              A(next);
              U([[0, 1, 3, 4], [0, 1], [0]][next]);
              P([]);
              H([]);
              D([]);
              F([]);
              J(-1);
              T([]);
              B(next ? [] : [4]);
              O(false);
              drafts.current = {};
            }}
          >
            ✉ {addresses[addr]} ﹀
          </Menu>
          {picked.length ? (
            <>
              {picked.length} selected
              {["Archive", "Mark as read", "Mark as unread"].map((s) => (
                <button key={s} onClick={() => action(s, picked)}>
                  {s}
                </button>
              ))}
            </>
          ) : (
            <Filter groups={mailGroups} chosen={filter} set={F} left />
          )}
          <span>⁙　Smart inbox</span>
          <button
            role="switch"
            aria-label="Smart inbox"
            aria-checked={smart}
            onClick={() => S(!smart)}
          >
            <i />
          </button>
          <button
            aria-label="New mail"
            className="wlBlack"
            onClick={() => show(-2)}
          >
            ⊕ New mail
          </button>
        </header>
        <Chips chosen={filter} set={F} />
        <table>
          <thead>
            <tr>
              <th>
                <input
                  type="checkbox"
                  aria-label="Select all mail in view"
                  checked={!!ids.length && ids.every((n) => picked.includes(n))}
                  onChange={(e) => P(e.target.checked ? ids : [])}
                />
              </th>
              <th>From</th>
              <th>Message</th>
              <th>Label</th>
              <th>Received</th>
            </tr>
          </thead>
          {groups.map((set, k) => {
            let group = ["Needs you", "Reply drafted", "Updates"][k];
            return !set.length ? null : (
              <tbody key={k}>
                {smart && (
                  <tr>
                    <th colSpan={5}>
                      <button
                        aria-label={group + " " + set.length}
                        aria-expanded={!fold.includes(k)}
                        style={{ width: px([98, 109, 90][k]) }}
                        onClick={() => H(toggle(fold, k))}
                      >
                        {group} {set.length}
                      </button>
                    </th>
                  </tr>
                )}
                {(!smart || !fold.includes(k)) &&
                  set.map((j) => {
                    let [abbr, name, subject, text, label, time, attach] =
                        mails[j],
                      checked = picked.includes(j);
                    return (
                      <tr
                        key={j}
                        tabIndex={
                          j === focused ||
                          (!set.includes(focused) && j === set[0])
                            ? 0
                            : -1
                        }
                        aria-selected={j === active && open}
                        onFocus={(e) => {
                          if (e.target === e.currentTarget) Focus(j);
                        }}
                        data-unread={unread.includes(j)}
                        data-active={checked || (j === active && open)}
                        onClick={() => show(j)}
                        onKeyDown={(e) => {
                          if (e.target !== e.currentTarget) return;
                          if (e.key === "Enter") show(j);
                          else if (e.key === " ") {
                            e.preventDefault();
                            P(toggle(picked, j));
                          } else if (["ArrowDown", "ArrowUp"].includes(e.key)) {
                            e.preventDefault();
                            let all = [
                              ...e.target
                                .closest("table")
                                .querySelectorAll("tr[tabindex]"),
                            ];
                            all[
                              all.indexOf(e.target) +
                                (e.key === "ArrowDown" ? 1 : -1)
                            ]?.focus();
                          }
                        }}
                      >
                        <td>
                          <input
                            type="checkbox"
                            tabIndex={-1}
                            aria-label={"Select mail from " + name}
                            checked={checked}
                            onClick={(e) => e.stopPropagation()}
                            onChange={() => P(toggle(picked, j))}
                          />
                        </td>
                        <td>
                          <span className="wlAvatar">{abbr}</span> {name}
                        </td>
                        <td>
                          {smart && j >= needs && j < afterDrafts && (
                            <em data-name="feature">
                              {j === 3 && draft ? "Drafting" : "Draft ready"}
                            </em>
                          )}{" "}
                          <strong>{subject}</strong> <span>{text}</span>
                        </td>
                        <td>
                          {label && <em data-name={label}>{label}</em>}
                          {attach && <small>{attach}</small>}
                        </td>
                        <td>
                          {star.includes(j) && <small>Starred</small>}
                          {time}
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            );
          })}
        </table>
        {notice}
      </main>
      {open && (
        <aside className="wlMailPanel" style={{ width: width * unit - 6 }}>
          <ResizeHandle
            label="mail"
            home={400}
            lo={320}
            hi={600}
            side={-1}
            workspace
            size={width}
            set={W}
          />
          <header>
            <div role="tablist" aria-label="Mail">
              {(tabs.length ? tabs : [-1]).map((n) => (
                <div key={n}>
                  <button
                    role="tab"
                    aria-selected={active === n}
                    aria-label={title(n)}
                    onClick={() => {
                      if (n !== -1) show(n);
                    }}
                  >
                    {title(n)}
                  </button>
                  {n !== -1 && (
                    <button
                      aria-label={"Close " + title(n)}
                      onClick={() => remove(n)}
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}
            </div>
            <button aria-label="Close mail" onClick={() => O(false)}>
              ◫
            </button>
          </header>
          <section role="tabpanel">
            {active === -1 ? (
              <p>
                No mail open
                <br />
                Pick a mail to open it here
              </p>
            ) : (
              <>
                {current ? (
                  <>
                    <header>
                      {[
                        "Archive",
                        "Delete",
                        "Mark as unread",
                        "Snooze until tomorrow",
                        "Star",
                        "Forward",
                      ].map((s, j) => (
                        <button
                          key={s}
                          aria-label={s}
                          onClick={() =>
                            j === 4
                              ? B(toggle(star, active))
                              : j === 5
                                ? show(-2)
                                : action(s, [active])
                          }
                        >
                          {["▣", "⌦", "✉", "◷", "☆", "↗"][j]}
                        </button>
                      ))}
                    </header>
                    <h2>{title(active)}</h2>
                    <b>{current[1]}</b>
                    <small>
                      　to {addresses[addr]}　{current[5]}
                    </small>
                    <p>{current[3]}</p>
                    {active === 0 && (
                      <>
                        <h3>Why it needs you</h3>
                        <p>Only you can approve a discount on $48k.</p>
                      </>
                    )}
                  </>
                ) : (
                  <>
                    <header>
                      From{" "}
                      <Menu
                        label="A Alex Morgan"
                        current={sender}
                        items={addresses}
                        change={Z}
                      >
                        A Alex Morgan
                      </Menu>
                    </header>
                    <header>
                      To{" "}
                      {to ? (
                        <input autoFocus placeholder="Email address" />
                      ) : (
                        <button onClick={() => Y(true)}>Add</button>
                      )}
                    </header>
                    <input placeholder="Subject" aria-label="Subject" />
                  </>
                )}
                <textarea
                  aria-label={current ? "Reply to " + current[1] : "Message"}
                  value={body}
                  onChange={(e) => V(e.target.value)}
                />
                {ai && (
                  <header>
                    <input
                      autoFocus
                      onKeyDown={(e) => {
                        if (e.key === "Escape") {
                          G(false);
                          aiBtn.current?.focus();
                        }
                      }}
                      aria-label="What Mail agent should write"
                      placeholder="What Mail agent should write"
                    />
                    <button
                      onClick={() => {
                        reply();
                        G(false);
                      }}
                    >
                      Write it
                    </button>
                  </header>
                )}
                <footer>
                  <button
                    aria-label="Attach a file"
                    onClick={() => file.current.click()}
                  >
                    ＋
                  </button>
                  <input type="file" hidden ref={file} />
                  {current ? (
                    <button onClick={reply} disabled={busy}>
                      {busy ? "Writing a reply…" : "Draft reply"}
                    </button>
                  ) : (
                    <>
                      <button
                        title="Mail agent"
                        ref={aiBtn}
                        aria-expanded={ai}
                        onClick={() => G(!ai)}
                      >
                        Draft with AI
                      </button>
                      <Menu
                        label={"Model: " + ["Opus 5.5", "Sonnet 5.5"][model]}
                        items={["Opus 5.5", "Sonnet 5.5"]}
                        current={model}
                        change={M}
                      >
                        ◉
                      </Menu>
                    </>
                  )}
                  <button
                    disabled={!body.trim()}
                    onClick={() => {
                      remove(active);
                      V("");
                      N("Sent");
                    }}
                  >
                    Send
                  </button>
                </footer>
              </>
            )}
          </section>
        </aside>
      )}
    </>
  );
}
export function Worklists({ i, rail, ResizeHandle }) {
  const [counts, setCounts] = state({});
  function go(name) {
    window.dispatchEvent(new CustomEvent("gallery:navigate", { detail: 243 }));
    if (location.hash === "#folder")
      history.replaceState({ ...history.state, folder: name }, "");
  }
  return (
    <>
      {rail(counts)}
      {i === 242 ? (
        <Files go={go} />
      ) : i === 246 ? (
        <Kanban />
      ) : i === 247 ? (
        <Mail setCounts={setCounts} ResizeHandle={ResizeHandle} />
      ) : (
        <PullRequests setCounts={setCounts} />
      )}
    </>
  );
}
