import React, { useState, useRef, useEffect, useLayoutEffect } from "react";
// Values read using the public chart keyboard controls.
const daily = [
  ["$435", "40.3M", "1.39s", "0.35%"],
  ["$415", "36.8M", "1.25s", "0.25%"],
  ["$365", "37.5M", "0.97s", "0.29%"],
  ["$403", "31.8M", "1.02s", "0.38%"],
  ["$334", "31.9M", "1.21s", "0.35%"],
  ["$317", "39.0M", "1.12s", "0.40%"],
  ["$420", "40.4M", "1.28s", "0.45%"],
  ["$482", "44.6M", "1.31s", "0.42%"],
  ["$508", "40.8M", "1.17s", "0.28%"],
  ["$444", "36.6M", "0.88s", "0.32%"],
  ["$427", "30.1M", "1.02s", "0.45%"],
  ["$347", "33.4M", "1.35s", "0.39%"],
  ["$340", "42.8M", "1.19s", "0.38%"],
  ["$416", "42.6M", "1.26s", "0.44%"],
  ["$454", "49.6M", "1.33s", "0.43%"],
  ["$529", "50.2M", "1.16s", "0.28%"],
  ["$508", "43.7M", "0.76s", "0.32%"],
  ["$475", "31.7M", "0.88s", "0.50%"],
  ["$384", "35.4M", "1.28s", "0.47%"],
  ["$408", "46.0M", "1.14s", "0.43%"],
  ["$495", "41.1M", "1.18s", "0.48%"],
  ["$465", "46.6M", "1.35s", "0.49%"],
  ["$528", "52.7M", "1.30s", "0.31%"],
  ["$531", "49.1M", "0.81s", "0.30%"],
  ["$471", "34.2M", "0.84s", "0.48%"],
  ["$364", "39.3M", "1.25s", "0.49%"],
  ["$428", "55.8M", "1.11s", "0.44%"],
  ["$578", "48.2M", "1.01s", "0.48%"],
  ["$529", "47.5M", "1.16s", "0.55%"],
  ["$581", "53.6M", "1.24s", "0.37%"],
];
const charts = [
  ["Spend", "$2.7k", "up 16.5%", "$13.4k", "up 24.1%", "Spend"],
  ["Tokens", "257.7M", "up 8.2%", "1.25B", "up 11.7%", "Tokens"],
  ["Avg. latency", "1.18s", "down 6.1%", "1.14s", "down 9.4%", "Latency"],
  ["Error rate", "0.35%", "up 12.3%", "0.40%", "unchanged", "Errors"],
];
function UsageChart() {
  const [range, days] = useState(7),
    [point, set] = useState(0),
    [visible, display] = useState(false);
  const [loading, load] = useState(false);
  const loadTimer = useRef(null);
  useEffect(() => () => clearTimeout(loadTimer.current), []);
  const id = React.useId().replace(/:/g, "");
  const week = range === 7,
    index = Math.min(point, range - 1),
    date = week
      ? "Mar " + (index + 3)
      : index < 21
        ? "Feb " + (index + 8)
        : "Mar " + (index - 20);
  function choose(j) {
    if (range === (j ? 30 : 7)) return;
    load(true);
    clearTimeout(loadTimer.current);
    loadTimer.current = setTimeout(() => load(false), 700);
    days(j ? 30 : 7);
    set(0);
    display(false);
  }
  return (
    <div
      className="rvDemo usCharts"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          display(false);
        }
      }}
    >
      <header>
        <b>Usage</b>
        <div role="radiogroup" aria-label="Range">
          {[7, 30].map((r, j) => (
            <button
              key={r}
              role="radio"
              aria-checked={range === r}
              onClick={() => choose(j)}
            >
              {r}D
            </button>
          ))}
        </div>
      </header>
      <section>
        {charts.map(([title, short, d1, long, d2, metric], j) => {
          const value = week ? short : long,
            d = week ? d1 : d2,
            period = "vs last " + (week ? "week" : "month"),
            numbers = daily
              .slice(0, range)
              .map((t) => parseFloat(t[j].replace("$", ""))),
            min = Math.min(...numbers),
            max = Math.max(...numbers),
            bar = j === 1;
          const x = (k) =>
              bar ? ((k + 0.5) * 282) / range : (k * 282) / (range - 1),
            y = (k) =>
              bar
                ? 40 - (32 * numbers[k]) / max
                : 36 - (32 * (numbers[k] - min)) / (max - min);
          if (loading)
            return (
              <div key={j} className="rvBox">
                <button aria-label={title + ": loading"}>
                  {title}
                  <u className="usLoad" />
                </button>
              </div>
            );
          const path = numbers
            .map((_, k) => (k ? "L" : "M") + x(k) + " " + y(k))
            .join(" ");
          return (
            <div key={j} className="rvBox">
              <button
                aria-label={title + ": " + value + ", " + d + " " + period}
                onClick={() => display(false)}
              >
                {title}
                <b>{value}</b>
                <span>
                  <em
                    style={
                      j === 3
                        ? { color: "#e64521", background: "#ff70431c" }
                        : {}
                    }
                  >
                    {d
                      .replace("up ", "▲ ")
                      .replace("down ", "▼ ")
                      .replace("unchanged", "0%")}
                  </em>
                  {period}
                </span>
              </button>
              <div
                role="group"
                aria-label={
                  metric + " per day – use the arrow keys to read the values"
                }
                tabIndex={0}
                onKeyDown={(e) => {
                  const k = {
                    Home: 0,
                    End: range - 1,
                    ArrowLeft: index - 1,
                    ArrowRight: index + 1,
                  }[e.key];
                  if (k != null) {
                    e.preventDefault();
                    display(true);
                    set(Math.max(0, Math.min(range - 1, k)));
                  }
                }}
                onPointerMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  set(
                    Math.max(
                      0,
                      Math.min(
                        range - 1,
                        Math.round(
                          ((e.clientX - r.left) / r.width) * (range - 1),
                        ),
                      ),
                    ),
                  );
                  display(true);
                }}
                onPointerLeave={() => display(false)}
                onFocus={() => display(true)}
                onBlur={() => display(false)}
              >
                <svg width="282" height="40" fill="none">
                  <defs>
                    <linearGradient id={id + j} x1="0" x2="0" y1="0" y2="100%">
                      <stop stopColor="#008dff" stopOpacity=".17" />
                      <stop offset="1" stopColor="#008dff" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {bar ? (
                    numbers.map((n, k) => (
                      <rect
                        key={k}
                        x={x(k) - (week ? 9 : 3)}
                        width={week ? 18 : 6}
                        y={y(k)}
                        height={40 - y(k)}
                        rx={week ? 3 : 1}
                        fill="#008eff"
                        opacity={visible && index !== k ? 0.4 : 1}
                      />
                    ))
                  ) : (
                    <>
                      <path
                        d={path + " L282 40 L0 40Z"}
                        fill={"url(#" + id + j + ")"}
                      />
                      <path d={path} stroke="#008eff" strokeWidth="1.4" />
                      {visible && (
                        <circle
                          cx={x(index)}
                          cy={y(index)}
                          r="3"
                          fill="#008eff"
                        />
                      )}
                    </>
                  )}
                </svg>
                <span
                  role="status"
                  style={{
                    left: x(index) + (index > range * 0.65 ? -96 : 8),
                    top: y(index) - 9.6,
                    opacity: visible ? 1 : 0,
                  }}
                >
                  <b>{daily[index][j]}</b>
                  <span>{date}</span>
                </span>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
const steps = ["Workspace", "Team", "Plan", "Review"];
const heads = [
  "Name your workspace",
  "Invite your teammates",
  "Pick a plan",
  "Review and create",
];
const hints = [
  "This is where your team's projects live.",
  "They'll get an email with a link to join.",
  "Every plan starts with a 14‑day trial.",
  "Everything can be changed later in settings.",
];
const plans = [
  ["Free", "$0", "Up to 3 members and 5 projects"],
  ["Pro", "$12 / seat", "Unlimited projects, guests and history"],
  ["Business", "$24 / seat", "SSO, audit log and priority support"],
];
function Wizard() {
  const [step, go] = useState(0),
    [reached, visit] = useState(0),
    [editing, review] = useState(false),
    [name, rename] = useState(""),
    [url, address] = useState(""),
    [typed, edit] = useState(false),
    [manual, override] = useState(false),
    [members, list] = useState([]),
    [email, write] = useState(""),
    [error, fail] = useState(""),
    [plan, pick] = useState(1);
  const title = useRef(null),
    key = useRef(null),
    field = useRef(null),
    options = useRef([]),
    first = useRef(true);
  function slug(v) {
    return v
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "")
      .replace(/-+/g, "-");
  }
  function update(v) {
    rename(v);
    if (!manual) address(slug(v));
    fail("");
  }
  useEffect(() => {
    if (typed) return;
    let j = 0;
    const sample = "Northwind Studio";
    const t = setInterval(() => {
      update(sample.slice(0, ++j));
      if (j === sample.length) clearInterval(t);
    }, 145);
    return () => clearInterval(t);
  }, [typed]);
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    (step === 0 || step === 1 ? field : title).current?.focus();
  }, [step]);
  function navigate(j) {
    edit(true);
    go(j);
    visit(Math.max(reached, Math.min(j, 3)));
    fail("");
  }
  function add() {
    let v = email.trim().replace(/,$/, "");
    if (!v) return true;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
      fail("That doesn't look like an email address");
      field.current?.focus();
      return false;
    }
    list((m) => [...new Set([...m, v])]);
    write("");
    fail("");
    return true;
  }
  function advance() {
    if (step === 0) {
      if (!name.trim()) {
        fail("Enter a workspace name");
        field.current.focus();
        return;
      }
      if (url.length < 3) {
        fail("Use at least 3 characters");
        key.current.focus();
        return;
      }
    }
    if (step === 1 && !add()) return;
    navigate(editing ? 3 : step + 1);
    review(false);
  }
  if (step === 4)
    return (
      <div className="rvDemo usWrap">
        <div className="rvBox usWizard">
          <h2>Workspace created</h2>
          <p>
            {name} · affect.app/{url}
          </p>
          <button onClick={() => navigate(0)}>Start over</button>
        </div>
      </div>
    );
  return (
    <div
      className="rvDemo usWrap"
      onKeyDown={(e) => {
        if (e.key === "Escape") e.stopPropagation();
      }}
    >
      <form
        className="rvBox usWizard"
        onSubmit={(e) => {
          e.preventDefault();
          advance();
        }}
      >
        <nav>
          {steps.map((s, j) => {
            const done = j < reached,
              body = (
                <>
                  <span>{done ? "✓" : j + 1}</span>
                  {s.toUpperCase()}
                </>
              );
            return j !== step && j <= reached ? (
              <button
                type="button"
                key={s}
                aria-label={
                  done
                    ? s.toUpperCase() + " (done)"
                    : j + 1 + " " + s.toUpperCase()
                }
                onClick={() => navigate(j)}
              >
                {body}
              </button>
            ) : (
              <div key={s} className={j === step ? "usHere" : ""}>
                {body}
              </div>
            );
          })}
        </nav>
        <h2 tabIndex={-1} ref={title}>
          {heads[step]}
        </h2>
        <p>{hints[step]}</p>
        {step === 0 && (
          <>
            <label>
              Workspace name
              <input
                ref={field}
                placeholder="Acme Inc."
                value={name}
                onChange={(e) => {
                  edit(true);
                  update(e.target.value);
                }}
              />
            </label>
            <label>
              Workspace URL
              <span>
                affect.app/
                <input
                  ref={key}
                  placeholder="acme"
                  value={url}
                  onChange={(e) => {
                    override(true);
                    edit(true);
                    address(slug(e.target.value));
                    fail("");
                  }}
                />
              </span>
            </label>
            {error && <small className="usError">{error}</small>}
            <small>Lowercase letters, numbers and dashes</small>
          </>
        )}
        {step === 1 && (
          <>
            <label>Email addresses   Optional</label>
            <div className="usEmails">
              {members.map((v) => (
                <button
                  type="button"
                  key={v}
                  aria-label={"Remove " + v}
                  onClick={() => list(members.filter((x) => x !== v))}
                >
                  {v} ×
                </button>
              ))}
              <input
                ref={field}
                value={email}
                placeholder={
                  members.length ? "Add another" : "name@company.com"
                }
                onChange={(e) => {
                  write(e.target.value);
                  fail("");
                }}
                onKeyDown={(e) => {
                  if (e.key === "," || (e.key === "Enter" && email)) {
                    e.preventDefault();
                    add();
                  }
                  if (e.key === "Backspace" && !email)
                    list(members.slice(0, -1));
                }}
              />
            </div>
            {error && <small className="usError">{error}</small>}
            <small>Press Enter or comma to add</small>
          </>
        )}
        {step === 2 && (
          <div role="radiogroup" aria-label="Plan">
            {plans.map(([s, price, desc], j) => (
              <button
                type="button"
                key={s}
                role="radio"
                aria-checked={plan === j}
                tabIndex={plan === j ? 0 : -1}
                ref={(n) => (options.current[j] = n)}
                onClick={() => pick(j)}
                onKeyDown={(e) => {
                  if (e.key.startsWith("Arrow")) {
                    e.preventDefault();
                    const dest = (j + (/Right|Down/.test(e.key) ? 1 : 2)) % 3;
                    pick(dest);
                    options.current[dest].focus();
                  }
                }}
              >
                <b>{s}</b>
                {j === 1 && <em>Popular</em>}
                <span>{price}</span>
                <small>{desc}</small>
              </button>
            ))}
          </div>
        )}
        {step === 3 &&
          [
            ["Workspace", name, "affect.app/" + url],
            [
              "Teammates",
              members.length + " invite" + (members.length === 1 ? "" : "s"),
              members.join(", "),
            ],
            ["Plan", plans[plan].slice(0, 2).join(" · "), ""],
          ].map(([s, v, d], j) => (
            <section key={s}>
              {s}
              <div>
                <b>{v}</b>
                <small>{d}</small>
              </div>
              <button
                type="button"
                aria-label={"Edit " + s.toLowerCase()}
                onClick={() => {
                  review(true);
                  navigate(j);
                }}
              >
                Edit
              </button>
            </section>
          ))}
        <footer>
          {step > 0 && !editing && (
            <button type="button" onClick={() => navigate(step - 1)}>
              Back
            </button>
          )}
          <button type="submit">
            {step === 3
              ? "Create workspace"
              : editing
                ? "Back to review"
                : "Continue"}
          </button>
        </footer>
        <span aria-live="polite" className="proHidden">
          {error || "Step " + (step + 1) + " of 4: " + steps[step]}
        </span>
      </form>
    </div>
  );
}
export function UsageDemos({ i }) {
  return i === 157 ? <UsageChart /> : <Wizard />;
}
