import React, { useEffect, useState, useRef, useId } from "react";
import { countries } from "./assets";
const regions = [
  {
    name: "Mexico",
    flag: "🇲🇽",
    measures: [
      [64.1, "+11.0%"],
      [51.2, "+7.9%"],
      [70.4, "+2.4%"],
    ],
  },
  {
    name: "United States",
    flag: "🇺🇸",
    measures: [
      [52.1, "+14.5%"],
      [44.9, "+6.2%"],
      [72.3, "+3.1%"],
    ],
  },
  {
    name: "Argentina",
    flag: "🇦🇷",
    measures: [
      [35.5, "+15.1%"],
      [28.4, "+4.8%"],
      [66, "−1.2%"],
    ],
  },
  {
    name: "China",
    flag: "🇨🇳",
    measures: [
      [19.5, "+10.0%"],
      [12.3, "+2.1%"],
      [58.1, "−3.4%"],
    ],
  },
  {
    name: "India",
    flag: "🇮🇳",
    measures: [
      [18.3, "+10.1%"],
      [14.7, "+3.6%"],
      [69.2, "+4.0%"],
    ],
  },
  {
    name: "Spain",
    flag: "🇪🇸",
    measures: [
      [17.2, "+10.3%"],
      [15.1, "−1.4%"],
      [63.8, "+1.1%"],
    ],
  },
  {
    name: "Germany",
    flag: "🇩🇪",
    measures: [
      [15.5, "+11.4%"],
      [18.6, "+2.7%"],
      [61.5, "−0.6%"],
    ],
  },
  {
    name: "Sri Lanka",
    flag: "🇱🇰",
    measures: [
      [12.1, "+10.0%"],
      [8.2, "+1.9%"],
      [64.9, "+2.2%"],
    ],
  },
  {
    name: "Thailand",
    flag: "🇹🇭",
    measures: [
      [12.1, "+12.0%"],
      [9.4, "+2.4%"],
      [67.3, "+1.8%"],
    ],
  },
  {
    name: "Brazil",
    flag: "🇧🇷",
    measures: [
      [11.8, "+10.2%"],
      [10.6, "+3.3%"],
      [62.7, "−2.1%"],
    ],
  },
  {
    name: "Switzerland",
    flag: "🇨🇭",
    measures: [
      [11.7, "+11.4%"],
      [13.2, "+1.2%"],
      [71.6, "+0.9%"],
    ],
  },
  {
    name: "United Kingdom",
    flag: "🇬🇧",
    measures: [
      [11.5, "+10.9%"],
      [16.8, "−2.6%"],
      [65.4, "+1.5%"],
    ],
  },
  {
    name: "France",
    flag: "🇫🇷",
    measures: [
      [9.8, "+6.1%"],
      [11.4, "+1.7%"],
      [59.9, "−1.8%"],
    ],
  },
  {
    name: "Japan",
    flag: "🇯🇵",
    measures: [
      [8.6, "+4.4%"],
      [7.9, "+0.8%"],
      [68.8, "+2.9%"],
    ],
  },
  {
    name: "Canada",
    flag: "🇨🇦",
    measures: [
      [8.1, "+3.9%"],
      [9.7, "+1.1%"],
      [73.1, "+0.4%"],
    ],
  },
  {
    name: "Australia",
    flag: "🇦🇺",
    measures: [
      [7.4, "−1.3%"],
      [8.8, "+0.6%"],
      [70.2, "+1.2%"],
    ],
  },
] as const;
const popular = [
  { name: "affectui components", num: "205k", up: true, delta: "2.1k" },
  { name: "northwind vs semrush", num: "195k", up: true, delta: "2.1k" },
  { name: "northwind ai visibility", num: "147k", up: true, delta: "2.1k" },
  { name: "geo", num: "133k", up: false, delta: "2.1k" },
  { name: "aeo", num: "131k", up: true, delta: "2.1k" },
  { name: "seo vs aeo", num: "108k", up: false, delta: "2.1k" },
  { name: "boost ai visibility", num: "114k", up: true, delta: "2.1k" },
];
const trends = [
  [
    { name: "generative ai tools", num: "135k", up: true, delta: "2.1k" },
    { name: "aeo", num: "120k", up: true, delta: "1.4k" },
    { name: "generative ai", num: "97k", up: true, delta: "1.8k" },
    { name: "boost ai visibility", num: "72k", up: true, delta: "3.4k" },
    { name: "google ai overviews", num: "70k", up: true, delta: "2.9k" },
    { name: "ai content optimization", num: "64k", up: true, delta: "6.4k" },
    { name: "seo", num: "42k", up: true, delta: "7.1k" },
  ],
  [
    { name: "best seo tools 2026", num: "88.1k", up: false, delta: "5.6k" },
    { name: "geo", num: "133k", up: false, delta: "2.1k" },
    { name: "seo vs aeo", num: "108k", up: false, delta: "2.1k" },
    { name: "northwind ai", num: "35k", up: false, delta: "2.7k" },
    { name: "keyword research tool", num: "51.2k", up: false, delta: "1.9k" },
    { name: "backlink checker", num: "33.8k", up: false, delta: "1.4k" },
    { name: "rank tracker", num: "27.5k", up: false, delta: "1.1k" },
  ],
];
export function Group({
  name,
  values,
  index,
  select,
  tabs = false,
  icons = null,
  widths = null,
}) {
  return (
    <div role={tabs ? "tablist" : "radiogroup"} aria-label={name}>
      {values.map((label, j) => (
        <button
          key={label}
          role={tabs ? "tab" : "radio"}
          aria-label={label}
          aria-checked={tabs ? undefined : index === j}
          aria-selected={tabs ? index === j : undefined}
          tabIndex={index === j ? 0 : -1}
          style={widths ? { width: widths[j] } : undefined}
          onClick={() => select(j)}
          onKeyDown={(e) => {
            let k = {
              ArrowRight: j + 1,
              ArrowLeft: j - 1,
              ArrowDown: j + 1,
              ArrowUp: j - 1,
              Home: 0,
              End: values.length - 1,
            }[e.key];
            if (k == null) return;
            e.preventDefault();
            e.stopPropagation();
            k = (k + values.length) % values.length;
            select(k);
            e.currentTarget.parentElement.children[k].focus();
          }}
        >
          {icons?.[j] ?? label}
        </button>
      ))}
    </div>
  );
}
export function Popup({
  name,
  items,
  selected = null,
  action,
  width,
  children,
}) {
  const [idx, focus] = useState(-1),
    open = idx >= 0,
    wrap = useRef(null),
    button = useRef(null);
  function hide() {
    focus(-1);
    button.current.focus({ preventScroll: true });
  }
  useEffect(() => {
    if (open)
      wrap.current
        .querySelectorAll("[role^=menuitem]")
        [idx]?.focus({ preventScroll: true });
  }, [idx]);
  return (
    <div
      className="insPopup"
      ref={wrap}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) focus(-1);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          hide();
          e.stopPropagation();
          return;
        }
        const j = {
          ArrowUp: idx - 1,
          ArrowDown: idx + 1,
          Home: 0,
          End: items.length - 1,
        }[e.key];
        if (j == null) return;
        e.preventDefault();
        e.stopPropagation();
        focus((j + items.length) % items.length);
      }}
    >
      <button
        className="insOutline"
        style={{ width }}
        ref={button}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={name}
        onClick={() =>
          open ? hide() : focus(Math.max(0, selected?.findIndex(Boolean) ?? 0))
        }
      >
        {children}
      </button>
      {open && (
        <div role="menu">
          {items.map((label, j) => (
            <button
              role={selected?.[j] !== undefined ? "menuitemradio" : "menuitem"}
              aria-checked={selected ? selected[j] : undefined}
              tabIndex={j === idx ? 0 : -1}
              key={j}
              onClick={() => {
                hide();
                action(j);
              }}
            >
              {label}
              {selected?.[j] && (
                <svg
                  aria-hidden="true"
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                >
                  <path d="M1 6l3 3 7-7" stroke="currentColor" fill="none" />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
export function useNotice() {
  const [msg, notify] = useState(null);
  useEffect(() => {
    const t = setTimeout(() => notify(null), 2300);
    return () => clearTimeout(t);
  }, [msg]);
  return [
    notify,
    msg ? (
      <div role="status" className="insNotice">
        {msg}
      </div>
    ) : null,
  ] as const;
}
const headings = ["Visibility", "Share of voice", "Positive sentiment"],
  tabs = [
    "Visibility",
    "Sentiment",
    "Topics",
    "Platforms",
    "Regions",
    "Shopping",
    "Citations",
  ];
const filterGroups = {
  Tags: ["Branded", "Competitors", "Pricing"],
  Topics: ["AI visibility", "SEO tools", "Content"],
  Platforms: ["ChatGPT", "Perplexity", "Gemini", "Claude"],
};
const areas = ["World", "Americas", "Europe", "Asia"];
// Use the coordinate scale in assets.cjs to project the existing atlas with Equal Earth.
const projectedMap = countries.map(([name, , path]) => [
  name,
  path.replace(/(-?\d+),(-?\d+)/g, (_, x, y) => {
    const lat = ((85 - y / 2) * Math.PI) / 180,
      p = Math.asin((Math.sqrt(3) / 2) * Math.sin(lat)),
      m = p * p,
      q = m * m * m;
    const height =
      p * (1.340264 - 0.081106 * m + q * (0.000893 + 0.003796 * m));
    const width =
      (1.340264 * Math.cos(p)) /
      (1.340264 - 0.243318 * m + q * (0.006251 + 0.034164 * m));
    return (
      (360 + (x - 360) * width * 1.016).toFixed(2) +
      "," +
      (190 - 135 * height).toFixed(2)
    );
  }),
]);
const byName = new Map(regions.map((x) => [x.name, x]));
function continent(name) {
  return ["United States", "Mexico", "Canada", "Argentina", "Brazil"].includes(
    name,
  )
    ? 1
    : ["Spain", "Germany", "France", "Switzerland", "United Kingdom"].includes(
          name,
        )
      ? 2
      : 3;
}
export function BrandRegions({ G }) {
  const [measure, metric] = useState(0),
    [period, time] = useState(0),
    [tab, switchTab] = useState(4),
    [filters, setFilters] = useState([-1, -1, -1]),
    [zoom, scale] = useState(0),
    [hover, highlight] = useState(null),
    [shade, shading] = useState(true);
  const [notify, status] = useNotice();
  const factor =
    [1, 0.94, 0.88, 0.9][period] -
    0.04 * filters.filter((j) => j !== -1).length;
  const rows = regions
      .slice()
      .sort((a, b) => b.measures[measure][0] - a.measures[measure][0]),
    val = (r, j = measure) => (r.measures[j][0] * factor).toFixed(1) + "%",
    max = rows[0].measures[measure][0];
  function toggleRegion(name) {
    scale(zoom === continent(name) ? 0 : continent(name));
    highlight(byName.get(name));
  }
  const toggleTab = (j) => {
    switchTab(j);
    if (j !== 4) notify(tabs[j] + " opens here – this screen shows Regions");
  };
  return (
    <div
      className="insights insRegions"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          highlight(null);
          scale(0);
        }
      }}
    >
      <h2>Brand</h2>
      <div className="insBar insNav">
        <Group
          name="Brand insights"
          values={tabs}
          index={tab}
          tabs
          select={toggleTab}
          widths={[46, 56, 36, 53, 45, 52, 50]}
        />
        <Popup
          name="More"
          items={["Export CSV", "Copy link", "Report settings"]}
          width={25}
          action={(j) =>
            notify(
              ["CSV exported", "Link copied", "Report settings open here"][j],
            )
          }
        >
          ···
        </Popup>
        <button
          className="insOutline"
          onClick={() => notify("The answers open here")}
          style={{ width: 114 }}
        >
          5.6k answers <G n={15} z={12} />
        </button>
      </div>
      <div className="insBar insFilters">
        <Group
          name="Period"
          values={["7d", "15d", "30d", "Custom"]}
          index={period}
          select={time}
          widths={[31, 37, 40, 60]}
        />
        {Object.entries(filterGroups).map(([k, v], j) => (
          <Popup
            key={k}
            name={k + (filters[j] === -1 ? "" : " 1")}
            items={v}
            width={[80, 90, 107][j] + (filters[j] === -1 ? 0 : 16)}
            selected={v.map((_, n) => n === filters[j])}
            action={(n) =>
              setFilters(
                filters.map((a, i) => (j !== i ? a : a === n ? -1 : n)),
              )
            }
          >
            <G n={[23, 3, 6][j]} z={12} />
            {k}
            {filters[j] !== -1 && <b>1</b>}
            <G n={15} z={10} />
          </Popup>
        ))}
      </div>
      <div className="insBoard">
        <div className="insMap">
          <Popup
            name="Chart config"
            items={[
              ...areas,
              <span>
                Shading {shade ? "on" : "off"}
                <small>Deeper blue for higher values</small>
              </span>,
            ]}
            width={104}
            selected={[...areas.map((_, n) => n === zoom), shade]}
            action={(j) => (j === 4 ? shading(!shade) : scale(j))}
          >
            Chart config
            <G n={15} z={10} />
          </Popup>
          <div className="insAtlas">
            <svg
              role="img"
              aria-label={
                "World map, " + headings[measure].toLowerCase() + " by country"
              }
              viewBox="0 -109 720 560"
              preserveAspectRatio="none"
              width="100%"
              height="100%"
            >
              <g
                style={{
                  transform: [
                    "none",
                    "translate(0px,-117px) scale(1.9)",
                    "translate(-1070px,-42px) scale(3.7)",
                    "translate(-626px,-62px) scale(1.8)",
                  ][zoom],
                }}
              >
                {projectedMap.map(([s, d], i) => {
                  const name =
                      s === "United States of America" ? "United States" : s,
                    r = byName.get(name),
                    isHover = hover?.name === name;
                  return (
                    <path
                      key={i}
                      d={d}
                      stroke="var(--card)"
                      strokeWidth=".55"
                      fill={isHover ? "#1464db" : r ? "#2e80ff" : "var(--ink)"}
                      fillOpacity={
                        r
                          ? isHover
                            ? 1
                            : shade
                              ? 0.18 + (0.82 * r.measures[measure][0]) / max
                              : 0.72
                          : 0.07
                      }
                      style={{ cursor: r ? "pointer" : "default" }}
                      onMouseEnter={r ? () => highlight(r) : undefined}
                      onMouseLeave={() => highlight(null)}
                      onClick={r ? () => toggleRegion(name) : undefined}
                    />
                  );
                })}
              </g>
            </svg>
            {hover && (
              <div className="insTip">
                <div>
                  <b>
                    {hover.flag}　{hover.name}
                  </b>
                  Nov 23
                </div>
                {headings.map((h, j) => (
                  <div key={h}>
                    {h}
                    <b>{val(hover, j)}</b>
                  </div>
                ))}
              </div>
            )}
          </div>
          {shade && (
            <div className="insLegend">
              Low <span />
              {val(rows[0])}
            </div>
          )}
        </div>
        <div className="insRanking">
          <Group
            name="Measure"
            values={["Visibility", "Share of Voice", "Sentiment"]}
            widths={[90, 98, 90]}
            index={measure}
            select={metric}
          />
          <div className="insHeader">
            Region<span>{headings[measure]}</span>
          </div>
          <div className="insRows">
            {rows.map((r) => (
              <button
                key={r.name}
                aria-label={
                  r.name +
                  ": " +
                  headings[measure] +
                  " " +
                  val(r) +
                  ", " +
                  r.measures[measure][1] +
                  " on the period before"
                }
                className={hover?.name === r.name ? "on" : ""}
                onFocus={() => highlight(r)}
                onBlur={() => highlight(null)}
                onMouseEnter={() => highlight(r)}
                onMouseLeave={() => highlight(null)}
                onClick={() => toggleRegion(r.name)}
              >
                <span>{r.flag}</span>
                {r.name}
                <span>{val(r)}</span>
                <span
                  className={
                    r.measures[measure][1].startsWith("+")
                      ? "insGain"
                      : "insLoss"
                  }
                >
                  {r.measures[measure][1]}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
      {status}
    </div>
  );
}
const searchData = [
  ...trends.flat(),
  ...popular.slice(0, 3),
  { name: "aeo tools", up: true, num: "22.7k", delta: "4.1k" },
  { name: "geo vs seo", up: true, num: "28.4k", delta: "3.3k" },
];
const mentions = {
  aeo: 7,
  geo: 19,
  seo: 45,
  "generative ai": 55,
  "generative ai tools": 6,
  "northwind vs semrush": 25,
};
function analyseTerm(name) {
  const key = name.toLowerCase(),
    found = searchData.find((x) => x.name === key);
  const n = Array.from(key).reduce(
    (a, c) => (a * 31 + c.charCodeAt(0)) % 1019,
    0,
  );
  return {
    ...(found || {
      num: 15 + (n % 71) + "k",
      delta: (1 + (n % 62) / 10).toFixed(1) + "k",
      up: !!(n % 2),
    }),
    ...{
      "affectui components": { num: "26.8k", delta: "4.3k" },
      "northwind ai visibility": { num: "549k", delta: "76.2k" },
    }[key],
    name,
    mention: mentions[key] ?? 0,
  };
}
function TinyLine({ seed, up }) {
  const y = [3, 8, 0, 6, 4, 1, 7, 0, 6, 1, 9, 4];
  return (
    <svg viewBox="0 0 44 17" width={44} height={17}>
      <polyline
        stroke="currentColor"
        fill="none"
        strokeWidth={0.8}
        points={y
          .map((_, i) =>
            [
              i * 3.9,
              (up ? 14 - i * 0.75 : 4 + i * 0.75) +
                (y[(i + seed) % 12] - 4) * Math.max(0.15, 0.8 - seed * 0.11),
            ].join(","),
          )
          .join(" ")}
      />
    </svg>
  );
}
export function PromptExplorer({ G }) {
  const [mode, page] = useState(0),
    [bulk, setBulk] = useState(false),
    [trend, change] = useState(0),
    [input, write] = useState(""),
    [active, select] = useState(-1),
    [open, show] = useState(false),
    [analysis, result] = useState([]),
    [line, currentLine] = useState(0),
    id = useId();
  const [notify, status] = useNotice(),
    linesOfInput = input.split("\n"),
    query = (linesOfInput[line] ?? "").toLowerCase().trim();
  const complete = (term) =>
    analyse(
      linesOfInput
        .map((value, index) => (index === line ? term : value))
        .join("\n"),
    );
  const matches = (
    !mode && query ? searchData.filter((x) => x.name.includes(query)) : []
  )
    .sort(
      (a, b) =>
        Number(b.name.startsWith(query)) - Number(a.name.startsWith(query)) ||
        a.name.length - b.name.length,
    )
    .slice(0, 6);
  const lines = input
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
  const visible = open && matches.length > 0;
  function analyse(text = input) {
    let terms = text
      .split("\n")
      .map((t) => t.trim())
      .filter(Boolean);
    show(false);
    select(-1);
    if (!terms.length) {
      notify("Type a prompt first");
      return;
    }
    write(text);
    result(terms.map(analyseTerm));
  }
  function keys(e) {
    if (e.key === "Escape") {
      show(false);
      select(-1);
      e.stopPropagation();
      return;
    }
    if (
      e.key === "Enter" &&
      !e.shiftKey &&
      (!bulk || visible || e.ctrlKey || e.metaKey)
    ) {
      e.preventDefault();
      if (visible && active >= 0) complete(matches[active].name);
      else analyse(input);
      return;
    }
    if ((e.key === "ArrowDown" || e.key === "ArrowUp") && matches.length) {
      e.stopPropagation();
      e.preventDefault();
      show(true);
      select(
        (active +
          (e.key === "ArrowDown" ? 1 : active < 0 ? 0 : -1) +
          matches.length) %
          matches.length,
      );
    }
  }
  return (
    <div
      className="insights insExplorer"
      onKeyDown={(e) => {
        if (e.key === "Escape") e.stopPropagation();
      }}
    >
      <div className="insSky">
        <span />
        <span />
        <span />
      </div>
      <h2>
        Explore what people are
        <br /> prompting ChatGPT
      </h2>
      <div className="insSearch">
        <span id={id + "label"} hidden>
          {mode
            ? "A page's address"
            : bulk
              ? "Prompts, one per line"
              : "A prompt or keyword"}
        </span>
        <textarea
          onSelect={(e) =>
            currentLine(
              e.currentTarget.value
                .slice(0, e.currentTarget.selectionStart)
                .split("\n").length - 1,
            )
          }
          role="combobox"
          aria-labelledby={id + "label"}
          aria-controls={visible ? id : undefined}
          aria-expanded={visible}
          aria-activedescendant={
            visible && active >= 0 ? id + active : undefined
          }
          placeholder={
            mode
              ? "Paste a page – see which prompts it answers"
              : bulk
                ? "One prompt per line…"
                : "Type a prompt or keyword…"
          }
          value={input}
          onChange={(e) => {
            write(e.target.value);
            currentLine(
              e.target.value.slice(0, e.target.selectionStart).split("\n")
                .length - 1,
            );
            select(0);
            show(true);
          }}
          onKeyDown={keys}
          onFocus={() => {
            show(true);
            select(0);
          }}
          onBlur={() => {
            show(false);
            select(-1);
          }}
          style={{ height: bulk ? 120 : 52 }}
        />
        <div className="insBar">
          <Group
            name="Analyse"
            values={["Prompts and keywords", "A page's address"]}
            index={mode}
            select={(j) => {
              page(j);
              show(false);
            }}
            icons={[<G n={0} z={14} />, <G n={20} z={14} />]}
            widths={[25, 25]}
          />
          {bulk && lines.length > 0 && (
            <span>
              {lines.length} prompt{lines.length > 1 ? "s" : ""}
            </span>
          )}
          <button
            role="switch"
            aria-checked={bulk}
            disabled={!!mode}
            onClick={() => {
              setBulk(!bulk);
              show(false);
            }}
          >
            <span />
            Bulk analysis
          </button>
          <button className="insAnalyse" onClick={() => analyse()}>
            Analyse
          </button>
        </div>
        {visible && (
          <div
            className="insDropdown"
            role="listbox"
            aria-label="Relevant searches"
            id={id}
          >
            <b>Relevant searches</b>
            {matches.map((m, j) => (
              <div
                id={id + j}
                role="option"
                key={m.name}
                aria-selected={active === j}
                onMouseEnter={() => select(j)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => complete(m.name)}
              >
                <span>{m.name}</span>
                <span>{m.num}</span>
                <span className={m.up ? "insGain" : "insLoss"}>
                  {m.up ? "+" : "−"}
                  {m.delta}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
      {analysis.length > 0 && (
        <div className="insCard insAnalysis">
          <div className="insBar">
            <b>
              {analysis.length > 1 ? analysis.length + " prompts" : "Analysis"}
            </b>
            <button aria-label="Clear the analysis" onClick={() => result([])}>
              ×
            </button>
          </div>
          <div>
            Prompt<span>Prompts / mo</span>
            <span>Change</span>
            <span>12 months</span>
            <span>Mentions you</span>
          </div>
          {analysis.map((m, j) => (
            <div key={j}>
              <span>{m.name}</span>
              <span>{m.num}</span>
              <span className={m.up ? "insGain" : "insLoss"}>
                {m.up ? "↑" : "↓"} {m.delta}
              </span>
              <TinyLine up={m.up} seed={j} />
              <span>
                <progress value={m.mention} max={100} />
                {m.mention}%
              </span>
            </div>
          ))}
        </div>
      )}
      <div className="insCard insKeywords">
        {[popular, trends[trend]].map((items, j) => (
          <div key={j}>
            <div className="insBar">
              <b>{j ? "Trending" : "Popular"} Keywords</b>
              {j === 1 && (
                <Group
                  name="Trend"
                  values={["Rising", "Falling"]}
                  icons={["◿", "◺"]}
                  widths={[29, 29]}
                  index={trend}
                  select={change}
                />
              )}
            </div>
            {items.map(({ name, num, up, delta }, i) => (
              <button
                key={name}
                aria-label={
                  name +
                  ", " +
                  num +
                  " prompts a month, " +
                  (up ? "up " : "down ") +
                  delta +
                  " – analyse"
                }
                onClick={() => analyse(name)}
              >
                {name}
                {j === 1 && <TinyLine up={up} seed={i} />}
                <span className={up ? "insGain" : "insLoss"}>
                  {up ? "↑" : "↓"} {delta}
                </span>
                <span>{num}</span>
              </button>
            ))}
          </div>
        ))}
      </div>
      {status}
    </div>
  );
}
