import React, { useState, useEffect, useRef } from "react";
export function useSceneClock(period, step = 100) {
  const [t, tick] = useState(0);
  useEffect(() => {
    const start = performance.now(),
      timer = setInterval(
        () => tick((performance.now() - start) % period),
        step,
      );
    return () => clearInterval(timer);
  }, [period, step]);
  return t;
}
function Mode() {
  return (
    <>
      <div className="scMode">
        <span>Ask anything</span>
        <span>Give the agent a task</span>
        <footer>
          <i />
          <i />
          <b>Agent</b>
          <i />
        </footer>
      </div>
      <svg
        aria-hidden="true"
        className="scCursor"
        width="32"
        height="38"
        viewBox="0 0 32 38"
      >
        <path
          fill="#161b32"
          stroke="white"
          strokeWidth="1.5"
          d="M2 6Q2 -1 8 3L27 19Q32 26 23 25L15 24L9 32Q2 37 2 28Z"
        />
      </svg>
    </>
  );
}
function Folder() {
  return (
    <div
      className="scFolder"
      role="img"
      aria-label="Blue folder holding three documents behind a frosted front pocket"
    >
      <div>
        <svg aria-hidden="true" width="224" height="187">
          <path
            fill="#61b9eb"
            d="M0 16Q0 0 16 0H66Q73 0 78 7T89 14H208Q224 14 224 30V172Q224 187 208 187H16Q0 187 0 171Z"
          />
        </svg>
        <i />
        <i />
        <i />
        <span />
      </div>
    </div>
  );
}
const keys = [
  "esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 ◯",
  "^ 1 2 3 4 5 6 7 8 9 0 ß ´ ⌫",
  "⇥ q w e r t z u i o p ü + ↩",
  "⇪ a s d f g h j k l ö ä #",
  "⇧ < y x c v b n m , . - ⇧",
  "fn ⌃ ⌥ ⌘ _ ⌘ ⌥ ← ↑↓ →",
];
function GlowKeyboard() {
  const t = useSceneClock(16000, 80),
    [input, type] = useState(null),
    example = "Find a quiet hike near Zermatt",
    progress = Math.floor((t - 1450) / 375);
  let value =
    input ??
    (progress < 0
      ? ""
      : progress === 8
        ? "Find a qw"
        : progress === 9
          ? "Find a q"
          : example.slice(0, Math.max(0, progress - (progress > 9 ? 2 : 0))));
  const current = value.slice(-1).toLowerCase();
  return (
    <div
      className="scKeyboard"
      role="group"
      aria-label="AI chat input above a glass keyboard and a moving colour gradient"
    >
      <article>
        <i />
        <input
          placeholder="Ask AI anything..."
          value={value}
          onChange={(e) => type(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape") e.stopPropagation();
            if (e.key === "Enter") {
              e.stopPropagation();
              type("");
            }
          }}
        />
      </article>
      <section>
        {keys.map((row, j) => (
          <div key={j}>
            {row.split(" ").map((s, k) => (
              <span
                key={k}
                className={s === current && current ? "pressed" : ""}
                data-key={s}
              >
                {s === "_" || s === "◯" ? (
                  ""
                ) : s === "↑↓" ? (
                  <>
                    ↑<br />↓
                  </>
                ) : (
                  s
                )}
              </span>
            ))}
          </div>
        ))}
      </section>
    </div>
  );
}
function Inspect({ compose = false }) {
  const clock = useSceneClock(7800, 90),
    part = Math.max(0, Math.floor((clock - 200) / 2600)),
    name = (
      compose ? ["Message", "Toolbar", "Footer"] : ["Header", "Task", "Meta"]
    )[part];
  const title = compose
    ? [
        "Summarize the pricing research for the team",
        "Ask the agents to ship the new pricing page",
      ]
    : [
        "Compare the pricing of five competitors",
        "Build the page and wire up checkout",
      ];
  return (
    <div className={"scInspect " + (compose ? "composer" : "")}>
      {title.map((s, i) => (
        <article key={s}>
          {compose ? (
            <>
              <section>{s}</section>
              <div>
                <b>Auto</b>
                <i />
              </div>
              <footer>
                Work in a folder<small>Connect apps</small>
              </footer>
            </>
          ) : (
            <>
              <header>
                <i />
                <b>
                  {i ? "Coder" : "Researcher"}
                  <small>{i ? "GPT-6 Sol" : "Sonnet 5.5"}</small>
                </b>
                <em>{i ? "Running" : "Done"}</em>
              </header>
              <section>{s}</section>
              <footer>
                {i ? "$0.42" : "$0.18"} · {i ? "48s" : "55s"}
              </footer>
            </>
          )}
        </article>
      ))}
      <aside
        key={part}
        style={{
          top: (compose ? [185, 249, 307] : [183, 238, 295])[part],
          height: (compose ? [76, 64, 55] : [60, 64, 46])[part],
        }}
      >
        <b>{name}</b>
        <i>10</i>
        <i>10</i>
        {part !== 2 && <i>0</i>}
        <em>W Fill {compose ? [292, 300, 308][part] : 236}px</em>
      </aside>
      <svg
        aria-hidden="true"
        style={{ top: (compose ? [236, 274, 332] : [215, 276, 318])[part] }}
        width="26"
        height="29"
        viewBox="0 0 26 29"
      >
        <path
          d="M7 20v-15q2 -4 4 0v8q1 -5 4 -2q3 -2 4 2q4 -2 4 3q0 9 -8 9q-5 0 -12 -7q-1 -5 4 -1"
          fill="white"
          stroke="#777"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}
function Flow() {
  const t = useSceneClock(16000, 50),
    names = ["Zendesk", "Okta", "Snowflake", "Slack", "ClickUp"],
    symbols = ["◩", "✺", "❄", "✣", "⌃"];
  return (
    <div
      className="scFlow"
      role="img"
      aria-label="Integrations like Slack, Okta and Snowflake sending data into a central data analysis hub"
    >
      <svg aria-hidden="true" width="894" height="555">
        <path
          d="M706 -20 Q380 265 711 580"
          fill="none"
          stroke="#fff9"
          strokeWidth="2"
          strokeDasharray="8 8"
        />
      </svg>
      <article>
        Data Analysis<small>Centralized Data Processing</small>
        <i data-symbol="✤" />
      </article>
      {Array.from({ length: 6 }, (_, i) => {
        const elapsed = Math.max(0, t - 1300) / 3200,
          slot = (i - Math.floor(elapsed) + 5) % 5;
        let y = (i - 3 + (elapsed % 1)) * 140,
          x = Math.abs(y) ** 2 * 0.0019,
          active = Math.abs(y) < 64;
        return (
          <section
            key={i}
            style={{
              transform: "translate(" + (510 + x) + "px," + (238 + y) + "px)",
              opacity: Math.max(0.12, 1 - Math.abs(y) / 450),
            }}
            className={active ? "hot" : ""}
          >
            <i data-symbol={symbols[slot]} />
            API Integration<small>{names[slot]}</small>
          </section>
        );
      })}
    </div>
  );
}
function Models() {
  const active = [1, 2, 0][Math.floor(useSceneClock(5400, 90) / 1800)];
  return (
    <section className="scModels">
      <header>Best models</header>
      {[
        "DeepSeek",
        "GPT",
        "Claude Opus",
        "Gemini",
        "Mistral Large",
        "Qwen",
        "Llama",
      ].map((s, i) => (
        <div key={s} className={i === active ? "selected" : ""}>
          <i
            style={{
              color: [
                "#416afa",
                "#111",
                "#e37652",
                "#207ffc",
                "#fd5215",
                "#5944ef",
                "#1687ff",
              ][i],
            }}
            data-symbol={["◒", "◎", "✳", "✦", "▤", "✧", "∞"][i]}
          />
          {s}
        </div>
      ))}
    </section>
  );
}

function Branches() {
  return (
    <div
      className="scBranches"
      role="img"
      aria-label="Lines branching out to Gmail, Slack and Notion tiles"
    >
      <svg aria-hidden="true" width="560" height="373">
        {[143, 280, 417].map((x, i) => {
          let d = "M280 80 C280 134 " + x + " 128 " + x + " 202";
          return (
            <g key={i} fill="none" strokeWidth="2">
              <path d={d} stroke="#e4e8ed" />
              <path
                d={d}
                pathLength="100"
                stroke={["#ed554c", "#ab94e8", "#414fcf"][i]}
                strokeDasharray="17 110"
                style={{ animationDelay: i * 1.4 + "s" }}
              />
            </g>
          );
        })}
      </svg>
      <i>
        <svg aria-hidden="true" width="46" height="42" viewBox="0 0 46 42">
          <path
            fill="#f44336"
            d="M0 40V7Q0 1 7 4L23 17 39 4Q46 1 46 7V40H36V19L23 30 10 19V40Z"
          />
          <path fill="#3584ff" d="M36 40V19L46 12V40" />
          <path fill="#15af62" d="M36 33V19L46 12V33" />
        </svg>
      </i>
      <i>
        {Array.from({ length: 8 }, (_, i) => (
          <u
            key={i}
            style={{
              transform: "rotate(" + Math.floor(i / 2) * 90 + "deg)",
              background: ["#37c6ed", "#28b477", "#efab28", "#da144d"][
                Math.floor(i / 2)
              ],
            }}
          />
        ))}
      </i>
      <i>
        <em />
      </i>
    </div>
  );
}
function Progress() {
  const t = useSceneClock(9650, 50),
    pct = [
      0, 6, 11, 17, 22, 28, 33, 33, 33, 33, 33, 36, 38, 41, 44, 46, 49, 51, 54,
      56, 60, 70, 73, 76, 79, 82, 85, 88, 91, 94, 97, 100,
    ][Math.min(31, Math.floor(t / 255))];
  return (
    <div className="scProgress">
      <i>
        {Array.from({ length: 9 }, (_, i) => (
          <u key={i} style={{ animationDelay: i * 0.12 + "s" }} />
        ))}
      </i>
      <b>Q3 revenue report</b>
      <small>{pct}%</small>
      <section>
        Analyst ·{" "}
        {pct < 35
          ? "Read 24 sources"
          : pct < 68
            ? "Pull the numbers"
            : pct < 100
              ? "Draft the report"
              : "Report ready"}
      </section>
      <aside>
        <span style={{ width: pct + "%" }} />
      </aside>
    </div>
  );
}
function Project() {
  const stack = (
    <footer>
      <em>Tech-Stack</em>
      {["#211152", "#ff5767", "#15151a", "#2972ea", "#aa49fa"].map((s) => (
        <i key={s} style={{ color: s }} />
      ))}
    </footer>
  );
  return (
    <div
      className="scProject"
      role="img"
      aria-label="A client task branching into subtasks and assigned roles"
    >
      <svg aria-hidden="true" width="600" height="427">
        {[
          "M294 75v24",
          "M369 130h23",
          "M294 166v12q0 10 10 10h110q10 0 10 10v50",
          "M422 300v30",
          "M294 166v12q0 10 -10 10H170q-10 0 -10 10v34",
        ].map((d, i) => (
          <path
            key={d}
            d={d}
            stroke="#76baff"
            strokeWidth="1.5"
            fill="none"
            pathLength="100"
            strokeDasharray="100"
            style={{ animationDelay: [0.6, 1.5, 1.5, 2.65, 5.05][i] + "s" }}
          />
        ))}
      </svg>
      <article
        style={{ left: 219, top: 94, width: 150, animationDelay: ".45s" }}
      >
        Task: Web Design<small>Assigned to</small>
        {stack}
      </article>
      <section>
        <article style={{ left: 0, top: 0, width: 181, height: 88 }}>
          Subtasks: List Below<small>Assigned to</small>
        </article>
        <article style={{ left: 8, top: 42, width: 166 }}>
          Subtask 1: Create Wireframe<small>Assigned to</small>
          {stack}
        </article>
      </section>
      <article
        style={{
          left: 210,
          top: 41,
          width: 168,
          height: 34,
          display: "flex",
          flexDirection: "row-reverse",
          gap: 20,
        }}
      >
        <small>Onboarded: 25 Jun</small> Client:　Unify
      </article>
      <article
        style={{
          left: 388,
          top: 112,
          width: 158,
          height: 35,
          animationDelay: "1.75s",
        }}
      >
        <small style={{ float: "right" }}>Updated: Today</small>Client Notes
      </article>
      {["Project Manager", "UX Designer"].map((s, i) => (
        <article
          key={s}
          className="scClient"
          style={{
            left: 347,
            top: 237 + i * 84,
            animationDelay: (i ? 2.9 : 2.1) + "s",
          }}
        >
          {s}
          <small>
            {i ? "Designing UX Elements" : "Managing Project Progress"}
          </small>
          {stack}
        </article>
      ))}
      <article
        style={{
          left: 389,
          top: 204,
          height: 22,
          padding: "6px 10px",
          fontSize: 7,
          animationDelay: "1.8s",
        }}
      >
        Assigned Roles
      </article>
    </div>
  );
}
export function Scenes({ id }) {
  const Part = [
    Mode,
    Folder,
    GlowKeyboard,
    Inspect,
    Inspect,
    Flow,
    Models,
    Branches,
    Progress,
    Project,
  ][id - 176];
  function respond(e) {
    const node = e.currentTarget,
      b = node.getBoundingClientRect();
    node.style.setProperty(
      "--mx",
      ((e.clientX - b.left) / b.width - 0.5) * 140 + "%",
    );
    node.style.setProperty(
      "--my",
      ((e.clientY - b.top) / b.height - 0.5) * 55 + "%",
    );
  }
  return (
    <div
      className={"sc sc" + id}
      onPointerMove={respond}
      onPointerLeave={(e) => {
        e.currentTarget.style.removeProperty("--mx");
        e.currentTarget.style.removeProperty("--my");
      }}
    >
      <Part compose={id === 180} />
    </div>
  );
}
