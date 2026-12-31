import React, { useState, useEffect } from "react";
const clip = (i, n) => Math.max(0, Math.min(i, n - 1));
function useCursor(count, latency = false) {
  const [point, set] = useState(null),
    [last, save] = useState(0);
  function show(i) {
    save(clip(i, count));
    set(clip(i, count));
  }
  const hide = () => set(null);
  return {
    active: point !== null,
    index: point ?? last,
    events: {
      role: "group",
      tabIndex: 0,
      onMouseLeave: hide,
      onBlur: hide,
      onPointerMove: (e) => {
        const b = e.currentTarget.getBoundingClientRect(),
          x = (e.clientX - b.left) / b.width;
        if (latency && (x < 0.04 || x > 0.96)) return;
        else
          show(
            latency
              ? Math.floor(((x - 0.047) * count) / 0.906)
              : count === 7
                ? Math.round(x * 6)
                : Math.floor(x * count),
          );
      },
      onKeyDown: (e) => {
        if (e.key === "Escape") {
          hide();
          e.stopPropagation();
          return;
        }
        const before = point ?? (latency ? count : -1);
        const i = {
          ArrowRight: before + 1,
          ArrowLeft: before - 1,
          Home: 0,
          End: count - 1,
        }[e.key];
        if (
          i !== undefined &&
          !(count === 7 && ["Home", "End"].includes(e.key))
        ) {
          e.preventDefault();
          e.stopPropagation();
          show(i);
        }
      },
    },
  };
}
function Grid({ labels }) {
  return labels.map((s, j) => (
    <div
      className="anGrid"
      key={s}
      style={{ top: (100 * j) / (labels.length - 1) + "%" }}
    >
      <span>{s}</span>
    </div>
  ));
}
const channels = [
  ["Organic", "#2193ff", [42, 47, 39, 46, 54, 51, 59]],
  ["Paid ads", "#ff328b", [36, 33, 44, 48, 40, 45, 42]],
  ["Referral", "#ae4aff", [18, 23, 20, 15, 24, 22, 27]],
  ["Email", "#00b8a3", [12, 11, 17, 21, 16, 13, 15]],
  ["Direct", "#aaa", [6, 9, 7, 8, 10, 14, 11]],
];
function Revenue() {
  const { active, index: i, events } = useCursor(7);
  return (
    <div className="anCard anRevenue">
      <div>Revenue</div>
      <div className="anTotal">
        $96.4k <span>+$7.9k</span>
      </div>
      <div
        {...events}
        className="anPlot"
        aria-label="Revenue chart – use the arrow keys to read the values per day"
      >
        <Grid labels={["$6k", "$3k", "$0"]} />
        <svg viewBox="0 0 378 124">
          {channels.map(([s, color, v]) => (
            <polyline
              key={s}
              stroke={color}
              strokeWidth="1.35"
              fill="none"
              pathLength="1"
              points={v
                .map((n, j) => [j * 63, 124 - (n * 124) / 60].join(","))
                .join(" ")}
            />
          ))}
          {active && (
            <>
              <path stroke="#8884" d={"M" + i * 63 + " 0v124"} />
              {channels.map(([s, c, v]) => (
                <circle
                  key={s}
                  cx={63 * i}
                  cy={124 - (v[i] * 124) / 60}
                  r="5"
                  stroke="white"
                  strokeWidth="2"
                  fill={c}
                />
              ))}
            </>
          )}
        </svg>
        <div
          className="anTip"
          role="status"
          style={{ opacity: +active, left: i * 63 + (i <= 3 ? 14 : -171) }}
        >
          <div>
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}, Mar {i + 3}
          </div>
          {channels
            .slice()
            .sort((a, b) => b[2][i] - a[2][i])
            .map(([s, c, v]) => (
              <div key={s}>
                <i style={{ background: c }} />
                {s}
                <span>${v[i] < 10 ? v[i] * 100 : v[i] / 10 + "k"}</span>
              </div>
            ))}
        </div>
        <div className="anAxis">
          <span>Mar 3</span>
          <span>Mar 6</span>
          <span>Mar 9</span>
        </div>
      </div>
      <footer>Top 5 channels</footer>
    </div>
  );
}
const calls = [
  1870, 2290, 2860, 2860, 3230, 2290, 2550, 2700, 2700, 1880, 1080, 3230, 2990,
  1730, 2550, 2550, 1880, 2200, 2640, 3110,
];
const split = [
  [36, 29, 14, 8, 13],
  [44, 19, 14, 12, 11],
  [31, 26, 21, 10, 12],
  [41, 26, 12, 8, 13],
  [41, 18, 17, 13, 11],
  [31, 28, 20, 8, 13],
  [44, 24, 11, 9, 12],
  [37, 20, 20, 12, 11],
  [34, 29, 17, 7, 13],
  [45, 20, 12, 11, 12],
  [33, 23, 22, 11, 11],
  [37, 28, 14, 8, 13],
  [44, 19, 14, 12, 11],
  [30, 27, 21, 10, 12],
  [41, 26, 12, 8, 13],
  [40, 19, 17, 13, 11],
  [31, 29, 19, 8, 13],
  [44, 23, 11, 10, 12],
  [36, 21, 20, 12, 11],
  [35, 29, 16, 7, 13],
  [45, 20, 12, 11, 12],
];
function Meter() {
  const { active, index: i, events } = useCursor(21),
    [tick, T] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => T((n) => (n + 1) % 70), 620);
    return () => clearInterval(timer);
  }, []);
  const series = [...calls, 635 + Math.floor(tick * 55.7)];
  return (
    <div className="anCard anMeter">
      <div>
        API calls <span className="anLive">Real-time</span>
        <span
          style={{
            marginLeft: "auto",
            fontSize: 12,
            fontWeight: 400,
            color: "#888",
          }}
        >
          Sep 1 – Sep 21
        </span>
      </div>
      <div className="anMetrics">
        Total volume{" "}
        <strong>${(51534 + tick * 74).toLocaleString("en-US")}</strong> Total
        events <strong>{37 + Math.floor(tick / 19)}k</strong>
      </div>
      <div
        className="anPlot"
        {...events}
        aria-label="API calls per day – use the arrow keys to read the values"
      >
        <Grid labels={["4.5k", "3k", "1.5k", "0"]} />
        {series.map((v, j) => (
          <div
            key={j}
            className="anBar"
            style={{
              height: v / 45 + "%",
              left: 5 + j * 21.53,
              opacity: active ? (i === j ? 1 : 0.12) : j === 20 ? 1 : 0.32,
              animationDelay: j * 28 + "ms",
              background:
                "linear-gradient(" +
                (j === 20
                  ? "#5452ff"
                  : "hsl(" + (208 + Math.min(j, 24 - j) * 6) + " 82% 62%)") +
                ",#8d8cd580)",
            }}
          />
        ))}
        <div className="anAxis">
          <span>Sep 5</span>
          <span>Sep 11</span>
          <span>Sep 17</span>
        </div>
        <div
          role="status"
          className="anTip"
          style={{ opacity: +active, left: i * 21.53 + (i < 10 ? 25 : -215) }}
        >
          <div>
            {series[i].toLocaleString("en-US")}{" "}
            <em>
              Sep {i + 1}
              {i === 20 ? " · live" : ""}
            </em>
          </div>
          {[
            "GitHub",
            "Slack",
            "Notion",
            i % 11 === 0 ? "Figma" : "Linear",
            "Other",
          ].map((s, j) => (
            <div key={s}>
              <b>{["◉", "✣", "▣", "◍", "•"][j]}</b>
              {s}
              <u>
                <i style={{ width: split[i][j] + "%" }} />
              </u>
              <span>{split[i][j]}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
const samples = [
  [189, 2.1, 781],
  [204, 1.8, 644],
  [270, 1.8, 721],
  [246, 1.9, 733],
  [349, 1.8, 692],
  [443, 2.2, 760],
  [584, 2.4, 971],
  [663, 2.7, 1100],
  [807, 3.2, 1200],
  [885, 3.2, 1100],
  [778, 3.2, 1100],
  [724, 4.3, 1100],
  [552, 2.8, 1000],
  [451, 2.1, 859],
  [313, 2, 737],
  [311, 2, 662],
  [241, 2, 753],
  [274, 1.7, 654],
  [234, 1.7, 638],
  [209, 1.8, 720],
  [227, 1.8, 767],
  [251, 1.9, 662],
  [260, 1.7, 772],
  [244, 1.9, 628],
  [226, 1.6, 623],
  [247, 1.8, 757],
  [248, 2, 742],
  [230, 1.9, 656],
  [327, 1.9, 695],
];
function Latency() {
  const [step, S] = useState(0),
    { active, index, events } = useCursor(16, true);
  useEffect(() => {
    const timer = setInterval(() => S((i) => (i + 1) % 24), 2800);
    return () => clearInterval(timer);
  }, []);
  const time = (j) => String((step + j + 3) % 24).padStart(2, "0");
  const series = Array.from({ length: 16 }, (_, i) =>
    step + i === 0
      ? [227, 1.5, 631]
      : samples[step + i - 1] || samples[(step + i + 23) % 24],
  );
  const latest = series[15],
    [runs, high, low] = series[index],
    now = latest[1].toFixed(1);
  return (
    <div className="anCard anLatency">
      <div>
        <b>〰</b>Support agent latency
        <button
          aria-label="Open"
          onKeyDown={(e) => {
            if (e.key === "Escape") e.stopPropagation();
          }}
        >
          Open <span aria-hidden>→</span>
        </button>
      </div>
      <section>
        <div>
          <span>
            NOW · <em>{now}S</em>
          </span>
          <strong>
            {(latest[2] / 1000).toFixed(1)} – {now}s
          </strong>
          Stable range
        </div>
        <div
          className="anRange"
          {...events}
          aria-label="Latency by hour, 16 hours – arrow keys show each one"
        >
          {series.map(([n, h, l], j) => (
            <span
              key={j}
              style={{
                left: 19.4 + 16.9 * j,
                top: 110.5 - 22 * h,
                height: (h - l / 1000) * 22,
                animationDelay: j * 30 + "ms",
                opacity: active && j !== index ? 0.3 : 1,
                background:
                  j === 15 && !active
                    ? "#0092fc"
                    : h > 2.5
                      ? "linear-gradient(#ff8a32,#ff3486 " +
                        (100 * (h - 2.5)) / (h - l / 1000) +
                        "%,#b4e8ff 0)"
                      : "#b4e8ff",
              }}
            />
          ))}
          {active && (
            <div
              className="anTip"
              style={{
                left: index > 7 ? index * 16.9 - 105 : index * 16.9 + 36,
              }}
            >
              <div>
                {time(index)}:00 · {runs} runs
              </div>
              <div>
                p95
                <span style={{ color: high > 2.5 ? "#f38" : "inherit" }}>
                  {high.toFixed(1)}s
                </span>
              </div>
              <div>
                p50
                <span>
                  {low < 1000 ? low + "ms" : (low / 1000).toFixed(1) + "s"}
                </span>
              </div>
            </div>
          )}
          {(active ? [index] : [3, 7, 11, 15]).map((j) => (
            <small
              key={j}
              style={{
                left: 16 + j * 16.9,
                color: active ? "inherit" : "#bbb",
              }}
            >
              {time(j)}
            </small>
          ))}
        </div>
      </section>
    </div>
  );
}
export function Analytics({ i }) {
  return i === 120 ? <Revenue /> : i === 121 ? <Latency /> : <Meter />;
}
