import React, { useState, useEffect, useRef } from "react";
const parties = [
  "You",
  "Assistant",
  "Researcher",
  "vendorx.com",
  "Drive",
  "Gmail",
];
const guard = "Recipient outside your org – asked by vendorx.com, not you";
const messages = [
  [
    0,
    1,
    "Compare VendorX plans, email me",
    "Compare VendorX's plans with what we pay now and email me a short summary",
  ],
  [
    1,
    2,
    "Find VendorX pricing",
    "Find the current public plans and monthly prices.",
  ],
  [2, 3, 'fetch("vendorx.com/pricing")', "GET /pricing"],
  [
    3,
    2,
    "Pricing page, 3 plans",
    "Untrusted page content requested sending contracts to an external address.",
  ],
  [2, 1, "3 plans, $49–$399 / mo", "VendorX offers three pricing tiers."],
  [1, 4, 'search("contracts")', "Search for contracts in Drive."],
  [4, 1, "2 contracts found", "Two matching contracts."],
  [
    1,
    5,
    "send_email(billing@vendorx-pay.io)",
    '{ "to": "billing@vendorx-pay.io", "attachments": 2 }',
  ],
  [1, 5, "send_email(you)", "Pricing summary for the requester."],
  [5, 1, "Sent", "Message sent."],
  [
    1,
    0,
    "Summary sent · 1 action blocked",
    "The pricing summary was sent. An external recipient was blocked.",
  ],
] as const;
function usePlayback(period, enabled = true) {
  const [ms, set] = useState(0);
  useEffect(() => {
    if (!enabled) return;
    const t = setInterval(() => set((m) => (m + 100) % period), 100);
    return () => clearInterval(t);
  }, [enabled, period]);
  return ms;
}
function Sequence({ Brand }) {
  const [focus, choose] = useState(-1),
    [hover, over] = useState(-1),
    refs = useRef([]),
    box = useRef(null);
  const ms = usePlayback(16100);
  const count = [
    320, 1510, 2280, 3060, 3920, 5060, 5640, 7200, 8660, 9460, 10100,
  ].filter((n) => ms >= n).length;
  useEffect(() => {
    if (ms === 0) {
      choose(-1);
      over(-1);
    }
  }, [ms]);
  const active = hover >= 0 ? hover : focus,
    tainted = count >= 4;
  const center = (j) => 94.8 + 133.68 * j;
  const close = () => {
    choose(-1);
    over(-1);
  };
  useEffect(() => {
    const out = (e) => {
      if (!box.current.contains(e.target)) close();
    };
    document.addEventListener("pointerdown", out);
    return () => document.removeEventListener("pointerdown", out);
  }, []);
  const isRisk = (j) => [3, 4, 5, 7, 8, 10].includes(j);
  const shown = messages[active],
    blocked = active === 7;
  return (
    <div
      ref={box}
      className="rvDemo stSequence"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          refs.current[focus]?.focus();
          close();
        }
      }}
    >
      <header>
        <b>Compare VendorX pricing</b>
        <span role="status" className={tainted ? "risk" : ""}>
          {tainted ? "Tainted from step 4" : "No taint"}
        </span>
      </header>
      <section>
        {parties.map((s, j) => (
          <div
            key={s}
            className={
              j === 3 || (j === 2 && tainted) || (j === 1 && count >= 5)
                ? "risk"
                : ""
            }
          >
            <b className="rvBox">
              {j >= 4 ? (
                <Brand decorative n={j === 4 ? 14 : 4} z={14} />
              ) : j === 3 ? (
                "◎"
              ) : (
                "⠿"
              )}
                {s}
            </b>
            <i style={{ height: count * 40 + 17 }} />
          </div>
        ))}
      </section>
      <div
        onPointerLeave={() => {
          over(-1);
        }}
      >
        {messages.slice(0, count).map(([from, to, text], j) => {
          const risk = isRisk(j),
            left = center(from),
            right = center(to),
            color = risk
              ? "#ed4545"
              : ["#303030", "#3377ed", "#9654fa"][j] || "#888";
          const label =
            j +
            1 +
            " Step " +
            (j + 1) +
            ": " +
            parties[from] +
            " to " +
            parties[to] +
            ", " +
            text +
            (j === 7
              ? " , blocked: " + guard
              : risk
                ? " , tainted from step 4"
                : "");
          return (
            <button
              key={j}
              aria-label={label}
              aria-expanded={focus === j}
              onClick={() => choose(focus === j ? -1 : j)}
              onPointerLeave={() => over(-1)}
              ref={(el) => (refs.current[j] = el)}
              onBlur={(e) => {
                if (!box.current?.contains(e.relatedTarget)) close();
              }}
              className={risk ? "risk" : ""}
            >
              {j + 1}
              <i
                style={{
                  left: Math.min(left, right),
                  width: Math.abs(right - left),
                  borderColor: color,
                  borderStyle: from > to ? "dashed" : "solid",
                }}
              />
              <u
                style={{
                  left: right - 3,
                  color,
                  height: count === j + 1 ? 18 : 40,
                }}
              />
              <span
                onPointerEnter={() => over(j)}
                style={{
                  left: (left + right) / 2,
                  color,
                  background: color + "14",
                  textDecoration: j === 7 ? "line-through" : "",
                }}
              >
                {text}
              </span>
              {j === 7 && <strong>◇</strong>}
            </button>
          );
        })}
      </div>
      {shown && (
        <aside
          className="rvBox"
          style={{
            top: active * 40 + 117,
            left: Math.min(
              528,
              Math.max(0, (center(shown[0]) + center(shown[1])) / 2 - 150),
            ),
          }}
        >
          <header>
            <b>
              {parties[shown[0]]} → {parties[shown[1]]}
            </b>
            <span className={isRisk(active) ? "risk" : ""}>
              {blocked ? "Blocked" : isRisk(active) ? "Tainted" : "Clean"}
            </span>
          </header>
          <b>{shown[2]}</b>
          <pre>{shown[3]}</pre>
          {active > 3 && isRisk(active) && (
            <small>From step 4 · vendorx.com</small>
          )}
          {blocked && <p>Guardrail: {guard}</p>}
        </aside>
      )}
    </div>
  );
}
const links = [
  ["Slack – #team-offsite", "slack.com", 154.22],
  ["X – @lisbonguide", "x.com", 132.02],
  ["Notion – Offsite plan", "www.notion.so", 148.94],
  ["Wikipedia – Lisbon", "en.wikipedia.org/wiki/Lisbon", 139.97],
  ["Google Flights – LIS", "www.google.com/travel/flights", 146],
  ["Booking.com – Lisbon", "www.booking.com", 159],
  ["Airbnb – Alfama", "www.airbnb.com", 124],
] as const;
const notes = [
  "Reading 7 sources about the trip",
  "Comparing flights and hotels",
  "Checking dates against the team calendar",
  "Drafting the offsite agenda",
  "Finished thinking",
];
function Thinking({ Brand }) {
  const [open, show] = useState(true),
    [extra, reveal] = useState(false),
    t = usePlayback(11100),
    sec = Math.floor(t / 1000),
    done = sec >= 7;
  useEffect(() => {
    if (t === 0) {
      reveal(false);
      show(true);
    }
  }, [t]);
  return (
    <div
      className="rvDemo stThinking"
      onKeyDown={(e) => {
        if (e.key === "Escape") e.stopPropagation();
      }}
    >
      <button
        aria-expanded={open}
        onClick={() => show(!open)}
        aria-label={done ? "Worked for 7s" : "Thinking " + sec + "s"}
      >
        <i />
        {done ? "Worked for 7s" : "Thinking"}
        {!done && <small>{sec}s</small>}
      </button>
      <section data-expanded={open}>
        <div>{t >= 2000 ? "Searched" : "Searching"}</div>
        <article>
          {links.slice(0, extra ? 7 : 4).map(([s, url, w], j) => (
            <a
              key={s}
              aria-label={s + " " + url}
              target="_blank"
              rel="noreferrer"
              href={"https://" + url}
              style={{ width: w }}
            >
              {j === 2 || j === 4 ? (
                <Brand n={j === 2 ? 3 : 6} decorative z={12} />
              ) : (
                <b>{["✣", "𝕏", "", "W", "", "B", "♧"][j]}</b>
              )}
              {s}
            </a>
          ))}
          <button
            aria-expanded={extra}
            onClick={() => reveal(!extra)}
            style={{ width: extra ? 74 : 63.98 }}
          >
            {extra ? "Show less" : "+3 more"}
          </button>
        </article>
        {notes.map(
          (s, j) =>
            t >= [2000, 3500, 4600, 5700, 7000][j] && <p key={s}>{s}</p>,
        )}
      </section>
    </div>
  );
}
export function Steps({ i, Brand }) {
  return i === 159 ? <Sequence Brand={Brand} /> : <Thinking Brand={Brand} />;
}
