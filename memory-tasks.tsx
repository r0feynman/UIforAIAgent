import React, { useRef, useState, useEffect, useLayoutEffect } from "react";
import { Panel, usePanel } from "./operations";
const projects = ["Everywhere", "Northwind", "Platform", "Evalkit"];
const memories = [
  [
    "Lead with the decision, then the reasons – three lines or fewer",
    0,
    "Thread",
    34,
    "26m",
    "9 days ago",
    "Just tell me what you'd pick first. I'll ask for the why if I need it.",
    3,
  ],
  [
    "Works from Vienna – times in CET, nothing booked before 9:00",
    0,
    "You",
    12,
    "5h",
    "21 days ago",
    "Remember that I'm in Vienna, and keep my mornings free until nine.",
    2,
  ],
  [
    "Nothing goes out to clients on a Friday afternoon",
    0,
    "Decision",
    6,
    "2d",
    "16 days ago",
    "Send the weekly update to Northwind now?|Not on a Friday afternoon – Monday at 9:00.",
    2,
  ],
  [
    "Prices in euros with the sign after the number: 1 240 €",
    0,
    "writing-style.md",
    9,
    "1d",
    "Dec 1",
    "Amounts: euros, a thin space for thousands, the sign after the number.",
    1,
  ],
  [
    "Writes in British English – colour, organise, analyse",
    0,
    "You",
    21,
    "1h",
    "Nov 21",
    "British spelling please, everywhere.",
    1,
  ],
  [
    "Priya Shah signs off on anything that reaches Northwind's customers",
    1,
    "Thread",
    8,
    "42m",
    "12 days ago",
    "Anything their customers will see goes past Priya first.",
    2,
  ],
  [
    "Order events are JSON with a version field",
    1,
    "Decision",
    5,
    "4h",
    "3 days ago",
    "Which format for the events?|JSON with a version field.",
    1,
  ],
  [
    "Their team opens the dashboard at 8:30 – the numbers are ready by 8:00",
    1,
    "Thread",
    3,
    "3d",
    "8 days ago",
    "They all look at it first thing, around half eight.",
    1,
  ],
  [
    "Staging gets a deploy only once every test passes – no skipping, not even for a hotfix",
    2,
    "You",
    14,
    "6m",
    "25 days ago",
    "Never deploy with a red test. Not even a hotfix.",
    3,
  ],
  [
    "Two clients still call API v1 – write to them before anything changes",
    2,
    "v1-traffic.csv",
    2,
    "3h",
    "6 days ago",
    "",
    1,
  ],
  [
    "Scores show one decimal – 87.4, never 87.38",
    3,
    "Decision",
    4,
    "2d",
    "5 days ago",
    "How many decimals for the scores?|One. Nobody reads the second.",
    1,
  ],
  [
    "Priya is away until Nov 17 – her questions go to Tom Becker meanwhile",
    1,
    "Thread",
    0,
    "",
    "3 hours ago",
    "Priya's out for two weeks, Tom covers for her.",
    0,
  ],
  [
    "Wants a line in the Thread whenever staging is up",
    2,
    "Thread",
    0,
    "",
    "35 minutes ago",
    "Can you ping me here when staging is up?",
    0,
  ],
].map(([text, scope, source, count, ago, learned, quote, used], id) => ({
  id,
  text,
  scope,
  source,
  count,
  ago,
  learned,
  quote,
  used,
  pending: id > 10,
}));
const usedBy = [
  ["API migration", "Ingest pipeline", "Weekly update"],
  ["Weekly update", "Onboarding emails"],
  ["Weekly update", "Client dashboard"],
  ["Pricing page"],
  ["Onboarding emails"],
  ["Onboarding emails", "Client dashboard"],
  ["Ingest pipeline"],
  ["Client dashboard"],
  ["Billing webhooks", "Billing webhooks", "API migration"],
  ["API migration"],
  ["Eval report"],
];
const usedFor = [
  [
    "Asked about the v1 end date in two lines · 26 minutes ago",
    "Put the recommended queue first · 3 hours ago",
    "Opened the summary with what needs Northwind's answer · yesterday",
  ],
  [
    "Scheduled it for Monday 9:00 CET · 5 hours ago",
    "Proposed the review call for 10:30 · 2 days ago",
  ],
  [
    "Held it until Monday 9:00 · 2 days ago",
    "Moved the launch email to Monday · 9 days ago",
  ],
  ["Wrote the three plans as 19 €, 49 € and 1 240 € · yesterday"],
  ["Spelled it 'personalise' in the second email · 1 hour ago"],
  [
    "Added Priya as the reviewer of all three emails · 42 minutes ago",
    "Sent her the empty states before they shipped · 4 days ago",
  ],
  ["Wrote the event schema with a version field · 4 hours ago"],
  ["Set the nightly refresh to finish at 7:45 · 3 days ago"],
  [
    "Waited for the last test before deploying · just now",
    "Waited for all 48 tests before deploying · 6 minutes ago",
    "Fixed a flaky test before shipping v2 · 11 days ago",
  ],
  ["Drafted a note to both before asking about the end date · 3 hours ago"],
  ["Rounded the table to one decimal · 2 days ago"],
];
const sourceName = (r) =>
  ({
    You: "You told it",
    Thread: "From the Thread",
    Decision: "From a decision",
  })[r.source] || "From " + r.source;
function last(s) {
  if (s === "1d") return "yesterday";
  if (s === "now") return "just now";
  const n = parseInt(s),
    unit = { h: "hour", m: "minute", d: "day" }[s.slice(-1)];
  return n + " " + unit + (n === 1 ? "" : "s") + " ago";
}
const times = (r) => (r.count === 2 ? "twice" : r.count + " times");
export function treeKey(e) {
  const item = e.currentTarget,
    tree = item.closest("[role=tree]"),
    nodes = [...tree.querySelectorAll("[role=treeitem]")],
    i = nodes.indexOf(item);
  let dest = {
    Home: 0,
    End: nodes.length - 1,
    ArrowDown: i + 1,
    ArrowUp: i - 1,
  }[e.key];
  if (dest != null) {
    e.preventDefault();
    nodes[dest]?.focus();
    return;
  }
  const group = item.hasAttribute("aria-expanded"),
    open = item.getAttribute("aria-expanded") === "true";
  if (!["Enter", " ", "ArrowLeft", "ArrowRight"].includes(e.key)) return;
  e.preventDefault();
  if (e.key === "ArrowLeft" && (!group || !open)) {
    if (!group) item.parentElement.querySelector("[aria-expanded]")?.focus();
  } else if (e.key === "ArrowRight" && (!group || open)) {
    if (group) nodes[i + 1]?.focus();
  } else item.click();
}
export function Scope({ scope, set, task = false }) {
  const options = task ? projects.slice(1) : projects;
  const n = options.length;
  const [pos, focus] = useState(-1),
    trigger = useRef(null),
    menu = useRef(null);
  const close = () => {
    focus(-1);
    trigger.current?.focus();
  };
  useLayoutEffect(() => {
    if (pos >= 0)
      menu.current
        ?.querySelectorAll("[role=menuitemradio]")
        [pos]?.focus({ preventScroll: true });
  }, [pos]);
  useEffect(() => {
    if (pos < 0) return;
    const outside = (e) => {
      if (
        !trigger.current?.contains(e.target) &&
        !menu.current?.contains(e.target)
      )
        focus(-1);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [pos]);
  return (
    <div className="memScope">
      <button
        ref={trigger}
        aria-label={(task ? "Project: " : "Applies to: ") + options[scope]}
        aria-haspopup="menu"
        aria-expanded={pos >= 0}
        onClick={() => focus(pos < 0 ? scope : -1)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            focus(scope);
          }
        }}
      >
        <span aria-hidden>◎</span>
        {options[scope]}
        <span aria-hidden>⌄</span>
      </button>
      {pos >= 0 && (
        <div
          role="menu"
          ref={menu}
          onKeyDown={(e) => {
            if (e.key === "Tab" || e.key === "Escape") {
              e.preventDefault();
              e.stopPropagation();
              close();
              return;
            }
            const next = {
              ArrowDown: (pos + 1) % n,
              ArrowUp: (pos + n - 1) % n,
              Home: 0,
              End: n - 1,
            }[e.key];
            if (next != null) {
              e.preventDefault();
              focus(next);
            }
          }}
        >
          {options.map((p, j) => (
            <React.Fragment key={p}>
              {!task && j === 1 && <div role="separator" />}
              <button
                tabIndex={-1}
                role="menuitemradio"
                aria-checked={j === scope}
                aria-label={p}
                onClick={() => {
                  close();
                  set(j);
                }}
              >
                {p}
                {j === scope && <span aria-hidden>✓</span>}
              </button>
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  );
}
function MemoryDetail({ item: r, change, decide, visit }) {
  const [draft, edit] = useState(r.text);

  return (
    <div className="memDetail">
      {r.pending && (
        <p className="memNotice">
          ⚿  It picked this up on its own and won't use it until you keep it
        </p>
      )}
      <textarea
        aria-label="What it remembers"
        value={draft}
        rows={1}
        onChange={(e) => edit(e.target.value)}
        onBlur={(e) => {
          const v = e.target.value.trim();
          if (v && v !== r.text) change({ text: v });
          edit(v || r.text);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.preventDefault();
            e.target.value = r.text;
            edit(r.text);
            e.target.blur();
          } else if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            e.target.blur();
          }
        }}
      />
      <dl>
        <dt>Applies to</dt>
        <dd>
          <Scope scope={r.scope} set={(scope) => change({ scope })} />
        </dd>
        <dt>Learned</dt>
        <dd>
          {sourceName(r)} <span>· {r.learned}</span>
        </dd>
        {!r.pending && (
          <>
            <dt>Used</dt>
            <dd>
              {r.count ? (
                <>
                  {times(r)} <span>· last {last(r.ago)}</span>
                </>
              ) : (
                "Not used yet"
              )}
            </dd>
          </>
        )}
      </dl>
      <h4>Where it came from</h4>
      <div className="memOrigin">
        {r.quote && r.quote.split("|").map((s, j) => <p key={j}>{s}</p>)}
        <div>
          {{
            Thread: "You, in the Thread",
            Decision: "You, in the Inbox",
            You: "You, to the agent",
          }[r.source] || r.source}{" "}
          · {r.learned}
          {r.source !== "You" && (
            <button
              aria-label="Open"
              onClick={() => visit(r.source === "Decision" ? 244 : 220)}
            >
              Open ›
            </button>
          )}
        </div>
      </div>
      {r.pending ? (
        <div className="memPair">
          <button onClick={() => decide("skip", r)}>Don't keep</button>
          <button onClick={() => decide("keep", r)}>Keep</button>
        </div>
      ) : (
        <>
          <h4>Where it was used  {r.used || ""}</h4>
          <div className={r.used ? "memUsed opBorder" : "memUnused"}>
            {r.used ? (
              usedBy[r.id].map((name, j) => (
                <div key={j}>
                  {name}
                  <p>{usedFor[r.id][j]}</p>
                </div>
              ))
            ) : (
              <div>Not used yet</div>
            )}
          </div>
          <button
            className="memForget"
            aria-label="Forget"
            onClick={() => decide("forget", r)}
          >
            ♧  Forget
          </button>
        </>
      )}
    </div>
  );
}
export function TreeTabs({ names, idx, set, counts = [] }) {
  return (
    <div role="tablist">
      {names.map((name, i) => (
        <button
          key={name}
          role="tab"
          aria-selected={idx === i}
          tabIndex={idx === i ? 0 : -1}
          aria-label={
            counts[i]
              ? name + " " + counts[i] + " , " + counts[i] + " waiting"
              : name
          }
          onKeyDown={(e) => {
            const j = {
              Home: 0,
              End: names.length - 1,
              ArrowLeft: (i + names.length - 1) % names.length,
              ArrowRight: (i + 1) % names.length,
            }[e.key];
            if (j != null) {
              e.preventDefault();
              set(j);
              e.currentTarget.parentElement.children[j].focus();
            }
          }}
          onClick={() => set(i)}
        >
          {name}
          {!!counts[i] && <small>{counts[i]}</small>}
        </button>
      ))}
    </div>
  );
}
export function Memory({ G, Separator, visit }) {
  const panel = usePanel(true);
  const [rows, store] = useState(memories),
    [selected, select] = useState(2),
    [review, switchTab] = useState(0),
    [q, query] = useState(""),
    [fold, toggle] = useState({}),
    [writing, compose] = useState(false),
    [value, type] = useState(""),
    [scope, setScope] = useState(0),
    [undo, alert] = useState(null);
  const input = useRef(null),
    next = useRef(13),
    remember = useRef(null);
  useEffect(() => {
    const timers = [8, 0, 5, 4].map((id, j) =>
      setTimeout(
        () =>
          store((rs) =>
            rs.map((r) =>
              r.id === id ? { ...r, count: r.count + 1, ago: "now" } : r,
            ),
          ),
        2500 + j * 4000,
      ),
    );
    return () => timers.forEach(clearTimeout);
  }, []);
  useEffect(() => {
    if (!undo) return;
    const t = setTimeout(() => alert(null), 5000);
    return () => clearTimeout(t);
  }, [undo]);
  const saved = rows.filter((r) => !r.pending).length,
    item = rows.find((r) => r.id === selected);
  const groups = projects.map((p, i) =>
    rows.filter(
      (r) =>
        r.scope === i &&
        r.pending === !!review &&
        [r.text, i ? p : "About you", r.source]
          .join(" ")
          .toLowerCase()
          .includes(q.trim().toLowerCase()),
    ),
  );
  const visible = groups.flat(),
    message = {
      forget: "Forgotten",
      skip: "Not kept",
      keep: "Kept – it uses this from now on",
    };
  function show(r) {
    select(r.id);
    panel.show(true);
  }
  function change(obj) {
    const update = { ...item, ...obj };
    if (obj.scope != null && obj.scope !== item.scope) {
      store([update, ...rows.filter((r) => r !== item)]);
      toggle({ ...fold, [obj.scope]: false });
    } else store(rows.map((r) => (r === item ? update : r)));
  }
  function decide(action, r) {
    const i = visible.indexOf(r);
    const rest = rows.filter((x) => x !== r);
    store(action === "keep" ? [{ ...r, pending: false }, ...rest] : rest);
    select((visible[i + 1] || visible[i - 1])?.id ?? null);
    alert({ r, action, index: rows.indexOf(r) });
  }
  function restore(e) {
    e.currentTarget.closest(".treeMain").querySelector(".memReturn").focus();
    const copy = rows.filter((r) => r.id !== undo.r.id);
    copy.splice(undo.index, 0, undo.r);
    store(copy);
    show(undo.r);
    alert(null);
  }
  function save() {
    const text = value.trim();
    if (!text) return;
    const r = {
      id: next.current++,
      scope,
      text,
      source: "You",
      count: 0,
      used: 0,
      learned: "just now",
      quote: text,
      pending: false,
      ago: "",
    };
    store([r, ...rows]);
    show(r);
    switchTab(0);
    query("");
    toggle({ ...fold, [scope]: false });
    type("");
    input.current.focus();
  }
  const focusId = visible.some((r) => r.id === selected && !fold[r.scope])
    ? selected
    : null;
  return (
    <>
      <section className="opMain treeMain" tabIndex={-1}>
        <span className="memReturn" tabIndex={-1} />
        <header>
          Memory <span>{saved}</span>
          <TreeTabs
            names={["Saved", "To review"]}
            counts={[0, rows.length - saved]}
            idx={review}
            set={switchTab}
          />
          <label className="treeSearch">
            <G n={2} z={12} />
            <input
              placeholder="Search memory"
              aria-label="Search memory"
              value={q}
              onChange={(e) => query(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  if (q) query("");
                  else e.currentTarget.blur();
                }
              }}
            />
          </label>
          <button
            ref={remember}
            className="memNew"
            aria-expanded={writing}
            aria-label="Remember"
            onClick={() => compose(!writing)}
          >
            <span aria-hidden>＋</span>Remember
          </button>
          {!panel.open && (
            <button
              className="opToggle"
              ref={panel.toggle}
              aria-label="Open memory"
              onClick={() => panel.show(true)}
            >
              <G n={22} z={14} />
            </button>
          )}
        </header>
        {writing && (
          <div className="memCompose opBorder">
            <G n={9} z={12} />
            <textarea
              placeholder="Tell it something to remember…"
              autoFocus
              ref={input}
              rows={1}
              value={value}
              onChange={(e) => type(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  e.preventDefault();
                  remember.current.focus();
                  compose(false);
                }
                if (
                  e.key === "Enter" &&
                  !e.shiftKey &&
                  !e.nativeEvent.isComposing
                ) {
                  e.preventDefault();
                  save();
                }
              }}
            />
            <Scope scope={scope} set={setScope} />
            <button aria-disabled={!value.trim()} onClick={save}>
              Remember
            </button>
          </div>
        )}
        {visible.length ? (
          <div
            className="opScroll"
            role="tree"
            aria-label={review ? "To review" : "Saved"}
          >
            {groups.map((list, i) => {
              if (!list.length) return null;
              const title = i ? projects[i] : "About you";
              return (
                <div key={i} className="treeBlock" role="group">
                  <div
                    role="treeitem"
                    aria-level={1}
                    aria-expanded={!fold[i]}
                    tabIndex={
                      focusId === null && i === visible[0].scope ? 0 : -1
                    }
                    aria-label={
                      title +
                      ", " +
                      list.length +
                      (list.length === 1 ? " memory" : " memories")
                    }
                    onClick={() => toggle({ ...fold, [i]: !fold[i] })}
                    onKeyDown={treeKey}
                  >
                    <span
                      style={{
                        color: ["#b04bff", "#0090ff", "#28bf7e", "#ff8400"][i],
                      }}
                    >
                      <G n={i ? 5 : 9} z={13} />
                    </span>
                    {title}
                    <b>{list.length}</b>
                    <em>{fold[i] ? "›" : "⌄"}</em>
                  </div>
                  {!fold[i] &&
                    list.map((r) => (
                      <div
                        key={r.id}
                        role="treeitem"
                        aria-level={2}
                        tabIndex={focusId === r.id ? 0 : -1}
                        aria-selected={selected === r.id}
                        onClick={() => show(r)}
                        onKeyDown={treeKey}
                        aria-label={
                          r.text +
                          ", " +
                          (r.pending ? "To review, " : "") +
                          sourceName(r) +
                          (r.pending
                            ? ""
                            : r.count
                              ? ", used " + times(r) + ", last " + last(r.ago)
                              : ", not used yet")
                        }
                      >
                        <G
                          n={
                            r.pending
                              ? 8
                              : ({ You: 9, Thread: 0, Decision: 1 }[r.source] ??
                                6)
                          }
                          z={13}
                        />
                        <span>{r.text}</span>
                        {r.pending ? (
                          <>
                            <span
                              className="memChoice"
                              onClick={(e) => {
                                e.stopPropagation();
                                decide("skip", r);
                              }}
                            >
                              Don't keep
                            </span>
                            <span
                              className="memChoice"
                              onClick={(e) => {
                                e.stopPropagation();
                                decide("keep", r);
                              }}
                            >
                              Keep
                            </span>
                          </>
                        ) : (
                          <>
                            <em>{r.source}</em>
                            <em>{r.count ? r.count + "×" : ""}</em>
                            <em>{r.ago}</em>
                          </>
                        )}
                      </div>
                    ))}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="treeEmpty">
            {q ? (
              <>
                <strong>No memory matches</strong>Try other words – or clear the
                search.<button onClick={() => query("")}>Clear search</button>
              </>
            ) : review ? (
              <>
                <strong>Nothing to review</strong>What it picks up on its own
                waits here for your OK before it uses it.
              </>
            ) : (
              <strong>Nothing saved</strong>
            )}
          </div>
        )}
        {undo && (
          <div role="status" className="treeUndo">
            {message[undo.action]}
            <button onClick={restore}>Undo</button>
          </div>
        )}
      </section>
      <Panel
        kind="memory"
        tab={item?.text || "Memory"}
        panel={panel}
        G={G}
        Separator={Separator}
        max={520}
      >
        {item ? (
          <MemoryDetail
            key={selected}
            item={item}
            change={change}
            decide={decide}
            visit={visit}
          />
        ) : (
          <div className="treeEmpty">
            <strong>Nothing open</strong>Pick a memory on the left to see where
            it came from and where it was used.
          </div>
        )}
      </Panel>
    </>
  );
}
