import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { portrait } from "./data";
import { icons } from "./assets";

const nodes = [
  ["Customer", "Web chat", "Person", "Outside", "Its own", "Signed in"],
  [
    "Support agent",
    "Your agent",
    "Agent",
    "Your cloud",
    "Receives it",
    "eu-west-1",
  ],
  ["Help docs", "Vector index", "Data store", "Your cloud", "None", "Public"],
  [
    "Customers",
    "Postgres",
    "Data store",
    "Your cloud",
    "Receives it",
    "Encrypted",
  ],
  [
    "Claude",
    "Model provider",
    "Service",
    "Third parties",
    "Receives it",
    "30-day retention",
  ],
  ["Stripe", "Payments", "Service", "Third parties", "None", "PCI DSS"],
  [
    "Slack",
    "#support",
    "Service",
    "Third parties",
    "Receives it",
    "Shared channel",
  ],
];
const positions = [
  [167.13, 283.73],
  [447, 283.73],
  [447, 171.78],
  [447, 395.67],
  [726.86, 171.78],
  [726.86, 283.73],
  [726.86, 395.67],
];
const flows = [
  ["Chat message", "Personal data", "Outside → Your cloud"],
  ["Search query", "Internal", "Stays inside"],
  ["Order lookup", "Personal data", "Stays inside"],
  [
    "Prompt + order",
    "Personal data",
    "Your cloud → Third parties",
    "high",
    "Customer PII sent to the model unredacted",
    "Redact emails and addresses before the prompt, or turn on zero data retention",
  ],
  ["Refund request", "Secret", "Your cloud → Third parties"],
  [
    "Full transcript",
    "Personal data",
    "Your cloud → Third parties",
    "medium",
    "Full transcript posted to a shared channel",
    "Post a summary with a link to the ticket instead",
  ],
].map(([title, kind, boundary, risk, issue, hint], i) => {
  const from = i ? 1 : 0,
    to = i + 1;
  return {
    title,
    kind,
    boundary,
    risk,
    issue,
    hint,
    from,
    to,
    x: (positions[from][0] + positions[to][0]) / 2,
    y: (positions[from][1] + positions[to][1]) / 2,
  };
});
const routes = [
  "M251 283.73H363",
  "M447 249V206",
  "M447 318V361",
  "M531 283.73H577Q587 283.73 587 273.73V181.78Q587 171.78 597 171.78H643",
  "M531 283.73H643",
  "M531 283.73H577Q587 283.73 587 293.73V385.67Q587 395.67 597 395.67H643",
];
const glyph = {
  warn: "M10 4Q12 1 14 4L22 18Q23 21 20 21H4Q1 21 2 18ZM12 9V13M12 16V17",
  lock: "M6 10H18Q20 10 20 12V18Q20 21 17 21H7Q4 21 4 18V12Q4 10 6 10M7 10V8A5 5 0 0 1 17 8V10",
  db: "M4 6A8 3 0 1 1 20 6A8 3 0 1 1 4 6M4 6V18A8 3 0 0 0 20 18V6M4 12A8 3 0 0 0 20 12",
  link: "M4 8H18L14 4M20 16H6L10 20",
  done: "M3 12A9 9 0 1 1 21 12A9 9 0 1 1 3 12M8 12L11 15L16 9",
  border:
    "M9 3H15M9 21H15M3 9V15M21 9V15M6 3Q3 3 3 6M18 3Q21 3 21 6M3 18Q3 21 6 21M21 18Q21 21 18 21",
  facts: "M3 6H21M3 12H21M3 18H14",
  eye: "M2 12Q12 -2 22 12Q12 26 2 12M9 12A3 3 0 1 1 15 12A3 3 0 1 1 9 12",
};
function Mark({ name, size = 11 }) {
  return (
    <svg
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      aria-hidden
    >
      <path d={glyph[name]} />
    </svg>
  );
}
function Emblem({ id }) {
  const logo = icons[id === 4 ? 0 : 12];
  return (
    <span className="tmLogo" aria-hidden>
      {id === 0 ? (
        <img alt="" src={portrait(1)} />
      ) : id === 1 ? (
        <svg width="12" height="12" viewBox="0 0 12 12" fill="#478bff">
          <path d="M1 1h2.5v3H1zm4 0h2v3H5zm4 0h2v3H9zM1 5h2.5v2H1zm8 0h2v2H9z" />
        </svg>
      ) : id < 4 ? (
        <Mark name="db" size={12} />
      ) : id === 6 ? (
        <svg viewBox="0 0 12 12" width={12} height={12}>
          {["#35c5ef", "#2ab679", "#ecb12e", "#e51861"].map((color, j) => (
            <g
              key={color}
              fill={color}
              transform={"rotate(" + 90 * j + " 6 6)"}
            >
              <rect x="1" y="3.5" height="2" width="4.6" rx="1" />
              <circle cx="4.6" cy="2" r="1" />
            </g>
          ))}
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" width={11} height={11} fill={"#" + logo[2]}>
          <path d={logo[1]} />
        </svg>
      )}
    </span>
  );
}
export function ThreatModel() {
  const [active, select] = useState(-1),
    [resolved, fix] = useState<number[]>([]),
    [pulse, advance] = useState(0);
  const box = useRef<HTMLDivElement>(null),
    panel = useRef<HTMLDivElement>(null),
    triggers = useRef<HTMLButtonElement[]>([]),
    focusPanel = useRef(false);
  const risk = (i: number) =>
    resolved.includes(i) ? undefined : flows[i]?.risk;
  function close(returnFocus = false) {
    if (returnFocus) triggers.current[active]?.focus({ preventScroll: true });
    select(-1);
  }
  useLayoutEffect(() => {
    if (focusPanel.current) panel.current?.focus({ preventScroll: true });
    focusPanel.current = false;
  }, [active, resolved]);
  useEffect(() => {
    if (active !== -1) return;
    const timer = setTimeout(
      () => advance((v) => (v + 1) % flows.length),
      pulse === flows.length - 1 ? 2750 : 1450,
    );
    return () => clearTimeout(timer);
  }, [active, pulse]);
  useEffect(() => {
    if (active < 0) return;
    const away = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) select(-1);
    };
    // A pointer click on a nested row removes the focused button with its panel.
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !box.current?.contains(e.target as Node)) {
        e.stopPropagation();
        e.preventDefault();
        close(e.target === document.body);
      }
    };
    document.addEventListener("keydown", escape, true);
    document.addEventListener("pointerdown", away);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", escape, true);
    };
  }, [active]);
  const trigger = (i: number) => ({
    ref: (button: HTMLButtonElement) => {
      triggers.current[i] = button;
    },
    "aria-expanded": active === i,
    onClick: (event: React.MouseEvent) => {
      focusPanel.current = !event.detail && active !== i;
      select(active === i ? -1 : i);
    },
  });
  function flowBadge(i: number) {
    return (
      <span className={"tmBadge " + (risk(i) || "")}>
        <Mark name={risk(i) ? "warn" : "lock"} size={13} />
      </span>
    );
  }
  const n = nodes[active],
    f = flows[active - 7],
    warning = risk(active - 7);
  const fromTo = (f, arrow: string) =>
    nodes[f.from][0] + arrow + nodes[f.to][0];
  const rows = n
    ? [
        ["border", "Boundary", n[3]],
        ["eye", "Personal data", n[4]],
        ["facts", "Facts", n[5]],
      ]
    : f
      ? [
          ["border", "Boundary", f.boundary],
          ["lock", "In transit", "Encrypted"],
          ...(f.kind === "Personal data"
            ? [["eye", "Personal data", "Sent as is"]]
            : []),
        ]
      : [];
  return (
    <div
      ref={box}
      className="tmStage"
      onPointerDown={(e) => {
        if (!(e.target as Element).closest('button,[role="dialog"]')) close();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          if (active !== -1) {
            e.preventDefault();
            close(true);
          }
        }
        if (
          [
            "ArrowLeft",
            "ArrowRight",
            "ArrowDown",
            "ArrowUp",
            "End",
            "Home",
          ].includes(e.key)
        ) {
          e.stopPropagation();
          e.preventDefault();
        }
      }}
    >
      <div
        role="group"
        aria-label="Data flows of Support agent"
        className="tmMap"
      >
        <div className="tmZone">
          <span>Your cloud</span>
        </div>
        <div className="tmZone right">
          <span>Third parties</span>
        </div>
        <svg aria-hidden viewBox="0 0 894 640" className="tmPaths">
          {routes.map((d, i) => (
            <g key={d}>
              <path d={d} stroke="#c2dfff" fill="none" />
              <path
                className="tmPass"
                d={d}
                stroke="#72b7ff"
                opacity={pulse === i ? 1 : 0}
                fill="none"
              />
            </g>
          ))}
        </svg>
        {nodes.map(([name, subtitle, type, , pii, fact], i) => {
          const status = risk(i - 1),
            count = i === 1 ? 6 : 1;
          return (
            <button
              className={
                "tmCard" + (active < 0 && flows[pulse].to === i ? " lit" : "")
              }
              key={name}
              aria-label={
                name +
                ", " +
                type +
                ", " +
                count +
                " flow" +
                (count === 1 ? "" : "s") +
                (status ? ", 1 open risk" : "")
              }
              {...trigger(i)}
              style={{
                left: positions[i][0] - 83.955,
                top: positions[i][1] - 34.57,
              }}
            >
              <span className="tmHeading">
                <Emblem id={i} />
                <span>
                  <strong>{name}</strong>
                  <small>{subtitle}</small>
                </span>
              </span>
              <span className="tmFoot">
                {pii === "Receives it" && (
                  <span className="tmPill pii">PII</span>
                )}
                <span className="tmPill">{fact}</span>
                <span className={"tmCount " + (status || "")}>
                  <Mark name={status ? "warn" : "link"} size={10} />
                  {status ? 1 : count}
                </span>
              </span>
              {(i === 1
                ? ["l", "r", "t", "b"]
                : [["r", "", "b", "t", "l", "l", "l"][i]]
              ).map((side) => (
                <span key={side} className={"tmPort " + side} />
              ))}
            </button>
          );
        })}
        {flows.map((flow, i) => (
          <div
            className="tmPoint"
            key={flow.title}
            style={{ left: flow.x, top: flow.y }}
          >
            <button
              className={"tmEdge" + (active < 0 && pulse === i ? " lit" : "")}
              {...trigger(i + 7)}
              aria-label={
                flow.title +
                " from " +
                fromTo(flow, " to ") +
                (risk(i) ? ", " + risk(i) + " risk" : "")
              }
            >
              {flowBadge(i)}
            </button>
            <span className="tmTip" role="tooltip">
              {flow.title}
            </span>
          </div>
        ))}
        {active < 0 ? (
          <span className="tmAnnouncement" role="status">
            {flows[pulse].title +
              ": " +
              fromTo(flows[pulse], " to ") +
              (risk(pulse) ? " – " + flows[pulse].issue : "")}
          </span>
        ) : (
          <div
            key={active}
            className="tmPanel"
            role="dialog"
            ref={panel}
            tabIndex={-1}
            aria-label={n ? n[0] : f.title}
            style={{
              left: n
                ? Math.max(77, Math.min(570.05, positions[active][0] - 123.47))
                : f.x - 123.47,
              top: n ? positions[active][1] + 42.57 : f.y + 19.52,
            }}
          >
            <div className="tmHeading">
              {n ? (
                <Emblem id={active} />
              ) : (
                <span className={"tmLogo " + (warning || "")}>
                  <Mark name={warning ? "warn" : "lock"} />
                </span>
              )}
              <span>
                <strong>{n ? n[0] : f.title}</strong>
                <small>{n ? n[1] : fromTo(f, " → ")}</small>
              </span>
              <span
                className={
                  "tmPill " +
                  (!n && f.kind === "Personal data"
                    ? "pii"
                    : !n && f.kind === "Secret"
                      ? "medium"
                      : "")
                }
              >
                {n ? n[2] : f.kind}
              </span>
            </div>
            <div className="tmFacts">
              {rows.map(([icon, key, value]) => (
                <div key={key}>
                  <Mark name={icon} />
                  {key}
                  <span className={value === "Sent as is" ? "sent" : ""}>
                    {value}
                  </span>
                </div>
              ))}
            </div>
            {n ? (
              <div className="tmList">
                {flows.map(
                  (flow, i) =>
                    (flow.from === active || flow.to === active) && (
                      <button
                        key={flow.title}
                        onClick={(e) => {
                          focusPanel.current = !e.detail;
                          select(i + 7);
                        }}
                      >
                        {flowBadge(i)}
                        {flow.title}
                        <span>
                          {flow.to === active
                            ? "from " + nodes[flow.from][0]
                            : "to " + nodes[flow.to][0]}
                        </span>
                      </button>
                    ),
                )}
              </div>
            ) : warning ? (
              <>
                <div className={"tmIssue " + warning}>
                  <Mark name="warn" />
                  <div>
                    <strong>{f.issue}</strong>
                    <div>{f.hint}</div>
                  </div>
                </div>
                <button
                  className="tmFix"
                  onClick={() => {
                    focusPanel.current = true;
                    fix((prev) => [...prev, active - 7]);
                  }}
                >
                  <Mark name="done" />
                  Mark fixed
                </button>
              </>
            ) : (
              f.risk && (
                <div className="tmResolved" role="status">
                  <Mark name="done" />
                  Marked fixed
                </div>
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
}
