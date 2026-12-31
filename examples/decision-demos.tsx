import React, { useEffect, useState, useRef } from "react";
import { portrait } from "../data";
const requests = [
  [
    "Charged twice for my plan",
    "Hi, I see two charges of $38 on my card from this morning. Can you refund one of them?",
    ["Amount $38", "Plan Pro", "Refunds 0"],
    [94, 4, 2],
  ],
  [
    "Export to CSV is broken",
    "Since yesterday the CSV export only downloads an empty file. Happens in Chrome and Safari.",
    ["Plan Team", "Seats 12"],
    [2, 7, 91],
  ],
  [
    "Not sure the yearly plan is for me",
    "I upgraded last week but I'm not using it much. Could I switch back or get something back?",
    ["Amount $240", "Plan Yearly"],
    [62, 33, 5],
  ],
  [
    "How do I add a teammate?",
    "Where do I invite someone from my team? I can't find it in the settings.",
    ["Plan Team", "Seats 4"],
    [1, 97, 2],
  ],
  [
    "Refund for the unused add-on",
    "I bought the analytics add-on by mistake and never used it – $120. Please refund it.",
    ["Amount $120", "Plan Pro", "Refunds 0"],
    [93, 5, 2],
  ],
  [
    "Invoice shows the wrong company name",
    "Our invoice for November still has our old name on it. Can you send a corrected one?",
    ["Plan Team"],
    [4, 88, 8],
  ],
] as const;
const destinations = ["Refund", "Reply", "Bug report", "Human review"],
  channels = ["Stripe", "Help center", "Linear", "Support team"];
const pipe = [
  [
    ["Amount and plan", "$38 · Pro", "0.42"],
    ["Charged twice?", "true", "0.31", "0.97"],
    ["In refund policy?", "true", "0.38", "0.92"],
    ["Where to send it?", "refund", "0.29", "0.94"],
    ["Refund $38", "Refunded", "Stripe"],
  ],
  [
    ["Feature and plan", "export · Team", "0.44"],
    ["Export empty?", "true", "0.33", "0.91"],
    ["Is it a bug?", "true", "0.36", "0.89"],
    ["Where to send it?", "bug", "0.30", "0.93"],
    ["Bug report", "Filed ENG-2291", "Linear"],
  ],
  [
    ["Amount and plan", "Not in input", "0.40"],
    ["Wants money back?", "true", "0.32", "0.71"],
    ["In refund policy?", "unknown", "0.41", "0.48"],
    ["Where to send it?", "review", "0.30", "0.52"],
    ["Human review", "Waiting for a person", "Support team"],
  ],
];
function Stamp({ name, sub, n = 0 }) {
  return (
    <div className="ddStamp">
      <i data-icon={n} />
      <div>
        {name}
        <small>{sub}</small>
      </div>
    </div>
  );
}
export function Triage({ pipeline = false }) {
  const [pause, P] = useState(false),
    [index, I] = useState(0),
    [progress, T] = useState(0),
    [level, S] = useState(85),
    [detail, D] = useState(-1),
    [runs, R] = useState([]);
  const [title, description, meta, ratings] = requests[index],
    order = [0, 1, 2].sort((a, b) => ratings[b] - ratings[a]),
    best = order[0],
    review = ratings[best] < level || index === 4,
    route = review ? 3 : best,
    size = pipeline ? 3 : 6,
    page = pipeline ? "run" : "event",
    data = pipe[index],
    finish = pipeline ? 7 : 5;
  useEffect(() => {
    if (pause || detail >= 0) return;
    const timer = setTimeout(
      () => {
        if (progress >= finish) {
          I((index + 1) % size);
          T(0);
        } else {
          T(progress + 1);
          if (!pipeline && progress === 2) R([...runs, { route, title }]);
        }
      },
      progress === 0
        ? pipeline
          ? 1250
          : 1300
        : progress >= finish
          ? pipeline
            ? 1900
            : 1450
          : pipeline
            ? 1160
            : 880,
    );
    return () => clearTimeout(timer);
  }, [pause, progress, index, detail]);
  function skip(by) {
    I((index + size + by) % size);
    P(true);
    T(finish);
    D(-1);
  }
  function toggle(j) {
    D(detail === j ? -1 : j);
  }
  const ch = index % 2 ? "Gmail" : "Intercom";
  return (
    <div
      className={"dd " + (pipeline ? "ddPipeline" : "ddLoop")}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          D(-1);
          e.stopPropagation();
        }
      }}
    >
      <svg
        width="774"
        height="432"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        fill="none"
        stroke="#9dcfff"
      >
        {(pipeline
          ? [
              "M204 105H284",
              "M488 105H568",
              "M670 180V201Q670 216 655 216H117Q102 216 102 231V252",
              "M204 327H284",
              "M488 327H568",
            ]
          : [
              "M253 198Q271 198 271 182V102Q271 86 289 86",
              "M415 172V200",
              "M542 298Q560 298 560 282V118Q560 102 578 102",
              "M560 164H578",
              "M560 226H578",
              "M542 298H578",
              "M675 320V410Q675 422 663 422H138Q126 422 126 410V294",
            ]
        ).map((d, i) => (
          <path
            key={d}
            d={d}
            strokeDasharray={i === 6 ? "4 4" : undefined}
            stroke={i === progress ? "#259bff" : undefined}
          />
        ))}
      </svg>
      {!pipeline && <small className="ddLearn">Learn</small>}
      <div className="ddRequest ddBox">
        <Stamp name={ch} sub="Input" n={index % 2 ? 1 : 0} />
        <button
          className="ddPause"
          aria-label={pause ? "Play" : "Pause"}
          onClick={() => P(!pause)}
        >
          {pause ? "▶" : "Ⅱ"}
        </button>
        <article key={title}>
          <b>{title}</b>
          <div>{description}</div>
          {!pipeline && meta.map((t) => <span key={t}>{t}</span>)}
        </article>
        <div className="ddSkip" data-visible={pause}>
          <button aria-label={"Previous " + page} onClick={() => skip(-1)}>
            ‹
          </button>
          {index + 1} / {size}
          <button aria-label={"Next " + page} onClick={() => skip(1)}>
            ›
          </button>
        </div>
      </div>
      {!pipeline ? (
        <>
          <button
            className="ddBox ddTri"
            aria-label="Ticket triage – details"
            aria-expanded={detail === 0}
            onClick={() => toggle(0)}
          >
            <Stamp name="Ticket triage" sub="Claude Haiku 5.5" n={2} />
            <small>Typed output</small>
            <section>
              Choice　{progress ? destinations[best] : "Deciding…"}{" "}
              <span>{progress ? (ratings[best] / 100).toFixed(2) : "–"}</span>
            </section>
            {order.map((i) => (
              <div className="ddProb" key={i}>
                {destinations[i]}
                <i
                  style={{
                    backgroundSize: (progress ? ratings[i] : 0) + "% 100%",
                  }}
                />
                {progress > 0 && (ratings[i] / 100).toFixed(2)}
              </div>
            ))}
            {detail === 0 && (
              <aside>
                Output　refund | reply | bug
                <br />
                Latency　380 ms
                <br />
                Version　v14 · Nov 28
              </aside>
            )}
          </button>
          <div className="ddBox ddRules">
            <Stamp name="Rules" sub="Code, before anything happens" n={3} />
            <section>
              <div>
                <b>IF</b> score ≥{" "}
                <div role="group" aria-label="Acts alone above">
                  <button
                    aria-label="Lower the threshold"
                    onClick={() => S(Math.max(0, level - 5))}
                  >
                    ‹
                  </button>
                  {(level / 100).toFixed(2)}
                  <button
                    aria-label="Raise the threshold"
                    onClick={() => S(Math.min(100, level + 5))}
                  >
                    ›
                  </button>
                </div>
              </div>
              <div>
                <b>AND</b> amount ≤ 50
              </div>
              <div>
                <b>AND</b> refunds &lt; 2
              </div>
              <div>
                <b>THEN</b> Act alone　<b>ELSE</b> Ask a person
              </div>
            </section>
          </div>
          {destinations.map((s, i) => (
            <button
              className="ddBox ddDest"
              key={s}
              style={{ top: [76, 138, 200, 268][i] }}
              aria-label={s + " – last decision"}
              aria-expanded={detail === i + 1}
              onClick={() => toggle(i + 1)}
              data-live={progress >= 3 && route === i}
            >
              <Stamp name={s} sub={channels[i]} n={4 + i} />
              <span>
                {[41, 128, 17, 23][i] +
                  runs.filter((r) => r.route === i).length}
              </span>
              {detail === i + 1 && (
                <aside>
                  {runs.filter((r) => r.route === i).at(-1)?.title ||
                    "Nothing went here yet"}
                </aside>
              )}
            </button>
          ))}
        </>
      ) : (
        data.map(([ask, answer, duration, score], j) => {
          let name = ["Extract", "Check", "Infer", "Route", ask][j],
            subtitle = [
              "Extraction",
              "Fact check",
              "Inference",
              "Decision",
              duration,
            ][j],
            ready = progress > j;
          return (
            <button
              key={j}
              style={{ left: ((j + 1) % 3) * 284, top: j < 2 ? 30 : 252 }}
              aria-expanded={detail === j}
              aria-label={name + " – details"}
              className="ddBox ddStep"
              data-ready={ready}
              onClick={() => toggle(j)}
            >
              <Stamp name={name} sub={subtitle} n={j + 2} />
              <section>
                <div>
                  {j < 4 ? "Asks" : "Result"}
                  <span>{j < 4 ? ask : ready && answer}</span>
                </div>
                <div>
                  {j < 4 ? "Answer" : "Calls"}
                  <span>
                    {ready && (j < 4 ? answer : "4 model calls")}{" "}
                    {ready && score}
                  </span>
                </div>
              </section>
              <small>
                {ready
                  ? j < 4
                    ? duration + " ms　$0.0000" + [2, 1, 2, 1][j]
                    : (index ? "1.43" : "1.40") + " ms total　$0.00006"
                  : "–"}
              </small>
              {detail === j && (
                <aside role="region" aria-label={name + " – in and out"}>
                  Got　{j ? data[j - 1][1] : "text"}
                  <br />
                  Hands on　{answer}
                </aside>
              )}
            </button>
          );
        })
      )}
    </div>
  );
}
const customers = [
  ["Lena Hoffmann", "Intercom", "4821", 240, "Gold", "Damaged", 12, 3],
  ["Noah Bennett", "Gmail", "4790", 820, "Silver", "Lost", 5, 1],
  ["Sofia Marín", "Intercom", "4655", 120, "Basic", "Changed mind", 20, 5],
  ["Theo Laurent", "Slack", "4702", 300, "Silver", "Wrong size", 9, 7],
] as const;
const rules = [
  ["> 500", "–", "–", "–", "Review", "#refunds"],
  ["≤ 50", "–", "–", "≤ 30", "Approve", "Refund"],
  ["[50..500]", "Gold Platinum", "–", "≤ 60", "Approve", "Refund"],
  ["–", "–", "Damaged Lost", "≤ 30", "Approve", "Refund"],
  ["–", "–", "Changed mind", "> 14", "Reject", "Reply"],
  ["–", "–", "–", "> 60", "Reject", "Reply"],
  ["–", "–", "–", "–", "Review", "Ticket"],
];
export function RefundRules() {
  const [user, U] = useState(0),
    [step, S] = useState(0),
    [key, K] = useState(0);
  const [name, source, id, amount, tier, reason, days, winner] =
      customers[user],
    complete = step >= winner;
  useEffect(() => {
    const tid = setTimeout(
      () => {
        if (complete) {
          S(0);
          U((user + 1) % 4);
        } else S(step + 1);
      },
      complete ? [3070, 3670, 3320, 3520][user] : 478,
    );
    return () => clearTimeout(tid);
  }, [user, key, step]);
  return (
    <div
      className="dd ddRefund"
      onKeyDown={(e) => {
        if (e.key === "Escape") e.stopPropagation();
      }}
    >
      <header>
        Refund approval <small>v3</small>
        <span>7 rules</span>
        <small>F　First</small>
      </header>
      <article>
        <img src={portrait(user % 3)} alt="" width={32} height={32} />
        <div>
          {name}
          <small>
            {source}　Order #{id}
          </small>
        </div>
        {["Amount", "Tier", "Reason", "Days"].map((s, j) => (
          <span key={s}>
            {s} <b>{["$" + amount, tier, reason, days + " days"][j]}</b>
          </span>
        ))}
      </article>
      <div role="table" aria-label="Refund approval">
        <div role="row">
          {[
            "F",
            "Amount",
            "Tier",
            "Reason",
            "Days",
            "Decision",
            "Next step",
          ].map((s, i) => (
            <div
              key={s}
              role="columnheader"
              aria-label={i === 0 ? "Hit policy First" : undefined}
            >
              {s}
              <small>
                {["", "number", "string", "string", "number", "", ""][i]}
              </small>
            </div>
          ))}
        </div>
        {rules.map((r, j) => (
          <div
            role="row"
            key={j}
            data-active={complete ? winner === j + 1 : step === j}
            data-checked={step > j && winner !== j + 1}
            aria-label={
              "Rule " +
              (j + 1) +
              (step > j
                ? winner === j + 1
                  ? ", matched"
                  : ", did not match"
                : "")
            }
          >
            {[String(j + 1), ...r].map((s, k) => (
              <div key={k} role="cell">
                {[2, 3, 5].includes(k) && s !== "–" ? (
                  <span data-name={s}>{s}</span>
                ) : (
                  s
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
      <footer>
        {complete
          ? "Rule " + winner + " → " + rules[winner - 1].slice(-2).join("　")
          : "Checking rule " + (step + 1) + " of 7…"}
        <span>Recent</span>
        {customers.map(([n], i) => (
          <button
            key={n}
            aria-label={"Check " + n + " again"}
            aria-pressed={user === i}
            onClick={() => {
              U(i);
              S(0);
              K(key + 1);
            }}
          >
            <img alt="" src={portrait(i % 3)} />
          </button>
        ))}
      </footer>
    </div>
  );
}
import { incidents } from "./incident-data";
export function DecisionTree() {
  const [rows, L] = useState([0, 1, 2]),
    [pos, P] = useState(0),
    [pick, S] = useState(-1),
    [notice, N] = useState(""),
    [approved, A] = useState(false),
    root = useRef(null),
    timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  const id = rows[pos],
    data = incidents[id];
  function deliver(text, custom = false) {
    if (approved) return;
    N(
      custom
        ? "Sent to the " +
            data[1].toLowerCase() +
            " / Got it – I’ll take it from here."
        : text + " – picked. " + data[1] + " goes ahead.",
    );
    A(true);
    timer.current = setTimeout(
      () => {
        L(rows.length === 1 ? [0, 1, 2] : rows.filter((i) => i !== id));
        A(false);
        P(0);
        S(-1);
      },
      custom ? 2150 : 1200,
    );
  }
  function choose(n) {
    if (n === 2) {
      deliver(data[22]);
      return;
    }
    S(n);
    if (n >= 0 && n < 2)
      N(data[n ? 15 : 6] + " – picked. Next: " + data[n ? 16 : 8]);
    if (n !== 3) root.current.focus({ preventScroll: true });
  }
  function control(e) {
    if (e.key === "Escape") {
      e.stopPropagation();
      if (pick === 3) choose(-1);
      return;
    }
    if (pick === 3) return;
    if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
      P((pos + rows.length + (e.key === "ArrowRight" ? 1 : -1)) % rows.length);
      S(-1);
      N("");
    } else if (/^[1-4]$/.test(e.key)) {
      let n = +e.key - 1;
      if ([0, 1].includes(pick) && n < 2)
        deliver(
          data[
            [
              [9, 12],
              [17, 19],
            ][pick][n]
          ],
        );
      else choose(n);
    } else return;
    e.stopPropagation();
    e.preventDefault();
  }
  return (
    <div className="dd ddTree" tabIndex={0} onKeyDown={control} ref={root}>
      <header>
        Decisions <small>{rows.length} waiting for you</small>
        <small>
          {pos + 1} of {rows.length}
        </small>
      </header>
      <section>
        <small>{data[0]}</small>
        <div>
          <Stamp name={data[1]} sub={data[2]} n={1} />
          <b>{data[3]}</b>
          <p>{data[4]}</p>
        </div>
      </section>
      <div role="group" aria-label="How should the agent go on?">
        <svg
          width="555"
          height="426"
          style={{ position: "absolute", left: -28 }}
          fill="none"
          stroke="#ddd"
        >
          <path d="M0 214H14V74H28M14 214V411H28M14 238H28M14 353H28M212 74H225V15H257M225 74V123H257M212 238H225V188H257M225 238V288H257M212 353H242" />
        </svg>
        {[6, 15, 22].map((k, j) => (
          <React.Fragment key={j}>
            <button
              tabIndex={pick === j ? -1 : 0}
              aria-label={data[k] + (!j ? " – the agent's pick" : "")}
              style={{ top: [48.5, 219.5, 334.5][j], height: j ? 36 : 52 }}
              data-hot={pick === j}
              onClick={() => choose(j)}
            >
              <kbd>{j + 1}</kbd>
              {data[k]}
              {!j && <small>{data[7]}</small>}
            </button>
            {j < 2 ? (
              <div
                role="group"
                aria-label={data[k + 1 + (j === 0 ? 1 : 0)]}
                style={{ left: 208, top: j ? 200 : 37, width: j ? 229 : 283 }}
              >
                <small>{data[j ? 16 : 8]}</small>
                {[0, 1].map((v) => {
                  let t = j ? (v ? 19 : 17) : v ? 12 : 9,
                    recommended = !v && !j;
                  return (
                    <button
                      key={v}
                      aria-label={
                        data[t] + (recommended ? " – the agent's pick" : "")
                      }
                      disabled={pick !== j}
                      style={{
                        top: 59 * v,
                        left: j ? 20 : 21,
                        width: [
                          [261, 227],
                          [165, 207],
                        ][j][v],
                      }}
                      onClick={() => deliver(data[t])}
                    >
                      {pick === j && <kbd>{v + 1}</kbd>}
                      {data[t]} {recommended && <em>Agent's pick</em>}
                      <small>
                        {!id && j && !v ? (
                          <mark
                            title="Skips 1,284 tests – the agent is unsure"
                            aria-label="Skips 1,284 tests – the agent is unsure"
                          >
                            {data[18]}
                          </mark>
                        ) : (
                          data[t + (recommended ? 2 : 1)]
                        )}
                      </small>
                    </button>
                  );
                })}
              </div>
            ) : (
              <article>
                {data[23]}
                <br />
                {data[24] !== "4" && data[24]}
              </article>
            )}
          </React.Fragment>
        ))}
        {pick === 3 ? (
          <textarea
            autoFocus
            aria-label={
              "Your own instruction for the " +
              data[1].toLowerCase() +
              " – Enter sends, Shift+Enter for a new line"
            }
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                if (e.currentTarget.value.trim())
                  deliver(e.currentTarget.value.trim(), true);
              }
            }}
          />
        ) : (
          <button className="ddOther" onClick={() => choose(3)}>
            <kbd>4</kbd> Other…
          </button>
        )}
      </div>
      <footer>
        {approved
          ? "Approved · running"
          : pick >= 0 && pick < 2
            ? "Then　1 – 2"
            : "Pick a branch　1 – 4　·　next　→"}
      </footer>
      <span className="ddLive" aria-live="polite">
        {notice}
      </span>
    </div>
  );
}
const references = [
  ["Billing for AI products", "stripe.com"],
  ["Premium requests in Copilot", "github.blog"],
  ["AI credits on every plan", "figma.com"],
  ["v0 moves to credits", "vercel.com"],
  ["Agentforce pricing", "salesforce.com"],
  ["Breeze agents and credits", "hubspot.com"],
  ["Notion AI in Business", "notion.com"],
  ["Agents in Linear", "linear.app"],
  ["10 pricing hacks for AI", "medium.com"],
  ["Fin's price per resolution", "intercom.com"],
  ["Agentic pricing report 2026", "gartner.com · PDF"],
  ["API pricing", "openai.com"],
  ["Claude pricing", "claude.com"],
  ["Gemini API pricing", "ai.google.dev"],
  ["Pricing AI agents like labor", "ycombinator.com"],
];
const report = [
  "Pricing models in use",
  "What the big platforms charge",
  "Paying per outcome",
  "Model costs and margins",
  "What to recommend",
];
export function Research() {
  const [stop, S] = useState(false),
    [time, T] = useState(0),
    [deep, D] = useState([]),
    [cursor, H] = useState(-1),
    list = useRef(null);
  useEffect(() => {
    if (stop) return;
    const id = setInterval(() => T((x) => (x + 1) % 36), 1000);
    return () => clearInterval(id);
  }, [stop]);
  const all =
      time < 2
        ? references.slice(0, 6)
        : references.filter((r, i) => time < 10 || i !== 8),
    done = Math.min(5, Math.floor((time + 5) / 7)),
    read = Math.min(all.length, 4 + Math.floor(time / 2)),
    words = [580, 0, 0, 0, 0].map((n, i) =>
      i === 0
        ? n
        : Math.min(
            [0, 520, 450, 470, 360][i],
            Math.max(0, time - (i - 1) * 6 - 3) * 100,
          ),
    );
  function move(n) {
    H(n);
    list.current.children[n]?.scrollIntoView({ block: "nearest" });
    if (document.activeElement !== list.current)
      list.current.children[n]?.focus({ preventScroll: true });
  }
  return (
    <div
      className="dd ddResearch"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          H(-1);
          e.stopPropagation();
        }
      }}
    >
      <header>
        Research agent <small>Claude Opus 5.5</small>
        <small>
          {stop
            ? "Stopped"
            : Math.floor((74 + time) / 60) +
              ":" +
              String((74 + time) % 60).padStart(2, "0")}
        </small>
        {!stop && (
          <button aria-label="Stop" onClick={() => S(true)}>
            Stop
          </button>
        )}
      </header>
      <div>
        <section>
          <small>Sources</small>
          <div
            role="listbox"
            aria-label="Sources"
            tabIndex={0}
            ref={list}
            onKeyDown={(e) => {
              let n = {
                ArrowDown: cursor + 1,
                ArrowUp: cursor - 1,
                End: all.length - 1,
                Home: 0,
              }[e.key];
              if (n != null) {
                e.preventDefault();
                e.stopPropagation();
                move((n + all.length) % all.length);
              }
            }}
          >
            {all.map(([name, url], i) => (
              <div
                key={name}
                role="option"
                tabIndex={-1}
                aria-selected={cursor === i}
                aria-label={
                  name + ", " + url + ", " + (i < read ? "read" : "queued")
                }
                data-read={i < read}
                onClick={(e) => {
                  e.currentTarget.focus();
                  move(i);
                }}
              >
                <i
                  style={{
                    background: [
                      "#665bff",
                      "#111",
                      "#e34d6e",
                      "#000",
                      "#2aafff",
                      "#f75928",
                    ][i % 6],
                  }}
                />
                {name}
                <small>{url}</small>
              </div>
            ))}
          </div>
        </section>
        <section>
          <small>Report</small>
          {report.map((s, i) => (
            <article key={s}>
              <span>{i + 1}</span>
              {s} {deep.includes(i) && <em>Deeper</em>}
              {words[i] > 0 && <small>{words[i]} words</small>}
              <div>
                {i < done
                  ? [
                      "Seats give way to included credits plus usage",
                      "Agents bundled into business plans, credits on top",
                      "Resolution pricing",
                      "Costs per request",
                      "Recommendations",
                    ][i]
                  : i === done
                    ? stop
                      ? ""
                      : "Writing…"
                    : "Waiting for sources"}
              </div>
              {!stop && i > done && (
                <button
                  aria-label={"Dig deeper into " + s}
                  onClick={(e) => {
                    D(
                      deep.includes(i)
                        ? deep.filter((k) => k !== i)
                        : [...deep, i],
                    );
                    list.current.focus({ preventScroll: true });
                  }}
                />
              )}
            </article>
          ))}
        </section>
      </div>
      <footer>
        Sources　{read} / {all.length}　　 Citations　
        {6 + Math.round((read - 4) * 1.5)}　　 Words　
        {words.reduce((a, b) => a + b).toLocaleString("en-US")}
        <span>{done}/5　sections</span>
      </footer>
      <span aria-live="polite" className="ddLive">
        {stop
          ? "Research stopped"
          : time < 2
            ? "Writing Pricing models in use"
            : "Reading " + all[Math.min(all.length - 1, read)][0]}
      </span>
    </div>
  );
}
const tasks = [
  ["Write release notes", 12],
  ["Fix flaky checkout test", 20],
  ["Summarize churn calls", 15],
  ["Update pricing page", 10],
  ["Clean up CRM duplicates", 18],
] as const;
const cards = [
  ["Researcher", "Opus 5.5", 8, 6],
  ["Writer", "Sonnet 5.5", 3, 0],
  ["Coder", "GPT-6 Sol", 6, 22],
  ["Ops", "Gemini 3.8 Flash", 1, 0],
] as const;
export function Delegate() {
  const [assigned, L] = useState([]),
    [auto, A] = useState(false),
    [picked, P] = useState(-1),
    [target, S] = useState(0),
    [message, M] = useState(""),
    [detail, D] = useState(""),
    [stamp] = useState(Date.now());
  const available = tasks.flatMap((_, i) => (assigned[i] == null ? [i] : []));
  function send(i, j) {
    if (i < 0 || !available.includes(i)) return;
    const a = [...assigned];
    a[i] = j;
    L(a);
    M(tasks[i][0] + " → " + cards[j][0]);
    P(-1);
  }
  useEffect(() => {
    if (!auto || !available.length) return;
    const i = available[0],
      t = setTimeout(() => send(i, [1, 3, 0, 1, 3][i]), 950);
    return () => clearTimeout(t);
  }, [auto, assigned]);
  const cost =
    (180 +
      tasks.reduce(
        (sum, t, i) =>
          sum + (assigned[i] == null ? 0 : t[1] * cards[assigned[i]][2]),
        0,
      )) /
    100;
  function queued(name: string, width?: number) {
    return (
      <button
        key={name}
        aria-expanded={name === detail}
        style={{ width }}
        onClick={() => D(detail === name ? "" : name)}
      >
        {name}
      </button>
    );
  }
  return (
    <div
      className="dd ddDelegate"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          P(-1);
          D("");
        }
      }}
    >
      <header>
        Delegate{" "}
        <small>
          {auto
            ? "New tasks go to whoever is free first"
            : "Drag a task onto an agent"}
        </small>
        <button role="switch" aria-checked={auto} onClick={() => A(!auto)}>
          Auto
          <i />
        </button>
      </header>
      <div className="ddPending">
        <small>Unassigned　{available.length}</small>
        {!available.length && <p>Everything is handed out</p>}
        {available.map((i) => (
          <button
            key={i}
            draggable
            onDragStart={(e) => {
              e.dataTransfer.setData("text/plain", String(i));
              P(i);
            }}
            onDragEnd={() => P(-1)}
            aria-label={tasks[i][0] + " ~" + tasks[i][1] + " min"}
            aria-pressed={picked === i}
            onKeyDown={(e) => {
              if (/^[1-4]$/.test(e.key)) {
                e.preventDefault();
                send(i, +e.key - 1);
                return;
              }
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                if (i === picked) send(i, target);
                else {
                  P(i);
                  S(0);
                  M(
                    "Picked up " +
                      tasks[i][0] +
                      ". Choose an agent with the arrow keys, Enter to hand it over.",
                  );
                }
              }
              const by = {
                ArrowDown: 1,
                ArrowRight: 1,
                ArrowLeft: -1,
                ArrowUp: -1,
              }[e.key];
              if (by && picked === i) {
                e.preventDefault();
                S((target + by + 4) % 4);
              }
            }}
          >
            {tasks[i][0]}
            <small>~{tasks[i][1]} min</small>
          </button>
        ))}
      </div>
      <section>
        <small>
          Agents <span>${cost.toFixed(2)} in queues</span>
        </small>
        {cards.map(([name, model, rate, base], j) => {
          const queue = tasks.filter((_, i) => assigned[i] === j),
            minutes = base + queue.reduce((m, t) => m + t[1], 0);
          return (
            <article
              key={name}
              data-active={picked >= 0 && target === j}
              onDragOver={(e) => {
                if (picked >= 0) {
                  e.preventDefault();
                  S(j);
                }
              }}
              onDrop={(e) => {
                e.preventDefault();
                send(picked, j);
              }}
            >
              <i />
              {name}
              <span>
                {minutes
                  ? "Busy until " +
                    new Date(stamp + minutes * 60000).toLocaleTimeString(
                      "en-GB",
                      { hour: "2-digit", minute: "2-digit" },
                    )
                  : "Free"}
              </span>
              <small>
                {model}　${(rate / 100).toFixed(2)}/min
              </small>
              {(base > 0 || queue.length > 0) && (
                <div>
                  {j === 0 && queued("Competitor scan", 132)}
                  {j === 2 && (
                    <>
                      {queued("Refactor auth", 114)}
                      {queued("Upgrade Stripe SDK", 169)}
                    </>
                  )}
                  {queue.map((t) => queued(t[0]))}
                </div>
              )}
            </article>
          );
        })}
      </section>
      <span className="ddLive" aria-live="polite">
        Drag onto an agent, or press Enter, choose with the arrow keys and press
        Enter again. Number keys hand it over at once. {message}
      </span>
    </div>
  );
}
const edits = [
  ["app/page.tsx", 6, 22, 0],
  ["components/landing-page.tsx", 14, 38, 0],
  ["components/hero.tsx", 30, 44, 0],
  ["components/pricing.tsx", 46, 6, 28],
  ["lib/brand.ts", 58, 16, 4],
  ["components/landing-page.tsx", 70, 12, 8],
  ["public/hero.png", 84, 0, 0],
  ["app/page.tsx", 98, 14, 10],
  ["components/hero.tsx", 118, 26, 6],
  ["components/pricing.tsx", 132, 20, 12],
  ["components/landing-page.tsx", 152, 24, 6],
  ["components/hero.test.tsx", 162, 58, 0],
  ["components/hero.tsx", 188, 6, 9],
  ["lib/brand.ts", 200, 4, 11],
  ["components/hero.test.tsx", 212, 28, 0],
] as const;
const elapsed = (n) =>
  Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0");
export function DiffChart() {
  const [tick, T] = useState(0),
    [hover, H] = useState(-1);
  useEffect(() => {
    if (hover !== -1) return;
    const id = setInterval(() => T((t) => (t + 1) % 194), 100);
    return () => clearInterval(id);
  }, [hover]);
  const now = Math.max(0, (tick - 6) * 1.8),
    visible = edits.filter((e) => e[1] <= now),
    files = [...new Set(visible.map((e) => e[0]))];
  const total = (i, j = visible.length, data = visible) =>
    data.slice(0, j).reduce((n, e) => n + e[i], 0);
  function point(j, i) {
    return [(edits[j][1] * 524) / 240, 156 - total(i, j + 1) * 0.39];
  }
  return (
    <div className="dd ddDiff">
      <header>
        <div>
          Frontend agent <small>· PR #214</small>
          <small>
            {now >= 226
              ? "Done · 15 edits in 3:46"
              : !visible.length
                ? "Waiting for the first edit…"
                : "Editing " + visible.at(-1)[0]}
          </small>
        </div>
        <span>+{total(2)}</span>
        <span>−{total(3)}</span>
        <small>across {files.length} files</small>
      </header>
      <div
        role="group"
        aria-label="Frontend agent – lines added and removed over time; use the arrow keys to step through the edits"
        tabIndex={0}
        onMouseMove={(e) => {
          const x = e.clientX - e.currentTarget.getBoundingClientRect().left;
          if (visible.length)
            H(
              visible.reduce(
                (best, t, j) =>
                  Math.abs(x - (t[1] * 524) / 240) <
                  Math.abs(x - (visible[best][1] * 524) / 240)
                    ? j
                    : best,
                0,
              ),
            );
        }}
        onMouseLeave={() => H(-1)}
        onBlur={() => H(-1)}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            H(-1);
            e.stopPropagation();
            return;
          }
          const n = {
            ArrowLeft: hover - 1,
            ArrowRight: hover + 1,
            Home: 0,
            End: visible.length - 1,
          }[e.key];
          if (n != null) {
            e.preventDefault();
            H(Math.min(visible.length - 1, Math.max(0, n)));
          }
        }}
      >
        <svg width="524" height="156" style={{ overflow: "visible" }}>
          {[0, 1, 2, 3, 4].map((n) => (
            <g key={n}>
              <text x={-10} y={4 + n * 39} textAnchor="end">
                {400 - n * 100}
              </text>
              <line
                x2={524}
                y1={n * 39}
                y2={n * 39}
                stroke="#8883"
                strokeDasharray={n === 4 ? undefined : "2 4"}
              />
              <text
                x={n * 131}
                y={174}
                textAnchor={n === 0 ? "start" : n === 4 ? "end" : "middle"}
              >
                {n}:00
              </text>
            </g>
          ))}
          {[2, 3].map((i) => (
            <polyline
              key={i}
              fill="none"
              stroke={i === 2 ? "#28c87b" : "#ec6464"}
              strokeWidth={1.8}
              points={
                "0,156 " +
                visible.map((_, j) => point(j, i).join(",")).join(" ")
              }
            />
          ))}
        </svg>
      </div>
      <span role="status" className={hover < 0 ? "ddEmpty" : "ddBubble"}>
        {hover >= 0 && visible[hover] && (
          <>
            {visible[hover][0]}　{elapsed(visible[hover][1])}
            <br />
            Added {total(2, hover + 1)}　+{visible[hover][2]}
            <br />
            Removed {total(3, hover + 1)}　−{visible[hover][3]}
          </>
        )}
      </span>
      {files.map((f) => {
        let matches = visible.filter((e) => e[0] === f);
        return (
          <article key={f}>
            {f}
            <small>
              {f.endsWith(".png")
                ? "binary"
                : "+" +
                  total(2, matches.length, matches) +
                  "　−" +
                  total(3, matches.length, matches)}
            </small>
          </article>
        );
      })}
      <footer>Added　　 Removed　　 Net　+{total(2) - total(3)}</footer>
    </div>
  );
}
const demo = [
  ["Q3-Board-Report.pdf", 4200000],
  ["Hero-Shot.png", 2600000],
  ["Budget-2027.xlsx", 1300000],
  ["Product-Demo.mp4", 30000000],
];
function bytes(n) {
  return n < 1000
    ? n + " B"
    : n < 1e6
      ? (n / 1000).toFixed(1) + " KB"
      : (n / 1e6).toFixed(1) + " MB";
}
export function Upload() {
  const [time, T] = useState(0),
    [files, L] = useState([]),
    [drag, D] = useState(false),
    [msg, A] = useState(""),
    input = useRef(null),
    next = useRef(0);
  function add(items, simulation = false) {
    const extra = Array.from(items, ([name, size]) => {
      let ext = name.toLowerCase().split(".").pop(),
        error =
          size > 25e6
            ? "Too large – max 25 MB"
            : ![
                  "pdf",
                  "png",
                  "jpg",
                  "jpeg",
                  "webp",
                  "docx",
                  "xlsx",
                  "csv",
                  "mp4",
                ].includes(ext)
              ? "." + ext + " files aren't supported"
              : "";
      return {
        name,
        size,
        error,
        id: next.current++,
        start: time,
        duration: simulation
          ? { 0: 37, 1: 31, 2: 22 }[items.findIndex((a) => a[0] === name)]
          : 14,
        fail: simulation && ext === "xlsx",
      };
    });
    L((old) => [...old, ...extra]);
  }
  useEffect(() => {
    const id = setInterval(() => T((t) => t + 1), 100);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    if (time === 19) add(demo, true);
    for (const f of files)
      if (time === f.start + f.duration && !f.error)
        A(f.name + (f.fail ? ": upload failed" : " uploaded"));
  }, [time]);
  const over = drag || (time >= 6 && time < 19),
    upload = (arr) => add(Array.from(arr, (f) => [f.name, f.size])),
    busy = files.filter((f) => !f.error && time < f.start + f.duration),
    complete = files.filter(
      (f) => !f.error && !f.fail && time >= f.start + f.duration,
    );
  return (
    <div
      className="dd ddUpload"
      onKeyDown={(e) => {
        if (e.key === "Escape") e.stopPropagation();
      }}
    >
      <section>
        <input
          type="file"
          multiple
          tabIndex={-1}
          ref={input}
          onChange={(e) => {
            upload(e.target.files);
            e.target.value = "";
          }}
        />
        <button
          data-over={over}
          onClick={() => input.current.click()}
          onDragOver={(e) => {
            e.preventDefault();
            D(true);
          }}
          onDragLeave={() => D(false)}
          onDrop={(e) => {
            e.preventDefault();
            D(false);
            upload(e.dataTransfer.files);
          }}
        >
          <div>
            <b>PDF</b> <b>PNG</b>
          </div>
          {over ? "Release to upload 4 files" : "Drop files here or browse"}
          <small>PDF, PNG, JPG and more · up to 25 MB each</small>
        </button>
      </section>
      {files.map((f) => {
        const n = Math.min(1, (time - f.start) / f.duration),
          failed = f.fail && n === 1;
        return (
          <article key={f.id}>
            <div>
              {f.name}
              <small>
                {f.error ||
                  (failed
                    ? "Connection lost"
                    : n < 1
                      ? bytes(f.size * n) + " of " + bytes(f.size)
                      : bytes(f.size))}
              </small>
              {!f.error && (n < 1 || failed) && (
                <div
                  role="progressbar"
                  aria-label={f.name + " upload"}
                  aria-valuenow={Math.round(100 * n)}
                >
                  <i style={{ width: n * 100 + "%" }} />
                </div>
              )}
            </div>
            {failed && (
              <button
                aria-label={"Retry " + f.name}
                onClick={() =>
                  L(
                    files.map((g) =>
                      g.id === f.id
                        ? { ...f, start: time, duration: 15, fail: false }
                        : g,
                    ),
                  )
                }
              >
                ↻
              </button>
            )}
            <button
              aria-label={"Remove " + f.name}
              onClick={() => L(files.filter((g) => g.id !== f.id))}
            >
              ×
            </button>
          </article>
        );
      })}
      <footer>
        {!files.length
          ? "No files yet"
          : busy.length
            ? "Uploading " + busy.length + " of " + files.length
            : complete.length + " of " + files.length + " uploaded"}
        {!!files.length && !busy.length && (
          <button onClick={() => L([])}>Clear</button>
        )}
      </footer>
      <span className="ddLive" aria-live="polite">
        {msg}
      </span>
    </div>
  );
}
