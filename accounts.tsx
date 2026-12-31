import React, { useEffect, useRef, useState } from "react";

const signals = [
  "Hiring surge",
  "New funding",
  "Product launch",
  "New market",
  "Team growth",
  "New leadership",
];
const rows = [
  [
    "Bluepeak",
    "Canada",
    1,
    214,
    18,
    "2h",
    92,
    "Climate software",
    "bluepeak.io",
    "Series A",
    2019,
    1,
  ],
  [
    "Lumen Health",
    "United Kingdom",
    0,
    486,
    31,
    "5h",
    86,
    "Digital health",
    "lumenhealth.co.uk",
    "Series B",
    2017,
    1,
  ],
  [
    "Orbit Freight",
    "Netherlands",
    3,
    1240,
    7,
    "9h",
    71,
    "Logistics",
    "orbitfreight.nl",
    "Series C",
    2014,
    1,
  ],
  [
    "Fernway",
    "Germany",
    2,
    96,
    22,
    "14h",
    88,
    "Outdoor retail",
    "fernway.de",
    "Seed",
    2020,
    1,
  ],
  [
    "Quanta Retail",
    "United States",
    4,
    3120,
    12,
    "20h",
    64,
    "Retail analytics",
    "quantaretail.com",
    "Series D",
    2011,
    2,
  ],
  [
    "Halcyon AI",
    "France",
    1,
    58,
    64,
    "1d",
    95,
    "AI infrastructure",
    "halcyon.ai",
    "Seed",
    2022,
    2,
  ],
  [
    "Kestrel Pay",
    "Singapore",
    5,
    730,
    4,
    "1d",
    58,
    "Payments",
    "kestrelpay.sg",
    "Series B",
    2016,
    2,
  ],
  [
    "Mosaic Learning",
    "Australia",
    0,
    342,
    27,
    "1d",
    77,
    "Education",
    "mosaiclearning.com.au",
    "Series A",
    2018,
    2,
  ],
  [
    "Tidepool",
    "Portugal",
    2,
    41,
    15,
    "2d",
    81,
    "Marine tech",
    "tidepool.pt",
    "Pre-seed",
    2021,
    3,
  ],
  [
    "Ardent Robotics",
    "Japan",
    3,
    1890,
    9,
    "2d",
    69,
    "Robotics",
    "ardentrobotics.jp",
    "Series C",
    2013,
    4,
  ],
  [
    "Corvid Security",
    "Israel",
    4,
    412,
    19,
    "3d",
    74,
    "Cybersecurity",
    "corvidsec.io",
    "Series B",
    2015,
    4,
  ],
  [
    "Sundial Energy",
    "Spain",
    5,
    1105,
    -3,
    "4d",
    42,
    "Solar energy",
    "sundial.energy",
    "Series D",
    2010,
    5,
  ],
].map(
  (
    [
      name,
      country,
      index,
      people,
      growth,
      found,
      fit,
      sector,
      site,
      round,
      year,
      added,
    ],
    id,
  ) => ({
    id,
    name,
    country,
    index,
    people,
    growth: (growth > 0 ? "+" : "") + growth + "% in 90 days",
    found: found + " ago",
    fit,
    sector,
    site,
    round,
    year,
    added,
    signal: signals[index],
    reason: [
      `Opened ${id === 1 ? 19 : 14} new roles in the last 30 days`,
      `Raised a ${round} round`,
      "Launched a new product line",
      `Started selling outside ${country}`,
      `Team grew ${growth}% in 90 days`,
      "Hired a new VP of Sales",
    ][index],
    rating: (fit >= 80 ? "Strong" : fit >= 60 ? "Good" : "Loose") + " fit",
    size: people.toLocaleString("en-US"),
  }),
);
const countries = rows.map((r) => r.country).sort();
const columns = ["Company", "Signal", "People", "Found", "Fit"];
const fields = ["name", "signal", "people", "id", "fit"];
const organizations = ["affectui", "Northwind", "Northwind Labs"];
function Mark({ id }) {
  return (
    <span
      aria-hidden="true"
      className="dbMark"
      data-mark={
        ["▲", "●", "◉", "♦", "✜", "◒", "⋀", "⊞", "◢", "▣", "⬟", "●"][id]
      }
      style={{
        color: [
          "#26f",
          "#f90",
          "#09f",
          "#0a5",
          "#84f",
          "#f39",
          "black",
          "#f83",
          "#0bd",
          "#f44",
          "#678",
          "#fc0",
        ][id],
      }}
    ></span>
  );
}
function Signal({ row }) {
  return (
    <span
      className="dbSignal"
      style={{
        color: [
          "#ec2884",
          "#0081ed",
          "#923dea",
          "#009e94",
          "#fa6600",
          "#009cf0",
        ][row.index],
      }}
    >
      {row.signal}
    </span>
  );
}
function Fit({ score }) {
  return (
    <span className="dbFit">
      <i
        style={{
          background: `conic-gradient(var(--blue) ${score}%, var(--line) 0)`,
        }}
      />
      {score}
    </span>
  );
}

export function Accounts({ G, ResizeHandle, ShellIcon }) {
  const [sort, sortBy] = useState(3),
    [order, reverse] = useState(1);
  const [menu, show] = useState(""),
    [filters, set] = useState([]),
    [org, switchOrg] = useState(0);
  const [tabs, update] = useState([]),
    [current, select] = useState(-1),
    [visible, toggle] = useState(true),
    [width, resize] = useState(380),
    [saved, save] = useState([]);
  const bar = useRef(null),
    strip = useRef(null);
  const selected = rows[current];
  const items = rows
    .filter((r) =>
      [signals, countries].every(
        (list, i) =>
          !filters.some((x) => list.includes(x)) ||
          filters.includes(i ? r.country : r.signal),
      ),
    )
    .sort((a, b) => {
      const key = fields[sort];
      return (
        order * (sort < 2 ? a[key].localeCompare(b[key]) : a[key] - b[key])
      );
    });
  function open(id) {
    select(id);
    toggle(true);
    if (!tabs.includes(id)) update([...tabs, id]);
  }
  function remove(id) {
    const next = tabs.filter((x) => x !== id);
    update(next);
    if (id === current) select(next.at(-1) ?? -1);
  }
  useEffect(() => {
    if (!menu) return;
    const dismiss = (e) => {
      if (!bar.current?.contains(e.target)) show("");
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [menu]);
  useEffect(() => {
    strip.current
      ?.querySelector("[aria-selected=true]")
      ?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [current, visible]);
  return (
    <div
      className="db197"
      onKeyDown={(e) => {
        if (e.key === "Escape" && menu) {
          e.stopPropagation();
          bar.current?.querySelector("[aria-expanded=true]")?.focus();
          show("");
        }
      }}
    >
      <div className="dbCenter">
        <div className="dbHeader">
          <span>Accounts</span>
          <span>/</span>Database
          {!visible && (
            <button aria-label="Open account" onClick={() => toggle(true)}>
              <ShellIcon name="right" />
            </button>
          )}
        </div>
        <div className="dbActions" ref={bar}>
          <button
            aria-expanded={menu === "org"}
            onClick={() => show(menu === "org" ? "" : "org")}
          >
            <i className="dbLogo" />
            {organizations[org]}
            <G n={15} z={13} />
          </button>
          <span />
          <button
            aria-expanded={menu === "filter"}
            onClick={() => show(menu === "filter" ? "" : "filter")}
          >
            <G n={18} z={14} />
            Filter <G n={15} z={13} />
          </button>
          {filters.map((k) => (
            <button key={k} onClick={() => set(filters.filter((x) => x !== k))}>
              {k} ×
            </button>
          ))}
          {menu === "org" && (
            <div className="dbMenu">
              {organizations.map((x, j) => (
                <button
                  key={x}
                  onClick={() => {
                    switchOrg(j);
                    show("");
                  }}
                >
                  {x}
                  {j === org && <G n={12} />}
                </button>
              ))}
            </div>
          )}
          {menu === "filter" && (
            <div role="dialog" aria-label="Filter" className="dbMenu dbFilter">
              <div>
                Filter
                <button
                  disabled={!filters.length}
                  onClick={() => {
                    bar.current.querySelector("[aria-expanded=true]").focus();
                    set([]);
                  }}
                >
                  Clear all
                </button>
              </div>
              {[signals, countries].map((list, j) => (
                <details key={j} open>
                  <summary>
                    {j ? "Country" : "Signal"}　{list.length}
                  </summary>
                  {list.map((s) => (
                    <button
                      key={s}
                      role="checkbox"
                      aria-checked={filters.includes(s)}
                      onClick={() =>
                        set(
                          filters.includes(s)
                            ? filters.filter((x) => x !== s)
                            : [...filters, s],
                        )
                      }
                    >
                      <i>{filters.includes(s) && <G n={12} />}</i>
                      {s}
                    </button>
                  ))}
                </details>
              ))}
            </div>
          )}
        </div>
        <div className="dbScroll">
          <table>
            <colgroup>
              {["6%", "28%", "21%", "20%", "16%", "9%"].map((w) => (
                <col key={w} style={{ width: w }} />
              ))}
            </colgroup>
            <thead>
              <tr>
                <th>#</th>
                {columns.map((x, j) => (
                  <th
                    key={x}
                    aria-sort={
                      sort === j
                        ? order * (j === 3 ? -1 : 1) > 0
                          ? "ascending"
                          : "descending"
                        : undefined
                    }
                  >
                    <button
                      onClick={() => {
                        sortBy(j);
                        reverse(
                          j === sort ? -order : j === 2 || j === 4 ? -1 : 1,
                        );
                      }}
                    >
                      {x}
                      {sort === j && (
                        <G n={order * (j === 3 ? -1 : 1) > 0 ? 7 : 15} z={12} />
                      )}
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {items.map((r, j) => (
                <tr
                  key={r.id}
                  tabIndex={0}
                  aria-selected={r.id === current}
                  onClick={() => open(r.id)}
                  onKeyDown={(e) => {
                    if (["Enter", " "].includes(e.key)) {
                      e.preventDefault();
                      open(r.id);
                    }
                  }}
                >
                  <td>{j + 1}</td>
                  <td>
                    <div>
                      <Mark id={r.id} />
                      <span>
                        {r.name}
                        <small>{r.country}</small>
                      </span>
                    </div>
                  </td>
                  <td>
                    <Signal row={r} />
                  </td>
                  <td>
                    {r.size}
                    <small style={{ color: r.id === 11 ? "#f43" : undefined }}>
                      {r.growth}
                    </small>
                  </td>
                  <td>
                    <div>
                      <span className="dbAgent" aria-hidden="true"></span>
                      {r.found}
                    </div>
                  </td>
                  <td>
                    <Fit score={r.fit} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!items.length && (
            <button onClick={() => set([])}>
              No accounts found · Clear all
            </button>
          )}
          <div className="dbPager">
            {items.length ? "1–" + items.length : "0"} of {items.length}{" "}
            accounts
            <span />
            Page 1 of 1
            <button aria-label="Previous page" disabled>
              <G n={25} />
            </button>
            <button aria-label="Next page" disabled>
              <G n={21} />
            </button>
          </div>
        </div>
      </div>
      {visible && (
        <div className="dbInspector" style={{ width: width - 12 }}>
          <ResizeHandle
            label="account"
            side={-1}
            home={380}
            lo={320}
            hi={560}
            workspace
            size={width}
            set={resize}
          />
          <div className="dbStrip">
            <div ref={strip} role="tablist">
              {(tabs.length ? tabs : [-1]).map((id) => (
                <button
                  key={id}
                  role="tab"
                  aria-selected={id === current}
                  onClick={() => select(id)}
                  onKeyDown={(e) => {
                    if (e.key === "Delete") remove(id);
                    if (
                      ["ArrowLeft", "ArrowRight"].includes(e.key) &&
                      tabs.length
                    ) {
                      const i =
                        (tabs.indexOf(id) +
                          (e.key === "ArrowLeft" ? -1 : 1) +
                          tabs.length) %
                        tabs.length;
                      select(tabs[i]);
                      strip.current.children[i].focus();
                    }
                  }}
                >
                  <G n={22} z={14} />
                  {rows[id]?.name ?? "Account"}
                  {id !== -1 && (
                    <span
                      aria-hidden="true"
                      onClick={(e) => {
                        e.stopPropagation();
                        remove(id);
                      }}
                    >
                      ×
                    </span>
                  )}
                </button>
              ))}
            </div>
            <button aria-label="Close account" onClick={() => toggle(false)}>
              <ShellIcon name="right" />
            </button>
          </div>
          <div role="tabpanel">
            {!selected ? (
              <div className="dbEmpty">
                <div>
                  {[1, 0, 5].map((id) => (
                    <Mark key={id} id={id} />
                  ))}
                </div>
                <b>No account open</b>Pick a row to see what the agent found,
                <br /> the company's details and its activity.
              </div>
            ) : (
              <React.Fragment key={current}>
                <div className="dbProfile">
                  <Mark id={current} />
                  <h3>{selected.name}</h3>
                  <span>
                    {selected.sector} · {selected.country}
                  </span>
                  <div className="dbRating">
                    <Signal row={selected} />
                    <Fit score={selected.fit} />
                    {selected.rating}
                  </div>
                  <div className="dbReport">
                    <div>
                      <span className="dbAgent" aria-hidden="true"></span>{" "}
                      Research agent <span>{selected.found}</span>
                    </div>
                    <p>
                      {selected.reason}. With {selected.size} people in{" "}
                      {selected.sector}, it's a {selected.rating.toLowerCase()}{" "}
                      for your ideal customer.
                    </p>
                  </div>
                  <b>Details</b>
                  {[
                    "Website",
                    "Industry",
                    "Headquarters",
                    "People",
                    "Growth",
                    "Funding",
                    "Founded",
                  ].map((s, j) => (
                    <div className="dbFact" key={s}>
                      <G n={[16, 1, 0, 13, 8, 9, 6][j]} z={14} />
                      {s}
                      <span
                        style={{
                          color:
                            j === 0
                              ? "var(--blue)"
                              : j === 4
                                ? current === 11
                                  ? "#f43"
                                  : "#0a6"
                                : undefined,
                        }}
                      >
                        {
                          [
                            selected.site,
                            selected.sector,
                            selected.country,
                            selected.size,
                            selected.growth,
                            selected.round,
                            selected.year,
                          ][j]
                        }
                      </span>
                    </div>
                  ))}
                  <b>Activity</b>
                  {[
                    selected.reason,
                    "Scored the fit at " + selected.fit + " of 100",
                    "Added the account to the database",
                  ].map((s, j) => (
                    <div className="dbEvent" key={j}>
                      {s}
                      <span>
                        {j === 2 ? selected.added + "d ago" : selected.found}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="dbBottom">
                  <button
                    onClick={() =>
                      save(
                        saved.includes(current)
                          ? saved.filter((x) => x !== current)
                          : [...saved, current],
                      )
                    }
                  >
                    {saved.includes(current) ? (
                      "Remove from list"
                    ) : (
                      <>
                        <G n={3} z={14} /> Add to list
                      </>
                    )}
                  </button>
                  <button onClick={() => open(current)}>Open account</button>
                </div>
              </React.Fragment>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
