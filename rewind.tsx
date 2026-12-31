import React, { useState, useRef, useEffect, useLayoutEffect } from "react";
function useElapsed(enabled = true, cycle = Infinity, interval = 80) {
  const [time, set] = useState(0);
  useEffect(() => {
    if (!enabled) return;
    let last = performance.now();
    const id = setInterval(() => {
      const now = performance.now(),
        delta = now - last;
      last = now;
      set((t) => (t + delta) % cycle);
    }, interval);
    return () => clearInterval(id);
  }, [enabled, cycle, interval]);
  return [time, set] as const;
}
const tries = [
  {
    start: 0,
    end: 26,
    left: 20,
    color: "#008aff",
    parts: [
      [0, 6, "Read schema"],
      [6, 14, "Write migration"],
      [14, 20, "Run migration"],
      [20, 26, "Drop old table"],
    ],
    result: "12 tests fail",
    checkpoint: "",
  },
  {
    start: 14,
    end: 30,
    left: 297.02,
    color: "#a03fee",
    parts: [
      [14, 21, "Add backfill"],
      [21, 26, "Run migration"],
      [26, 30, "Run tests"],
    ],
    result: "Timeout",
    checkpoint: "Migration written",
  },
  {
    start: 21,
    end: 33,
    left: 428.53,
    color: "#00ae99",
    parts: [
      [21, 27, "Batch the backfill"],
      [27, 33, "Run tests"],
    ],
    result: "Tests pass",
    checkpoint: "Backfill added",
  },
];
function Rewind() {
  const [paused, toggle] = useState(false),
    [ms] = useElapsed(!paused, 17700, 40),
    [focus, emphasize] = useState(-1);
  const index = ms < 6500 ? 0 : ms < 11000 ? 1 : 2,
    now = tries[index],
    time = (ms - [0, 6500, 11000][index]) / 200,
    back = time >= now.end - now.start && index < 2,
    passed = ms >= 13400,
    sec = back
      ? Math.max(
          tries[index + 1].start,
          now.end - (time - now.end + now.start) * 3,
        )
      : Math.min(now.end, now.start + time),
    cp = tries[index + 1]?.checkpoint;
  const cost = [
    Math.round(14 + (Math.min(26, ms / 200) * 35) / 26),
    Math.round(33 + (Math.min(16, (ms - 6500) / 200) * 33) / 16),
    Math.round(42 + (Math.min(12, (ms - 11000) / 200) * 21) / 12),
  ];
  return (
    <div
      className="rvDemo rdRewind"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          emphasize(-1);
        }
      }}
    >
      <div className="rvBox">
        <header>
          ⟲ <b>Migrate billing to Stripe v2</b>
          <span>
            {passed
              ? "● Passed after 2 rewinds"
              : back
                ? "↶ Rewinding to " + cp
                : "◌ Attempt " + (index + 1) + " at work"}
          </span>
          <time>0:{String(Math.floor(sec)).padStart(2, "0")} / 0:33</time>
          <button
            aria-label={paused ? "Play" : "Pause"}
            onClick={() => toggle(!paused)}
          >
            {paused ? "▶" : "⏸"}
          </button>
        </header>
        <div className="rdRewindTrack">
          {[0, 10, 20, 30].map((t) => (
            <small key={t} style={{ left: 20 + 18.78 * t }}>
              0:{t || "00"}
            </small>
          ))}
          {tries
            .slice(0, index + 1)
            .map(
              ({ start, end, left, parts, result, color, checkpoint }, j) => {
                let done = j < index || passed || back;
                return (
                  <div
                    className="rdLane"
                    key={j}
                    style={{
                      top: 32 + j * 52,
                      opacity: focus >= 0 && focus !== j ? 0.36 : 1,
                      "--tone": color,
                    }}
                  >
                    <button
                      style={{ marginLeft: left }}
                      onPointerEnter={() => emphasize(j)}
                      onPointerLeave={() => emphasize(-1)}
                      onFocus={() => emphasize(j)}
                      onBlur={() => emphasize(-1)}
                      aria-label={
                        "Attempt " +
                        (j + 1) +
                        (j ? ", from " + checkpoint : "") +
                        ", " +
                        (done
                          ? (j === 2 ? "passed: " : "failed: ") + result
                          : "running")
                      }
                    >
                      <i />
                      Attempt {j + 1}
                    </button>
                    {j > 0 && <u style={{ left: left - 14 }} />}
                    {parts.map(([a, b, title], k) =>
                      !done && sec < a ? null : (
                        <span
                          key={k}
                          className={
                            done && j < 2 && a >= tries[j + 1].start
                              ? "rdDiscard"
                              : ""
                          }
                          style={{
                            left: 21 + a * 18.78 + (a === start && j ? 26 : 0),
                            width: Math.max(
                              2,
                              (Math.min(b, done ? end : sec) - a) * 18.78 -
                                2 -
                                (a === start && j ? 26 : 0),
                            ),
                          }}
                        >
                          {title}
                        </span>
                      ),
                    )}
                    {done && (
                      <em
                        style={{
                          left: 28 + end * 18.78,
                          color: j === 2 ? "#009963" : "tomato",
                        }}
                      >
                        {j === 2 ? "✓ " : "× "}
                        {result}
                      </em>
                    )}
                  </div>
                );
              },
            )}
          {!passed && (
            <label style={{ left: 20 + 18.78 * sec }}>
              {back ? cp : "now"}
            </label>
          )}
        </div>
      </div>
      <div className="rdContext" role="group" aria-label="Context">
        <div>
          Context
          <span>
            {back ? "Rewind drops " + (index ? 24 : 16) + "k" : "200k window"}
          </span>
        </div>
        {tries.map(({ color }, j) => (
          <div
            key={j}
            style={{
              "--tone": color,
              opacity: index < j || (focus >= 0 && focus !== j) ? 0.4 : 1,
            }}
          >
            <i />
            Attempt {j + 1}
            <section>
              {j <= index && (
                <div style={{ width: cost[j] / 2 + "%", background: color }}>
                  {j < index && (
                    <div
                      style={{ width: ((j ? 24 : 16) * 100) / cost[j] + "%" }}
                    />
                  )}
                </div>
              )}
            </section>
            <b>{j > index ? "–" : cost[j] + "k"}</b>
          </div>
        ))}
      </div>
    </div>
  );
}
const hypotheses = [
  [
    "Checkout tests failing",
    238,
    0,
    "tests/checkout.test.ts",
    "",
    "5 hypotheses to check.",
  ],
  [
    "Coupon ignored",
    86.5,
    128,
    "app/checkout/coupon.ts",
    "app/cart/total.ts",
    "The coupon is sent as an amount and the cart drops the discount.",
  ],
  [
    "Sent as amount",
    0,
    256,
    "app/checkout/coupon.ts",
    "",
    "The coupon goes out as 20 – Stripe reads that as $20 off, not 20 %.",
  ],
  [
    "Cart drops it",
    173,
    256,
    "app/cart/total.ts",
    "app/cart/use-cart.ts",
    "The cart recomputes its total after the coupon, so the discount is dropped.",
  ],
  [
    "Stripe errors",
    346,
    128,
    "logs/stripe.log",
    "",
    "The Stripe requests succeeded.",
  ],
  [
    "Stale fixtures",
    519,
    128,
    "fixtures/prices.json",
    "",
    "The fixture matches the current price.",
  ],
] as const;
function Investigation() {
  const [ms, restart] = useElapsed(true, Infinity, 150),
    [pin, choose] = useState(-1),
    [cursor, move] = useState(0),
    [fixed, fix] = useState(false);
  const refs = useRef([]),
    found = ms >= 12900,
    ruled = Number(ms >= 3900) + Number(ms >= 6900);
  const status = [
    "Failed",
    found ? "Confirmed" : ms >= 7700 ? "Checking" : "Not checked",
    ms >= 10500 ? "Root cause" : ms >= 9000 ? "Checking" : "Not checked",
    found ? "Root cause" : ms >= 11400 ? "Checking" : "Not checked",
    ruled ? "Ruled out" : ms >= 2500 ? "Checking" : "Not checked",
    ruled === 2 ? "Ruled out" : ms >= 5200 ? "Checking" : "Not checked",
  ];
  const selected =
    pin >= 0
      ? pin
      : found
        ? 2
        : status.indexOf("Checking") > 0
          ? status.indexOf("Checking")
          : 0;
  const stamp = ["", "3:37", "3:25", "3:37", "2:57", "3:09"];
  const suffix = (j) =>
    ["Confirmed", "Root cause", "Ruled out"].includes(status[j])
      ? " · " + stamp[j]
      : "";
  function key(e, j) {
    const row = [[0], [1, 4, 5], [2, 3]].find((r) => r.includes(j)),
      n = row.indexOf(j);
    const dest = {
      ArrowDown: j === 0 ? 1 : j === 1 ? 2 : j,
      ArrowUp: j === 2 || j === 3 ? 1 : 0,
      ArrowRight: row[n + 1] ?? j,
      ArrowLeft: row[n - 1] ?? j,
      Home: 0,
      End: 5,
    }[e.key];
    if (e.key === "Escape") {
      e.stopPropagation();
      choose(-1);
    }
    if (dest != null) {
      e.preventDefault();
      refs.current[dest].focus();
    }
  }
  const file = (s) => (
    <span className="rdFile" key={s}>
      ▧  {s}
    </span>
  );
  const icon = (j) => (
    <i
      style={{
        color: ["#999", "#5858ff", "#5858ff", "currentColor", "#888", "#0bb"][
          j
        ],
      }}
    >
      {["⊡", "S", "S", "◉", "S", "⛁"][j]}
    </i>
  );
  const [title, , , path, other, description] = hypotheses[selected];
  return (
    <div className="rvDemo rdWhy">
      <header>
        ♟  <b>Root cause</b>
        <span />
        {!found && <em>◌ Investigating</em>}5 hypotheses · {ruled} ruled out
      </header>
      <div role="tree" aria-label="Why Checkout tests failing">
        <svg
          style={{ position: "absolute", left: 0, top: 0 }}
          width="680"
          height="340"
          fill="none"
          strokeWidth="1.4"
        >
          <path
            stroke="#aaa6"
            d="M340 84V103Q340 111 348 111H591Q599 111 599 119V128 M418 111Q426 111 426 119V128"
          />
          <path
            stroke={found ? "#86bdff" : "#aaa6"}
            d="M340 84V103Q340 111 332 111H175Q167 111 167 119V128 M167 212V239H88Q80 239 80 247V256M167 239H245Q253 239 253 247V256"
          />
        </svg>
        <label>OR</label>
        <label>AND</label>
        {hypotheses.map(([name, left, top, filename, extra], j) => (
          <button
            ref={(n) => (refs.current[j] = n)}
            role="treeitem"
            tabIndex={j === cursor ? 0 : -1}
            aria-level={top / 128 + 1}
            aria-selected={selected === j}
            aria-label={
              name +
              ", " +
              status[j].toLowerCase() +
              (j === 1
                ? ", all of 2 below"
                : !j && found
                  ? ", root cause found"
                  : "")
            }
            key={j}
            onFocus={() => move(j)}
            onClick={() => choose(pin === j ? -1 : j)}
            onKeyDown={(e) => key(e, j)}
            className="rvBox"
            style={{
              left,
              top,
              width: j ? 161 : 204,
              opacity: status[j] === "Ruled out" ? 0.56 : 1,
            }}
          >
            <b>
              {icon(j)}
              {name}
            </b>
            <div>
              {file(filename.split("/").pop())}
              {extra && " +1"}
            </div>
            <div>
              {!j || status[j] === "Root cause" ? (
                <mark>{status[j]}</mark>
              ) : (
                "○  " + status[j] + suffix(j)
              )}
              {!j && "  " + (fixed ? "Fix pushed – re-running" : "4 of 12")}
            </div>
          </button>
        ))}
      </div>
      <section className="rvBox">
        <div>
          {icon(selected)}
          <b>{title}</b>
          <span />
          {selected ? status[selected] + suffix(selected) : ""}
        </div>
        <p>
          {status[selected] === "Not checked"
            ? "Not checked yet."
            : status[selected] === "Checking"
              ? "Checking this now…"
              : description}
        </p>
        {file(path)} {other && file(other)}
        {status[selected] === "Root cause" && (
          <>
            <small>
              {selected === 2 ? "DIFF  " + path : "LOG  checkout.test.ts"}
            </small>
            <pre>
              {selected === 2
                ? "- discounts: [{ coupon: code, amount_off: value }]\n+ discounts: [{ coupon: code, percent_off: value }]"
                : "applyCoupon(LAUNCH20)   total 199.00 → 159.20\nupdateCart()            total 159.20 → 199.00\n✕ expected 159.20, received 199.00"}
            </pre>
            <footer>
              <button
                onClick={() => {
                  restart(0);
                  fix(false);
                }}
              >
                Retry from here
              </button>
              <button onClick={() => fix(true)}>Fix it</button>
            </footer>
          </>
        )}
      </section>
    </div>
  );
}
export function RewindDemos({ i }) {
  return i === 147 ? <Rewind /> : i === 148 ? <Investigation /> : <Trip />;
}
const permissionNames = ["Ask first", "Auto-edit", "Full access"];
const tripStart =
  "Plan four days in Lisbon in March – good food, one day trip, nothing too touristy.";
const packing = "Add a packing list for March weather";
const dayOne =
  "Day 1 – Alfama and Graça. Start at the Miradouro da Senhora do Monte before the crowds, then walk down through Graça to a late lunch at a tasca near the Feira da Ladra.";
const three =
  "Three days it is – the market moves to Day 1's afternoon.\n\nDay 2 – Day trip to Setúbal. Grilled cuttlefish by the harbour, a boat out to the dolphins in the Sado estuary, the train back in time for dinner.\n\nDay 3 – Marvila and the river. Breweries in old warehouses, the tile museum on the way, and sunset at Cais do Sodré.";
const fullTrip =
  dayOne +
  "\n\nDay 2 – Campo de Ourique and the market. Coffee and a pastel at the old bakery on Rua Saraiva de Carvalho, then lunch at the market stalls and a slow afternoon in Estrela park.\n\nDay 3 – Day trip to Setúbal. Grilled cuttlefish by the harbour, a boat out to see the dolphins in the Sado estuary, back by train for dinner.\n\nDay 4 – Marvila and the river. Breweries in old warehouses, the tile museum on the way, and sunset at Cais do Sodré.";
const weather =
  "March in Lisbon is mild but changeable – around 17 °C by day, cooler and windy by the river at night.\n\n· A light rain jacket and a warm layer for the evenings\n· Shoes with grip – the calçada gets slippery when it's wet\n· A small day bag for the Setúbal trip, sunglasses and sunscreen";
function Trip() {
  const [prompt, ask] = useState(tripStart),
    [auto, play] = useState(true),
    [stopped, stop] = useState(false),
    [queue, enqueue] = useState([packing]),
    [text, write] = useState(""),
    [mode, change] = useState(1),
    [permission, set] = useState(0),
    [open, menu] = useState(false),
    [notes, note] = useState([]);
  const input = useRef(null),
    list = useRef(null),
    trigger = useRef(null),
    options = useRef([]),
    modes = useRef([]);
  const [ms, seek] = useElapsed(!stopped && !!prompt, Infinity, 90);
  const output =
    prompt === packing
      ? weather
      : prompt === tripStart
        ? fullTrip
        : "Noted – " + prompt.toLowerCase() + ". " + three;
  const words = output.split(" "),
    count = Math.max(0, Math.ceil((ms - 940) / 55)),
    done = count >= words.length,
    running = !!prompt && !stopped && !done;
  const state = stopped
    ? "Stopped"
    : done
      ? "Done"
      : count
        ? "Writing"
        : "Thinking";
  const filled = !!text.trim(),
    permissionName = permissionNames[permission];
  const begin = (q) => {
    seek(0);
    ask(q);
    stop(false);
    note([]);
  };
  useEffect(() => {
    if (!auto || stopped) return;
    if (prompt === tripStart && ms >= 2900 && !notes.length)
      note([
        { offset: dayOne.split(" ").length, message: "Keep it to three days" },
      ]);
    if (done && ms > words.length * 55 + 1450 && queue.length) {
      begin(queue[0]);
      enqueue(queue.slice(1));
    }
  }, [ms]);
  useEffect(() => {
    if (open) options.current[permission]?.focus();
  }, [open]);
  useLayoutEffect(() => {
    if (list.current) list.current.scrollTop = list.current.scrollHeight;
  }, [count]);
  const dismiss = () => {
    menu(false);
    trigger.current?.focus();
  };
  function send(later = false) {
    if (!filled) return;
    const message = text.trim();
    if (later && running) enqueue((q) => [...q, message]);
    else if (running) note((n) => [...n, { message, offset: count }]);
    else begin(message);
    write("");
    input.current?.focus();
  }
  const block = (q: string) => <div className="rdBubble">{q}</div>;
  const percent = Math.min(
    97,
    34 + Math.floor(Math.min(words.length, count) / 5),
  );
  return (
    <div
      className="rvBox rvDemo rdTrip"
      onPointerDown={() => play(false)}
      onKeyDown={(e) => {
        play(false);
        if (e.key === "Escape") {
          e.stopPropagation();
          if (open) dismiss();
          else if (running) stop(true);
        }
      }}
    >
      <div role="region" aria-label="Conversation">
        <div ref={list} className="rdChat">
          {prompt ? (
            <>
              {block(prompt)}
              <div className="rdAnswer">
                <b>
                  <i />
                  Trip planner {" "}
                  <small>
                    {state}
                    {notes.length && running ? " · steered" : ""}
                  </small>
                </b>
                {words
                  .slice(0, Math.min(count, notes[0]?.offset ?? Infinity))
                  .join(" ")}
                {notes.map(({ offset, message }, j) => (
                  <React.Fragment key={j}>
                    {block(message)}
                    {message === "Keep it to three days"
                      ? three
                          .split(" ")
                          .slice(0, count - offset)
                          .join(" ")
                      : "Noted – " +
                        message.toLowerCase() +
                        ". " +
                        words
                          .slice(offset, notes[j + 1]?.offset ?? count)
                          .join(" ")}
                  </React.Fragment>
                ))}
                {count > 0 && running && <span className="rdCaret" />}
              </div>
            </>
          ) : (
            <p>
              Ask the trip planner anything – steer it or stop it while it
              works.
            </p>
          )}
        </div>
        {prompt && (
          <footer>
            {running ? (
              <>
                <kbd>Esc</kbd> to stop
              </>
            ) : (
              <>
                {stopped
                  ? "Stopped at " + count + " words"
                  : "Done in 0:0" + Math.round(words.length * 0.055 + 0.94)}
                {stopped && <button onClick={() => stop(false)}>Resume</button>}
                <button onClick={() => begin(prompt)}>Retry</button>
                {stopped && <button onClick={() => begin("")}>Dismiss</button>}
              </>
            )}
          </footer>
        )}
      </div>
      <div className="rdComposer">
        {queue.map((q, j) => (
          <div className="rdQueued" key={j}>
            ☰ <span>{q}</span>
            <small>{j ? "#" + (j + 1) : "Next"}</small>
            <button
              onClick={() => enqueue(queue.filter((_, k) => k !== j))}
              aria-label={"Remove “" + q + "” from the queue"}
            >
              ×
            </button>
          </div>
        ))}
        <section className="rvBox">
          <textarea
            ref={input}
            aria-label={running ? "Steer or queue a message" : "Message"}
            value={text}
            placeholder={
              running
                ? "Steer the agent or queue a message…"
                : "Message the trip planner…"
            }
            onChange={(e) => write(e.target.value)}
            onKeyDown={(e) => {
              if (
                e.key === "Enter" &&
                !e.shiftKey &&
                !e.nativeEvent.isComposing
              ) {
                e.preventDefault();
                send(e.altKey);
              }
            }}
          />
          <div className="rdActions">
            <div role="radiogroup" aria-label="Mode">
              {["Chat", "Act"].map((s, j) => (
                <button
                  role="radio"
                  ref={(n) => (modes.current[j] = n)}
                  aria-checked={mode === j}
                  tabIndex={mode === j ? 0 : -1}
                  key={j}
                  onClick={() => change(j)}
                  onKeyDown={(e) => {
                    if (e.key.startsWith("Arrow")) {
                      e.preventDefault();
                      change(1 - j);
                      modes.current[1 - j].focus();
                    }
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
            <div
              style={{ position: "relative" }}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) menu(false);
              }}
            >
              <button
                className="rdPermit"
                disabled={mode === 0}
                ref={trigger}
                aria-label={"Permissions: " + permissionName}
                aria-expanded={open}
                aria-haspopup="menu"
                onClick={() => menu(!open)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") menu(true);
                }}
              >
                ⬡  {permissionName}  ﹀
              </button>
              {open && (
                <div role="menu" className="rvBox">
                  {permissionNames.map((n, j) => (
                    <button
                      key={j}
                      role="menuitemradio"
                      aria-checked={j === permission}
                      ref={(r) => (options.current[j] = r)}
                      onClick={() => {
                        set(j);
                        dismiss();
                      }}
                      onKeyDown={(e) => {
                        const dest = {
                          ArrowDown: (j + 1) % 3,
                          ArrowUp: (j + 2) % 3,
                          Home: 0,
                          End: 2,
                        }[e.key];
                        if (dest != null) {
                          e.preventDefault();
                          options.current[dest].focus();
                        }
                      }}
                    >
                      <span aria-hidden="true">{["⬡", "☑", "ϟ"][j]}</span>
                      <div>
                        {n}
                        <small>
                          {
                            [
                              "Asks before every change",
                              "Edits files, asks for the rest",
                              "Runs commands without asking",
                            ][j]
                          }
                        </small>
                      </div>
                      <span aria-hidden="true">
                        {permission === j ? "✓" : ""}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            <span style={{ flex: 1 }} />
            {running && filled ? (
              <>
                <button onClick={() => send(true)}>Queue</button>
                <button className="rdBlack" onClick={() => send()}>
                  Steer
                </button>
              </>
            ) : (
              <>
                <small>◔  {percent}%  </small>
                <button
                  key={running ? "stop" : "send"}
                  className="rdBlack"
                  aria-label={running ? "Stop the run (Esc)" : "Send (Enter)"}
                  disabled={!running && !filled}
                  onClick={() => (running ? stop(true) : send())}
                >
                  {running ? "■" : "↑"}
                </button>
              </>
            )}
          </div>
        </section>
      </div>
      <span role="status" className="rdHidden">
        {prompt ? "Trip planner: " + state : ""}
        {queue.length ? ", " + queue.length + " queued" : ""}
      </span>
    </div>
  );
}
