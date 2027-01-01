import React, { useState, useEffect, useRef, useId } from "react";
import { countries } from "../assets";
import { useSceneClock } from "./scenes";
function keep(e) {
  if (e.key === "Escape") e.stopPropagation();
}
export function Capture() {
  let t = useSceneClock(53000, 75),
    sec = 7 + Math.floor(t / 1000);
  return (
    <div className="sc sc187">
      <section>
        <article>
          {Array.from({ length: 70 }, (_, i) => {
            let x = (i + t / 210) * 0.31;
            return (
              <i
                key={i}
                style={{
                  height:
                    2 +
                    Math.abs(Math.cos(x * 2.7)) *
                      Math.pow(0.5 + Math.sin(x) * 0.5, 4) *
                      34,
                }}
              />
            );
          })}
        </article>
        <footer>
          <i />
          0:{String(sec).padStart(2, "0")} <b>Done</b>
          <kbd>⌥</kbd>
          <kbd>Space</kbd>
          <span>Cancel</span>
          <kbd>Esc</kbd>
        </footer>
      </section>
    </div>
  );
}
const modes = ["Idle", "Listening", "Thinking", "Speaking"];
export function Orb() {
  const [mode, set] = useState(0),
    ref = useRef(null);
  useEffect(() => {
    let ctx = ref.current.getContext("2d"),
      id = 0,
      clock = performance.now(),
      reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const draw = (now) => {
      const t = (now - clock) / 1000,
        spin = t * [0.13, 0.5, 0.78, 0.4][mode];
      ctx.setTransform(2, 0, 0, 2, 220, 220);
      ctx.clearRect(-110, -110, 220, 220);
      for (let j = 0; j < 510; j++) {
        const y = (j + 0.5) / 255 - 1,
          r = Math.sqrt(1 - y * y),
          theta = j * 2.39996323 + spin,
          x = Math.cos(theta) * r,
          z = Math.sin(theta) * r,
          d =
            mode === 3
              ? 6 * Math.cos(t * 6 + y * 8) + 3 * Math.sin(theta * 3 + t * 3)
              : mode === 2
                ? 9 * Math.sin(3 * y + t * 4)
                : mode === 1
                  ? 4 * Math.cos(t * 4 + theta)
                  : 0,
          R = 75 + d,
          front = (z + 1) * 0.5;
        ctx.beginPath();
        ctx.fillStyle =
          mode === 0 ? "#222" : mode === 2 ? "#9254e7" : "#2366ee";
        ctx.globalAlpha = 0.2 + 0.68 * front;
        ctx.arc(
          x * R,
          y * R,
          Math.max(0.3, (0.65 + 1.22 * front) * (mode === 3 ? 1.24 : 1)),
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }
      if (!reduced) id = requestAnimationFrame(draw);
    };
    draw(clock);
    return () => cancelAnimationFrame(id);
  }, [mode]);
  return (
    <div className="sc sc188" onKeyDown={keep}>
      <section>
        <button
          className={"scSpeech voice" + mode}
          onClick={() => set((mode + 1) % 4)}
        >
          <canvas width={440} height={440} ref={ref} />
          <span>{mode ? modes[mode] : "Tap to speak"}</span>
        </button>
        <div role="radiogroup" aria-label="State">
          {modes.map((s, i) => (
            <button
              key={s}
              role="radio"
              aria-checked={mode === i}
              onClick={() => set(i)}
              style={{ width: [46.5, 80.53, 77.83, 82][i] }}
            >
              {s}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
const regions = [
  "North America",
  "South America",
  "Europe",
  "Africa",
  "Asia",
  "Oceania",
];
export function MapPicker() {
  const [index, pick] = useState(2),
    [hot, hover] = useState(2),
    [open, toggle] = useState(false),
    trigger = useRef(null),
    list = useRef(null),
    uid = "continent" + useId().replace(/[^a-z0-9]/gi, "");
  useEffect(() => {
    if (open) list.current?.focus({ preventScroll: true });
  }, [open]);
  function choose(i) {
    pick(i);
    toggle(false);
    trigger.current.focus();
  }
  function key(e) {
    keep(e);
    if (!open) return;
    let k = e.key;
    if (k === "Escape") choose(index);
    if (k === "Enter" || k === " ") choose(hot);
    if (k === "Home") hover(0);
    if (k === "End") hover(5);
    if (k === "ArrowDown") hover(Math.min(5, hot + 1));
    if (k === "ArrowUp") hover(Math.max(0, hot - 1));
    if (k !== "Tab") e.preventDefault();
  }
  return (
    <div
      className="sc sc189"
      onKeyDown={key}
      onPointerDown={(e) => {
        if (!e.target.closest("button,[role=listbox]")) toggle(false);
      }}
    >
      <section>
        <svg
          viewBox="0 0 720 294"
          preserveAspectRatio="none"
          width="560"
          height="251"
          role="img"
          aria-label={"World map with " + regions[index] + " highlighted"}
        >
          <defs>
            <linearGradient id={uid}>
              <stop stopColor="#e1baf8" />
              <stop offset=".5" stopColor="#f79db1" />
              <stop offset="1" stopColor="#ffcfbb" />
            </linearGradient>
          </defs>
          {countries.map(([name, region, d], i) => (
            <path
              key={i}
              d={d}
              fill={index === region ? "white" : "#e8e8e8"}
              stroke={index === region ? "white" : "#e8e8e8"}
              strokeWidth={0.58}
            />
          ))}
          <g key={index}>
            {countries.map(
              ([name, region, d], i) =>
                index === region && (
                  <path
                    key={i}
                    d={d}
                    pathLength="100"
                    stroke={"url(#" + uid + ")"}
                    strokeDasharray="24 130"
                    fill="none"
                    strokeWidth="1.2"
                    style={{ animationDelay: -(i % 6) * 0.42 + "s" }}
                  />
                ),
            )}
          </g>
        </svg>
        <button
          aria-label={"Continent: " + regions[index]}
          aria-expanded={open}
          ref={trigger}
          onClick={() => {
            hover(index);
            toggle(!open);
          }}
        >
          {regions[index]}
        </button>
        {open && (
          <div
            role="listbox"
            aria-label="Select a continent"
            aria-activedescendant={uid + hot}
            ref={list}
            tabIndex={0}
          >
            {regions.map((s, i) => (
              <button
                id={uid + i}
                key={s}
                role="option"
                aria-selected={i === index}
                tabIndex={-1}
                className={i === hot ? "hot" : ""}
                onMouseEnter={() => hover(i)}
                onClick={() => choose(i)}
              >
                {s}
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

const tabs = [
  "Usage",
  "Overview",
  "Workflow Builder",
  "Run Detail",
  "Kanban Board",
];
function Forecast({ Rail, intro }) {
  const [narrow, shrink] = useState(false),
    [period, range] = useState(0),
    [week, show] = useState(null),
    [cash, set] = useState(false),
    [theme, Theme] = useState(0);
  useEffect(() => {
    if (!intro) shrink(true);
  }, [intro]);
  const labels = [
    "Research agent",
    "Support copilot",
    "Code reviewer",
    "Ad writer",
    "Eval runner",
    "Inbox triage",
    "Sprint planner",
    "Meeting notes",
  ];
  const detail =
    week == null
      ? ""
      : week === 0
        ? "Week of Oct 19"
        : week === 1
          ? "Week of Aug 17"
          : "Week of Sep 21";
  return (
    <div className="xdesktop wtLayout layout236 cwLayout layout237 rvUsage">
      <Rail
        i={237}
        page={237}
        P={() => {}}
        narrow={narrow}
        N={shrink}
        theme={theme}
        Theme={Theme}
      />
      <div className="rvForecast">
        <header>
          <b>Usage</b>　Tokens · This year
        </header>
        <div className="rvCluster">
          <section>
            <header>
              <b>Agent Token Forecast 2026</b>
              <div role="group" aria-label="Period">
                {["6 months", "12 months"].map((s, i) => (
                  <button
                    key={s}
                    aria-pressed={period === i}
                    onClick={() => range(i)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </header>
            <article
              role="group"
              tabIndex={0}
              aria-label="Agent Token Forecast 2026 – chart. Arrows read the weeks"
              onKeyDown={(e) => {
                if (e.key.startsWith("Arrow")) {
                  e.preventDefault();
                  show(week == null ? 0 : (week + 1) % 3);
                }
                if (e.key === "Escape") show(null);
              }}
            >
              <svg
                aria-hidden="true"
                width="383"
                height="223"
                viewBox="0 0 383 223"
              >
                {Array.from({ length: 8 }, (_, i) => (
                  <g key={i}>
                    <path d={"M32 " + (205 - i * 26) + "h346"} stroke="#eee" />
                    <text x="7" y={208 - i * 26}>
                      {i ? i * 2 + "M" : "0"}
                    </text>
                  </g>
                ))}
                <path
                  d="M32 171 L138 164 200 146 226 126 241 108 280 86 335 76 378 66 L378 111 310 102 241 108 200 151 138 168Z"
                  fill="#efebfc"
                />
                <path
                  d="M32 171L84 168 130 164 200 146"
                  stroke="#9793bf"
                  fill="none"
                />
                <path
                  d="M200 146L216 137 227 126 241 108"
                  fill="none"
                  stroke="#ff257c"
                />
                <path
                  d="M241 108Q317 69 378 80"
                  stroke="#9389f1"
                  fill="none"
                  strokeDasharray="3 2"
                />
                {(period
                  ? ["Jan", "Mar", "May", "Jul", "Sep", "Nov"]
                  : ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
                ).map((s, i) => (
                  <text key={s} x={30 + i * 54} y="218">
                    {s}
                  </text>
                ))}
              </svg>
              {[
                "Claude added, Week of Aug 17, +151% since",
                "Codex added, Week of Sep 21, +80% since",
              ].map((s, i) => (
                <button
                  key={s}
                  aria-label={s}
                  style={{ left: i ? 176 : 107 }}
                  onFocus={() => show(i + 1)}
                  onClick={() => show(i + 1)}
                >
                  {i ? "◎" : "✳"}
                </button>
              ))}
              {week !== null && (
                <aside>
                  {detail}　{["7.4M", "2.9M", "4.1M"][week]} tokens
                </aside>
              )}
            </article>
            <footer>
              {[
                "Used this week",
                "Forecast by year end",
                "Since Codex added",
              ].map((s, i) => (
                <div key={s}>
                  {s}
                  <b>{["7.4M", "9.8M", "+80%"][i]}</b>
                </div>
              ))}
            </footer>
          </section>
          <aside>
            <b>Agents</b>　This week · 8 agents · 9.1M tokens
            {labels.map((s) => (
              <div key={s}>⠿　{s}</div>
            ))}
          </aside>
        </div>
        <div className="rvAnswer">
          <header>
            ⠿　Answer a refund question
            <div role="radiogroup" aria-label="Show">
              {["Tokens", "Cost in dollars"].map((s, i) => (
                <button
                  key={s}
                  role="radio"
                  aria-label={s}
                  aria-checked={cash === !!i}
                  onClick={() => set(!!i)}
                >
                  {i ? "$" : s}
                </button>
              ))}
            </div>
          </header>
          <b>{cash ? "$0.78" : "151K tokens"}</b>　Last run 381K
          <div
            role="group"
            aria-label="Answer a refund question: sources, models and outcomes"
            className="rvLines"
          >
            {[
              "System prompt",
              "You",
              "Agent turns",
              "Tool results",
              "Files",
              "Memory",
              "Claude Sonnet 5.5",
              "GPT-5.5",
              "Gemini 3 Flash",
              "Answer delivered",
              "Retried",
              "Cancelled",
            ].map((s, i) => (
              <button
                key={s}
                aria-label={s}
                style={{
                  left: i < 6 ? 0 : i < 9 ? 127 : 301,
                  top: i < 6 ? i * 40 : 60 + (i % 3) * 42,
                }}
                onClick={(e) => e.currentTarget.classList.toggle("chosen")}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
export function Reveal({ Screen, Rail }) {
  const [id, set] = useState(0),
    [phase, animate] = useState(0),
    ref = useRef(null);
  useEffect(() => {
    const stage = setTimeout(() => animate(1), 1540),
      end = setTimeout(() => animate(2), 2740);
    return () => {
      clearTimeout(stage);
      clearTimeout(end);
    };
  }, []);
  function choose(i) {
    set(i);
    animate(2);
    ref.current.children[i]?.focus({ preventScroll: true });
  }
  function nav(e) {
    let n =
      e.key === "Home"
        ? 0
        : e.key === "End"
          ? 4
          : ["ArrowDown", "ArrowRight"].includes(e.key)
            ? (id + 1) % 5
            : ["ArrowUp", "ArrowLeft"].includes(e.key)
              ? (id + 4) % 5
              : -1;
    if (n >= 0) {
      e.preventDefault();
      choose(n);
    }
  }
  return (
    <div className={"sc sc186 reveal" + phase} onKeyDown={keep}>
      <nav>
        <div
          role="tablist"
          aria-label="Pick a screen"
          ref={ref}
          onKeyDown={nav}
        >
          {tabs.map((s, i) => (
            <button
              key={s}
              data-symbol={["◩", "⠿", "⌁", "∿", "▥"][i]}
              role="tab"
              aria-label={s}
              aria-selected={id === i}
              onClick={() => choose(i)}
              tabIndex={id === i ? 0 : -1}
            >
              {s}
            </button>
          ))}
        </div>
        <a
          href="https://www.affectui.com/screens"
          aria-label="All screens"
          target="_blank"
          rel="noreferrer"
        >
          All screens
        </a>
      </nav>
      <section className="rvPane" role="tabpanel" key={id}>
        {!id ? (
          <Forecast intro={phase === 0} Rail={Rail} />
        ) : (
          <div className="rvNested">
            <Screen i={[222, 237, 230, 214, 246][id]} collapsed={true} />
          </div>
        )}
      </section>
    </div>
  );
}
