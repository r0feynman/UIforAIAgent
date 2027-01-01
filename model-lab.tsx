import React, { useEffect, useState, useRef } from "react";
function Segments({ name, items, widths, at, pick, tab = false }) {
  return (
    <div
      role={tab ? "group" : "radiogroup"}
      aria-label={name}
      className="mlSegments"
    >
      {items.map((s, j) => (
        <button
          key={s}
          role={tab ? undefined : "radio"}
          aria-checked={tab ? undefined : j === at}
          aria-pressed={tab ? j === at : undefined}
          tabIndex={tab || j === at ? 0 : -1}
          style={{ width: widths[j] }}
          onClick={() => pick(j)}
          onKeyDown={(e) => {
            const n = items.length,
              i = {
                ArrowRight: (j + 1) % n,
                ArrowLeft: (j + n - 1) % n,
                ArrowDown: (j + 1) % n,
                ArrowUp: (j + n - 1) % n,
                Home: name === "Low Medium High" ? undefined : 0,
                End: name === "Low Medium High" ? undefined : n - 1,
              }[e.key];
            if (i !== undefined) {
              e.preventDefault();
              pick(i);
              e.currentTarget.parentElement.children[i].focus();
            }
          }}
        >
          {s}
        </button>
      ))}
    </div>
  );
}
const sizes = [
  [5.4, 9, 15, 16.8, 19.8, 42.6],
  [6.3, 10.6, 17.7, 19.8, 23.4, 50.5],
  [9.1, 15.5, 26.1, 29.3, 34.6, 75],
  [16.6, 28.6, 48.6, 54.6, 64.6, 141],
];
function Fit() {
  const [q, Q] = useState(0),
    items = ["Q4", "Q5", "Q8", "F16"];
  return (
    <div className="mlCard mlFit">
      <header>
        <b>●</b>
        <div>
          MacBook Pro M3 Max<small>36 GB memory</small>
        </div>
        <Segments
          name="Quantization"
          items={items}
          widths={[34, 34, 34, 36.63]}
          at={q}
          pick={Q}
        />
      </header>
      <section>
        {[
          "Llama 3.1",
          "Qwen 2.5",
          "Mistral Small 3",
          "Gemma 2",
          "DeepSeek R1",
          "Llama 3.3",
        ].map((s, j) => {
          const value = sizes[q][j],
            rank = value > 28 ? 3 : value >= 22 ? 2 : value >= 13 ? 1 : 0,
            color = ["#64ca8b", "#0094fa", "#fc9216", "#ff3f30"][rank];
          return (
            <div key={s} style={{ "--tone": color }}>
              <header>
                <b>{["∞", "✧", "☷", "✦", "◕", "∞"][j]}</b>
                {s}
                <i />
                <span>
                  {value >= 100 ? value : value.toFixed(1)} <em>/ 28 GB</em>
                </span>
              </header>
              <div className="mlTrack">
                <div
                  style={{ width: Math.min(100, (value / 44.8) * 100) + "%" }}
                />
              </div>
              <span className="mlSr">
                , {[8, 14, 24, 27, 32, 70][j]}B, needs {value} GB of 28 GB free
                at {items[q]} –{" "}
                {["Runs fast", "Runs well", "Tight", "Won't fit"][rank]}
              </span>
            </div>
          );
        })}
      </section>
      <footer>
        {sizes[q].filter((n) => n < 28).length} of 6 fit at {items[q]}
        <em>28 GB free</em>
      </footer>
    </div>
  );
}
const names = ["Opus 5.5", "Sonnet 5.5", "Haiku 5.5", "Auto"],
  scores = [
    [2, 5, 5],
    [4, 4, 3],
    [5, 3, 1],
  ],
  descs = [
    "Hardest problems",
    "Everyday work",
    "Quick and light",
    "Picks per message",
  ];
function Picker() {
  const [open, O] = useState(true),
    [model, M] = useState(1),
    [pos, P] = useState(1),
    [thinking, T] = useState(false),
    [effort, E] = useState(1),
    [web, W] = useState(false),
    [hint, H] = useState("");
  const trigger = useRef(null),
    list = useRef(null),
    root = useRef(null);
  const close = () => {
    O(false);
    trigger.current.focus();
  };
  const choose = (i) => {
    M(i);
    close();
  };
  const start = () => {
    if (open) {
      close();
      return;
    }
    P(model);
    O(true);
    requestAnimationFrame(() => list.current?.focus());
  };
  useEffect(() => {
    if (!open) return;
    const outside = (e) => {
      if (!root.current?.contains(e.target)) O(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  const foot =
    hint ||
    (pos === 3
      ? descs[3]
      : "~" +
        [
          [2.1, 3.4, 5.3, 8.4],
          [0.9, 1.6, 2.3, 3.8],
          [0.4, 0.4, 0.4, 0.4],
        ][pos][thinking ? effort + 1 : 0] +
        "s first token · $" +
        [25, 15, 4][pos] +
        " / M tokens");
  return (
    <div
      className="mlPick"
      ref={root}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          if (open) close();
        }
      }}
    >
      <div>Ask anything…</div>
      <button
        ref={trigger}
        aria-expanded={open}
        aria-label={
          "Model: " + names[model] + (thinking ? ", extended thinking" : "")
        }
        onClick={start}
      >
        {model !== 3 && <b>{names[model][0]}</b>}
        {names[model]}
        <i />
      </button>
      {open && (
        <div
          className="mlMenu"
          role="dialog"
          aria-label="Model settings"
          style={{ height: thinking ? 367 : 337 }}
        >
          <header>
            MODEL<span>SPEED　QUALITY　COST</span>
          </header>
          <div
            role="listbox"
            aria-label="Model"
            tabIndex={0}
            ref={list}
            aria-activedescendant={"mlOpt" + pos}
            onKeyDown={(e) => {
              let j = {
                ArrowDown: (pos + 1) % 4,
                ArrowUp: (pos + 3) % 4,
                Home: 0,
                End: 3,
              }[e.key];
              if (j !== undefined) {
                e.preventDefault();
                P(j);
              }
              if (["Enter", " "].includes(e.key)) {
                e.preventDefault();
                choose(pos);
              }
            }}
          >
            {names.map((name, i) => (
              <div
                role="option"
                id={"mlOpt" + i}
                aria-selected={model === i}
                aria-label={
                  name +
                  ", " +
                  descs[i] +
                  (i < 3
                    ? ". Speed " +
                      scores[i][0] +
                      ", quality " +
                      scores[i][1] +
                      ", cost " +
                      scores[i][2] +
                      " of 5"
                    : "")
                }
                key={i}
                onMouseEnter={() => P(i)}
                onClick={() => choose(i)}
                className={pos === i ? "selected" : ""}
              >
                <b>{i === 3 ? "✦" : name[0]}</b>
                <div>
                  {name}
                  {model === i && <i />}
                  <small>{descs[i]}</small>
                </div>
                <span>
                  {scores[i]?.map((v, j) => (
                    <u key={j} style={{ "--v": v }} />
                  )) || "Varies"}
                </span>
              </div>
            ))}
          </div>
          <section>
            <button
              role="switch"
              aria-label="Extended thinking"
              aria-checked={thinking}
              onClick={() => T(!thinking)}
            >
              Extended thinking
              <i />
            </button>
            {thinking && (
              <div>
                Effort
                <Segments
                  name="Low Medium High"
                  widths={[37.8, 60.33, 40.61]}
                  items={["Low", "Medium", "High"]}
                  at={effort}
                  pick={E}
                />
              </div>
            )}
            <button
              role="switch"
              aria-label="Web search"
              aria-checked={web}
              onClick={() => W(!web)}
              onMouseEnter={() => H("Looks things up on the web when it helps")}
              onMouseLeave={() => H("")}
            >
              Web search
              <i />
            </button>
          </section>
          <footer>{foot}</footer>
        </div>
      )}
    </div>
  );
}
const routes = ["Claude Opus 5.5", "GPT-5.5", "Gemini 3 Flash", "Grok 5 Fast"],
  colors = ["#ed4839", "#e6af00", "#62c786", "#008ffc"],
  prices = ["0.0126", "0.0048", "0.0007", "0.0019"],
  shares = [
    [6, 21, 49, 24],
    [17, 42, 27, 14],
    [58, 30, 8, 4],
  ],
  costs = [0.0026, 0.0046, 0.0089];
function Router() {
  const [data, A] = useState([1, true, 0, 1]),
    [live, L] = useState(data),
    [version, V] = useState(14),
    [state, S] = useState(0),
    [menu, M] = useState(-1),
    [pos, P] = useState(0);
  const triggers = useRef([]),
    popup = useRef(null),
    deploy = useRef(null),
    [plan, fallback] = data;
  const dirty = data.some((x, i) => live[i] !== x);
  useEffect(() => {
    if (menu >= 0) popup.current?.children[pos]?.focus();
  }, [menu, pos]);
  useEffect(() => {
    if (!state) return;
    const t = setTimeout(
      () => {
        if (state === 1) {
          V((v) => v + 1);
          L(data);
          S(2);
        } else S(0);
      },
      state === 1 ? 1100 : 2500,
    );
    return () => clearTimeout(t);
  }, [state]);
  const update = (i, x) => {
    if (state === 1) return;
    S(0);
    let d = [...data];
    if (i >= 2 && x === d[5 - i]) d[5 - i] = d[i];
    d[i] = x;
    A(d);
  };
  function close() {
    triggers.current[menu]?.focus();
    M(-1);
  }
  const icon = (j) => (
    <i style={{ color: colors[j] }} aria-hidden>
      {["✳", "◎", "✦", "◌"][j]}
    </i>
  );
  return (
    <div
      className="mlCard mlRouter"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          if (menu >= 0) close();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) M(-1);
      }}
    >
      <header>
        Model router<small>chat-prod</small>
      </header>
      <div className="mlPolicy">
        <div>
          Blended cost　
          {plan === live[0]
            ? "·　Live policy"
            : (plan > live[0] ? "+" : "−") +
              (live[0] === 1
                ? [44, 0, 92][plan]
                : Math.round(
                    Math.abs(1 - costs[plan] / costs[live[0]]) * 100,
                  )) +
              "% vs live"}
          <div>
            <strong>${costs[plan].toFixed(4)}</strong> / 1K tokens
          </div>
        </div>
        <Segments
          name="Strategy"
          items={["Cost", "Balanced", "Quality"]}
          widths={[48.41, 76.91, 63.05]}
          at={plan}
          pick={(j) => update(0, j)}
        />
      </div>
      <div className="mlRoutes">
        <svg width="263" height="148">
          {routes.map((s, j) => {
            const y = 29 + 30 * j,
              path = "M4 74H76 C102 74 103 " + y + " 134 " + y + "H254";
            return (
              <g key={s}>
                <path
                  d={path}
                  fill="none"
                  stroke={colors[j]}
                  strokeWidth={shares[plan][j] * 0.12 + 1}
                  opacity=".26"
                />
                <circle r="3" fill={colors[j]} cx="258" cy={y} />
                <circle r="2.6" fill={colors[j]}>
                  <animateMotion
                    path={path}
                    dur={1.4 + j * 0.12 + "s"}
                    repeatCount="indefinite"
                  />
                </circle>
              </g>
            );
          })}
        </svg>
        <div>
          {routes.map((s, j) => (
            <div key={s}>
              {icon(j)}
              {s}
            </div>
          ))}
        </div>
      </div>
      <div className="mlTable">
        <div>
          <strong>Routes</strong>Share<span>p95</span>
          <span>$ / 1K</span>
        </div>
        {routes.map((s, j) => (
          <div key={s}>
            {icon(j)}
            {s}
            <u>
              <i
                style={{ background: colors[j], width: shares[plan][j] + "%" }}
              />
            </u>
            {shares[plan][j]}%<span>{[2.16, 1.34, 0.64, 1.09][j]} s</span>
            <span>${prices[j]}</span>
          </div>
        ))}
      </div>
      <div className="mlFallback">
        <button
          role="switch"
          aria-label="Fallback"
          aria-checked={fallback}
          onClick={() => update(1, !fallback)}
        >
          <i />
        </button>
        Fallback
        {[2, 3].map((i) => (
          <div key={i}>
            <button
              ref={(el) => (triggers.current[i] = el)}
              aria-expanded={menu === i}
              aria-label={
                (i === 2 ? "If this model fails: " : "Retry on: ") +
                routes[data[i]]
              }
              disabled={!fallback}
              style={{ width: [148, 103, 151, 119][data[i]] }}
              onClick={() => {
                M(menu === i ? -1 : i);
                P(data[i]);
              }}
            >
              {icon(data[i])}
              {routes[data[i]]}
            </button>
            {menu === i && (
              <div
                role="menu"
                ref={popup}
                onKeyDown={(e) => {
                  let k = {
                    ArrowDown: (pos + 1) % 4,
                    ArrowUp: (pos + 3) % 4,
                    Home: 0,
                    End: 3,
                  }[e.key];
                  if (k !== undefined) {
                    e.preventDefault();
                    P(k);
                  }
                }}
              >
                {routes.map((s, j) => (
                  <button
                    key={s}
                    role="menuitemradio"
                    aria-label={s + " $" + prices[j]}
                    aria-checked={data[i] === j}
                    onClick={() => {
                      update(i, j);
                      close();
                    }}
                  >
                    {icon(j)}
                    {s}
                    <span>${prices[j]}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
      <footer>
        Policy v{version} ·{" "}
        {state === 1
          ? "Deploying…"
          : state === 2
            ? "Deployed to chat-prod"
            : dirty
              ? "Unsaved changes"
              : "Live on chat-prod"}
        {dirty && !state && (
          <button
            onClick={() => {
              A(live);
              deploy.current.focus();
            }}
          >
            Revert
          </button>
        )}
        <button
          ref={deploy}
          aria-disabled={!dirty || !!state}
          onClick={() => {
            if (dirty && !state) S(1);
          }}
        >
          {["Deploy policy", "Deploying", "Deployed"][state]}
        </button>
      </footer>
    </div>
  );
}
export function ModelLab({ i }) {
  return (
    <div
      className="modelLab"
      onKeyDown={(e) => {
        if (e.key === "Escape") e.stopPropagation();
      }}
    >
      {i === 127 ? (
        <Cascade />
      ) : i === 130 ? (
        <Pull />
      ) : i === 132 ? (
        <Usage />
      ) : i === 128 ? (
        <Fit />
      ) : i === 129 ? (
        <Picker />
      ) : (
        <Router />
      )}
    </div>
  );
}
import { measures } from "./model-totals";
const providers = ["Anthropic", "OpenAI", "Google", "xAI"];
function Usage() {
  const [metric, measure] = useState(0),
    [cursor, setCursor] = useState(0),
    [active, select] = useState(-1);
  const { label, summary, details } = measures[metric],
    detail = details[active];
  const figures = [
    ["4.06M", "2.76M", "1.98M", "960k"],
    ["$26", "$25", "$6.2", "$3.5"],
    ["1.6k", "1.1k", "761", "370"],
  ][metric];
  const graph = useRef(null);
  function walk(e, j) {
    const i = {
      ArrowLeft: (j + 3) % 4,
      ArrowRight: (j + 1) % 4,
      Home: 0,
      End: 3,
    }[e.key];
    if (i != null) {
      e.preventDefault();
      graph.current.children[i].focus();
      select(i);
    }
    if (e.key === "Escape") select(-1);
  }
  return (
    <div className="mlCard mlUsage">
      <header>
        This week <strong>{["9.76M", "$60.36", "3,754"][metric]}</strong>
        <em>{["+38%", "-1%", "+34%"][metric]} since last week</em>
        <Segments
          tab
          name="Measure"
          at={metric}
          pick={(i) => {
            measure(i);
            select(-1);
          }}
          items={["Tokens", "Cost", "Requests"]}
          widths={[64.14, 48.41, 76.84]}
        />
      </header>
      <div className="mlChart">
        {[
          ["5M", "2.5M", "0"],
          ["$30", "$15", "$0"],
          ["1.6k", "800", "0"],
        ][metric].map((v, i) => (
          <div key={i} style={{ top: i * 100 }}>
            <span>{v}</span>
          </div>
        ))}
        <section
          role="group"
          aria-label={label + " per company"}
          ref={graph}
          onMouseLeave={() => select(-1)}
        >
          {providers.map((name, j) => (
            <button
              onKeyDown={(e) => walk(e, j)}
              tabIndex={cursor === j ? 0 : -1}
              aria-label={name + ": " + details[j].total}
              key={name}
              onMouseEnter={() => select(j)}
              onFocus={() => {
                setCursor(j);
                select(j);
              }}
              onBlur={() => select(-1)}
              onClick={(event) => {
                if (event.detail) select(j);
              }}
            >
              <div
                key={metric}
                style={{
                  background: colors[j],
                  height: [
                    [162.4, 110.4, 79.2, 38.4],
                    [171, 167, 41, 23],
                    [195, 133, 95, 46],
                  ][metric][j],
                  animationDelay: j * 60 + "ms",
                  opacity: detail && j !== active ? 0.4 : 1,
                }}
              >
                <span>{figures[j]}</span>
                {details[j].models.map(([, v], k) => (
                  <div
                    key={k}
                    style={{
                      height: v + "%",
                      background: "rgba(255,255,255," + k * 0.32 + ")",
                    }}
                  />
                ))}
              </div>
            </button>
          ))}
        </section>
        {detail && (
          <aside
            role="tooltip"
            style={{
              left: active < 2 ? active * 118 + 100 : active * 118 - 192,
            }}
          >
            <strong>{providers[active]}</strong>
            {detail.models.map(([n, v, sum]) => (
              <div key={n}>
                {n}
                <span>{v}%</span>
                <b>{sum}</b>
              </div>
            ))}
            <div>
              Total<span>{detail.total}</span>
            </div>
          </aside>
        )}
        <nav>
          {providers.map((s, j) => (
            <span key={s}>{s}</span>
          ))}
        </nav>
      </div>
      <section>
        <div>Tasks {providers[active] || "across all models"}</div>
        {(detail?.tasks || summary).map(([v, n], j) => (
          <div key={j} style={{ "--tone": colors[j] }}>
            <i />
            {["Search", "Analyze", "Code", "Test"][j]}
            <u>
              <i style={{ width: v + "%" }} />
            </u>
            <span>{v}%</span>
            <em className="mlSr">{n}</em>
          </div>
        ))}
      </section>
    </div>
  );
}
function useElapsed(period, offset = 0) {
  const [ms, time] = useState(offset),
    timer = useRef(0);
  useEffect(() => {
    timer.current = performance.now() - offset;
    const id = setInterval(
      () => time((performance.now() - timer.current) % period),
      25,
    );
    return () => clearInterval(id);
  }, []);
  return [
    ms,
    () => {
      timer.current = performance.now();
      time(0);
    },
  ];
}
function Pull() {
  const [t, run] = useElapsed(17750);
  const phase = t < 9700 ? 0 : t < 11600 ? 1 : t < 13400 ? 2 : 3;
  const name = [
    "Pulling " + Math.floor(t / 97) + "%",
    "Verifying",
    "Loading " + Math.floor((t - 11600) / 18) + "%",
    "Ready",
  ][phase];
  return (
    <div className="mlCard mlPull">
      <header>
        <b>✧</b>
        <div>
          Qwen 2.5 Coder 7B<small>4.7 GB</small>
        </div>
        <span role="status">{name}</span>
      </header>
      <section>
        {[
          "Weights",
          "Weights",
          "Weights",
          "Tokenizer",
          "Template",
          "License",
        ].map((s, j) => {
          const v =
              j >= 3
                ? 1
                : Math.max(
                    0,
                    Math.min(
                      1,
                      [(t + 720) / 9100, (t - 220) / 9600, (t - 720) / 8900][j],
                    ),
                  ),
            size = [1600, 1600, 1500][j];
          const ok = v >= 1 && (phase !== 1 || t >= 9900 + j * 310);
          const amount =
            j >= 3
              ? ["7 MB", "1.6 KB", "11.3 KB"][j - 3]
              : (v && v < 1
                  ? (v * size >= 1000
                      ? ((v * size) / 1000).toFixed(1)
                      : Math.floor(v * size) + " MB") + " / "
                  : "") +
                size / 1000 +
                " GB";
          return (
            <div key={j} className={ok ? "mlDone" : ""}>
              <i />
              {s}
              {j < 3 && <small>{j + 1} of 3</small>}
              <u>
                <i style={{ width: v * 100 + "%" }} />
              </u>
              <em>{amount}</em>
            </div>
          );
        })}
      </section>
      <footer>
        {["Pull", "Verify", "Load", "Ready"].map((s, j) => (
          <span key={s} style={{ opacity: j > phase ? 0.4 : 1 }}>
            {s}
          </span>
        ))}
        {phase === 3 ? (
          <button onClick={run}>Run</button>
        ) : (
          <em>
            {phase === 0
              ? Math.round(495 + 31 * Math.sin(t / 450)) +
                " MB/s　0:0" +
                Math.floor((9700 - t) / 1000) +
                " left"
              : phase === 1
                ? "Checking files"
                : "Loading model"}
          </em>
        )}
      </footer>
    </div>
  );
}
const samples = [
  [
    "Invoices folder",
    "Receipt – Blue Bottle Coffee",
    "Card ending 4421, two items, paid Dec 16 at 9:41.",
    "$18.40",
    0,
  ],
  [
    "Scanned PDF",
    "Handwritten delivery note",
    "Amount written as “four hundred and ten-ish”, no invoice number, signed J.",
    "$410.00",
    2,
  ],
  [
    "Invoices folder",
    "Invoice 7731 · Northwind Freight",
    "Freight Berlin → Vienna, 3 pallets. Amount due: $2,960.00.",
    "$2,960.00",
    0,
  ],
  [
    "Gmail",
    "Rechnung 2026-77 · Holzbau Maier",
    "Gesamtbetrag 3.480,00 € inkl. 20 % USt., zahlbar binnen 14 Tagen.",
    "€3,480.00",
    1,
  ],
  [
    "Gmail",
    "Invoice INV-2041 · Acme Supplies",
    "Total due $1,284.00 by Jan 12, net 30. Bank details on page 2.",
    "$1,284.00",
    0,
  ],
  [
    "Gmail",
    "Credit note CN-118",
    "Credit of $240.00 against invoice INV-1998, returned chairs.",
    "−$240.00",
    0,
  ],
  [
    "Gmail",
    "Your Figma receipt",
    "Professional plan, 12 seats, billed yearly. Total $1,728.00.",
    "$1,728.00",
    0,
  ],
];
const cycle = [
  0, 1, 2, 3, 4, 0, 5, 2, 6, 4, 0, 5, 2, 6, 4, 3, 5, 2, 6, 4, 0, 5, 2, 6, 4, 0,
  5, 2, 6, 4,
];
function Cascade() {
  const [t] = useElapsed(cycle.length * 2600);
  const index = Math.floor(t / 2600),
    [source, name, body, total, level] = samples[cycle[index]];
  const teams = ["Jev", "Large model", "Finance team"],
    age = t % 2600,
    ready = !index || age > 600 + level * 590;
  const n = [83, 9, 4];
  cycle.slice(1, index + (ready ? 1 : 0)).forEach((i) => n[samples[i][4]]++);
  const count = n.reduce((a, b) => a + b),
    cost = (n[0] * 0.02 + n[1] * 9 + n[2] * 9) / count;
  return (
    <div className="mlCascade">
      <svg width="772" height="455">
        <path
          d="M275 190H291Q301 190 301 180V36Q301 26 312 26H328M351 105V277"
          stroke="#a4cfff"
          fill="none"
        />
      </svg>
      <div className="mlCard mlInvoice" key={index}>
        <header>
          <b>▰</b>
          <div>
            {source}
            <small>Just came in</small>
          </div>
        </header>
        <section>
          {name}
          <em>{body}</em>
        </section>
        <footer>
          {ready ? (
            <>
              total: <strong>{total}</strong>
              <span>{teams[level]}</span>
            </>
          ) : age < 540 ? (
            "Jev is reading"
          ) : age < 1160 ? (
            "Large model is reading"
          ) : (
            "Waiting for Finance team"
          )}
        </footer>
      </div>
      <section>
        {teams.map((s, j) => (
          <div
            className="mlCard"
            key={s}
            style={{ "--tone": ["#1ca1ff", "#ab47ff", "#ff4386"][j] }}
          >
            <header>
              <b>⠿</b>
              <div>
                {s}
                <small>
                  {
                    [
                      "Typed extraction",
                      "Reads the messy ones",
                      "Checks what's left",
                    ][j]
                  }
                </small>
              </div>
              <em>{["0.4 ms", "2.1 s", "6 min"][j]}</em>
              <em>{["$0.02 / 1k", "$9.00 / 1k", "$1.40 each"][j]}</em>
              <strong>{Math.round((n[j] * 100) / count)}%</strong>
            </header>
            <div className="mlSquares">
              {Array.from({ length: n[j] }, (_, k) => (
                <i key={k} style={{ opacity: 0.34 + (0.65 * (k % 46)) / 45 }} />
              ))}
            </div>
          </div>
        ))}
        <div className="mlKpis">
          {["Cost per 1k", "Median time", "Saved"].map((s, j) => (
            <div className="mlCard" key={s}>
              <small>{s}</small>
              {
                [
                  "$" + cost.toFixed(2),
                  "0.4 ms",
                  Math.round(100 - (100 * cost) / 9) + "%",
                ][j]
              }
              <em>{[" vs $9.00", " vs 2.1 s", ""][j]}</em>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
