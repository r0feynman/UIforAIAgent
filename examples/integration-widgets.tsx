import React, { useState, useEffect, useRef } from "react";
function elapsed(ms, interval = 80, playing = true) {
  const [t, set] = useState(0);
  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    const timer = setInterval(() => {
      let n = performance.now(),
        dt = n - last;
      last = n;
      if (!document.hidden) set((t) => (t + dt) % ms);
    }, interval);
    return () => clearInterval(timer);
  }, [ms, playing, interval]);
  return [t, set] as const;
}
function escape(e) {
  if (e.key === "Escape") e.stopPropagation();
}
export function Request() {
  const [clock, reset] = elapsed(3600000, 120),
    [id, next] = useState(0),
    [phase, set] = useState(0),
    [message, say] = useState(""),
    [start, begin] = useState(0);
  const kind = ["Billing", "Refund", "Bug report"][id],
    person = ["Tyler Brooks", "Megan Carter", "Jordan Hayes"][id],
    channel = id === 1 ? "Live chat" : "Email",
    ticket = [2846, 2841, 2851][id],
    agents = "Claude, ChatGPT, Gemini and Triage",
    mine = phase >= 2;
  let label =
      phase < 2
        ? (phase ? "Joining" : "Take over") +
          " the " +
          channel.toLowerCase() +
          " with " +
          person
        : (phase === 2 ? "Hand " : "Handing ") + person + " back to the agents",
    format = (n) =>
      Math.floor(n / 60) + ":" + String(Math.floor(n % 60)).padStart(2, "0");
  useEffect(() => {
    if (phase % 2 === 0) return;
    const timer = setTimeout(() => {
      if (phase === 1) {
        set(2);
        say("You took over from " + agents);
      } else {
        next((id + 1) % 3);
        reset(0);
        set(0);
        say(person + " is back with the agents");
      }
    }, 850);
    return () => clearTimeout(timer);
  }, [phase]);
  return (
    <div className="iw iwCard iwRequest" role="group" onKeyDown={escape}>
      <header>
        <b>{kind}</b>
        <span className="iwHidden">
          {" "}
          You Claude ChatGPT Gemini Triage Tried by {agents}{" "}
        </span>
        <section>
          {(mine ? ["You"] : ["✳", "◎", "✦", "⠤"]).map((c) => (
            <i key={c} data-icon={c} />
          ))}
        </section>
      </header>
      <article>{person}</article>
      <footer>
        <small>
          {mine
            ? "With you " + format((clock - start) / 1000)
            : "Waiting " + format([192, 46, 614][id] + clock / 1000)}
        </small>
        <small>{channel}</small>
        <small>#{ticket}</small>
        <button
          aria-label={label}
          aria-busy={phase % 2 === 1}
          onClick={() => {
            if (!(phase % 2)) {
              begin(clock + 850);
              set(phase + 1);
            }
          }}
        >
          {["Take over", "Joining", "Hand back", "Leaving"][phase]}
        </button>
      </footer>
      <span className="iwHidden" role="status" style={{ top: 12, left: 12 }}>
        {message}
      </span>
    </div>
  );
}
const workers = ["You", "Planner", "Coder", "Writer", "Reviewer", "Vercel"],
  jobs = [
    "Owner",
    "Splits the work",
    "Writes code",
    "Docs & changelog",
    "Reviews PRs",
    "Deploys",
  ],
  tasks = [
    "Start – Ship the billing fix",
    "Split into tasks",
    "Fix invoice rounding",
    "Draft the changelog",
    "Review PR #482",
    "Approve deploy",
    "Deploy to production",
    "End – Shipped",
  ],
  owners = [0, 1, 2, 3, 4, 0, 5, 0];
const taskDescriptions = [
  "Ship the billing fix",
  "Plan the invoice patch and update the changelog.",
  "Rounds once per invoice instead of per line – PR #482, 3 files, tests added.",
  "Draft the release notes for the billing fix.",
  "Checks the changed files and tests on the pull request.",
  "PR #482 and the changelog are ready to go out together.",
  "Deploy the approved release to Vercel.",
  "Shipped",
];
export function Swimlanes() {
  const [time, jump] = elapsed(19900, 100),
    [panel, open] = useState(-1),
    anchor = useRef(null),
    approval = time >= 9000 && time < 13000,
    complete = time >= 16000;
  const stage = (i) =>
    time >= [0, 2200, 6600, 4100, 9000, 13000, 16000, 16000][i]
      ? "Done"
      : time >= [0, 0, 2200, 2200, 6600, 9000, 13000, 16000][i]
        ? i === 5
          ? "Waiting"
          : "Running"
        : "Queued";
  function toggle(i, el) {
    anchor.current = el;
    open(i === panel ? -1 : i);
  }
  function close() {
    open(-1);
    anchor.current?.focus();
  }
  const pos = [
    [118.45, 70.04, 17.77],
    [162.38, 118.4],
    [284.78, 177.63],
    [284.78, 236.87],
    [407.19, 296.09],
    [534.03, 66.09, 25.66],
    [592.78, 355.32],
    [744.3, 70.05, 17.75],
  ];
  let index = panel - 6,
    worker = panel < 6 ? panel : owners[index],
    job = panel < 6 ? owners.indexOf(panel, 1) : index,
    label = panel < 6 ? workers[panel] : tasks[index];
  return (
    <div
      className="iw iwCard iwLanes"
      onKeyDown={(e) => {
        escape(e);
        if (e.key === "Escape") close();
      }}
    >
      <header>
        <b>Ship the billing fix</b>
        <small>
          {tasks.slice(1, 7).filter((s, i) => stage(i + 1) === "Done").length}{" "}
          of 6
        </small>
        <span role="status">
          {complete ? "Done" : approval ? "Waiting for you" : "Running"}
        </span>
      </header>
      {workers.map((s, i) => (
        <section key={s}>
          <button
            aria-label={s + ", " + jobs[i] + " – 1 task"}
            aria-expanded={panel === i}
            onClick={(e) => toggle(i, e.currentTarget)}
          >
            <i
              style={{
                color: [
                  "#222",
                  "#498dff",
                  "#a659ec",
                  "#20a6ef",
                  "#4c946f",
                  "#111",
                ][i],
              }}
            />
            {s}
            <small>{jobs[i]}</small>
          </button>
        </section>
      ))}
      <svg width="768" height="420">
        {[
          [0, 1],
          [1, 2],
          [1, 3],
          [2, 4],
          [4, 5],
          [3, 5],
          [5, 6],
          [6, 7],
        ].map(([a, b]) => {
          let [u, v, w = 94] = pos[a],
            [x, y, h] = pos[b],
            x1 = u + w,
            y1 = v + (w < 30 ? w / 2 : 20),
            y2 = y + (h ? h / 2 : 20),
            m = b === 5 ? x - 24 : (x + x1) / 2;
          return (
            <path
              key={a + ":" + b}
              d={"M" + x1 + " " + y1 + " H" + m + " V" + y2 + " H" + x}
              fill="none"
              stroke={stage(a) === "Done" ? "#579aff" : "#8887"}
              strokeDasharray={stage(a) === "Done" ? "" : "4 4"}
            />
          );
        })}
      </svg>
      {tasks.map((s, i) => {
        let [x, y, w] = pos[i];
        return (
          <button
            className={"iwJob " + stage(i)}
            style={{
              left: x + 18,
              top: y,
              width: w || 93.77,
              height: w || 39.48,
            }}
            key={s}
            aria-label={s + " – " + workers[owners[i]] + ", " + stage(i)}
            aria-expanded={panel === i + 6}
            onClick={(e) => toggle(i + 6, e.currentTarget)}
          >
            {w ? (
              i === 5 ? (
                <>
                  <i />
                  <small>{s}</small>
                </>
              ) : (
                <i />
              )
            ) : (
              s
            )}
          </button>
        );
      })}
      {panel >= 0 && (
        <article
          className="iwCard"
          role="dialog"
          aria-label={label}
          style={{
            left: panel < 6 ? 132 : index > 4 ? 338 : 220,
            top: Math.min(214, 46 + worker * 47),
          }}
        >
          <header>
            {panel < 6 ? "Agent" : index === 5 ? "Approval" : "Task"}　
            {stage(job) === "Queued" ? "Idle" : stage(job)}
            <button aria-label="Close" onClick={close}>
              ×
            </button>
          </header>
          <b>{label}</b>　
          <small>
            {panel >= 6 && workers[worker] + " · "}
            {jobs[worker]}
          </small>
          <p>
            {panel === 2
              ? "Claude Code on the billing repo – opens a pull request per task."
              : taskDescriptions[job]}
          </p>
          {panel < 6 ? (
            <small>
              Tasks 1　Done {Number(stage(job) === "Done")}　Handed to it
              1　Handed on 1
            </small>
          ) : (
            <small>
              From　
              {index === 5 ? "Writer Reviewer" : workers[owners[index - 1]]}
              　To　{workers[owners[index === 2 ? 4 : index + 1]]}
            </small>
          )}
          {index === 5 && approval && (
            <footer>
              {["Reject", "Approve"].map((s, i) => (
                <button
                  key={s}
                  onClick={() => {
                    jump(i ? 13000 : 0);
                    close();
                  }}
                >
                  {s}
                </button>
              ))}
            </footer>
          )}
        </article>
      )}
    </div>
  );
}
export function Trace() {
  const [clock] = elapsed(9250, 50),
    t = Math.min(5630, Math.round(clock / 50) * 50),
    done = t === 5630,
    tokens = Math.max(0, Math.min(187, Math.round((t - 1190) * 0.0424))),
    status = done ? "Done in 5.63 s" : "Generating";
  const format = (x) =>
    x >= 1000 ? (x / 1000).toFixed(2) + " s" : Math.floor(x) + " ms";
  return (
    <div className="iw iwCard iwTrace">
      <header>
        <b>
          Llama 3.1 8B<small>Q4_K_M · MacBook Pro M3 Max</small>
        </b>
        <aside>
          <span
            className="iwHidden"
            role="status"
            style={{ left: t < 1000 ? 426.67 : 434, top: 31.5 }}
          >
            {status}
          </span>
          {status} {!done && format(t)}
        </aside>
      </header>
      <main>
        <footer>
          {["0", "2 s", "4 s", "6 s"].map((s) => (
            <span key={s}>{s}</span>
          ))}
        </footer>
        {[
          "Load weights",
          "Tokenize",
          "Prefill",
          "KV cache",
          "Decode",
          "Stream",
        ].map((s, i) => {
          let start = [0, 820, 842, 842, 1190, 1215][i],
            end = [820, 842, 1190, 5600, 5600, 5630][i],
            duration = Math.min(t, end) - start;
          return (
            <section key={s}>
              <i data-icon={["⚙", "⊤", "→", "▤", "☰", "〰"][i]} />
              {s}
              <small>
                {
                  [
                    "4.9 GB",
                    "1,240 tokens",
                    "1,240 tokens",
                    "1.4 GB",
                    tokens + " tokens",
                    "to client",
                  ][i]
                }
              </small>
              <u
                style={{
                  left: 180 + start / 20,
                  width: Math.max(0, duration / 20),
                  background: [
                    "#e9ac00",
                    "#aaa",
                    "#108fff",
                    "#cee8ff",
                    "#54ae74",
                    "#945bff",
                  ][i],
                }}
              />
              <span>{duration > 0 ? format(duration) : "–"}</span>
              <span className="iwHidden">
                {duration < 0
                  ? ", waiting"
                  : ", started at " +
                    format(start) +
                    (end > t ? ", running for " : ", took ") +
                    format(duration)}
              </span>
            </section>
          );
        })}
        <article style={{ left: 180 + t / 20 }} />
      </main>
      <footer>
        First token <b>{tokens ? "1.19 s" : "–"}</b>
        <b style={{ marginLeft: "auto" }}>
          {tokens > 34
            ? (done ? "43.1" : (42.4 + Math.sin(t / 150) * 0.7).toFixed(1)) +
              " tok/s"
            : "–"}
        </b>
        　Tokens <b>{tokens}</b>
      </footer>
    </div>
  );
}

const integrations = [
    [
      "Linear",
      "Project management",
      "linear.app",
      "Turn requests from chat into issues and keep their status in sync both ways.",
      "Create issues from any message",
      "Two-way status sync",
      "Link issues to customers",
    ],
    [
      "Notion",
      "Docs & wiki",
      "notion.so",
      "Search your workspace while you write and save answers as pages.",
      "Search pages and databases",
      "Save answers as pages",
      "Keep docs in sync",
    ],
    [
      "Stripe",
      "Payments",
      "stripe.com",
      "See customers, invoices and subscriptions next to every conversation.",
      "Customer and invoice lookup",
      "Subscription changes as events",
      "Revenue per account",
    ],
    [
      "Figma",
      "Design",
      "figma.com",
      "Preview frames where you talk about them and link designs to their tasks.",
      "Live frame previews",
      "Comment threads in one place",
      "Link frames to tasks",
    ],
    [
      "HubSpot",
      "CRM",
      "hubspot.com",
      "Keep contacts and deals current – notes and calls are logged for you.",
      "Sync contacts and companies",
      "Log activity on deals",
      "Trigger workflows",
    ],
    [
      "Shopify",
      "Commerce",
      "shopify.com",
      "Answer customer questions with the real order, product and stock in view.",
      "Order and refund lookup",
      "Low-stock alerts",
      "Product catalog search",
    ],
    [
      "Airtable",
      "Databases",
      "airtable.com",
      "Read and update any base – rows and fields stay linked to your projects.",
      "Read and write records",
      "Watch views for changes",
      "Map fields to properties",
    ],
    [
      "Webflow",
      "Website",
      "webflow.com",
      "Publish CMS items and collect form submissions right from your workspace.",
      "Publish CMS items",
      "Collect form submissions",
      "Schedule site updates",
    ],
    [
      "Vercel",
      "Developer tools",
      "vercel.com",
      "Follow deployments, previews and failed builds without switching tabs.",
      "Deployment status",
      "Preview links in threads",
      "Build failure alerts",
    ],
    [
      "ClickUp",
      "Project management",
      "clickup.com",
      "Create tasks, assign owners and track due dates across your spaces.",
      "Create and assign tasks",
      "Due date reminders",
      "Sync across spaces",
    ],
  ],
  timezones = [
    "(GMT −08:00) Los Angeles",
    "(GMT −05:00) New York",
    "(GMT −03:00) São Paulo",
    "(GMT +00:00) London",
    "(GMT +01:00) Berlin",
    "(GMT +01:00) Amsterdam",
    "(GMT +01:00) Warsaw",
    "(GMT +02:00) Athens",
    "(GMT +04:00) Dubai",
    "(GMT +05:30) Mumbai",
    "(GMT +08:00) Singapore",
    "(GMT +09:00) Tokyo",
    "(GMT +10:00) Sydney",
  ],
  attempts = [
    [
      "Idempotency key",
      "Sonnet · +18 −4 · 3 files · 42/42 tests",
      "Sends one idempotency key per checkout, so Stripe returns the first charge on a retry instead of making a second.|stripe.paymentIntents.create(params, { idempotencyKey: checkout.id })",
    ],
    [
      "Retry guard",
      "GPT-5 · +9 −1 · 1 file · 41/42 tests",
      "Skips the retry when the first request is still pending.|if (pending.has(checkout.id)) return pending.get(checkout.id)|Fails: webhook arrives before the client retry",
    ],
    [
      "Row lock",
      "Gemini · +31 −6 · 4 files · 42/42 tests",
      "Takes a row lock on the order before charging, so two requests can't charge the same order.|SELECT … FROM orders WHERE id = $1 FOR UPDATE",
    ],
    [
      "No retries",
      "Grok · +2 −14 · 2 files · 39/42 tests",
      "Turns off automatic retries for payment requests.|maxNetworkRetries: 0|Fails: 3 tests for flaky networks",
    ],
    [
      "Webhook dedupe",
      "Sonnet · +24 −3 · 2 files · 42/42 tests",
      "Stores every Stripe event id it has handled and ignores repeats, so a replayed webhook can't fulfil an order twice.|if (await seen(event.id)) return 200",
    ],
    [
      "State machine",
      "GPT-5 · +112 −40 · 7 files · 42/42 tests",
      "Rewrites checkout as a state machine – pending, charged, fulfilled – and only charges from pending.|Thorough, but touches seven files and the order model.",
    ],
    [
      "Button debounce",
      "Gemini · +6 −0 · 1 file · 40/42 tests",
      "Disables the Pay button for 3 seconds after a click.|Fails: server-side retries still charge twice",
    ],
    [
      "Refund later",
      "Grok · +38 −0 · 2 files · 42/42 tests",
      "A nightly job finds double charges and refunds the second one.|Customers still see two charges until the next morning.",
    ],
  ],
  reasons = [
    "The idempotency key fixes the cause at the source; the retry guard misses the case where the webhook arrives before the client retries.",
    "The lock keeps retries working; turning them off breaks three tests for flaky networks.",
    "Same safety in 2 files instead of 7 – the state machine is the bigger change for the same result.",
    "Neither stops the double charge; refunding at least gets the money back, the debounce does nothing for server retries.",
    "Both stop the second charge – the key needs no lock and no extra query on every checkout.",
    "Deduping the webhook prevents the second fulfilment; refunds after the fact still show customers two charges.",
    "The idempotency key stops the double charge before it happens; webhook dedupe only stops the second fulfilment. Ship the key – and keep the dedupe as a follow-up.",
  ];
function logo(i) {
  return (
    <i
      className="iwApp"
      style={{
        background: [
          "#6567d8",
          "#fff",
          "#635bff",
          "#fff",
          "#ff794e",
          "#8fc75b",
          "#fff",
          "#3877ff",
          "#111",
          "#fff",
        ][i],
        color: [1, 3, 6, 9].includes(i) ? "#333" : "#fff",
      }}
      data-icon={["◍", "ℕ", "S", "⠿", "✣", "S", "◆", "W", "▲", "⌄"][i]}
    />
  );
}
export function Picker() {
  const [term, search] = useState(""),
    [current, pick] = useState(0),
    [active, set] = useState([0, 1, 2]),
    [groups, groupBy] = useState([0, 1, 2]),
    input = useRef(null),
    list = useRef(null);
  const match = (str, g = groups) =>
    [0, 3, 1, 2, 4, 5, 6, 7, 8, 9]
      .sort((a, b) => Number(g.includes(b)) - Number(g.includes(a)))
      .filter((i) =>
        integrations[i]
          .slice(0, 2)
          .join(" ")
          .toLowerCase()
          .includes(str.trim().toLowerCase()),
      );
  let rows = match(term),
    item = integrations[current],
    connected = active.includes(current);
  function update(s) {
    search(s);
    groupBy(active);
    pick(match(s, active)[0] ?? -1);
  }
  function toggle() {
    if (item)
      set(
        connected ? active.filter((x) => x !== current) : [...active, current],
      );
  }
  useEffect(() => {
    let node = list.current.querySelector("[aria-selected=true]");
    if (node) node.scrollIntoView({ block: "nearest" });
  }, [current]);
  function key(e) {
    if (e.key === "Escape") {
      escape(e);
      if (term) update("");
      return;
    }
    if ((e.metaKey || e.ctrlKey) && e.key === "/") {
      e.preventDefault();
      input.current.focus();
    }
    if (e.target !== input.current) return;
    if (e.key === "Enter") {
      e.preventDefault();
      toggle();
    }
    if (!rows.length) return;
    let step = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (step) {
      e.preventDefault();
      pick(rows[(rows.indexOf(current) + step + rows.length) % rows.length]);
    }
  }
  return (
    <div className="iw iwCard iwPicker" onKeyDown={key}>
      <header>
        <button aria-label="Back" onClick={() => input.current.focus()}>
          ‹
        </button>
        <b>Integrations</b>
        <input
          role="combobox"
          aria-controls="iwList"
          aria-expanded
          aria-activedescendant={item ? "app-" + current : undefined}
          ref={input}
          aria-label="Search integrations"
          placeholder="Search integrations"
          value={term}
          onChange={(e) => update(e.target.value)}
        />
        <small>⌘/</small>
      </header>
      <div role="listbox" ref={list} id="iwList" aria-label="Integrations">
        {["Connected", "Available"].map((s, j) => {
          const group = rows.filter((i) => groups.includes(i) === !j);
          return group.length ? (
            <div role="group" aria-label={s} key={s}>
              <small>{s}</small>
              {group.map((i) => (
                <div
                  key={i}
                  id={"app-" + i}
                  role="option"
                  aria-label={integrations[i].slice(0, 2).join(" ")}
                  aria-selected={current === i}
                  onClick={() => {
                    pick(i);
                    input.current.focus();
                  }}
                >
                  {logo(i)}
                  <section>
                    {integrations[i][0]}
                    <small>{integrations[i][1]}</small>
                  </section>
                </div>
              ))}
            </div>
          ) : null;
        })}
        {!item && <p>No integrations match “{term}”</p>}
      </div>
      <article>
        {item ? (
          <>
            <div className="iwBanner">
              <i
                className="iwApp"
                data-icon="◩"
                style={{ background: "#000", color: "white" }}
              />
              ⇄{logo(current)}
            </div>
            <header>
              <b>affectUI + {item[0]}</b>
              <button
                role="switch"
                aria-checked={connected}
                aria-label={(connected ? "Disconnect " : "Connect ") + item[0]}
                onClick={toggle}
              />
            </header>
            <small>
              {item[2]} {connected && <em>Connected</em>}
            </small>
            <p>{item[3]}</p>
            {item.slice(4).map((line) => (
              <div key={line} className="iwFeature">
                {line}
              </div>
            ))}
            <button onClick={(e) => e.currentTarget.blur()}>
              Explore integration
            </button>
          </>
        ) : (
          <p>Pick an integration to see what it does</p>
        )}
      </article>
      <footer>
        {active.length} of 10 connected{" "}
        <span>↑　↓　 to move　 ↵　 to switch</span>
      </footer>
    </div>
  );
}
export function Shopify() {
  const init = { zone: 4, site: "lumen-studio.com", enabled: true };
  const [base, save] = useState(init),
    [form, set] = useState(init),
    [api, key] = useState(""),
    [visible, show] = useState(true),
    [notice, say] = useState(""),
    [open, toggle] = useState(false),
    [term, search] = useState(""),
    [hot, hover] = useState(4),
    input = useRef(null),
    timer = useRef(null);
  const dirty = Object.keys(form).some((k) => form[k] !== base[k]),
    zones = timezones.filter((s) =>
      s.toLowerCase().includes(term.toLowerCase()),
    ),
    valid = /^[a-z0-9][a-z0-9.-]*\.[a-z]{2,}$/i.test(form.site);
  function reset() {
    set(base);
    toggle(false);
  }
  function choose(s) {
    set({ ...form, zone: timezones.indexOf(s) });
    toggle(false);
  }
  function generate() {
    key("busy");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      key("sk_live_" + crypto.randomUUID().replaceAll("-", ""));
      show(true);
      say("Copy it now – it is shown in full only once.");
    }, 900);
  }
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <div
      className={
        "iw iwCard iwShop" +
        (dirty ? " dirty" : "") +
        (api && api !== "busy" ? " generated" : "")
      }
      onKeyDown={(e) => {
        escape(e);
        if (e.key === "Escape") {
          if (open) toggle(false);
          else reset();
        }
      }}
    >
      <header>
        {logo(5)}
        <div>
          <b>
            Shopify store　<em>128</em>
          </b>
          <small>
            {form.enabled
              ? "Connected on March 4, 2026 at 09:12"
              : "Paused – no data is synced"}
          </small>
        </div>
        <button
          role="switch"
          aria-label="Shopify store sync"
          aria-checked={form.enabled}
          onClick={() => set({ ...form, enabled: !form.enabled })}
        />
      </header>
      <section>
        API key
        {!api || api === "busy" ? (
          <button
            aria-label={api ? "Generating…" : "Generate a new API key"}
            disabled={!!api}
            onClick={generate}
          >
            {api ? "Generating…" : "Generate a new API key"}
          </button>
        ) : (
          <>
            <div className="iwKey">
              <code>{visible ? api : "••••••••••••••••••••••"}</code>
              <button
                aria-label={visible ? "Hide key" : "Show key"}
                onClick={() => show(!visible)}
              >
                ◉
              </button>
              <button
                aria-label="Copy key"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(api);
                    say("Copied");
                  } catch {
                    say("Select the key to copy it.");
                  }
                }}
              >
                ▣
              </button>
              <button onClick={generate}>Regenerate</button>
            </div>
            <small role="status">{notice}</small>
          </>
        )}
      </section>
      <section>
        Site address
        <div className="iwSite">
          <span>https://</span>
          <input
            value={form.site}
            placeholder="yourstore.com"
            onChange={(e) =>
              set({ ...form, site: e.target.value.replace(/^https?:\/\//, "") })
            }
            aria-invalid={!valid}
          />
          <em>{valid ? "✓" : "!"}</em>
        </div>
        <small>
          {valid
            ? "Your store's primary domain from Settings › Domains"
            : "That doesn't look like a domain – try something like yourstore.com"}
        </small>
      </section>
      <section>
        Time zone
        <button
          className="iwZone"
          aria-label={timezones[form.zone]}
          aria-expanded={open}
          onClick={() => {
            search("");
            hover(form.zone);
            toggle(!open);
          }}
        >
          {timezones[form.zone]}
        </button>
        {open && (
          <article className="iwCard">
            <input
              ref={input}
              autoFocus
              placeholder="Search time zones"
              aria-label="Search time zones"
              value={term}
              onChange={(e) => {
                search(e.target.value);
                hover(0);
              }}
              onKeyDown={(e) => {
                if (!zones.length) return;
                let delta =
                  e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
                if (delta) {
                  e.preventDefault();
                  let j = (hot + delta + zones.length) % zones.length;
                  hover(j);
                  e.currentTarget.nextElementSibling.children[
                    j
                  ]?.scrollIntoView({ block: "nearest" });
                }
                if (e.key === "Enter") choose(zones[hot]);
              }}
            />
            <div role="listbox">
              {zones.map((s, i) => (
                <button
                  role="option"
                  aria-selected={s === timezones[form.zone]}
                  key={s}
                  className={i === hot ? "hot" : ""}
                  onClick={() => choose(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </article>
        )}
      </section>
      <footer aria-hidden={!dirty} inert={!dirty}>
        Unsaved changes<button onClick={reset}>Discard</button>
        <button
          disabled={!valid}
          onClick={() => {
            save(form);
            if (api) show(false);
          }}
        >
          Save
        </button>
      </footer>
    </div>
  );
}

const rounds = [
    "Quarterfinal 1",
    "Quarterfinal 2",
    "Quarterfinal 3",
    "Quarterfinal 4",
    "Semifinal 1",
    "Semifinal 2",
    "Final",
  ],
  scores = [
    [9.1, 6.2],
    [8.3, 4.1],
    [8.7, 7.2],
    [3.8, 5.1],
    [9.2, 8],
    [8.8, 4.6],
    [9.4, 8.6],
  ];
export function Bracket() {
  const [t, jump] = elapsed(86400000, 120),
    [selection, inspect] = useState(-1);
  const n = Math.min(7, Math.max(0, Math.floor((t - 1750) / 1720))),
    judging = t >= 1750 && n < 7,
    chosen = selection === -1 ? Math.min(n, 6) : selection,
    winner = (i) => (i === 3 ? 1 : 0);
  const pairs = [
    [0, 1],
    [2, 3],
    [4, 5],
    [6, 7],
    [n >= 1 ? 0 : -1, n >= 2 ? 2 : -1],
    [n >= 3 ? 4 : -1, n >= 4 ? 7 : -1],
    [n >= 5 ? 0 : -1, n >= 6 ? 4 : -1],
  ];
  let label = (i) => (i < 0 ? "to be decided" : attempts[i][0]);
  return (
    <div className="iw iwBracket" onKeyDown={escape}>
      <header>
        <b>⚿　Judge</b>　Fix: customers charged twice when a payment is retried
        <small>
          {n === 7
            ? "Idempotency key wins"
            : (n < 4 ? "Quarterfinal" : n < 6 ? "Semifinal" : "Final") +
              " · " +
              n +
              "/7"}
        </small>
      </header>
      <aside>
        <small>QUARTERFINAL</small>
        <small>SEMIFINAL</small>
        <small>FINAL</small>
      </aside>
      <section role="group" aria-label="8 attempts, judged by Claude Opus">
        <svg width="680" height="384">
          {Array.from({ length: 6 }, (_, i) => {
            let x = i < 4 ? 208 : 444,
              y = i < 4 ? i * 100 + 20 : (i - 4) * 200 + 42,
              h = i < 4 ? 44 : 100;
            return (
              <path
                key={i}
                d={
                  "M" +
                  x +
                  " " +
                  y +
                  "h8q6 0 6 6v" +
                  (h - 12) +
                  "q0 6 -6 6h-8M" +
                  (x + 14) +
                  " " +
                  (y + h / 2) +
                  "h14"
                }
                stroke="#8885"
                fill="none"
              />
            );
          })}
        </svg>
        {pairs.map(([a, b], i) => (
          <button
            key={i}
            aria-label={
              rounds[i] +
              ": " +
              label(a) +
              " against " +
              label(b) +
              (i < n
                ? ", " + label([a, b][winner(i)]) + " won"
                : i === n && judging
                  ? ", being judged"
                  : "")
            }
            disabled={a < 0 && b < 0}
            style={{
              left: i < 4 ? 0 : i < 6 ? 236 : 472,
              top: i < 4 ? i * 100 : i < 6 ? (i - 4) * 200 + 22 : 72,
              height: i < 4 ? 84 : i < 6 ? 140 : 240,
            }}
            aria-pressed={chosen === i}
            onClick={() => inspect(i)}
          >
            {[a, b].map((k, j) => (
              <div
                className={
                  "iwChoice " +
                  (k === -1
                    ? "empty"
                    : i < n
                      ? winner(i) === j
                        ? "won"
                        : "lost"
                      : judging && i === n
                        ? "judging"
                        : "")
                }
                key={j}
              >
                {k >= 0 && (
                  <>
                    <i data-icon={["✳", "◎", "✦", "◉"][k % 4]} />
                    {label(k)}
                    {i < n && <small>{scores[i][j].toFixed(1)}</small>}
                  </>
                )}
              </div>
            ))}
          </button>
        ))}
      </section>
      <article className="iwCard">
        <header>
          <b>{rounds[chosen]}</b>
          <small>
            {chosen < n
              ? "Judged by Claude Opus"
              : chosen === n && judging
                ? "Claude Opus is comparing…"
                : "Not judged yet"}
          </small>
        </header>
        <div>
          {pairs[chosen].map((k, j) => {
            if (k < 0) return null;
            const [name, summary, text] = attempts[k];
            return (
              <section key={k}>
                <b>{name}</b>
                {chosen < n && (
                  <em>
                    {j === winner(chosen) ? "Winner " : ""}
                    {scores[chosen][j].toFixed(1)}
                  </em>
                )}
                <small>{summary}</small>
                <p tabIndex={0} aria-label={"Answer of " + name}>
                  {text.replaceAll("|", "\n")}
                </p>
              </section>
            );
          })}
        </div>
        {chosen < n && (
          <footer>
            {reasons[chosen]}
            {chosen === 6 && (
              <button
                onClick={() => {
                  jump(0);
                  inspect(-1);
                }}
              >
                Use Idempotency key
              </button>
            )}
          </footer>
        )}
      </article>
    </div>
  );
}
