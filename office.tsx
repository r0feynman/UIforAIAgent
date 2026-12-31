import { portrait } from "./data";
import React, { useState, useEffect, useRef } from "react";
import { Group, useNotice, Popup } from "./insights";
import { icons } from "./assets";
import {
  services,
  mail,
  letters,
  changes,
  cases,
  suggestions,
  meetings,
} from "./office-data";
const palette = ["#1897ff", "#a253fc", "#f4509d", "#f88423", "#00b99b", "#666"];
export function Filters({ G, groups, values, set }) {
  const [expanded, show] = useState(false),
    [closed, fold] = useState([]),
    [focus, key] = useState(groups[0][0]),
    box = useRef(null),
    opener = useRef(null);
  const toggle = (name) =>
    set(
      values.includes(name)
        ? values.filter((x) => x !== name)
        : values.concat(name),
    );
  useEffect(() => {
    if (!expanded) return;
    const el = box.current.querySelector("[role=dialog]");
    el.querySelector("button:enabled")?.focus();
    const outside = (e) => {
        if (!box.current?.contains(e.target)) show(false);
      },
      escape = (e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          show(false);
          opener.current?.focus();
        }
      };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape, true);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape, true);
    };
  }, [expanded]);
  const arrows = (e) => {
    const entries = Array.from(
        e.currentTarget.querySelectorAll(":scope > section button"),
      ),
      j = entries.indexOf(document.activeElement),
      idx = {
        ArrowDown: j + 1,
        ArrowUp: j - 1,
        End: entries.length - 1,
        Home: 0,
      }[e.key];
    if (idx !== undefined) {
      e.preventDefault();
      entries[Math.max(0, Math.min(entries.length - 1, idx))]?.focus();
    }
  };
  return (
    <div className="ofFilter" ref={box}>
      <button
        className="insOutline"
        aria-label="Filter"
        aria-expanded={expanded}
        ref={opener}
        onClick={() => show(!expanded)}
      >
        <G n={18} z={13} />
        Filter
        <G n={15} z={11} />
      </button>
      {!!values.length && (
        <button aria-label="Clear filter" onClick={() => set([])}>
          ×
        </button>
      )}
      {expanded && (
        <div role="dialog" aria-label="Filter" onKeyDown={arrows}>
          <div className="insBar">
            <b>Filter</b>
            <button disabled={!values.length} onClick={() => set([])}>
              Clear all
            </button>
          </div>
          {values.map((n) => (
            <button
              className="ofChip"
              key={n}
              aria-label={"Remove " + n}
              onClick={() => toggle(n)}
            >
              {n} ×
            </button>
          ))}
          {groups.map(([title, items]) => {
            const count = items.filter((n) => values.includes(n)).length,
              hidden = closed.includes(title);
            return (
              <section key={title}>
                <button
                  aria-expanded={!hidden}
                  tabIndex={focus === title ? 0 : -1}
                  onFocus={() => key(title)}
                  onClick={() =>
                    fold(
                      hidden
                        ? closed.filter((k) => k !== title)
                        : closed.concat(title),
                    )
                  }
                >
                  <G n={hidden ? 21 : 15} z={15} />
                  {title} <small>{items.length}</small>
                  {!!count && (
                    <small>
                      {count} filter{count === 1 ? "" : "s"}
                    </small>
                  )}
                </button>
                {!hidden && (
                  <div role="group" aria-label={title}>
                    {items.map((n, i) => (
                      <button
                        role="checkbox"
                        key={n}
                        tabIndex={focus === n ? 0 : -1}
                        onFocus={() => key(n)}
                        aria-label={n}
                        aria-checked={values.includes(n)}
                        onClick={() => toggle(n)}
                      >
                        <i>{values.includes(n) ? "✓" : ""}</i>
                        <i style={{ background: palette[i % 6] }} />
                        {n}
                      </button>
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
const marks = [
  -1, 3, 2, 5, 1, 15, 12, 24, 20, -1, 14, 19, -1, 18, 22, -1, -1, -1, 21, -1,
  -1, -1,
];
function Logo({ index, size = 27 }) {
  const icon = icons[marks[index]];
  return (
    <span
      aria-hidden="true"
      className={"ofLogo ofLogo" + index}
      style={{ height: size, width: size }}
    >
      {icon ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width={size * 0.75}
          height={size * 0.75}
        >
          <path
            fill={icon[2] === "-" ? "currentColor" : "#" + icon[2]}
            d={icon[1]}
          />
        </svg>
      ) : (
        [
          "✣",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          "◆",
          "",
          "",
          "▟",
          "",
          "",
          "◍",
          "©",
          "••",
          "",
          "✕",
          "▰",
          "P",
        ][index]
      )}
    </span>
  );
}
function Integrations({ G }) {
  const [tab, select] = useState(0),
    [query, search] = useState(""),
    [connected, change] = useState([0]),
    [pending, wait] = useState([]),
    [expanded, more] = useState([]),
    [request, show] = useState(false),
    [toolName, type] = useState(""),
    [notify, status] = useNotice(),
    anchor = useRef(null),
    form = useRef(null),
    timer = useRef([]);
  useEffect(() => () => timer.current.forEach(clearTimeout), []);
  useEffect(() => {
    if (!request) return;
    const outside = (e) => {
      if (!form.current?.contains(e.target)) show(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [request]);
  function close() {
    show(false);
    anchor.current?.focus();
  }
  function connect(j) {
    const has = connected.includes(j);
    const finish = () => {
      change((xs) => (has ? xs.filter((x) => x !== j) : xs.concat(j)));
      notify(services[j][0] + (has ? " disconnected" : " connected"));
      wait((xs) => xs.filter((k) => k !== j));
    };
    if (has) finish();
    else {
      wait((xs) => xs.concat(j));
      timer.current.push(setTimeout(finish, 720));
    }
  }
  const list = services
    .map((_, i) => i)
    .filter(
      (i) =>
        (!tab || connected.includes(i) === (tab === 1)) &&
        services[i][0].toLowerCase().includes(query.trim().toLowerCase()),
    );
  return (
    <div className="insights ofPane ofApps">
      <div>
        <h2>Integrations</h2>
        <small>
          Connect the tools your team already uses and work with them right in
          the chat.
        </small>
        <div className="insBar ofAppBar">
          <Group
            tabs
            name={undefined}
            values={["All", "Connected", "Available"]}
            widths={[32, 78, 68]}
            index={tab}
            select={select}
          />
          <label className="ofSearch">
            <G n={0} z={13} />
            <input
              value={query}
              aria-label="Search integrations"
              placeholder="Search integrations"
              onChange={(e) => search(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  e.stopPropagation();
                  search("");
                }
              }}
            />
            {query && (
              <button
                aria-label="Clear"
                onClick={(e) => {
                  e.currentTarget.previousElementSibling.focus();
                  search("");
                }}
              >
                ×
              </button>
            )}
          </label>
          <div
            ref={form}
            onKeyDown={(e) => {
              if (
                e.key === "Escape" ||
                (request && e.key === "Tab" && (!toolName.trim() || e.shiftKey))
              ) {
                e.preventDefault();
                e.stopPropagation();
                close();
              }
            }}
          >
            <button
              ref={anchor}
              onClick={() => show(!request)}
              aria-expanded={request}
            >
              <G n={3} z={12} />
              Request
            </button>
            {request && (
              <form
                role="dialog"
                aria-label="Request an integration"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (toolName.trim()) {
                    close();
                    notify("Request sent – thanks!");
                    type("");
                  }
                }}
              >
                <b>Request an integration</b>
                <small>Which tool should we add next?</small>
                <input
                  aria-label="Tool name"
                  autoFocus
                  value={toolName}
                  onChange={(e) => type(e.target.value)}
                  placeholder="e.g. Pipedrive"
                />
                <button disabled={!toolName.trim()}>Send request</button>
              </form>
            )}
          </div>
        </div>
        {["Popular", "Google", "Communication"].map((section, k) => {
          const indices = list.filter(
            (i) => i >= [0, 10, 13][k] && i < [10, 13, 22][k],
          );
          if (!indices.length) return null;
          const shown =
              expanded.includes(k) || query || tab
                ? indices
                : indices.slice(0, 6),
            hidden = indices.slice(shown.length);
          return (
            <section key={k}>
              <b>{section}</b>
              <div className="ofServices">
                {shown.map((i) => {
                  let [name, body] = services[i],
                    has = connected.includes(i);
                  return (
                    <div key={i}>
                      <Logo index={i} />
                      <div>
                        <b>{name}</b>
                        <small>{body}</small>
                      </div>
                      <button
                        aria-label={(has ? "Disconnect " : "Connect ") + name}
                        className={"insOutline " + (has ? "connected" : "")}
                        aria-busy={pending.includes(i)}
                        onClick={() => {
                          if (!pending.includes(i)) connect(i);
                        }}
                      >
                        {pending.includes(i) ? (
                          "…"
                        ) : (
                          <G n={has ? 12 : 3} z={14} />
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
              {!!hidden.length && (
                <button
                  className="ofMore"
                  aria-label={
                    hidden
                      .slice(0, 2)
                      .map((i) => services[i][0])
                      .join(", ") +
                    (hidden.length > 2
                      ? " and " + (hidden.length - 2) + " more"
                      : "")
                  }
                  style={{ width: k === 0 ? 247 : 257 }}
                  onClick={() => more(expanded.concat(k))}
                >
                  {hidden.slice(0, 3).map((i) => (
                    <Logo key={i} index={i} size={19} />
                  ))}
                  <span>
                    {hidden
                      .slice(0, 2)
                      .map((i) => services[i][0])
                      .join(", ")}
                    {hidden.length > 2
                      ? " and " + (hidden.length - 2) + " more"
                      : ""}
                  </span>
                  <G n={21} z={10} />
                </button>
              )}
            </section>
          );
        })}
        {!list.length && (
          <div className="ofEmpty">
            <b>No integrations found</b>
            <small>
              Nothing matches “{query}” – try another name, or ask us to add it.
            </small>
            <button onClick={() => search("")}>Clear search</button>
          </div>
        )}
      </div>
      {status}
    </div>
  );
}
const types = ["Email", "Code", "Images", "Document", "Details"],
  agents = [
    "Support agent",
    "Code agent",
    "Design agent",
    "Legal agent",
    "Ads agent",
  ],
  ages = ["4m", "18m", "46m", "2h", "5h"];
function Preview({ mode }) {
  return (
    <div className={"ofSample ofSample" + mode}>
      <header>
        <b>■ Fieldnote</b>
        <span>Product　　 Customers　　 Pricing</span>Sign up
      </header>
      <div>
        <div>
          <strong>
            {
              [
                "Notes that write themselves up",
                "Every call, already sorted",
                "Just talk.",
              ][mode]
            }
          </strong>
          <small>
            {
              [
                "Record the call. Read the summary. Get on with it.",
                "Summaries, tasks and owners, before you hang up.",
                "Fieldnote takes it from there.",
              ][mode]
            }
          </small>
          <span>Start for free</span>
        </div>
        {mode === 1 ? (
          <div>
            <b>Weekly sync</b>
            {[
              "Send the new quote",
              "Book the venue",
              "Share Q1 numbers",
              "Reply to Dana",
            ].map((x) => (
              <div key={x}>◉　{x}</div>
            ))}
          </div>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
}
function Decisions({ G, Face }) {
  const [query, search] = useState(""),
    [filters, filter] = useState([]),
    [current, select] = useState(0),
    [decided, settle] = useState({}),
    [text, edit] = useState(mail),
    [notes, type] = useState(letters.map(() => "")),
    [notice, announce] = useState(""),
    [choice, pick] = useState(1),
    [code, view] = useState(0),
    [ratio, slide] = useState(50),
    [kept, keep] = useState([true, true, true]),
    [pending, delay] = useState(false),
    buttons = useRef([]),
    heading = useRef(null),
    timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  const all = letters.map((_, i) => i),
    rows = all.filter(
      (i) =>
        [types, agents].every(
          (group) =>
            !group.some((t) => filters.includes(t)) ||
            filters.includes(group[i]),
        ) &&
        [letters[i][0], agents[i]]
          .join(" ")
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
    ),
    queue = rows.filter((i) => !decided[i]),
    history = rows.filter((i) => decided[i]),
    done = decided[current],
    group = done ? history : queue,
    position = group.indexOf(current),
    note = notes[current];
  function move(to, focus = true) {
    if (pending || to === undefined) return;
    select(to);
    if (focus) requestAnimationFrame(() => buttons.current[to]?.focus());
  }
  function decide(yes) {
    if (pending) return;
    const result = letters[current][yes ? 5 : 3],
      next = !yes && note.trim() ? "Asked for changes" : result,
      shown = queue[position + 1] ?? queue[0],
      left = letters.length - Object.keys(decided).length - 1;
    delay(true);
    announce(next + ". " + left + " left.");
    timer.current = setTimeout(() => {
      delay(false);
      settle((prev) => ({ ...prev, [current]: next }));
      if (shown !== current) {
        move(shown, false);
        requestAnimationFrame(() => heading.current?.focus());
      }
    }, 680);
  }
  const [name, desc, no, negative, yes, positive] = letters[current];
  function link(i) {
    let old = decided[i];
    return (
      <button
        key={i}
        ref={(el) => (buttons.current[i] = el)}
        aria-current={current === i ? "true" : undefined}
        onClick={() => move(i, false)}
        onKeyDown={(e) => {
          const list = old ? history : queue,
            idx = list.indexOf(i),
            to = {
              ArrowDown: idx + 1,
              ArrowUp: idx - 1,
              Home: 0,
              End: list.length - 1,
            }[e.key];
          if (to !== undefined) {
            e.preventDefault();
            move(list[to]);
          }
        }}
      >
        <span
          className="ofGlyph"
          style={{ background: palette[i] + "19", color: palette[i] }}
        >
          <G n={[9, 8, 14, 14, 8][i]} z={13} />
        </span>
        <div>
          {letters[i][0]}
          <small>
            {old || agents[i]}　{old ? "now" : ages[i]}
          </small>
        </div>
      </button>
    );
  }
  const contract = [
    [
      "4. Term and notice",
      "This agreement runs for twelve months and renews for another twelve. Either side may end it with ",
      "30 days'",
      "60 days'",
      " written notice before the renewal date.",
    ],
    [
      "7. Customer data",
      "Fieldnote processes customer data only to provide the service. ",
      "",
      "It deletes all customer data within 30 days after the agreement ends and confirms this in writing.",
      " Subprocessors are listed in Annex B.",
    ],
    [
      "9. Liability",
      "Each side's total liability under this agreement is limited to the fees paid in the ",
      "twelve months",
      "thirty-six months",
      " before the claim. This limit doesn't apply to intent or gross negligence.",
    ],
  ];
  return (
    <div className="insights ofPane ofDecisions">
      <div className="ofQueue">
        <div className="insBar">
          <label className="ofSearch">
            <G n={0} z={13} />
            <input
              type="search"
              aria-label="Search decisions"
              placeholder="Search decisions"
              value={query}
              onChange={(e) => search(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  e.stopPropagation();
                  search("");
                }
              }}
            />
            {query && (
              <button
                aria-label="Clear"
                onClick={(e) => {
                  e.currentTarget.previousElementSibling.focus();
                  search("");
                }}
              >
                ×
              </button>
            )}
          </label>
          <Filters
            G={G}
            groups={[
              ["Type", types],
              ["Agent", agents],
            ]}
            values={filters}
            set={filter}
          />
        </div>
        {queue.map(link)}
        {!!history.length && (
          <>
            <small>Decided</small>
            {history.map(link)}
          </>
        )}
        {!rows.length && (
          <div className="ofEmpty">
            Nothing matches
            <button
              onClick={() => {
                filter([]);
                search("");
              }}
            >
              Show all
            </button>
          </div>
        )}
      </div>
      <div
        className="ofQuestion"
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.stopPropagation();
            buttons.current[current]?.focus();
          }
        }}
      >
        <div className="insBar">
          <div>
            <i style={{ color: palette[current] }}>⠿</i>　
            <b>{agents[current]}</b>　{done || "waiting " + ages[current]}
          </div>
          {position !== -1 && (
            <span>
              {position + 1} / {group.length}
            </span>
          )}
          <button
            aria-label="Previous"
            onClick={() => move(group[position - 1], false)}
          >
            <G n={7} z={13} />
          </button>
          <button
            aria-label="Next"
            onClick={() => move(group[position + 1], false)}
          >
            <G n={15} z={13} />
          </button>
        </div>
        <div className="ofScroll" key={current}>
          <h2 ref={heading} tabIndex={-1}>
            {name}
          </h2>
          <div>{desc}</div>
          {current === 0 ? (
            <>
              <div className="ofMail">
                <div>
                  <span>To</span>
                  <img
                    src={portrait(2)}
                    alt=""
                    width={17}
                    height={17}
                    style={{ borderRadius: "50%" }}
                  />
                  Dana Whitfield<small>dana@northwind.co</small>
                </div>
                <div>
                  <span>Subject</span>Re: Two hours without exports
                </div>
                <textarea
                  aria-label="Email text"
                  readOnly={!!done}
                  value={text}
                  onChange={(e) => edit(e.target.value)}
                />
              </div>
              <div className="ofReply">
                <div>
                  <img
                    src={portrait(2)}
                    alt=""
                    width={17}
                    height={17}
                    style={{ borderRadius: "50%" }}
                  />{" "}
                  Dana Whitfield　<small>Today, 9:42</small>
                </div>
                Exports were dead for two hours on the one morning I needed
                them. I had to explain to our board why the numbers were
                missing. I'd like a refund for this month.
              </div>
            </>
          ) : current === 1 ? (
            <>
              <Group
                tabs
                values={["Code", "Screenshots"]}
                name="What it's about"
                select={view}
                index={code}
              />
              {!code ? (
                changes.map(([file, p, m, lines]) => (
                  <div
                    key={file}
                    role="region"
                    aria-label={"Changes in src/checkout/" + file}
                    className="ofCode"
                  >
                    <b>
                      src/checkout/{file} {p} {m}
                    </b>
                    {lines.map(([n, s, t], i) => (
                      <pre
                        key={i}
                        className={
                          s ? "ofDiff" + (s === "+" ? "Add" : "Delete") : ""
                        }
                      >
                        {n} {s} {t}
                      </pre>
                    ))}
                  </div>
                ))
              ) : (
                <div className="ofSlide">
                  {["Paying…", "Pay $518.40"].map((pay, i) => (
                    <div
                      key={i}
                      style={
                        i
                          ? { clipPath: "inset(0 " + (100 - ratio) + "% 0 0)" }
                          : {}
                      }
                    >
                      <h2>Checkout</h2>
                      <p>Fieldnote Team, yearly　$480.00</p>
                      <p>Tax　$38.40</p>
                      <p>Total　$518.40</p>
                      <p>Card　Visa ending in 4242</p>
                      <b>{pay}</b>
                      {i
                        ? "Your card was charged twice. Contact support."
                        : "Keep this page open. You're only charged once."}
                    </div>
                  ))}
                  <input
                    aria-label="Before against After"
                    type="range"
                    value={ratio}
                    onChange={(e) => slide(+e.target.value)}
                  />
                </div>
              )}
            </>
          ) : current === 2 ? (
            <div className="ofPicks">
              <Preview mode={choice} />
              <Group
                values={["Quiet", "Split", "Dark"]}
                icons={["Quiet", "Split", "Dark"].map((x, i) => (
                  <div>
                    <Preview mode={i} />
                    {x}
                    <small>
                      {
                        [
                          "Type first, product cut off below",
                          "Agent's pick",
                          "One line and a sound wave",
                        ][i]
                      }
                    </small>
                  </div>
                ))}
                index={choice}
                select={pick}
                name="Pick one"
              />
            </div>
          ) : current === 3 ? (
            <div className="ofDoc">
              <b>Master services agreement</b>　Northwind · version 3　
              {kept.filter(Boolean).length} of 3 changes kept
              {contract.map(([head, before, a, b, after], i) => {
                const toggle = () =>
                  keep(kept.map((x, j) => (i === j ? !x : x)));
                return (
                  <section key={i}>
                    <b>{head}</b>
                    <p>
                      {before}
                      <span
                        role="button"
                        tabIndex={0}
                        aria-pressed={kept[i]}
                        onClick={toggle}
                        onKeyDown={(e) => {
                          if (["Enter", " "].includes(e.key)) {
                            e.preventDefault();
                            toggle();
                          }
                        }}
                      >
                        <del>{a}</del> <ins>{b}</ins>
                      </span>
                      {after}
                    </p>
                  </section>
                );
              })}
            </div>
          ) : (
            <div className="ofBudget">
              {[
                ["Cost per signup", "$11.20", "Target $15"],
                ["Spent", "$4,110", "of $4,200"],
                ["New budget", "$6,000", "until Dec 31"],
              ].map(([k, v, t]) => (
                <section key={k}>
                  {k}
                  <h2>{v}</h2>
                  {t}
                </section>
              ))}
              <div>
                {[38, 44, 41, 52, 58, 63, 71, 88, 94, 99, 102].map((v, j) => (
                  <span key={j}>
                    {v}
                    <i style={{ height: v * 1.7 }} />
                    {["Thu", "Fri", "Sat", "Sun", "Mon", "Tue", "Wed"][j % 7]}
                  </span>
                ))}
              </div>
              Signups per day　 Expected with $6,000
            </div>
          )}
        </div>
        <footer>
          {done ? (
            <>
              <b>{done}</b>
              <button
                onClick={() => {
                  const next = { ...decided };
                  delete next[current];
                  settle(next);
                  announce("Undone");
                }}
              >
                Undo
              </button>
            </>
          ) : (
            <>
              <textarea
                aria-label="Your own words"
                placeholder="Say what should be different…"
                value={note}
                onChange={(e) =>
                  type(
                    notes.map((x, j) => (j === current ? e.target.value : x)),
                  )
                }
              />
              <div>
                {[
                  [no, "Ask for changes", negative],
                  [yes, positive],
                ].map((options, j) => (
                  <button
                    key={j}
                    aria-disabled={pending}
                    onClick={() => decide(!!j)}
                  >
                    {options.map((v, k) => (
                      <span
                        key={k}
                        className={
                          k ===
                          (pending ? options.length - 1 : !j && note ? 1 : 0)
                            ? ""
                            : "ofHidden"
                        }
                      >
                        {v}
                      </span>
                    ))}
                  </button>
                ))}
              </div>
            </>
          )}
        </footer>
      </div>
      <span className="ofHidden" role="status">
        {notice}
      </span>
    </div>
  );
}
export function Office({ id, ...props }) {
  const Body =
    id === 240
      ? Decisions
      : id === 245
        ? Integrations
        : id === 241
          ? Evals
          : id === 255
            ? Schedule
            : null;
  return Body && <Body {...props} />;
}
const stamps = [
    "Jan 8",
    "Jan 15",
    "Jan 22",
    "Feb 3",
    "Feb 11",
    "Feb 19",
    "Mar 2",
    "Mar 9",
    "Mar 18",
    "Mar 27",
    "Apr 6",
    "Today",
  ],
  rates = [61, 64, 70, 68, 74, 79, 77, 83, 85, 81, 88, 92];
function PromptReview({ G, notify }) {
  const [selected, select] = useState(null),
    [history, set] = useState([{}]),
    [msg, say] = useState(""),
    links = useRef([]),
    box = useRef(null);
  const reviewed = history.at(-1),
    waiting = (rec) => suggestions.map((_, i) => i).filter((k) => !(k in rec)),
    left = waiting(reviewed),
    count = left.length;
  function focus(i) {
    select(i);
    requestAnimationFrame(() =>
      links.current[i]?.focus({ preventScroll: true }),
    );
  }
  function review(accept, all = false, key = false) {
    const next = { ...reviewed },
      affected = all ? left : [selected];
    for (const i of affected) next[i] = accept ? 1 : 0;
    const rest = waiting(next),
      label = all
        ? count + " suggestions"
        : "Replace “" +
          suggestions[selected][0] +
          "” with “" +
          suggestions[selected][1] +
          "”";
    set(history.concat(next));
    say(
      (accept ? "Accepted: " : "Rejected: ") +
        label +
        ". " +
        (rest.length
          ? rest.length + " suggestions left."
          : "All changes reviewed."),
    );
    if (!rest.length) {
      select(null);
      notify("Prompt changes reviewed");
    } else {
      const target = rest.find((i) => i > selected) ?? rest[0];
      if (key) focus(target);
      else select(null);
    }
  }
  function undo() {
    if (history.length < 2) return;
    const old = history.at(-2),
      ids = waiting(old);
    set(history.slice(0, -1));
    say("Undone. " + ids.length + " suggestions left.");
    focus(ids.find((i) => i in reviewed));
  }
  useEffect(() => {
    if (selected == null) return;
    const dismiss = (e) => {
        if (!box.current?.contains(e.target)) select(null);
      },
      esc = (e) => {
        if (e.key === "Escape" && box.current?.contains(e.target)) {
          e.stopPropagation();
          e.target.blur();
          select(null);
        }
      };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", esc, true);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", esc, true);
    };
  }, [selected]);
  function suggestion(i) {
    const [a, b] = suggestions[i];
    if (i in reviewed) return suggestions[i][reviewed[i]];
    return (
      <span
        ref={(el) => (links.current[i] = el)}
        role="button"
        tabIndex={0}
        aria-label={
          "Suggestion " +
          (i + 1) +
          " of 7: replace “" +
          a +
          "” with “" +
          b +
          "”. Press Y to accept, N to reject"
        }
        onFocus={() => select(i)}
        onClick={() => select(i)}
        onKeyDown={(e) => {
          const k = e.key.toLowerCase();
          if (["y", "n", "enter", " "].includes(k)) {
            e.preventDefault();
            if (k === "y" || k === "n") review(k === "y", false, true);
            else select(i);
          }
        }}
      >
        <del>{a}</del>
        <ins>{b}</ins>
      </span>
    );
  }
  function cycle(delta) {
    const j = selected == null ? (delta > 0 ? -1 : 0) : left.indexOf(selected);
    select(left[(j + count + delta) % count]);
  }
  const rect = links.current[selected]?.getBoundingClientRect(),
    bounds = box.current?.getBoundingClientRect(),
    scale = bounds?.width / 361;
  return (
    <section ref={box} className="ofPrompt">
      <small>🔹 Changes in v12 · system prompt, edited by Mara Klein</small>
      <div>
        You are a support agent for Acme. Answer the customer's question{" "}
        {suggestion(0)}. If {suggestion(1)} not {suggestion(2)}, {suggestion(3)}{" "}
        and {suggestion(4)} the ticket to a human. {suggestion(5)} link{" "}
        {suggestion(6)}.
      </div>
      {count ? (
        <footer className="insBar">
          <b>
            {count}
            <span className="ofHidden"> suggestions</span>
          </b>
          {[-1, 1].map((v) => (
            <button
              key={v}
              aria-label={v === -1 ? "Previous suggestion" : "Next suggestion"}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => cycle(v)}
            >
              <G n={v === 1 ? 21 : 25} z={13} />
            </button>
          ))}
          <button className="insOutline" onClick={() => review(false, true)}>
            Reject all
          </button>
          <button onClick={() => review(true, true)}>Accept all</button>
        </footer>
      ) : (
        <footer className="insBar">
          All changes reviewed<button onClick={undo}>Undo</button>
        </footer>
      )}
      {selected != null && rect && (
        <div
          className="insBar"
          role="group"
          aria-label="Review suggestion"
          style={{
            top: Math.max(0, (rect.top - bounds.top) / scale - 37),
            left: Math.max(
              4,
              Math.min(
                166,
                (rect.left + rect.width / 2 - bounds.left) / scale - 94,
              ),
            ),
          }}
        >
          {["Accept", "Reject"].map((n, j) => (
            <button
              key={j}
              aria-label={n + " suggestion"}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => review(!j)}
            >
              {j ? "×" : "✓"} {n}　{j ? "N" : "Y"}
            </button>
          ))}
        </div>
      )}
      <span role="status" className="ofHidden">
        {msg}
      </span>
    </section>
  );
}
function Evals({ G }) {
  const [version, change] = useState(11),
    [point, hover] = useState(null),
    [last, remember] = useState(0),
    [filter, choose] = useState(0),
    [selected, select] = useState(null),
    [progress, run] = useState(-1),
    [notify, status] = useNotice();
  const running = progress >= 0 && progress < 25,
    delta = rates[version] - rates[version - 1],
    diff = (delta < 0 ? "−" : "+") + Math.abs(delta),
    rate = rates[version] + "%",
    buttons = ["All", "Pass 22", "Partial 2", "Fail 1"];
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => run((p) => p + 1), 181);
    return () => clearInterval(id);
  }, [running]);
  useEffect(() => {
    if (progress === 25) notify("Eval finished · 92% of 25 cases passed");
  }, [progress]);
  const mark = (i) => {
      hover(i);
      remember(i);
    },
    values = [11, 10, 9, 8, 7, 6];
  return (
    <div className="insights ofPane ofEvals">
      <header className="insBar">
        <span>
          Evals　/　<b>Support reply prompt</b>
        </span>
        <Popup
          name={"v" + (version + 1) + (version === 11 ? " current" : "")}
          items={values.map((i) => (
            <span>
              v{i + 1}
              <small>
                {i === 11 ? "Current" : stamps[i]} · {rates[i]}% pass
              </small>
            </span>
          ))}
          width={version === 11 ? 91 : 54}
          selected={values.map((i) => i === version)}
          action={(j) => {
            change(values[j]);
            remember(values[j]);
          }}
        >
          <b>v{version + 1}</b>
          {version === 11 && " current"}
          <G n={15} z={10} />
        </Popup>
        <code>◈ claude-sonnet-5-5</code>
        <span>
          {running
            ? "Running " + (progress + 1) + " of 25…"
            : "Last run " + (progress === 25 ? "just now" : "2 hours ago")}
        </span>
        <button
          aria-disabled={running}
          onClick={() => {
            if (!running) run(0);
          }}
        >
          <G n={27} z={11} />
          {running ? "Running" : "Run eval"}
        </button>
      </header>
      <div className="ofStats">
        {[
          [
            "Pass rate",
            running ? (progress < 5 ? "100%" : "92%") : rate,
            "",
            diff,
            version,
          ],
          [
            "Avg score",
            running && progress < 5 ? "5.0" : "4.6",
            "/5",
            "+0.3",
            11,
          ],
          ["Latency p50", "1.2", "s", "−0.2", 11],
          ["Cost per 1k runs", "$1.84", "", "+$0.06", 11],
        ].map(([k, v, u, d, n], i) => (
          <section key={k}>
            <small>{k}</small>
            <div>
              <b>{v}</b>
              {u}
              <span
                className={i === 3 || (!i && delta < 0) ? "insLoss" : "insGain"}
              >
                {d}
              </span>{" "}
              vs v{n}
            </div>
          </section>
        ))}
      </div>
      <div className="ofEvalTop">
        <section>
          <small>Pass rate by version</small>
          <b>{rate}</b>　
          <span className={delta < 0 ? "insLoss" : "insGain"}>{diff}%</span>
          <div
            role="group"
            className="ofPlot"
            tabIndex={0}
            aria-label="Pass rate by version chart – use the arrow keys to read the values per day"
            onPointerMove={(e) => {
              let rect = e.currentTarget.getBoundingClientRect();
              mark(
                Math.max(
                  0,
                  Math.min(
                    11,
                    Math.round(((e.clientX - rect.left) / rect.width) * 11),
                  ),
                ),
              );
            }}
            onPointerLeave={() => hover(null)}
            onBlur={() => hover(null)}
            onKeyDown={(e) => {
              if (["ArrowRight", "ArrowLeft", "Escape"].includes(e.key)) {
                e.preventDefault();
                e.stopPropagation();
                if (e.key === "Escape") hover(null);
                else
                  mark(
                    Math.max(
                      0,
                      Math.min(
                        11,
                        point === null
                          ? 0
                          : point + (e.key === "ArrowRight" ? 1 : -1),
                      ),
                    ),
                  );
              }
            }}
          >
            <svg viewBox="0 0 578 126" width="100%" height="100%">
              {[0, 63, 126].map((y) => (
                <line key={y} x1="0" x2="578" y1={y} y2={y} stroke="#8882" />
              ))}
              <polyline
                fill="none"
                stroke="#128aff"
                strokeWidth="1.2"
                points={rates
                  .map((v, j) => (j * 578) / 11 + "," + (100 - v) * 1.26)
                  .join(" ")}
              />
              {point !== null && (
                <>
                  <line
                    x1={(point * 578) / 11}
                    x2={(point * 578) / 11}
                    y1="0"
                    y2="126"
                    stroke="#8888"
                    strokeDasharray="3 3"
                  />
                  <circle
                    cx={(point * 578) / 11}
                    cy={(100 - rates[point]) * 1.26}
                    r="4"
                    fill="#128aff"
                  />
                </>
              )}
            </svg>
            {[100, 50, 0].map((v) => (
              <span key={v} style={{ right: "102%", bottom: v + "%" }}>
                {v}%
              </span>
            ))}
            {[0, 6, 11].map((i) => (
              <span key={i} style={{ left: (i * 98) / 11 + "%", top: "108%" }}>
                v{i + 1}
              </span>
            ))}
            <div
              role="status"
              style={{
                left: (last * 577) / 11 + (last > 7 ? -155 : 13),
                top: (100 - rates[last]) * 1.26 - 56,
                opacity: point === null ? 0 : 1,
              }}
            >
              v{last + 1} · {stamps[last]}
              <div>
                Pass rate <b>{rates[last]}%</b>
              </div>
            </div>
          </div>
          <footer>Last 12 versions · 25 test cases · claude-sonnet-5-5</footer>
        </section>
        <PromptReview G={G} notify={notify} />
      </div>
      <div className="insBar ofCaseBar">
        <span>
          <b>Test cases</b>{" "}
          {
            cases.filter((r) => !filter || buttons[filter].startsWith(r[4]))
              .length
          }
        </span>
        <Group
          name={undefined}
          values={buttons}
          index={filter}
          select={choose}
          widths={[28, 60.5, 64, 50]}
        />
      </div>
      <table>
        <colgroup>
          {[300, 224, 315, 104, 73].map((w) => (
            <col key={w} style={{ width: w }} />
          ))}
        </colgroup>
        <thead>
          <tr>
            {["Input", "Expected", "v12 output", "Score", "Latency"].map(
              (k) => (
                <td key={k}>{k}</td>
              ),
            )}
          </tr>
        </thead>
        <tbody>
          {cases.map(([num, q, a, out, score, pts, time], i) => {
            if (filter && !buttons[filter].startsWith(score)) return null;
            const unfinished = running && i >= progress;
            return (
              <tr
                key={i}
                tabIndex={0}
                className={i === selected ? "sel" : ""}
                onClick={() => select(i === selected ? null : i)}
                onKeyDown={(e) => {
                  if (["Enter", " "].includes(e.key)) {
                    e.preventDefault();
                    e.currentTarget.click();
                  }
                }}
              >
                <td>
                  <span>TC-{num}　</span>
                  {q}
                </td>
                <td>{a}</td>
                <td>{unfinished ? "…" : out}</td>
                <td>
                  {unfinished ? (
                    i === progress ? (
                      "Running"
                    ) : (
                      "Queued"
                    )
                  ) : (
                    <b className={score}>
                      {score} {pts}
                    </b>
                  )}
                </td>
                <td>{unfinished ? "–" : time}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {status}
    </div>
  );
}
const weekdays = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ],
  calendars = [
    "Team",
    "Projects",
    "Interviews",
    "Customers",
    "Reviews",
    "Focus",
  ],
  tints = ["#168fff", "#8052ff", "#fa7b20", "#00a68f", "#fb4055", "#999"];
const dateOf = (index) => new Date(2026, 11, 28 + index, 12),
  formatDay = (index, style = {}) =>
    dateOf(index).toLocaleDateString("en-US", style),
  dayOf = (d) => Math.round((d.getTime() - dateOf(0).getTime()) / 86400000);
function Month({ G, day, choose, week = false, popup = false, close }) {
  const [cursor, set] = useState(day),
    [month, view] = useState(dateOf(day)),
    body = useRef(null);
  const first = new Date(month.getFullYear(), month.getMonth(), 1, 12),
    start = dayOf(first) - ((first.getDay() + 6) % 7);
  const step = (delta) =>
    view(new Date(month.getFullYear(), month.getMonth() + delta, 1, 12));
  useEffect(() => {
    if (popup)
      body.current
        .querySelector('[tabindex="0"]')
        ?.focus({ preventScroll: true });
  }, [cursor]);
  useEffect(() => {
    if (!popup) return;
    const hide = (e) => {
      if (!body.current.parentElement.contains(e.target)) close();
    };
    document.addEventListener("pointerdown", hide);
    return () => document.removeEventListener("pointerdown", hide);
  }, []);
  return (
    <div
      ref={body}
      role={popup ? "dialog" : undefined}
      className={"ofMonth" + (popup ? " ofFloating" : "")}
      onKeyDown={(e) => {
        if (e.key === "Escape" && popup) {
          e.stopPropagation();
          close();
          return;
        }
        const move = {
          ArrowUp: -7,
          ArrowDown: 7,
          ArrowRight: 1,
          ArrowLeft: -1,
          Home: -(dateOf(cursor).getDay() + 6) % 7,
          End: 6 - ((dateOf(cursor).getDay() + 6) % 7),
        }[e.key];
        if (move != null) {
          e.preventDefault();
          const next = cursor + move;
          set(next);
          if (next < start || next >= start + 42) view(dateOf(next));
          if (!popup)
            requestAnimationFrame(() =>
              body.current.querySelector('[tabindex="0"]')?.focus(),
            );
        }
      }}
    >
      <div className="insBar">
        <b>
          {month.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
          })}
        </b>
        {[-1, 1].map((d) => (
          <button
            key={d}
            aria-label={d < 0 ? "Previous month" : "Next month"}
            onClick={() => step(d)}
          >
            <G n={d < 0 ? 25 : 21} z={14} />
          </button>
        ))}
      </div>
      <div role="grid">
        <div role="row">
          {weekdays.map((s) => (
            <small key={s}>{s.slice(0, popup ? 2 : 1).toUpperCase()}</small>
          ))}
        </div>
        {Array.from({ length: 6 }, (_, i) => (
          <div role="row" key={i}>
            {weekdays.map((_, j) => {
              const n = start + i * 7 + j,
                d = dateOf(n),
                sel = week
                  ? Math.floor(n / 7) === Math.floor(day / 7) && j < 5
                  : day === n;
              return (
                <div role="gridcell" aria-selected={sel} key={n}>
                  <button
                    tabIndex={n === cursor ? 0 : -1}
                    aria-label={formatDay(n, {
                      weekday: "long",
                      month: "long",
                      day: "numeric",
                      year: popup ? "numeric" : undefined,
                    })}
                    className={
                      (sel ? "on " : "") +
                      (n === 2 ? "today " : "") +
                      (d.getMonth() !== month.getMonth() ? "faint" : "")
                    }
                    onClick={() => choose(n)}
                  >
                    {d.getDate()}
                  </button>
                </div>
              );
            })}
          </div>
        ))}
      </div>
      {popup && (
        <button onClick={() => choose(2)}>
          {week ? "This week" : "Today"}
        </button>
      )}
    </div>
  );
}
function People({ list, max = 3 }) {
  return (
    <span className="ofFaces">
      {list
        .slice(0, max)
        .map(([n], j) =>
          n.startsWith("Priya") ? (
            <i key={j}>PR</i>
          ) : (
            <img key={j} src={portrait(n.charCodeAt(0) % 3)} alt="" />
          ),
        )}
      {list.length > max && <i>+{list.length - max}</i>}
    </span>
  );
}
function Join({ entry }) {
  return entry.meet ? (
    <a
      href="#"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
      }}
    >
      <i className={entry.meet.includes("Zoom") ? "zoom" : ""} />
      {entry.meet}
    </a>
  ) : null;
}
function Meeting({ data, close, G }) {
  const { entry, date } = data,
    { name, users, notes, agenda } = entry,
    dlg = useRef(null);
  useEffect(() => {
    const root = dlg.current;
    (root.querySelector("a") || root.querySelector("button")).focus({
      preventScroll: true,
    });
  }, []);
  return (
    <div
      className="ofShade"
      onMouseDown={(e) => {
        if (e.currentTarget === e.target) close();
      }}
    >
      <div
        role="dialog"
        ref={dlg}
        aria-modal="true"
        aria-label={name}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.stopPropagation();
            close();
          }
          if (e.key === "Tab") {
            e.preventDefault();
            const other = dlg.current.querySelector(
              e.target.tagName === "A" ? "button" : "a",
            );
            other?.focus();
          }
        }}
      >
        <div className="insBar">
          <div>
            <b>{name}</b>
            <small>
              {formatDay(date, {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}{" "}
              · {entry.time}
            </small>
          </div>
          <button aria-label="Close" onClick={close}>
            <G n={17} z={14} />
          </button>
        </div>
        <div className="ofMeta">
          {["Starts", "Length", "Going", "Calendar"].map((v, j) => (
            <span key={v}>
              <small>{v}</small>
              {[entry.begin, entry.duration, entry.going, entry.category][j]}
            </span>
          ))}
        </div>
        <div className="ofCol">
          <div>
            {!!users.length && <small>People　{users.length}</small>}
            {users.map(([n, answer], i) => (
              <div className="insBar" key={i}>
                <People list={[[n]]} />
                {n}
                <small>{answer}</small>
              </div>
            ))}
          </div>
          <div>
            {!!agenda.length && (
              <>
                <small>Agenda</small>
                {agenda.map((n, i) => (
                  <div key={i}>
                    {i + 1}　{n}
                  </div>
                ))}
              </>
            )}
            {notes && (
              <>
                <small>Notes</small>
                {notes}
              </>
            )}
          </div>
        </div>
        {entry.meet && (
          <footer>
            <Join entry={entry} />
          </footer>
        )}
      </div>
    </div>
  );
}
function Schedule({ G }) {
  const [featuredName, pick] = useState(""),
    [day, go] = useState(2),
    [one, mode] = useState(false),
    [open, set] = useState(false),
    [modal, show] = useState(null),
    [query, search] = useState(""),
    [filters, filter] = useState([]),
    [offset, scroll] = useState(0),
    [notify, status] = useNotice(),
    anchor = useRef(null),
    dateButton = useRef(null),
    feed = useRef(null);
  const week = Math.floor(day / 7),
    monday = week * 7,
    short = (n) => formatDay(n, { day: "2-digit", month: "short" }),
    label = one
      ? formatDay(day, {
          weekday: "short",
          month: "short",
          day: "numeric",
          year: "numeric",
        })
      : short(monday) +
        " – " +
        short(monday + 4) +
        ", " +
        dateOf(monday + 4).getFullYear();
  const source = week >= -4 && week <= 5 ? meetings[Math.abs(week) % 2] : [],
    columns = one ? [weekdays[day - monday]] : weekdays.slice(0, 5),
    matches = source.filter(
      (e) =>
        columns.includes(e.day) &&
        (!filters.length || filters.includes(e.category)) &&
        e.name.toLowerCase().includes(query.trim().toLowerCase()),
    ),
    featured =
      matches.find((m) => m.name === featuredName) ||
      matches.find((m) => m.begin === "Now") ||
      matches[0];
  const view = (d) => {
      go(2);
      mode(d);
      set(false);
    },
    close = () => {
      set(false);
      dateButton.current?.focus();
    },
    reset = () => {
      search("");
      filter([]);
    };
  const openCard = (entry, date, target) => {
      anchor.current = target;
      show({ entry, date });
    },
    hide = () => {
      show(null);
      anchor.current?.focus({ preventScroll: true });
    },
    tint = (m) => ({ "--tint": tints[calendars.indexOf(m.category)] });
  return (
    <div className="insights ofPane ofSchedule">
      <header className="insBar">
        <b>Schedule</b>
        <button
          onClick={() => notify("New meeting – pick a time on the calendar")}
        >
          <G n={6} z={13} />
          New meeting
        </button>
      </header>
      <div className="insBar ofSoon">
        <span>Up next　Wednesday, Dec 30</span>
        {[-1, 1].map((delta) => (
          <button
            key={delta}
            aria-label={delta < 0 ? "Earlier meetings" : "Later meetings"}
            disabled={delta === -1 ? offset === 0 : offset === 3}
            onClick={() =>
              feed.current.scrollBy({ left: delta * 253.2, behavior: "smooth" })
            }
          >
            <G n={delta < 0 ? 25 : 21} z={12} />
          </button>
        ))}
      </div>
      <div
        className="ofNext"
        ref={feed}
        onScroll={(e) => scroll(Math.round(e.currentTarget.scrollLeft / 253.2))}
      >
        {meetings[0].slice(9, 16).map((m, j) => (
          <section key={j} style={tint(m)}>
            <button
              aria-label={[m.name, m.time, m.begin].join(", ")}
              onClick={(e) =>
                openCard(m, weekdays.indexOf(m.day), e.currentTarget)
              }
            >
              <span>{m.name}</span>
              <em>{m.begin}</em>
              <small>{m.time}</small>
            </button>
            <Join entry={m} />
            {m.name !== "Standup" && <People list={m.users} />}
          </section>
        ))}
      </div>
      <div className="insBar ofRange">
        <label className="ofSearch">
          <G n={0} z={13} />
          <input
            type="search"
            aria-label="Search"
            placeholder="Search"
            value={query}
            onChange={(e) => search(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                search("");
                e.stopPropagation();
              }
            }}
          />
          {query && (
            <button
              aria-label="Clear"
              onClick={(e) => {
                e.currentTarget.previousElementSibling.focus();
                search("");
              }}
            >
              ×
            </button>
          )}
        </label>
        <div role="group" aria-label="Range">
          <button aria-pressed={one && day === 2} onClick={() => view(true)}>
            Today
          </button>
          <button aria-pressed={!one && week === 0} onClick={() => view(false)}>
            This week
          </button>
          <div>
            <button
              ref={dateButton}
              aria-label={label + " – pick a " + (one ? "day" : "week")}
              aria-expanded={open}
              onClick={() => set(!open)}
            >
              <G n={6} z={13} />
              {label}
              <G n={15} z={10} />
            </button>
            {open && (
              <Month
                G={G}
                day={day}
                week={!one}
                popup
                choose={(n) => {
                  go(n);
                  close();
                }}
                close={close}
              />
            )}
          </div>
        </div>
        <Filters
          G={G}
          groups={[["Calendar", calendars]]}
          values={filters}
          set={filter}
        />
      </div>
      <div className="ofDates">
        <div className="ofMain">
          {!one && (
            <div className="ofDays">
              <span>
                {[-1, 1].map((d) => (
                  <button
                    key={d}
                    aria-label={d < 0 ? "Previous week" : "Next week"}
                    onClick={() => go(day + d * 7)}
                  >
                    <G n={d < 0 ? 25 : 21} z={13} />
                  </button>
                ))}
              </span>
              {columns.map((name, i) => (
                <span key={i} className={monday + i === 2 ? "current" : ""}>
                  {String(dateOf(monday + i).getDate()).padStart(2, "0")}{" "}
                  {name.slice(0, 3)}
                </span>
              ))}
            </div>
          )}
          <div className="ofGrid">
            <div>
              {Array.from({ length: 9 }, (_, i) => (
                <span key={i}>
                  {String(((8 + i) % 12) + 1).padStart(2, "0")}:00{" "}
                  {i < 3 ? "AM" : "PM"}
                </span>
              ))}
            </div>
            {columns.map((name, i) => (
              <div key={name}>
                {matches
                  .filter((m) => m.day === name)
                  .map((m, j) => {
                    const tiny = m.end - m.start < 1;
                    return (
                      <section
                        key={j}
                        className={tiny ? "tiny" : ""}
                        style={{
                          ...tint(m),
                          top: 20 + (m.start - 9) * 108.33 - (tiny ? 2 : 0),
                          height: tiny ? 25 : (m.end - m.start) * 108.33 - 11,
                        }}
                        onClick={(e) => {
                          if (one) pick(m.name);
                          openCard(
                            m,
                            monday + weekdays.indexOf(name),
                            e.currentTarget.querySelector("button"),
                          );
                        }}
                      >
                        <button
                          aria-pressed={one ? m === featured : undefined}
                          aria-label={m.name + ", " + m.day + " " + m.short}
                        >
                          {m.name}
                        </button>
                        <small>{m.short}</small>
                        {!tiny && (
                          <>
                            <People
                              list={m.users}
                              max={m.users.length === 4 ? 4 : 3}
                            />
                            <Join entry={m} />
                          </>
                        )}
                      </section>
                    );
                  })}
                {week === 0 && name === "Wednesday" && (
                  <div
                    role="img"
                    aria-label="Now, 11:20 AM"
                    className="ofNow"
                  />
                )}
              </div>
            ))}
            {!matches.length && (query || filters.length > 0) && (
              <aside>
                No meetings match {query ? "“" + query + "”" : "these filters"}.{" "}
                <button onClick={reset}>Show all</button>
              </aside>
            )}
          </div>
        </div>
        {one && (
          <aside>
            <Month key={day} G={G} day={day} choose={go} />
            {featured && (
              <section style={tint(featured)}>
                <b>{featured.name}</b>
                <small>
                  {formatDay(day, {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                  })}{" "}
                  · {featured.short}
                </small>
                {featured.users.map(([name], i) => (
                  <div key={i}>
                    <People list={[[name]]} />
                    {name.split(" · ")[0]}
                  </div>
                ))}
                <Join entry={featured} />
              </section>
            )}
          </aside>
        )}
      </div>
      {status}
      {modal && <Meeting G={G} data={modal} close={hide} />}
    </div>
  );
}
