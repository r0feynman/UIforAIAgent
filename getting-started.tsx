import React, { useState, useRef, useEffect, useLayoutEffect } from "react";
import { SlackIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
const names = [
  "Set up your workspace",
  "Connect your tools",
  "Invite your team",
  "Create your first agent",
];
const sub = [
  "Give it a name and an address your team will recognize.",
  "Your agents can read from and act in the apps you connect. Change this anytime.",
  "Work together on chats, folders and agents. They'll get an email invite.",
  "Start from a template – you can change its instructions and tools later.",
];
const tools = [
  [
    "Slack",
    "Ask your agents from any channel and get their reports there.",
    -1,
  ],
  ["Notion", "Search pages while you chat and save answers as docs.", 3],
  [
    "Google Drive",
    "Pick files from Drive and let agents read them for context.",
    14,
  ],
  ["HubSpot", "Look up contacts and deals, and log what agents find.", 15],
  [
    "Linear",
    "Turn requests from chat into issues and follow them to release.",
    2,
  ],
  [
    "Google Calendar",
    "Schedule agent runs and prepare briefs before meetings.",
    19,
  ],
];
const agents = [
  [
    "Weekly report",
    "Pulls numbers and updates from your tools into a short Monday summary.",
    "Every Monday",
  ],
  [
    "Lead research",
    "Researches new sign-ups and adds company notes to your CRM.",
    "On new leads",
  ],
  [
    "Support triage",
    "Sorts incoming requests, drafts replies and flags anything urgent.",
    "On new tickets",
  ],
];
const sizes = ["Just me", "2–10", "11–50", "51–200", "200+"];
const roles = ["Member", "Admin", "Viewer"];
const slug = (s) =>
  s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
const visit = (detail) =>
  window.dispatchEvent(new CustomEvent("gallery:navigate", { detail }));
function RadioSet({ options, choice, pick, templates = false }) {
  return (
    <div
      role="radiogroup"
      aria-label={templates ? "Agent template" : undefined}
      className={templates ? "gsAgents" : "gsSizes"}
    >
      {options.map((a, i) => (
        <button
          key={i}
          role="radio"
          aria-checked={choice === i}
          tabIndex={choice === i ? 0 : -1}
          aria-label={templates ? a.join(" ") : a}
          onClick={() => pick(i)}
          onKeyDown={(e) => {
            const n = options.length,
              j = {
                ArrowDown: (i + 1) % n,
                ArrowRight: (i + 1) % n,
                ArrowUp: (i + n - 1) % n,
                ArrowLeft: (i + n - 1) % n,
                Home: 0,
                End: n - 1,
              }[e.key];
            if (j != null && !(templates && ["Home", "End"].includes(e.key))) {
              e.preventDefault();
              pick(j);
              e.currentTarget.parentElement.children[j].focus();
            }
          }}
        >
          {templates ? (
            <>
              <i aria-hidden>{["▤", "⌕", "☷"][i]}</i>
              <strong>{a[0]}</strong>
              <p>{a[1]}</p>
              <small>{a[2]}</small>
            </>
          ) : (
            a
          )}
        </button>
      ))}
    </div>
  );
}
function Role({ role, set }) {
  const [pos, focus] = useState(-1),
    ref = useRef(null),
    menu = useRef(null);
  useLayoutEffect(() => {
    if (pos >= 0) menu.current.children[pos].focus();
  }, [pos]);
  return (
    <div
      className="gsRole"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) focus(-1);
      }}
    >
      <button
        ref={ref}
        aria-expanded={pos >= 0}
        aria-label={roles[role]}
        aria-haspopup="menu"
        onClick={() => focus(pos < 0 ? role : -1)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") focus(role);
        }}
      >
        {roles[role]} <span>⌄</span>
      </button>
      {pos >= 0 && (
        <div
          ref={menu}
          role="menu"
          onKeyDown={(e) => {
            const j = {
              ArrowDown: (pos + 1) % 3,
              ArrowUp: (pos + 2) % 3,
              Home: 0,
              End: 2,
            }[e.key];
            if (j != null) {
              e.preventDefault();
              focus(j);
            }
            if (e.key === "Escape" || e.key === "Tab") {
              e.preventDefault();
              focus(-1);
              ref.current.focus();
            }
          }}
        >
          {roles.map((r, i) => (
            <button
              key={r}
              tabIndex={-1}
              role="menuitemradio"
              aria-label={r}
              aria-checked={role === i}
              onClick={() => {
                set(i);
                focus(-1);
                ref.current.focus();
              }}
            >
              {r}
              {i === role && <span>✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
export function GettingStarted({ Brand }) {
  const [step, move] = useState(1),
    [done, save] = useState([1, 0, 0, 0]),
    [company, name] = useState("Acme"),
    [url, address] = useState("acme"),
    [size, resize] = useState(1),
    [links, connect] = useState([0]),
    [role, setRole] = useState(0),
    [emails, send] = useState(["jamie@acme.com"]),
    [value, type] = useState(""),
    [error, warn] = useState(""),
    [agent, pick] = useState(0),
    [busy, wait] = useState(false),
    [note, tell] = useState(""),
    [copied, copy] = useState(false);
  const header = useRef(null),
    input = useRef(null),
    first = useRef(true),
    manual = useRef(false);
  const label = company.trim() || "Acme",
    link = "app.workspace.ai/" + url,
    which = agents[agent][0],
    count = done.filter((x) => x === 1).length;
  useLayoutEffect(() => {
    if (!first.current) header.current.focus({ preventScroll: true });
    first.current = false;
  }, [step]);
  useEffect(() => {
    if (!busy) return;
    const timer = setTimeout(() => {
      wait(false);
      save((d) => [...d.slice(0, 3), 1]);
      move(4);
    }, 1200);
    return () => clearTimeout(timer);
  }, [busy]);
  useEffect(() => {
    if (!note && !copied) return;
    const t = setTimeout(() => {
      tell("");
      copy(false);
    }, 2700);
    return () => clearTimeout(t);
  }, [note, copied]);
  function go(i) {
    if (!busy) {
      move(i);
      warn("");
    }
  }
  function add(v) {
    const addresses = v
      .trim()
      .split(/[\s,;]+/)
      .filter(Boolean);
    const invalid = addresses.find((a) => !/^\S+@[^@\s]+\.[^@\s]+$/.test(a));
    if (invalid) {
      warn("“" + invalid + "” doesn't look like an email address.");
      return false;
    }
    type("");
    send([...new Set([...emails, ...addresses])]);
    warn("");
    return true;
  }
  function next(skip = false) {
    if (busy) return;
    if (step === 4) {
      if (!skip) visit(202);
      else {
        save([0, 0, 0, 0]);
        go(0);
        connect([]);
        send([]);
        pick(0);
        setRole(0);
        type("");
        manual.current = false;
      }
      return;
    }
    if (!skip) {
      if (!step && (!company.trim() || !url)) {
        warn("Enter a workspace name and address.");
        return;
      }
      if (step === 2 && value && !add(value)) return;
      if (step === 3) {
        wait(true);
        return;
      }
    }
    save(done.map((v, j) => (j === step ? (skip ? v || -1 : 1) : v)));
    go(step + 1);
  }
  const status = [
    label + " · " + (size ? sizes[size] + " people" : "Just you"),
    links.length + " tool" + (links.length === 1 ? "" : "s") + " connected",
    emails.length + " invite" + (emails.length === 1 ? "" : "s") + " sent",
    which,
  ];
  const action =
    step === 4
      ? "Open chat"
      : step === 3
        ? busy
          ? "Creating agent"
          : "Create agent"
        : step === 2 && emails.length
          ? "Send invites"
          : "Continue";
  const recommendations = [
    [
      "Say hello to your " + which + " agent",
      "Open a chat and give it its first task.",
      202,
    ],
    [
      "Connect more tools",
      links.length + " connected – add the rest when you need them.",
      245,
    ],
    [
      "See how your workspace is doing",
      done[2] === 1 && emails.length
        ? emails.length +
          " teammate" +
          (emails.length === 1 ? " is" : "s are") +
          " on the way."
        : "Usage, agent runs and time saved.",
      231,
    ],
  ];
  return (
    <section className="opMain gsPage">
      <header>
        <span>Home　/</span>Getting started
      </header>
      <div className="gsGrid">
        <section className="gsWork">
          {step < 4 ? (
            <small>Step {step + 1} of 4</small>
          ) : (
            <i className="gsReady">✓</i>
          )}
          <h2 ref={header} tabIndex={-1}>
            {names[step] || label + " is ready"}
          </h2>
          <p>
            {sub[step] ||
              "Your " +
                which +
                " agent is set up and waiting for its first task."}
          </p>
          {step === 0 ? (
            <div className="gsWorkspace">
              Workspace name
              <label>
                <input
                  placeholder="e.g. Acme"
                  value={company}
                  onChange={(e) => {
                    name(e.target.value);
                    if (!manual.current) address(slug(e.target.value));
                  }}
                />
              </label>
              Workspace URL
              <label>
                <span>app.workspace.ai/</span>
                <input
                  placeholder="acme"
                  value={url}
                  onChange={(e) => {
                    manual.current = true;
                    address(slug(e.target.value));
                  }}
                />
              </label>
              <p>
                {error ||
                  (url
                    ? "Your team signs in at " + link
                    : "Letters, numbers and dashes")}
              </p>
              How many people will use it?
              <RadioSet options={sizes} choice={size} pick={resize} />
            </div>
          ) : step === 1 ? (
            <div className="gsApps opBorder">
              {tools.map(([s, desc, n], j) => (
                <label key={s}>
                  <i>
                    {j ? (
                      <Brand n={n} z={14} />
                    ) : (
                      <HugeiconsIcon
                        icon={SlackIcon}
                        size={15}
                        color="#19a9bd"
                      />
                    )}
                  </i>
                  <div>
                    {s}
                    {links.includes(j) && <b>Connected</b>}
                    <p>{desc}</p>
                  </div>
                  <input
                    type="checkbox"
                    role="switch"
                    aria-label={"Connect " + s}
                    checked={links.includes(j)}
                    onChange={() =>
                      connect(
                        links.includes(j)
                          ? links.filter((x) => x !== j)
                          : [...links, j],
                      )
                    }
                  />
                </label>
              ))}
            </div>
          ) : step === 2 ? (
            <div className="gsInvite">
              Email addresses
              <div>
                <section>
                  {emails.map((mail, j) => (
                    <span key={mail}>
                      <i>{mail[0].toUpperCase()}</i>
                      {mail}
                      <button
                        tabIndex={-1}
                        aria-label={"Remove " + mail}
                        onClick={() => {
                          send(emails.filter((x) => x !== mail));
                          input.current.focus();
                        }}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                  <input
                    aria-label="Email addresses"
                    ref={input}
                    value={value}
                    onChange={(e) => {
                      const v = e.target.value;
                      if (/[, ]$/.test(v)) add(v);
                      else type(v);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === ",") {
                        e.preventDefault();
                        add(value);
                      }
                    }}
                  />
                </section>
                <Role role={role} set={setRole} />
              </div>
              <p>
                {error || "Separate several addresses with a comma or space."}
              </p>
              Or share an invite link
              <section>
                {link}/join
                <button
                  className="gsSmall"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(
                        "https://" + link + "/join",
                      );
                      copy(true);
                    } catch {
                      tell("Select the link to copy it");
                    }
                  }}
                >
                  {copied ? "Copied" : "Copy link"}
                </button>
              </section>
            </div>
          ) : step === 3 ? (
            <RadioSet templates options={agents} choice={agent} pick={pick} />
          ) : (
            <div className="gsFinish opBorder">
              {recommendations.map(([a, b, id]) => (
                <button
                  key={id}
                  aria-label={a + " " + b}
                  onClick={() => visit(id)}
                >
                  <div>
                    {a}
                    <p>{b}</p>
                  </div>
                  ›
                </button>
              ))}
            </div>
          )}
          <footer>
            <button onClick={() => next(true)}>
              {step === 4 ? "Start over" : "Skip for now"}
            </button>
            {!!step && step < 4 && (
              <button
                className="gsSmall"
                disabled={busy}
                aria-label="Back"
                onClick={() => go(step - 1)}
              >
                ‹  Back
              </button>
            )}
            <button
              className="gsSmall"
              aria-label={action}
              onClick={() => next()}
            >
              {action}
              {step < 3 || step === 4 ? "  ›" : ""}
            </button>
          </footer>
        </section>
        <aside>
          <small>Getting started</small>
          <h3>Welcome to {label}, Alex</h3>
          <p>A few quick steps – about two minutes.</p>
          <div className="gsProgress">
            <div>
              <i style={{ width: count * 25 + "%" }} />
            </div>
            {count} of 4 done
          </div>
          {[
            "Workspace",
            "Connect your tools",
            "Invite your team",
            "Your first agent",
          ].map((s, j) => {
            const msg =
              done[j] === 1
                ? status[j]
                : j === step
                  ? "In progress"
                  : done[j] === -1
                    ? "Skipped – pick it up anytime"
                    : j === 2
                      ? "Under a minute"
                      : "About 1 min";
            return (
              <button
                key={s}
                aria-current={step === j ? "step" : undefined}
                aria-label={s + " " + msg}
                onClick={() => go(j)}
              >
                <i>{done[j] === 1 ? "✓" : ""}</i>
                <div>
                  {s}
                  <p>{msg}</p>
                </div>
              </button>
            );
          })}
          <button
            aria-label="Need a hand? Book a free 15-minute setup call"
            onClick={() => tell("We'll email you a link to book the call")}
          >
            <i>☏</i>
            <div>
              Need a hand?<p>Book a free 15-minute setup call</p>
            </div>
          </button>
        </aside>
      </div>
      {note && (
        <div role="status" className="gsNotice">
          {note}
        </div>
      )}
    </section>
  );
}
