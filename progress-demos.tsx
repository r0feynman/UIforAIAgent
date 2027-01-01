import React, { useState, useEffect, useRef } from "react";
function useClock(period, enabled = true) {
  const [value, tick] = useState(0);
  useEffect(() => {
    if (!enabled) return;
    const timer = setInterval(() => tick((x) => (x + 100) % period), 100);
    return () => clearInterval(timer);
  }, [period, enabled]);
  return [value, tick] as const;
}
const reviewRounds = [
  [
    "wrote the first draft, 182 words.",
    "Too long, no price in the subject",
    58,
  ],
  [
    "cut it to 96 words, price in the subject.",
    "Tone too formal for our list",
    74,
  ],
  [
    "rewrote the opening in our voice.",
    "Clear, on brand, one call to action",
    91,
  ],
] as const;
function SelfReview() {
  const [time] = useClock(18100),
    t = (time + 16900) % 18100,
    round = Math.min(2, Math.floor(t / 4100)),
    ms = t - round * 4100,
    finished = ms >= 3200,
    complete = finished && round === 2,
    phase = finished ? "Revising" : ms >= 1600 ? "Reviewing" : "Writing",
    score = reviewRounds[round - (finished ? 0 : 1)]?.[2] || "–";
  return (
    <div className="rvDemo rvBox proRounds">
      <header>
        <b>Self-review</b>Launch email for Pricing v2
        <span role="status" style={{ color: complete ? "#059839" : "#747474" }}>
          {complete
            ? "Passed in 3 rounds"
            : "Round " + (round + 1) + " · " + phase}
        </span>
      </header>
      <section>
        <div>
          <svg width="196" height="196" viewBox="0 0 196 196">
            {reviewRounds.map((_, j) => {
              const r = 63 + 10.5 * j,
                p = Math.min(1, Math.max(0, (t - 4100 * j) / 3200));
              return (
                <g
                  key={j}
                  transform="rotate(-90 98 98)"
                  strokeWidth="2"
                  fill="none"
                >
                  <circle cx="98" cy="98" r={r} stroke="#8881" />
                  {["#3687ff", "#8a51ff"].map((color, l) => {
                    const ratio = Math.max(0, Math.min(0.5, p - l * 0.5));
                    return (
                      <g
                        key={color}
                        transform={"rotate(" + l * 180 + " 98 98)"}
                      >
                        <circle
                          cx={98 - l * 3}
                          cy="98"
                          r={r + l * 3}
                          pathLength="1"
                          stroke={color}
                          strokeDasharray={ratio + " 1"}
                        />
                        {ratio > 0 && (
                          <circle
                            transform={"rotate(" + ratio * 360 + " 98 98)"}
                            cx={98 + r}
                            cy="98"
                            r="3.5"
                            fill={color}
                            stroke="white"
                          />
                        )}
                      </g>
                    );
                  })}
                </g>
              );
            })}
          </svg>
          <span className={complete ? "passed" : ""}>
            {score}
            <small>{complete ? "Passed" : "Pass 85"}</small>
          </span>
        </div>
        <article>
          <b>⠿  Writer　　 ⠿  Critic</b>
          {[0, 1, 2, 3, 4].map((j) => {
            const row = reviewRounds[j];
            return (
              <div key={j} className={complete && j === 2 ? "rvBox" : ""}>
                {row && j <= round ? (
                  <>
                    <span className="proHidden">
                      Round {j + 1}. {row[0]}
                    </span>
                    <i
                      style={{ borderColor: j === 2 ? "#17bf48" : "#9567ff" }}
                    />
                    {j < round || finished ? (
                      <>
                        {row[1]}
                        <em>
                          {j > 0 ? "+" + (row[2] - reviewRounds[j - 1][2]) : ""}
                        </em>
                        <b>{row[2]}</b>
                        <span className="proHidden">of 100</span>
                      </>
                    ) : (
                      <>
                        {phase} draft {j + 1}
                      </>
                    )}
                  </>
                ) : (
                  <u style={{ width: 155 + (j % 3) * 32 }} />
                )}
              </div>
            );
          })}
        </article>
      </section>
    </div>
  );
}
const sources = [
  {
    name: "Gmail",
    title: "Invoice INV-20418 – November retainer",
    sub: "billing@northwind.example · Nov 30",
    body: "Hi team,\n\nplease find attached |1| for the November retainer. The total due is |2|, payable by |3| by bank transfer to the account |4|.\n\nThanks,\nMara Lindqvist – |0|",
    lookup: "Books",
    fields: [
      ["vendor", "string", "Northwind Studio"],
      ["invoice_no", "string", "INV-20418", "invoice INV-20418"],
      ["amount", "number", "4280.00", "$4,280.00"],
      ["due_date", "date", "2026-12-15", "December 15, 2026"],
      ["account_last4", "string", "7731", "ending in 7731"],
      ["vendor_id", "string", "V-1182"],
      ["po_number", "string"],
    ],
  },
  {
    name: "Intercom",
    title: "My order arrived broken",
    sub: "Sam Ortega · Order help · 2 min ago",
    body: "Hey, my order #|0| arrived today and the |1| is |2| right down the middle. I'd like |3| please – I don't need a replacement.\n\nYou can reach me at |4|.",
    lookup: "Orders",
    fields: [
      ["order_id", "string", "48213"],
      ["product", "string", "Glass lamp", "glass lamp"],
      ["issue", "enum", "damaged", "cracked"],
      ["wants_refund", "boolean", "true", "my money back"],
      ["email", "string", "sam.ortega@example.com"],
      ["order_total", "number", "189.00"],
      ["photo_attached", "boolean"],
    ],
  },
  {
    name: "Acme_MSA_v3.pdf",
    title: "Master services agreement – §4 Term and fees",
    sub: "Page 2 of 14",
    body: "4.1 This Agreement starts on |0| and runs for an initial term of |1|.\n4.2 Either party may end it with |2|' written notice.\n4.3 Fees rise by no more than |3| per year, on each anniversary of the start date.",
    lookup: "CRM",
    fields: [
      ["start_date", "date", "2027-01-01", "January 1, 2027"],
      ["term_months", "number", "24", "24 months"],
      ["notice_days", "number", "60", "60 days"],
      ["fee_cap_pct", "number", "5", "5%"],
      ["account_id", "string", "ACME-0042"],
      ["auto_renews", "boolean"],
    ],
  },
];
const shades = [
  "#008aff",
  "#983bff",
  "#03ae9b",
  "#ff751c",
  "#fb1c8c",
  "#888",
  "#888",
];
function Extractor({ Brand }) {
  const [play, set] = useState(true),
    [ms, seek] = useClock(21900, play),
    [selected, pin] = useState(-1),
    [hover, highlight] = useState(-1);
  const page = Math.floor(ms / 7300),
    doc = sources[page],
    fields = doc.fields,
    n = fields.length,
    count = Math.min(n, Math.floor(((ms % 7300) + 210) / 660)),
    active = hover === -1 ? selected : hover;
  function advance(dir) {
    pin(-1);
    highlight(-1);
    set(false);
    seek(((page + dir + 3) % 3) * 7300 + 5200);
  }
  const logo =
    page === 0 ? <Brand n={4} z={16} decorative /> : page === 1 ? "☵" : "▤";
  const interact = (j) => ({
    onPointerEnter: () => highlight(j),
    onPointerLeave: () => highlight(-1),
    onClick: () => pin(selected === j ? -1 : j),
  });
  return (
    <div
      className="rvDemo proExtract"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          pin(-1);
          highlight(-1);
        }
      }}
    >
      <div className="rvBox proSource" style={{ height: page ? 230 : 290 }}>
        <header>
          <i>{logo}</i>
          <div>
            <b>{doc.name}</b>
            <small>Input</small>
          </div>
          <button
            aria-label={play ? "Pause" : "Play"}
            onClick={() => set(!play)}
          >
            {play ? "Ⅱ" : "▶"}
          </button>
        </header>
        <article>
          <b>{doc.title}</b>
          <small>{doc.sub}</small>
          <p>
            {doc.body.split("|").map((s, i) => {
              if (i % 2 === 0) return s;
              let j = +s,
                field = fields[j];
              return (
                <mark
                  key={i}
                  style={{
                    background:
                      j >= count
                        ? "transparent"
                        : shades[j] + (active === j ? "45" : "1a"),
                  }}
                  {...interact(j)}
                >
                  {field[3] || field[2]}
                </mark>
              );
            })}
          </p>
        </article>
        <footer>
          <button aria-label="Previous document" onClick={() => advance(-1)}>
            ‹
          </button>
          <span>{page + 1} / 3</span>
          <button aria-label="Next document" onClick={() => advance(1)}>
            ›
          </button>
        </footer>
      </div>
      <svg
        width="80"
        height="316"
        style={{
          position: "absolute",
          left: 374.4,
          overflow: "visible",
          pointerEvents: "none",
        }}
      >
        {fields.slice(0, Math.min(count, n - 2)).map((f, j) => {
          const y = [
              [272, 172, 192, 202, 212],
              [115, 125, 135, 155, 195],
              [113, 136, 166, 188],
            ][page][j],
            end = 73 + 36 * j + (7 - n) * 18;
          return (
            <g
              key={j}
              stroke={shades[j]}
              fill="none"
              opacity={active < 0 ? 0.55 : active === j ? 1 : 0.16}
              strokeWidth={active === j ? 2 : 1}
            >
              <path d={"M0 " + y + "C40 " + y + " 42 " + end + " 80 " + end} />
              <circle cy={y} r="3" fill="white" />
            </g>
          );
        })}
      </svg>
      <div className="rvBox proTyped">
        <header>
          <i style={{ color: "#2584ff" }}>⠿</i>
          <div>
            <b>Field extractor</b>
            <small>Typed output</small>
          </div>
          <label>
            {count === n ? n - 2 + "/" + n + " from input" : "Reading…"}
          </label>
        </header>
        <article>
          {fields.map(([name, type, value], j) => {
            const ready = j < count,
              matched = j < n - 2,
              label = !ready
                ? "reading"
                : value
                  ? value +
                    ", " +
                    (matched ? "from the input" : "looked up in " + doc.lookup)
                  : "not in input";
            return (
              <button
                key={name}
                disabled={!ready}
                aria-label={name + ": " + label}
                {...interact(j)}
                style={{
                  opacity: active < 0 || active === j ? 1 : 0.46,
                  background: active === j ? "#8881" : "",
                }}
              >
                {ready && matched && <u style={{ color: shades[j] }} />}
                <code
                  style={{ color: shades[j], background: shades[j] + "11" }}
                >
                  {name}
                </code>
                <small>{type}</small>
                {ready ? (
                  <>
                    {value}
                    <span>
                      {!value ? "Not in input" : matched ? "Input" : doc.lookup}
                    </span>
                  </>
                ) : (
                  <em />
                )}
              </button>
            );
          })}
        </article>
      </div>
    </div>
  );
}
export function ProgressDemos({ i, Brand }) {
  return i === 154 ? <SelfReview /> : <Extractor Brand={Brand} />;
}
