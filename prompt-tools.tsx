import React, { useRef, useEffect, useState } from "react";
function useShow(period: number) {
  const [time, set] = useState(0),
    [manual, stop] = useState(false);
  useEffect(() => {
    if (manual) return;
    let start = performance.now();
    let id = setInterval(() => set((performance.now() - start) % period), 70);
    return () => clearInterval(id);
  }, [manual, period]);
  return [time, manual, () => stop(true)] as const;
}
const members = ["Mara", "Jonas", "Priya"],
  owner = [0, 1, 0, 2, 1],
  tasks = [
    "Welcome screen",
    "Workspace setup",
    "Invite teammates",
    "First-run checklist",
    "Lifecycle emails",
  ],
  states = ["To do", "In progress", "In review", "Done"],
  colors = ["#a54dff", "#9b7100", "#2a76ff", "#1a9749"];
function Project() {
  const [t, manual, stop] = useShow(7000),
    [expanded, set] = useState(true),
    [state, choose] = useState(1),
    [menu, show] = useState(false),
    [filter, F] = useState(-1),
    [hover, H] = useState(-1),
    [done, D] = useState([true, true, true, false, false]);
  const open = manual ? expanded : t >= 650 && t < 4300,
    count = done.filter(Boolean).length,
    who = hover >= 0 ? hover : filter;
  const team = (m: number) => (
    <span
      className="ptAvatar"
      style={{
        background: ["#e0f7e2", "#e4e1fa", "#e0e6f8"][m],
        color: ["#417b45", "#514489", "#345486"][m],
      }}
    >
      {members[m][0]}
    </span>
  );
  const status = useRef<HTMLButtonElement>(null);
  return (
    <section
      className="ptBox ptProject"
      onPointerDown={() => {
        set(open);
        stop();
      }}
      onKeyDown={(e) => {
        set(open);
        stop();
        if (e.key === "Escape" && menu) {
          show(false);
          status.current?.focus();
        }
      }}
    >
      <header>
        <button
          aria-label={
            "Onboarding flow: " +
            count +
            " of 5 done, " +
            states[state] +
            ", due Oct 24"
          }
          aria-expanded={open}
          onClick={() => {
            stop();
            set(!open);
            show(false);
          }}
        >
          <div className="ptRing">
            <svg width="30" height="30" viewBox="-15 -15 30 30">
              {tasks.map((name, j) => (
                <path
                  key={name}
                  d="M2 -12.3 A12.5 12.5 0 0 1 11 -5.7"
                  transform={"rotate(" + j * 72 + ")"}
                  stroke={done[j] ? "#398aff" : "#8883"}
                  strokeLinecap="round"
                  strokeWidth={3}
                  fill="none"
                />
              ))}
            </svg>
            {count}
          </div>
          <b>Onboarding flow</b>
        </button>
        <button
          ref={status}
          aria-label={states[state]}
          aria-expanded={menu}
          className="ptState"
          style={{ color: colors[state], background: colors[state] + "10" }}
          onClick={() => {
            set(true);
            show(!menu);
          }}
        >
          ◉  {states[state]}
        </button>
        <small style={{ marginLeft: [67, 99, 82, 60][state] }}>
          Due Oct 24
        </small>
        <div>
          {members.map((s, j) => (
            <button
              key={s}
              title={s}
              aria-label={"Only " + s + "'s subtasks"}
              aria-pressed={filter === j}
              onMouseEnter={() => H(j)}
              onMouseLeave={() => H(-1)}
              onClick={() => {
                set(true);
                F(j === filter ? -1 : j);
              }}
            >
              {team(j)}
            </button>
          ))}
        </div>
      </header>
      <div
        style={{
          height: open ? (menu ? 254 : 217) : 0,
          transition: "height .34s",
          overflow: "hidden",
        }}
      >
        <div
          role="radiogroup"
          aria-label="Status"
          className="ptRadios"
          style={{
            height: 39,
            marginBottom: menu ? 0 : -37,
            opacity: +menu,
            pointerEvents: menu ? "auto" : "none",
          }}
        >
          {states.map((x, j) => (
            <button
              role="radio"
              aria-checked={j === state}
              key={x}
              tabIndex={menu && j === state ? 0 : -1}
              style={{ width: [56, 88.59, 75.64, 54.19][j] }}
              onClick={() => {
                choose(j);
                show(false);
                (document.activeElement as HTMLElement)?.blur();
              }}
              onKeyDown={(e) => {
                if (e.key.startsWith("Arrow")) {
                  let k = (j + (/Down|Right/.test(e.key) ? 1 : 3)) % 4;
                  choose(k);
                  e.currentTarget.parentElement.children[k].focus();
                  e.preventDefault();
                }
              }}
            >
              <i style={{ background: colors[j] }} />
              {x}
            </button>
          ))}
        </div>
        <article>
          {tasks.map((name, j) => (
            <button
              key={name}
              role="checkbox"
              aria-label={name + " " + members[owner[j]][0]}
              aria-checked={done[j]}
              tabIndex={open ? 0 : -1}
              style={{ opacity: who < 0 || owner[j] === who ? 1 : 0.28 }}
              onMouseEnter={() => H(owner[j])}
              onMouseLeave={() => H(-1)}
              onClick={() => D(done.map((b, k) => (k === j ? !b : b)))}
            >
              <i aria-hidden>{done[j] ? "✓" : ""}</i>
              {name}
              {team(owner[j])}
            </button>
          ))}
        </article>
        <footer>
          {hover >= 0
            ? "Assigned to " + members[hover]
            : filter >= 0
              ? members[filter] +
                " · " +
                done.filter((b, k) => b && owner[k] === filter).length +
                " of " +
                owner.filter((k) => k === filter).length +
                " done"
              : count === 5
                ? "All done"
                : 5 - count + " left"}
          <button
            aria-label="Open"
            tabIndex={open ? 0 : -1}
            onClick={() => set(true)}
          >
            Open →
          </button>
        </footer>
      </div>
    </section>
  );
}
const docs = "launch-email.docx",
  sheet = "pricing-2027.xlsx";
const historySeed = [
  [
    "Draft a launch email for our new pricing",
    -1,
    4,
    0,
    ["Pricing launch", docs, sheet],
  ],
  ["Make it shorter", 0, 2, 0, [docs]],
  ["Add a line about the free tier", 1, 2, 0, [docs, sheet]],
  ["Make it more playful", 0, 3, 2, [docs, "Email header.fig"]],
  ["Keep it under 80 words", 3, 2, 0, [docs]],
  [
    "Add a P.S. about annual plans",
    3,
    2,
    3,
    ["annual-plans.pdf", docs, "Pricing deck.pptx"],
  ],
].map(([label, parent, cost, version, files]: any[]) => ({
  label,
  parent,
  cost,
  version,
  files,
}));
function History() {
  const [t, manual, stop] = useShow(10300),
    [items, save] = useState(historySeed.slice(0, 3)),
    [selected, S] = useState(2),
    [edit, E] = useState(-1),
    [text, T] = useState(""),
    [busy, B] = useState(-1),
    buttons = useRef([]),
    input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (manual) return;
    let n = t < 1430 ? 3 : t < 3480 ? 4 : t < 6370 ? 5 : 6;
    save(historySeed.slice(0, n));
    S(n - 1);
    let k = t > 450 && n === 3 ? 1 : t > 4240 && n === 5 ? 4 : -1;
    E(k);
    B(t >= 1430 && t < 3000 ? 3 : t >= 6370 && t < 7950 ? 5 : -1);
    if (k !== -1)
      T(
        historySeed[k === 1 ? 3 : 5].label.slice(
          0,
          Math.floor((t - (k === 1 ? 450 : 4240)) / 50),
        ),
      );
  }, [t, manual]);
  useEffect(() => {
    if (manual && busy >= 0) {
      const timer = setTimeout(() => B(-1), 1650);
      return () => clearTimeout(timer);
    }
  }, [manual, busy]);
  const versions = items.filter((r) => r.version).length + 1;
  const path = new Set<number>();
  let k = selected;
  while (k >= 0) {
    path.add(k);
    k = items[k].parent;
  }
  function focus(j) {
    requestAnimationFrame(() => buttons.current[j]?.focus());
  }
  function submit() {
    if (!text.trim() || text.trim() === items[edit].label) return;
    save([
      ...items,
      {
        label: text.trim(),
        parent: items[edit].parent,
        cost: 2,
        version: versions + 1,
        files: [docs],
      },
    ]);
    E(-1);
    S(items.length);
    B(items.length);
    focus(items.length);
  }
  return (
    <section
      className="ptBox ptHistory"
      onKeyDown={(e) => {
        if (e.key === "Escape" && edit >= 0 && e.target === input.current) {
          focus(edit);
          E(-1);
        }
      }}
      onPointerDown={stop}
    >
      <header>
        ⚑　<b>Prompt history</b>  Launch email
        <small>
          {items.length} prompts ·{" "}
          {versions > 1 ? versions + " versions · " : ""}$
          {(items.reduce((a, x) => a + x.cost, 0) / 100).toFixed(2)}
        </small>
      </header>
      {items.map(({ label, parent, files, version, cost }, j) => {
        const depth = Math.min(
            2,
            items.slice(0, j + 1).filter((x) => x.version).length,
          ),
          x = 22 + depth * 14,
          active = path.has(j);
        return (
          <div
            key={j}
            className="ptEntry"
            style={{
              paddingLeft:
                42.1 + (versions === 1 ? 0 : versions === 2 ? 13.9 : 27.9),
              opacity: active || edit === j ? 1 : 0.5,
            }}
          >
            <svg
              aria-hidden
              width="65"
              height="30"
              style={{ position: "absolute", left: 0, overflow: "visible" }}
            >
              {parent >= 0 && (
                <path
                  d={
                    "M" +
                    (x - (version ? 14 : 0)) +
                    " " +
                    (15 - (j - parent) * 30) +
                    " Q" +
                    x +
                    " " +
                    (20 - (j - parent) * 30) +
                    " " +
                    x +
                    " 15"
                  }
                  stroke={active ? "#6eb3ff" : "#aaa6"}
                  fill="none"
                />
              )}
              <circle
                cx={x}
                cy={15}
                r={j === selected ? 4 : 3}
                fill={
                  active
                    ? j === selected
                      ? "#0076ec"
                      : "#9dd3ff"
                    : "var(--card)"
                }
                stroke={active ? "white" : "#aaa6"}
              />
            </svg>
            <span
              style={{
                color: ["#338aff", "#be6eff", "#08b699", "#f6913e"][j % 4],
              }}
            >
              ⠿
            </span>
            {edit === j ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  submit();
                }}
              >
                <input
                  aria-label="Edit the prompt"
                  ref={input}
                  value={text}
                  onChange={(e) => {
                    stop();
                    T(e.target.value);
                  }}
                />
                <button
                  aria-label="Send as a new version"
                  disabled={!text.trim() || text.trim() === label}
                >
                  ↑
                </button>
              </form>
            ) : (
              <>
                <button
                  ref={(e) => (buttons.current[j] = e)}
                  aria-label={
                    label +
                    (version ? ", version " + version : "") +
                    (j === busy ? ", Writer is answering" : "") +
                    ", " +
                    files.length +
                    " file" +
                    (files.length === 1 ? "" : "s") +
                    ": " +
                    files.join(", ") +
                    (active ? " – edit" : ", a version you left – open")
                  }
                  onClick={() => {
                    stop();
                    B(-1);
                    if (active) {
                      T(label);
                      E(j);
                      requestAnimationFrame(() => input.current?.select());
                    } else {
                      E(-1);
                      let end = j;
                      while (items.findLastIndex((c) => c.parent === end) > end)
                        end = items.findLastIndex((c) => c.parent === end);
                      S(end);
                    }
                  }}
                >
                  {label}
                </button>
                <aside>
                  {version > 0 && <small>v{version}</small>}
                  <small>
                    <span style={{ color: "#2688db" }}>
                      {files.map((f, index) => (
                        <span key={index}>▣</span>
                      ))}
                    </span>{" "}
                    {files[0]}{" "}
                    {files.length > 1 ? "+" + (files.length - 1) : ""}
                  </small>{" "}
                  ${(cost / 100).toFixed(2)}
                </aside>
              </>
            )}
          </div>
        );
      })}
    </section>
  );
}
const templates = [
  [
    "Summarize a meeting",
    "Notes",
    "Summarize the meeting below for {audience} in under {length}. Lead with the decisions, then list open questions about {topic}.",
    [
      "Who reads the summary",
      "How long it may be",
      "What the open questions are about",
    ],
    ["", "150 words", ""],
  ],
  [
    "Write release notes",
    "Product",
    "Write release notes for {product} {version} for {audience}. Keep the tone {tone} and group the changes into New, Improved and Fixed.",
    [
      "Name of the product",
      "Version number, e.g. 2.4",
      "Who reads the notes",
      "How it should sound",
    ],
    ["", "", "", "friendly"],
  ],
  [
    "Explain an error",
    "Debug",
    "Explain this {language} error in plain words: {error}. Say what most likely caused it and suggest a fix that works with {framework}.",
    [
      "Programming language",
      "The error message",
      "Framework or runtime in use",
    ],
    ["", "", ""],
  ],
  [
    "Draft a cold email",
    "Sales",
    "Draft a short cold email to {name}, {role} at {company}. Open with {hook} and ask for a 15-minute call. No more than {length}.",
    [
      "First name of the person",
      "Their job title",
      "Where they work",
      "Something specific about them",
      "How long it may be",
    ],
    ["", "", "", "", "120 words"],
  ],
] as const;
function Library() {
  const [t, manual, stop] = useShow(20600),
    [at, S] = useState(1),
    [fields, F] = useState<string[][]>(templates.map((x) => [...x[4]])),
    [query, Q] = useState(""),
    [notice, N] = useState(""),
    refs = useRef([]);
  useEffect(() => {
    if (manual) return;
    const id = t < 10400 ? 1 : 2;
    S(id);
    const values =
      id === 1
        ? ["Relay", "2.4", "existing customers"]
        : ["TypeScript", "Cannot read properties of undefined", "React"];
    const v = templates.map((x) => [...x[4]] as string[]);
    values.forEach(
      (s, j) =>
        (v[id][j] = s.slice(
          0,
          Math.max(
            0,
            Math.floor(
              (t - (id === 1 ? [3070, 3960, 4740] : [11400, 12800, 15500])[j]) /
                52,
            ),
          ),
        )),
    );
    F(v);
  }, [manual, t]);
  useEffect(() => {
    if (!notice) return;
    let timer = setTimeout(() => N(""), 1900);
    return () => clearTimeout(timer);
  }, [notice]);
  const [title, tag, body, hints] = templates[at],
    values = fields[at],
    count = values.filter((v) => v.trim()).length,
    parts = body.split(/(\{\w+\})/),
    preview = parts
      .map((s, j) => (j % 2 ? values[(j - 1) / 2].trim() || s : s))
      .join("");
  const indices = templates.flatMap(([n, cat], i) =>
    (n + " " + cat).toLowerCase().includes(query.trim().toLowerCase())
      ? [i]
      : [],
  );
  const badge = (i) => (
    <em
      style={{
        color: colors[[2, 0, 1, 3][i]],
        background: colors[[2, 0, 1, 3][i]] + "11",
      }}
    >
      {templates[i][1]}
    </em>
  );
  function choose(i, focus = true) {
    if (i === undefined) return;
    stop();
    S(i);
    N("");
    if (focus) refs.current[i]?.focus();
  }
  return (
    <section
      role="group"
      className="ptBox ptLibrary"
      onPointerDown={stop}
      onKeyDown={(e) => {
        stop();
        if (e.key === "Escape") {
          Q("");
          N("");
        }
      }}
    >
      <aside>
        <header>
          <b>Prompts</b>  4
        </header>
        <label>
          ⚲
          <input
            aria-label="Search templates"
            placeholder="Search templates"
            value={query}
            onChange={(e) => {
              stop();
              Q(e.target.value);
            }}
            onKeyDown={(e) => {
              if (["Enter", "ArrowDown"].includes(e.key)) choose(indices[0]);
            }}
          />
        </label>
        <div role="listbox" aria-label="Templates">
          {indices.map((i, j) => (
            <button
              key={i}
              ref={(e) => (refs.current[i] = e)}
              role="option"
              aria-selected={at === i}
              tabIndex={at === i ? 0 : -1}
              onClick={() => choose(i)}
              onKeyDown={(e) => {
                const k = {
                  ArrowDown: (j + 1) % indices.length,
                  ArrowUp: (j + indices.length - 1) % indices.length,
                  Home: 0,
                  End: indices.length - 1,
                }[e.key];
                if (k !== undefined) {
                  e.preventDefault();
                  choose(indices[k]);
                }
              }}
            >
              {templates[i][0]}
              {badge(i)}
            </button>
          ))}
          {!indices.length && <small>No templates match</small>}
        </div>
      </aside>
      <article>
        <header>
          <b>{title}</b>
          {badge(at)}
          <div>
            {values.map((v, j) => (
              <i
                key={j}
                style={{ background: v.trim() ? "#478dff" : "#8882" }}
              />
            ))}
          </div>
          {count} of {values.length} filled
        </header>
        <div className="ptSentence">
          {parts.map((s, j) => {
            if (j % 2 === 0) return s;
            let key = s.slice(1, -1),
              k = (j - 1) / 2,
              v = values[k];
            return (
              <span key={key} data-fill={!!v}>
                <span aria-hidden>{v || key}</span>
                <input
                  aria-label={key + " – " + hints[k]}
                  placeholder={key}
                  value={v}
                  onChange={(e) => {
                    stop();
                    N("");
                    F(
                      fields.map((a, h) =>
                        h === at
                          ? a.map((old, b) => (b === k ? e.target.value : old))
                          : a,
                      ),
                    );
                  }}
                />
              </span>
            );
          })}
        </div>
        <small>PREVIEW</small>
        <div className="ptPreview" role="region" aria-label={preview}>
          {parts.map((s, j) =>
            j % 2 ? (
              <span
                key={j}
                style={{
                  color: values[(j - 1) / 2].trim() ? "var(--ink)" : "#aaa",
                }}
              >
                {values[(j - 1) / 2].trim() || s}
              </span>
            ) : (
              s
            ),
          )}
        </div>
      </article>
      <footer>
        {notice || "~" + Math.ceil(preview.length / 4) + " tokens"}
        <button
          aria-label="Copy prompt"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(preview);
              N("Copied to clipboard");
            } catch {
              const temp = document.createElement("textarea"),
                focus = document.activeElement;
              temp.value = preview;
              temp.style.cssText = "position:fixed;top:0;left:0;opacity:0";
              document.body.append(temp);
              temp.select();
              try {
                N(
                  document.execCommand("copy")
                    ? "Copied to clipboard"
                    : "Copy unavailable",
                );
              } finally {
                temp.remove();
                if (focus instanceof HTMLElement) focus.focus();
              }
            }
          }}
        >
          ⧉  Copy
        </button>
        <button
          aria-label="Use prompt"
          aria-disabled={count !== values.length}
          onClick={() => count === values.length && N("Prompt sent")}
        >
          Use prompt  →
        </button>
      </footer>
      <div role="status" className="ptLive">
        {notice === "Prompt sent"
          ? title + " used"
          : notice === "Copied to clipboard"
            ? "Prompt copied"
            : count === values.length
              ? "All variables filled"
              : ""}
      </div>
    </section>
  );
}
export function PromptTools({ i }) {
  return (
    <div
      className="ptDemo"
      onKeyDown={(e) => {
        if (e.key === "Escape") e.stopPropagation();
      }}
    >
      {i === 138 ? <Project /> : i === 139 ? <History /> : <Library />}
    </div>
  );
}
