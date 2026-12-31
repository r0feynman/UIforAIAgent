import React, { useState as state, useRef, useEffect } from "react";
import { spans, members } from "./agents-trace-data";
import { useTicker } from "./agents-finder";
const money = (n) => "$" + n.toFixed(2),
  dur = (t) =>
    (t >= 60 ? Math.floor(t / 60) + "m " : "") + Math.floor(t % 60) + "s";
function Flame() {
  const [metric, M] = state(0),
    [q, Q] = state(""),
    [zoom, Z] = state(0),
    [idx, I] = state(0),
    [hover, V] = state(null),
    ref = useRef(null);
  const seconds = 92.5 + (useTicker(100) % 310) * 0.125;
  const steps = [
    [92.5, 136.5, 2.5],
    [95, 137.5, 2.5],
    [102, 145.6, 2.61],
    [115, 145.6, 2.61],
    [122, 165, 2.97],
    [131, 181.9, 3.12],
  ];
  const k = steps.findIndex((s) => s[0] > seconds),
    a = steps[k - 1],
    b = steps[k],
    weight = (seconds - a[0]) / (b[0] - a[0]),
    tokens = a[1] + (b[1] - a[1]) * weight,
    cost = a[2] + (b[2] - a[2]) * weight;
  const levels = [],
    offsets = {},
    rows = [];
  for (let [id, [start, length, depth, early, late]] of spans.entries()) {
    if (start >= seconds) break;
    const parent = levels[depth - 1],
      size = Math.min(seconds - start, length),
      live = seconds - start < length;
    const label = id
      ? live && seconds < 96
        ? early
        : late
      : "Orchestrator, Agent, running, " +
        dur(seconds) +
        ", " +
        tokens.toFixed(1) +
        "K tokens, " +
        money(cost);
    const [name, type] = label.split(", "),
      t = label.match(/([\d.]+)(K?) tokens/),
      c = label.match(/\$([\d.]+)/);
    const value =
      metric === 0
        ? size
        : metric === 1
          ? t
            ? +t[1] * (t[2] ? 1 : 0.001)
            : 0
          : c
            ? +c[1]
            : 0;
    const x = metric ? offsets[parent] || 0 : start;
    offsets[id] = x;
    offsets[parent] = x + value;
    levels[depth] = id;
    rows.push({
      id,
      name,
      label,
      type,
      parent,
      depth,
      value,
      x,
      live,
      trail: [...(rows[parent]?.trail || []), id],
    });
  }
  const root = rows[0],
    selected = rows[zoom] || root,
    path = selected.trail;
  const limit =
    zoom && selected.value
      ? selected.value
      : metric === 0
        ? Math.ceil(seconds / 20) * 20
        : metric === 1
          ? Math.ceil(tokens / 50) * 50
          : 3.0;
  const ticks =
      metric === 0 ? (seconds < 95 ? 15 : 30) : metric === 1 ? 50 : 0.5,
    unit = zoom ? limit / 6 : ticks;
  const matches = rows.filter((r) =>
      r.name.toLowerCase().includes(q.trim().toLowerCase()),
    ),
    percentage =
      (matches.reduce((sum, r) => sum + r.value, 0) / root.value) * 100;
  function focus(j) {
    if (j == null) return;
    I(j);
    ref.current
      ?.querySelector('[data-id="' + j + '"]')
      ?.focus({ preventScroll: true });
  }
  function key(e, r) {
    let siblings = rows.filter((s) => s.parent === r.parent && s.value > 0),
      n = siblings.indexOf(r),
      target = {
        ArrowUp: r.parent,
        ArrowDown: rows.find((t) => t.parent === r.id && t.value > 0)?.id,
        ArrowLeft: siblings[n - 1]?.id,
        ArrowRight: siblings[n + 1]?.id,
        Home: 0,
      }[e.key];
    if (target != null) {
      e.preventDefault();
      focus(target);
      V(target);
    }
    if (["Enter", " "].includes(e.key)) {
      e.preventDefault();
      Z(zoom === r.id ? r.parent || 0 : r.id);
    }
  }
  return (
    <div
      className="atFlame anPanel"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          V(null);
          if (q) Q("");
          else Z(selected.parent || 0);
        }
      }}
    >
      <header>
        <section>
          <b>
            Ship v2.4 <span>● Live</span>
          </b>
          <small>
            {dur(seconds)} · {+tokens.toFixed(1)}K tokens · {money(cost)}
          </small>
        </section>
        <div role="radiogroup" aria-label="Size blocks by">
          {["Time", "Tokens", "Cost"].map((m, j) => (
            <button
              key={j}
              role="radio"
              aria-checked={j === metric}
              tabIndex={metric === j ? 0 : -1}
              onClick={() => M(j)}
              onKeyDown={(e) => {
                if (e.key.startsWith("Arrow")) {
                  e.preventDefault();
                  let target =
                    (j + (["ArrowLeft", "ArrowUp"].includes(e.key) ? 2 : 1)) %
                    3;
                  M(target);
                  e.currentTarget.parentNode.children[target].focus();
                }
              }}
            >
              {m}
            </button>
          ))}
        </div>
      </header>
      <div className="atTrail">
        {path.map((j) => (
          <button
            key={j}
            aria-label={j ? rows[j].name : "Run"}
            aria-current={j === zoom ? "location" : undefined}
            onClick={() => Z(j)}
          >
            {j ? rows[j].name : "Run"}
          </button>
        ))}
        {!zoom && <small>Click a block to zoom in</small>}
        <span />
        {q && (
          <small role="status">
            {matches.length} matches · {Math.min(100, Math.round(percentage))}%
            of {["time", "tokens", "cost"][metric]}
          </small>
        )}
        <label>
          ⚲
          <input
            placeholder="Search"
            aria-label="Search blocks"
            value={q}
            onChange={(e) => Q(e.target.value)}
            style={{ width: q ? 139 : 166 }}
          />
          {q && (
            <button aria-label="Clear search" onClick={() => Q("")}>
              ×
            </button>
          )}
        </label>
      </div>
      <section className="atGrid">
        {Array.from({ length: Math.ceil(limit / unit) }, (_, j) => (
          <small key={j} style={{ left: (732 * unit * j) / limit }}>
            {!j
              ? 0
              : metric === 0
                ? dur(unit * j).replace("m 0s", "m")
                : metric === 1
                  ? Math.round(unit * j) + "K"
                  : money(unit * j)}
          </small>
        ))}
        <section
          ref={ref}
          role="tree"
          aria-label={
            "Ship v2.4 – " +
            path.map((j) => (j ? rows[j].name : "Run")).join(" › ")
          }
        >
          {rows.map((r) => {
            const ancestor = zoom && path.includes(r.id),
              w = ancestor ? 731 : Math.max(1, (732 * r.value) / limit - 1),
              x = ancestor
                ? 0
                : ((r.x - (zoom ? selected.x : 0)) * 732) / limit;
            if (!r.value || x + w < 0 || x >= 732) return null;
            return (
              <div
                key={r.id}
                data-id={r.id}
                role="treeitem"
                tabIndex={r.id === idx ? 0 : -1}
                aria-selected={r.id === zoom}
                aria-level={r.depth + 1}
                aria-label={r.label}
                data-kind={r.label.includes("failed") ? "failed" : r.type}
                data-live={r.live}
                onClick={() => {
                  focus(r.id);
                  Z(zoom === r.id ? r.parent || 0 : r.id);
                }}
                onMouseEnter={() => V(r.id)}
                onMouseLeave={() => V(null)}
                onBlur={() => V(null)}
                onFocus={() => I(r.id)}
                onKeyDown={(e) => key(e, r)}
                style={{
                  width: w,
                  left: x,
                  top: 1 + r.depth * 22,
                  opacity: q && !matches.includes(r) ? 0.28 : 1,
                }}
              >
                {w >= 36 && (
                  <>
                    <i
                      data-mark={
                        r.type === "Agent"
                          ? "⠿"
                          : r.type === "Tool call"
                            ? "▣"
                            : "✳"
                      }
                    />
                    <span>{r.name}</span>
                    {w > 130 && (
                      <time>
                        {metric === 0
                          ? dur(r.value)
                          : metric === 1
                            ? r.value.toFixed(1) + "K"
                            : money(r.value)}
                      </time>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </section>
        {hover != null && rows[hover] && (
          <div
            role="tooltip"
            className="atFloat"
            style={{
              top: rows[hover].depth * 22 + 50,
              left: Math.max(
                0,
                Math.min(480, ((rows[hover].x - selected.x) * 732) / limit),
              ),
            }}
          >
            <b>
              {rows[hover].name} {rows[hover].type}
            </b>
            {rows[hover].label
              .split(", ")
              .slice(2)
              .map((line, j) => (
                <small key={j}>
                  {line.includes("tokens")
                    ? "Tokens "
                    : line.includes("$")
                      ? "Cost "
                      : line === "running" || line === "failed"
                        ? ""
                        : "Total "}
                  {line.replace(" tokens", "")}
                </small>
              ))}
          </div>
        )}
      </section>
    </div>
  );
}
const leads = [
  [
    "Launch lead",
    "Opus 5.5",
    "Launch the new pricing page by Friday",
    14,
    1.64,
    0.042,
  ],
  [
    "Support lead",
    "Sonnet 5.5",
    "Answer the 48 open tickets in the queue",
    26,
    0.77,
    0.037,
  ],
  [
    "Release manager",
    "GPT-6 Sol",
    "Ship version 2.4 to the App Store",
    38,
    0.58,
    0.005,
  ],
  [
    "Market analyst",
    "Gemini 3.8 Pro",
    "Write the weekly competitor report",
    42,
    0.82,
    0,
  ],
];
function Fleet() {
  const [lead, L] = state(0),
    [open, O] = state(-1),
    [active, A] = state(0),
    [decisions, D] = state({}),
    cards = useRef([]),
    [focus, F] = state(0),
    elapsed = useTicker(1000);
  const list = members[active],
    answered = decisions[0],
    retry = decisions[2];
  useEffect(() => {
    const wait = setTimeout(() => A(lead), 410);
    return () => clearTimeout(wait);
  }, [lead]);
  useEffect(() => {
    if (open < 0) return;
    function close(e) {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        O(-1);
        cards.current[open]?.focus({ preventScroll: true });
      }
    }
    function outside(e) {
      if (!e.target.closest(".atSub")) O(-1);
    }
    window.addEventListener("keydown", close, true);
    document.addEventListener("pointerdown", outside, true);
    return () => {
      window.removeEventListener("keydown", close, true);
      document.removeEventListener("pointerdown", outside, true);
    };
  }, [open]);
  function duration(m, s) {
    return m
      ? " · " +
          (m + Math.floor(s / 60)) +
          "m " +
          String(s % 60).padStart(2, "0") +
          "s"
      : "";
  }
  function line(name, model, status, text) {
    return (
      <>
        <div className="atTitle">
          <i
            data-mark={
              model.startsWith("GPT")
                ? "◎"
                : model.startsWith("Gemini")
                  ? "✦"
                  : "✳"
            }
          />
          <div>
            <b>{name}</b>
            <small>{model}</small>
          </div>
          <span data-status={status}>{status}</span>
        </div>
        <div className="atText">
          <i />
          {text}
        </div>
      </>
    );
  }
  function card(j) {
    const item = list[j],
      { title, model, description, minutes, price, rate, count, tasks } = item,
      decision = j === 1 ? decisions[active] : null,
      status = decision || item.status,
      answer = status === "Needs you" || status === "Failed",
      nested = active === 0 && j === 2;
    const show = () => {
      O(open === j ? -1 : j);
      F(j);
    };
    return (
      <section
        key={item.title}
        role="treeitem"
        aria-label={title + ": " + status}
        aria-expanded={nested ? true : undefined}
      >
        <div
          className="atSub"
          ref={(el) => (cards.current[j] = el)}
          tabIndex={j === focus ? 0 : -1}
          aria-expanded={open === j}
          onClick={show}
          onKeyDown={(e) => {
            if (e.target !== e.currentTarget) return;
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              show();
            }
            if (open === -1) {
              let target = {
                ArrowUp: j - 1,
                ArrowDown: j + 1,
                Home: 0,
                End: list.length - 1,
              }[e.key];
              if (target != null && list[target]) {
                e.preventDefault();
                F(target);
                cards.current[target].focus();
              }
            }
          }}
        >
          {line(title, model, status, description)}
          <footer>
            <span>
              <b>{money(price + rate * elapsed)}</b>
              {duration(
                minutes,
                ["Running", "Needs you"].includes(status) ? elapsed : 0,
              )}
            </span>
            {answer ? (
              <button tabIndex={-1}>
                {status === "Failed" ? "Resolve" : "Answer"}
              </button>
            ) : (
              tasks.length + " task" + (tasks.length === 1 ? "" : "s")
            )}
          </footer>
          {open === j && (
            <div
              className="atDetails"
              role="dialog"
              aria-label={answer ? title + ": " + status : "Tasks of " + title}
              style={j >= 2 ? { bottom: 102 } : { top: 102 }}
              onClick={(e) => e.stopPropagation()}
            >
              {answer && (
                <div>
                  <b>{active === 0 ? "Needs your answer" : "Failed"}</b>
                  <p>
                    {active === 0
                      ? "Formal or friendly plan names? The friendly drafts are in Notion – approve to go with those."
                      : "The signing certificate expired yesterday. A new one is in the keychain – retry to sign with it."}
                  </p>
                  <footer>
                    {(active === 0
                      ? ["Reject", "Approve"]
                      : ["Dismiss", "Retry"]
                    ).map((x, k) => (
                      <button
                        key={x}
                        onClick={() =>
                          D({
                            ...decisions,
                            [active]: k ? "Running" : "Stopped",
                          })
                        }
                      >
                        {x}
                      </button>
                    ))}
                  </footer>
                </div>
              )}
              <footer>
                <b>Tasks</b>
                {count}
              </footer>
              {tasks.map(([task, progress], n) => (
                <p key={n}>
                  {task}
                  <small>
                    {decision && ["Needs you", "Failed"].includes(progress)
                      ? decision === "Stopped"
                        ? "Skipped"
                        : "Running"
                      : progress}
                  </small>
                </p>
              ))}
            </div>
          )}
        </div>
        {nested && <div role="group">{card(3)}</div>}
      </section>
    );
  }
  return (
    <section className="atFleet">
      <header>
        <b>Fleet</b>
        <span>4 agents / 14 sub-agents</span>
        {7 + Number(answered === "Running") + Number(retry === "Running")}{" "}
        running{!answered && <span>1 needs you</span>}
        <b>{money(3.81 + 0.084 * elapsed)}</b>
      </header>
      <aside>
        {leads.map(([name, model, text, minutes, price, rate], j) => (
          <button
            key={j}
            aria-pressed={j === lead}
            onClick={() => {
              L(j);
              F(0);
              O(-1);
            }}
          >
            {line(name, model, j === 3 ? "Done" : "Running", text)}
            <footer>
              {
                [
                  answered
                    ? answered === "Running"
                      ? "3/4 running"
                      : "2/4 running"
                    : "1 needs you",
                  "2/4 running",
                  retry
                    ? retry === "Running"
                      ? "1/3 running"
                      : "2/3 done"
                    : "1 failed",
                  "All 3 done",
                ][j]
              }
              <span>
                <b>{money(price + elapsed * rate)}</b>
                {duration(minutes, j === 3 ? 0 : elapsed)}
              </span>
            </footer>
          </button>
        ))}
      </aside>
      <svg width="620" height="414" aria-hidden>
        {list.map((m, j) => {
          let y = (list.length === 3 ? 100 : 0) + 48 + j * 106,
            x = active * 104 + 48;
          return (
            <path
              key={j}
              fill="none"
              stroke="#3c9dff"
              d={
                active === 0 && j === 3
                  ? "M365 308 V330 Q365 340 375 340 H400"
                  : "M289 " +
                    x +
                    " H305 Q316 " +
                    x +
                    " 316 " +
                    (x + Math.sign(y - x) * 10) +
                    " V" +
                    (y - Math.sign(y - x) * 10) +
                    " Q316 " +
                    y +
                    " 327 " +
                    y +
                    " H344"
              }
            />
          );
        })}
      </svg>
      <div
        role="tree"
        aria-label={"Sub-agents of " + leads[active][0]}
        style={{
          top: list.length === 3 ? 145 : 45,
          opacity: active === lead ? 1 : 0.25,
        }}
      >
        {list.map((m, j) => (active === 0 && j === 3 ? null : card(j)))}
      </div>
    </section>
  );
}
export function AgentsTrace({ i }) {
  return (
    <div
      className="anStage"
      style={{ height: i === 29 ? 520 : 680 }}
      onKeyDown={(e) => {
        if (e.key === "Escape") e.stopPropagation();
      }}
    >
      {i === 29 ? <Flame /> : <Fleet />}
    </div>
  );
}
