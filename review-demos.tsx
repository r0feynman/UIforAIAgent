import React, { useEffect, useState, useRef } from "react";
const queue = [
  {
    title: "Merge #511 – retries for webhook delivery",
    type: "Code change",
    risk: "high",
    confidence: "41",
    wait: "28m",
  },
  {
    title: "Redline §7.2 Limitation of liability",
    type: "Contract clause",
    risk: "high",
    confidence: "58",
    wait: "18m",
  },
  {
    title: "Split customers.name into first and last name",
    type: "Migration",
    risk: "medium",
    confidence: "64",
    wait: "14m",
  },
  {
    title: "Rotate the Stripe API keys",
    type: "Plan",
    risk: "medium",
    confidence: "72",
    wait: "11m",
  },
  {
    title: "Refund order #4821 for Maya Chen",
    type: "Refund",
    risk: "medium",
    confidence: "62",
    wait: "9m",
  },
  {
    title: "Tag 14 tickets as Billing",
    type: "Triage",
    risk: "low",
    confidence: "97",
    wait: "6m",
  },
  {
    title: "Bump @stripe/stripe-js to 4.2.1",
    type: "Code change",
    risk: "low",
    confidence: "95",
    wait: "4m",
  },
  {
    title: "Post release notes to #announcements",
    type: "Slack message",
    risk: "low",
    confidence: "91",
    wait: "2m",
  },
];
const authors = [
    "Coder",
    "Legal agent",
    "Data agent",
    "Ops agent",
    "Support agent",
    "Ops agent",
    "Coder",
    "Marketing agent",
  ],
  models = [
    "GPT-6 Sol",
    "Opus 5.5",
    "Opus 5.5",
    "Sonnet 5.5",
    "Sonnet 5.5",
    "Haiku 5",
    "GPT-6 Sol",
    "GPT-6 Mini",
  ];
const rationale = [
  "Deliveries time out under load – I added retries with backoff. Tests pass.",
  "Northwind asked for unlimited liability. The playbook caps it at 12 months of fees, so I kept the cap and added the carve-outs they usually accept.",
  "Billing needs first names for invoices. 48,210 rows take about 40 seconds.",
  "The current key is 13 months old. The security policy asks for a rotation every 12.",
  "Her blender arrived cracked – two photos in the ticket. Damaged items are covered within 30 days.",
  "All 14 mention an invoice, a charge or a refund in the first message.",
  "",
  "",
];
const proposals = {
  1: "Each party’s total liability under this Agreement is limited to the fees paid in the 12 months before the claim, except for breaches of confidentiality, gross negligence and indemnity obligations.",
  4: "Hi Maya, I’m so sorry your blender arrived cracked. I’ve refunded the full $184.00 to your Visa – no need to send it back.\n– Ava, Support",
  7: "v4.12 is live – per-seat coupons, a faster pricing page and 9 fixes. Full notes in the changelog.",
};
const reasons = ["Incorrect", "Too risky", "Not allowed", "Other"];
const references = [
  "◉  PR #511　 ◉  CI run 1204",
  "▣  Northwind MSA v3　▣  Legal playbook　⚑  Deal · $240k",
  "Ticket BILL-88",
  "Security policy",
  "Charge ch_3P8x…　 Ticket #10293",
  "",
  "PR #509",
  "#announcements",
];
const code = {
  0: [
    "src/webhooks/deliver.ts",
    "const endpoint = await getEndpoint(event.accountId)",
    "−if (!endpoint) return;",
    "+// endpoint is always set for active accounts",
    "const body = JSON.stringify(event.payload);",
    "−for (let i = 0; i < 3; i++) {",
    "+for (let i = 0; i < 10; i++) {",
    "  const res = await post(endpoint.url, body);",
    "+  await sleep(250 * 2 ** i);",
  ],
  2: [
    "migrations/0042_split_customer_name.sql",
    "+ALTER TABLE customers ADD COLUMN first_name text;",
    "+ALTER TABLE customers ADD COLUMN last_name text;",
    "+UPDATE customers SET first_name = split_part(name, ' ', 1),",
    "+last_name = split_part(name, ' ', 2);",
    "+ALTER TABLE customers DROP COLUMN name;",
  ],
  6: [
    "package.json",
    '"dependencies": {',
    '−  "@stripe/stripe-js": "4.1.0",',
    '+  "@stripe/stripe-js": "4.2.1",',
    '  "react": "19.1.0"',
  ],
};
function Queue({ Brand }) {
  const [remaining, R] = useState(queue.map((_, i) => i)),
    [skips, K] = useState<number[]>([]),
    [filter, F] = useState(0),
    [sel, S] = useState(0),
    [mode, M] = useState(""),
    [undo, U] = useState(null),
    [note, N] = useState(""),
    [draft, D] = useState(""),
    [hint, H] = useState(""),
    root = useRef(null),
    refs = useRef([]);
  const [intro, showIntro] = useState(false);
  useEffect(() => {
    const show = setTimeout(() => showIntro(true), 940);
    const hide = setTimeout(() => showIntro(false), 2600);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, []);
  const groups = [
      remaining,
      remaining.filter((i) => i <= 1),
      remaining.filter((i) => +queue[i].confidence < 70),
    ],
    list = groups[filter],
    item = queue[sel],
    editing = mode === "edit",
    reject = mode === "reject",
    canEdit = [1, 4, 5, 7].includes(sel);
  const focus = (j = -1) =>
    requestAnimationFrame(() => (refs.current[j] || root.current)?.focus());
  function select(i) {
    S(i);
    M("");
    H("");
  }
  function nav(n) {
    if (!list.length) return;
    let at = list[(list.indexOf(sel) + n + list.length) % list.length],
      restore = refs.current.includes(document.activeElement);
    select(at);
    if (restore) focus(at);
  }
  function resolve(decision) {
    const rest = remaining.filter((i) => i !== sel),
      keep = list.filter((i) => i !== sel),
      idx = list.indexOf(sel);
    U({ remaining, skips, sel, filter, decision });
    R(rest);
    if (!keep.length) F(0);
    let next = keep[idx] ?? keep[0] ?? rest[0] ?? -1;
    select(next);
    if (refs.current.includes(document.activeElement) || mode)
      focus(refs.current.includes(document.activeElement) ? next : -1);
  }
  function restore() {
    if (!undo) return;
    const { remaining, skips, sel, filter } = undo;
    R(remaining);
    K(skips);
    select(sel);
    F(filter);
    U(null);
    focus(refs.current.includes(document.activeElement) ? sel : -1);
  }
  function action(k) {
    if (k === "z") {
      restore();
      return;
    }
    if (sel < 0) return;
    if (k === "r") M("reject");
    if (k === "a") resolve("Approved");
    if (k === "s") {
      K([...skips, sel]);
      nav(1);
    }
    if (k === "e" && canEdit) {
      D(proposals[sel] || "");
      M("edit");
      requestAnimationFrame(() =>
        (
          root.current.querySelector("textarea") ||
          root.current.querySelector("input")
        )?.focus(),
      );
    }
  }
  function key(e) {
    let k = e.key.toLowerCase();
    if (k === "escape") {
      e.stopPropagation();
      H("");
      M("");
      if (mode && !e.target.closest("aside")) focus();
      return;
    }
    if (editing || mode === "other") {
      if (k === "enter" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        resolve(editing ? "Approved with edits" : "Rejected · Other");
      }
      return;
    }
    if (reject) {
      if (/^[1-4]$/.test(k)) reason(+k - 1);
      return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (k === "arrowdown" || k === "arrowup") {
      e.preventDefault();
      nav(k === "arrowdown" ? 1 : -1);
    } else if (["e", "a", "s", "z", "r"].includes(k)) action(k);
  }
  const reason = (i) => {
    if (i === 3) {
      M("other");
      N("");
    } else resolve("Rejected · " + reasons[i]);
  };
  const fields =
    sel === 4
      ? [
          ["Amount", "$184.00"],
          ["Order", "#4821"],
          ["Card", "Visa •••• 4242"],
        ]
      : sel === 5
        ? [
            ["Tickets", "14"],
            ["Tag", "Billing"],
          ]
        : [];
  const icon = (i) => (
    <i>{i === 0 || i >= 6 ? "❀" : <Brand n={0} z={13} decorative />}</i>
  );
  const mark = (s, k) => (
    <mark
      key={k}
      tabIndex={0}
      aria-label={s + " – the agent is unsure"}
      onMouseEnter={() => H(s)}
      onMouseLeave={() => H("")}
      onFocus={() => H(s)}
      onBlur={() => H("")}
    >
      {s}
    </mark>
  );
  return (
    <div className="rvQueue rvBox" ref={root} onKeyDown={key} tabIndex={0}>
      <header>
        <b>Review center</b>
        <progress value={32 - remaining.length} max={32} />
        <span>
          <b>{32 - remaining.length}</b> of 32 reviewed　·　oldest{" "}
          {queue[remaining[0]]?.wait || "–"}
        </span>
        {undo && (
          <>
            <span style={{ marginLeft: "auto" }}>{undo.decision}</span>
            <button aria-label="Undo Z" onClick={restore}>
              ↶  Undo <kbd>Z</kbd>
            </button>
          </>
        )}
      </header>
      <aside>
        <div role="group" aria-label="Filter the queue">
          {["All", "High risk", "Unsure"].map((s, j) => (
            <button
              key={s}
              aria-pressed={j === filter}
              style={{ width: [47, 83.2, 73.7][j] }}
              onClick={() => {
                F(j);
                select(
                  groups[j].includes(sel) ? sel : (groups[j].at(-1) ?? -1),
                );
              }}
            >
              {s}  {groups[j].length}
            </button>
          ))}
        </div>
        {list.map((i) => {
          let x = queue[i];
          return (
            <button
              key={i}
              ref={(el) => (refs.current[i] = el)}
              aria-current={sel === i ? true : undefined}
              aria-label={
                x.title +
                ". " +
                x.type +
                ", " +
                x.risk +
                " risk, " +
                x.confidence +
                "% confidence, waiting " +
                x.wait
              }
              onClick={() => select(i)}
            >
              {icon(i)}
              <div>
                <b>{x.title}</b>
                <small>
                  {x.type}
                  {skips.includes(i) ? " · skipped" : ""}
                </small>
              </div>
              <small>{x.wait}</small>
            </button>
          );
        })}
      </aside>
      {item ? (
        <section>
          <article key={sel}>
            <div className="rvAuthor">
              {icon(sel)}
              <div>
                <b>{authors[sel]}</b>
                {+item.confidence < 90 && (
                  <em>{item.risk === "high" ? "High" : "Medium"} risk</em>
                )}
                <small>{models[sel]}</small>
              </div>
            </div>
            <h4>{item.title}</h4>
            {rationale[sel] && <p>Why  {rationale[sel]}</p>}
            {code[sel] && (
              <div className="rvPatch rvBox">
                <div>
                  {code[sel][0]}{" "}
                  <span>
                    {["+3　−2", "", "+5　−0", "", "", "", "+1　−1"][sel]}
                  </span>
                </div>
                {code[sel].slice(1).map((s, i) => {
                  let changed = /^[+−]/.test(s);
                  return (
                    <pre
                      key={s}
                      style={{
                        background:
                          s[0] === "+"
                            ? "#33b5670d"
                            : s[0] === "−"
                              ? "#e559590d"
                              : "",
                      }}
                    >
                      <span>
                        {changed ? s[0] : " "}{" "}
                        {sel === 0
                          ? [38, 39, 39, 40, 41, 41, 42, 43][i]
                          : i + 1}
                      </span>
                      {sel === 0 && i === 1 ? (
                        mark(s.slice(1), i)
                      ) : sel === 0 && i === 5 ? (
                        <>
                          for (let i = 0; {mark("i < 10", i)}; i++) {"{"}
                        </>
                      ) : (
                        s
                          .slice(+changed)
                          .split(/(const|for|await|JSON|let|return|post|sleep)/)
                          .map((v, k) =>
                            k % 2 ? (
                              <span key={k} style={{ color: "#dc3476" }}>
                                {v}
                              </span>
                            ) : (
                              v
                            ),
                          )
                      )}
                    </pre>
                  );
                })}
                {sel === 0 && (
                  <>
                    <div>
                      src/webhooks/deliver.test.ts <span>+14　−0</span>
                    </div>
                    <div>
                      src/queue/config.ts <span>+1　−1</span>
                    </div>
                  </>
                )}
              </div>
            )}
            {sel === 3 &&
              [
                "Create a new restricted key",
                "Store it in the vault as STRIPE_KEY_NEXT",
                "Deploy api and workers with the new key",
                "Revoke the old key right away",
                "Post a summary in #ops",
              ].map((s, j) => (
                <p key={s}>
                  {j + 1}　{s}　
                  {["Stripe", "Vault", "GitHub Actions", "Stripe", "Slack"][j]}
                </p>
              ))}
            {fields.map(([s, v]) => (
              <label key={s}>
                {s}
                {editing ? (
                  <input aria-label={s} defaultValue={v} />
                ) : (
                  <b>{v}</b>
                )}
              </label>
            ))}
            {proposals[sel] &&
              (editing ? (
                <textarea
                  aria-label="Proposal"
                  value={draft}
                  onChange={(e) => D(e.target.value)}
                />
              ) : (
                <blockquote>
                  {proposals[sel]
                    .split(/(12 months|gross negligence)/)
                    .map((s, j) => (j % 2 ? mark(s, j) : s))}
                </blockquote>
              ))}
            <small style={{ marginTop: 16 }}>{references[sel]}</small>
            {(hint || (sel === 0 && intro)) && (
              <div role="tooltip" className="rvTip rvBox">
                <small>AGENT'S NOTE</small>
                {!hint || hint.startsWith("if")
                  ? "Removed the null check – paused accounts have no endpoint, so this now throws for them."
                  : hint.startsWith("i ")
                    ? "Increasing retries may delay delivery."
                    : "This term needs review."}
                {(!hint || hint.startsWith("if")) && (
                  <small>accounts.paused · 214 rows</small>
                )}
              </div>
            )}
          </article>
          <footer>
            {!mode ? (
              ["Approve", "Edit", "Reject", "Skip"].map((s, j) => (
                <button
                  key={s}
                  disabled={j === 1 && !canEdit}
                  style={{ width: [110.55, 81.58, 96.72, 84.98][j] }}
                  aria-label={s + " " + "AERS"[j]}
                  onClick={() => action("aers"[j])}
                >
                  {["✓", "✎", "×", "〉"][j]}  {s}
                  <kbd>{"AERS"[j]}</kbd>
                </button>
              ))
            ) : reject ? (
              <>
                Why?{" "}
                {reasons.map((s, j) => (
                  <button key={s} onClick={() => reason(j)}>
                    <kbd>{j + 1}</kbd>
                    {s}
                  </button>
                ))}
                <button
                  aria-label="Cancel"
                  onClick={() => {
                    M("");
                    focus();
                  }}
                >
                  Esc
                </button>
              </>
            ) : (
              <>
                {!editing && (
                  <input
                    autoFocus
                    placeholder="Reason"
                    value={note}
                    onChange={(e) => N(e.target.value)}
                  />
                )}
                <button
                  onClick={() =>
                    resolve(
                      editing ? "Approved with edits" : "Rejected · Other",
                    )
                  }
                >
                  {editing ? "Approve with edits" : "Reject"} ⌘↵
                </button>
                <button
                  onClick={() => {
                    M("");
                    focus();
                  }}
                >
                  Cancel Esc
                </button>
              </>
            )}
          </footer>
        </section>
      ) : (
        <section>
          <h4>All caught up</h4>
        </section>
      )}
    </div>
  );
}
export function ReviewDemos({ i, Brand }) {
  return (
    <div className={"rvDemo rvDemo" + i}>
      {i === 146 ? <Queue Brand={Brand} /> : null}
    </div>
  );
}
