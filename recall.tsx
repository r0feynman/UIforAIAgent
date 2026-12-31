import React, { useState, useRef, useEffect } from "react";
const groups = ["All", "Preferences", "Work", "Projects"];
const seed = [
  ["Prefers TypeScript examples over plain JavaScript", "From chat", "Oct 12"],
  ["Likes short answers first, details only when asked", "You added", "Oct 2"],
  ["Designs with Inter and a 4px spacing grid", "From Figma", "Oct 7"],
  [
    "Product designer and front-end developer at a small studio",
    "From chat",
    "Sep 28",
  ],
  [
    "Ships with React, Vite and Tailwind; deploys on Vercel",
    "From chat",
    "Oct 3",
  ],
  ["Sends release notes to clients every Friday", "From chat", "Oct 9"],
  [
    "Redesigning the onboarding flow for a fintech client, due Oct 24",
    "From chat",
    "Oct 11",
  ],
  [
    "Keeps design tokens in one tokens.json shared with the code",
    "From chat",
    "Oct 5",
  ],
].map(([title, via, date], i) => ({
  title,
  via,
  date,
  id: i,
  category: Math.floor(i / 3) + 1,
  paused: i === 1,
}));
function Categories({ current, set, items = null }) {
  const first = items ? 0 : 1;
  return (
    <div
      role="radiogroup"
      aria-label={items ? "Category" : "Category of the new memory"}
    >
      {groups.map((s, i) =>
        i < first ? null : (
          <button
            role="radio"
            key={s}
            tabIndex={current === i ? 0 : -1}
            aria-checked={current === i}
            onClick={() => set(i)}
            onKeyDown={(e) => {
              const j = {
                ArrowRight: i === 3 ? first : i + 1,
                ArrowLeft: i === first ? 3 : i - 1,
                ArrowDown: i === 3 ? first : i + 1,
                ArrowUp: i === first ? 3 : i - 1,
                Home: first,
                End: 3,
              }[e.key];
              if (j !== undefined) {
                e.preventDefault();
                set(j);
                e.currentTarget.parentElement.children[j - first].focus();
              }
            }}
          >
            {s}
            {items && (
              <span>{items.filter((r) => !i || r.category === i).length}</span>
            )}
          </button>
        ),
      )}
    </div>
  );
}
export function Recall() {
  const [items, change] = useState(seed),
    [on, toggle] = useState(true),
    [category, show] = useState(0),
    [target, assign] = useState(1),
    [editing, edit] = useState(-1),
    [draft, type] = useState(""),
    [query, filter] = useState(null),
    [forgot, undo] = useState(null);
  const search = useRef(null),
    add = useRef(null),
    list = useRef(null),
    next = useRef(9);
  const creating = editing === -2;
  const paused = items.filter((r) => r.paused).length;
  const visible = items.filter((r) =>
    query !== null
      ? r.title.toLowerCase().includes(query.trim().toLowerCase())
      : !category || category === r.category,
  );
  useEffect(() => {
    if (!forgot) return;
    let timer = setTimeout(() => undo(null), 4500);
    const escape = (e) => {
      if (e.key === "Escape" && document.activeElement === document.body)
        e.stopPropagation();
    };
    document.addEventListener("keydown", escape, true);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("keydown", escape, true);
    };
  }, [forgot]);
  function close() {
    edit(-1);
    type("");
    requestAnimationFrame(() =>
      (creating
        ? add.current
        : list.current?.querySelector(
            '[data-entry="' + editing + '"] .recActions button',
          )
      )?.focus({ preventScroll: true }),
    );
  }
  function save() {
    const title = draft.trim();
    if (!title) return;
    if (creating)
      change([
        ...items,
        {
          title,
          category: target,
          id: next.current++,
          paused: false,
          via: "You added",
          date: "Just now",
        },
      ]);
    else change(items.map((r) => (r.id === editing ? { ...r, title } : r)));
    close();
  }
  function find(q) {
    filter(q);
    list.current.scrollTop = 0;
    if (q === null) requestAnimationFrame(() => search.current?.focus());
  }
  function field(create = false) {
    return (
      <textarea
        aria-label={create ? "New memory" : "Edit memory"}
        placeholder={create ? "Something the assistant should remember…" : ""}
        value={draft}
        onChange={(e) => type(e.target.value)}
        autoFocus
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            save();
          }
        }}
      />
    );
  }
  const actions = (
    <>
      <button onClick={close}>Cancel</button>
      <button className="recSave" disabled={!draft.trim()} onClick={save}>
        Save
      </button>
    </>
  );
  return (
    <div className="recFrame">
      <div
        className="recCard"
        role="group"
        aria-label="Memory"
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.stopPropagation();
            if (editing !== -1 && e.target.tagName === "TEXTAREA") close();
            else if (query !== null) find(null);
            else undo(null);
          }
        }}
      >
        <header>
          Memory <small>{items.length}</small>
          <button role="switch" aria-checked={on} onClick={() => toggle(!on)}>
            Use memory
            <i />
          </button>
        </header>
        {!on && (
          <div className="recOff">
            The assistant won't use or save memories in new chats. Nothing here
            is deleted.
          </div>
        )}
        <div className="recTools">
          {query === null ? (
            <>
              <Categories
                current={category}
                set={(i) => {
                  show(i);
                  list.current.scrollTop = 0;
                }}
                items={items}
              />
              <button
                ref={search}
                aria-expanded={false}
                aria-label="Search memories"
                onClick={() => find("")}
              >
                <span>⚲</span>
              </button>
            </>
          ) : (
            <>
              <input
                autoFocus
                aria-label="Search memories"
                placeholder="Search memories…"
                value={query}
                onChange={(e) => find(e.target.value)}
              />
              <button aria-label="Close search" onClick={() => find(null)}>
                ×
              </button>
            </>
          )}
        </div>
        <div className="recList" ref={list}>
          {groups.slice(1).map((title, j) => {
            let rows = visible.filter((r) => r.category === j + 1);
            return rows.length ? (
              <section key={title}>
                <h5>{title.toUpperCase()}</h5>
                {rows.map((r) => {
                  let writing = r.id === editing;
                  return (
                    <div
                      className={"recEntry" + (writing ? " writing" : "")}
                      data-entry={r.id}
                      key={r.id}
                    >
                      {writing ? (
                        field()
                      ) : (
                        <div style={{ color: r.paused ? "#888" : "inherit" }}>
                          {r.title}
                        </div>
                      )}
                      <div className="recMeta">
                        {r.via} · {r.date}
                        {r.paused && <small>Paused</small>}
                        {writing ? (
                          actions
                        ) : (
                          <div className="recActions">
                            {[
                              "Edit",
                              r.paused ? "Resume" : "Pause",
                              "Forget",
                            ].map((s, k) => (
                              <button
                                key={k}
                                aria-label={s + " “" + r.title + "”"}
                                onClick={(e) => {
                                  if (k === 0) {
                                    edit(r.id);
                                    type(r.title);
                                  }
                                  if (k === 1)
                                    change(
                                      items.map((t) =>
                                        t === r
                                          ? { ...r, paused: !r.paused }
                                          : t,
                                      ),
                                    );
                                  if (k === 2) {
                                    undo(r);
                                    change(items.filter((t) => t !== r));
                                  }
                                }}
                              >
                                {["✎", r.paused ? "▷" : "Ⅱ", "×"][k]}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </section>
            ) : null;
          })}
          {!visible.length && (
            <p>
              {query
                ? "No memory mentions “" + query + "”"
                : "No memories here"}
            </p>
          )}
        </div>
        <div className={"recCreate" + (creating ? " creating" : "")}>
          {
            <button
              aria-expanded={creating}
              style={creating ? { display: "none" } : {}}
              ref={add}
              aria-label="New memory"
              onClick={(e) => {
                edit(-2);
                assign(category || 1);
                type("");
              }}
            >
              ＋　New memory
            </button>
          }
          {creating && (
            <>
              {field(true)}
              <div>
                <Categories current={target} set={assign} />
                {actions}
              </div>
            </>
          )}
        </div>
        <footer>
          {forgot ? (
            <>
              Forgot “{forgot.title.slice(0, 25)}…”
              <button
                onClick={() => {
                  change([...items, forgot].sort((a, b) => a.id - b.id));
                  undo(null);
                }}
              >
                Undo
              </button>
            </>
          ) : creating ? (
            "Pick a category · Enter to save"
          ) : editing !== -1 ? (
            "Enter to save · Esc to cancel"
          ) : !on ? (
            "Memory is off"
          ) : (
            items.length +
            " memories" +
            (paused ? " · " + paused + " paused" : "")
          )}
        </footer>
      </div>
    </div>
  );
}
