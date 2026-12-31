import { createPortal } from "react-dom";
import React, { useState, useRef, useEffect, useId } from "react";
import { Group, Popup, useNotice } from "./insights";
import { icons } from "./assets";
const usageRows = [
  [
    "Northwind",
    118.4,
    44,
    23,
    118.4,
    [
      ["Competitor scan", 6, 31.2],
      ["Ingest pipeline", 41, 27.8],
      ["Client dashboard", 18, 22.6],
      ["Weekly update", 3, 4.1],
    ],
  ],
  [
    "Platform",
    82.1,
    30,
    -7,
    82.12,
    [
      ["Billing webhooks", 52, 29.4],
      ["API migration", 23, 24.9],
      ["Support triage", 118, 15.3],
    ],
  ],
  [
    "Evalkit",
    46.3,
    17,
    102,
    46.29,
    [
      ["Benchmark suite", 9, 30.7],
      ["Launch post", 4, 6.2],
    ],
  ],
  ["Internal", 23.6, 9, -22, 23.59, [["Expense reports", 12, 9.8]]],
  [
    "Claude Opus 5.5",
    141.2,
    52,
    26,
    141.2,
    [
      ["Competitor scan", 6, 29.9],
      ["Benchmark suite", 9, 27.1],
    ],
  ],
  [
    "Claude Sonnet 5.5",
    96.8,
    36,
    -2,
    96.81,
    [
      ["Ingest pipeline", 41, 24.3],
      ["Billing webhooks", 52, 22.8],
    ],
  ],
  ["Claude Haiku 5.5", 18.9, 7, 10, 18.9, [["Support triage", 118, 11.6]]],
  ["Embeddings", 13.5, 5, 52, 13.51, [["Ingest pipeline", 41, 8.2]]],
] as const;
const usageTips = [
  [
    "Competitor scan cost €18.40 yesterday",
    "4× what it usually costs – it read 212 pages instead of 40",
    "4×",
  ],
  [
    "Evalkit is up 102% on October",
    "Its evals moved to Claude Opus 5.5 on Nov 12",
    "+102%",
  ],
  [
    "Northwind has used 85% of its €140",
    "At this pace it reaches it around Nov 23",
    "85%",
  ],
];
const euro = (n) => "€" + n.toFixed(2),
  usageColors = ["#f68626", "#ac55ff", "#00b99b", "#aaa"];
const spendEvents = [
  [0.42, 0, 5, "Ingest pipeline"],
  [0.06, 1, 6, "Support triage"],
  [1.84, 2, 4, "Benchmark suite"],
  [0.67, 0, 5, "Client dashboard"],
] as const;
function RollingMoney({ amount }) {
  const display = euro(amount);
  return (
    <span className="agAmount">
      <span>{display}</span>
      <span aria-hidden="true">
        {[...display].map((digit, j) => (
          <span key={digit + j}>{digit}</span>
        ))}
      </span>
    </span>
  );
}
function SpendChart({ total, forecast }) {
  const fill = useId();
  return (
    <div
      className="agSpendChart"
      role="img"
      aria-label={
        "Spend this month, day by day: " +
        euro(total) +
        " by Nov 19, budget €500, €" +
        forecast +
        " by Nov 30 at this pace"
      }
    >
      <svg
        viewBox="0 0 580 130"
        width="100%"
        height="130"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={fill} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#1598ff" stopOpacity={0.15} />
            <stop offset="1" stopColor="#1598ff" stopOpacity={0} />
          </linearGradient>
        </defs>
        <path d="M0 24H580" stroke="#ddd" strokeDasharray="3 3" />
        <path d="M0 130H580" stroke="#eee" />
        <path
          className="agArea"
          d="M0 127L20 124L40 122L80 114L120 112L160 104L180 102L220 95L260 94L280 90L320 82L340 77L360 73V130H0Z"
          fill={"url(#" + fill + ")"}
        />
        <path
          className="agSpendCurve"
          d="M0 127L20 124L40 122L80 114L120 112L160 104L180 102L220 95L260 94L280 90L320 82L340 77L360 73"
          stroke="#1598ff"
          fill="none"
          strokeWidth="1.7"
          pathLength={1}
        />
        <path
          className="agForecast"
          d="M360 73L580 39"
          stroke="#1598ff66"
          strokeDasharray="4 4"
        />
        <circle className="agPulse" cx="360" cy="73" r="7" fill="#1598ff33" />
        <circle cx="360" cy="73" r="3" fill="#1598ff" stroke="#fff" />
      </svg>
      <span>Budget €500</span>
      <div>
        {[1, 8, 15, 23, 30].map((n) => (
          <span key={n}>Nov {n}</span>
        ))}
      </div>
    </div>
  );
}
export function Usage({ G, Resize }) {
  const [tab, setTab] = useState(0),
    [current, select] = useState(0),
    [visible, expand] = useState(true),
    [width, resize] = useState(380),
    [tick, update] = useState(0),
    [tip, announce] = useState(false);
  useEffect(() => {
    const timer = setInterval(() => {
      update((x) => x + 1);
      announce(true);
    }, 3600);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    const t = setTimeout(() => announce(false), 2400);
    return () => clearTimeout(t);
  }, [tick]);
  const costs = Array(8).fill(0);
  for (let i = 0; i < spendEvents.length; i++) {
    const [delta, a, b] = spendEvents[i],
      n = Math.floor((tick + 3 - i) / 4);
    costs[a] += delta * n;
    costs[b] += delta * n;
  }
  const total = 270.4 + costs.slice(0, 4).reduce((a, b) => a + b, 0),
    forecast = Math.round((total * 30) / 19),
    spent = (i) => usageRows[i][1] + costs[i],
    change = (i) =>
      Math.round((spent(i) / usageRows[i][1]) * (100 + usageRows[i][3]) - 100),
    percent = (i) => Math.round((spent(i) * 100) / total);
  const detail = usageRows[current],
    last = spendEvents[(tick + 3) % 4];
  const open = (i) => {
      expand(true);
      select(i);
    },
    toggleRef = useRef(null);
  const close = () => {
    expand(false);
    requestAnimationFrame(() =>
      toggleRef.current?.focus({ preventScroll: true }),
    );
  };
  useEffect(() => {
    const escape = (e) => {
      if (e.key === "Escape" && document.activeElement === document.body)
        e.preventDefault();
    };
    document.addEventListener("keydown", escape, true);
    return () => document.removeEventListener("keydown", escape, true);
  }, []);
  return (
    <div
      className="insights agUsage"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
        }
      }}
    >
      <div className="agSpendMain">
        <div className="insBar">
          <b>Usage</b>November
          {!visible && (
            <button
              ref={toggleRef}
              aria-label="Open details"
              onClick={() => expand(true)}
            >
              <G n={6} z={14} />
            </button>
          )}
        </div>
        <div className="agSpendScroll">
          <div>
            <div className="agUsageCard">
              <div className="agSummary">
                Spent in November
                <div>
                  <strong key={tick}>{euro(total)}</strong>of €500 ·{" "}
                  {Math.round(total / 5)}%
                  {tip && (
                    <span>
                      +{euro(last[0])} · {last[3]}
                    </span>
                  )}
                </div>
                On track for €{forecast} by Nov 30
              </div>
              <SpendChart total={total} forecast={forecast} />
              <div className="agKpis">
                {[
                  ["Tasks", 186],
                  ["Runs", (1284 + tick).toLocaleString("en-US")],
                  ["Per task", euro(total / 186)],
                  ["Tokens", (48.2 + tick * 0.06).toFixed(1) + "M"],
                ].map(([n, v]) => (
                  <div key={n}>
                    {n}
                    <b>{v}</b>
                  </div>
                ))}
              </div>
            </div>
            <div className="agUsageHeading">
              Where it went
              <Group
                tabs
                name="Where it went"
                values={["Projects", "Models"]}
                index={tab}
                select={setTab}
                widths={[60, 57]}
              />
            </div>
            <div role="tabpanel" className="agUsageCard agCostList">
              {usageRows.slice(tab * 4, tab * 4 + 4).map(([name], j) => {
                const i = tab * 4 + j,
                  delta = change(i);
                return (
                  <button
                    key={name}
                    aria-pressed={i === current && visible}
                    aria-label={
                      name +
                      ": " +
                      euro(spent(i)) +
                      ", " +
                      percent(i) +
                      "%, " +
                      (delta > 0 ? "up " : "down ") +
                      Math.abs(delta) +
                      "% vs last month"
                    }
                    onClick={() => open(i)}
                    style={{ "--accent": usageColors[j] }}
                  >
                    <i />
                    {name}
                    <span className="agBand">
                      <span
                        style={{
                          width: (spent(i) * 100) / spent(tab * 4) + "%",
                        }}
                      />
                    </span>
                    <span>
                      <RollingMoney amount={spent(i)} />
                    </span>
                    <span>{percent(i)}%</span>
                    <span
                      style={{ color: delta > 0 ? "#ca7407" : "var(--muted)" }}
                    >
                      {delta > 0 ? "↑" : "↓"}
                      {Math.abs(delta)}%
                    </span>
                    <G n={15} z={10} />
                  </button>
                );
              })}
            </div>
            <div className="agUsageHeading">Worth a look</div>
            <div className="agUsageCard">
              {usageTips.map(([name, desc, value], j) => (
                <div className="agUsageTip" key={name}>
                  <G n={[18, 8, 9][j]} z={15} />
                  <div>
                    {name}
                    <small>{desc}</small>
                  </div>
                  <span>{value}</span>
                  <button
                    className="insOutline"
                    aria-label={"Open: " + name}
                    onClick={() =>
                      window.dispatchEvent(
                        new CustomEvent("gallery:navigate", { detail: 215 }),
                      )
                    }
                  >
                    Open
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {visible && (
        <aside style={{ width: (width * 1300) / 1440 - 14 }}>
          <Resize
            label="details"
            size={width}
            set={resize}
            side={-1}
            lo={300}
            hi={520}
            home={380}
            workspace
          />
          <div className="insBar">
            <div role="tablist" aria-label="Details">
              {detail && (
                <div
                  role="tab"
                  tabIndex={0}
                  aria-selected="true"
                  aria-label={detail[0]}
                >
                  <G n={9} z={13} />
                  {detail[0]}
                  <button aria-label={"Close " + detail[0]} onClick={close}>
                    ×
                  </button>
                </div>
              )}
            </div>
            <button aria-label="Close details" onClick={() => expand(false)}>
              <G n={6} z={14} />
            </button>
          </div>
          {detail && (
            <div
              role="tabpanel"
              key={current}
              className="agUsageDetails"
              style={{ "--accent": usageColors[current % 4] }}
            >
              <b>
                <i />
                {detail[0]}
              </b>
              <div>
                <strong>
                  <RollingMoney amount={spent(current)} />
                </strong>
                {percent(current)}% of November
              </div>
              <small>
                {change(current) > 0 ? "↑" : "↓"}
                {Math.abs(change(current))}% vs last month
              </small>
              <div>Day by day</div>
              <div className="agDayBars">
                {[
                  25, 20, 8, 15, 27, 9, 5, 28, 33, 17, 13, 24, 9, 2, 15, 29, 24,
                  65, 26,
                ].map((h, j) => (
                  <span key={j} style={{ height: (h + current * 11) % 66 }} />
                ))}
              </div>
              <div>Nov 1 – Nov 19 · {euro(detail[4] + costs[current])}</div>
              <div>What cost the most</div>
              <div className="agUsageCard">
                {detail[5].map(([name, runs, value]) => (
                  <div key={name} className="agTopCost">
                    <div>
                      {name}
                      <small>{runs} runs</small>
                    </div>
                    {euro(value)}
                  </div>
                ))}
              </div>
            </div>
          )}
        </aside>
      )}
    </div>
  );
}

const periodSeries = [
  [
    ["Nov 19", "3.9M", "1.4M", "1.1M", "610.5k", "151.9k", "42.3k"],
    ["Nov 20", "3.8M", "1.6M", "1.4M", "497k", "63.8k", "19.4k"],
    ["Nov 21", "3.6M", "2.2M", "1.4M", "539.9k", "35k", "14.4k"],
    ["Nov 22", "3.5M", "2.8M", "1.7M", "453.1k", "118.8k", "10.5k"],
    ["Nov 23", "3M", "2.7M", "1.7M", "252k", "83.5k", "35.6k"],
    ["Nov 24", "2.9M", "2.5M", "1.4M", "397.4k", "168.2k", "20k"],
    ["Today", "3M", "2.1M", "1.2M", "625.2k", "167.4k", "49.9k"],
  ],
  [
    ["Nov 12", "3.9M", "1.4M", "1.1M", "610.5k", "151.9k", "42.3k"],
    ["Nov 13", "3.8M", "1.6M", "1.4M", "497k", "63.8k", "19.4k"],
    ["Nov 14", "3.6M", "2.2M", "1.4M", "539.9k", "35k", "14.4k"],
    ["Nov 15", "3.5M", "2.8M", "1.7M", "453.1k", "118.8k", "10.5k"],
    ["Nov 16", "3M", "2.7M", "1.7M", "252k", "83.5k", "35.6k"],
    ["Nov 17", "2.9M", "2.5M", "1.4M", "397.4k", "168.2k", "20k"],
    ["Nov 18", "3M", "2.1M", "1.2M", "625.2k", "167.4k", "49.9k"],
    ["Nov 19", "3.6M", "1.7M", "697.3k", "922.9k", "202k", "67.6k"],
    ["Nov 20", "3.9M", "1.8M", "483.3k", "1.1M", "162.4k", "52.6k"],
    ["Nov 21", "3.3M", "1.3M", "285.2k", "1.2M", "79.1k", "41.5k"],
    ["Nov 22", "3.9M", "1.8M", "761.9k", "786.9k", "35k", "47.9k"],
    ["Nov 23", "4M", "1.6M", "586.4k", "574.5k", "35k", "50k"],
    ["Nov 24", "3.7M", "1.6M", "740.6k", "522.7k", "56.7k", "53.1k"],
    ["Today", "3.3M", "2M", "813k", "597.5k", "46.8k", "18.6k"],
  ],
  [
    ["Oct 27", "3.9M", "1.4M", "1.1M", "610.5k", "151.9k", "42.3k"],
    ["Oct 28", "3.8M", "1.6M", "1.4M", "497k", "63.8k", "19.4k"],
    ["Oct 29", "3.6M", "2.2M", "1.4M", "539.9k", "35k", "14.4k"],
    ["Oct 30", "3.5M", "2.8M", "1.7M", "453.1k", "118.8k", "10.5k"],
    ["Oct 31", "3M", "2.7M", "1.7M", "252k", "83.5k", "35.6k"],
    ["Nov 1", "2.9M", "2.5M", "1.4M", "397.4k", "168.2k", "20k"],
    ["Nov 2", "3M", "2.1M", "1.2M", "625.2k", "167.4k", "49.9k"],
    ["Nov 3", "3.6M", "1.7M", "697.3k", "922.9k", "202k", "67.6k"],
    ["Nov 4", "3.9M", "1.8M", "483.3k", "1.1M", "162.4k", "52.6k"],
    ["Nov 5", "3.3M", "1.3M", "285.2k", "1.2M", "79.1k", "41.5k"],
    ["Nov 6", "3.9M", "1.8M", "761.9k", "786.9k", "35k", "47.9k"],
    ["Nov 7", "4M", "1.6M", "586.4k", "574.5k", "35k", "50k"],
    ["Nov 8", "3.7M", "1.6M", "740.6k", "522.7k", "56.7k", "53.1k"],
    ["Nov 9", "3.3M", "2M", "813k", "597.5k", "46.8k", "18.6k"],
    ["Nov 10", "2.9M", "2M", "1.1M", "590.8k", "121.8k", "37.4k"],
    ["Nov 11", "3M", "1.8M", "1.2M", "727.3k", "104.7k", "43.2k"],
    ["Nov 12", "2.6M", "2.1M", "1M", "980.7k", "127.9k", "32.3k"],
    ["Nov 13", "2.8M", "1.6M", "859.4k", "816.3k", "123.6k", "53k"],
    ["Nov 14", "3.4M", "1.5M", "730.1k", "799.7k", "121.5k", "63k"],
    ["Nov 15", "3.6M", "1.8M", "543.1k", "672.2k", "78.1k", "43.5k"],
    ["Nov 16", "3.7M", "1.5M", "787.1k", "481.4k", "112.2k", "42k"],
    ["Nov 17", "3M", "2.1M", "1.1M", "663.2k", "59k", "53.7k"],
    ["Nov 18", "3.3M", "2.3M", "1.4M", "686.5k", "60.8k", "24.8k"],
    ["Nov 19", "2.7M", "2.4M", "1.6M", "379.8k", "144.7k", "38.2k"],
    ["Nov 20", "2.6M", "2M", "1.7M", "502.8k", "200.5k", "31.8k"],
    ["Nov 21", "1.9M", "2.4M", "1.7M", "467.4k", "215.1k", "30.9k"],
    ["Nov 22", "2.6M", "2.3M", "1.2M", "478.8k", "160.8k", "34.8k"],
    ["Nov 23", "2.7M", "1.9M", "1.1M", "853.6k", "182.2k", "67.1k"],
    ["Nov 24", "3M", "1.8M", "1.1M", "660k", "112.9k", "59.7k"],
    ["Today", "3.2M", "1.3M", "1.2M", "705.5k", "149.9k", "42.8k"],
  ],
  [
    ["Nov 5", "3.9M", "1.4M", "1.1M", "610.5k", "151.9k", "42.3k"],
    ["Nov 6", "3.8M", "1.6M", "1.4M", "497k", "63.8k", "19.4k"],
    ["Nov 7", "3.6M", "2.2M", "1.4M", "539.9k", "35k", "14.4k"],
    ["Nov 8", "3.5M", "2.8M", "1.7M", "453.1k", "118.8k", "10.5k"],
    ["Nov 9", "3M", "2.7M", "1.7M", "252k", "83.5k", "35.6k"],
    ["Nov 10", "2.9M", "2.5M", "1.4M", "397.4k", "168.2k", "20k"],
    ["Nov 11", "3M", "2.1M", "1.2M", "625.2k", "167.4k", "49.9k"],
    ["Nov 12", "3.6M", "1.7M", "697.3k", "922.9k", "202k", "67.6k"],
    ["Nov 13", "3.9M", "1.8M", "483.3k", "1.1M", "162.4k", "52.6k"],
    ["Nov 14", "3.3M", "1.3M", "285.2k", "1.2M", "79.1k", "41.5k"],
    ["Nov 15", "3.9M", "1.8M", "761.9k", "786.9k", "35k", "47.9k"],
    ["Nov 16", "4M", "1.6M", "586.4k", "574.5k", "35k", "50k"],
    ["Nov 17", "3.7M", "1.6M", "740.6k", "522.7k", "56.7k", "53.1k"],
    ["Nov 18", "3.3M", "2M", "813k", "597.5k", "46.8k", "18.6k"],
    ["Nov 19", "2.9M", "2M", "1.1M", "590.8k", "121.8k", "37.4k"],
    ["Nov 20", "3M", "1.8M", "1.2M", "727.3k", "104.7k", "43.2k"],
    ["Nov 21", "2.6M", "2.1M", "1M", "980.7k", "127.9k", "32.3k"],
    ["Nov 22", "2.8M", "1.6M", "859.4k", "816.3k", "123.6k", "53k"],
    ["Nov 23", "3.4M", "1.5M", "730.1k", "799.7k", "121.5k", "63k"],
    ["Nov 24", "3.6M", "1.8M", "543.1k", "672.2k", "78.1k", "43.5k"],
    ["Today", "3.7M", "1.5M", "787.1k", "481.4k", "112.2k", "42k"],
  ],
];
const modelStats = [
  [
    [6240, "6.2k +520", "21.4M +1.9M", "$642"],
    [1880, "1.9k +210", "14.2M +1.1M", "$1.1k"],
    [2310, "2.3k −140", "7.1M −400k", "$213"],
    [1420, "1.4k +90", "4.3M +300k", "$99"],
    [410, "410 +60", "1M +100k", "$4.10"],
    [120, "120 −30", "300k −100k", "$0.90"],
  ],
  [
    [12480, "12.5k +1k", "42.8M +3.8M", "$1.3k"],
    [3760, "3.8k +420", "28.4M +2.2M", "$2.1k"],
    [4620, "4.6k −280", "14.2M −800k", "$426"],
    [2840, "2.8k +180", "8.6M +600k", "$198"],
    [820, "820 +120", "2M +200k", "$8.20"],
    [240, "240 −60", "600k −200k", "$1.80"],
  ],
  [
    [26743, "26.7k +2.2k", "91.7M +8.1M", "$2.8k"],
    [8057, "8.1k +900", "60.9M +4.7M", "$4.6k"],
    [9900, "9.9k −600", "30.4M −1.7M", "$913"],
    [6086, "6.1k +386", "18.4M +1.3M", "$424"],
    [1757, "1.8k +257", "4.3M +428.6k", "$18"],
    [514, "514 −129", "1.3M −428.6k", "$3.86"],
  ],
  [
    [18720, "18.7k +1.6k", "64.2M +5.7M", "$1.9k"],
    [5640, "5.6k +630", "42.6M +3.3M", "$3.2k"],
    [6930, "6.9k −420", "21.3M −1.2M", "$639"],
    [4260, "4.3k +270", "12.9M +900k", "$297"],
    [1230, "1.2k +180", "3M +300k", "$12"],
    [360, "360 −90", "900k −300k", "$2.70"],
  ],
];
const models = [
  ["Sonnet 5.5", "Anthropic", "96.2%", "2 mins ago", 0, "#168dff"],
  ["Opus 5.5", "Anthropic", "94.8%", "4 mins ago", 0, "#ed7345"],
  ["GPT-6", "OpenAI", "93.1%", "13 mins ago", 10, "#00bda5"],
  ["Gemini 3.8 Pro", "Google", "91.7%", "21 mins ago", 7, "#aa51ff"],
  ["Haiku 5.5", "Anthropic", "98.5%", "1 hour ago", 0, "#ff4087"],
  ["DeepSeek V4", "DeepSeek", "87.5%", "Yesterday", 9, "#5972ff"],
] as const;
const periods = ["Last 7d", "Last 14d", "Last 30d", "Custom"],
  workspaces = ["Support Copilot", "Research Desk", "Sales Assistant"],
  modelTabs = ["Overview", "Agents", "Models", "Runs", "Tools"];
function Mark({ index, size = 14 }) {
  const [, path, c] = icons[index];
  return (
    <svg width={size} height={size} aria-hidden="true" viewBox="0 0 24 24">
      <path fill={c === "-" ? "currentColor" : "#" + c} d={path} />
    </svg>
  );
}
const tokens = (x) =>
  Number.parseFloat(x) * (x.endsWith("M") ? 1e6 : x.endsWith("k") ? 1e3 : 1);
const short = (x) =>
  x >= 1e6
    ? +(x / 1e6).toFixed(1) + "M"
    : x >= 1e3
      ? +(x / 1e3).toFixed(1) + "k"
      : String(x);
const tokenTotals = [21400000, 14200000, 7100000, 4300000, 1000000, 300000],
  deltaTotals = [1900000, 1100000, -400000, 300000, 100000, -100000];
function ModelChart({ show, period }) {
  const data = periodSeries[period],
    last = data.length - 1,
    ids = models.map((_, j) => j).filter((j) => show[j]),
    [pos, select] = useState(-1),
    memory = useRef(0),
    grad = useId();
  if (pos >= 0) memory.current = pos;
  const idx = Math.min(last, memory.current);
  const maxPoint = Math.max(
    ...ids.flatMap((i) => data.map((d) => tokens(d[i + 1]))),
  );
  const top =
    ids.includes(0) && ids.length > 1
      ? 5e6
      : ids.length === 1
        ? [4500000, 4000000, 2000000, 800000, 200000, 60000][ids[0]]
        : ([5e6, 4e6, 3e6, 2e6, 1e6, 8e5, 6e5, 2e5]
            .reverse()
            .find((n) => n > maxPoint) ?? 5e6);
  const high = Math.max(top, maxPoint),
    low =
      ids.length === 1 && ids[0] === 0
        ? 1500000
        : ids.length === 1 && ids[0] === 2
          ? 1000000
          : 0;
  const x = (i) => (i * 1000) / last,
    y = (n) => 250 * (1 - (n - low) / (high - low));
  if (!ids.length)
    return (
      <div className="agNoModels">
        <b>Every model is hidden</b>Pick one in the legend above to show it
        again.
      </div>
    );
  return (
    <div className="agModelPlot">
      <div className="agYAxis">
        {[high, (high + low) / 2, low].map((n) => (
          <span key={n}>{short(n)}</span>
        ))}
      </div>
      <div
        role="group"
        aria-label="Tokens by model, per day – use the arrow keys to read the values"
        tabIndex={0}
        onKeyDown={(e) => {
          let k = {
            ArrowRight: pos + 1,
            ArrowLeft: pos < 0 ? last : pos - 1,
            Home: 0,
            End: last,
            Escape: -1,
          }[e.key];
          if (k === undefined) return;
          e.stopPropagation();
          e.preventDefault();
          select(e.key === "Escape" ? -1 : Math.max(0, Math.min(k, last)));
        }}
        onMouseMove={(e) => {
          let rect = e.currentTarget.getBoundingClientRect();
          select(
            Math.min(
              last,
              Math.max(
                0,
                Math.round((last * (e.clientX - rect.left)) / rect.width),
              ),
            ),
          );
        }}
        onMouseLeave={() => select(-1)}
        onBlur={() => select(-1)}
      >
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 1000 250"
          preserveAspectRatio="none"
          key={period + ":" + ids.join()}
        >
          {ids.map((i) => {
            let path = data
              .map((d, j) => x(j) + "," + y(tokens(d[i + 1])))
              .join(" ");
            return (
              <g key={i}>
                <defs>
                  <linearGradient id={grad + i} x1="0" y1="0" x2="0" y2="1">
                    <stop stopColor={models[i][5]} stopOpacity=".13" />
                    <stop
                      offset=".8"
                      stopColor={models[i][5]}
                      stopOpacity="0"
                    />
                  </linearGradient>
                </defs>
                <polygon
                  points={path + " 1000,250 0,250"}
                  fill={"url(#" + grad + i + ")"}
                />
                <polyline
                  points={path}
                  fill="none"
                  stroke={models[i][5]}
                  vectorEffect="non-scaling-stroke"
                  strokeWidth={1}
                />
              </g>
            );
          })}
        </svg>
        {pos !== -1 && (
          <div
            className="agMarker"
            style={{ left: (100 * pos) / last + "%" }}
          />
        )}
        <div
          role="status"
          style={{
            opacity: pos === -1 ? 0 : 1,
            left:
              idx > last * 0.75
                ? "auto"
                : "calc(" + (idx * 100) / last + "% + 12px)",
            right:
              idx > last * 0.75
                ? "calc(" + ((last - idx) * 100) / last + "% + 12px)"
                : "auto",
          }}
        >
          <b>{data[idx][0]}</b>
          {ids
            .slice()
            .sort((a, b) => tokens(data[idx][b + 1]) - tokens(data[idx][a + 1]))
            .map((j) => (
              <div key={j}>
                <i style={{ background: models[j][5] }} />
                {models[j][0]}
                <b>{data[idx][j + 1]}</b>
              </div>
            ))}
        </div>
      </div>
      <div className="agXAxis">
        {[0, Math.floor(data.length / 2), last].map((i) => (
          <span key={i}>{data[i][0]}</span>
        ))}
      </div>
    </div>
  );
}
export function ModelUsage({ G }) {
  const [period, range] = useState(0),
    [tab, switchTab] = useState(2),
    [project, choose] = useState(0),
    [active, toggle] = useState(models.map(() => true)),
    [notify, status] = useNotice(),
    data = modelStats[period];
  const calc = (xs) =>
    xs.reduce(
      (total, v, i) =>
        total +
        (active[i] ? Math.round((v * periodSeries[period].length) / 7) : 0),
      0,
    );
  const delta = calc(deltaTotals),
    actual = calc(tokenTotals),
    projectName = workspaces[project];
  function solo(i) {
    let all = active.filter(Boolean).length === 1 && active[i];
    toggle(active.map((_, j) => all || i === j));
  }
  return (
    <div
      className="insights agModels"
      onKeyDown={(e) => {
        if (e.key === "Escape") e.stopPropagation();
      }}
    >
      <Popup
        name={projectName}
        width={project === 2 ? 146 : 131}
        selected={workspaces.map((_, i) => i === project)}
        items={[
          ...workspaces.map((k, i) => (
            <span>
              {k}
              <small>
                {
                  [
                    "6 agents · Production",
                    "4 agents · Production",
                    "3 agents · Staging",
                  ][i]
                }
              </small>
            </span>
          )),
          "New project",
        ]}
        action={(i) =>
          i === 3 ? notify("A new project starts here") : choose(i)
        }
      >
        {projectName}
        <G n={15} z={12} />
      </Popup>
      <div className="insBar agModelNav">
        <Group
          tabs
          name={projectName + " analytics"}
          values={modelTabs}
          widths={[52, 39, 41, 28, 29]}
          index={tab}
          select={(i) => {
            switchTab(i);
            if (i !== 2)
              notify(modelTabs[i] + " opens here – this screen shows Models");
          }}
        />
        <button onClick={() => notify("Project settings open here")}>
          <G n={18} z={13} />
          Settings
        </button>
      </div>
      <div className="insBar agRanges">
        <Group
          name="Period"
          values={periods}
          widths={[58, 64, 67, 61]}
          index={period}
          select={range}
        />
        <button
          className="insOutline"
          onClick={() => {
            const url = URL.createObjectURL(
              new Blob(
                [
                  [
                    "Model,Runs,Tokens,Cost,Success,Last used",
                    ...data.map(([n, , t, c], j) =>
                      [
                        models[j][0],
                        n,
                        t.split(" ")[0],
                        c,
                        models[j][2],
                        models[j][3],
                      ].join(","),
                    ),
                  ].join("\n"),
                ],
                { type: "text/csv" },
              ),
            );
            const a = document.createElement("a");
            a.href = url;
            a.download = "model-usage.csv";
            a.click();
            setTimeout(() => URL.revokeObjectURL(url), 1500);
            notify("model-usage.csv downloaded");
          }}
        >
          <G n={21} z={13} />
          Export
        </button>
        <button
          className="insOutline"
          onClick={() => notify("All runs open here")}
        >
          Runs
          <G n={15} z={11} />
        </button>
      </div>
      <div className="agModelStats">
        {[
          ["Agent runs", ["12.4k", "24.8k", "53.1k", "37.1k"][period], "+8%"],
          ["Success rate", "94.9%", "+1.3%"],
          [
            "Tokens used",
            ["48.3M", "96.6M", "207M", "144.9M"][period],
            ["+2.9M", "+5.8M", "+12.4M", "+8.7M"][period],
          ],
          ["Most used model", "Sonnet 5.5", ""],
        ].map(([name, value, d], j) => (
          <div key={name}>
            <G n={[9, 12, 6, 3][j]} z={13} />
            {name}
            <div>
              {j === 3 && <Mark index={0} />}
              <b>{value}</b> <span className="insGain">{d}</span>
            </div>
          </div>
        ))}
      </div>
      <section>
        <div className="agTokens">
          <button
            className="insOutline"
            onClick={() => notify("Every model's usage opens here")}
          >
            View all
            <G n={15} z={11} />
          </button>
          Tokens by model
          <div>
            <b>{actual.toLocaleString("en-US")}</b>{" "}
            <span className={delta < 0 ? "insLoss" : "insGain"}>
              {delta > 0 ? "+" : delta < 0 ? "−" : ""}
              {short(Math.abs(delta))}
            </span>
          </div>
        </div>
        <div role="group" aria-label="Show models" className="agLegend">
          {models.map(([name, , , , , color], j) => (
            <button
              key={name}
              style={{ width: [74, 65, 53, 94, 67, 91][j] }}
              aria-pressed={active[j]}
              onClick={() => toggle(active.map((a, i) => (j === i ? !a : a)))}
            >
              <i style={{ background: color }} />
              {name}
            </button>
          ))}
        </div>
        <ModelChart show={active} period={period} />
        <div role="table" aria-label="Models">
          <div role="row">
            {["Model", "Runs", "Tokens", "Cost", "Success", "Last used"].map(
              (k) => (
                <div key={k} role="columnheader">
                  {k}
                </div>
              ),
            )}
          </div>
          {models.map(([name, org, rate, when, icon, color], j) => {
            const [n, r, t, c] = data[j];
            return (
              <div
                role="row"
                tabIndex={0}
                key={name}
                aria-label={
                  name +
                  " by " +
                  org +
                  ": " +
                  n.toLocaleString("en-US") +
                  " runs, " +
                  t.split(" ")[0] +
                  " tokens, " +
                  c +
                  ", " +
                  rate +
                  " succeeded, last used " +
                  when
                }
                onClick={() => solo(j)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    solo(j);
                  }
                }}
              >
                <div role="cell">
                  <Mark index={icon} />
                  <b>{name}</b> <span>{org}</span>
                </div>
                {[r, t].map((text, k) => (
                  <div key={k} role="cell">
                    {text.split(" ")[0]}{" "}
                    <span
                      className={text.includes("+") ? "insGain" : "insLoss"}
                    >
                      {text.split(" ")[1]}
                    </span>
                    <i>
                      <i
                        style={{
                          background: color,
                          width:
                            Math.min(
                              100,
                              k
                                ? tokenTotals[j] / 214000
                                : (100 * n) / data[0][0],
                            ) + "%",
                        }}
                      />
                    </i>
                  </div>
                ))}
                <div role="cell">{c}</div>
                <div role="cell">{rate}</div>
                <div role="cell">{when}</div>
              </div>
            );
          })}
        </div>
      </section>
      {status}
    </div>
  );
}
const team = ["Claude Code", "Codex", "Kenny", "Keith", "Remy", "Ivy"];
const specialty = [
  "Claude Opus · Support and billing",
  "GPT-5 Codex · Engineering",
  "Grok 4 · Triage",
  "Claude Sonnet · Docs",
  "Claude Haiku · QA",
  "GPT-5 mini · Growth",
];
const accent = [
  "#f67a24",
  "#0a94fa",
  "#8453ff",
  "#ed4593",
  "#06b9a7",
  "#17a34a",
];
const projects = [
    "Support inbox",
    "billing-api",
    "Onboarding",
    "Design system",
    "Website",
  ],
  tools = ["Intercom", "GitHub", "Linear", "Figma", "Next.js"];
const outputs = ["Replies", "Pull requests", "Tickets", "Docs", "Test runs"],
  destinations = ["Production", "Customers", "Backlog", "Help center"];
type Work = [number, number, string, string, string];
const recent: Work[] = [
  [3, 3, "Wrote the Card guidelines", "Card", "9 min"],
  [5, 4, "Updated the pricing page copy", "#600", "14 min"],
  [0, 1, "Wrote the Stripe v2 migration", "#601", "21 min"],
  [4, 4, "Ran the checkout tests – all green", "Run 1288", "30 min"],
  [2, 2, "Filed ENG-212 from 3 tickets", "ENG-212", "38 min"],
  [1, 1, "Opened PR #598 – retry failed webhooks", "#598", "52 min"],
  [0, 0, "Answered 14 billing tickets", "#4812", "1 h"],
  [3, 3, "Documented the new Button tokens", "Button", "1 h"],
  [2, 2, "Triaged 12 new tickets", "ENG-180", "1 h"],
  [1, 2, "Opened a PR for the invite flow", "#612", "1 h"],
  [1, 2, "Opened a PR for the invite flow", "#611", "1 h"],
  [2, 2, "Read through 3 new sign-ups", "", "1 h"],
  [1, 1, "Fixed a flaky webhook test", "#613", "1 h"],
  [5, 4, "Tested a new hero headline", "#634", "2 h"],
  [4, 4, "Ran the checkout tests", "Run 1225", "2 h"],
  [5, 4, "Tested a new hero headline", "#635", "2 h"],
  [4, 4, "Ran the checkout tests", "Run 1224", "2 h"],
  [0, 0, "Drafted a reply to a refund request", "#573", "2 h"],
  [0, 0, "Drafted a reply to a refund request", "#569", "2 h"],
  [0, 0, "Drafted a reply to a refund request", "#571", "2 h"],
  [0, 0, "Answered 12 billing tickets", "#572", "2 h"],
  [0, 0, "Answered 3 billing tickets", "#568", "2 h"],
  [1, 1, "Fixed a flaky webhook test", "#614", "2 h"],
  [0, 1, "Refactored the invoice service", "#569", "1 h"],
  [0, 1, "Refactored the invoice service", "#567", "1 h"],
  [0, 0, "Answered 2 billing tickets", "#560", "2 h"],
  [0, 0, "Drafted a reply to a refund request", "#559", "2 h"],
  [0, 1, "Refactored the invoice service", "#563", "2 h"],
  [0, 0, "Drafted a reply to a refund request", "#564", "2 h"],
  [0, 0, "Answered 10 billing tickets", "#561", "2 h"],
  [0, 0, "Answered 3 billing tickets", "#562", "2 h"],
  [3, 3, "Updated the color token docs", "Tokens", "2 h"],
  [3, 3, "Documented the Tooltip props", "Tooltip", "2 h"],
  [1, 2, "Opened a pull request for onboarding", "#599", "2 h"],
  [2, 2, "Split ENG-212 into 3 sub-tasks", "ENG-215", "2 h"],
  [5, 4, "Tested the pricing page", "#597", "2 h"],
];
const nextWork: Work[] = [
  [2, 2, "Split ENG-212 into 3 sub-tasks", "ENG-215", "now"],
  [0, 0, "Answered 6 refund questions", "#4830", "now"],
  [0, 1, "Backfilled 2,184 invoices", "#603", "now"],
  [4, 4, "Checked 48 pages for broken links", "Run 1291", "now"],
  [1, 2, "Fixed the invite email link", "#602", "now"],
  [3, 3, "Added dark mode to the Card docs", "Card", "now"],
  [5, 4, "Shipped the new pricing table", "#604", "now"],
];
// Distribute the remaining historical events across the same project and worker pairs.
function history() {
  const events = [...recent];
  for (const [a, p, count] of [
    [0, 0, 38],
    [0, 1, 18],
    [1, 1, 25],
    [1, 2, 17],
    [2, 2, 36],
    [3, 3, 23],
    [4, 4, 27],
    [5, 4, 22],
  ]) {
    const samples = recent.filter((e) => e[0] === a && e[1] === p);
    for (let j = samples.length; j < count; j++) {
      const [, , label, ref] = samples[j % samples.length];
      events.push([a, p, label, ref, 2 + Math.floor((7 * j) / count) + " h"]);
    }
  }
  return events.sort((a, b) =>
    a[4].includes("min") || b[4].includes("min")
      ? 0
      : parseInt(a[4]) - parseInt(b[4]),
  );
}
const workHistory = history();
const blocked = new Set(workHistory.filter((e) => e[0] === 2).slice(-15));
const sparkValues = [
  [46, 57, 39, 32, 10, 34, 21, 61, 77, 90],
  [
    90, 90, 10, 37, 23, 50, 37, 37, 23, 37, 23, 50, 10, 23, 37, 23, 37, 10, 23,
    10, 37, 23, 23, 23, 10, 10, 50, 77, 77, 63,
  ],
  [45, 60, 43, 28, 10, 33, 23, 63, 78, 90],
  [90, 50, 90, 10, 50, 50, 90, 10, 50, 90],
];
function HQSpark({ i }) {
  const [point, set] = useState(-1),
    line = sparkValues[i],
    end = line.length - 1;
  return (
    <div
      role="group"
      aria-label={
        [
          "Updates per hour",
          "Agents at work, every 20 minutes",
          "Shipped per hour",
          "Sign-offs asked per hour",
        ][i] + " – use the arrow keys to read the values"
      }
      tabIndex={0}
      onKeyDown={(e) => {
        const n = {
          ArrowRight: Math.min(end, point + 1),
          ArrowLeft: point < 0 ? end : Math.max(0, point - 1),
          Home: 0,
          End: end,
          Escape: -1,
        }[e.key];
        if (n !== undefined) {
          e.stopPropagation();
          e.preventDefault();
          set(n);
        }
      }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        set(Math.round(((e.clientX - r.left) / r.width) * end));
      }}
      onBlur={() => set(-1)}
      onMouseLeave={() => set(-1)}
    >
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <polyline
          points={line.map((n, j) => (100 * j) / end + "," + n).join(" ")}
          fill="none"
          stroke="#1598ff"
          strokeWidth=".7"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {point >= 0 && (
        <span
          style={{ left: (100 * point) / end + "%", top: line[point] + "%" }}
        />
      )}
    </div>
  );
}
function Portrait({ a }) {
  return a < 2 ? (
    <Mark index={a === 0 ? 0 : 10} />
  ) : (
    <svg width="14" height="14" viewBox="0 0 14 14" fill={accent[a]}>
      {[...["111101100", "101000111", "111101010", "000111111"][a - 2]].map(
        (x, i) =>
          x === "1" && (
            <rect
              key={i}
              x={(i % 3) * 4 + 1}
              y={Math.floor(i / 3) * 4 + 1}
              width={2.5}
              height={2.5}
            />
          ),
      )}
    </svg>
  );
}
const names = [["Atlas", "Nova"], team, projects, outputs, destinations],
  levels = [18, 92.5, 167, 310.5, 385];
const outIndex = ([a, p]: Work) =>
    p === 0 ? 0 : a === 2 ? 2 : a === 3 ? 3 : a === 4 ? 4 : 1,
  destIndex = (e: Work) => [1, 0, 2, 3, 0][outIndex(e)];
const belongs = (e: Work, row: number, col: number) =>
  [Math.floor(e[0] / 3), e[0], e[1], outIndex(e), destIndex(e)][row] === col;
const distinct = (events: Work[], i: number) =>
  Array.from(new Set(events.map((e) => e[i]))).sort();
const agentCount = (n) => n + " agent" + (n === 1 ? "" : "s");
export function AgentHQ({ G }) {
  const [pending, request] = useState(false),
    [filter, setFilter] = useState<number[]>([]),
    [menu, show] = useState(false),
    [fold, collapse] = useState(false),
    [query, search] = useState(""),
    [popup, view] = useState<number[] | null>(null),
    [paused, pause] = useState<number[]>([]),
    [live, add] = useState<Work[]>([]),
    [notify, status] = useNotice(),
    last = useRef(null),
    filterAnchor = useRef(null),
    filterTitle = useRef(null),
    close = useRef(null),
    selectBox = useRef(null);
  const events = live.concat(workHistory),
    visible = events.filter((e) => !filter.length || filter.includes(e[0])),
    selected = visible
      .filter(([a, p, label, ref]) =>
        [team[a], projects[p], label, ref]
          .join(" ")
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
      )
      .slice(0, 12);
  const eventList = (r, c) =>
      visible.filter(
        (e) =>
          (r < 3 || (!blocked.has(e) && !e[2].startsWith("Held back"))) &&
          belongs(e, r, c),
      ),
    active = [
      ...new Set([2, 4, 0, 5, 3, 1].slice(0, Math.min(6, 2 + live.length))),
    ].filter((a) => !paused.includes(a));
  const cursor = useRef(0);
  useEffect(() => {
    const timer = setInterval(() => {
      const item = nextWork[cursor.current++ % nextWork.length];
      if (!paused.includes(item[0])) {
        add((prev) => [item, ...prev]);
        if (item[3] === "#603") request(true);
      }
    }, 2850);
    return () => clearInterval(timer);
  }, [paused]);
  const hide = () => {
      show(false);
      filterAnchor.current?.focus();
    },
    dismiss = () => {
      view(null);
      last.current?.focus({ preventScroll: true });
    };
  useEffect(() => {
    if (!menu) return;
    (
      selectBox.current.querySelector("[role=dialog] .insBar button:enabled") ||
      filterTitle.current
    )?.focus();
    const exit = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        hide();
      }
    };
    document.addEventListener("keydown", exit, true);
    const outside = (e) => {
      if (!selectBox.current?.contains(e.target)) show(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", exit, true);
    };
  }, [menu]);
  useEffect(() => {
    if (popup) {
      const target =
        close.current?.parentElement.querySelector("footer a,footer button") ||
        close.current;
      target?.focus({ preventScroll: true });
    }
  }, [popup]);
  const resolveRequest = (approved) => {
    request(false);
    dismiss();
    add((prev) => [
      [
        0,
        1,
        approved
          ? "Merged #603 after your sign-off"
          : "Held back #603 – you declined",
        "#603",
        "now",
      ],
      ...prev,
    ]);
    notify(
      approved
        ? "Signed off – Claude Code goes ahead"
        : "Declined – Claude Code holds back",
    );
  };
  const open = (e, r, c) => {
    last.current = e.currentTarget;
    view([r, c]);
  };
  const cells = names.map((group, r) =>
    group.map((_, j) => j).filter((c) => r >= 2 || eventList(r, c).length),
  );
  const span = (r) => [149, 110.72, 132.85, 132.85, 149][r];
  const x = (r, c) =>
    345 +
    (cells[r].indexOf(c) - (cells[r].length - 1) / 2) *
      Math.min(span(r), 664 / cells[r].length);
  const links = cells.slice(1).flatMap((list, k) =>
    list.flatMap((c) =>
      cells[k].map((j) => {
        const paths = eventList(k, j).filter((e) => belongs(e, k + 1, c));
        if (!paths.length) return null;
        const a = x(k, j),
          b = x(k + 1, c),
          y = levels[k] + (k === 2 ? 91.3 : 22.35),
          z = levels[k + 1],
          m = y + 12 + (j % 3) * 11,
          s = Math.sign(b - a) * Math.min(4, Math.abs(b - a) / 2);
        const color = accent[paths[0][0]];
        return (
          <g key={[k, j, c].join("-")} stroke={color}>
            <path
              opacity=".45"
              fill="none"
              strokeWidth=".75"
              d={[
                "M",
                a,
                y,
                "V",
                m - 4,
                "Q",
                a,
                m,
                a + s,
                m,
                "H",
                b - s,
                "Q",
                b,
                m,
                b,
                m + 4,
                "V",
                z,
              ].join(" ")}
            />
            {[
              [a, y],
              [b, z],
            ].map(([cx, cy], i) => (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r="1.9"
                fill="var(--card)"
                opacity=".5"
              />
            ))}
          </g>
        );
      }),
    ),
  );
  const [row, col] = popup || [0, 0],
    rows = eventList(row, col),
    people = distinct(rows, 0),
    tasks = distinct(rows, 1),
    title = names[row][col],
    stopped = paused.includes(col),
    ago =
      rows[0]?.[4] === "now"
        ? "Just now"
        : rows.length
          ? rows[0][4] + " ago"
          : "–";
  const waiting = pending && row === 2 && col === 1,
    count = events.length,
    desc = [
      "Lead · hands work to " + people.map((i) => team[i]).join(", "),
      specialty[col],
      tools[col],
      "What your agents made · " +
        tasks.length +
        " project" +
        (tasks.length === 1 ? "" : "s"),
      "Where it goes · from " +
        ["Pull requests and Test runs", "Replies", "Tickets", "Docs"][col],
    ][row];
  const stats =
    row === 1
      ? [
          [
            "Status",
            stopped ? "Paused" : active.includes(col) ? "Working" : "Idle",
          ],
          ["Updates", rows.length],
          ["Projects", tasks.length],
          ["Last update", ago],
        ]
      : row >= 3
        ? [
            ["Today", rows.length],
            ["Latest", rows[0]?.[3] || "–"],
            ["Projects", tasks.length],
            ["Agents", people.length],
          ]
        : [
            ["Updates", rows.length],
            ["Agents", people.map((a) => <Portrait key={a} a={a} />)],
            [
              "Shipped",
              rows.length -
                ((row === 0 && col === 0) || (row === 2 && col === 2)
                  ? Math.min(15, rows.length)
                  : 0),
            ],
            ["Last update", ago],
          ];
  return (
    <div
      className="insights agHQ"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          if (popup) dismiss();
          else if (menu) hide();
          else if (query) search("");
        }
      }}
    >
      <div className="insBar">
        <b>Agent HQ</b>
        <button
          aria-label="New agent"
          onClick={() => notify("New agent – give it a name and a project")}
        >
          ＋ New agent
        </button>
      </div>
      <div className="agHQStats">
        {["Updates today", "Working now", "Shipped", "Waiting for you"].map(
          (t, i) => (
            <div key={t}>
              <span>
                {
                  [
                    "↗ 18.2%",
                    paused.length ? paused.length + " paused" : "Live",
                    "↗ 12.4%",
                    pending ? "Needs you" : "All clear",
                  ][i]
                }
              </span>
              {t}
              <strong key={count}>
                {
                  [
                    count,
                    active.length + "/6",
                    count -
                      15 -
                      live.filter((e) => e[2].startsWith("Held back")).length,
                    pending ? 1 : 0,
                  ][i]
                }
              </strong>
              <HQSpark i={i} />
            </div>
          ),
        )}
      </div>
      <div className="insBar agHQSearch">
        <label>
          <G n={0} z={14} />
          <input
            aria-label="Search updates"
            placeholder="Search updates"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
          {query && (
            <button aria-label="Clear" onClick={() => search("")}>
              ×
            </button>
          )}
        </label>
        <div ref={selectBox}>
          <button
            ref={filterAnchor}
            aria-label="Agents"
            className="insOutline"
            aria-expanded={menu}
            onClick={() => show(!menu)}
          >
            <G n={18} z={12} />
            Agents {!filter.length && "⌄"}
          </button>
          {!!filter.length && (
            <button aria-label="Clear agents" onClick={() => setFilter([])}>
              ×
            </button>
          )}
          {menu && (
            <div
              role="dialog"
              aria-label="Agents"
              onKeyDown={(e) => {
                const items = Array.from(
                    e.currentTarget.querySelectorAll(
                      "button[aria-expanded],[role=checkbox]",
                    ),
                  ),
                  j = items.indexOf(document.activeElement);
                const pos = {
                  Home: 0,
                  End: items.length - 1,
                  ArrowUp: j - 1,
                  ArrowDown: j + 1,
                }[e.key];
                if (pos !== undefined) {
                  e.preventDefault();
                  items[Math.min(items.length - 1, Math.max(0, pos))]?.focus();
                }
              }}
            >
              <div className="insBar">
                <b>Agents</b>
                <button disabled={!filter.length} onClick={() => setFilter([])}>
                  Clear all
                </button>
              </div>
              <button
                aria-expanded={!fold}
                ref={filterTitle}
                onClick={() => collapse(!fold)}
              >
                <G n={fold ? 21 : 15} z={16} /> Agents <small>6</small>
              </button>
              {!fold && (
                <div role="group" aria-label="Agents">
                  {team.map((name, i) => (
                    <button
                      key={name}
                      role="checkbox"
                      aria-checked={filter.includes(i)}
                      onClick={() =>
                        setFilter(
                          filter.includes(i)
                            ? filter.filter((x) => x !== i)
                            : [...filter, i],
                        )
                      }
                    >
                      <span aria-hidden="true">
                        {filter.includes(i) ? "✓" : ""}
                      </span>
                      <i style={{ background: accent[i] }} />
                      {name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      <div className="agNetwork">
        <svg viewBox="0 0 690 420" preserveAspectRatio="none">
          {links}
        </svg>
        {cells.map((list, r) =>
          list.map((c) => {
            const group = eventList(r, c),
              len = group.length,
              first = group[0],
              name = names[r][c],
              workers = distinct(group, 0),
              latest = first ? " · " + first[3] : "",
              summary = [
                agentCount(workers.length) + " · " + len + " updates",
                len + " updates",
                "",
                len + " today" + latest,
                len + " today",
              ][r];
            const asks = pending && r === 2 && c === 1;
            const label = asks
              ? "billing-api, needs you: Sign off the Stripe v2 migration"
              : [
                  name +
                    ": hands work to " +
                    agentCount(workers.length) +
                    ", " +
                    len +
                    " updates",
                  name +
                    ": " +
                    (active.includes(c) ? "working" : "idle") +
                    ", " +
                    len +
                    " updates",
                  name + (first ? ", last update: " + first[2] : ""),
                  name + ": " + len + (first ? ", latest " + first[3] : ""),
                  name + ": " + len,
                ][r];
            return (
              <div
                className={"agPoint agPoint" + r}
                key={r + "." + c}
                role="button"
                tabIndex={0}
                aria-label={label}
                style={{
                  top: levels[r] / 4.2 + "%",
                  width: (span(r) - 5) / 6.9 + "%",
                  left: x(r, c) / 6.9 + "%",
                }}
                onClick={(e) => open(e, r, c)}
                onKeyDown={(e) => {
                  if ([" ", "Enter"].includes(e.key)) {
                    e.preventDefault();
                    open(e, r, c);
                  }
                }}
              >
                {r === 2 ? (
                  <>
                    <div>
                      {c === 0 ? (
                        <span>▤</span>
                      ) : c === 4 ? (
                        <G n={1} z={14} />
                      ) : (
                        <Mark index={[0, 1, 2, 5][c]} />
                      )}
                      <b>
                        {name}
                        <small>{tools[c]}</small>
                      </b>
                    </div>
                    {asks ? (
                      <div className="agAsk">
                        <small>Claude Code asks</small>Sign off the Stripe v2
                        migration
                      </div>
                    ) : (
                      <div key={len}>
                        {first ? (
                          <>
                            <small style={{ color: accent[first[0]] }}>
                              {team[first[0]]}
                            </small>
                            {first[2]}
                          </>
                        ) : (
                          "No updates yet"
                        )}
                      </div>
                    )}
                    {asks ? (
                      <aside>
                        Needs you <b>Review</b>
                      </aside>
                    ) : (
                      <>
                        <div>
                          {Array.from({ length: 14 }, (_, j) => (
                            <i
                              key={j}
                              style={{
                                background: group[j]
                                  ? accent[group[j][0]]
                                  : "#8882",
                              }}
                            />
                          ))}
                        </div>
                        <div>
                          {workers.map((a) => (
                            <Portrait key={a} a={a} />
                          ))}
                          <small>{len} updates</small>
                        </div>
                      </>
                    )}
                  </>
                ) : (
                  <>
                    {r === 1 ? (
                      <Portrait a={c} />
                    ) : r === 3 ? (
                      <em />
                    ) : (
                      <G n={r === 0 ? 5 : [8, 5, 9, 2][c]} z={13} />
                    )}
                    <b>{name}</b>
                    <small key={len}>{summary}</small>
                    {r === 1 && <i data-busy={active.includes(c)} />}
                  </>
                )}
              </div>
            );
          }),
        )}
        <span aria-live="polite" className="agReadout">
          {team[events[0][0]]}: {events[0][2]} in {projects[events[0][1]]}
        </span>
      </div>
      <div className="agLatest">
        <b>Latest updates</b> {selected.length}
      </div>
      {selected.length ? (
        selected.map(([a, p, t, n, time], j) => (
          <button
            className="agUpdate"
            key={
              events.indexOf(selected[j]) < live.length
                ? "live." + (live.length - events.indexOf(selected[j]))
                : "past." + workHistory.indexOf(selected[j])
            }
            aria-label={
              team[a] + ": " + t + ", in " + projects[p] + ", " + time + " ago"
            }
            onClick={(e) => open(e, 2, p)}
          >
            <Portrait a={a} />
            <b>{team[a]}</b>
            {t}
            <span>{projects[p]}</span>
            <code>{n}</code>
            <small>{time}</small>
          </button>
        ))
      ) : (
        <div className="agLatest">
          No updates match “{query}”.{" "}
          <button
            onClick={() => {
              search("");
              setFilter([]);
            }}
          >
            Show all
          </button>
        </div>
      )}
      {popup &&
        createPortal(
          <div className="insights agHQ agOverlay">
            <div className="agShade" onClick={dismiss}>
              <div className="agDetails" onClick={(e) => e.stopPropagation()}>
                <button aria-label="Close" ref={close} onClick={dismiss}>
                  ×
                </button>
                <b>{title}</b>
                <small>{desc}</small>
                {waiting && (
                  <div className="agAsk">
                    <small>Claude Code asks</small>Sign off the Stripe v2
                    migration
                  </div>
                )}
                <div className="agFigures">
                  {stats.map(([key, val]) => (
                    <div key={key}>
                      <small>{key}</small>
                      <b>{val}</b>
                    </div>
                  ))}
                </div>
                <div className="agLatest">
                  Latest work <span>{rows.length}</span>
                </div>
                {rows.slice(0, 6).map(([a, p, t, n, time], j) => (
                  <div className="agUpdate" key={j}>
                    <Portrait a={a} />
                    <div>
                      {t}
                      <small>
                        {row === 1
                          ? projects[p]
                          : team[a] + (row >= 3 ? " · " + projects[p] : "")}
                      </small>
                    </div>
                    <code>{n}</code>
                    <small>{time}</small>
                  </div>
                ))}
                {row === 1 && (
                  <footer>
                    <button
                      className="insOutline"
                      onClick={() => {
                        pause(
                          stopped
                            ? paused.filter((i) => i !== col)
                            : [...paused, col],
                        );
                        notify(title + (stopped ? " resumed" : " is paused"));
                      }}
                    >
                      {stopped ? "Resume" : "Pause agent"}
                    </button>
                  </footer>
                )}
                {waiting ? (
                  <footer>
                    <button
                      className="insOutline"
                      onClick={() => resolveRequest(false)}
                    >
                      Decline
                    </button>
                    <button
                      className="insOutline"
                      onClick={() => resolveRequest(true)}
                    >
                      Approve
                    </button>
                  </footer>
                ) : (
                  row === 2 &&
                  col !== 4 && (
                    <footer>
                      <a
                        href={
                          [
                            "https://www.intercom.com",
                            "https://github.com",
                            "https://linear.app",
                            "https://www.figma.com",
                            "https://nextjs.org",
                          ][col]
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Open in {tools[col]}
                      </a>
                    </footer>
                  )
                )}
              </div>
            </div>
          </div>,
          selectBox.current.closest(".xdesktop"),
        )}
      {status}
    </div>
  );
}
