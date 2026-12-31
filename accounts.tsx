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

function AccountControls({ filters, set, G }) {
  const [menu, show] = useState(""),
    [org, switchOrg] = useState(0),
    [collapsed, toggle] = useState([false, false]),
    [focus, target] = useState("Signal");
  const bar = useRef(null),
    filter = useRef(null),
    team = useRef(null);
  const selected = [...signals, ...countries].filter((k) =>
    filters.includes(k),
  );
  const picks = selected.slice(
    0,
    selected.length <= 2
      ? 2
      : Math.min(2, selected[0].length + selected[1].length > 27 ? 1 : 2),
  );
  function change(x) {
    set(filters.includes(x) ? filters.filter((k) => k !== x) : [...filters, x]);
  }
  function dismiss() {
    (menu === "org" ? team : filter).current.focus();
    show("");
  }
  useEffect(() => {
    if (!menu) return;
    const click = (e) => {
      if (!bar.current?.contains(e.target)) show("");
    };
    document.addEventListener("pointerdown", click);
    bar.current
      .querySelector(
        menu === "org"
          ? "[role=menuitemradio][aria-checked=true]"
          : ".dbFilter button[data-pick]",
      )
      ?.focus({ preventScroll: true });
    return () => document.removeEventListener("pointerdown", click);
  }, [menu]);
  function travel(e) {
    if (!menu) return;
    if (e.key === "Escape" || e.key === "Tab") {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
      }
      dismiss();
      return;
    }
    const b = e.target;
    const buttons = [
      ...bar.current.querySelectorAll(
        menu === "org" ? "[role=menuitemradio]" : "[data-pick]",
      ),
    ];
    const i = buttons.indexOf(b);
    if (i === -1) return;
    if (menu === "filter" && ["ArrowLeft", "ArrowRight"].includes(e.key)) {
      const index = Number(b.dataset.pick);
      toggle(
        collapsed.map((v, j) => (index === j ? e.key === "ArrowLeft" : v)),
      );
      if (e.key === "ArrowLeft")
        bar.current.querySelector('[data-pick="' + index + '"]').focus();
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    const n = {
      Home: 0,
      End: buttons.length - 1,
      ArrowDown: i + 1,
      ArrowUp: i - 1,
    }[e.key];
    if (n === undefined) return;
    e.preventDefault();
    e.stopPropagation();
    buttons[
      menu === "org"
        ? (n + buttons.length) % buttons.length
        : Math.max(0, Math.min(n, buttons.length - 1))
    ].focus();
  }
  return (
    <div className="dbActions" ref={bar} onKeyDown={travel}>
      <button
        ref={team}
        aria-haspopup="menu"
        aria-expanded={menu === "org"}
        onClick={() => show(menu === "org" ? "" : "org")}
      >
        <i className="dbLogo" aria-hidden="true" data-org={org} />
        {organizations[org]}
        <G n={15} z={13} />
      </button>
      <span />
      <div className="dbFilterTrigger">
        <button
          ref={filter}
          aria-haspopup="dialog"
          aria-expanded={menu === "filter"}
          onClick={() => {
            target("Signal");
            show(menu === "filter" ? "" : "filter");
          }}
        >
          <G n={18} z={14} />
          Filter {filters.length === 0 ? <G n={15} z={13} /> : <i />}
        </button>
        {filters.length > 0 && (
          <button
            aria-label="Clear filter"
            tabIndex={-1}
            onClick={() => {
              filter.current.focus();
              set([]);
              show("");
            }}
          >
            <G n={17} z={12} />
          </button>
        )}
        {menu === "filter" && (
          <div role="dialog" aria-label="Filter" className="dbMenu dbFilter">
            <div className="dbFilterHeading">
              Filter
              <button
                disabled={!filters.length}
                onClick={() => {
                  bar.current.querySelector("[data-pick]").focus();
                  set([]);
                }}
              >
                Clear all
              </button>
            </div>
            <div className="dbFilterChips" data-active={!!filters.length}>
              {picks.map((x) => (
                <span key={x}>
                  {x}
                  <button
                    aria-label={"Remove " + x}
                    onClick={() => {
                      bar.current.querySelector("[data-pick]").focus();
                      change(x);
                    }}
                  >
                    <G n={17} z={12} />
                  </button>
                </span>
              ))}
              {picks.length < selected.length && (
                <span>+{selected.length - picks.length}</span>
              )}
            </div>
            <div className="dbChoices">
              {[signals, countries].map((list, j) => {
                const name = j ? "Country" : "Signal";
                const n = list.filter((s) => filters.includes(s)).length;
                return (
                  <React.Fragment key={name}>
                    <button
                      className="dbCategory"
                      data-pick={j}
                      aria-expanded={!collapsed[j]}
                      tabIndex={focus === name ? 0 : -1}
                      onFocus={() => target(name)}
                      onClick={() =>
                        toggle(collapsed.map((b, i) => (i === j ? !b : b)))
                      }
                    >
                      <G n={collapsed[j] ? 21 : 15} z={13} />
                      {name}
                      <span>{list.length}</span>
                      {n > 0 && (
                        <span key={n}>
                          {n} filter{n !== 1 ? "s" : ""}
                        </span>
                      )}
                    </button>
                    {!collapsed[j] && (
                      <div role="group" aria-label={name}>
                        {list.map((s) => (
                          <button
                            key={s}
                            data-pick={j}
                            role="checkbox"
                            tabIndex={focus === s ? 0 : -1}
                            onFocus={() => target(s)}
                            aria-checked={filters.includes(s)}
                            onClick={() => change(s)}
                          >
                            <i>{filters.includes(s) && <G n={12} z={12} />}</i>
                            {s}
                          </button>
                        ))}
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        )}
      </div>
      {menu === "org" && (
        <div role="menu" className="dbMenu">
          {organizations.map((x, j) => (
            <button
              role="menuitemradio"
              tabIndex={-1}
              aria-checked={org === j}
              key={x}
              onClick={() => {
                switchOrg(j);
                dismiss();
              }}
            >
              <i className="dbLogo" aria-hidden="true" data-org={j} />
              {x}
              {j === org && <G n={12} z={14} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function AccountSeparator({ width, resize }) {
  const drag = useRef(null);
  function apply(n) {
    resize(Math.min(560, Math.max(320, Math.round(n))));
  }
  return (
    <div
      className="railGrip"
      tabIndex={0}
      role="separator"
      aria-orientation="vertical"
      aria-label="Resize account"
      aria-valuenow={width}
      aria-valuemin={320}
      aria-valuemax={560}
      onDoubleClick={() => apply(380)}
      onKeyDown={(e) => {
        const step = e.shiftKey ? 48 : 16;
        const n = {
          ArrowLeft: width + step,
          ArrowRight: width - step,
          Home: 320,
          End: 560,
        }[e.key];
        if (n !== undefined) {
          apply(n);
          e.preventDefault();
          e.stopPropagation();
        }
      }}
      onPointerDown={(e) => {
        if (e.button) return;
        e.preventDefault();
        const node = e.currentTarget,
          frame = node.closest(".xdesktop");
        node.focus({ preventScroll: true });
        node.setPointerCapture(e.pointerId);
        drag.current = {
          x: e.clientX,
          start: width,
          ratio: 1440 / frame.getBoundingClientRect().width,
        };
      }}
      onPointerMove={(e) => {
        const d = drag.current;
        if (d) apply(d.start + (d.x - e.clientX) * d.ratio);
      }}
      onLostPointerCapture={() => (drag.current = null)}
    />
  );
}

export function Accounts({ G, ShellIcon }) {
  const [sort, sortBy] = useState(3),
    [order, reverse] = useState(1);
  const [filters, set] = useState([]),
    [focused, focus] = useState(0);
  const [tabs, update] = useState([]),
    [current, select] = useState(-1),
    [visible, toggle] = useState(true),
    [width, resize] = useState(380);
  const strip = useRef(null);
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
  function remove(id, keyboard = false) {
    if (id === -1) return;
    const next = tabs.filter((x) => x !== id);
    const active =
      current === id
        ? (next[Math.min(tabs.indexOf(id), next.length - 1)] ?? -1)
        : current;
    update(next);
    select(active);
    if (keyboard)
      requestAnimationFrame(() =>
        strip.current?.querySelector("[role=tab][aria-selected=true]")?.focus(),
      );
  }
  useEffect(() => {
    strip.current
      ?.querySelector("[aria-selected=true]")
      ?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [current, visible]);
  return (
    <div
      className="db197"
      data-closed={!visible || undefined}
      style={{ "--account-width": width - 12 + "px" }}
      onKeyDown={(e) => {
        if (e.key === "Escape") e.stopPropagation();
      }}
    >
      <div className="dbCenter">
        <div className="dbHeader">
          <span>Accounts</span>
          <span>/</span>Database
          <button
            aria-label="Open account"
            className="dbReopen"
            aria-hidden={visible}
            tabIndex={visible ? -1 : 0}
            onClick={() => toggle(true)}
          >
            <ShellIcon name="right" />
          </button>
        </div>
        <AccountControls filters={filters} set={set} G={G} />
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
                  tabIndex={
                    r.id ===
                    (items.find((t) => t.id === focused) ?? items[0]).id
                      ? 0
                      : -1
                  }
                  data-selected={(visible && r.id === current) || undefined}
                  onFocus={() => focus(r.id)}
                  onClick={() => open(r.id)}
                  onKeyDown={(e) => {
                    const n = {
                      ArrowUp: j - 1,
                      ArrowDown: j + 1,
                      Home: 0,
                      End: items.length - 1,
                    }[e.key];
                    if (n !== undefined) {
                      e.preventDefault();
                      e.stopPropagation();
                      e.currentTarget.parentElement.children[
                        Math.max(0, Math.min(items.length - 1, n))
                      ].focus();
                    }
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
              {!items.length && (
                <tr>
                  <td colSpan={6}>
                    <div className="dbNoMatches">
                      Nothing matches these filters.
                      <button onClick={() => set([])}>Clear filters</button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          {items.length > 0 && (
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
          )}
        </div>
      </div>
      <div className="dbInspector" aria-hidden={!visible} inert={!visible}>
        <AccountSeparator width={width} resize={resize} />
        <div className="dbStrip">
          <div ref={strip} role="tablist" aria-label="Account">
            {(tabs.length ? tabs : [-1]).map((id) => (
              <span className="dbTab" key={id}>
                <button
                  role="tab"
                  aria-selected={id === current}
                  tabIndex={id === current ? 0 : -1}
                  onClick={() => select(id)}
                  onKeyDown={(e) => {
                    if (["Delete", "Backspace"].includes(e.key)) {
                      e.preventDefault();
                      remove(id, true);
                      return;
                    }
                    if (!tabs.length) return;
                    const index = tabs.indexOf(id);
                    const n = {
                      Home: 0,
                      End: tabs.length - 1,
                      ArrowLeft: index - 1,
                      ArrowRight: index + 1,
                    }[e.key];
                    if (n === undefined) return;
                    e.preventDefault();
                    e.stopPropagation();
                    const target = (n + tabs.length) % tabs.length;
                    select(tabs[target]);
                    strip.current
                      .querySelectorAll("[role=tab]")
                      [target].focus();
                  }}
                >
                  <G n={22} z={14} />
                  {rows[id]?.name ?? "Account"}
                </button>
                {id !== -1 && (
                  <button
                    className="dbRemove"
                    aria-label={"Close " + rows[id].name}
                    tabIndex={-1}
                    onClick={() => remove(id)}
                  >
                    <G n={17} z={11} />
                  </button>
                )}
              </span>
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
                {/* The public demo leaves both actions local and unchanged. */}
                <button type="button">
                  <G n={3} z={14} /> Add to list
                </button>
                <button type="button">Open account</button>
              </div>
            </React.Fragment>
          )}
        </div>
      </div>
    </div>
  );
}
