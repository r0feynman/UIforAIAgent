import React, { useEffect, useState } from "react";
const branches = [
  [
    "feat/voice-notes",
    4,
    412,
    38,
    "8c1f0b7",
    "#008cff",
    30,
    [134, 158, 182, 206],
    256,
  ],
  ["fix/session-timeout", 2, 36, 19, "e52ad94", "#a348ff", 98, [106, 260], 310],
  [
    "feat/usage-export",
    3,
    167,
    12,
    "1b70c3e",
    "#ff2e8a",
    132,
    [79, 196, 314],
    364,
  ],
];
const cuts = [750, 2600, 3500, 5900, 6100, 7500, 10050];
const stages = [
  "3 in queue",
  "Merging 1 of 3",
  "Merging 2 of 3",
  "3 conflicts",
  "Merging 2 of 3",
  "Merging 3 of 3",
  "3 merged",
];
export function MergeQueue() {
  const [phase, P] = useState(0);
  useEffect(() => {
    let frame,
      start = performance.now();
    const update = (now) => {
      const elapsed = (now - start) % cuts.at(-1);
      P(cuts.findIndex((t) => t > elapsed));
      frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, []);
  const complete = [0, 0, 1, 1, 1, 2, 3][phase],
    index = Math.min(2, complete),
    issue = phase === 3,
    done = phase === 6;
  const tone = issue ? "#f43e21" : done ? "#13b467" : branches[index][5];
  return (
    <div className="mqDemo">
      <div>
        Merge queue{" "}
        <span style={{ color: tone, background: tone + "16" }} aria-hidden>
          {issue ? "⚠" : done ? "✓" : "⑂"}
        </span>
      </div>
      <div className="mqStatus">
        <span style={{ "--dot": branches[index][5] }}>
          {branches[index][0]}
        </span>
        <b aria-hidden>→</b>
        <span>main</span>
        <div role="status" style={{ color: issue ? tone : "#888" }}>
          {stages[phase]}
        </div>
      </div>
      <div className="mqBranch">
        <svg width="404" height="162" viewBox="0 0 404 162">
          <path d="M4 64H400" stroke="#aaa" opacity=".45" />
          {branches.map(([name, count, add, del, hash, c, y, dots, end], j) => {
            const merged = j < complete,
              active = index === j && phase && !done;
            const color = merged ? "#51c87e" : c;
            const left = [85, 56, 29][j],
              first = dots[0],
              last = dots.at(-1);
            const route =
              "M" +
              left +
              " 64C" +
              (left + 28) +
              " 64 " +
              (first - 28) +
              " " +
              y +
              " " +
              first +
              " " +
              y +
              "H" +
              last +
              "C" +
              (last + 28) +
              " " +
              y +
              " " +
              (end - 28) +
              " 64 " +
              end +
              " 64";
            return (
              <g key={name} fill={color}>
                <path
                  d={route}
                  stroke={color}
                  fill="none"
                  opacity={merged ? 1 : 0.35}
                  strokeWidth="1.4"
                />
                {active ? (
                  <path
                    key={phase}
                    className="mqTrace"
                    d={route}
                    stroke={issue ? "#ff3860" : color}
                    strokeWidth="1.5"
                    fill="none"
                    pathLength="1"
                  />
                ) : null}
                {[...dots, end].map((x, k) => (
                  <circle
                    key={x}
                    cx={x}
                    cy={x === end ? 64 : y}
                    r="4"
                    stroke="var(--card)"
                    strokeWidth="2"
                    fill={issue && x === 260 ? "#f44" : color}
                    opacity={merged || active ? 1 : 0.4}
                  />
                ))}
                {active ? (
                  <circle r="3.7" stroke="white">
                    <animateMotion
                      dur="1.4s"
                      path={route}
                      repeatCount="indefinite"
                    />
                  </circle>
                ) : null}
                {merged && (
                  <text
                    textAnchor="middle"
                    x={end}
                    y={j === 1 ? 52 : 84}
                    fill="#888"
                    fontFamily="monospace"
                  >
                    {hash}
                  </text>
                )}
                <text
                  x={first - 4}
                  y={y + (j ? 17 : -10)}
                  fill={active ? "var(--ink)" : "#888"}
                >
                  <tspan fill={color} aria-hidden>
                    ⑂{" "}
                  </tspan>
                  {name}
                </text>
              </g>
            );
          })}
          <text x="16" y="52" fill="#888">
            main
          </text>
          {[29, 56, 83, 141, 199].map((x) => (
            <circle
              key={x}
              cx={x}
              cy={64}
              r="4"
              fill="#aaa"
              stroke="var(--card)"
              strokeWidth="2"
            />
          ))}
        </svg>
      </div>
      {branches.map(([name, count, add, del, hash, c], j) => {
        const merged = j < complete,
          active = index === j && phase && !done;
        const color = merged ? "#009747" : active ? tone : "#888";
        return (
          <div
            key={name}
            className="mqRow"
            style={{ color: active || merged ? "var(--ink)" : "#666" }}
          >
            <b aria-hidden style={{ color: c }}>
              ⑂
            </b>
            {name}
            <span>{merged ? hash : count + " commits"}</span>
            <code>+{add}</code>
            <code>−{del}</code>
            <small style={{ color, background: color + "14" }}>
              {merged
                ? "Merged"
                : active
                  ? issue
                    ? "Resolve"
                    : "Merging"
                  : "Queued"}
            </small>
          </div>
        );
      })}
    </div>
  );
}
