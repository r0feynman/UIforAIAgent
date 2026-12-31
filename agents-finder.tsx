import React, { useState as state, useEffect, useRef } from "react";
import { files } from "./agents-finder-data";
export function useTicker(ms) {
  const [tick, T] = state(0);
  useEffect(() => {
    let t = setInterval(() => T((v) => v + 1), ms);
    return () => clearInterval(t);
  }, [ms]);
  return tick;
}
const nameOf = (p) => p.split("/").pop() || "Launch v2.4",
  parentOf = (p) => p.slice(0, p.lastIndexOf("/")),
  childrenOf = (p) => Object.keys(files).filter((k) => parentOf(k) === p),
  isDir = (p) => !p || files[p].type.startsWith("Agent");
function Icon({ path }) {
  const mark = [0x1c7, 0xab, 0x145, 0x187, 0xb3, 0x143, 0x3f][
    (Object.keys(files).indexOf(path) + 1) % 7
  ];
  return isDir(path) ? (
    <span className="anFolder">
      {Array.from({ length: 9 }, (_, j) => (
        <i key={j} style={{ opacity: (mark >> j) & 1 ? 1 : 0 }} />
      ))}
    </span>
  ) : (
    <span className="anFile">{path.split(".").pop().toUpperCase()}</span>
  );
}
function Finder() {
  const [history, H] = state([""]),
    [index, I] = state(0),
    [selection, S] = state(""),
    [query, Q] = state(""),
    [mode, M] = state(0),
    [expanded, E] = state([]),
    ref = useRef(null),
    now = useTicker(1000) % 50;
  const path = history[index],
    name = nameOf(path),
    items = childrenOf(path),
    list = mode === 1;
  function getPaths(p) {
    return childrenOf(p).flatMap((v) => [
      v,
      ...(list && expanded.includes(v) ? getPaths(v) : []),
    ]);
  }
  const q = query.trim().toLowerCase(),
    visible = getPaths(path).filter(
      (v) => !q || (nameOf(v) + " " + files[v].note).toLowerCase().includes(q),
    );
  const folderTitle = path
    ? files[path].type.split(" · ")[1] || "0 subagents"
    : "Started today, 08:52 · running for 1 h 48 min";
  const count = items.filter((v) => files[v].info.Status === "Running").length,
    run = count ? ", " + count + " running" : "",
    key = selection || path,
    cur = files[key];
  const data = selection
    ? cur
    : {
        type: path ? folderTitle : "6 agents, 2 running",
        note: path ? "" : folderTitle,
        heading: path ? "This folder" : "This run",
        info: {
          Agents: path
            ? Object.keys(files).filter((v) => v.startsWith(path) && isDir(v))
                .length
            : 15,
          "Tool calls": path
            ? Object.keys(files).filter((v) => v.startsWith(path) && !isDir(v))
                .length
            : 15,
          ...(!path ? { "Failed calls": 1 } : {}),
          Tokens:
            cur?.info.Tokens || (265048 + 1772 * now).toLocaleString("en-US"),
          Cost: cur?.info.Cost || "$" + (5.17 + 0.04 * now).toFixed(2),
        },
      };
  function focus(p) {
    S(p);
    if (p)
      requestAnimationFrame(() =>
        ref.current
          ?.querySelector('[data-path="' + p + '"]')
          ?.focus({ preventScroll: true }),
      );
  }
  function navigate(next, n = null) {
    if (!isDir(next)) return;
    if (n === null) {
      H([...history.slice(0, index + 1), next]);
      I(index + 1);
    } else I(n);
    Q("");
    E([]);
    focus(parentOf(path) === next ? path : childrenOf(next)[0] || "");
  }
  function toggle(p) {
    E(
      expanded.includes(p) ? expanded.filter((v) => v !== p) : [...expanded, p],
    );
  }
  function keydown(e, p, i) {
    const k = e.key;
    if (k === "Enter") navigate(p);
    else if (k === "Escape") {
      e.stopPropagation();
      S("");
    } else if (list && k === "ArrowRight" && isDir(p) && !expanded.includes(p))
      toggle(p);
    else if (list && k === "ArrowLeft" && expanded.includes(p)) toggle(p);
    else if (list && k === "ArrowLeft" && parentOf(p) !== path)
      focus(parentOf(p));
    else {
      let j = {
        ArrowDown: i + (list ? 1 : 5),
        ArrowUp: i - (list ? 1 : 5),
        ArrowRight: i + 1,
        ArrowLeft: i - 1,
        Home: 0,
        End: visible.length - 1,
      }[k];
      if (j === undefined) return;
      focus(visible[Math.max(0, Math.min(visible.length - 1, j))]);
    }
    e.preventDefault();
  }
  return (
    <div
      role="region"
      aria-label="Launch v2.4 – Finder"
      className="anFinder anPanel"
      ref={ref}
    >
      <header>
        {["Back", "Forward"].map((label, j) => {
          let n = index + (j ? 1 : -1);
          return (
            <button
              key={j}
              aria-label={label}
              disabled={!history[n] && history[n] !== ""}
              onClick={() => navigate(history[n], n)}
            >
              {j ? "›" : "‹"}
            </button>
          );
        })}
        <section>
          <b>{name}</b>
          <small>{folderTitle}</small>
        </section>
        <div role="radiogroup" aria-label="View">
          {["Icons", "List"].map((label, j) => (
            <button
              key={j}
              role="radio"
              aria-checked={mode === j}
              aria-label={label}
              tabIndex={j === mode ? 0 : -1}
              onKeyDown={(e) => {
                if (e.key.startsWith("Arrow")) {
                  e.preventDefault();
                  M(1 - mode);
                  e.currentTarget.parentNode.children[1 - mode].focus();
                }
              }}
              onClick={() => M(j)}
            >
              {j ? "☷" : "⊞"}
            </button>
          ))}
        </div>
        <label>
          ⚲
          <input
            aria-label={"Search in " + name}
            placeholder="Search"
            value={query}
            onChange={(e) => {
              Q(e.target.value);
              S("");
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.stopPropagation();
                Q("");
              } else if (e.key === "ArrowDown" || e.key === "Enter")
                focus(visible[0] || "");
            }}
          />
        </label>
      </header>
      <div role={list ? "treegrid" : "listbox"} aria-label={name}>
        {list && (
          <div role="row">
            {["Name", "Status", "Model", "Tokens"].map((x) => (
              <span key={x} role="columnheader">
                {x}
              </span>
            ))}
          </div>
        )}
        {!visible.length && (q ? "No results" : "This folder is empty")}
        {visible.map((p, j) => {
          const record = files[p],
            {
              Status: status,
              Tokens: tokens,
              Model: model,
              Tool: tool,
            } = record.info,
            running = status === "Running",
            n = nameOf(p),
            expandable = childrenOf(p).length > 0;
          const progress = running && (
            <span
              role="progressbar"
              aria-label="Progress"
              aria-valuenow={(p === "/Planner" ? 40 : 51) + now}
            >
              <i style={{ width: (p === "/Planner" ? 40 : 51) + now + "%" }} />
            </span>
          );
          const label = list
            ? record.title
                .replace(/, 1 failed tool call$/, "")
                .replace(", " + status, ", " + status + ", " + model) +
              (!status && tool ? ", " + tool : "")
            : record.title;
          return (
            <div
              key={p}
              data-path={p}
              role={list ? "row" : "option"}
              aria-label={label}
              aria-expanded={
                list && expandable ? expanded.includes(p) : undefined
              }
              aria-selected={selection === p}
              tabIndex={selection === p || (!selection && !j) ? 0 : -1}
              onFocus={() => S(p)}
              onClick={() => focus(p)}
              onDoubleClick={() => navigate(p)}
              onKeyDown={(e) => keydown(e, p, j)}
            >
              {list ? (
                <>
                  <span
                    role="gridcell"
                    style={{
                      paddingLeft:
                        14 * (p.split("/").length - path.split("/").length - 1),
                    }}
                  >
                    <i onClick={() => toggle(p)}>
                      {expandable ? (expanded.includes(p) ? "⌄" : "›") : ""}
                    </i>
                    <Icon path={p} />
                    {n}
                  </span>
                  <span role="gridcell">
                    {progress || status || record.type.split(" · ")[0]}
                  </span>
                  <span role="gridcell">{model || tool}</span>
                  <span role="gridcell">
                    {tokens || record.type.split(" · ")[1]}
                  </span>
                </>
              ) : (
                <>
                  <div>
                    <Icon path={p} />
                    {progress}
                  </div>
                  <span>
                    {status && status !== "Idle" && <i className={status} />}
                    {n}
                  </span>
                </>
              )}
            </div>
          );
        })}
      </div>
      <aside>
        <Icon path={key} />
        {selection && cur.info.Status === "Running" && (
          <span
            role="progressbar"
            aria-label="Progress"
            aria-valuenow={(selection === "/Planner" ? 40 : 51) + now}
          >
            <i
              style={{
                width: (selection === "/Planner" ? 40 : 51) + now + "%",
              }}
            />
          </span>
        )}
        <b>{nameOf(key)}</b>
        <small>{data.type}</small>
        <p>{data.note}</p>
        <h4>{data.heading}</h4>
        {Object.entries(data.info).map(([k, v]) => (
          <div key={k}>
            {k}
            <span>{v}</span>
          </div>
        ))}
      </aside>
      <footer>
        {path.split("/").map((s, j, a) => (
          <React.Fragment key={j}>
            {j > 0 && "›"}
            <button
              aria-current={j === a.length - 1 ? "location" : undefined}
              onClick={() => navigate(a.slice(0, j + 1).join("/"))}
            >
              <Icon path="" />
              {s || "Launch v2.4"}
            </button>
          </React.Fragment>
        ))}
        <span>
          {visible.length} item{visible.length === 1 ? "" : "s"}
          {run}
        </span>
      </footer>
    </div>
  );
}
const team = ["Auditor", "Fuzzer", "Prover", "Gas review"],
  checks = [24, 18, 12, 10],
  tasks = [
    [
      "Tracing calls in Vault.withdraw",
      "Checking access control on mint",
      "Reading upgrade paths",
      "Comparing roles with the spec",
    ],
    [
      "Fuzzing transfer with 10k inputs",
      "Replaying failed sequences",
      "Shrinking a failing case",
      "Fuzzing the oracle feed",
    ],
    [
      "Proving totalSupply invariant",
      "Checking balance conservation",
      "Bounding loop iterations",
    ],
    ["Profiling storage reads", "Packing struct slots", "Checking loop costs"],
  ];
const findings = [
  [-82, 3, "Note", "Constant could be immutable", "Pool.sol:12"],
  [3, 0, "Critical", "Reentrancy in withdraw()", "Vault.sol:142"],
  [8, 1, "Warning", "Return value of transfer not checked", "Token.sol:88"],
  [13, 3, "Note", "Loop reads storage on every pass", "Pool.sol:61"],
  [18, 0, "Warning", "Owner can mint without a cap", "Token.sol:31"],
  [
    23,
    2,
    "Critical",
    "totalSupply can differ from the sum of balances",
    "Token.sol:204",
  ],
  [29, 1, "Warning", "Price used without a staleness check", "Oracle.sol:57"],
  [36, 2, "Note", "Loop bound depends on user input", "Vault.sol:96"],
];
function Findings() {
  const [filter, F] = state(-1),
    [chosen, C] = state(-1),
    t = Math.max(0, (useTicker(250) % 104) / 2 - 0.25);
  const done = checks.map((n, j) =>
      Math.min(n, Math.floor((t + 0.4) * [0.49, 0.385, 0.235, 0.3][j])),
    ),
    all = findings.filter((v) => v[0] <= t),
    rows = all
      .filter((v) => filter === -1 || v[1] === filter)
      .reverse()
      .slice(0, 5);
  const count = (level, j = -1) =>
    all.filter((c) => c[2] === level && (j === -1 || c[1] === j)).length;
  return (
    <section className="anFindings anPanel">
      <header>
        <i>✦</i>
        <b>Verification</b>
        {done.reduce((a, b) => a + b)} of 64 checks
        <span />
        {["Critical", "Warning"].map((x) => (
          <span className={count(x) ? x : ""} key={x}>
            {count(x)} {x.toLowerCase()}
            {x === "Warning" && count(x) !== 1 ? "s" : ""}
          </span>
        ))}
      </header>
      {team.map((agent, j) => (
        <button
          key={agent}
          aria-pressed={filter === j}
          onClick={() => F(filter === j ? -1 : j)}
        >
          <i aria-hidden data-icon={["✳", "◎", "✦", "✳"][j]} />
          <div>
            <b>{agent}</b>
            <small>
              {done[j] === checks[j]
                ? "All checks done"
                : tasks[j][
                    Math.min(
                      tasks[j].length - 1,
                      Math.floor((done[j] / checks[j]) * tasks[j].length),
                    )
                  ]}
            </small>
          </div>
          <div className="anFindingsBar">
            <div style={{ width: (100 * done[j]) / checks[j] + "%" }} />
          </div>
          <time>
            {done[j]}/{checks[j]}
          </time>
          {["Critical", "Warning"].map((l) => (
            <span key={l} className={count(l, j) ? l : ""}>
              <em />
              {count(l, j)}
            </span>
          ))}
        </button>
      ))}
      <h5>
        LATEST FINDINGS
        {filter >= 0 && (
          <button
            aria-label={"Show all agents (now only " + team[filter] + ")"}
            onClick={() => F(-1)}
          >
            {team[filter]} ×
          </button>
        )}
      </h5>
      {!rows.length && <p>Nothing found yet</p>}
      {rows.map(([start, j, l, text, src]) => {
        const age = Math.floor((t - start) / 2),
          label = age < 6 ? "now" : age + "s";
        return (
          <button
            key={src}
            aria-label={
              l + ": " + text + " " + team[j] + " · " + src + " " + label
            }
            data-selected={chosen === start}
            onClick={() => C(chosen === start ? -1 : start)}
          >
            <em className={l} />
            {text}
            <small>
              {team[j]} · <code>{src}</code>
            </small>
            <time>{label}</time>
          </button>
        );
      })}
    </section>
  );
}
export function AgentFinder({ i }) {
  return (
    <div
      className="anStage"
      onKeyDown={(e) => {
        if (e.key === "Escape") e.stopPropagation();
      }}
    >
      {i === 27 ? <Finder /> : <Findings />}
    </div>
  );
}
