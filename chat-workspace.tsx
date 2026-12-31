import React, {
  useState as state,
  useRef,
  useEffect,
  useLayoutEffect,
} from "react";
function visit(detail) {
  window.dispatchEvent(new CustomEvent("gallery:navigate", { detail }));
}
export function OverviewCards({ Glyph }) {
  const card = (title, n, body, more?, page?) => (
    <article>
      <header>
        <Glyph n={n} z={13} />
        {title}
        {more && <button onClick={() => visit(page)}>{more} more</button>}
      </header>
      {body}
    </article>
  );
  const links = (list, page) =>
    list.map(([name, time], j) => (
      <button key={name} onClick={() => visit(page)}>
        <Glyph n={page === 202 ? 5 : 14} z={13} />
        {name}
        <small>{time}</small>
      </button>
    ));
  return (
    <div className="cwOverview">
      {card(
        "Activity",
        6,
        <>
          <div
            className="cwHeat"
            role="img"
            aria-label="872 chats over the last 40 weeks, more activity recently"
          >
            {Array.from({ length: 280 }, (_, j) => (
              <i
                key={j}
                style={{
                  opacity: Math.max(
                    0.08,
                    Math.min(
                      1,
                      (1 - (j % 7) * 0.12) * (0.26 + j / 330) +
                        0.23 * Math.sin(j * 53),
                    ),
                  ),
                }}
              />
            ))}
          </div>
          <small>
            872 chats · 214 files · 38 automations<span>Feb – Nov</span>
          </small>
        </>,
      )}
      {card(
        "Recent chats",
        23,
        links(
          [
            ["Q3 launch messaging", "2 hours ago"],
            ["Ad hooks for the linen overshirt", "Yesterday"],
            ["Logo usage on partner sites", "3 days ago"],
          ],
          202,
        ),
        6,
        202,
      )}
      {card(
        "Usage",
        8,
        <>
          <div className="cwTotal">
            1,284 <small>/ 2,000 credits</small>
          </div>
          <progress
            aria-label="Credits used this month"
            value="1284"
            max="2000"
          />
          <small>Resets Dec 1</small>
        </>,
      )}
      {card(
        "Files made for you",
        14,
        links(
          [
            ["q3-launch-plan .md", "1 hour ago"],
            ["budget-by-channel .csv", "Yesterday"],
            ["competitor-pricing .csv", "Tue"],
          ],
          242,
        ),
        11,
        242,
      )}
      {card(
        "This month",
        6,
        <div className="cwMonth">
          <div>
            <small>Chats</small>36 <em>+12</em>
          </div>
          <div>
            <small>Files made</small>14 <em>−3</em>
          </div>
        </div>,
      )}
    </div>
  );
}
export function ChatWorkspace(props) {
  return (
    <>
      {props.rail}
      <WorkspaceBody {...props} />
    </>
  );
}
function WorkspaceBody({
  id,
  Composer,
  ToolEditor,
  ToolStart,
  ResizeHandle,
  Glyph,
}) {
  const [text, T] = state(""),
    [messages, Messages] = state([]),
    [open, Open] = state(true),
    [width, W] = state(id === 201 ? 420 : 380);
  const [tabs, Tabs] = state(
      id === 201 ? ["fabric-comparison.csv", "sources.md"] : ["Summer launch"],
    ),
    [tab, Tab] = state(0);
  const scroll = useRef(null),
    name = id === 201 ? "artifacts" : "brief";
  const host = useRef(null),
    previousOpen = useRef(open);
  useLayoutEffect(() => {
    if (previousOpen.current === open) return;
    previousOpen.current = open;
    if (id !== 200) return;
    const target = open
      ? id === 200
        ? ".cwHide"
        : ".cwDock .wtHead > button:last-child"
      : ".cwReopen";
    const frame = requestAnimationFrame(() =>
      host.current?.parentElement
        .querySelector(target)
        ?.focus({ preventScroll: true }),
    );
    return () => cancelAnimationFrame(frame);
  }, [open]);
  const go = (title) => {
    let j = tabs.indexOf(title);
    if (j === -1) {
      j = tabs.length;
      Tabs([...tabs, title]);
    }
    Tab(j);
    Open(true);
  };
  const send = () => {
    if (text.trim()) {
      Messages((a) => [...a, text.trim()]);
      T("");
    }
  };
  useLayoutEffect(() => {
    if (messages.length && scroll.current)
      scroll.current.scrollTop = scroll.current.scrollHeight;
  }, [messages]);
  return (
    <>
      <main ref={host} className="cwMain">
        {id === 202 && <CreativeHeader Glyph={Glyph} />}
        <section
          className="cwThread"
          role={id === 201 ? "log" : undefined}
          aria-label="Conversation"
          ref={scroll}
        >
          <div>
            {id === 200 ? (
              <CallChat />
            ) : id === 201 ? (
              <FabricChat go={go} />
            ) : (
              <CreativeChat Glyph={Glyph} />
            )}
            {messages.map((s, j) => (
              <ConversationReply key={j} message={s} id={id} scroll={scroll} />
            ))}
          </div>
        </section>
        {id === 202 && (
          <div className="cwRoute">
            <Glyph n={22} z={14} />
            Orchestrator <small>Routes each request</small>
          </div>
        )}
        <div className="cwReply">
          <Composer
            text={text}
            T={T}
            send={send}
            screen={id}
            replied={!!messages.length}
          />
        </div>
        {!open && (
          <button
            className="cwReopen"
            aria-expanded={id === 200 ? false : undefined}
            aria-label={
              id === 200 ? "Show progress – 4 outputs" : "Open " + name
            }
            onClick={() => Open(true)}
          >
            <Glyph n={22} />
          </button>
        )}
      </main>
      {id === 200 ? (
        <Progress
          open={open}
          close={() => Open(false)}
          Glyph={Glyph}
          messages={messages}
        />
      ) : (
        <Artifacts
          {...{
            id,
            go,
            open,
            Open,
            width,
            W,
            tabs,
            Tabs,
            tab,
            Tab,
            name,
            Glyph,
            ToolEditor,
            ToolStart,
            ResizeHandle,
          }}
        />
      )}
    </>
  );
}
function ConversationReply({ message, id, scroll }) {
  const [phase, Phase] = state(0),
    [expanded, Expand] = state(false);
  useEffect(() => {
    const ms =
      id === 200 ? [1800] : id === 201 ? [650, 1950] : [700, 1350, 1950];
    const timers = ms.map((delay, i) =>
      setTimeout(() => {
        Phase(i + 1);
        if (id === 202) Expand(i < 2);
      }, delay),
    );
    return () => timers.forEach(clearTimeout);
  }, [id]);
  useLayoutEffect(() => {
    const el = scroll.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [phase]);
  const status =
    id === 201
      ? "Ran 1 tool · 1.3s"
      : phase === 3
        ? "Worked for 2s"
        : "Thinking " + (phase ? 1 : 0) + "s";
  return (
    <div className="cwFollow">
      <p className="cwMine">{message}</p>
      {id === 200 ? (
        <>
          <CallRecord
            index={3}
            data={[
              "search",
              phase
                ? "Searched your notes and the web"
                : "Searching your notes and the web",
              phase ? "1.8s" : "0.4s",
              { query: message },
              phase ? { call_notes: 3, web_pages: 2 } : "Waiting for result…",
            ]}
          />
          {phase > 0 && (
            <p>
              I checked the notes from three calls and two web pages. The
              current workflow is unchanged. Would you like me to revise the
              draft?
            </p>
          )}
        </>
      ) : id === 201 ? (
        <>
          {phase > 0 && (
            <header className="cwAssistant">
              Assistant{" "}
              <small>
                {new Date().toLocaleTimeString("en-US", {
                  hour: "numeric",
                  minute: "2-digit",
                })}
              </small>
            </header>
          )}
          {phase === 1 && <small>Searching the web…</small>}
          {phase === 2 && (
            <>
              <button
                className="cwTools"
                aria-label={status}
                aria-expanded={expanded}
                onClick={() => Expand(!expanded)}
              >
                {status}
              </button>
              {expanded && <p>Searched the web for “{message}” · 1.3s</p>}
              <p>
                The sources agree on the main point. I’ve put the figures in the
                comparison sheet. Would a short supplier brief help?
              </p>
            </>
          )}
        </>
      ) : (
        <>
          <button
            className="cwTools"
            aria-label={status}
            aria-expanded={phase === 0 || expanded}
            onClick={() => Expand(!expanded)}
          >
            {status}
          </button>
          {(expanded || phase === 0) && (
            <div className="cwToolSteps">
              {[
                "Reading the brief",
                "Checking 412 orders of the Linen Overshirt",
                "Lining up the creative pipeline",
                "Ready",
              ]
                .slice(0, phase + 1)
                .map((s) => (
                  <p key={s}>{s}</p>
                ))}
            </div>
          )}
          {phase === 3 && (
            <p>
              I added “{message}” to the campaign brief. Brand research will
              check the copy against the voice guide before we generate the ads.
            </p>
          )}
        </>
      )}
    </div>
  );
}
const records = [
  [
    "notion.search",
    "Searched your call notes in Notion",
    "4.2s",
    { query: "Sales calls", workspace: "Sales", since: "30 days" },
    {
      pages: 12,
      newest: "Northwind – demo call",
      read: ["Northwind – demo call", "Globex – intro", "Initech – pricing"],
    },
  ],
  [
    "drive.read_file",
    "Read Team Directory (Meetings)",
    "1.8s",
    { file: "Team Directory", sheet: "Meetings" },
    { team: 8, records: 12 },
  ],
  [
    "directory.match_people",
    "Checked the call's people against the team list",
    "2.6s",
    { call: "Northwind – demo call", team: "Team Directory", name: "Jo" },
    { match: "Jo", teamMember: true, updated: true },
  ],
];
function CallRecord({ index, data = null }) {
  const [open, Open] = state(false),
    [copied, Copy] = state(-1),
    timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  const [cmd, label, duration, args, result] = data || records[index];
  return (
    <div className="cwCall" data-index={index}>
      <button
        aria-label={[cmd, label, duration].join(" ")}
        aria-expanded={open}
        onClick={() => Open(!open)}
      >
        <i>{["N", "△", "⌘", "⌕"][index]}</i>
        <code>{cmd}</code>
        {label}
        <span>✓</span>
        {duration} <em>⌄</em>
      </button>
      {open && (
        <div className="cwCode">
          {[args, result].map((obj, j) => {
            const name = j ? "result" : "arguments",
              s = JSON.stringify(obj, null, 2);
            return (
              <div key={name}>
                <header>
                  {name}
                  <button
                    aria-label={copied === j ? "Copied" : "Copy " + name}
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(s);
                        Copy(j);
                        clearTimeout(timer.current);
                        timer.current = setTimeout(() => Copy(-1), 1600);
                      } catch {
                        Copy(-1);
                      }
                    }}
                  >
                    {copied === j ? "✓" : "⧉"}
                  </button>
                </header>
                <pre>
                  {s
                    .split(/(:? "[^"]+"(?=[,\n]))/g)
                    .map((t, k) => (k % 2 ? <span key={k}>{t}</span> : t))}
                </pre>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
function CallChat() {
  return (
    <>
      <p className="cwMine">
        Can you automate the follow-up after our sales calls? The notes are in
        Notion, the team list is in Drive.
      </p>
      <CallRecord index={0} />
      <p>
        I checked twelve recent calls. Each follow-up thanks the customer,
        confirms the agreed next step and links to the offer.
      </p>
      <CallRecord index={1} />
      <p>
        <b>What happens after each call now:</b>
      </p>
      <ul>
        <li>Read the notes as soon as they appear in Notion.</li>
        <li>Use the Team Directory to identify colleagues and customers.</li>
        <li>Draft the email and send it to Slack for your approval.</li>
      </ul>
      <p className="cwMine">
        Why did the first draft treat Jo from our team as the customer?
      </p>
      <CallRecord index={2} />
      <p>
        Jo joined with a personal Gmail address. The directory listed only work
        emails, so I added that address to Jo’s entry. If anyone else joins from
        a personal address, add it to their entry too.
      </p>
    </>
  );
}
function Progress({ open, close, Glyph, messages }) {
  const [hidden, Hide] = state([]),
    [earlier, Earlier] = state(false);
  const section = (title, body) => (
    <section>
      <button
        aria-expanded={!hidden.includes(title)}
        onClick={() =>
          Hide(
            hidden.includes(title)
              ? hidden.filter((s) => s !== title)
              : [...hidden, title],
          )
        }
      >
        {title}
        <Glyph n={15} z={10} />
      </button>
      {!hidden.includes(title) && body}
    </section>
  );
  const files = [
    ["Northwind – follow-up email", "Google Docs"],
    ["Team Directory", "Google Sheets"],
    ["Offer template.docx", "Word"],
    ["call-notes-summary.md", "Markdown"],
  ];
  return (
    <aside className="cwProgress" data-open={open} inert={!open}>
      <div>
        <button className="cwHide" aria-label="Hide progress" onClick={close}>
          <Glyph n={17} z={12} />
        </button>
        {section(
          "Progress",
          <div className="cwEarlier">
            <button onClick={() => Earlier(!earlier)} aria-expanded={earlier}>
              {earlier
                ? "Hide earlier steps"
                : messages.length + 3 + " earlier steps"}
            </button>
            {[
              "Read the call notes in Notion",
              "Map the team from the directory",
              "Build the follow-up workflow",
              "Draft a test email for Northwind",
              "Fix how team and customer are told apart",
              ...messages.map((s) => "Answer: " + s),
            ]
              .slice(earlier ? 0 : 3 + messages.length)
              .map((s, j) => (
                <p key={j}>{s}</p>
              ))}
          </div>,
        )}
        {section(
          "Outputs",
          files.map(([file, type], j) => (
            <button key={file} className="cwOutput" onClick={() => visit(242)}>
              {!j && (
                <div>
                  <b>Northwind: follow-up</b>
                  <p>
                    Thanks for the demo today – here is what we agreed on and
                    the offer we promised.
                  </p>
                  <i />
                  <i />
                  <i />
                </div>
              )}
              <Glyph n={14} z={14} />
              <span>{file}</span>
              <small>{type}</small>
            </button>
          )),
        )}
        {section(
          "Used in this session",
          [
            ["Uploads", "call-screenshot.png +1"],
            ["Connectors", "N △ ✣"],
            ["Web search", "2 pages"],
            ["Skills", "sales-follow-up"],
          ].map(([s, t], j) => (
            <div className="cwUsed" key={s}>
              <Glyph n={[24, 24, 0, 22][j]} z={14} />
              {s}
              <small>{t}</small>
            </div>
          )),
        )}
      </div>
    </aside>
  );
}
const fabric = [
  ["Fabric", "Weight (gsm)", "Breathes", "Creases", "Price / m"],
  ["Linen", "150–190", "Best", "A lot", "€14"],
  ["Linen-cotton 55/45", "160–180", "Very well", "Some", "€11"],
  ["Cotton poplin", "110–130", "Well", "Little", "€8"],
  ["Cotton seersucker", "140–160", "Very well", "Hardly", "€10"],
  [],
  [],
  [],
  [],
].map((row, j) =>
  Array.from({ length: 8 }, (_, k) => ({
    text: row[k] || "",
    bold: j === 0,
    fmt: "General",
  })),
);
function FabricChat({ go }) {
  const [tools, Tools] = state([]);
  const block = (j, name, lines) => (
    <>
      <header className="cwAssistant">
        Assistant{" "}
        <small>
          {new Date(Date.now() - (j ? 0 : 240000)).toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit",
          })}
        </small>
      </header>
      <button
        className="cwTools"
        aria-label={name}
        aria-expanded={tools.includes(j)}
        onClick={() =>
          Tools(
            tools.includes(j) ? tools.filter((i) => i !== j) : [...tools, j],
          )
        }
      >
        {name}
      </button>
      {tools.includes(j) && (
        <div className="cwToolSteps">
          {lines.map((s) => (
            <p key={s}>{s}</p>
          ))}
        </div>
      )}
    </>
  );
  return (
    <>
      <p className="cwMine">
        What's the best fabric for a summer overshirt – linen, cotton or a
        blend?
      </p>
      {block(0, "Ran 3 tools · 3.1s", [
        "Searched the web for “linen vs cotton breathability” · 1.4s",
        "Read 6 pages · 3.1s",
        "Compared weights, creasing and price · 0.9s",
      ])}
      <p>
        Linen dries quickly and keeps you cool in hot weather. Pure linen does
        wrinkle easily, so it looks relaxed even after a short outing.
      </p>
      <p>
        For most summer days, choose a 55/45 linen and cotton blend at 160–180
        gsm. It feels soft and stays cooler than cotton. Choose seersucker for
        structure or pure linen for a casual look.
      </p>
      <div className="cwAttachments">
        {["fabric-comparison.csv", "sources.md"].map((s) => (
          <button key={s} onClick={() => go(s)}>
            {s}
          </button>
        ))}
      </div>
      <p className="cwMine">
        Which weight for a shirt you can wear open over a T-shirt?
      </p>
      {block(1, "Ran 1 tool · 1.2s", [
        "Searched the web for “overshirt fabric weight gsm” · 1.2s",
      ])}
      <p>
        Try 180–200 gsm for a layer over a T-shirt. It has enough weight to hang
        straight when open, while a fabric under 160 gsm tends to cling to the
        layer underneath.
      </p>
    </>
  );
}
function CreativeHeader({ Glyph }) {
  const [menu, Menu] = state(false),
    box = useRef(null),
    trigger = useRef(null);
  useEffect(() => {
    if (!menu) return;
    box.current.querySelector("[role=menuitem]")?.focus();
    const dismiss = (e) => {
      if (!box.current.contains(e.target)) Menu(false);
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [menu]);
  return (
    <header
      className="cwPageHead"
      ref={box}
      onKeyDown={(e) => {
        if (!menu) return;
        if (e.key === "Escape") {
          e.stopPropagation();
          Menu(false);
          trigger.current.focus();
        }
        const nodes = [...box.current.querySelectorAll("[role=menuitem]")],
          j = nodes.indexOf(document.activeElement);
        const next = {
          ArrowDown: (j + 1) % 4,
          ArrowUp: (j + 3) % 4,
          Home: 0,
          End: 3,
        }[e.key];
        if (next !== undefined) {
          e.preventDefault();
          nodes[next]?.focus();
        }
      }}
    >
      <button onClick={() => visit(236)}>
        <Glyph n={33} z={13} />
        Home
      </button>{" "}
      / <b>Generate on-brand creative</b>
      <button
        ref={trigger}
        aria-label="Chat options"
        aria-haspopup="menu"
        aria-expanded={menu}
        onClick={() => Menu(!menu)}
      >
        ···
      </button>
      {menu && (
        <div role="menu">
          {["Pin chat", "Rename", "Share", "Delete chat"].map((s) => (
            <button
              key={s}
              role="menuitem"
              tabIndex={-1}
              onClick={() => {
                Menu(false);
                trigger.current.focus();
              }}
            >
              {s}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
function CreativeChat({ Glyph }) {
  return (
    <>
      <p className="cwMine">Desire-driven</p>
      <p>I'll look up your bestseller and prepare the creative brief.</p>
      <small className="cwWorked">
        <Glyph n={22} z={13} />
        Worked for 3m 38s
      </small>
      <p>
        The Linen Overshirt is currently your bestseller. Only one product has
        synced so far. Shopify is still importing the catalog, so that ranking
        may change.
      </p>
      <p>
        Before I write the ads, I need your choice of selling angle. What should
        people remember about the shirt?
      </p>
      <small>Agents working</small>
      <div className="cwAgentList">
        {[
          "Campaign manager",
          "Brand research",
          "Creative pipeline",
          "Audience research",
          "Creative direction",
        ].map((s, j) => (
          <span key={s}>
            <Glyph n={[30, 0, 22, 13, 8][j]} z={13} />
            {s}
          </span>
        ))}
      </div>
    </>
  );
}
function Shirt() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      stroke="currentColor"
      strokeWidth="1.5"
      fill="none"
    >
      <path d="M6 2h2q2 4 4 0h2l5 4-3 4-2-2v9H6V8l-2 2-3-4Z" />
    </svg>
  );
}
const creativeFiles = ["brand-guide.md", "launch-budget.csv", "product-photos"];
function Brief({ Glyph, go }) {
  const [tab, Tab] = state(0),
    [angle, Angle] = state(0),
    [channels, Channels] = state([true, true, false]),
    [busy, Busy] = state(false),
    [ads, Ads] = state(null),
    [events, Events] = state([]);
  const refs = useRef([]),
    choices = useRef([]),
    timer = useRef(null);
  const angles = [
    ["Desire-driven", "The first warm evening"],
    ["Problem–solution", "Heat, itchy fabrics"],
    ["Social proof", "412 sold, top reviews"],
  ];
  const names = ["Instagram", "TikTok", "Facebook"],
    palette = [
      "#e5dbba",
      "#edb300",
      "#f6f4eb",
      "#1e2428",
      "#e9c44f",
      "#a7ac84",
    ];
  useEffect(() => () => clearTimeout(timer.current), []);
  function choose(j) {
    Angle(j);
    Events((a) => ["Angle set to " + angles[j][0], ...a]);
  }
  function generate() {
    Busy(true);
    timer.current = setTimeout(() => {
      Ads(angles[angle][0]);
      Tab(1);
      Busy(false);
      refs.current[0]?.focus({ preventScroll: true });
      Events((a) => ["6 ads generated", ...a]);
    }, 2450);
  }
  function move(e, j, ref, select) {
    const n = {
      ArrowRight: (j + 1) % 3,
      ArrowDown: (j + 1) % 3,
      ArrowLeft: (j + 2) % 3,
      ArrowUp: (j + 2) % 3,
      Home: 0,
      End: 2,
    }[e.key];
    if (n != null) {
      e.preventDefault();
      select(n);
      ref.current[n].focus();
    }
  }
  const generateButton = (
    <button disabled={busy} onClick={generate}>
      {busy ? "Generating…" : ads ? "Generate again" : "Generate ads"}
    </button>
  );
  return (
    <div className="cwBrief">
      <div role="tablist" aria-label="Brief sections">
        {["Brief", "Assets", "Activity"].map((s, j) => (
          <button
            key={s}
            ref={(el) => (refs.current[j] = el)}
            role="tab"
            aria-selected={tab === j}
            tabIndex={tab === j ? 0 : -1}
            onKeyDown={(e) => move(e, j, refs, Tab)}
            onClick={() => Tab(j)}
          >
            {s}
          </button>
        ))}
      </div>
      {tab === 0 ? (
        <>
          <div className="cwBriefScroll">
            <section className="cwProduct">
              <i>
                <Shirt />
              </i>
              <b>
                Linen Overshirt<small>$89 · 412 sold this month</small>
              </b>
              <em>Bestseller</em>
            </section>
            <h5>Selling angle</h5>
            <section role="radiogroup" aria-label="Selling angle">
              {angles.map(([s, t], j) => (
                <button
                  role="radio"
                  aria-label={s + " " + t}
                  aria-checked={angle === j}
                  tabIndex={angle === j ? 0 : -1}
                  ref={(el) => (choices.current[j] = el)}
                  onKeyDown={(e) => move(e, j, choices, choose)}
                  key={s}
                  onClick={() => choose(j)}
                >
                  <i />
                  <span>
                    {s}
                    <small>{t}</small>
                  </span>
                  <em aria-hidden="true">▏▎▍</em>
                </button>
              ))}
            </section>
            <h5>Audience</h5>
            <section className="cwAudience">
              {[
                "Women 25–34",
                "Urban",
                "Warm climates",
                "Linen & natural fabrics",
              ].map((s) => (
                <span key={s}>{s}</span>
              ))}
            </section>
            <h5>Channels</h5>
            <section className="cwChannels">
              {names.map((s, j) => (
                <label key={s}>
                  <Glyph n={[22, 27, 24][j]} />
                  <span>
                    {s}
                    <small>
                      {
                        [
                          "Feed and Stories",
                          "Story format only",
                          "Feed and Banner",
                        ][j]
                      }
                    </small>
                  </span>
                  <input
                    type="checkbox"
                    role="switch"
                    checked={channels[j]}
                    onChange={() => {
                      Channels(channels.map((v, k) => (j === k ? !v : v)));
                      Events((a) => [
                        s + (channels[j] ? " disabled" : " enabled"),
                        ...a,
                      ]);
                    }}
                  />
                </label>
              ))}
            </section>
            <section className="cwColors">
              <h5>Palette</h5>
              <div>
                {["Sand", "Olive", "Off-white", "Ink"].map((s, j) => (
                  <span key={s}>
                    <i style={{ background: palette[j] }} />
                    {s}
                  </span>
                ))}
              </div>
              <h5>Formats</h5>Feed　　 Story　　 Banner
            </section>
            <h5>Details</h5>
            <section className="cwDetails">
              Launch　　 Mon, Jun 2<br />
              Budget　　 $2,400 / week
              <br />
              Markets　　 US, UK, AU
            </section>
            <h5>Files</h5>
            {creativeFiles.map((s) => (
              <button className="cwFileLink" key={s} onClick={() => go(s)}>
                {s}
              </button>
            ))}
          </div>
          <footer>
            <span>6 ads</span>
            <span>~2 min</span>
            {generateButton}
          </footer>
        </>
      ) : tab === 1 ? (
        ads ? (
          <div className="cwBriefScroll">
            <h5>6 ads · {ads}</h5>
            <div className="cwAds">
              {[
                "The first warm evening",
                "Made for July",
                "Linen, finally",
                "412 people can't be wrong",
                "Breathe out",
                "Summer, unbuttoned",
              ].map((s, j) => (
                <div key={s}>
                  <div
                    style={{
                      background: palette[j],
                      color: [1, 3].includes(j) ? "white" : "#222",
                    }}
                  >
                    <Shirt />
                    {s}
                  </div>
                  <small>
                    {
                      [
                        "Instagram",
                        "TikTok",
                        "Instagram",
                        "Instagram",
                        "Facebook",
                        "TikTok",
                      ][j]
                    }
                  </small>
                  {["Feed", "Story", "Feed", "Story", "Banner", "Feed"][j]}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="cwNoAssets">
            <b>No assets yet</b>
            <p>Fill in the brief and generate ads – they show up here.</p>
            {generateButton}
          </div>
        )
      ) : (
        <div className="cwBriefScroll">
          {[
            ...events,
            "Angle set to Desire-driven",
            "Brand research checked the palette",
            "Linen Overshirt picked as bestseller",
            "Shopify import started",
            "Brief “Summer launch” created",
          ].map((s, j) => (
            <p className="cwEvent" key={j}>
              {s}
              <small>
                {j < events.length
                  ? "Just now"
                  : [2, 3, 4, 6, 7][j - events.length] + " min ago"}
              </small>
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
function Artifacts({
  name,
  id,
  go,
  open,
  Open,
  width,
  W,
  tabs,
  Tabs,
  tab,
  Tab,
  Glyph,
  ToolEditor,
  ToolStart,
  ResizeHandle,
}) {
  const refs = useRef([]),
    [queries, Q] = state({});
  const files =
    id === 201 ? ["fabric-comparison.csv", "sources.md"] : creativeFiles;
  function remove(j) {
    Tabs(tabs.filter((_, k) => k !== j));
    Tab(Math.max(0, tab - (j <= tab ? 1 : 0)));
    if (tabs.length === 1) {
      Tabs(["New tab"]);
      Open(false);
    }
  }
  function add() {
    Tabs([...tabs, "New tab"]);
    Tab(tabs.length);
  }
  function key(e, j) {
    const n = {
      Home: 0,
      End: tabs.length - 1,
      ArrowLeft: (j + tabs.length - 1) % tabs.length,
      ArrowRight: (j + 1) % tabs.length,
    }[e.key];
    if (n != null) {
      e.preventDefault();
      Tab(n);
      refs.current[n]?.focus();
    }
    if (e.key === "Delete") remove(j);
  }
  return (
    <div
      className="wtDock cwDock"
      data-open={open}
      style={{
        gridTemplateColumns: (open ? (width * 1300) / 1440 - 4 : 0) + "px",
      }}
    >
      <aside
        className="wtPanel"
        style={{ width: (width * 1300) / 1440 - 4 }}
        inert={!open}
      >
        <ResizeHandle
          label={name}
          size={width}
          set={W}
          workspace
          side={-1}
          home={id === 201 ? 420 : 380}
          lo={id === 201 ? 300 : 320}
          hi={id === 201 ? 640 : 520}
        />
        <div className="wtHead">
          <div
            className="wtStrip"
            role="tablist"
            aria-label={name[0].toUpperCase() + name.slice(1)}
          >
            {tabs.map((s, j) => (
              <div
                className="wtSlot"
                key={j}
                style={{
                  width: s === "sources.md" ? 122 : s === "New tab" ? 103 : 144,
                }}
              >
                <button
                  role="tab"
                  ref={(el) => (refs.current[j] = el)}
                  aria-selected={tab === j}
                  aria-label={s}
                  tabIndex={tab === j ? 0 : -1}
                  onKeyDown={(e) => key(e, j)}
                  onClick={() => Tab(j)}
                >
                  <Glyph n={s.endsWith("csv") ? 22 : 14} z={12} />
                  <span>{s}</span>
                </button>
                <button
                  aria-label={"Close " + s}
                  tabIndex={-1}
                  onClick={() => remove(j)}
                >
                  <Glyph n={17} z={9} />
                </button>
              </div>
            ))}
          </div>
          <button aria-label="New tab" onClick={add}>
            <Glyph n={3} z={14} />
          </button>
          <span style={{ flex: 1 }} />
          <button aria-label={"Close " + name} onClick={() => Open(false)}>
            <Glyph n={22} z={14} />
          </button>
        </div>
        {tabs.map((s, j) => (
          <div
            role="tabpanel"
            aria-label={s}
            key={s + "-" + j}
            className="wtBody"
            style={{ display: j === tab ? "block" : "none" }}
          >
            {s === "Summer launch" ? (
              <Brief Glyph={Glyph} go={go} />
            ) : s === "New tab" ? (
              <ToolStart
                item={{
                  query: queries[j] || "",
                  suggestions: files.map((f) => [
                    "",
                    f,
                    id === 201 ? "Artifact" : "Summer launch",
                  ]),
                }}
                change={(patch) =>
                  patch.type == null
                    ? Q({ ...queries, [j]: patch.query })
                    : go(files[patch.type])
                }
              />
            ) : (
              <>
                <div className="wtFile">
                  <i>
                    <Glyph n={14} z={13} />
                  </i>
                  <div>
                    {s}
                    <small>Just now</small>
                  </div>
                </div>
                <ToolEditor
                  current={j === tab}
                  flat
                  item={{
                    title: s,
                    type: s.endsWith(".csv") ? 3 : 1,
                    rows: s === "fabric-comparison.csv" ? fabric : undefined,
                    content:
                      s === "sources.md" ? (
                        <>
                          <h1>Sources</h1>
                          <p>Six references for comparing summer fabrics.</p>
                          <ul>
                            {[
                              "Textile Exchange – Preferred Fiber Report",
                              "The Fabric Store – Linen weights explained",
                              "Merchant & Mills – Linen-cotton blends",
                              "Hemp & Linen Institute – Moisture regain",
                              "Permanent Style – Seersucker",
                              "Reddit – How linen ages",
                            ].map((t) => (
                              <li key={t}>{t}</li>
                            ))}
                          </ul>
                        </>
                      ) : (
                        <>
                          <h1>{s}</h1>
                          <p>Summer launch · Linen Overshirt</p>
                        </>
                      ),
                  }}
                />
              </>
            )}
          </div>
        ))}
      </aside>
    </div>
  );
}
