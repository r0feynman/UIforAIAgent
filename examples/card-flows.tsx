import React, { useEffect, useRef, useState, useId } from "react";
import { groups, matrix } from "./card-flow-data";
import { portrait } from "../data";
const colors = {
  Priority: ["#f3443e", "#f2ae00", "#1492ff", "#b1d7fb", "#ddd"],
  Status: ["#999", "#888", "#1492ff", "#9d58fc", "#0192ff", "#ccc"],
  Team: ["#8963fb", "#459ff7", "#ff7c37", "#24bb8a"],
  Type: ["#1393ff", "#ef4a4a", "#aaa"],
  None: ["#168aff"],
};
function Choice({ label, value, options, onChange }) {
  const [cursor, show] = useState(-1),
    btn = useRef(null),
    menu = useRef(null),
    open = cursor >= 0;
  const close = () => {
      show(-1);
      btn.current.focus({ preventScroll: true });
    },
    change = (n) => {
      onChange(n);
      show(-1);
    };
  useEffect(() => {
    if (open) menu.current.children[cursor]?.focus({ preventScroll: true });
  }, [cursor]);
  return (
    <div
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) show(-1);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          close();
          return;
        }
        let i = { ArrowUp: cursor - 1, ArrowDown: cursor + 1 }[e.key];
        if (i !== undefined) {
          e.preventDefault();
          e.stopPropagation();
          show((i + options.length) % options.length);
        }
      }}
    >
      <small>{label}</small>
      <button
        aria-label={value}
        aria-haspopup="listbox"
        aria-expanded={open}
        ref={btn}
        onClick={() => show(open ? -1 : options.indexOf(value))}
      >
        {value}
      </button>
      {open && (
        <div role="listbox" ref={menu}>
          {options.map((n, j) => (
            <button
              role="option"
              aria-selected={value === n}
              tabIndex={cursor === j ? 0 : -1}
              key={n}
              onClick={() => change(n)}
            >
              {n}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
export function Breakdown() {
  const [metric, set] = useState(0),
    [row, slice] = useState("Status"),
    [dim, segment] = useState("Priority"),
    [hidden, hide] = useState([]),
    [hover, mark] = useState(-1);
  const section = useRef(null);
  useEffect(() => {
    const cancel = (e) => {
      if (
        e.key === "Escape" &&
        e.target === document.body &&
        section.current?.closest(".detail")
      ) {
        e.stopPropagation();
        mark(-1);
      }
    };
    document.addEventListener("keydown", cancel, true);
    return () => document.removeEventListener("keydown", cancel, true);
  }, []);
  const kinds = Object.keys(groups),
    metrics = ["Task count", "Story points"],
    labels = groups[row],
    keys = groups[dim] || [],
    values = matrix[metric + row + dim],
    series = values.map(([sum, ...vals]) => (vals.length ? vals : [sum])),
    totals = series.map((vals) =>
      vals.reduce((s, n, i) => s + (hidden.includes(i) ? 0 : n), 0),
    ),
    total = totals.reduce((s, n) => s + n, 0),
    max =
      [100, 125, 150, 200, 250, 500].find((v) => Math.max(...totals) <= v) ||
      500;
  const unit = metric ? "points" : "tasks",
    color = colors[dim],
    dot = (i) => <i style={{ background: color[i] }} />,
    reset = () => {
      hide([]);
      mark(-1);
    };
  return (
    <section
      ref={section}
      className="cf cfBreak"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          mark(-1);
        }
      }}
    >
      <header>
        <b>Sprint 24</b>
        <b>
          {total} <small>{unit}</small>
        </b>
      </header>
      <div className="cfControls">
        <Choice
          label="Measure"
          value={metrics[metric]}
          options={metrics}
          onChange={(v) => set(metrics.indexOf(v))}
        />
        <Choice
          label="Slice"
          value={row}
          options={kinds}
          onChange={(v) => {
            slice(v);
            if (v === dim) segment("None");
            reset();
          }}
        />
        <Choice
          label="Segment"
          value={dim}
          options={["None", ...kinds.filter((n) => n !== row)]}
          onChange={(v) => {
            segment(v);
            reset();
          }}
        />
      </div>
      <div className="cfChart" onMouseLeave={() => mark(-1)}>
        {Array.from({ length: 6 }, (_, i) => (
          <small key={i} style={{ top: i * 20 + "%" }}>
            {max - (i * max) / 5}
          </small>
        ))}
        {labels.map((n, j) => (
          <button
            key={n}
            aria-label={n + ": " + totals[j] + " " + unit}
            onMouseEnter={() => mark(j)}
            onFocus={() => mark(j)}
            onBlur={() => mark(-1)}
            onClick={() => mark(j)}
            style={{ opacity: hover === -1 || hover === j ? 1 : 0.45 }}
          >
            {series[j].map((qty, i) => (
              <i
                key={i}
                style={{
                  height: ((hidden.includes(i) ? 0 : qty) * 100) / max + "%",
                  background: color[i],
                }}
              />
            ))}
            <span style={{ color: colors[row][j] }}>
              {row === "Status" ? ["▱", "▢", "◷", "◎", "☑", "⊘"][j] : n}
            </span>
          </button>
        ))}
        {hover >= 0 && series[hover] && (
          <aside
            style={{ left: Math.min(336, (hover * 500) / labels.length + 40) }}
          >
            <b>
              {labels[hover]} <span>{totals[hover]}</span>
            </b>
            {keys
              .map((v, i) => i)
              .filter((i) => !hidden.includes(i) && series[hover][i])
              .sort((a, b) => series[hover][b] - series[hover][a])
              .map((i) => (
                <div key={i}>
                  {dot(i)}
                  {keys[i]} <span>{series[hover][i]}</span>
                </div>
              ))}
          </aside>
        )}
      </div>
      <table onMouseLeave={() => mark(-1)}>
        <thead>
          <tr>
            <td>{row.toUpperCase()}</td>
            <td>{metrics[metric].toUpperCase()}</td>
            {keys.map((n, i) => (
              <td key={n}>
                {dot(i)}
                {n.toUpperCase()}
              </td>
            ))}
          </tr>
        </thead>
        <tbody>
          {labels.map((n, j) => (
            <tr
              key={n}
              onMouseEnter={() => mark(j)}
              className={j === hover ? "active" : ""}
            >
              <td>
                <span style={{ color: colors[row][j] }}>
                  {row === "Status" ? ["▱", "▢", "◷", "◎", "☑", "⊘"][j] : "●"}
                </span>
                {n}
              </td>
              <td>{totals[j]}</td>
              {keys.map((_, i) => (
                <td key={i} style={{ opacity: hidden.includes(i) ? 0.35 : 1 }}>
                  {series[j][i]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <footer>
        {keys.length ? (
          <div role="group" aria-label={dim + " – click to show or hide"}>
            {keys.map((n, i) => (
              <button
                key={n}
                style={{
                  width:
                    dim === "Priority" ? [69, 57, 76, 54, 60][i] : undefined,
                }}
                aria-pressed={!hidden.includes(i)}
                onClick={() =>
                  hide(
                    hidden.includes(i)
                      ? hidden.filter((k) => k !== i)
                      : hidden.concat(i),
                  )
                }
              >
                {dot(i)}
                {n}
              </button>
            ))}
          </div>
        ) : (
          "Pick a segment to split the bars"
        )}
        {!!hidden.length && <button onClick={() => hide([])}>Show all</button>}
      </footer>
    </section>
  );
}
const cacheData = [
  [
    "60.7",
    "1.1",
    "24 hours",
    1.6,
    [
      [391, 154, "0.40"],
      [186, 50, "0.27"],
      [64, 26, "0.42"],
      [141, 77, "0.56"],
    ],
  ],
  [
    "61.9",
    "1.3",
    "7 days",
    1.7,
    [
      [437, 167, "0.39"],
      [210, 54, "0.26"],
      [58, 23, "0.40"],
      [169, 90, "0.54"],
    ],
  ],
  [
    "58.2",
    "1.1",
    "30 days",
    1.7,
    [
      [397, 166, "0.43"],
      [196, 58, "0.30"],
      [49, 21, "0.44"],
      [152, 86, "0.58"],
    ],
  ],
];
const channels = ["Intercom", "Slack", "API"],
  periods = ["24h", "7d", "30d"];
function FlowGraph({ index, source }) {
  const [rate, , , fail, rates] = cacheData[index],
    paths = [],
    counters = [0, 0, 0, 0];
  for (let i = 0; i < 3; i++) {
    const [, model] = rates[i + 1],
      hits = rates[i + 1][0] - model;
    for (let t = 0; t < 2; t++) {
      let count = Math.max(1, Math.round((t ? model : hits) / 15));
      for (let line = 0; line < count; line++) {
        const y = [57, 119, 146][i] + counters[i]++ * 5.8,
          y2 = t
            ? 157 + counters[3]++ * 5.3
            : 36 + paths.filter((a) => !a.miss).length * 3.5;
        const mid = t ? (line % 2 ? 219 : 168) : y2,
          finish = t ? 116 + line * 3 : y2;
        paths.push({
          i,
          miss: t,
          d:
            "M110 " +
            y +
            " C205 " +
            y +
            " 191 " +
            y2 +
            " 282 " +
            y2 +
            " S395 " +
            mid +
            " 456 " +
            mid +
            " C558 " +
            mid +
            " 540 " +
            finish +
            " 620 " +
            finish,
        });
      }
    }
  }
  const caption =
    rate +
    "% answered from cache, " +
    channels.map((c, j) => c + " " + rates[j + 1][0] + " a second").join(", ") +
    "; " +
    rates[0][1] +
    " a second sent to a model, " +
    fail +
    " a second fail";
  return (
    <div role="img" aria-label={caption} className="cfGraph">
      <svg aria-hidden="true" width="740" height="240" key={index}>
        {paths.map(({ d, i }, j) => (
          <g
            key={j}
            fill="none"
            opacity={!source || source === i + 1 ? 1 : 0.12}
          >
            <path
              d={d}
              stroke="#8882"
              strokeWidth="3.4"
              strokeDasharray="3 3"
            />
            <path
              className="cfDot"
              d={d}
              stroke="#1b97ff"
              strokeDasharray="3 85 3 59 3 22 3 127"
              strokeWidth="3.4"
              style={{ animationDelay: -j * 0.47 + "s" }}
            />
          </g>
        ))}
        {[168, 219].map((y) => (
          <path
            key={y}
            d={"M452 " + y + " C538 " + y + " 556 212 628 212"}
            stroke="#ff6767"
            fill="none"
            strokeDasharray="3 3"
          />
        ))}
        {[
          [110, 54, 107],
          [110, 117, 132],
          [110, 143, 185],
          [282, 34, 103],
          [282, 155, 198],
          [456, 154, 184],
          [456, 204, 232],
          [628, 34, 145],
        ].map(([x, y, z], i) => (
          <line
            key={i}
            x1={x}
            x2={x}
            y1={y}
            y2={z}
            stroke="#1296ff"
            strokeWidth="3"
            strokeLinecap="round"
          />
        ))}
      </svg>
      {[
        ...channels,
        "Cache hit",
        "Miss",
        "Fast model",
        "Large model",
        "Answered",
        "Errors",
      ].map((n, j) => (
        <span
          key={n}
          style={{
            left: [16, 34, 47, 239, 253, 407, 403, 637, 637][j],
            top: [68, 112, 151, 1, 122, 118, 186, 77, 200][j],
            opacity: j < 3 && source && j !== source - 1 ? 0.35 : 1,
          }}
        >
          <i />
          {n}
        </span>
      ))}
    </div>
  );
}
export function CacheFlow() {
  const [period, set] = useState(1),
    [source, choose] = useState(0),
    [rate, delta, days, , rates] = cacheData[period];
  return (
    <section
      className="cf cfCache"
      onKeyDown={(e) => {
        if (e.key === "Escape") e.stopPropagation();
      }}
    >
      <header>
        <b>Semantic cache</b>
        <small>Support assistant</small>
        <div role="radiogroup" aria-label="Period">
          {periods.map((p, j) => (
            <button
              key={j}
              role="radio"
              aria-checked={period === j}
              tabIndex={period === j ? 0 : -1}
              onClick={() => set(j)}
              onKeyDown={(e) => {
                let n = {
                  ArrowLeft: j - 1,
                  ArrowRight: j + 1,
                  ArrowDown: j + 1,
                  ArrowUp: j - 1,
                }[e.key];
                if (n != null) {
                  e.preventDefault();
                  n = (n + 3) % 3;
                  set(n);
                  e.currentTarget.parentElement.children[n].focus();
                }
              }}
            >
              {p}
            </button>
          ))}
        </div>
      </header>
      <div className="cfRate">
        <b key={period}>
          {rate}
          <small>%</small>
        </b>
        <em>{delta} pts</em>
        <small>Answered from cache, last {days}</small>
      </div>
      <FlowGraph index={period} source={source} />
      <div role="group" aria-label="Follow a source">
        {channels.map((n, j) => (
          <button
            key={j}
            aria-label={n}
            style={{ width: [87, 67, 55][j] }}
            aria-pressed={source === j + 1}
            onClick={() => choose(source === j + 1 ? 0 : j + 1)}
          >
            <i />
            {n}
          </button>
        ))}
      </div>
      <footer>
        {["Requests", "To a model", "Errors"].map((key, j) => (
          <div key={key}>
            <small>{key}</small>
            <b key={source + period * 4}>
              {rates[source][j]}
              {j === 2 ? (
                "%"
              ) : (
                <small>
                  <span className="cfHidden"> a second</span>/s
                </small>
              )}
            </b>
          </div>
        ))}
      </footer>
    </section>
  );
}
const reviewers = [
  ["Maya Chen", "Product Designer"],
  ["Jonas Weber", "Design Lead"],
  ["Priya Raman", "Brand Designer"],
  ["Sara Okafor", "Staff Engineer"],
  ["Leo Martins", "Frontend"],
  ["Nina Petrova", "Backend"],
  ["Tom Becker", "iOS"],
  ["Elif Yilmaz", "Head of Product"],
  ["Daniel Kim", "Product Manager"],
  ["Lucas Moreau", "Product Analyst"],
];
export function Reviewers() {
  const [query, search] = useState(""),
    [picked, select] = useState([]),
    [extra, add] = useState([]),
    [open, show] = useState(true),
    [idx, move] = useState(0),
    [say, speak] = useState(""),
    [remove, arm] = useState(false),
    input = useRef(null),
    root = useRef(null),
    list = useId();
  const q = query.trim().toLowerCase(),
    all = reviewers.concat(extra.map((n) => [n, ""])),
    matching = all.filter(([n, r]) => (n + " " + r).toLowerCase().includes(q)),
    invite = q && !all.some(([n]) => n.toLowerCase() === q),
    choices = invite ? [...matching, [query.trim(), "Invite"]] : matching;
  const initials = (n) =>
    n
      .split(" ")
      .map((s) => s[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  function toggle(n) {
    let next = picked.includes(n)
      ? picked.filter((x) => x !== n)
      : picked.concat(n);
    if (!all.some(([s]) => s === n)) add(extra.concat(n));
    select(next);
    speak(
      n +
        (next.includes(n) ? " selected. " : " removed. ") +
        next.length +
        " selected",
    );
    arm(false);
    if (query) {
      search("");
      move(0);
    }
    input.current.focus({ preventScroll: true });
  }
  useEffect(() => {
    const outside = (e) => {
      if (!root.current?.contains(e.target)) show(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);
  useEffect(() => {
    if (open)
      document
        .getElementById(list + "-" + idx)
        ?.scrollIntoView({ block: "nearest", container: "nearest" });
  }, [open, idx]);
  function key(e) {
    if (e.key === "Escape") {
      e.stopPropagation();
      show(false);
      arm(false);
      return;
    }
    if (e.key === "Tab") {
      show(false);
      return;
    }
    if (e.key === "Backspace" && !query && picked.length) {
      e.preventDefault();
      let name = picked.at(-1);
      if (remove) toggle(name);
      else {
        arm(true);
        speak(name + " – press Backspace again to remove");
      }
      return;
    }
    arm(false);
    let n = { ArrowDown: idx + 1, ArrowUp: idx - 1 }[e.key];
    if (n !== undefined) {
      e.preventDefault();
      show(true);
      move(open ? (n + choices.length) % choices.length : 0);
    }
    if (e.key === "Enter") {
      e.preventDefault();
      if (!open) show(true);
      else if (choices[idx]) toggle(choices[idx][0]);
    }
  }
  function marked(s) {
    let i = s.toLowerCase().indexOf(q);
    return q && i >= 0 ? (
      <>
        {s.slice(0, i)}
        <mark>{s.slice(i, i + q.length)}</mark>
        {s.slice(i + q.length)}
      </>
    ) : (
      s
    );
  }
  return (
    <div className="cf cfReview" ref={root}>
      <small>Reviewers</small>
      <div className="cfInput">
        {picked.slice(0, 2).map((n) => (
          <span
            key={n}
            className={remove && n === picked.at(-1) ? "remove" : ""}
          >
            <i>{initials(n)}</i>
            {n}
            <button aria-label={"Remove " + n} onClick={() => toggle(n)} />
          </span>
        ))}
        {picked.length > 2 && <span>+{picked.length - 2}</span>}
        <input
          role="combobox"
          ref={input}
          aria-controls={list}
          aria-autocomplete="list"
          aria-expanded={open}
          aria-activedescendant={open ? list + "-" + idx : undefined}
          placeholder={picked.length ? "" : "Add reviewers…"}
          value={query}
          onClick={() => show(true)}
          onKeyDown={key}
          onChange={(e) => {
            show(true);
            search(e.target.value);
            move(0);
            arm(false);
          }}
        />
        <button
          aria-label={open ? "Close list" : "Open list"}
          onClick={() => {
            input.current.focus();
            show(!open);
          }}
        />
      </div>
      {open && (
        <section>
          <div id={list} role="listbox" aria-multiselectable="true">
            {!matching.length && (
              <div className="cfNo">No results for “{query}”</div>
            )}
            {["DESIGN", "ENGINEERING", "PRODUCT", ""].map((g, k) => {
              const subset = choices.filter(([n]) => {
                const i = reviewers.findIndex(([x]) => n === x);
                return (i === -1 ? 3 : i < 3 ? 0 : i < 7 ? 1 : 2) === k;
              });
              if (!subset.length) return null;
              const rows = subset.map((item) => {
                const [n, title] = item,
                  j = choices.indexOf(item);
                return (
                  <div
                    id={list + "-" + j}
                    key={n}
                    role="option"
                    aria-selected={picked.includes(n)}
                    className={idx === j ? "on" : ""}
                    onMouseEnter={() => move(j)}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => toggle(n)}
                  >
                    {title === "Invite" ? (
                      "Invite “" + n + "”"
                    ) : (
                      <>
                        {title && <i>{initials(n)}</i>}
                        <span>{marked(n)}</span>
                        <small>{marked(title)}</small>
                      </>
                    )}
                  </div>
                );
              });
              return g ? (
                <div role="group" key={g}>
                  <small>{g}</small>
                  {rows}
                </div>
              ) : (
                rows
              );
            })}
          </div>
          <footer>
            {picked.length} selected<span>↑ ↓ to move　↵ to toggle</span>
          </footer>
        </section>
      )}
      <span className="cfHidden" aria-live="polite">
        {say}
      </span>
    </div>
  );
}
const claimIds = [4821, 4822, 4819],
  stages = ["Intake", "Assessment", "Settlement"];
function caseTasks(k, planned) {
  const files = [
      ["Claim form", "Policy", "Photos"],
      ["Claim form", "Roof photos", "Roofer's quote"],
      ["Claim form", "Receipt", "Police report"],
    ][k],
    payout = "Pay out $" + ["2,480", "6,150", "1,290"][k],
    damage = ["Assess the damage", "Assess the roof", "Verify the report"][k],
    estimate = ["Price the repair", "Check the quote", "Value the bike"][k],
    risk = k === 2 ? "Screen for fraud" : "Check the cover",
    approval = "Approve the payout";
  const rows = [
    [
      ["Read the claim", "Intake agent", 0, 2, [files[0]]],
      [
        risk,
        k === 2 ? "Fraud agent" : "Policy agent",
        2.8,
        2,
        k ? ["Read the claim"] : ["Read the claim", "Policy"],
      ],
      ...(k === 2 ? [] : [["Claim covered", "", 5.45, 0, [risk]]]),
    ],
    [
      [
        damage,
        k === 2 ? "Police-report agent" : "Vision agent",
        6,
        2,
        [k === 2 ? risk : "Claim covered", files[k === 1 ? 1 : 2]],
      ],
      [
        estimate,
        "Estimate agent",
        8.65,
        2,
        k === 1 ? [damage, files[2]] : [damage],
      ],
      ...(k
        ? []
        : [["Site visit", "Theo Laurent, adjuster", 11, 3, [estimate]]]),
    ],
    [
      ...(k === 2
        ? []
        : [
            [
              approval,
              k ? "Jonas Weber" : "Mara Lindqvist",
              planned ? 14.6 : 11.3,
              3,
              [planned ? "Site visit" : estimate],
            ],
          ]),
      [
        payout,
        "Stripe",
        k === 2 ? 11.6 : planned ? 18.2 : 14.95,
        1,
        [k === 2 ? estimate : approval],
      ],
      ["Claim settled", "", k === 2 ? 13 : planned ? 20 : 16.7, 0, [payout]],
    ],
  ];
  return { files, rows };
}
export function CaseModel() {
  const [index, select] = useState(0),
    [paused, pause] = useState(false),
    [planned, plan] = useState(false),
    [time, set] = useState(0.12),
    [active, show] = useState(""),
    root = useRef(null),
    trigger = useRef(null),
    dialog = useRef(null);
  const { files, rows } = caseTasks(index, planned),
    all = rows.flat(),
    incoming = files[2],
    state = ([name, owner, at, dur]) =>
      name === "Site visit" && !planned
        ? "Optional"
        : time < at
          ? "Waiting"
          : time >= at + dur
            ? "Done"
            : name === "Approve the payout"
              ? "Needs approval"
              : "Working",
    known = (n) =>
      files.includes(n)
        ? n !== incoming || time >= 4
        : all.some((row) => row[0] === n && state(row) === "Done");
  const progress = all
    .filter((t) => ["Working", "Needs approval", "Done"].includes(state(t)))
    .at(-1);
  useEffect(() => {
    if (paused || active) return;
    const id = setInterval(
      () => set((t) => (t > rows[2].at(-1)[2] + 3 ? 0.1 : t + 0.1)),
      100,
    );
    return () => clearInterval(id);
  }, [paused, index, active, planned]);
  const reset = (i) => {
      select(i);
      show("");
      set(paused ? -0.25 : 0.1);
      plan(false);
    },
    close = () => {
      show("");
      trigger.current?.focus({ preventScroll: true });
    };
  useEffect(() => {
    if (!active) return;
    const outside = (e) => {
      if (
        !dialog.current?.contains(e.target) &&
        !trigger.current?.contains(e.target)
      )
        show("");
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [active]);
  const modal = all.find((t) => t[0] === active),
    milestone = (t) => !t[1];
  return (
    <div
      className="cf cfClaim"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          if (active) close();
        }
      }}
      ref={root}
    >
      <header>
        <div role="tablist" aria-label="Cases">
          {claimIds.map((n, j) => (
            <button
              key={n}
              role="tab"
              aria-label={"Claim #" + n}
              aria-selected={j === index}
              tabIndex={j === index ? 0 : -1}
              onClick={() => reset(j)}
              onKeyDown={(e) => {
                let to = {
                  ArrowLeft: (j + 2) % 3,
                  ArrowRight: (j + 1) % 3,
                  Home: 0,
                  End: 2,
                }[e.key];
                if (to !== undefined) {
                  e.preventDefault();
                  reset(to);
                  e.currentTarget.parentNode.children[to].focus();
                }
              }}
            >
              <i />
              Claim #{n}
            </button>
          ))}
        </div>
        <div role="list" aria-label="Case file">
          {files.map((n, j) => (
            <span
              key={n}
              role="listitem"
              aria-label={n}
              className={known(n) ? "" : "incoming"}
              style={{ minWidth: [81, 57, 62][j] }}
            >
              {n}
            </span>
          ))}
          <button
            aria-label={paused ? "Play" : "Pause"}
            onClick={() => pause(!paused)}
          >
            {paused ? "▷" : "Ⅱ"}
          </button>
          <button aria-label="Restart" onClick={() => reset(index)}>
            ⟲
          </button>
        </div>
      </header>
      <main key={index}>
        <svg width="754" height="354" aria-hidden="true">
          <path
            d="M209 260H245Q251 260 251 254V96Q251 89 258 89H287 M467 186H506Q511 186 511 181V95Q511 89 517 89H546"
            fill="none"
            stroke="#248aff77"
            strokeDasharray="3 2"
          />
        </svg>
        {rows.map((list, j) => (
          <section key={j}>
            <small>{stages[j]}</small>
            {list.map((task, i) => {
              let [name, owner, at, dur, requires] = task,
                flag = state(task),
                milestone = !owner,
                status = milestone
                  ? "Milestone " +
                    name +
                    ", " +
                    (known(name) ? "reached" : "not reached yet")
                  : [name, owner, flag].join(", ") +
                    (name === "Site visit" ? ", optional" : "");
              return (
                <button
                  key={name}
                  className={milestone ? "cfMilestone" : flag}
                  aria-expanded={name === active}
                  aria-label={status}
                  onClick={(e) => {
                    trigger.current = e.currentTarget;
                    show(active === name ? "" : name);
                  }}
                >
                  {milestone ? (
                    <>
                      <i />
                      {name}
                    </>
                  ) : (
                    <>
                      <div>
                        {owner.includes("Mara") ||
                        owner.includes("Theo") ||
                        owner.includes("Jonas") ? (
                          <img src={portrait(i % 3)} alt="" />
                        ) : (
                          <i />
                        )}
                        <span>
                          <b>{name}</b>
                          <small>{owner}</small>
                        </span>
                      </div>
                      <footer>
                        <em>{flag}</em>
                        {flag === "Optional"
                          ? "Not planned"
                          : flag === "Waiting"
                            ? requires.filter(known).length +
                              "/" +
                              requires.length
                            : Math.min(dur, Math.max(1, Math.ceil(time - at))) +
                              "s"}
                      </footer>
                    </>
                  )}
                </button>
              );
            })}
          </section>
        ))}
      </main>
      {modal && (
        <aside
          ref={dialog}
          role="dialog"
          aria-label={active}
          tabIndex={-1}
          style={{
            left: [30, 274, 455][rows.findIndex((l) => l.includes(modal))],
            top: rows.some((l) => l.indexOf(modal) === 0) ? 177 : 70,
          }}
        >
          <b>{active}</b>
          <small>{modal[1] || "Milestone"}</small>
          {milestone(modal) ? (
            <div>{known(active) ? "Reached" : "Not yet"}</div>
          ) : (
            <div>
              {state(modal)}　Stage　
              {stages[rows.findIndex((l) => l.includes(modal))]}
              <small>
                Started　
                {time < modal[2] || state(modal) === "Optional"
                  ? "Not yet"
                  : Math.ceil(time - modal[2]) + "s ago"}
              </small>
            </div>
          )}
          <small>
            {milestone(modal)
              ? "Reached when"
              : active === "Site visit" && !planned
                ? "Optional – starts once planned, when"
                : "Starts when"}
          </small>
          {modal[4].map((n) => (
            <div key={n}>
              {n}
              <small>
                {files.includes(n)
                  ? known(n)
                    ? "In the file"
                    : "Not in yet"
                  : milestone(modal)
                    ? known(n)
                      ? "Done"
                      : "Not yet"
                    : n === "Claim covered"
                      ? "Milestone"
                      : "Task"}
              </small>
            </div>
          ))}
          {active === "Site visit" && !planned && (
            <button
              onClick={() => {
                plan(true);
                dialog.current.focus();
              }}
            >
              Plan task
            </button>
          )}
        </aside>
      )}
      <span className="cfHidden" aria-live="polite">
        {progress &&
          (milestone(progress)
            ? "Milestone reached: " + progress[0]
            : progress[0] +
              (state(progress) === "Done"
                ? " done"
                : state(progress) === "Needs approval"
                  ? " waits for " + progress[1]
                  : " started"))}
      </span>
    </div>
  );
}
