import React, {
  useEffect,
  useState as state,
  useRef,
  useLayoutEffect,
} from "react";
import { portrait } from "./data";
import { stations } from "./agents-stations";
import { useTicker } from "./agents-finder";
const routes = [
  ["Planner", "Claude Opus 5.5", "#3282ff", 104, [3, 4, 8, 15, 18, 19, 20]],
  ["Coder", "GPT-5.5 Codex", "#ab4aff", 95, [4, 5, 6, 7, 15]],
  ["Writer", "Gemini 3 Pro", "#00bfa9", 95, [4, 9, 10, 11, 15]],
  ["Researcher", "Claude Sonnet 5.5", "#fe8a24", 125, [0, 1, 2, 6]],
  ["QA", "GPT-5.5", "#ff3898", 78, [15, 16, 17, 19]],
  ["Support", "Gemini 3 Flash", "#5b65fc", 106, [11, 12, 13, 14]],
];
const stops = [
  [0, "000000"],
  [3, "100100"],
  [6, "211200"],
  [10, "222400"],
  [14, "233400"],
  [18, "253401"],
  [21, "255402"],
  [25, "355414"],
  [29, "455424"],
  [32, "555444"],
  [41, "755444"],
];
function Map() {
  const t = useTicker(500) % 51,
    [open, O] = state(-1),
    refs = useRef([]),
    host = useRef(null),
    close = useRef(null),
    byKey = useRef(false);
  const positions = stops
    .findLast((s) => s[0] <= t)[1]
    .split("")
    .map(Number);
  function select(e, j) {
    byKey.current = !e.detail;
    O(j === open ? -1 : j);
  }
  function dismiss() {
    O(-1);
    refs.current[open]?.focus({ preventScroll: true });
  }
  useLayoutEffect(() => {
    if (open >= 0 && byKey.current)
      close.current?.focus({ preventScroll: true });
  }, [open]);
  useEffect(() => {
    function out(e) {
      if (!e.target.closest(".amMap button,.amPopup")) O(-1);
    }
    document.addEventListener("pointerdown", out, true);
    return () => document.removeEventListener("pointerdown", out, true);
  }, []);
  const related = (i) =>
    routes.flatMap((r, j) => (r[4].includes(i) ? [j] : []));
  const current = (i) =>
    related(i).some(
      (j) =>
        routes[j][4][positions[j]] === i &&
        (![1, 2, 4, 5].includes(j) || positions[j] > 0),
    );
  const passed = (i) =>
    related(i).some((j) => routes[j][4].indexOf(i) < positions[j]);
  const line = open < 6 ? routes[open] : null,
    point = stations[open - 6],
    name = line ? line[0] + " line" : point?.[0],
    pin =
      point?.[1] ||
      67 +
        routes.slice(0, open).reduce((a, r) => a + r[3] + 6, 0) +
        (line?.[3] || 0) / 2;
  return (
    <div
      className="amMap"
      ref={host}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open !== -1) dismiss();
      }}
    >
      <section className="anPanel" />
      <b>Ship v2.4</b>
      <header>
        {routes.map(([agent, model, color, width, ids], j) => {
          let n = positions[j],
            where = n === ids.length ? "arrived" : "at " + stations[ids[n]][0];
          return (
            <button
              key={j}
              style={{ width, "--route": color }}
              aria-label={
                agent +
                " line, " +
                model +
                " – " +
                where +
                ", " +
                n +
                " of " +
                ids.length +
                " stations"
              }
              aria-expanded={open === j}
              ref={(el) => (refs.current[j] = el)}
              onClick={(e) => select(e, j)}
            >
              {agent}
              <i data-mark={["✳", "◎", "✦", "✳", "◎", "✦"][j]} />
            </button>
          );
        })}
      </header>
      <svg width="894" height="720" fill="none">
        {routes.map(([agent, model, color, width, ids], j) => {
          const path = (ids) =>
            ids
              .map((id, n) => {
                let [, x, y] = stations[id];
                return (n ? "L" : "M") + x + " " + y;
              })
              .join(" ");
          return (
            <g
              key={j}
              stroke={color}
              strokeWidth="2"
              strokeLinejoin="round"
              opacity={line && open !== j ? 0.2 : 1}
            >
              <path opacity=".25" d={path(ids)} />
              <path
                className="amTrail"
                d={path(ids.slice(0, positions[j] + 1))}
              />
            </g>
          );
        })}
      </svg>
      {stations.map(([label, x, y], j) => {
        const lines = related(j),
          multi = lines.length > 1,
          here = current(j),
          done = passed(j),
          color = multi ? "#888" : routes[lines[0]][2];
        const location = here
          ? "a train is here"
          : done
            ? "passed"
            : "not reached yet";
        const offset =
          [6, 8, 9, 12, 14, 16, 17, 18].includes(j) || j === 3
            ? "bottom"
            : [11, 15, 19].includes(j)
              ? "side"
              : "top";
        return (
          <button
            key={j}
            ref={(el) => (refs.current[j + 6] = el)}
            style={{
              left: x,
              top: y,
              "--route": color,
              opacity: line && !lines.includes(open) ? 0.28 : 1,
            }}
            className="amStop"
            data-placement={offset}
            data-here={here}
            data-passed={done}
            aria-label={
              label +
              (multi ? " – interchange, " : ", ") +
              lines.map((k) => routes[k][0]).join(" and ") +
              " line" +
              (multi ? "s" : "") +
              ", " +
              location
            }
            aria-expanded={open === j + 6}
            onClick={(e) => select(e, j + 6)}
          >
            <span>{label}</span>
          </button>
        );
      })}
      {open >= 0 && (
        <section
          className="amPopup anPanel"
          role="dialog"
          aria-label={name}
          style={{
            left: Math.min(593, Math.max(45, Math.round(pin - 128))),
            top: point
              ? point[2] >= 485
                ? point[2] - 215
                : point[2] + 10
              : 163,
          }}
        >
          <button aria-label="Close" ref={close} onClick={dismiss}>
            ×
          </button>
          {line ? (
            <>
              <b>{line[0]}</b>
              <small>{line[1]}</small>
              {line[4].map((id, n) => (
                <div
                  key={id}
                  style={{ color: n <= positions[open] ? line[2] : "#888" }}
                >
                  {stations[id][0]}
                  {n === positions[open] && <span>Now</span>}
                </div>
              ))}
            </>
          ) : (
            <>
              <small>
                {related(open - 6).length === 1 ? "Station" : "Interchange"} 
                {current(open - 6)
                  ? "Train here"
                  : passed(open - 6)
                    ? "Passed"
                    : "Not reached"}
              </small>
              <b>{name}</b>
              {point.slice(3).map((text, j) => (
                <p key={j}>{text}</p>
              ))}
            </>
          )}
        </section>
      )}
    </div>
  );
}
const people = [
  ["Lena Hoffmann", "Operations lead", 356, 204, "leads 2"],
  ["Noah Bennett", "Support lead", 160, 320, "owns 2 agents"],
  [
    "Triage",
    "Haiku 4.5",
    62,
    436,
    "Linear, Slack, Notion",
    "Sorting 38 new tickets by urgency",
  ],
  [
    "Refunds",
    "Sonnet 4.5",
    258,
    436,
    "Stripe, Slack",
    "Order #48213 – charged twice",
  ],
  ["Mara Lindqvist", "Engineering lead", 552, 320, "owns 3 agents"],
  [
    "Code review",
    "GPT-5",
    552,
    436,
    "GitHub, Linear, Vercel, Slack",
    "Reviewing PR #482 – checkout rounding",
  ],
  [
    "Test runner",
    "Gemini 2.5",
    454,
    552,
    "GitHub Actions, Vercel preview",
    "Running 214 tests on PR #482",
  ],
  [
    "Docs writer",
    "Sonnet 4.5",
    650,
    552,
    "Notion, Figma, GitHub",
    "Changelog for v2.4",
  ],
];
const children = [[1, 4], [2, 3], [], [], [5], [6, 7], [], []];
function Org() {
  const t = useTicker(500) % 38,
    [selected, S] = state(-1),
    [index, I] = state(0),
    [handled, H] = state([]),
    refs = useRef([]);
  useEffect(() => {
    if (t === 0) H([]);
  }, [t]);
  useEffect(() => {
    function out(e) {
      if (!e.target.closest(".amOrg [role=treeitem],.amOrg [role=dialog]"))
        S(-1);
    }
    document.addEventListener("pointerdown", out, true);
    return () => document.removeEventListener("pointerdown", out, true);
  }, []);
  const refund = t >= 3 && t < 24 && !handled.includes(3),
    test = t >= 16 && t < 31 && !handled.includes(6);
  const ask = (j) =>
    refund && [1, 3].includes(j) ? 3 : test && [4, 6].includes(j) ? 6 : null;
  const status = (j) =>
    ask(j)
      ? "Waiting"
      : (j === 7 && (t < 10 || t >= 31)) || (j === 2 && t >= 30 && t < 36)
        ? "Idle"
        : "Working";
  function focus(j) {
    I(j);
    refs.current[j]?.focus({ preventScroll: true });
  }
  function select(j) {
    S(selected === j ? -1 : j);
    focus(j);
  }
  function key(e, j) {
    const row = [[0], [1, 4], [2, 3, 5], [6, 7]].find((row) => row.includes(j));
    const next = {
      ArrowDown: children[j][0] ?? j,
      ArrowUp: children.findIndex((c) => c.includes(j)),
      ArrowLeft: row[row.indexOf(j) - 1] ?? j,
      ArrowRight: row[row.indexOf(j) + 1] ?? j,
      End: 7,
      Home: 0,
    }[e.key];
    if (next != null) {
      e.preventDefault();
      focus(Math.max(0, Math.min(7, next)));
    }
    if (["Enter", " "].includes(e.key)) {
      e.preventDefault();
      select(j);
    }
  }
  function node(j) {
    const [name, title, x, y, info, work] = people[j],
      isAgent = !!work,
      child = children[j],
      q = ask(j),
      label = [
        name,
        title,
        isAgent
          ? status(j) + ", uses " + info
          : info + (q ? ", 1 request waiting" : ""),
      ].join(", ");
    return (
      <div role="none" key={j}>
        <div
          role="treeitem"
          aria-selected={selected === j}
          aria-level={(y - 204) / 116 + 1}
          aria-label={label}
          tabIndex={index === j ? 0 : -1}
          ref={(el) => (refs.current[j] = el)}
          onFocus={() => I(j)}
          onClick={() => select(j)}
          onKeyDown={(e) => key(e, j)}
          data-selected={selected === j}
          style={{
            "--agent": [
              "",
              "",
              "#348bff",
              "#a547ff",
              "",
              "#00bfa2",
              "#ff4199",
              "#92dfa8",
            ][j],
          }}
        >
          <header>
            {isAgent ? (
              <i />
            ) : (
              <img
                width="30"
                height="30"
                alt=""
                src={portrait([0, 1, 4].indexOf(j))}
              />
            )}
            <span>
              <b>{name}</b>
              <small>{title}</small>
            </span>
          </header>
          <footer>
            {isAgent ? (
              <>
                <i />
                {j === 5 && "+1"}
                <span>{status(j)}</span>
              </>
            ) : q ? (
              <strong>{people[q][0]} asks →</strong>
            ) : (
              <>
                <i />
                {info === "leads 2"
                  ? "Leads 2 people"
                  : info.replace("owns", "Owns")}
              </>
            )}
          </footer>
        </div>
        {!!child.length && <div role="group">{child.map(node)}</div>}
      </div>
    );
  }
  const [name, title, x, y, tools, work] = people[selected] || [],
    request = ask(selected),
    staff =
      selected === 1
        ? [2, 3]
        : selected === 4
          ? [5, 6, 7]
          : selected === 5
            ? [6, 7]
            : [],
    prompt = (j) =>
      j === 3
        ? "Refund €640 for order #48213?"
        : "One flaky test – rerun or skip?";
  return (
    <div
      className="amOrg"
      onKeyDown={(e) => {
        if (e.key === "Escape" && selected >= 0) {
          S(-1);
          focus(selected);
        }
      }}
    >
      <header>
        <b>Operations</b>
        {(refund || test) && <span>{+refund + +test} waiting</span>}
        <small>
          3 people ·{" "}
          {people.filter((r, j) => r[5] && status(j) === "Working").length}/5
          working
        </small>
      </header>
      <svg width="894" height="800" fill="none" stroke="#ccc" strokeWidth="1.5">
        {children.flatMap((list, j) =>
          list.map((k) => {
            const a = people[j][2] + 91,
              b = people[k][2] + 91,
              h = people[j][3] + 80;
            return (
              <g key={k}>
                <path
                  d={
                    "M" +
                    a +
                    " " +
                    h +
                    " v12 Q" +
                    a +
                    " " +
                    (h + 18) +
                    " " +
                    (a + 6 * Math.sign(b - a)) +
                    " " +
                    (h + 18) +
                    " H" +
                    (b - 6 * Math.sign(b - a)) +
                    " Q" +
                    b +
                    " " +
                    (h + 18) +
                    " " +
                    b +
                    " " +
                    (h + 24) +
                    " V" +
                    (h + 35)
                  }
                />
                <circle cx={a} cy={h} r="3" fill="white" />
                <path
                  d={"M" + (b - 3) + " " + (h + 30) + "h6l-3 5Z"}
                  fill="#ccc"
                />
              </g>
            );
          }),
        )}
      </svg>
      <div role="tree">
        <div role="none">{node(0)}</div>
      </div>
      {selected >= 0 && (
        <section
          className="anPanel"
          role="dialog"
          aria-label={name + " – details"}
          style={{
            left: Math.max(53, Math.min(557, x - 51)),
            top: y > 436 ? y - 246 : y + 88,
          }}
        >
          <b>{name}</b>
          <small>
            {title} {work && status(selected)}
          </small>
          {request && (
            <div className="amQuestion">
              <b>{people[request][0]} asks</b>
              {prompt(request)}
              <footer>
                {["Reply", "Approve"].map((s) => (
                  <button
                    key={s}
                    onClick={() => {
                      H([...handled, request]);
                      focus(selected);
                    }}
                  >
                    {s}
                  </button>
                ))}
              </footer>
            </div>
          )}
          {selected > 0 && (
            <p>
              {work
                ? "Owner " + people[selected < 4 ? 1 : 4][0]
                : "Reports to Lena Hoffmann"}
            </p>
          )}
          {selected > 5 && <p>Runs under Code review</p>}
          {work && (
            <>
              <p>Now {work}</p>
              <p>Uses {tools}</p>
            </>
          )}
          {staff.length > 0 && (
            <>
              <p>
                {work ? "2 sub-agents" : "Owns " + staff.length + " agents"}
              </p>
              {staff.map((j) => (
                <footer key={j}>
                  {people[j][0]}
                  <small>{status(j)}</small>
                </footer>
              ))}
            </>
          )}
        </section>
      )}
      <div role="status">
        {test
          ? "Test runner asks Mara Lindqvist: " + prompt(6)
          : refund
            ? "Refunds asks Noah Bennett: " + prompt(3)
            : ""}
      </div>
    </div>
  );
}
export function AgentMap({ i }) {
  return (
    <div
      className="anStage"
      style={{ height: i === 43 ? 720 : 800 }}
      onKeyDown={(e) => {
        if (e.key === "Escape") e.stopPropagation();
      }}
    >
      {i === 43 ? <Map /> : <Org />}
    </div>
  );
}
const panels = [
  ["Pricing page", "80%", "2 handoffs  ◷ 6 min", "Reviewer", "#0788ff"],
  [
    "Refund errors are climbing",
    "8.4%",
    "41 failed runs  ◷ 18 min",
    "Support agent",
    "#f54935",
  ],
  ["Run limits", "96%", "Run 318", "Coding agent", "#ff8610"],
  [
    "Competitor research",
    "1/3",
    "3 subagents  ◷ 4 min",
    "Research agent",
    "#ae44ff",
  ],
  ["Context window", "71%", "142K of 200K tokens", "Coding agent", "#ff3e96"],
  ["Agent health", "98.2%", "1,204 runs", "Last 18 h", "#00baa5"],
  ["Model spend", "$41.60", "6.2M tokens", "Last 14 days", "#0b8cff"],
];
function Charts({ j }) {
  if (!j)
    return (
      <div className="amFlow">
        <svg width="326" height="76" fill="none" stroke="#0788ff">
          <path d="M78 18v12q0 6 6 6h16M156 43v13q0 6 6 6h12M267 0V76" />
        </svg>
        <span>Plan</span>
        <span>Build page</span>
        <span>Compare design</span>
        <span>Ship</span>
      </div>
    );
  if (j === 1)
    return (
      <div className="amErrors">
        <small>Prompt v14</small>
        <svg viewBox="0 0 328 76" fill="none" strokeWidth="1.5">
          <path
            stroke="#aaa"
            d="M0 66L35 64L63 70L94 66L118 69L154 66L181 69"
          />
          <path
            stroke="#fa422d"
            d="M181 69L195 34L202 28L214 16L225 19L240 5L255 10L271 8L284 13L298 6L312 12L326 8"
          />
        </svg>
      </div>
    );
  if (j === 2)
    return (
      <div className="amLimits">
        {[
          ["Tokens", "310K", "500K", 62],
          ["Tool calls", "48", "50", 96],
          ["Retries", "4", "5", 80],
          ["Cost", "$2.10", "$5.00", 42],
          ["Minutes", "18", "30", 60],
          ["Subagents", "3", "8", 38],
        ].map(([k, n, limit, w]) => (
          <div key={k}>
            {k}
            <span>
              {n} / {limit}
            </span>
            <i
              style={{
                "--width": w + "%",
                "--bar": w >= 90 ? "#f34" : w >= 75 ? "#ebb000" : "#0589ff",
              }}
            />
          </div>
        ))}
      </div>
    );
  if (j === 3)
    return (
      <div className="amResearch">
        <svg width="80" height="80" fill="none" stroke="#75bdff">
          <path d="M0 40 H60 M36 40 V18 Q36 11 43 11 H60M36 40 V62 Q36 69 43 69 H60" />
        </svg>
        {[
          "Read 12 pricing pages",
          "Sum up customer reviews",
          "Write the comparison",
        ].map((s, j) => (
          <div key={s}>
            {s}
            <small>{["Done", "1:48", "Queued"][j]}</small>
          </div>
        ))}
      </div>
    );
  if (j === 4)
    return (
      <div className="amContext">
        {Array.from({ length: 40 * 9 }, (_, k) => (
          <i
            key={k}
            style={{
              background:
                k < 28
                  ? "#a447ff"
                  : k < 162
                    ? "#058dff"
                    : k < 255
                      ? "#ff8a1c"
                      : "#eee",
            }}
          />
        ))}
      </div>
    );
  if (j === 5)
    return (
      <div className="amHealth">
        {["99.8%", "95.1%", "99.6%"].map((text, k) => (
          <div key={text}>
            {Array.from({ length: 36 }, (_, x) => (
              <i
                key={x}
                style={{
                  background: [x === 15, x > 20 && x < 25, x === 6][k]
                    ? "#ff4135"
                    : "#eee",
                }}
              />
            ))}
            <small>{text}</small>
          </div>
        ))}
      </div>
    );
  return (
    <div className="amSpend">
      {[37, 41, 37, 48, 52, 23, 20, 51, 58, 54, 62, 66, 62, 76].map((h, j) => (
        <i
          key={j}
          style={{ height: h, opacity: j <= 9 ? 1 : 1 - (j - 9) * 0.17 }}
        />
      ))}
    </div>
  );
}
export function Observation() {
  const [index, I] = state(0),
    [hover, H] = state(false),
    [focus, F] = state(false),
    drag = useRef(null);
  function go(n) {
    I((n + 7) % 7);
  }
  useEffect(() => {
    if (hover || focus) return;
    const id = setInterval(() => I((i) => (i + 1) % 7), 4800);
    return () => clearInterval(id);
  }, [hover, focus]);
  return (
    <div className="anStage" style={{ height: 520 }}>
      <section
        role="region"
        tabIndex={0}
        aria-label="What the agents are doing"
        className="amObserve"
        onFocus={() => F(true)}
        onBlur={() => F(false)}
        onMouseEnter={() => H(true)}
        onMouseLeave={() => H(false)}
        onKeyDown={(e) => {
          const v = {
            Home: 0,
            End: 6,
            ArrowRight: index + 1,
            ArrowDown: index + 1,
            ArrowLeft: index - 1,
            ArrowUp: index - 1,
          }[e.key];
          if (v !== undefined) {
            e.preventDefault();
            go(v);
          }
          if (e.key === "Escape") e.stopPropagation();
        }}
        onPointerDown={(e) => {
          drag.current = e.clientY;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerUp={(e) => {
          if (drag.current == null) return;
          let dy = e.clientY - drag.current;
          drag.current = null;
          let rect = e.currentTarget.getBoundingClientRect(),
            y = ((e.clientY - rect.top) * 288) / rect.height;
          if (Math.abs(dy) > 22) go(index + (dy > 0 ? 1 : -1));
          else if (y < 52 || y > 236) go(index + (y < 52 ? 1 : -1));
        }}
        onPointerCancel={() => (drag.current = null)}
      >
        <span
          aria-live="polite"
          style={{
            position: "absolute",
            width: 1,
            height: 1,
            overflow: "hidden",
            clipPath: "inset(50%)",
          }}
        >
          {index + 1} of 7: {panels[index][0]}, {panels[index][1]}
        </span>
        {panels.map(([label, value, metric, agent, color], j) => {
          let delta = ((j + 10 - index) % 7) - 3,
            d = Math.abs(delta);
          if (d > 2) return null;
          return (
            <article
              key={j}
              role="group"
              data-active={!d}
              className="anPanel"
              aria-label={j + 1 + " of 7: " + label + ", " + value}
              style={{
                "--accent": color,
                top: [266, 244, 52, 0, -22][delta + 2],
                left: [0, 14, 24][d],
                width: [360, 332, 312][d],
                height: d ? 44 : 184,
                opacity: d === 2 ? 0 : 1,
                zIndex: 3 - d,
              }}
            >
              <header>
                <i data-icon={["⇄", "⚠", "◴", "⊹", "⊞", "∿", "▥"][j]} />
                <b>{label}</b>
                <span>{value}</span>
              </header>
              <Charts j={j} />
              <footer>
                {metric}
                <span>{agent}</span>
              </footer>
            </article>
          );
        })}
      </section>
    </div>
  );
}
