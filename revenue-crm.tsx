import React, { useEffect, useRef, useState } from "react";
import { Group, Popup, useNotice } from "./insights";
import { icons } from "./assets";
const views = [
  {
    name: "Company CRM",
    headings: [
      "Company",
      "Category",
      "Domain",
      "Owner",
      "Value",
      "Stage",
      "Last contact",
    ],
    rows: [
      [
        "Notion",
        "Productivity",
        "notion.so",
        "Mara Klein",
        "48,000",
        "Negotiation",
        "Today",
      ],
      [
        "Linear",
        "Planning",
        "linear.app",
        "Jonas Weber",
        "12,500",
        "Proposal",
        "Yesterday",
      ],
      ["Figma", "Design", "figma.com", "Mara Klein", "86,000", "Won", "Mar 6"],
      [
        "Stripe",
        "Payments",
        "stripe.com",
        "Lea Braun",
        "124,000",
        "Qualified",
        "Mar 5",
      ],
      [
        "Shopify",
        "E-commerce",
        "shopify.com",
        "Jonas Weber",
        "9,800",
        "New",
        "Mar 4",
      ],
      [
        "Vercel",
        "Developer Tools",
        "vercel.com",
        "Lea Braun",
        "62,000",
        "Proposal",
        "Mar 3",
      ],
      [
        "Airtable",
        "Productivity",
        "airtable.com",
        "Mara Klein",
        "37,500",
        "Qualified",
        "Mar 1",
      ],
      [
        "HubSpot",
        "CRM",
        "hubspot.com",
        "Tom Fischer",
        "21,000",
        "New",
        "Feb 27",
      ],
      [
        "ClickUp",
        "Planning",
        "clickup.com",
        "Tom Fischer",
        "6,400",
        "Lost",
        "Feb 25",
      ],
      [
        "Webflow",
        "Design",
        "webflow.com",
        "Lea Braun",
        "18,900",
        "Negotiation",
        "Feb 24",
      ],
    ],
  },
  {
    name: "Deals",
    headings: ["Deal", "Stage", "Amount", "Probability", "Close date", "Owner"],
    rows: [
      [
        "Notion – Team plan",
        "Negotiation",
        "$48,000",
        "70%",
        "Apr 12",
        "Mara Klein",
      ],
      [
        "Linear – Team plan",
        "Proposal",
        "$12,500",
        "50%",
        "Apr 30",
        "Jonas Weber",
      ],
      [
        "Figma – Enterprise plan",
        "Won",
        "$86,000",
        "100%",
        "Mar 2",
        "Mara Klein",
      ],
      [
        "Stripe – Enterprise plan",
        "Qualified",
        "$124,000",
        "30%",
        "May 15",
        "Lea Braun",
      ],
      ["Shopify – Team plan", "New", "$9,800", "10%", "Jun 1", "Jonas Weber"],
      [
        "Vercel – Enterprise plan",
        "Proposal",
        "$62,000",
        "50%",
        "Apr 18",
        "Lea Braun",
      ],
      [
        "Airtable – Team plan",
        "Qualified",
        "$37,500",
        "30%",
        "May 3",
        "Mara Klein",
      ],
      ["HubSpot – Team plan", "New", "$21,000", "10%", "Jun 20", "Tom Fischer"],
      ["ClickUp – Team plan", "Lost", "$6,400", "0%", "Feb 28", "Tom Fischer"],
      [
        "Webflow – Team plan",
        "Negotiation",
        "$18,900",
        "70%",
        "Apr 25",
        "Lea Braun",
      ],
    ],
  },
  {
    name: "Contacts",
    headings: ["Name", "Company", "Role", "Email", "Owner", "Last contact"],
    rows: [
      [
        "Nina Hartmann",
        "Notion",
        "Founder",
        "nina@notion.so",
        "Mara Klein",
        "Today",
      ],
      [
        "Omar Haddad",
        "Linear",
        "Head of Ops",
        "omar@linear.app",
        "Jonas Weber",
        "Yesterday",
      ],
      [
        "Sofia Lind",
        "Figma",
        "VP Sales",
        "sofia@figma.com",
        "Mara Klein",
        "Mar 6",
      ],
      [
        "Daniel Okafor",
        "Stripe",
        "Procurement",
        "daniel@stripe.com",
        "Lea Braun",
        "Mar 5",
      ],
      [
        "Clara Wenzel",
        "Shopify",
        "Head of Design",
        "clara@shopify.com",
        "Jonas Weber",
        "Mar 4",
      ],
      [
        "Ravi Mehta",
        "Vercel",
        "Founder",
        "ravi@vercel.com",
        "Lea Braun",
        "Mar 3",
      ],
      [
        "Elena Rossi",
        "Airtable",
        "Head of Ops",
        "elena@airtable.com",
        "Mara Klein",
        "Mar 1",
      ],
      [
        "Jakob Berg",
        "HubSpot",
        "VP Sales",
        "jakob@hubspot.com",
        "Tom Fischer",
        "Feb 27",
      ],
      [
        "Mei Tanaka",
        "ClickUp",
        "Procurement",
        "mei@clickup.com",
        "Tom Fischer",
        "Feb 25",
      ],
      [
        "Lucas Moreau",
        "Webflow",
        "Head of Design",
        "lucas@webflow.com",
        "Lea Braun",
        "Feb 24",
      ],
    ],
  },
  {
    name: "Renewals",
    headings: ["Account", "Plan", "Seats", "ARR", "Renews", "Health", "Owner"],
    rows: [
      ["Notion", "Business", "53", "$48,000", "May 1", "Healthy", "Mara Klein"],
      ["Linear", "Team", "14", "$12,500", "Jun 14", "Healthy", "Jonas Weber"],
      [
        "Figma",
        "Enterprise",
        "96",
        "$86,000",
        "Jul 3",
        "At risk",
        "Mara Klein",
      ],
      [
        "Stripe",
        "Enterprise",
        "138",
        "$124,000",
        "Aug 22",
        "Healthy",
        "Lea Braun",
      ],
      ["Shopify", "Team", "11", "$9,800", "Sep 9", "Watch", "Jonas Weber"],
      [
        "Vercel",
        "Enterprise",
        "69",
        "$62,000",
        "Oct 1",
        "Healthy",
        "Lea Braun",
      ],
      [
        "Airtable",
        "Business",
        "42",
        "$37,500",
        "Nov 18",
        "Healthy",
        "Mara Klein",
      ],
      [
        "HubSpot",
        "Business",
        "23",
        "$21,000",
        "Dec 5",
        "At risk",
        "Tom Fischer",
      ],
      ["ClickUp", "Team", "7", "$6,400", "Jan 12", "Healthy", "Tom Fischer"],
      ["Webflow", "Business", "21", "$18,900", "Feb 2", "Watch", "Lea Braun"],
    ],
  },
];
const charts = [
  [
    [
      [
        "Mon, Mar 3",
        ["Organic", "$4.2k"],
        ["Paid ads", "$3.6k"],
        ["Referral", "$1.8k"],
        ["Email", "$1.2k"],
      ],
      [
        "Tue, Mar 4",
        ["Organic", "$4.7k"],
        ["Paid ads", "$3.3k"],
        ["Referral", "$2.3k"],
        ["Email", "$1.1k"],
      ],
      [
        "Wed, Mar 5",
        ["Paid ads", "$4.4k"],
        ["Organic", "$3.9k"],
        ["Referral", "$2k"],
        ["Email", "$1.7k"],
      ],
      [
        "Thu, Mar 6",
        ["Paid ads", "$4.8k"],
        ["Organic", "$4.6k"],
        ["Email", "$2.1k"],
        ["Referral", "$1.5k"],
      ],
      [
        "Fri, Mar 7",
        ["Organic", "$5.4k"],
        ["Paid ads", "$4k"],
        ["Referral", "$2.4k"],
        ["Email", "$1.6k"],
      ],
      [
        "Sat, Mar 8",
        ["Organic", "$5.1k"],
        ["Paid ads", "$4.5k"],
        ["Referral", "$2.2k"],
        ["Email", "$1.3k"],
      ],
      [
        "Sun, Mar 9",
        ["Organic", "$5.9k"],
        ["Paid ads", "$4.2k"],
        ["Referral", "$2.7k"],
        ["Email", "$1.5k"],
      ],
    ],
    [
      ["Mon, Mar 3", ["This week", "1.8k"], ["Last week", "1.6k"]],
      ["Tue, Mar 4", ["This week", "2.1k"], ["Last week", "1.7k"]],
      ["Wed, Mar 5", ["This week", "2k"], ["Last week", "1.9k"]],
      ["Thu, Mar 6", ["This week", "2.5k"], ["Last week", "1.8k"]],
      ["Fri, Mar 7", ["This week", "2.7k"], ["Last week", "2k"]],
      ["Sat, Mar 8", ["This week", "2.4k"], ["Last week", "1.9k"]],
      ["Sun, Mar 9", ["This week", "3k"], ["Last week", "2.1k"]],
    ],
    [
      ["Mon, Mar 3", ["This week", "$118"], ["Last week", "$112"]],
      ["Tue, Mar 4", ["This week", "$124"], ["Last week", "$115"]],
      ["Wed, Mar 5", ["This week", "$121"], ["Last week", "$119"]],
      ["Thu, Mar 6", ["This week", "$132"], ["Last week", "$117"]],
      ["Fri, Mar 7", ["This week", "$129"], ["Last week", "$121"]],
      ["Sat, Mar 8", ["This week", "$137"], ["Last week", "$120"]],
      ["Sun, Mar 9", ["This week", "$141"], ["Last week", "$124"]],
    ],
  ],
  [
    [
      [
        "Feb 9",
        ["Organic", "$18.1k"],
        ["Paid ads", "$16.7k"],
        ["Referral", "$8.4k"],
        ["Email", "$5.2k"],
      ],
      [
        "Feb 14",
        ["Organic", "$22k"],
        ["Paid ads", "$14.7k"],
        ["Referral", "$9.4k"],
        ["Email", "$4.3k"],
      ],
      [
        "Feb 19",
        ["Paid ads", "$17.3k"],
        ["Organic", "$16.4k"],
        ["Referral", "$8k"],
        ["Email", "$7.4k"],
      ],
      [
        "Feb 24",
        ["Paid ads", "$20.3k"],
        ["Organic", "$18.1k"],
        ["Email", "$9.8k"],
        ["Referral", "$6.9k"],
      ],
      [
        "Mar 1",
        ["Organic", "$24.3k"],
        ["Paid ads", "$18.7k"],
        ["Referral", "$10.9k"],
        ["Email", "$6.7k"],
      ],
      [
        "Mar 5",
        ["Organic", "$23.5k"],
        ["Paid ads", "$19.2k"],
        ["Referral", "$8.7k"],
        ["Email", "$5.2k"],
      ],
      [
        "Mar 9",
        ["Organic", "$23.8k"],
        ["Paid ads", "$16.5k"],
        ["Referral", "$11.2k"],
        ["Email", "$6.8k"],
      ],
    ],
    [
      ["Feb 9", ["This week", "7.8k"], ["Last week", "7.6k"]],
      ["Feb 14", ["This week", "10k"], ["Last week", "7.7k"]],
      ["Feb 19", ["This week", "8.2k"], ["Last week", "7.4k"]],
      ["Feb 24", ["This week", "9.8k"], ["Last week", "7.6k"]],
      ["Mar 1", ["This week", "12.2k"], ["Last week", "9.4k"]],
      ["Mar 5", ["This week", "11k"], ["Last week", "8.3k"]],
      ["Mar 9", ["This week", "11.9k"], ["Last week", "8.2k"]],
    ],
    [
      ["Feb 9", ["This week", "$118"], ["Last week", "$112"]],
      ["Feb 14", ["This week", "$124"], ["Last week", "$115"]],
      ["Feb 19", ["This week", "$121"], ["Last week", "$119"]],
      ["Feb 24", ["This week", "$132"], ["Last week", "$117"]],
      ["Mar 1", ["This week", "$129"], ["Last week", "$121"]],
      ["Mar 5", ["This week", "$137"], ["Last week", "$120"]],
      ["Mar 9", ["This week", "$141"], ["Last week", "$124"]],
    ],
  ],
  [
    [
      [
        "Dec 10",
        ["Organic", "$54.2k"],
        ["Paid ads", "$50k"],
        ["Referral", "$25.1k"],
        ["Email", "$15.7k"],
      ],
      [
        "Dec 25",
        ["Organic", "$66k"],
        ["Paid ads", "$44.2k"],
        ["Referral", "$28.3k"],
        ["Email", "$12.9k"],
      ],
      [
        "Jan 9",
        ["Paid ads", "$51.9k"],
        ["Organic", "$49.2k"],
        ["Referral", "$24k"],
        ["Email", "$22.2k"],
      ],
      [
        "Jan 24",
        ["Paid ads", "$60.9k"],
        ["Organic", "$54.4k"],
        ["Email", "$29.5k"],
        ["Referral", "$20.6k"],
      ],
      [
        "Feb 8",
        ["Organic", "$72.8k"],
        ["Paid ads", "$56.2k"],
        ["Referral", "$32.6k"],
        ["Email", "$20k"],
      ],
      [
        "Feb 23",
        ["Organic", "$70.5k"],
        ["Paid ads", "$57.7k"],
        ["Referral", "$26.1k"],
        ["Email", "$15.4k"],
      ],
      [
        "Mar 9",
        ["Organic", "$71.3k"],
        ["Paid ads", "$49.4k"],
        ["Referral", "$33.7k"],
        ["Email", "$20.4k"],
      ],
    ],
    [
      ["Dec 10", ["This week", "23.5k"], ["Last week", "22.9k"]],
      ["Dec 25", ["This week", "30.1k"], ["Last week", "23k"]],
      ["Jan 9", ["This week", "24.7k"], ["Last week", "22.2k"]],
      ["Jan 24", ["This week", "29.3k"], ["Last week", "22.7k"]],
      ["Feb 8", ["This week", "36.5k"], ["Last week", "28.3k"]],
      ["Feb 23", ["This week", "33k"], ["Last week", "24.9k"]],
      ["Mar 9", ["This week", "35.7k"], ["Last week", "24.7k"]],
    ],
    [
      ["Dec 10", ["This week", "$118"], ["Last week", "$112"]],
      ["Dec 25", ["This week", "$124"], ["Last week", "$115"]],
      ["Jan 9", ["This week", "$121"], ["Last week", "$119"]],
      ["Jan 24", ["This week", "$132"], ["Last week", "$117"]],
      ["Feb 8", ["This week", "$129"], ["Last week", "$121"]],
      ["Feb 23", ["This week", "$137"], ["Last week", "$120"]],
      ["Mar 9", ["This week", "$141"], ["Last week", "$124"]],
    ],
  ],
] as const;
const ranges = ["Last 7 days", "Last 30 days", "Last 90 days"];
const overview = [
  [
    "Gross revenue",
    "12.5%",
    ["$96,412", "$414,572", "$1,243,715"],
    [9, 13, 11, 17, 14, 18, 20],
  ],
  [
    "Active customers",
    "8.2%",
    ["2,847", "5,904", "10,225"],
    [12, 12, 14, 14, 16, 16, 18],
  ],
  [
    "Conversion",
    "0.4%",
    ["3.24%", "3.28%", "3.38%"],
    [17, 12, 15, 20, 15, 17, 19],
  ],
  ["Refund rate", "0.3%", ["1.8%", "1.8%", "1.9%"], [18, 16, 16, 13, 13, 9, 8]],
] as const;
function RevenueMovement({ value, down = false }) {
  return (
    <span className="revChange">
      <span aria-hidden="true">{down ? "▾" : "▴"}</span> {value}
    </span>
  );
}
function usePoint() {
  const [hover, at] = useState(-1),
    [current, show] = useState(0);
  function set(j) {
    show(j);
    at(j);
  }
  return {
    hover,
    current,
    gestures: {
      tabIndex: 0,
      onMouseMove(e) {
        let r = e.currentTarget.getBoundingClientRect();
        set(
          Math.round(
            Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * 6,
          ),
        );
      },
      onMouseLeave() {
        at(-1);
      },
      onBlur() {
        at(-1);
      },
      onKeyDown(e) {
        let j = {
          ArrowLeft: hover < 0 ? 6 : current - 1,
          ArrowRight: hover < 0 ? 0 : current + 1,
          Home: 0,
          End: 6,
          Escape: -1,
        }[e.key];
        if (j == null) return;
        e.preventDefault();
        e.stopPropagation();
        if (e.key === "Escape") at(-1);
        else set(Math.min(6, Math.max(0, j)));
      },
    },
  };
}
function RevenueCard({ index: i, period }) {
  const [name, delta, values, heights] = overview[i],
    { hover, gestures } = usePoint();
  return (
    <div className="revCard" style={{ animationDelay: 35 * i + "ms" }}>
      <span>{name}</span>
      <strong>{values[period]}</strong>
      <RevenueMovement value={delta} down={i === 3} />
      <div
        className="revenueBars"
        role="group"
        aria-label={name + " by day – use the arrow keys to read the values"}
        {...gestures}
      >
        {heights.map((height, j) => (
          <div
            key={j}
            style={{
              height,
              opacity: hover === -1 || j === hover ? 1 : 0.35,
              animationDelay: 18 * j + "ms",
            }}
          />
        ))}
      </div>
    </div>
  );
}
const lineNames = [
  "Revenue by channel",
  "Sessions over time",
  "Average order value",
];
const colors = {
  Organic: "#2185ff",
  "Paid ads": "#ff2f99",
  Referral: "#b434ff",
  Email: "#00bea4",
  "This week": "#2185ff",
  "Last week": "#a9cbff",
};
const dates = [
  ["Mar 3", "Mar 6", "Mar 9"],
  ["Feb 9", "Feb 24", "Mar 9"],
  ["Dec 10", "Jan 24", "Mar 9"],
];
const stats = [
  [
    ["$96.4k", "$7.9k", 6],
    ["$414.5k", "$34k", 30],
    ["$1.2M", "$101.9k", 80],
  ],
  [
    ["16.4k", "2.3k", 3],
    ["70.5k", "10.1k", 16],
    ["211.6k", "30.2k", 40],
  ],
  Array(3).fill(["$141", "$17", 160]),
];
function RevenueLine({ index: i, period }) {
  const title = lineNames[i],
    data = charts[period][i],
    { hover, current, gestures } = usePoint(),
    [total, delta, max] = stats[i][period];
  const scale = (n) =>
    (i === 1 ? "" : "$") + n + (i === 2 || n === 0 ? "" : "k");
  const series = data[0].slice(1).map(([k]) => [
    k,
    data.map((z) =>
      parseFloat(
        z
          .slice(1)
          .find((x) => x[0] === k)[1]
          .replace("$", ""),
      ),
    ),
  ]);
  return (
    <div className={"revChart revChart" + i}>
      <span>{title}</span>
      <strong>{total}</strong>
      <RevenueMovement value={delta} />
      <div className="revPlot">
        <div className="revLabels">
          {[max, max / 2, 0].map((n) => (
            <span key={n}>{scale(n)}</span>
          ))}
        </div>
        <div
          role="group"
          aria-label={title + " – use the arrow keys to read the values"}
          {...gestures}
        >
          <svg
            viewBox="0 0 600 120"
            width="100%"
            height="100%"
            preserveAspectRatio="none"
          >
            {series.map(([k, s]) => (
              <polyline
                key={k}
                stroke={colors[k]}
                fill="none"
                strokeWidth={1}
                vectorEffect="non-scaling-stroke"
                pathLength={1}
                points={s
                  .map((n, j) => 100 * j + "," + (120 - (120 * n) / max))
                  .join(" ")}
              />
            ))}
          </svg>
          {hover !== -1 && (
            <div
              className="revMarker"
              style={{ left: (hover * 100) / 6 + "%" }}
            >
              {series.map(([k, s]) => (
                <span
                  key={k}
                  style={{
                    bottom: (100 * s[hover]) / max + "%",
                    background: colors[k],
                  }}
                />
              ))}
            </div>
          )}
          <div
            role="status"
            style={{
              opacity: hover === -1 ? 0 : 1,
              left:
                hover < 0
                  ? 12
                  : Math.max(0, Math.min((hover * 100) / 6, 68)) + "%",
            }}
          >
            <b>{data[current][0]}</b>
            {data[current].slice(1).map(([key, value]) => (
              <div key={key}>
                <span style={{ background: colors[key] }} />
                {key}
                <b>{value}</b>
              </div>
            ))}
          </div>
        </div>
        <div className="revDates">
          {dates[period].map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
      </div>
      <div className="revFooter">
        {i === 0
          ? "Top 4 channels"
          : period
            ? "This period vs. the one before"
            : "This week vs. last week"}
      </div>
    </div>
  );
}
const breakdown = [
  "Gross sales",
  "Discounts",
  "Refunds",
  "Shipping",
  "Taxes",
  "Net revenue",
];
const products = ["Annual plan", "Team seats", "Monthly plan", "Add-ons"];
export function Revenue({ G }) {
  const [p, set] = useState(0),
    [notify, notice] = useNotice();
  const fmt = (n) =>
    (n < 0 ? "−$" : "$") +
    Math.round(Math.abs(n) * [1, 4.3, 12.9][p]).toLocaleString("en-US");
  return (
    <div
      className="insights insRevenue"
      onKeyDown={(e) => {
        if (e.key === "Escape") e.stopPropagation();
      }}
    >
      <div className="insBar">
        <span>
          Analytics　/　<b>Revenue</b>
        </span>
        <Popup
          name={ranges[p]}
          items={ranges}
          width={117}
          selected={ranges.map((_, i) => p === i)}
          action={set}
        >
          <G n={6} z={13} />
          {ranges[p]}
          <G n={15} z={12} />
        </Popup>
        <button className="insOutline" onClick={() => notify("Export started")}>
          <G n={21} z={12} />
          Export
        </button>
        <button onClick={() => notify("Saved to Reports")}>
          Save as report
        </button>
      </div>
      <div className="revMetrics">
        {overview.map(([name], i) => (
          <RevenueCard key={name + p} index={i} period={p} />
        ))}
      </div>
      <div className="revCenter">
        <RevenueLine key={p} index={0} period={p} />
        <div className="revBreakdown">
          Revenue breakdown
          {breakdown.map((x, i) => (
            <div key={x}>
              {x}
              <b>
                {i === 5
                  ? overview[0][2][p]
                  : fmt([104210, -4180, -1734, 2940, 8316][i])}
              </b>
              <svg width="37" height="14">
                <polyline
                  stroke={
                    i === 4
                      ? "#aaa"
                      : i === 1 || i === 2
                        ? "#ef4444"
                        : "#16a34a"
                  }
                  fill="none"
                  points={
                    [
                      "0,12 7,7 13,10 20,6 25,8 36,2",
                      "0,5 7,12 14,1 26,12 31,7 36,12",
                      "0,2 8,6 15,5 19,9 26,8 36,13",
                      "0,13 7,10 15,10 21,5 26,8 36,1",
                      "0,7 36,7",
                      "0,12 8,11 14,7 25,7 36,2",
                    ][i]
                  }
                />
              </svg>
            </div>
          ))}
        </div>
      </div>
      <div className="revBottom">
        <div className="revProducts">
          Top products
          {products.map((x, i) => (
            <div key={x}>
              {x}
              <b>{fmt([38400, 24150, 18920, 9640][i])}</b>
              <span style={{ width: [100, 63, 49, 25][i] + "%" }} />
            </div>
          ))}
        </div>
        {[1, 2].map((i) => (
          <RevenueLine key={i + "-" + p} index={i} period={p} />
        ))}
      </div>
      {notice}
    </div>
  );
}
const salesRoles = ["Head of Sales", "Account executive", "Partner manager"];
const tags = ["Category", "Stage", "Plan", "Health"];
const numCols = ["Amount", "Seats", "ARR", "Probability", "Value"];
const logoIndex = [3, 2, 5, 12, -1, 13, 21, 15, -1, -1];
const brandColors = [
  "#111",
  "#222",
  "#f45",
  "#6454fe",
  "#23a152",
  "#111",
  "#ff9d29",
  "#ef7954",
  "#9359ff",
  "#1985ff",
];
import { siShopify, siClickup, siWebflow } from "simple-icons";
function CompanySymbol({ id }) {
  const logo =
    icons[logoIndex[id]]?.[1] ??
    { 4: siShopify, 8: siClickup, 9: siWebflow }[id]?.path;
  return logo ? (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={13}
      height={13}
      fill={brandColors[id]}
    >
      <path d={logo} />
    </svg>
  ) : null;
}
function order(a, b, numeric) {
  return numeric
    ? Number(a.replace(/[^.\d]/g, "")) - Number(b.replace(/[^.\d]/g, ""))
    : a.localeCompare(b);
}
function ContactTable({ data, save, G }) {
  const { name, headings, rows } = data,
    [active, focus] = useState(null),
    [checked, mark] = useState([]),
    [sort, sortBy] = useState(null),
    [edit, start] = useState(false),
    [draft, set] = useState(""),
    [option, choose] = useState(0),
    [id, col] = active || [-1, -1],
    changingCell = useRef(false),
    grid = useRef(null);
  const column = headings[col],
    choices = tags.includes(column)
      ? [...new Set(rows.map((x) => x.cells[col]).filter(Boolean))]
      : [];
  const ordered = !sort
    ? rows
    : rows
        .slice()
        .sort((a, b) =>
          sort.asc
            ? order(
                a.cells[sort.j],
                b.cells[sort.j],
                numCols.includes(headings[sort.j]),
              )
            : order(
                b.cells[sort.j],
                a.cells[sort.j],
                numCols.includes(headings[sort.j]),
              ),
        );
  const index = ordered.findIndex((x) => x.id === id);
  const align = (row, j) => {
    focus([row, j]);
    grid.current.focus({ preventScroll: true });
  };
  function finish(val = draft, move = 0, refocus = true) {
    if (val !== null)
      save(
        rows.map((r) =>
          r.id === id
            ? {
                ...r,
                cells: r.cells.map((s, k) =>
                  k === col ? val.trim() || (!k ? "Untitled" : "") : s,
                ),
              }
            : r,
        ),
      );
    start(false);
    if (move && ordered[index + move]) focus([ordered[index + move].id, col]);
    if (refocus)
      requestAnimationFrame(() => grid.current?.focus({ preventScroll: true }));
  }
  function begin(i, j, value) {
    align(i, j);
    set(value);
    choose(
      Math.max(0, [...new Set(rows.map((r) => r.cells[j]))].indexOf(value)),
    );
    start(true);
  }
  function key(e) {
    if (e.target !== grid.current && e.target.tagName !== "INPUT") return;
    const k = e.key;
    if (edit) {
      // The example leaves category/stage selection open on the grid until an option or another cell is clicked.
      if (choices.length) return;
      if (k === "Escape" || k === "Enter" || k === "Tab") {
        e.stopPropagation();
        e.preventDefault();
        finish(k === "Escape" ? null : draft, k === "Enter" ? 1 : 0);
        if (k === "Tab")
          focus([
            id,
            Math.max(
              0,
              Math.min(headings.length - 1, col + (e.shiftKey ? -1 : 1)),
            ),
          ]);
      }
      return;
    }
    if (!rows.length) return;
    const pos = {
      ArrowRight: [index, col + 1],
      ArrowLeft: [index, col - 1],
      ArrowUp: [index - 1, col],
      ArrowDown: [index + 1, col],
      Home: [index, 0],
      End: [index, headings.length - 1],
      Tab: [index, col + (e.shiftKey ? -1 : 1)],
    }[k];
    if (pos) {
      if (k === "Tab" && (!active || pos[1] < 0 || pos[1] >= headings.length))
        return;
      e.preventDefault();
      e.stopPropagation();
      if (!active) align(ordered[0].id, 0);
      else
        align(
          ordered[Math.max(0, Math.min(ordered.length - 1, pos[0]))].id,
          Math.min(headings.length - 1, Math.max(0, pos[1])),
        );
    } else if (k === "Escape") {
      focus(null);
      e.stopPropagation();
    } else if (
      active &&
      (k === "Enter" ||
        k === "F2" ||
        (!e.metaKey && !e.ctrlKey && k.length === 1))
    ) {
      e.preventDefault();
      begin(id, col, k.length === 1 ? k : ordered[index].cells[col]);
    }
  }
  function checkbox(row = null) {
    const all = row == null,
      on = all
        ? rows.length > 0 && checked.length === rows.length
        : checked.includes(row.id);
    return (
      <button
        role="checkbox"
        type="button"
        aria-checked={all && !on && checked.length ? "mixed" : on}
        aria-label={all ? "Select all rows" : "Select " + row.cells[0]}
        onClick={() =>
          mark(
            all
              ? on
                ? []
                : rows.map((r) => r.id)
              : on
                ? checked.filter((x) => x !== row.id)
                : [...checked, row.id],
          )
        }
      >
        {on ? "✓" : all && checked.length ? "−" : ""}
      </button>
    );
  }
  function add() {
    const n = Math.max(9, ...rows.map((r) => r.id)) + 1;
    save([
      ...rows,
      { id: n, cells: headings.map((_, i) => (i ? "" : "Untitled")) },
    ]);
    sortBy(null);
    begin(n, 0, "");
  }
  const tracks =
    headings.length === 7
      ? "36px 16% 14% 14% 12% 12% 12% 1fr"
      : "36px 21% 14% 14% 19% 13% 1fr";
  return (
    <div role="tabpanel" className="crmTable">
      <div
        role="grid"
        tabIndex={0}
        aria-label={name}
        ref={grid}
        onKeyDown={key}
        style={{ "--crmTracks": tracks }}
      >
        <div role="presentation">
          <div role="row">
            <div role="columnheader">{checkbox()}</div>
            {headings.map((k, j) => (
              <div
                role="columnheader"
                key={k}
                aria-sort={
                  sort?.j === j
                    ? sort.asc
                      ? "ascending"
                      : "descending"
                    : "none"
                }
              >
                <button
                  onClick={() =>
                    sortBy(
                      sort?.j !== j
                        ? { j, asc: true }
                        : sort.asc
                          ? { j, asc: false }
                          : null,
                    )
                  }
                >
                  <G n={[4, 9, 20, 13, 18, 6, 5][j]} z={12} />
                  {k}
                  {sort?.j === j && (
                    <span aria-hidden="true">{sort.asc ? "↑" : "↓"}</span>
                  )}
                </button>
              </div>
            ))}
          </div>
          {ordered.map(({ id: i, cells }, n) => (
            <div role="row" key={i} data-selected={checked.includes(i)}>
              <div role="gridcell">{checkbox({ id: i, cells })}</div>
              {cells.map((text, j) => {
                const selected = i === id && j === col,
                  editing = selected && edit,
                  k = headings[j];
                return (
                  <div
                    role="gridcell"
                    key={k}
                    aria-selected={selected}
                    onMouseDown={(e) => {
                      if (e.detail === 1)
                        changingCell.current = edit && !!choices.length;
                      if (editing) return;
                      e.preventDefault();
                      if (edit) finish(choices.length ? null : draft);
                      align(i, j);
                    }}
                    onDoubleClick={() => {
                      if (!changingCell.current) begin(i, j, text);
                    }}
                  >
                    {editing && !choices.length ? (
                      <input
                        autoFocus
                        aria-label={k}
                        value={draft}
                        onChange={(e) => set(e.target.value)}
                        onFocus={(e) => e.target.select()}
                        onBlur={() => finish(draft, 0, false)}
                      />
                    ) : !j ? (
                      <>
                        {name === "Contacts" ? (
                          <span className="crmContact">
                            {text
                              .split(" ")
                              .map((s) => s[0])
                              .join("")}
                          </span>
                        ) : (
                          <CompanySymbol id={i} />
                        )}
                        {text}
                      </>
                    ) : tags.includes(k) && text ? (
                      <span className="crmTag" data-value={text}>
                        {text}
                      </span>
                    ) : k === "Domain" || k === "Email" ? (
                      <a href="#" onClick={(e) => e.preventDefault()}>
                        {text}
                      </a>
                    ) : (
                      text
                    )}
                    {editing && choices.length > 0 && (
                      <div
                        role="listbox"
                        aria-label={k}
                        onMouseDown={(e) => {
                          e.stopPropagation();
                          e.preventDefault();
                        }}
                      >
                        {choices.map((x, z) => (
                          <div
                            key={x}
                            role="option"
                            aria-selected={x === text}
                            data-active={option === z}
                            onMouseMove={() => choose(z)}
                            onClick={() => finish(x)}
                          >
                            <span className="crmTag" data-value={x}>
                              {x}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
        {!rows.length && <div className="crmNone">No rows yet</div>}
      </div>
      <div className="crmEnd">
        {checked.length ? (
          <>
            {checked.length} selected
            <button
              onClick={() => {
                save(rows.filter((x) => !checked.includes(x.id)));
                mark([]);
                focus(null);
              }}
            >
              Delete
            </button>
            <button onClick={() => mark([])}>Clear</button>
          </>
        ) : (
          <button className="crmAdd" onClick={add}>
            <G n={3} z={12} />
            Add row
          </button>
        )}
        <span>
          {active
            ? String.fromCharCode(65 + col) + (index + 1)
            : "Double-click a cell to edit"}
        </span>
      </div>
    </div>
  );
}
export function SalesCRM({ G }) {
  const [tab, switchTo] = useState(0),
    [role, setRole] = useState(0),
    [fav, star] = useState(false),
    [notify, status] = useNotice(),
    [models, store] = useState(() =>
      views.map((v) => ({
        ...v,
        rows: v.rows.map((cells, id) => ({ cells, id })),
      })),
    );
  return (
    <div
      className="insights insCRM"
      onKeyDown={(e) => {
        if (e.key === "Escape") e.stopPropagation();
      }}
    >
      <div className="insBar crmTitle">
        <span>
          <G n={9} z={13} />
          Sales　/
        </span>
        <Popup
          name={salesRoles[role]}
          items={salesRoles}
          width={role === 0 ? 105 : 147}
          selected={salesRoles.map((_, i) => role === i)}
          action={setRole}
        >
          {salesRoles[role]}
          <G n={15} z={10} />
        </Popup>
        <button
          aria-label={fav ? "Remove from favorites" : "Add to favorites"}
          onClick={() => {
            notify(fav ? "Removed from favorites" : "Added to favorites");
            star(!fav);
          }}
        >
          {fav ? "★" : "☆"}
        </button>
      </div>
      <div className="insBar crmTabs">
        <button
          aria-label="New view"
          onClick={() => notify("New views are coming soon")}
        >
          <G n={3} z={14} />
        </button>
        <button
          aria-label="All views"
          onClick={() => notify("All views are coming soon")}
        >
          <G n={6} z={13} />
        </button>
        <Group
          name="Views"
          values={views.map((x) => x.name)}
          index={tab}
          select={switchTo}
          tabs
          widths={[127, 74, 93, 96]}
          icons={views.map((x, i) => (
            <>
              <span
                className="crmBadge"
                style={{
                  background: ["#ff794d", "#635bff", "#04aef9", "#222"][i],
                }}
              >
                {["⌁", "S", "●", "N"][i]}
              </span>
              {x.name}
            </>
          ))}
        />
      </div>
      <ContactTable
        key={tab}
        data={models[tab]}
        save={(rows) =>
          store(models.map((v, j) => (j === tab ? { ...v, rows } : v)))
        }
        G={G}
      />
      {status}
    </div>
  );
}
