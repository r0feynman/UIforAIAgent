const teamModels = [
  "Opus 5.5",
  "Sonnet 5.5",
  "Haiku 5.5",
  "GPT-6",
  "GPT-6 mini",
  "Gemini 3.8 Pro",
  "Gemini 3.8 Flash",
  "Grok 5",
];
const teamColors = [
  "#0190fe",
  "#a651f0",
  "#13b3a0",
  "#ee3e9e",
  "#f28a2e",
  "#e8b000",
];
const teamJobs = [
  [
    "Running the migration on staging",
    "Checking 48,210 rows",
    "Writing the summary for review",
  ],
  [
    "Writing comments on PR #482",
    "Running the test suite",
    "Approving PR #482",
  ],
  [
    "Drafting the release highlights",
    "Matching the brand voice",
    "Sending the draft to Priya",
  ],
];
const teamProfiles = [
  [
    "Builder",
    "Writes and ships code",
    0,
    0,
    38,
    46.2,
    "AM Alex Morgan",
    "",
    10,
    "Work in the Fieldwork monorepo. Submit small pull requests with tests. Wait for a person to approve production releases. When changing user data, run the migration on staging first and share the result.",
    "Code review|Release notes|Spreadsheet analysis",
    "GitHub|Linear|Slack",
    [
      "Migrate users table",
      "now",
      "Fix flaky checkout test",
      "3 hours ago",
      "Billing webhooks",
      "yesterday",
    ],
    [2, 5, 3, 4, 2, 2, 5, 9, 3, 8, 8, 3, 4, 3],
  ],
  [
    "Reviewer",
    "Reviews pull requests",
    1,
    0,
    64,
    21.8,
    "AM Alex Morgan",
    "",
    20,
    "Check new pull requests within an hour. Review security and correctness before style. Wait until every test passes to approve.",
    "Code review",
    "GitHub|Slack",
    [
      "Review PR #482",
      "now",
      "Review PR #479",
      "2 hours ago",
      "Review PR #477",
      "5 hours ago",
    ],
    [4, 7, 6, 10, 15, 5, 3, 9, 12, 9, 10, 6, 8, 10],
  ],
  [
    "Writer",
    "Drafts posts, emails and notes",
    1,
    0,
    27,
    12.4,
    "PS Priya Shah",
    "",
    10,
    "Use the Fieldwork voice. Keep sentences brief and friendly, avoid jargon and use British spelling. Get approval before sending.",
    "Brand voice|Weekly report|Release notes",
    "Google Drive|Slack|Gmail",
    [
      "Release notes v2.4",
      "now",
      "Weekly metrics digest",
      "20 minutes ago",
      "Onboarding emails",
      "1 hour ago",
    ],
    [3, 1, 4, 6, 2, 1, 4, 5, 3, 6, 2, 4, 3, 4],
  ],
  [
    "Ops",
    "Keeps data and tools tidy",
    4,
    1,
    112,
    8.6,
    "JW Jonas Weber",
    "7 minutes ago",
    40,
    "Tidy up CRM records, review dependencies nightly and reconcile invoices with purchase orders. Ask for approval for payments above €1,000.",
    "Spreadsheet analysis|Invoice extraction",
    "HubSpot|Stripe|GitHub",
    [
      "Clean up CRM contacts",
      "7 minutes ago",
      "Dependency audit",
      "9 hours ago",
    ],
    [13, 9, 18, 26, 9, 3, 18, 10, 16, 9, 23, 16, 10, 28],
  ],
  [
    "Researcher",
    "Reads widely, writes cited briefs",
    5,
    1,
    9,
    31.5,
    "PS Priya Shah",
    "2 hours ago",
    2,
    "Cite the sources you use. Verify claims against two sources and flag anything you could not confirm.",
    "Deep research|Competitor watch",
    "Web|Google Drive",
    ["Competitor scan", "2 hours ago"],
    [0, 1, 2, 0, 2, 1, 1, 2, 0, 1, 1, 2, 1, 2],
  ],
  [
    "Support",
    "Answers customer questions",
    7,
    2,
    0,
    0,
    "JW Jonas Weber",
    "3 days ago",
    0,
    "Use the help centre for answers. Refer questions about invoices or refunds to a person.",
    "Brand voice",
    "Gmail|Slack",
    ["Answered 41 tickets", "3 days ago"],
    [],
  ],
].map(
  (
    [
      name,
      job,
      model,
      status,
      runs,
      cost,
      owner,
      when,
      max,
      notes,
      skills,
      apps,
      tasks,
      bars,
    ],
    id,
  ) => ({
    id,
    name,
    job,
    model,
    status,
    runs,
    cost,
    owner,
    when,
    max,
    notes,
    skills: skills.split("|"),
    apps: apps.split("|"),
    tasks,
    bars,
    color: teamColors[id],
  }),
);
function TeamSymbol({ profile, size = 21 }) {
  const patterns = [
    [1, 3, 4, 5, 7],
    [0, 2, 3, 4, 5, 6, 8],
    [0, 1, 2, 3, 5, 6, 7, 8],
    [0, 4, 5, 7],
    [0, 1, 2, 3, 5, 7],
    [1, 3, 5, 7],
  ];
  return (
    <span
      className="teamSymbol"
      style={{
        width: size,
        height: size,
        color: profile.color,
        background: paper,
      }}
      aria-hidden="true"
    >
      {series(9, (j) => (
        <i
          key={j}
          style={{
            opacity: patterns[profile.id % 6].includes(j) ? 1 : 0.1,
            animationDelay: ((j % 3) + Math.floor(j / 3)) * 120 + "ms",
          }}
        />
      ))}
    </span>
  );
}
function TeamProduct({ name }) {
  const n = appNames.findIndex((a) => a.toLowerCase() === name.toLowerCase());
  return (
    <span aria-hidden="true" className="teamProduct">
      {n < 0 ? (
        <G n={name === "GitHub" ? 28 : 24} z={12} />
      ) : (
        <Brand n={n} z={12} />
      )}
    </span>
  );
}
function TeamModel({ model }) {
  return (
    <>
      <span
        aria-hidden="true"
        className="teamModelMark"
        style={{
          color:
            model < 3
              ? "#d66e41"
              : model < 5
                ? "currentColor"
                : model < 7
                  ? "#315cf0"
                  : "#777",
        }}
      />
      {teamModels[model]}
    </>
  );
}
function TeamCreate({ dismiss, save, next }) {
  const [name, rename] = state(""),
    [job, describe] = state(""),
    [model, pick] = state(1),
    [color, tint] = state(teamColors[0]);
  function trap(e) {
    if (e.key === "Escape") {
      e.stopPropagation();
      e.preventDefault();
      dismiss();
      return;
    }
    if (e.key === "Tab") {
      const nodes = [
        ...e.currentTarget.querySelectorAll(
          "button:not(:disabled),input,textarea",
        ),
      ];
      if (e.shiftKey && document.activeElement === nodes[0]) {
        e.preventDefault();
        nodes.at(-1).focus();
      } else if (!e.shiftKey && document.activeElement === nodes.at(-1)) {
        e.preventDefault();
        nodes[0].focus();
      }
    }
  }
  function submit(e) {
    e.preventDefault();
    if (!name.trim() || !job.trim()) return;
    save({
      name: name.trim(),
      job: job.trim(),
      model,
      color,
      id: next,
      status: 1,
      runs: 0,
      cost: 0,
      skills: [],
      apps: [],
      tasks: [],
      notes: "You are " + name.trim() + ". " + job.trim() + ".",
    });
  }
  return (
    <div
      className="teamVeil"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) dismiss();
      }}
    >
      <form
        role="dialog"
        aria-modal="true"
        className="teamForm"
        onSubmit={submit}
        onKeyDown={trap}
      >
        <header>
          <TeamSymbol profile={{ id: 0, color }} size={34} />
          <div>
            <b>New agent</b>
            <div>Give it a job – then the apps it may use</div>
          </div>
          {space}
          <button type="button" aria-label="Close" onClick={dismiss}>
            <G n={17} />
          </button>
        </header>
        <label>
          Name
          <input
            autoFocus
            placeholder="e.g. Scout"
            value={name}
            onChange={(e) => rename(e.target.value)}
          />
        </label>
        <label>
          What does it do?
          <textarea
            placeholder="e.g. Finds leads that look like our best customers"
            value={job}
            onChange={(e) => describe(e.target.value)}
          />
        </label>
        <div>
          Model
          <div className="teamModels" role="radiogroup" aria-label="Model">
            {teamModels.map((m, j) => (
              <button
                type="button"
                key={m}
                role="radio"
                aria-checked={model === j}
                onClick={() => pick(j)}
              >
                <TeamModel model={j} />
              </button>
            ))}
          </div>
        </div>
        <div>
          Color
          <div className="teamColors" role="radiogroup" aria-label="Color">
            {teamColors.map((c) => (
              <button
                type="button"
                role="radio"
                aria-label={c}
                key={c}
                aria-checked={color === c}
                style={{ background: c, color: c }}
                onClick={() => tint(c)}
              />
            ))}
          </div>
        </div>
        <footer>
          {space}
          <button type="button" onClick={dismiss}>
            Cancel
          </button>
          <button
            disabled={!name.trim() || !job.trim()}
            className="teamSolid"
            type="submit"
          >
            Create agent
          </button>
        </footer>
      </form>
    </div>
  );
}
function TeamSeparator({ width, setWidth }) {
  const start = useRef(null);
  const set = (n) => setWidth(Math.round(Math.max(300, Math.min(520, n))));
  return (
    <div
      className="railGrip teamResize"
      tabIndex={0}
      role="separator"
      aria-orientation="vertical"
      aria-label="Resize agent"
      aria-valuemin={300}
      aria-valuemax={520}
      aria-valuenow={width}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        const el = e.currentTarget;
        e.preventDefault();
        el.setPointerCapture(e.pointerId);
        start.current = [
          width,
          e.clientX,
          1440 / el.closest(".xdesktop").getBoundingClientRect().width,
        ];
      }}
      onPointerMove={(e) => {
        if (start.current) {
          const [w, x, s] = start.current;
          set(w + (x - e.clientX) * s);
        }
      }}
      onLostPointerCapture={() => (start.current = null)}
      onDoubleClick={() => set(360)}
      onKeyDown={(e) => {
        const step = e.shiftKey ? 48 : 16;
        const n = {
          Home: 300,
          End: 520,
          ArrowLeft: width + step,
          ArrowRight: width - step,
        }[e.key];
        if (n != null) {
          e.preventDefault();
          set(n);
        }
      }}
    />
  );
}
function TeamPanel({
  closed,
  person: p,
  width,
  setWidth,
  close,
  visit,
  change,
  status,
}) {
  const [all, expand] = state(false);
  const tab = useRef(null);
  useEffect(() => expand(false), [p.id]);
  return (
    <section
      className="teamPanel"
      inert={closed || undefined}
      style={{ width: (width * 1300) / 1440 - 12 }}
    >
      <TeamSeparator width={width} setWidth={setWidth} />
      <header className="teamToolbar">
        <div className="teamTab">
          <button
            ref={tab}
            role="tab"
            aria-keyshortcuts="Delete"
            aria-selected="true"
            onKeyDown={(e) => {
              if (e.key === "Delete") {
                e.preventDefault();
                close(true);
              }
            }}
          >
            <G n={13} z={14} />
            {p.name}
          </button>
          <button
            aria-label={"Close " + p.name}
            tabIndex={-1}
            onClick={(e) => close(true, e.detail === 0)}
          >
            <G n={17} z={10} />
          </button>
        </div>
        {space}
        <TeamToggle onToggle={() => close(false)} />
      </header>
      <div className="teamDetails" key={p.id}>
        <header>
          <TeamSymbol profile={p} />
          <div>
            <b>{p.name}</b>
            <div>{p.job}</div>
          </div>
          {space}
          <button className="teamSolid" onClick={() => visit(220)}>
            <G n={5} z={13} />
            Message
          </button>
          <button
            className="teamPause"
            aria-label={p.status === 2 ? "Resume" : "Pause"}
            onClick={change}
          >
            <G n={p.status === 2 ? 27 : 26} z={13} />
          </button>
        </header>
        <dl>
          <dt>Status</dt>
          <dd>
            {p.status === 0 && <i className="teamOnline" />}
            {status}
          </dd>
          <dt>Model</dt>
          <dd>
            <TeamModel model={p.model} />
          </dd>
          {p.owner && (
            <>
              <dt>Reports to</dt>
              <dd>
                <span className="teamInitials">{p.owner.slice(0, 2)}</span>
                {p.owner.slice(3)}
              </dd>
            </>
          )}
          {p.status !== 0 && p.when && (
            <>
              <dt>Last ran</dt>
              <dd>{p.when}</dd>
            </>
          )}
        </dl>
        {!!p.runs && (
          <section>
            <header>
              Runs{space}
              {p.runs} this week · €{p.cost.toFixed(2)}
            </header>
            <div className="teamBars">
              <div>{p.max}</div>
              <div>{p.max / 2}</div>
              <div>0</div>
              <div className="teamPlot">
                {p.bars.map((n, j) => (
                  <i
                    key={j}
                    style={{
                      height: (100 * n) / p.max + "%",
                      opacity: j < 7 ? 0.23 : 0.83,
                      animationDelay: j * 24 + "ms",
                    }}
                  />
                ))}
              </div>
            </div>
            <header>2 weeks ago{space}Today</header>
          </section>
        )}
        <section>
          Instructions
          <div className="teamNotes">
            <div className={p.id === 0 && !all ? "teamShort" : ""}>
              {p.notes}
            </div>
            {p.id === 0 && (
              <button aria-expanded={all} onClick={() => expand(!all)}>
                {all ? "Show less" : "Show all"}
              </button>
            )}
          </div>
        </section>
        {p.skills.length > 0 && (
          <section>
            <header>
              Skills{space}
              <button onClick={() => visit(217)}>
                Skills
                <G n={21} z={10} />
              </button>
            </header>
            <div className="teamTags">
              {p.skills.map((s) => (
                <span key={s}>
                  <G n={24} z={11} />
                  {s}
                </span>
              ))}
            </div>
          </section>
        )}
        {p.apps.length > 0 && (
          <section>
            <header>
              Can use{space}
              <button onClick={() => visit(212)}>
                Permissions
                <G n={21} z={10} />
              </button>
            </header>
            <div className="teamTags">
              {p.apps.map((s) => (
                <span key={s}>
                  <TeamProduct name={s} />
                  {s}
                </span>
              ))}
            </div>
          </section>
        )}
        <section>
          Recent tasks
          {p.tasks.length ? (
            series(p.tasks.length / 2, (j) => (
              <header className="teamTask" key={j}>
                <i className={j === 0 && p.status === 0 ? "teamRunning" : ""} />
                <b>{p.tasks[j * 2]}</b>
                {space}
                {p.tasks[j * 2 + 1]}
              </header>
            ))
          ) : (
            <div>Nothing yet – give it a first task in the Thread.</div>
          )}
        </section>
      </div>
    </section>
  );
}
function TeamToggle({ button, onToggle, collapsed = false, keyboard = false }) {
  const [tip, setTip] = state(false);
  const timer = useRef(null);
  function hide() {
    clearTimeout(timer.current);
    setTip(false);
  }
  function hint() {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setTip(true), 400);
  }
  useEffect(() => () => clearTimeout(timer.current), []);
  const label = collapsed ? "Open agent" : "Close agent";
  return (
    <>
      <button
        ref={button}
        className={collapsed ? "teamRestore" : "teamClosePanel"}
        aria-label={label}
        onClick={onToggle}
        onMouseEnter={hint}
        onMouseLeave={hide}
        onFocus={keyboard ? hint : undefined}
        onBlur={hide}
      >
        <G n={22} />
      </button>
      {tip && (
        <span role="tooltip" className="teamTip">
          {label}
        </span>
      )}
    </>
  );
}
function AgentWorkspace({ rail, visit }) {
  const [profiles, update] = state(teamProfiles),
    [selected, pick] = state(0),
    [open, show] = state(true),
    [width, resize] = state(360);
  const [filter, filterBy] = state(0),
    [view, display] = state(0),
    [modal, create] = state(false),
    [tick, advance] = state(0),
    [notice, notify] = state("");
  const trigger = useRef(null),
    panelButton = useRef(null),
    tabs = useRef(null),
    cards = useRef(null),
    restore = useRef(false),
    timer = useRef(null);
  const groups = ["All agents", "Working", "Idle", "Paused"];
  const counts = groups.map((_, j) =>
    j === 0
      ? profiles.length
      : profiles.filter((a) => a.status === j - 1).length,
  );
  const [removed, remove] = state(false),
    keyboard = useRef(false);
  const active = profiles[selected];
  const rows = profiles.filter((a) => !filter || a.status === filter - 1);
  function status(p) {
    return p.status === 0
      ? teamJobs[p.id][Math.floor((tick + 2 - p.id) / 3) % 3]
      : groups[p.status + 1];
  }
  useEffect(() => {
    let interval;
    const first = setTimeout(() => {
      advance(1);
      interval = setInterval(() => advance((n) => n + 1), 2600);
    }, 2600);
    return () => {
      clearTimeout(first);
      clearInterval(interval);
      clearTimeout(timer.current);
    };
  }, []);
  useLayoutEffect(() => {
    if (tick >= 7) {
      const k = (tick - 7) % 9;
      if (k > 2) return;
      update((prev) =>
        prev.map((p) =>
          p.id === k && p.status === 0 ? { ...p, runs: p.runs + 1 } : p,
        ),
      );
    }
  }, [tick]);
  function message(s) {
    clearTimeout(timer.current);
    notify(s);
    timer.current = setTimeout(() => notify(""), 2200);
  }
  useLayoutEffect(() => {
    if (restore.current) {
      panelButton.current?.focus();
      restore.current = false;
    }
  }, [open]);
  function choose(j) {
    pick(j);
    remove(false);
    show(true);
  }
  function change() {
    const pause = active.status !== 2;
    update((list) =>
      list.map((p) =>
        p.id === selected
          ? {
              ...p,
              status: pause ? 2 : 1,
              when: p.status === 0 ? "just now" : p.when,
            }
          : p,
      ),
    );
    message(active.name + (pause ? " paused" : " is back"));
  }
  function save(p) {
    update([...profiles, p]);
    create(false);
    filterBy(0);
    choose(p.id);
    message(p.name + " joined the team");
  }
  function move(e, n, j, select, vertical = false) {
    if (
      ![
        "ArrowLeft",
        "ArrowRight",
        ...(vertical ? ["ArrowUp", "ArrowDown"] : []),
      ].includes(e.key)
    )
      return;
    e.preventDefault();
    const k = (j + (["ArrowLeft", "ArrowUp"].includes(e.key) ? -1 : 1) + n) % n;
    select(k);
    e.currentTarget.parentElement.querySelectorAll("button")[k]?.focus();
  }
  return (
    <>
      {!open && (
        <TeamToggle
          collapsed
          button={panelButton}
          keyboard={keyboard.current}
          onToggle={() => choose(selected)}
        />
      )}
      {rail}
      <section className="teamMain">
        <header className="teamToolbar">
          <div role="tablist" ref={tabs}>
            <i
              style={{
                width: [86, 77, 51, 71][filter],
                transform: "translateX(" + [0, 89, 169, 223][filter] + "px)",
              }}
            />
            {groups.map((g, j) => (
              <button
                key={g}
                role="tab"
                aria-selected={filter === j}
                tabIndex={filter === j ? 0 : -1}
                onClick={() => filterBy(j)}
                onKeyDown={(e) => move(e, 4, j, filterBy)}
              >
                {g}
                <span>{counts[j]}</span>
              </button>
            ))}
          </div>
          {space}
          <div role="radiogroup">
            <i style={{ transform: "translateX(" + view * 27 + "px)" }} />
            {["Grid", "List"].map((s, j) => (
              <button
                key={s}
                role="radio"
                aria-label={s}
                tabIndex={view === j ? 0 : -1}
                aria-checked={view === j}
                onClick={() => display(j)}
                onKeyDown={(e) => move(e, 2, j, display)}
              >
                <G n={j ? 10 : 22} z={13} />
              </button>
            ))}
          </div>
          <button
            className="teamSolid"
            aria-haspopup="dialog"
            ref={trigger}
            onClick={() => create(true)}
          >
            <G n={3} z={13} />
            New agent
          </button>
          {!open && <span style={{ width: 28 }} />}
        </header>
        <div className="teamScroll">
          <div
            className={"teamCards " + (view ? "isList" : "")}
            ref={cards}
            key={filter + "-" + view}
          >
            {rows.map((p, j) => (
              <div
                key={p.id}
                className={"teamItem" + (p.id >= 6 ? " teamAdded" : "")}
                style={{ animationDelay: j * 35 + "ms" }}
              >
                <button
                  className={"teamCard state" + p.status}
                  aria-current={open && p.id === selected ? "true" : undefined}
                  aria-label={p.name + ", " + p.job + ". " + status(p)}
                  onClick={() => choose(p.id)}
                  onKeyDown={(e) => {
                    const d = {
                      ArrowUp: -1,
                      ArrowDown: 1,
                      ArrowLeft: -1,
                      ArrowRight: 1,
                    }[e.key];
                    if (d) {
                      e.preventDefault();
                      cards.current.children[j + d]?.firstElementChild?.focus();
                    }
                  }}
                >
                  <span className="teamName">
                    <TeamSymbol profile={p} size={view ? 19 : 18} />
                    <span>
                      <b>{p.name}</b>
                      <span>{p.job}</span>
                    </span>
                  </span>
                  {!view && (
                    <span className="teamBadge">{groups[p.status + 1]}</span>
                  )}
                  <span className="teamApps">
                    {p.apps.map((name) => (
                      <TeamProduct key={name} name={name} />
                    ))}
                    {p.apps.length
                      ? "Access to " + p.apps.length + " apps"
                      : "No app access yet"}
                  </span>
                  {!!view && (
                    <span className="teamBadge">{groups[p.status + 1]}</span>
                  )}
                  <span className="teamMetrics">
                    <span>
                      <TeamModel model={p.model} />
                    </span>
                    {space}
                    {p.runs}
                    {view ? "" : " runs"}
                    <span>€{Math.round(p.cost)}</span>
                  </span>
                </button>
              </div>
            ))}
            {!rows.length && (
              <div className="teamBlank">
                No {groups[filter].toLowerCase()} agents right now.
              </div>
            )}
          </div>
        </div>
        <span className="teamAnnounce">
          {counts[1]} working, {counts[2]} idle, {counts[3]} paused
        </span>
        {notice && (
          <div className="secNotice" role="status" key={notice}>
            {notice}
          </div>
        )}
      </section>
      <div className={"teamSlot" + (open ? "" : " teamCollapsed")}>
        <div className="teamClip">
          {!removed && (
            <TeamPanel
              closed={!open}
              person={active}
              width={width}
              setWidth={resize}
              status={status(active)}
              change={change}
              visit={visit}
              close={(back, key = true) => {
                keyboard.current = back && key;
                restore.current = back;
                remove(back);
                show(false);
              }}
            />
          )}
        </div>
      </div>
      {modal && (
        <TeamCreate
          next={profiles.length}
          dismiss={() => {
            create(false);
            trigger.current?.focus();
          }}
          save={save}
        />
      )}
    </>
  );
}

function Mist({ i }) {
  const ref = useRef(null);
  useEffect(() => {
    const ctx = ref.current.getContext("2d"),
      w = 190,
      h = 120,
      pixels = ctx.createImageData(w, h),
      arr = pixels.data,
      colors = {
        190: [
          [255, 248, 240],
          [255, 199, 146],
          [250, 133, 96],
        ],
        194: [
          [249, 246, 255],
          [188, 173, 244],
          [136, 114, 220],
        ],
        195: [
          [237, 250, 248],
          [122, 202, 205],
          [52, 168, 184],
        ],
        192: [
          [251, 250, 252],
          [253, 144, 188],
          [114, 134, 253],
        ],
      }[i];
    function draw() {
      const t = performance.now() / 4100;
      for (let y = 0; y < h; y++)
        for (let x = 0; x < w; x++) {
          const u = x / w,
            v = y / h,
            m = Math.sin(u * 6 - t) + 0.6 * Math.cos(7 * v + t),
            a =
              u * 6 +
              m * 0.47 +
              (i === 190 ? 0.8 : i === 195 ? 1.35 : 0.46) *
                Math.cos(v * 5 - t + i) +
              0.5 * Math.sin(v * 4 + u * 4 + t * 0.7),
            b = v * 6 + 0.9 * Math.sin(a + t),
            f =
              Math.sin(2 * a + b + t) +
              0.7 * Math.sin(3 * b - m + t) +
              0.37 * Math.cos(2.5 * a + b * 1.5) +
              Math.cos((u * 7 + v * 1.4) * 1.25 + i + t) * 0.95;
          const p =
            i === 192
              ? Math.min(
                  1.99,
                  1.7 *
                    Math.exp(
                      -Math.pow(
                        (v - 0.91 - 0.045 * Math.cos(6 * u + 2 * t)) * 8,
                        2,
                      ),
                    ) *
                    (0.69 + 0.25 * Math.sin(9 * u + t)),
                )
              : Math.max(
                  0,
                  Math.min(
                    1.96,
                    ((v - 0.44) * 1.3 +
                      0.36 * f +
                      0.16 * Math.sin(4 * a + b + f) +
                      0.15 * Math.sin(5 * a - b) +
                      0.12 * Math.sin(b * 3 + m) +
                      0.09) *
                      Math.min(1, Math.max(0, v * 2.1 - 0.31)),
                  ),
                );
          const j = (y * w + x) * 4,
            k = Math.floor(p);
          for (let c = 0; c < 3; c++)
            arr[j + c] =
              colors[k][c] + (colors[k + 1][c] - colors[k][c]) * (p - k);
          arr[j + 3] = 255;
        }
      ctx.putImageData(pixels, 0, 0);
    }
    draw();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const hdl = setInterval(draw, 72);
    return () => clearInterval(hdl);
  }, [i]);
  return (
    <canvas
      width="190"
      height="120"
      ref={ref}
      style={{
        width: "105%",
        height: "105%",
        filter: "blur(7px)",
        position: "absolute",
      }}
    />
  );
}
function Orb({ v }) {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current.getContext("2d");
    function draw() {
      let t = performance.now() / 1000,
        m = [0.025, 0.14, 0.22, 0.045][v];
      c.clearRect(0, 0, 500, 500);
      for (let i = 0; i < 2600; i++) {
        let a = i * 2.39996 + t * 0.33,
          z = i / 1300 - 1,
          r = Math.sqrt(1 - z * z),
          x = Math.cos(a) * r,
          y = Math.sin(a) * r,
          e = y * 0.79 - z * 0.613,
          l = z * 0.79 + y * 0.613,
          w =
            171 *
            (1 +
              m * Math.sin(x * 6 + t * 2) * Math.cos(z * 5 + t) +
              0.055 * Math.cos(t * 2));
        if (v === 0) {
          x = Math.sin(a) * (0.83 + z * 0.15);
          e = Math.cos(a) * (0.83 + z * 0.15);
        }
        c.fillStyle =
          "hsla(223," +
          (x > 0.62 ? 84 : 12) +
          "%," +
          (46 + e * 33) +
          "%," +
          (0.48 + l * 0.4) +
          ")";
        c.beginPath();
        c.arc(250 + x * w, 250 + e * w, 2.3 + l * 0.8, 0, 6.29);
        c.fill();
      }
    }
    draw();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const h = setInterval(draw, 48);
    return () => clearInterval(h);
  }, [v]);
  return (
    <canvas
      width="500"
      height="500"
      ref={ref}
      style={{ width: 220, cursor: "pointer" }}
    />
  );
}
function Art({ i }) {
  const [val, set] = state(0),
    [hover, enter] = state(false),
    [tilt, turn] = state([0, 0]);
  const t = useClock(
    hover || [177, 188, 189, 190, 191, 192, 193, 194, 195, 196].includes(i)
      ? 0
      : {
          176: 3000,
          178: 130,
          179: 1100,
          180: 1100,
          181: 1600,
          182: 1650,
          183: 1400,
          184: 429,
          185: 1550,
          186: 9000,
          187: 1000,
        }[i] || 1850,
  );
  const n = t + val,
    k = n % 3,
    txt = "Summarize my new messages",
    key = txt[(n % (txt.length + 6)) - 1]?.toUpperCase();
  let a;
  if ([190, 192, 194, 195].includes(i)) a = <Mist i={i} />;
  if (i === 193)
    a = (
      <V c="center">
        <b
          key={val}
          style={{
            fontSize: 47,
            lineHeight: 1.04,
            letterSpacing: "-.052em",
            textAlign: "center",
          }}
        >
          Interfaces people
          <br />
          actually <span className="xrain">feel.</span>
        </b>
        <B act={() => set(val + 1)}>Replay</B>
      </V>
    );
  if (i === 196)
    a = (
      <>
        <small style={{ position: "absolute", bottom: 61 }}>
          Move your pointer over the card
        </small>
        <div
          className="xcredit"
          onPointerMove={(e) => {
            const b = e.currentTarget.getBoundingClientRect();
            turn([
              (e.clientX - b.x) / b.width - 0.5,
              (e.clientY - b.y) / b.height - 0.5,
            ]);
          }}
          onPointerLeave={() => turn([0, 0])}
          style={{
            transform:
              "perspective(800px) rotateX(" +
              -tilt[1] * 39 +
              "deg) rotateY(" +
              tilt[0] * 43 +
              "deg)",
            backgroundImage:
              "radial-gradient(circle at " +
              (50 + tilt[0] * 110) +
              "% " +
              (50 + tilt[1] * 110) +
              "%,#ffffff44,transparent 64%),linear-gradient(140deg,#226bff,#7f42fe)",
          }}
        >
          <R>
            <b>affectUI Pro</b>
            {space})))
          </R>
          {space}
          <i
            style={{
              width: 36,
              height: 27,
              borderRadius: 6,
              background: "linear-gradient(110deg,#d8a963,#fff0b6,#dfa357)",
            }}
          />
          <b style={{ letterSpacing: 2 }}>•••• •••• •••• 4821</b>
          <R>Alex Morgan{space}12/28</R>
        </div>
      </>
    );
  if (i === 191)
    a = (
      <Box s={{ width: 332 }}>
        <Head a="Release 2.4" b="3 changes · draft">
          <B dark act={() => set(val >= 3 ? val % 3 : val + 3)}>
            {val >= 3 ? "Published" : "Publish"}
          </B>
        </Head>
        <V key={k} c="soft blurSwap">
          <R>
            <Tag n={[1, 0, 5][k]}>{["Shipped", "Improved", "New"][k]}</Tag>
          </R>
          <b>
            {
              [
                "Dark mode is live for everyone.",
                "Faster search across projects.",
                "Share a workspace in one click.",
              ][k]
            }
          </b>
          <small>
            {
              [
                "Switch themes in Preferences.",
                "Find agents, files and messages with one shortcut.",
                "Invite your whole team.",
              ][k]
            }
          </small>
        </V>
        <R>
          {series(3, (j) => (
            <i
              key={j}
              style={{
                transition: "width 420ms,background 300ms",
                background: j === k ? ink : line,
                width: j === k ? 17 : 5,
                height: 5,
                borderRadius: 6,
              }}
            />
          ))}
          {space}
          <B act={() => set(val + 1)}>Next</B>
        </R>
      </Box>
    );
  if (i === 189)
    a = (
      <div style={{ width: 590 }}>
        <World />
      </div>
    );
  if (i === 188)
    a = (
      <>
        <button
          aria-label="Tap to speak"
          onClick={() => set((val + 1) % 4)}
          className="orbButton"
        >
          <Orb key={val} v={[3, 1, 0, 2][val]} />
        </button>
        <div style={{ position: "absolute", bottom: 37 }}>
          <Tabs labels="Idle|Listening|Thinking|Speaking" v={val} set={set} />
        </div>
      </>
    );
  if (i === 177)
    a = (
      <div className="xglass">
        {series(3, (j) => (
          <div
            key={j}
            style={{ rotate: (j - 1) * 5 + "deg", top: (j % 2) * 8 - 7 }}
          >
            {series(4, (k) => (
              <hr key={k} />
            ))}
          </div>
        ))}
        <aside />
      </div>
    );
  if (i === 178)
    a = (
      <V c="center" s={{ width: 512, gap: 18 }}>
        <R className="xr ask">
          <i />
          {txt.slice(0, n % (txt.length + 6)) || "Ask AI anything…"}
        </R>
        <V c="keyboard">
          {[
            "⎋1234567890⌫",
            "⇥QWERTYUIOP[]",
            "⇪ASDFGHJKL;",
            "⇧ZXCVBNM,./",
            "⌃⌥⌘ ←↑↓→",
          ].map((r, j) => (
            <R key={r}>
              {r.split("").map((l) => (
                <b
                  key={l}
                  style={{
                    flex: l === " " ? 6 : 1,
                    boxShadow:
                      l === key
                        ? "0 0 32px 14px #ff719a,0 0 8px #ff3434 inset"
                        : "",
                  }}
                >
                  {l}
                </b>
              ))}
            </R>
          ))}
        </V>
      </V>
    );
  if (i === 176 || i === 179 || i === 180)
    a = (
      <div className={i === 176 ? "xmode" : "xinspect"}>
        <Box s={{ gap: 29 }}>
          {i === 179 && (
            <>
              <small>Compare pricing plans</small>
              <Bar v={58} />
            </>
          )}
          {i === 180 && (
            <R>
              <small>Work in a folder</small>
              {space}
              <small>Connect apps</small>
              <Brand n={4} />
            </R>
          )}
          {i === 179 ? (
            <>
              <Head a="Coder" icon={<Brand />}>
                <Tag />
              </Head>
              <R>
                <Brand n={1} />
                Build the page and wire up checkout
              </R>
              <small>$0.42 · 23s</small>
            </>
          ) : (
            <>
              <span className="dim" style={{ fontSize: 20 }}>
                {i === 176 && k === 2
                  ? "Prepare the weekly update"
                  : "Ask anything"}
              </span>
              <R>
                <G n={3} z={20} />
                <G n={24} />
                <span
                  className={k ? "xbtn sel blue" : "xbtn"}
                  style={{ pointerEvents: "none" }}
                >
                  ✧ Agent
                </span>
                <G n={19} />
              </R>
            </>
          )}
        </Box>
        {i === 176 ? (
          <span className="xcursor">➤</span>
        ) : (
          <>
            <i>12</i>
            <b
              className="measure"
              style={{
                transform: "translateY(" + -k * 54 + "px)",
                transition: "transform 260ms",
              }}
            >
              H　32　　　↔　 8px　　　Fill container
            </b>
            <code>{k ? "400 × 136" : "Auto layout"}</code>
          </>
        )}
      </div>
    );
  if (i === 187)
    a = (
      <Box s={{ width: 422, gap: 6, padding: 15 }}>
        <Wave active={true} count={72} />
        <R>
          <i className="dot" style={{ background: "#ff6b75" }} />
          <small>00:0{n % 10}</small>
          <B c="flat" act={() => enter(!hover)}>
            Done　↵
          </B>
          <B c="flat" act={() => set(-t)}>
            Cancel　Esc
          </B>
        </R>
      </Box>
    );
  if (i === 184)
    a = (
      <Box s={{ width: 421, borderRadius: 60, padding: "16px 23px", gap: 6 }}>
        <R>
          <Bot z={36} />
          <V c="grow" s={{ gap: 4 }}>
            <Head a="Q3 revenue report">
              <small>{(n % 21) * 5}%</small>
            </Head>
            <small>
              {
                [
                  "Read 24 sources",
                  "Analyze the report",
                  "Prepare final draft",
                ][Math.floor((n % 21) / 7)]
              }
            </small>
            <Bar v={(n % 21) * 5} h={2} n={7} />
          </V>
        </R>
      </Box>
    );
  if (i === 182)
    a = (
      <Box s={{ width: 356, gap: 2, padding: 9, position: "relative" }}>
        <div
          style={{
            position: "absolute",
            top: 34,
            left: 10,
            width: 334,
            height: 34,
            background: "#fa6ea52a",
            borderRadius: 9,
            transform: "translateY(" + (n % 7) * 36 + "px)",
            transition: "transform 520ms cubic-bezier(.2,.7,.2,1)",
          }}
        />
        <small>　Select model</small>
        {[9, 10, 0, 7, 11, 8, 25].map((j, l) => (
          <B
            key={j}
            c="row"
            act={() => set(l - t + 700)}
            style={{
              position: "relative",
              height: 34,
              background: "transparent",
              transition: "background 520ms",
            }}
          >
            <Brand n={j} />
            {
              [
                "DeepSeek",
                "GPT",
                "Claude Opus",
                "Gemini",
                "Mistral Large",
                "Llama",
                "Qwen",
              ][l]
            }
            {space}
            {n % 7 === l && <G n={12} />}
          </B>
        ))}
      </Box>
    );
  if (i === 181)
    a = (
      <>
        <svg width="620" height="394">
          <path
            d="M480 -30Q267 197 480 420"
            stroke="white"
            strokeWidth="2"
            fill="none"
            strokeDasharray="6 8"
          />
        </svg>
        <R c="glassNode" s={{ left: 50, top: 169 }}>
          <V s={{ gap: 0 }}>
            <b>Data Analysis</b>
            <small>Dedicated Data Processing</small>
          </V>
          <Brand n={10} z={26} />
        </R>
        {series(5, (j) => (
          <R
            key={j}
            c="glassNode"
            s={{
              left: 354 + (j - 2) ** 2 * 23,
              top: 169 + (j - 2) * 93,
              opacity: j === 2 ? 1 : 0.4,
            }}
          >
            <Brand n={(n + 2 + j) % 18} z={24} />
            <V key={n} c="appear" s={{ gap: 0 }}>
              <b>API Integration</b>
              <small>{appNames[(n + 2 + j) % 18]}</small>
            </V>
          </R>
        ))}
      </>
    );
  if (i === 185)
    a = (
      <div style={{ position: "relative", width: 510, height: 330 }}>
        <svg width="510" height="330">
          <path
            d="M229 41V125H425M229 119V179Q229 190 243 190H355Q368 190 368 202V266"
            fill="none"
            stroke="#a8c5ff"
            strokeWidth="2"
          />
        </svg>
        {map(
          "Client　 Lofy|Task　 Site Design|Client　 Notes|Assign developer|Project Manager",
          (s, j) => (
            <Box
              key={s}
              s={{
                position: "absolute",
                left: [142, 135, 340, 278, 286][j],
                top: [1, 49, 84, 162, 225][j],
                padding: 12,
                gap: 8,
                opacity: j === 2 && k === 1 ? 0.4 : 1,
                transition: ".5s",
              }}
            >
              <b>{s}</b>
              {(j === 1 || j === 4) && (
                <R>
                  <small>Working on</small>
                  <Brand n={j} />
                  <Face z={19} />
                  <Brand n={5} />
                </R>
              )}
            </Box>
          ),
        )}
      </div>
    );
  if (i === 183)
    a = (
      <div style={{ position: "relative", width: 580, height: 320 }}>
        <svg viewBox="0 0 580 320" width="580">
          {series(3, (j) => (
            <g key={j}>
              <path
                d={
                  "M290 49 C290 153 " +
                  (143 + 147 * j) +
                  " 132 " +
                  (143 + 147 * j) +
                  " 222"
                }
                stroke={line}
                strokeWidth="2"
                fill="none"
              />
              <path
                d={
                  "M290 49 C290 153 " +
                  (143 + 147 * j) +
                  " 132 " +
                  (143 + 147 * j) +
                  " 222"
                }
                stroke={col[j]}
                strokeWidth="2"
                fill="none"
                pathLength="44"
                strokeDasharray="6 38"
                style={{
                  animation: "moveDash 4.2s linear infinite",
                  animationDirection: i === 181 ? "reverse" : "normal",
                  animationDelay: -j * 0.4 + "s",
                }}
              />
            </g>
          ))}
        </svg>
        {series(3, (j) => {
          let x = [4, 2, 3, 5, 12, 6][j + (i === 181 ? k : 0)];
          return (
            <Box
              key={j}
              s={{
                position: "absolute",
                top: 218,
                left: 100 + j * 190,
                translate: "-50% 0",
                boxShadow: k === j ? "0 6px 25px #6694ff44" : "var(--sh)",
                transition: ".5s",
              }}
            >
              <Brand n={x} z={48} />
            </Box>
          );
        })}
      </div>
    );
  if (i === 186)
    a = (
      <>
        <div
          inert={true}
          key={val}
          style={{
            width: 1040,
            position: "absolute",
            top: 10,
            left: 8,
            transformOrigin: "top left",
            animation: "film 9s infinite",
          }}
        >
          <Screen i={[222, 231, 265, 214, 246][val]} />
        </div>
        <div style={{ position: "absolute", bottom: 15 }}>
          <Tabs
            labels="Usage|Overview|Workflow Builder|Run Detail|Kanban Board"
            v={val}
            set={set}
          />
        </div>
      </>
    );
  return (
    <div
      className={"xscene art" + i}
      onMouseEnter={() => [182].includes(i) && enter(true)}
      onMouseLeave={() => enter(false)}
    >
      {a}
    </div>
  );
}

function AtlasMachine() {
  const [phase, stage] = state(0),
    [selected, select] = state(-1),
    [over, hover] = state(-1);
  const [focused, focus] = state(-1);
  const currentLine = useRef(null),
    trails = useRef(null),
    panel = useRef(null),
    origin = useRef(null),
    closeBtn = useRef(null),
    keyOpen = useRef(false);
  const uid = useId().replace(/:/g, "");
  const points = [
    [111, 246],
    [111, 362],
    [298, 246],
    [298, 362],
    [298, 478],
    [486, 246],
    [486, 362],
    [486, 478],
    [673, 246],
    [673, 362],
  ];
  const nodes = [
    [
      "Planning",
      "#976bff",
      "Works out the next step from the task and what it has found so far.",
      [
        [2, "Linear – the task"],
        [3, "Notion – the runbook"],
      ],
    ],
    [
      "Recalling memory",
      "#6863ff",
      "Looks up what it learned the last time it touched billing.",
      [[3, "Notion – notes from past runs"]],
    ],
    [
      "Calling tool",
      "#15acfe",
      "Runs search_code, read_file or the test suite – retries once on a timeout.",
      [
        [1, "GitHub – search_code, read_file"],
        [2, "Linear – related issues"],
        [-1, "Slack – #billing"],
      ],
    ],
    [
      "Waiting for you",
      "#f89c00",
      "Needs your OK before it changes billing code.",
      [[-1, "Slack – asks you in a DM"]],
    ],
    [
      "Delegating",
      "#ff7140",
      "Hands the search through old invoices to Scout and waits for its findings.",
      [
        [0, "Scout – a sub-agent on Claude Sonnet"],
        [1, "GitHub – the repo it may read"],
      ],
    ],
    [
      "Reading results",
      "#00c8ad",
      "Decides whether what came back is enough to go on.",
      [
        [1, "GitHub – the matches"],
        [3, "Notion – billing rules"],
      ],
    ],
    [
      "Running tests",
      "#80d600",
      "Runs the billing tests against the change.",
      [[1, "GitHub Actions – the test suite"]],
    ],
    [
      "Fixing error",
      "#ff4444",
      "A test failed – reads the error and patches the change.",
      [
        [1, "GitHub – the failing test"],
        [2, "Linear – files a note"],
      ],
    ],
    [
      "Writing answer",
      "#ff62b0",
      "Drafts the fix and the summary for the pull request.",
      [
        [1, "GitHub – opens the pull request"],
        [-1, "Slack – posts the summary"],
      ],
    ],
    ["Done", "#06be4c", "", []],
  ];
  const links = [
    [0, 1, "recall", 192, 324, "M204 304V357"],
    [1, 0, "found notes", 156, 325, "M168 362V309"],
    [0, 2, "needs data", 267, 266, "M261 275H292"],
    [
      2,
      2,
      "timeout, retry",
      361,
      217,
      "M400 246V230Q400 226 396 226H350Q346 226 346 230V240",
      "The test runner timed out after 30s – tried once more.",
    ],
    [2, 5, "tool result", 455, 266, "M448 275H480"],
    [
      5,
      0,
      "not enough",
      361,
      189,
      "M547 246V202Q547 198 543 198H204Q200 198 200 202V240",
      "The first search found the caller, not the rounding itself.",
    ],
    [
      0,
      3,
      "needs approval",
      268,
      324,
      "M261 275H276Q280 275 280 279V387Q280 391 284 391H292",
    ],
    [3, 2, "approved", 343, 325, "M355 362V310"],
    [
      0,
      4,
      "too big alone",
      268,
      382,
      "M261 275H276Q280 275 280 279V503Q280 507 284 507H292",
    ],
    [
      4,
      5,
      "Scout reported",
      455,
      382,
      "M448 507H463Q467 507 467 503V279Q467 275 471 275H480",
    ],
    [5, 6, "code changed", 567, 324, "M579 304V356"],
    [
      6,
      7,
      "failing",
      567,
      440,
      "M579 420V472",
      "test_invoice_totals: expected 104.99, got 105.00",
    ],
    [7, 6, "patched", 531, 441, "M543 478V426"],
    [
      6,
      8,
      "all green",
      642,
      324,
      "M636 391H650Q654 391 654 387V279Q654 275 658 275H667",
    ],
    [5, 8, "has the answer", 642, 266, "M636 275H667"],
    [8, 9, "sent", 754, 324, "M766 304V356"],
  ];
  const route = [0, 1, 2, 4, 5, 8, 9, 5, 6, 7, 3, 4, 10, 11, 12, 13, 15];
  const seconds = [2, 3, 1, 4, 2, 2, 38, 3, 1, 41, 4, 4, 2, 13, 9, 13, 12, 0];
  const times = [
    0, 2000, 3600, 5020, 6630, 8240, 9660, 11670, 13290, 14710, 18110, 19530,
    21140, 22750, 24560, 26370, 27980, 30150, 34450,
  ];
  useEffect(() => {
    let timer;
    const started = performance.now() - 510;
    function update() {
      const elapsed = (performance.now() - started) % times[18];
      const next = times.findIndex((v) => v > elapsed);
      stage(next - 1);
      timer = setTimeout(update, times[next] - elapsed + 1);
    }
    update();
    return () => clearTimeout(timer);
  }, []);
  const visits = nodes.map(() => 0),
    duration = nodes.map(() => 0),
    counts = links.map(() => 0);
  let here = 0;
  for (let step = 0; step <= phase; step++) {
    if (step > 0) {
      const e = route[step - 1];
      here = links[e][1];
      counts[e]++;
    }
    visits[here]++;
    duration[here] += seconds[step];
  }
  const status =
    { 3: "Waiting for you", 7: "Failed", 9: "Done" }[here] ||
    "Running · " + nodes[here][0];
  const fly =
    {
      5: 1300,
      8: 1166.9364624023438,
      9: 1166.9364624023438,
      6: 644.9364624023438,
      13: 644.9362564086914,
    }[route[phase - 1]] || 520;
  const special = (j) => ([3, 7, 9].includes(j) ? j : undefined);
  const shade = (j) => ({ 3: "#fff0d6", 7: "#ffebe7", 9: "#e4f7eb" })[j];
  const color = { 3: "#d57100", 7: "#fe4326", 9: "#09a542" }[here] || "#1684ff";
  const time = (n) => n + " time" + (n === 1 ? "" : "s");
  const active =
    over >= 0 && over < 10
      ? over
      : focused >= 0 && focused < 10
        ? focused
        : selected < 10
          ? selected
          : -1;
  const tone = (k) =>
    active < 0 ||
    active === k ||
    (active >= 10 && links[active - 10]?.slice(0, 2).includes(k)) ||
    (active < 10 &&
      links.some(
        (e) => e.slice(0, 2).includes(active) && e.slice(0, 2).includes(k),
      ));
  const connected = (j) => links[j].slice(0, 2).includes(active);
  useLayoutEffect(() => {
    if (selected >= 0 && keyOpen.current)
      closeBtn.current?.focus({ preventScroll: true });
  }, [selected]);
  function close(restore = true) {
    select(-1);
    if (restore) origin.current?.focus({ preventScroll: true });
  }
  useEffect(() => {
    if (selected < 0) return;
    function outside(e) {
      if (
        !panel.current?.contains(e.target) &&
        !origin.current?.contains(e.target)
      )
        close(false);
    }
    function onKey(e) {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        close();
      }
    }
    document.addEventListener("pointerdown", outside);
    window.addEventListener("keydown", onKey, true);
    return () => {
      document.removeEventListener("pointerdown", outside);
      window.removeEventListener("keydown", onKey, true);
    };
  }, [selected]);
  const props = (id, label) => ({
    "aria-label": label,
    "aria-expanded": selected === id,
    onFocus: () => focus(id),
    onBlur: () => focus(-1),
    onPointerEnter: () => hover(id),
    onPointerLeave: () => hover(-1),
    onClick: (e) => {
      origin.current = e.currentTarget;
      keyOpen.current = e.detail === 0;
      select(selected === id ? -1 : id);
    },
  });
  const brand = (j) => (
    <i aria-hidden="true" className="atTool">
      {j === -1 ? <span className="atSlack" /> : <Brand n={j} z={10} />}
    </i>
  );
  const dots = (
    <i aria-hidden="true" className="atDots">
      {Array.from({ length: 9 }, (_, k) => (
        <i
          key={k}
          style={{ animationDelay: ((k % 3) + Math.floor(k / 3)) * 120 + "ms" }}
        />
      ))}
    </i>
  );
  const edge = links[selected - 10],
    node = nodes[selected];
  const label = edge ? edge[2] : node?.[0];
  const total = edge
    ? links.reduce((sum, x, j) => sum + (x[0] === edge[0] ? counts[j] : 0), 0)
    : 0;
  const lastPath = links[route[phase - 1]];
  const [cycled, setCycled] = state(false);
  useLayoutEffect(() => {
    if (phase === 17) setCycled(true);
  }, [phase]);
  useLayoutEffect(() => {
    if ((!lastPath && !cycled) || !trails.current) return;
    const anim = Array.from(trails.current.children, (p, j) =>
      p.animate(
        [
          { strokeDashoffset: 6 + j * 2, opacity: 0 },
          { opacity: 1, offset: 0.12 },
          { opacity: 1, offset: 0.84 },
          { strokeDashoffset: -101 + j * 2, opacity: 0 },
        ],
        { duration: fly, easing: "cubic-bezier(.45,0,.3,1)", fill: "forwards" },
      ),
    );
    if (!phase) anim.forEach((a) => a.finish());
    if (currentLine.current)
      anim.push(
        currentLine.current.animate(
          [
            { strokeDashoffset: 30, opacity: 0 },
            { opacity: 0.9, offset: 0.35 },
            { strokeDashoffset: -100, opacity: 0 },
          ],
          {
            duration: 560,
            delay: (0.14 + 0.05 * route[phase - 1]) * 1000,
            easing: "linear",
          },
        ),
      );
    return () => anim.forEach((a) => a.cancel());
  }, [phase]);
  const [x, y] = edge
    ? [edge[3] + 12, edge[4] + 26]
    : node
      ? [points[selected][0] + 75, points[selected][1] + 66]
      : [0, 0];
  const size = edge
    ? edge[6]
      ? 178
      : 138
    : [295, 213, 277, 213, 235, 275, 217, 235, 235, 138][selected];
  const group = edge
    ? { 13: "Retry", 15: "Back" }[selected] || "Transition"
    : { 3: "Waits for a person", 7: "Error", 9: "Final state" }[selected] ||
      "State";
  const arrow = (
    <span className="atArrow" aria-hidden="true">
      <G n={21} z={11} />
    </span>
  );
  return (
    <div
      className="atDesk"
      onKeyDown={(e) => {
        if (e.key === "Escape") e.stopPropagation();
      }}
    >
      <div className="atFrame">
        <header>
          {dots}
          <b>Atlas</b>
          {brand(0)}
          <span>Claude Opus 5.5</span>
          <span>
            {phase} transition{phase === 1 ? "" : "s"}
          </span>
          <strong
            role="status"
            data-running={!special(here)}
            style={{
              width: [129, 181, 143, 98, 141, 167, 157, 47, 165, 44][here],
              color,
              background: shade(here) || color + "18",
            }}
          >
            {status}
          </strong>
        </header>
      </div>
      <svg
        className="atPaths"
        width="894"
        height="700"
        viewBox="0 0 894 700"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          {["#d6d6d6", "#b5b5b5", "#858585", "#73aaff"].map((fill, i) => (
            <marker
              id={uid + "tri" + i}
              key={i}
              markerWidth="8"
              markerHeight="8"
              refX="4"
              refY="4"
              orient="auto"
              markerUnits="userSpaceOnUse"
            >
              <path fill={fill} d="M0 0L7 4L0 8Z" />
            </marker>
          ))}
        </defs>
        <circle cx="75" cy="275" r="6" fill="#808080" />
        <path
          d="M81 275H107"
          stroke="#b5b5b5"
          strokeWidth="1.5"
          markerEnd={"url(#" + uid + "tri1)"}
        />
        {links.map(([a, b, s, l, t, d], j) => {
          const latest = route[phase - 1] === j;
          const kind = connected(j) ? 2 : latest ? 3 : counts[j] ? 1 : 0;
          const c = ["#d6d6d6", "#b5b5b5", "#858585", "#73aaff"][kind];
          return (
            <g
              key={j}
              stroke={c}
              opacity={active === -1 || connected(j) ? 1 : 0.35}
              strokeWidth="1.5"
            >
              <path d={d} markerEnd={"url(#" + uid + "tri" + kind + ")"} />
              {latest && counts[j] === 1 && (
                <path
                  key={phase}
                  d={d}
                  pathLength="100"
                  className="atTravel"
                  stroke="#71a8ff"
                  ref={currentLine}
                />
              )}
            </g>
          );
        })}
        <g ref={trails}>
          {(lastPath || cycled) &&
            Array.from({ length: 8 }, (_, j) => (
              <path
                key={j}
                d={(lastPath || links[15])[5]}
                stroke="#338dff"
                strokeLinecap="round"
                strokeWidth={2.5 - j * 0.21}
                strokeDasharray="2 125"
                pathLength="100"
              />
            ))}
        </g>
      </svg>
      {nodes.map(([s, c, desc, tools], j) => {
        const [left, top] = points[j],
          on = here === j;
        const name =
          s +
          (on ? " – current state" : "") +
          (visits[j]
            ? ", entered " + time(visits[j]) + ", " + duration[j] + "s"
            : ", not reached yet");
        return (
          <button
            key={j}
            {...props(j, name)}
            className="atNode"
            data-live={on}
            data-reached={!!visits[j]}
            data-special={special(j)}
            style={{
              left,
              top,
              "--tone": shade(j),
              animationName: !on && (phase > 0 || cycled) ? "none" : undefined,
              opacity: tone(j) ? 1 : 0.45,
              "--color": on ? color : c,
              "--delay": j * 50 + 250 + "ms",
            }}
          >
            <b>
              {on && !special(j) ? dots : <i />}
              {s}
            </b>
            <span className={on ? "atCurrent" : undefined} key={visits[j]}>
              {visits[j]
                ? duration[j] + "s · " + visits[j] + "×"
                : "Not reached"}
            </span>
            <div>
              {tools.map(([n], i) => (
                <React.Fragment key={i}>{brand(n)}</React.Fragment>
              ))}
            </div>
          </button>
        );
      })}
      <svg className="atPorts" width="894" height="700" aria-hidden="true">
        {links.map(([a, b, s, l, t, d], j) => {
          const [cx, cy] = d.match(/\d+/g).slice(0, 2);
          return (
            <circle
              key={j}
              cx={cx}
              cy={cy}
              r={3.2}
              fill="white"
              stroke={connected(j) ? "#888" : counts[j] ? "#b8b8b8" : "#dadada"}
              strokeWidth="1.5"
              opacity={active < 0 || connected(j) ? 1 : 0.35}
            />
          );
        })}
      </svg>
      {links.map(([a, b, s, left, top], j) => {
        const name =
          s +
          ": " +
          nodes[a][0] +
          " to " +
          nodes[b][0] +
          ", " +
          (counts[j] ? time(counts[j]) : "never");
        return (
          <button
            {...props(j + 10, name)}
            key={j}
            className="atCount"
            data-used={!!counts[j]}
            style={{
              left,
              top,
              opacity: active === -1 || connected(j) ? 1 : 0.35,
              "--delay": 560 + j * 50 + "ms",
            }}
          >
            {counts[j]}×
          </button>
        );
      })}
      {selected >= 0 && (
        <section
          ref={panel}
          className="atPanel"
          role="dialog"
          aria-label={label}
          key={selected}
          style={{
            left: Math.max(45, Math.min(593, x - 128)),
            top: y,
            minHeight: size,
          }}
        >
          <header>
            <small>{group}</small>
            {selected === here && (
              <small style={{ color, background: color + "16" }}>Now</small>
            )}
            <button ref={closeBtn} aria-label="Close" onClick={() => close()}>
              <G n={17} z={11} />
            </button>
          </header>
          <b>{label}</b>
          {edge ? (
            <>
              <div className="atDestination">
                {nodes[edge[0]][0]}
                {arrow}
                {nodes[edge[1]][0]}
              </div>
              {edge[6] && <p>{edge[6]}</p>}
            </>
          ) : (
            <>
              {node[2] && <p>{node[2]}</p>}
              {node[3].map(([j, s]) => (
                <div key={s} className="atToolRow">
                  {brand(j)}
                  <span>{s}</span>
                </div>
              ))}
            </>
          )}
          <div className="atStats">
            <div>
              {edge ? "Taken" : "Time here"}
              <b>
                {edge
                  ? counts[selected - 10]
                    ? counts[selected - 10] + "×"
                    : "Never"
                  : visits[selected]
                    ? duration[selected] + "s"
                    : "–"}
              </b>
            </div>
            <div>
              {edge ? "Share of exits" : "Entered"}
              <b>
                {edge
                  ? total
                    ? Math.round((100 * counts[selected - 10]) / total) + "%"
                    : "–"
                  : visits[selected]
                    ? visits[selected] + "×"
                    : "Not yet"}
              </b>
            </div>
          </div>
          {node && (
            <footer className={selected === 9 ? "atEnd" : undefined}>
              {selected === 9
                ? "The run ends here"
                : links.map(([a, b, s], j) =>
                    a !== selected ? null : (
                      <div key={j}>
                        {s}
                        {arrow}
                        <b>{nodes[b][0]}</b>
                        <span>{counts[j]}×</span>
                      </div>
                    ),
                  )}
            </footer>
          )}
        </section>
      )}
    </div>
  );
}

function Autonomy() {
  const labels = split(
    "Read files and docs|Draft emails|Update CRM records|Send emails|Delete files|Spend money",
  );
  const modes = ["Always ask", "If risky", "Full auto"];
  const [mode, setMode] = state(1),
    [locks, setLocks] = state([5]),
    [demo, play] = state(true);
  const counts = useRef([]),
    lastTotal = useRef(null),
    panel = useRef(null),
    priorHeight = useRef(0),
    radios = useRef([]),
    lines = useRef([]),
    bounds = useRef([]);
  function remember() {
    bounds.current = lines.current.map((el) => el.offsetTop);
    priorHeight.current = panel.current.offsetHeight;
  }
  const group = (k) =>
    mode === 0 || (mode === 1 && k > 1) || locks.includes(k) ? 1 : 0;
  const sections = [0, 1].map((g) =>
    labels.map((_, k) => k).filter((k) => group(k) === g),
  );
  useEffect(() => {
    if (!demo || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let n = 0;
    let timer;
    const advance = () => {
      remember();
      n = (n + 1) % 5;
      if (n === 1) setMode(2);
      if (n === 2) setLocks([4, 5]);
      if (n === 3) setMode(0);
      if (n === 4) {
        setMode(1);
        setLocks([5]);
      }
      timer = setTimeout(advance, 2400);
    };
    timer = setTimeout(advance, 2000);
    return () => clearTimeout(timer);
  }, [demo]);
  useLayoutEffect(() => {
    const old = bounds.current;
    const positions = lines.current.map((el) => el.offsetTop);
    bounds.current = positions;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const total = sections[0].length;
    if (lastTotal.current !== null && total !== lastTotal.current) {
      for (const el of counts.current)
        el.animate(
          [
            { opacity: 0.2, transform: "translateY(4px)", filter: "blur(2px)" },
            { opacity: 1, transform: "translateY(0)", filter: "blur(0)" },
          ],
          { duration: 360, fill: "both" },
        );
    }
    lastTotal.current = total;
    const prevHeight = priorHeight.current;
    const height = panel.current.offsetHeight;
    priorHeight.current = height;
    if (prevHeight && Math.abs(prevHeight - height) > 1)
      panel.current.animate(
        [{ height: prevHeight + "px" }, { height: height + "px" }],
        { duration: 420, easing: "cubic-bezier(.4,0,.2,1)" },
      );
    let order = 0;
    for (const k of sections.flat()) {
      if (old[k] == null || Math.abs(old[k] - positions[k]) < 2) continue;
      const el = lines.current[k];
      el.animate(
        [
          { transform: "translateY(" + (old[k] - positions[k]) + "px)" },
          { transform: "translateY(0)" },
        ],
        {
          duration: 420,
          delay: order++ * 20,
          fill: "backwards",
          easing: "cubic-bezier(.4,0,.2,1)",
        },
      );
    }
  }, [mode, locks]);
  function change(j) {
    remember();
    play(false);
    setMode(j);
  }
  function move(e, j) {
    const delta = { ArrowRight: 1, ArrowDown: 1, ArrowUp: -1, ArrowLeft: -1 }[
      e.key
    ];
    if (!delta) return;
    e.preventDefault();
    e.stopPropagation();
    const n = Math.min(2, Math.max(0, j + delta));
    change(n);
    radios.current[n].focus({ preventScroll: true });
  }
  function toggle(k) {
    remember();
    play(false);
    setLocks((old) =>
      old.includes(k) ? old.filter((j) => j !== k) : old.concat(k),
    );
  }
  const row = (k) => {
    const pinned = locks.includes(k),
      name = labels[k];
    return (
      <div
        className="autonomyLine"
        key={k}
        ref={(el) => {
          lines.current[k] = el;
        }}
      >
        {k === 1 || k === 3 ? (
          <svg width="17" height="17" viewBox="0 0 18 18" aria-hidden>
            <path fill="#3687ed" d="M0 4h4v12H0z" />
            <path fill="#0aaa64" d="M14 4h4v12h-4z" />
            <path d="M0 5Q0 1 3 2L9 7 15 2Q18 1 18 5L9 12Z" fill="#fa4148" />
            <path d="M14 3.2 15 2Q18 1 18 5L14 8Z" fill="#ffb600" />
          </svg>
        ) : (
          <Brand n={[3, 4, 15, 4, 14, 12][k]} z={17} />
        )}
        {name}
        {k >= 2 && (
          <span className={"taskRisk" + (k >= 4 ? " high" : "")}>
            <svg
              viewBox="0 0 14 14"
              width="13"
              height="13"
              stroke="currentColor"
              fill="none"
              aria-hidden
            >
              <path
                d={k < 4 ? "M7 1 13 12H1Z" : "M4 1H10L13 4V10L10 13H4L1 10V4Z"}
              />
              <path d="M7 4v4m0 1v1" />
            </svg>
            {k < 4 ? "Risky" : "Destructive"}
          </span>
        )}
        {space}
        <button
          aria-pressed={pinned}
          aria-label={
            pinned
              ? name + ": always asks – unlock"
              : "Always ask before: " + name
          }
          title={
            pinned
              ? "Always asks – click to follow the dial again"
              : "Always ask, whatever the dial says"
          }
          onClick={() => toggle(k)}
        >
          <svg
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
            viewBox="0 0 16 16"
          >
            <rect x="2.5" y="6" width="11" height="9" rx="3" />
            <path
              d={"M5 6V4a3 3 0 0 1 6 0" + (pinned ? "v2" : "") + " M8 10v1.5"}
            />
          </svg>
        </button>
      </div>
    );
  };
  return (
    <div className="autonomyStage">
      <div
        className="autonomyBox"
        ref={panel}
        onPointerDownCapture={() => play(false)}
      >
        <div className="autonomyHead">
          <span aria-hidden>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 1Q8 7 14 7Q8 7 8 13Q8 7 2 7Q8 7 8 1M13 10q0 2 2 2-2 0-2 2 0-2-2-2 2 0 2-2" />
            </svg>
          </span>
          <div>
            <b>Sales agent</b>
            <div>What it may do without asking you</div>
          </div>
        </div>
        <div className="autonomyMode" role="radiogroup" aria-label="Autonomy">
          {modes.map((name, j) => (
            <button
              key={name}
              role="radio"
              ref={(el) => {
                radios.current[j] = el;
              }}
              aria-checked={mode === j}
              tabIndex={mode === j ? 0 : -1}
              onClick={() => change(j)}
              onKeyDown={(e) => move(e, j)}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="autonomyHint" key={mode}>
          {
            [
              "Nothing happens without your OK",
              "Safe actions run, risky ones wait for you",
              "Everything runs, except what you locked",
            ][mode]
          }
        </div>
        <div className="autonomyGroups">
          {sections.map((items, g) => (
            <div key={g}>
              <div className="autonomyLabel">
                {g ? "Asks you first" : "Runs on its own"}
                <b
                  key={items.length}
                  ref={(el) => {
                    counts.current[g] = el;
                  }}
                >
                  {items.length}
                </b>
              </div>
              {items.length ? (
                items.map(row)
              ) : (
                <div className="autonomyEmpty">
                  {g
                    ? "The agent runs everything itself"
                    : "Every action waits for you"}
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="autonomyAnnounce" aria-live="polite">
          {modes[mode]}: {sections[0].length} on its own, {sections[1].length}{" "}
          ask first
        </div>
      </div>
    </div>
  );
}

const copyEdits = [
  ["we are very excited to announce that", ""],
  ["available", "live"],
  ["a lot faster than before", "twice as fast"],
  ["with just a single", "in one"],
];
function Edits() {
  const [changes, apply] = state([0, 0, 0, 0]),
    [current, show] = state(0),
    [history, save] = state(null),
    [status, announce] = state(""),
    [demo, play] = state(true);
  const refs = useRef([]),
    box = useRef(null),
    actions = useRef(null),
    undoButton = useRef(null),
    focusNext = useRef(-1),
    hideTimer = useRef(null),
    hovering = useRef(false);
  const last = useRef(0);
  useLayoutEffect(() => {
    if (current >= 0) last.current = current;
  }, [current]);
  const [transitioning, changing] = state(false);
  const [position, place] = state({ left: 126, top: 75, switchRow: false });
  const left = changes.map((x, j) => (x ? -1 : j)).filter((j) => j >= 0);
  const pending = (n) =>
    n
      ? n + (n === 1 ? " suggestion" : " suggestions") + " left."
      : "All changes reviewed.";
  const describe = (j) => {
    const [a, b] = copyEdits[j];
    return b ? "replace “" + a + "” with “" + b + "”" : "remove “" + a + "”";
  };
  function stop() {
    play(false);
    clearTimeout(hideTimer.current);
  }
  function jump(j) {
    focusNext.current = j;
    show(j);
    refs.current[j]?.focus({ preventScroll: true });
    focusNext.current = -1;
  }
  function advance(delta) {
    stop();
    const focused = refs.current.indexOf(document.activeElement);
    const at = left.indexOf(
      focused >= 0 ? focused : current < 0 ? last.current : current,
    );
    const next =
      left[
        at < 0
          ? delta === 1
            ? 0
            : left.length - 1
          : (at + delta + left.length) % left.length
      ];
    if (next !== undefined) {
      if (refs.current.includes(document.activeElement)) jump(next);
      else show(next);
    }
  }
  function review(j, yes, automated = false, fromTool = false) {
    if (!automated) stop();
    const all = j === null;
    if (!left.length || (!all && changes[j])) return;
    const before = all ? left[0] : j;
    const after = changes.map(
      (x, k) => x || (!all && j !== k ? 0 : yes ? 1 : -1),
    );
    const remaining = after.filter((x) => !x).length;
    const next = all
      ? -1
      : (left.find((k) => k > j) ?? left.find((k) => k !== j) ?? -1);
    const description = all
      ? left.length + (left.length === 1 ? " suggestion" : " suggestions")
      : describe(j).replace(/^./, (c) => c.toUpperCase());
    save({ before, changes });
    announce(
      (yes ? "Accepted: " : "Rejected: ") +
        description +
        ". " +
        pending(remaining),
    );
    if (!automated && !all && !fromTool)
      focusNext.current = next === -1 ? 4 : next;
    if (all || fromTool) {
      document.activeElement?.blur?.();
    }
    show(automated || fromTool ? -1 : next);
    apply(after);
  }
  function undo() {
    stop();
    if (!history) return;
    const { before, changes: prev } = history;
    announce("Undone. " + pending(prev.filter((x) => !x).length));
    save(null);
    focusNext.current = before;
    apply(prev);
    show(before);
  }
  useLayoutEffect(() => {
    const idx = focusNext.current;
    if (idx !== -1) {
      focusNext.current = -1;
      const el = idx === 4 ? undoButton.current : refs.current[idx];
      el?.focus({ preventScroll: true });
    }
  }, [changes]);
  useEffect(() => {
    if (!demo) return;
    const jobs = [];
    let index = 0;
    const tick = () => {
      if (index === 4) {
        apply([0, 0, 0, 0]);
        announce("");
        save(null);
        show(-1);
        index = 0;
        jobs.push(setTimeout(() => show(0), 850));
        jobs.push(setTimeout(tick, 2050));
        return;
      }
      const j = index++;
      update.current(j);
      if (index < 4) jobs.push(setTimeout(() => show(index), 400));
      jobs.push(setTimeout(tick, index === 4 ? 3300 : 1650));
    };
    jobs.push(setTimeout(tick, 2050));
    return () => jobs.forEach(clearTimeout);
  }, [demo]);
  const update = useRef(null),
    doneBefore = useRef(false);
  useLayoutEffect(() => {
    if (doneBefore.current !== !left.length) {
      doneBefore.current = !left.length;
      changing(true);
      const timer = setTimeout(() => changing(false), 330);
      return () => clearTimeout(timer);
    }
  }, [!left.length]);
  update.current = (j) => review(j, j !== 1, true);
  useEffect(() => () => clearTimeout(hideTimer.current), []);
  useLayoutEffect(() => {
    if (current < 0 || !refs.current[current]) return;
    const positionMenu = () => {
      const r = refs.current[current]?.getClientRects()[0],
        b = box.current?.getBoundingClientRect();
      if (!b?.width || !r) return;
      const scale = b.width / box.current.offsetWidth;
      const x = (r.x - b.x + r.width / 2) / scale;
      const y = (r.y - b.y) / scale;
      const l = Math.min(box.current.offsetWidth - 252, Math.max(12, x - 121));
      const t = y < 65 ? y + r.height / scale + 6 : y - 48;
      place((prev) =>
        Math.abs(prev.top - t) + Math.abs(prev.left - l) < 0.2
          ? prev
          : { left: l, top: t, switchRow: Math.abs(prev.top - t) > 3 },
      );
    };
    positionMenu();
    const observer = new ResizeObserver(positionMenu);
    observer.observe(box.current);
    const later = [100, 240, 490, 600].map((ms) =>
      setTimeout(positionMenu, ms),
    );
    return () => {
      observer.disconnect();
      later.forEach(clearTimeout);
    };
  }, [current, changes]);
  const close = () => {
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => {
      if (!hovering.current && !refs.current.includes(document.activeElement))
        show(-1);
    }, 170);
  };
  function select(j) {
    stop();
    show(j);
  }
  function key(e, j) {
    if (e.altKey || e.ctrlKey || e.metaKey || e.nativeEvent.isComposing) return;
    const k = e.key.toLowerCase();
    if (k === "escape") {
      e.stopPropagation();
      e.currentTarget.blur();
      stop();
      if (!hovering.current) show(-1);
      return;
    }
    if (k === "y" || k === "n" || k === "enter") {
      e.preventDefault();
      review(j, k !== "n");
    }
  }
  function phrase(j) {
    const [old, next] = copyEdits[j],
      choice = changes[j];
    return (
      <span
        ref={(el) => {
          refs.current[j] = el;
        }}
        className="suggestion"
        data-decision={choice}
        data-current={current === j}
        role={choice ? undefined : "button"}
        tabIndex={choice ? undefined : 0}
        aria-label={
          choice
            ? undefined
            : "Suggestion " +
              (j + 1) +
              " of 4: " +
              describe(j) +
              ". Press Y to accept, N to reject"
        }
        onClick={
          choice
            ? undefined
            : (e) => {
                select(j);
                e.currentTarget.focus({ preventScroll: true });
              }
        }
        onFocus={
          choice
            ? undefined
            : () => {
                select(j);
              }
        }
        onBlur={choice ? undefined : close}
        onPointerEnter={
          choice
            ? undefined
            : () => {
                hovering.current = true;
                select(j);
              }
        }
        onPointerLeave={() => {
          hovering.current = false;
          close();
        }}
        onKeyDown={choice ? undefined : (e) => key(e, j)}
      >
        <del>{old}</del>
        {next && <ins>{next}</ins>}
      </span>
    );
  }
  return (
    <div className="suggestionStage">
      <div
        className="suggestionBox"
        ref={box}
        onPointerDownCapture={stop}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.stopPropagation();
            stop();
            show(-1);
          }
        }}
      >
        <div className="suggestionTitle">
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            aria-hidden
            fill="#478dff"
          >
            <path d="M7 2Q7 7 12 7Q7 7 7 12Q7 7 2 7Q7 7 7 2m6 7q0 3 3 3-3 0-3 3 0-3-3-3 3 0 3-3" />
          </svg>
          Suggested by AI · Make it shorter
        </div>
        <div className="suggestionText">
          Hi everyone, {phrase(0)} the new dashboard is now {phrase(1)} for all
          users. It loads {phrase(2)}, and you can now export any report to CSV{" "}
          {phrase(3)} click. Let us know what you think!
        </div>
        <div
          className={"suggestionBar" + (left.length ? "" : " prevBar")}
          inert={!left.length}
          aria-hidden={!left.length}
          style={{
            visibility: !left.length && !transitioning ? "hidden" : undefined,
          }}
        >
          <span>{left.length}</span>
          {left.length === 1 ? "suggestion" : "suggestions"}
          {space}
          {[-1, 1].map((d) => (
            <button
              className="stepSuggestion"
              key={d}
              aria-label={d < 0 ? "Previous suggestion" : "Next suggestion"}
              onMouseDown={(e) => e.preventDefault()}
              onClick={(e) => {
                if (e.detail === 0) {
                  const at = left.indexOf(current < 0 ? last.current : current);
                  select(
                    left[
                      at < 0
                        ? d === 1
                          ? 0
                          : left.length - 1
                        : (at + d + left.length) % left.length
                    ],
                  );
                } else advance(d);
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                style={{ transform: d < 0 ? "rotate(180deg)" : "" }}
              >
                <path d="m6 3 5 5-5 5" stroke="currentColor" fill="none" />
              </svg>
            </button>
          ))}
          <button onClick={() => review(null, false)}>Reject all</button>
          <button className="yes" onClick={() => review(null, true)}>
            Accept all
          </button>
        </div>
        <div
          className={
            "suggestionBar complete" + (!left.length ? "" : " prevBar")
          }
          inert={!!left.length}
          aria-hidden={!!left.length}
          style={{
            visibility: left.length && !transitioning ? "hidden" : undefined,
          }}
        >
          <i />
          All changes reviewed{space}
          <button ref={undoButton} onClick={undo}>
            <svg
              width="15"
              height="15"
              viewBox="0 0 15 15"
              fill="none"
              stroke="currentColor"
            >
              <path d="M5 2 1 6l4 4M1 6h8a4 4 0 0 1 0 8H7" />
            </svg>
            Undo
          </button>
        </div>
        <div
          ref={actions}
          className={
            "suggestionActions" + (position.switchRow ? " switchRow" : "")
          }
          aria-hidden={!left.includes(current)}
          inert={!left.includes(current)}
          style={{
            left: position.left,
            top: position.top,
            visibility: left.includes(current) ? "visible" : "hidden",
            opacity: left.includes(current) ? 1 : 0,
          }}
          onPointerEnter={() => {
            hovering.current = true;
            stop();
          }}
          onPointerLeave={() => {
            hovering.current = false;
            close();
          }}
        >
          {[true, false].map((yes) => (
            <button
              className={yes ? "yes" : ""}
              key={String(yes)}
              tabIndex={-1}
              aria-label={(yes ? "Accept" : "Reject") + " suggestion"}
              onMouseDown={(e) => e.preventDefault()}
              onClick={(e) => review(current, yes, false, e.detail === 0)}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                stroke="currentColor"
                fill="none"
              >
                <path d={yes ? "m2 7 3 3 7-7" : "m3 3 8 8M11 3l-8 8"} />
              </svg>
              {yes ? "Accept" : "Reject"}
              <kbd>{yes ? "Y" : "N"}</kbd>
            </button>
          ))}
        </div>
        <span className="suggestionStatus" role="status">
          {status}
        </span>
      </div>
    </div>
  );
}

function ApprovalGates() {
  const [j, J] = state(0),
    [tab, T] = state(0),
    [requests, L] = state([
      "Apply the database migration",
      "Send the customer update",
      "Change refund limits",
    ]),
    [editing, E] = state(false),
    [msg, M] = state(""),
    [history, H] = state([]);
  const current = requests[j];
  function next(approved) {
    H([...history, { name: current, approved, msg }]);
    L(requests.filter((_, k) => k !== j));
    J(0);
    E(false);
    M("");
  }
  return (
    <Box>
      <Head a={requests.length + " requests waiting"} icon={<Bot />}>
        <B
          aria-label="Previous request"
          disabled={requests.length < 2}
          act={() => J((j + requests.length - 1) % requests.length)}
        >
          ←
        </B>
        <B
          aria-label="Next request"
          disabled={requests.length < 2}
          act={() => J((j + 1) % requests.length)}
        >
          →
        </B>
      </Head>
      {current && (
        <V key={current} c="appear">
          <b>{current}</b>
          <Tabs labels="Changes|Full context" v={tab} set={T} />
          {tab ? (
            <V c="soft">
              <b>Steps before this</b>
              {jobs.slice(1, 4).map((s) => (
                <small key={s}>✓ {s}</small>
              ))}
            </V>
          ) : (
            <V c="soft">
              <del>Previous version</del>
              <b>＋ {current}</b>
            </V>
          )}
          {editing && (
            <textarea
              placeholder="What should change"
              value={msg}
              onChange={(e) => M(e.target.value)}
            />
          )}
          <R c="wraps">
            <B act={() => E(!editing)}>Ask for changes</B>
            {space}
            <B act={() => next(false)}>Reject</B>
            <B dark disabled={editing && !msg} act={() => next(true)}>
              {editing ? "Approve with changes" : "Approve"}
            </B>
          </R>
        </V>
      )}
      {history.map((x, k) => (
        <R key={x.name}>
          <small>{x.name}</small>
          {space}
          <Tag n={x.approved ? 1 : 3}>
            {x.approved ? "Approved" : "Rejected"}
          </Tag>
          <B
            act={() => {
              L([...requests, x.name]);
              H(history.filter((_, z) => k !== z));
            }}
          >
            Undo
          </B>
        </R>
      ))}
    </Box>
  );
}
function VoiceControl() {
  const [open, O] = state(false),
    [stop, P] = state(false),
    [barge, A] = state(false),
    [options, L] = state([true, true, false]),
    [hover, H] = state(-1),
    sec = useClock(stop ? 0 : 1000);
  return (
    <Box>
      <Head
        a="Billing support"
        b={"00:" + String(sec % 60).padStart(2, "0")}
        icon={<Bot />}
      >
        <B aria-expanded={open} aria-label="Call settings" act={() => O(!open)}>
          <G n={4} />
        </B>
      </Head>
      {open && (
        <V c="soft appear">
          {map("Show transcript|Noise reduction|Record call", (s, j) => (
            <Head key={s} a={s}>
              <Switch
                aria-label={s}
                checked={options[j]}
                onChange={() => L(options.map((a, k) => (k === j ? !a : a)))}
              />
            </Head>
          ))}
        </V>
      )}
      {options[0] && (
        <p>
          {barge
            ? "You · Please check the payment first."
            : "Atlas · The renewal ran before the switch was applied."}
        </p>
      )}
      <R>
        <Face />
        <Wave count={53} active={!stop && barge} />
      </R>
      <R c="blue">
        <Bot />
        <Wave count={53} active={!stop && !barge} />
      </R>
      <R c="wraps">
        {map("Endpoint|Transcribe|Model|Voice|Network", (s, j) => (
          <B
            key={s}
            onMouseEnter={() => H(j)}
            onMouseLeave={() => H(-1)}
            act={() => H(j)}
          >
            {s}
          </B>
        ))}
      </R>
      <small>
        {hover < 0
          ? "Answered in 625 ms"
          : [55, 84, 285, 163, 38][hover] + " ms"}
      </small>
      <R>
        <B aria-pressed={stop} act={() => P(!stop)}>
          {stop ? "Resume" : "Pause"}
        </B>
        <B act={() => A(!barge)}>{barge ? "Continue call" : "Barge in"}</B>
        {options[2] && <Tag>Demo recording</Tag>}
      </R>
    </Box>
  );
}

function BillingChoice({ label, value, options, pick, extra = false }) {
  const [visible, O] = state(false),
    [cursor, J] = state(0);
  const trigger = useRef(null),
    box = useRef(null),
    id = useId();
  useEffect(() => {
    if (!visible) return;
    const out = (e) => {
      if (!box.current?.contains(e.target)) O(false);
    };
    document.addEventListener("pointerdown", out);
    return () => document.removeEventListener("pointerdown", out);
  }, [visible]);
  function close() {
    O(false);
    trigger.current?.focus();
  }
  function select(j) {
    pick(j);
    close();
  }
  function key(e) {
    if (e.key === "Escape" && visible) {
      e.stopPropagation();
      e.preventDefault();
      close();
      return;
    }
    if (!visible) return;
    if (e.key === "Tab") {
      O(false);
      return;
    }
    if (["Enter", " ", "ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) {
      e.preventDefault();
      e.stopPropagation();
      if (e.key === "Enter" || e.key === " ") select(cursor);
      else
        J(
          e.key === "Home"
            ? 0
            : e.key === "End"
              ? options.length - 1
              : (cursor + (e.key === "ArrowDown" ? 1 : -1) + options.length) %
                options.length,
        );
    }
  }
  return (
    <div ref={box} style={{ position: "relative" }} onKeyDown={key}>
      <B
        ref={trigger}
        aria-label={label}
        aria-haspopup="listbox"
        aria-controls={visible ? id : undefined}
        aria-expanded={visible}
        act={() => {
          J(Math.max(0, options.indexOf(value)));
          O(!visible);
        }}
      >
        {extra ? "＋ " : ""}
        {value} ⌄
      </B>
      {visible && (
        <Box
          id={id}
          role="listbox"
          tabIndex={-1}
          aria-label={label}
          aria-activedescendant={id + "-" + cursor}
          ref={(e) => e?.focus({ preventScroll: true })}
          c="appear"
          s={{
            position: "absolute",
            left: 0,
            bottom: extra ? "100%" : undefined,
            top: extra ? undefined : "100%",
            minWidth: extra ? 305 : 175,
            zIndex: 9,
            gap: 4,
            padding: 6,
          }}
        >
          {options.map((s, j) => (
            <B
              key={s}
              id={id + "-" + j}
              role="option"
              tabIndex={-1}
              c={"row " + (j === cursor ? "sel" : "")}
              aria-selected={value === s}
              onMouseEnter={() => J(j)}
              act={() => select(j)}
            >
              {s}
            </B>
          ))}
        </Box>
      )}
    </div>
  );
}
function BillingSchedule() {
  const products = [
      "Set-up fee",
      "Platform licence",
      "Premium support",
      "Extra seats (10)",
      "Onboarding workshop",
    ],
    prices = [4999, 1200, 350, 240, 1500],
    frequencies = ["Once", "Monthly", "Quarterly", "Yearly"],
    durations = ["Milestone", "1 month", "3 months", "6 months", "12 months"];
  const item = (j) => ({
    name: products[j],
    price: prices[j],
    freq: [0, 4].includes(j) ? 0 : 1,
    advance: true,
  });
  const [rows, L] = state([item(0)]),
    [length, D] = state(0),
    [discount, S] = state(null),
    [minimum, M] = state(null),
    [start, T] = state("2026-01-01");
  const amount = rows.reduce(
    (a, b) =>
      a +
      Number(b.price || 0) *
        (b.freq
          ? Math.ceil([1, 1, 3, 6, 12][length] / [1, 1, 3, 12][b.freq])
          : 1),
    0,
  );
  const money = (n) =>
    n.toLocaleString("en-US", { style: "currency", currency: "USD" });
  const change = (j, patch) =>
    L(rows.map((r, k) => (j === k ? { ...r, ...patch } : r)));
  return (
    <Box>
      <Head a="Create a billing schedule" b="Basic plan · 3 phases" />
      <input aria-label="Phase name" defaultValue="Milestone" />
      <Grid>
        <V>
          <small>Start date</small>
          <input
            type="date"
            aria-label="Start date"
            value={start}
            onChange={(e) => T(e.target.value)}
          />
        </V>
        <V>
          <small>Duration</small>
          <BillingChoice
            label={durations[length]}
            value={durations[length]}
            options={durations}
            pick={D}
          />
        </V>
      </Grid>
      {rows.map((r, j) => (
        <V c="hr" key={r.name + j}>
          <R>
            <b>{r.name}</b>
            {space}
            <BillingChoice
              label={r.name + " repeats: " + frequencies[r.freq]}
              value={frequencies[r.freq]}
              options={frequencies}
              pick={(freq) => change(j, { freq })}
            />
            <input
              style={{ width: 94 }}
              aria-label={r.name + " price"}
              inputMode="decimal"
              value={r.price}
              onChange={(e) => {
                if (/^\d*\.?\d{0,2}$/.test(e.target.value))
                  change(j, { price: e.target.value });
              }}
            />
            <B
              aria-label={"Remove " + r.name}
              act={() => L(rows.filter((_, k) => k !== j))}
            >
              ×
            </B>
          </R>
          <BillingChoice
            label={
              r.name + " billed: " + (r.advance ? "in advance" : "in arrears")
            }
            value={r.advance ? "Billed in advance" : "Billed in arrears"}
            options={["Billed in advance", "Billed in arrears"]}
            pick={(n) => change(j, { advance: n === 0 })}
          />
        </V>
      ))}
      <R c="wraps">
        <BillingChoice
          label="Add product"
          value="Add product"
          options={products.map(
            (s, j) =>
              s +
              " " +
              money(prices[j]) +
              " · " +
              frequencies[item(j).freq].toLowerCase(),
          )}
          pick={(j) => L([...rows, item(j)])}
          extra
        />
        {discount == null ? (
          <B act={() => S(10)}>Add discount</B>
        ) : (
          <R>
            <input
              aria-label="Discount"
              style={{ width: 62 }}
              type="number"
              min={0}
              max={100}
              value={discount}
              onChange={(e) => S(Math.min(100, Math.max(0, +e.target.value)))}
            />
            %
            <B aria-label="Remove discount" act={() => S(null)}>
              ×
            </B>
          </R>
        )}
        {minimum == null ? (
          <B act={() => M(0)}>Add minimum</B>
        ) : (
          <R>
            <input
              aria-label="Minimum"
              type="number"
              min={0}
              style={{ width: 80 }}
              value={minimum}
              onChange={(e) => M(Math.max(0, +e.target.value))}
            />
            <B aria-label="Remove minimum" act={() => M(null)}>
              ×
            </B>
          </R>
        )}
      </R>
      <Head a="Phase total">
        <b>
          {money(Math.max(minimum || 0, amount * (1 - (discount || 0) / 100)))}
        </b>
      </Head>
    </Box>
  );
}
function PriceDetails({ days }) {
  const [open, O] = state(true);
  return (
    <V>
      <B c="flat" aria-expanded={open} act={() => O(!open)}>
        {open ? "Hide details" : "Show details"}
      </B>
      {open && (
        <p className="appear">
          Includes team support and {days} days of history.
        </p>
      )}
    </V>
  );
}

function Block({ i }) {
  const [v, S] = state(i === 0 ? 2 : i === 7 ? 1 : 0),
    [sel, P] = state(-1),
    [on, O] = state(false);
  if ([1, 4, 12, 14, 17].includes(i)) return <BlockRail i={i} />;
  if (i === 0) return <GalleryPanels />;
  if (i === 2)
    return (
      <V>
        <Head a="Agent overview" icon={<Bot />} />
        <Stats i={2} />
      </V>
    );
  if (i === 7) return <KpiBoard />;
  if (i === 9) return <MetricBlock i={i} />;
  if (i === 3) return <Integrations i={3} />;
  if (i === 5) return <ClientPage />;
  if (i === 6) return <InvoicePaper />;
  if (i === 8) return <LiveSession />;
  if (i === 16)
    return (
      <V>
        <Numbers
          labels="Time|Steps|Model|Cost"
          values="3m 40s|28|Sonnet|$0.48"
        />
        <Fan i={16} />
      </V>
    );
  if ([10, 11].includes(i)) return <Mission i={i} />;
  if (i === 13)
    return (
      <V>
        <V c="center">
          <b className="big">Choose your plan</b>
          <small>Start with the essentials. Upgrade as your team grows.</small>
          <Tabs labels="Monthly|Yearly  −20%" v={v} set={S} />
        </V>
        <Grid n={3}>
          {map("Starter|Growth|Scale", (s, j) => (
            <Box
              key={s}
              s={{
                padding: 24,
                gap: 25,
                borderColor: j === 1 ? "#abcaff" : line,
              }}
            >
              <Head a={s}>{j === 1 && <Tag n={5}>Popular</Tag>}</Head>
              <R>
                <b className="big">
                  $
                  <NumberTicker
                    duration={520}
                    value={Math.round([24, 79, 189][j] * (v ? 0.8 : 1))}
                  />
                </b>
                <small>/ month</small>
              </R>
              <B dark={j === 1} act={() => P(j)}>
                {sel === j ? "✓ Selected" : "Choose " + s}
              </B>
              {map("Workspaces|Team members|AI runs|Integrations", (a, k) => (
                <R key={a}>
                  <G n={12} />
                  {a}
                  {space}
                  <b>{[1, 5, 20][j] * [1, 5, 1000, 3][k]}</b>
                </R>
              ))}
              <R>
                {series(j + 3, (k) => (
                  <Brand key={k} n={k} />
                ))}
              </R>
              <small>✓　Priority support</small>
              <small>✓　Project history</small>
              <PriceDetails days={7 * (j + 1)} />
            </Box>
          ))}
        </Grid>
      </V>
    );
  if (i === 15) return <RevenueConversation />;
  if (i === 18) return <SprintBoard />;
  return (
    <V s={{ width: 760, margin: "auto" }}>
      <BrowserTask />
      <Rails i={19} rows={3} h={33} />
    </V>
  );
}
const reportTeam = [
  "Orchestrator",
  "Research",
  "Analyst",
  "Writer",
  "Publisher",
];
const reportJobs = [
  "Plans and hands out",
  "Pulls the numbers",
  "Builds the charts",
  "Drafts the slides",
  "Checks and sends",
];
const reportModels = [
  "Opus 5.5",
  "Sonnet 5.5",
  "Sonnet 5.5",
  "Sonnet 5.5",
  "Haiku 5.5",
];
const reportTones = ["#007bff", "#0098ff", "#9149eb", "#04bc8a", "#fa5696"];
const reportRequest = "Prepare the Q4 board report and send it to the board";
function ReportFlow() {
  const [tick, Tick] = state(0),
    [question, Question] = state(reportRequest),
    [shown, Show] = state(-1),
    [tab, Tab] = state(0),
    [zoom, Zoom] = state(1),
    [xy, XY] = state([0, 0]),
    [choice, Choose] = state({}),
    [text, T] = state(""),
    [dragging, Drag] = state(false);
  const cards = useRef([]),
    track = useRef(null),
    drag = useRef(null),
    chat = useRef(null),
    buttons = useRef(null);
  const times = [
    340,
    625,
    790,
    180,
    1240,
    800,
    430,
    0,
    !choice[1] ? 940 : 0,
    930,
    choice[1] ? 510 : 190,
    1180,
    390,
    0,
    choice[2] ? 790 : 990,
    choice[2] ? 170 : 1080,
    750,
    110,
    1500,
    925,
    155,
    1140,
    635,
    370,
    0,
    610,
    265,
    390,
    0,
  ];
  useEffect(() => {
    if ([7, 13, 24, 28].includes(tick)) return;
    const handle = setTimeout(
      () =>
        Tick((t) =>
          t === 8 && choice[1] ? 10 : t === 15 && choice[2] ? 17 : t + 1,
        ),
      times[tick],
    );
    return () => clearTimeout(handle);
  }, [tick, choice]);
  const paused =
    tick === 6 || tick === 7
      ? 1
      : tick === 12 || tick === 13
        ? 2
        : tick === 23 || tick === 24
          ? 4
          : -1;
  const issues = {
    1: [
      "HubSpot isn't connected",
      "Needed for the forecast slide",
      "Connect",
      "Skip",
      "Connect HubSpot",
      "Skip the pipeline",
    ],
    2: [
      "Stripe rate-limited the export",
      "429 · Too many requests. Try again in 20s",
      "Retry",
      "Skip",
      "Retry now",
      "Skip the monthly chart",
    ],
    4: [
      "Send to 6 board members?",
      "Board deck Q4.pdf · 12 slides",
      "Send",
      "Review",
      "Approve & send",
      "Review first",
    ],
  };
  const completed =
    Number(tick >= 10) +
    Number(tick >= 17) +
    Number(tick >= 20) +
    Number(tick >= 26);
  const jobs = [
    [
      "Reading the request",
      "Planning – 4 agents, 1 hand-off",
      "Watching the agents",
    ],
    [
      "Pulling Q4 revenue from Stripe",
      "Pulling the pipeline from HubSpot",
      "Matching 41 deals to accounts",
    ],
    [
      "Revenue by month, against plan",
      ...(choice[2] ? [] : ["Pipeline forecast for Q1"]),
      "The 3 headline numbers",
    ],
    ["Drafting 12 slides", "Speaker notes for each slide"],
    [
      "Checking every number against Stripe",
      choice[4]
        ? "Saving a draft for review"
        : "Emailing the deck to the board",
    ],
  ];
  const done = [
    tick >= 27 ? 3 : tick >= 3 ? 2 : tick >= 2 ? 1 : 0,
    tick >= 10 ? (choice[1] ? 1 : 3) : tick >= 9 ? 2 : tick >= 5 ? 1 : 0,
    tick >= 17 ? (choice[2] ? 1 : 3) : tick >= 16 ? 2 : tick >= 15 ? 1 : 0,
    tick >= 20 ? 2 : tick >= 19 ? 1 : 0,
    tick >= 26 ? 2 : tick >= 22 ? 1 : 0,
  ];
  function data(j) {
    const active = tick >= [1, 4, 11, 18, 21][j],
      ok = tick >= [27, 10, 17, 20, 26][j];
    const status = ok
      ? "Done"
      : j === paused
        ? j === 2
          ? "Failed"
          : "Needs you"
        : active
          ? "Working"
          : tick < 4
            ? "Idle"
            : "Queued";
    const model = reportJobs[j] + " · " + reportModels[j];
    const title =
      reportTeam[j] +
      ", " +
      reportJobs[j] +
      ", " +
      status +
      (j === paused ? ": " + issues[j][0] : "");
    const steps = active
      ? jobs[j].slice(0, ok && choice[j] && j < 3 ? 2 : done[j] + 1)
      : [];
    return { status, model, title, steps, active, ok };
  }
  function reset(msg = question) {
    Show(-1);
    Tick(0);
    Choose({});
    Question(msg);
    Zoom(1);
    XY([0, 0]);
    T("");
  }
  function respond(j, skip, small) {
    if (j !== paused) return;
    if (small) Tab(j);
    Choose((v) => ({ ...v, [j]: skip }));
    Tick(j === 1 ? (skip ? 10 : 8) : j === 2 ? 14 : 25);
  }
  function select(j) {
    Show((v) => (v === j ? -1 : j));
    Tab(j);
  }
  const focus = (j) => {
    Tab(j);
    cards.current[j]?.focus({ preventScroll: true });
  };
  function key(e, j) {
    const k = e.key;
    if (
      ![
        "ArrowUp",
        "ArrowDown",
        "ArrowLeft",
        "ArrowRight",
        "Enter",
        " ",
        "Escape",
      ].includes(k)
    )
      return;
    e.preventDefault();
    e.stopPropagation();
    if (k === "Escape") return Show(-1);
    if (k === "Enter" || k === " ") return select(j);
    focus(
      k === "ArrowUp"
        ? 0
        : k === "ArrowDown"
          ? j || 1
          : k === "ArrowLeft"
            ? Math.max(0, j - 1)
            : Math.min(4, j + 1),
    );
  }
  const update = (z) => Zoom(Math.min(2.36, Math.max(0.414, z)));
  const mark = (j) => (
    <i className="rfMark" style={{ color: reportTones[j] }} />
  );
  const tag = (s) => (
    <span className="rfTag" data-status={s}>
      {s}
    </span>
  );
  const actions = (j, small = false) => (
    <div className="rfChoose">
      {[0, 1].map((k) => (
        <button key={k} onClick={() => respond(j, !!k, small)}>
          {issues[j][(small ? 2 : 4) + k]}
        </button>
      ))}
    </div>
  );
  const details = (j, full = false) => {
    const { steps, ok } = data(j);
    return (
      <div className="rfSteps">
        {steps.length ? (
          steps.map((s, k) => {
            const finished = k < done[j],
              status = finished
                ? "Done"
                : ok
                  ? "Skipped"
                  : j === paused
                    ? j === 2
                      ? "Failed"
                      : "Waiting"
                    : "Now";
            return (
              <div key={k} data-state={status}>
                <i />
                {s}
                {full && <span>{status}</span>}
              </div>
            );
          })
        ) : (
          <span>{tick < 4 ? "Nothing yet" : "Waits for its turn"}</span>
        )}
      </div>
    );
  };
  const info = shown === -1 ? null : data(shown);
  useLayoutEffect(() => {
    if (chat.current) chat.current.scrollTop = chat.current.scrollHeight;
  }, [tick, choice]);
  useEffect(() => {
    const el = track.current;
    const wheel = (e) => {
      e.preventDefault();
      if (e.ctrlKey || e.metaKey)
        Zoom((z) =>
          Math.max(0.414, Math.min(2.36, z * Math.exp(-e.deltaY / 410))),
        );
      else XY((v) => [v[0] - e.deltaX * 0.9, v[1] - e.deltaY * 0.9]);
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  }, []);
  return (
    <div
      className="reportFlow"
      onKeyDown={(e) => {
        if (e.key === "Escape") e.stopPropagation();
      }}
    >
      <div className="rfSidebar">
        <div className="rfHead">
          {mark(0)} Assistant {space}
          <button aria-label="History">
            <G n={23} />
          </button>
          <button
            aria-label="New chat"
            onClick={(e) => {
              if (e.currentTarget.closest(".detail"))
                window.dispatchEvent(
                  new CustomEvent("gallery:navigate", { detail: 236 }),
                );
              else reset(reportRequest);
            }}
          >
            <G n={16} />
          </button>
        </div>
        <div className="rfMessages" ref={chat}>
          <div className="rfHuman">{question}</div>
          {tick >= 2 && (
            <p>
              On it. Research will collect the figures, Analyst will chart them,
              Writer will build the deck and Publisher will check it. I’ll flag
              any decisions for you.
            </p>
          )}
          {[1, 2, 4].map(
            (j, k) =>
              tick >= [7, 13, 24][k] && (
                <React.Fragment key={j}>
                  <p>
                    {
                      [
                        "Research needs HubSpot for the Q4 pipeline. Connect it or leave the forecast out.",
                        "Stripe paused the export. Analyst can retry or omit the monthly chart.",
                        "All 12 slides are ready. Publisher checked the figures and needs approval to email six board members.",
                      ][k]
                    }
                  </p>
                  <div className="rfNote">
                    <button
                      onClick={() => {
                        Show(j);
                        Tab(j);
                      }}
                    >
                      {mark(j)}
                      {reportTeam[j]}
                      <G n={21} z={12} />
                    </button>
                    {paused === j ? (
                      <>
                        <b>{issues[j][0]}</b>
                        {actions(j)}
                      </>
                    ) : (
                      <span>✓ {issues[j][choice[j] ? 5 : 4]}</span>
                    )}
                  </div>
                </React.Fragment>
              ),
          )}
          {tick === 28 && (
            <>
              <p>
                {choice[4]
                  ? "The draft is ready to review. You can edit it before sending."
                  : "The board report is ready. The delivery step is complete."}
              </p>
              <button className="rfDocument">
                Board deck Q4.pdf <span>12 slides</span>
              </button>
              {(choice[4]
                ? ["Shorten it to 8 slides", "Send it now"]
                : ["Summarize what the board will ask", "Schedule a follow-up"]
              ).map((s) => (
                <button key={s} className="rfPrompt" onClick={() => reset(s)}>
                  {s}
                </button>
              ))}
            </>
          )}
        </div>
        <div className="tightcomposer">
          <Composer
            screen={226}
            text={text}
            T={T}
            send={() => text.trim() && reset(text.trim())}
          />
        </div>
      </div>
      <div
        className="rfBoard"
        ref={track}
        onPointerDown={(e) => {
          if (
            e.button !== 0 ||
            e.target.closest("button,[role=listitem],.rfDetails")
          )
            return;
          drag.current = [e.clientX, e.clientY, ...xy];
          e.currentTarget.setPointerCapture(e.pointerId);
          Drag(true);
        }}
        onPointerMove={(e) => {
          if (!drag.current) return;
          const [a, b, x, y] = drag.current,
            scale =
              track.current.getBoundingClientRect().width /
              track.current.offsetWidth;
          XY([
            x + ((e.clientX - a) * 0.615) / scale,
            y + ((e.clientY - b) * 0.615) / scale,
          ]);
        }}
        onLostPointerCapture={() => {
          drag.current = null;
          Drag(false);
        }}
      >
        <div className="rfTop">
          <span>
            <G n={22} z={12} />
            {question}
          </span>
          {space}
          <span>{completed}/4 done</span>
          {paused > 0 && tag(data(paused).status)}
        </div>
        <div
          role="list"
          aria-label="Agents"
          className="rfGraph"
          style={{
            transform:
              "translate(" + xy[0] + "px," + xy[1] + "px) scale(" + zoom + ")",
            transition: dragging ? "none" : undefined,
          }}
        >
          <svg width="820" height="93" viewBox="0 0 820 93" aria-hidden="true">
            {[1, 2, 3, 4].map((j, k) => (
              <path
                key={j}
                d={
                  "M410 0V25 Q410 34 " +
                  (k < 2 ? 401 : 419) +
                  " 34H" +
                  (95 + 210 * k + (k < 2 ? 9 : -9)) +
                  "Q" +
                  (95 + k * 210) +
                  " 34 " +
                  (95 + k * 210) +
                  " 43V70"
                }
                fill="none"
                stroke={
                  data(j).ok ? "#57bf95" : data(j).active ? "#7abfff" : "#ddd"
                }
                strokeWidth="1.3"
              />
            ))}
          </svg>
          {reportTeam.map((name, j) => {
            const d = data(j);
            return (
              <div
                key={j}
                className="rfSlot"
                style={{ left: j ? 210 * (j - 1) : 315, top: j ? 182 : 0 }}
              >
                <div
                  role="listitem"
                  ref={(e) => (cards.current[j] = e)}
                  tabIndex={j === tab ? 0 : -1}
                  aria-label={d.title}
                  data-stage={d.status}
                  onFocus={() => Tab(j)}
                  onClick={() => select(j)}
                  onKeyDown={(e) => key(e, j)}
                >
                  <div className="rfName">
                    {mark(j)}
                    {name}
                    {space}
                    {tag(d.status)}
                  </div>
                  <div className="rfCaption">
                    {d.model}
                    {d.active ? " · " + done[j] + "/" + d.steps.length : ""}
                  </div>
                  {details(j)}
                </div>
                {j === paused && (
                  <div className="rfIssue">
                    <b>{issues[j][0]}</b>
                    <div>{issues[j][1]}</div>
                    {actions(j, true)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        {info && (
          <div className="rfDetails">
            <div className="rfName">
              {mark(shown)}
              {reportTeam[shown]}
              {space}
              <button aria-label="Close" onClick={() => Show(-1)}>
                ×
              </button>
            </div>
            <div>
              {info.model} · {tag(info.status)}
            </div>
            <small>
              STEPS {done[shown]}/{info.steps.length}
            </small>
            {details(shown, true)}
            {shown === paused && (
              <div className="rfNote">
                <b>{issues[shown][0]}</b>
                <p>{issues[shown][1]}</p>
                {actions(shown)}
              </div>
            )}
          </div>
        )}
        <div className="rfZoom" ref={buttons}>
          <button aria-label="Zoom out" onClick={() => update(zoom / 1.2)}>
            −
          </button>
          <button aria-label="Zoom in" onClick={() => update(zoom * 1.2)}>
            +
          </button>
          <button
            aria-label="Fit to view"
            onClick={() => {
              Zoom(1);
              XY([0, 0]);
            }}
          >
            ↔
          </button>
          <button aria-label="Run again" onClick={() => reset()}>
            ⟳
          </button>
        </div>
      </div>
    </div>
  );
}

function Integrations({ i }) {
  const groups = split(
    "Analytics|Automation|Billing|Communication|CRM|Design|Development|Docs|Product|Scheduling|Storage",
  );
  const names =
    i === 3
      ? split(
          "Slack|Notion|Linear|Figma|GitHub|Stripe|Zapier|HubSpot|Zoom|Discord|Calendly|Google Calendar|Make|Mixpanel|Google Analytics|Paddle|Dropbox|Google Drive|Typeform|Jira|Intercom|Airtable",
        )
      : split(
          "Slack|Notion|Linear|Figma|GitHub|Stripe|Zapier|HubSpot|Zoom|Discord|Calendly|Google Calendar|Make|Mixpanel|Google Analytics|Airtable|Miro|Asana|Google Drive|Dropbox|Intercom|GitLab",
        );
  const category =
    i === 3
      ? [
          [3],
          [7],
          [8],
          [5],
          [6],
          [2],
          [1],
          [4],
          [3, 9],
          [3],
          [9],
          [9],
          [1],
          [0],
          [0],
          [2],
          [10],
          [7, 10],
          [8],
          [6, 8],
          [3, 4],
          [10],
        ]
      : [
          3, 7, 8, 5, 6, 2, 1, 4, 3, 3, 9, 9, 1, 0, 0, 7, 5, 8, 10, 10, 4, 6,
        ].map((n) => [n]);
  const [busy, Busy] = state([]),
    timers = useRef(new Map());
  useEffect(
    () => () => {
      for (const id of timers.current.values()) clearTimeout(id);
      timers.current.clear();
    },
    [],
  );
  const mark = (s) => {
    let n = appNames.indexOf(s.replace(/^Google /, ""));
    return n >= 0 ? (
      <Brand n={n} z={22} />
    ) : (
      <b
        aria-hidden="true"
        style={{
          width: 22,
          height: 22,
          borderRadius: 6,
          textAlign: "center",
          lineHeight: "22px",
          color: "white",
          background: col[names.indexOf(s) % 7],
        }}
      >
        {s[0]}
      </b>
    );
  };
  const [filter, F] = state(0),
    [q, Q] = state(""),
    [links, L] = state(["Slack"]),
    [pending, P] = state(false),
    [requested, Y] = state([]),
    [app, A] = state("");
  function toggle(s) {
    if (timers.current.has(s)) return;
    if (links.includes(s)) return L((x) => x.filter((a) => a !== s));
    if (i !== 3) return L((x) => x.concat(s));
    Busy((x) => x.concat(s));
    timers.current.set(
      s,
      setTimeout(() => {
        timers.current.delete(s);
        Busy((x) => x.filter((a) => a !== s));
        L((x) => x.concat(s));
      }, 900),
    );
  }
  if (i === 3)
    return (
      <AppDirectory
        {...{ names, groups, category, links, busy, toggle, mark }}
      />
    );
  const visible = (s) =>
    s.toLowerCase().includes(q.toLowerCase()) &&
    (!filter || links.includes(s) === (filter === 1));
  const body = (
    <V>
      <Head
        a={<b className="h">Integrations</b>}
        b="Connect apps to your workspace."
      >
        <B aria-expanded={pending} act={() => P(!pending)}>
          Request
        </B>
      </Head>
      {pending && (
        <R c="appear">
          <input
            className="grow"
            placeholder="Name of integration"
            value={app}
            onChange={(e) => A(e.target.value)}
          />
          <B act={() => P(false)}>Cancel</B>
          <B
            disabled={!app.trim()}
            act={() => {
              Y([...requested, app]);
              A("");
              P(false);
            }}
          >
            Request app
          </B>
        </R>
      )}
      {requested.map((s, j) => (
        <small key={j}>{s} · Requested</small>
      ))}
      <R>
        <input
          className="grow"
          placeholder="Search integrations"
          value={q}
          onChange={(e) => Q(e.target.value)}
        />
        <Tabs labels="All|Connected|Available" v={filter} set={F} />
      </R>
      <Grid s={{ gridTemplateColumns: "1fr", alignItems: "start" }}>
        <V>
          <Grid n={2} s={{ maxHeight: 545, overflow: "auto", padding: 3 }}>
            {names.map(
              (s, j) =>
                visible(s) && (
                  <Box key={s} c="appear">
                    <Head a={s} b={groups[category[j][0]]} icon={mark(s)} />
                    <B
                      style={{ transitionDuration: "160ms" }}
                      aria-label={
                        (links.includes(s) ? "Disconnect " : "Connect ") + s
                      }
                      act={() => toggle(s)}
                    >
                      {links.includes(s) ? (
                        <span className="appStatus">
                          <span>✓ Connected</span>
                          <span>Disconnect</span>
                        </span>
                      ) : (
                        "Connect"
                      )}
                    </B>
                  </Box>
                ),
            )}
            {!names.some(visible) && <small>No apps found</small>}
          </Grid>
        </V>
      </Grid>
    </V>
  );
  return body;
}
function MetricBlock({ i }) {
  const [range, Rg] = state(1),
    [menu, M] = state(""),
    [segment, P] = state(0),
    [more, O] = state(false);
  return (
    <V>
      <Head
        a={<span className="h">{i === 9 ? "Sales" : title(i)}</span>}
        icon={<G n={8} />}
      >
        {i === 7 ? (
          <>
            <B act={() => M(menu === "Date range" ? "" : "Date range")}>
              Date range
            </B>
            <B act={() => M(menu === "Segment" ? "" : "Segment")}>Segment</B>
          </>
        ) : (
          <>
            <Tabs labels="Week|Month|Quarter" v={range} set={Rg} />
            <B
              aria-expanded={menu === "Export"}
              act={() => M(menu === "Export" ? "" : "Export")}
            >
              Export
            </B>
          </>
        )}
      </Head>
      {menu === "Export" && (
        <R className="soft appear">
          <B act={() => M("")}>CSV</B>
          <B act={() => M("")}>PDF</B>
        </R>
      )}
      {menu && menu !== "Export" && (
        <R c="soft appear">
          <Tabs
            labels={
              menu === "Date range"
                ? "Last 7 days|Last 30 days|Last 90 days"
                : "All items|Pro|Team"
            }
            v={menu === "Date range" ? range : segment}
            set={(j) => {
              (menu === "Date range" ? Rg : P)(j);
              M("");
            }}
          />
        </R>
      )}
      <Stats i={i} number={i === 7 ? 3 : 4} range={range} segment={segment} />
      {i !== 9 && (
        <B act={() => O(!more)}>{more ? "Close" : "See full analytics"}</B>
      )}
      {more && (
        <Box c="appear">
          <Trends n={3} seed={segment + range} />
          <DeskList rows={3} kind={199} />
        </Box>
      )}
    </V>
  );
}
function Mission({ i }) {
  const [v, S] = state(0),
    [picked, P] = state(-1),
    [status, T] = state([1, 2, 3, 1, 1, 2, 2]),
    names = split(
      "Launch lead|Support lead|Billing|Researcher|Writer|Release|Ops",
    ),
    choices = split("All|Running|Needs you|Failed");
  return (
    <V>
      <Head a={title(i)} icon={<Bot />}>
        <Tabs
          labels={choices
            .map(
              (s, j) =>
                s + " " + (j ? status.filter((a) => a === j).length : 7),
            )
            .join("|")}
          v={v}
          set={S}
        />
      </Head>
      <Trends n={2} h={117} seed={v} />
      <Grid s={{ gridTemplateColumns: "2fr 1fr", alignItems: "start" }}>
        <Grid n={i === 10 ? 2 : 1}>
          {names.map(
            (s, j) =>
              (!v || status[j] === v) && (
                <Box key={s} c="click appear" onClick={() => P(j)}>
                  <Head a={s} b={jobs[j]} icon={<Bot n={j} />}>
                    <Tag n={status[j] === 1 ? 0 : status[j]} />
                  </Head>
                  <Bar v={45 + j * 8} n={j} />
                </Box>
              ),
          )}
        </Grid>
        <Box>
          <b>Needs you</b>
          {names.map(
            (s, j) =>
              status[j] >= 2 &&
              (!v || v === status[j]) && (
                <B key={s} c="row" act={() => P(j)}>
                  {jobs[j]}
                </B>
              ),
          )}
          {picked >= 0 && (
            <V key={picked} c="soft appear">
              <Head a={names[picked]}>
                <B act={() => P(-1)}>×</B>
              </Head>
              {jobs[picked]}
              <B
                act={() => {
                  T(status.map((s, j) => (j === picked ? 1 : s)));
                  P(-1);
                }}
              >
                {status[picked] === 3 ? "Retry" : "Approve"}
              </B>
              <B act={() => P(-1)}>Dismiss</B>
            </V>
          )}
        </Box>
      </Grid>
    </V>
  );
}

function RangeSelect() {
  const now = new Date(),
    year = now.getFullYear(),
    month = now.getMonth(),
    day = now.getDate();
  const stamp = (y, m, d) => Math.floor(Date.UTC(y, m, d) / 86400000);
  const today = stamp(year, month, day),
    date = (n) => new Date(n * 86400000);
  const fmt = (n, opts = { month: "short", day: "numeric", year: "numeric" }) =>
    date(n).toLocaleDateString("en-US", { ...opts, timeZone: "UTC" });
  const base = (n) => date(n).getUTCFullYear() * 12 + date(n).getUTCMonth();
  const startMonth = (m) => stamp(Math.floor(m / 12), m % 12, 1);
  const names = split(
    "Today|Yesterday|Last 7 days|Last 30 days|Last 90 days|This month|Last month|This quarter|Year to date",
  );
  const ranges = [
    [today, today],
    [today - 1, today - 1],
    [today - 6, today],
    [today - 29, today],
    [today - 89, today],
    [stamp(year, month, 1), today],
    [stamp(year, month - 1, 1), stamp(year, month, 0)],
    [stamp(year, 3 * Math.floor(month / 3), 1), today],
    [stamp(year, 0, 1), today],
  ];
  const initial = { a: today - 29, b: today, p: 3, c: 0 };
  const [stored, save] = state(initial),
    [v, set] = state(initial),
    [open, O] = state(true),
    [left, L] = state(base(today) - 1),
    [cursor, C] = state(today),
    [hover, H] = state(null);
  const area = useRef(null),
    btn = useRef(null),
    dialog = useId();
  const short = (a, b) =>
    a === b
      ? fmt(a)
      : fmt(a, {
          month: "short",
          day: "numeric",
          ...(date(a).getUTCFullYear() !== date(b).getUTCFullYear()
            ? { year: "numeric" }
            : {}),
        }) +
        " – " +
        fmt(b);
  const compare =
    v.c === 1
      ? [v.a - (v.b - v.a + 1), v.a - 1]
      : [v.a, v.b].map((n) => {
          let a = date(n);
          return stamp(a.getUTCFullYear() - 1, a.getUTCMonth(), a.getUTCDate());
        });
  function reset(next) {
    set(next);
    C(next.b);
    L(base(next.b) - 1);
    H(null);
  }
  function close(apply) {
    if (apply && v.b != null) save(v);
    else reset(stored);
    O(false);
    btn.current?.focus();
  }
  function preset(j) {
    const [a, b] = ranges[j];
    reset({ ...v, a, b, p: j });
  }
  function seek(n) {
    C(n);
    const m = base(n);
    if (m < left) L(m);
    if (m > left + 1) L(m - 1);
    requestAnimationFrame(() =>
      area.current?.querySelector('[data-day="' + n + '"]')?.focus(),
    );
  }
  function shift(d, n = cursor) {
    const m = base(n) + d;
    return Math.min(
      startMonth(m) + date(n).getUTCDate() - 1,
      startMonth(m + 1) - 1,
    );
  }
  function key(e, n) {
    const day = (date(n).getUTCDay() + 6) % 7;
    const next = {
      ArrowLeft: n - 1,
      ArrowRight: n + 1,
      ArrowUp: n - 7,
      ArrowDown: n + 7,
      Home: n - day,
      End: n + 6 - day,
      PageUp: shift(e.shiftKey ? -12 : -1, n),
      PageDown: shift(e.shiftKey ? 12 : 1, n),
    }[e.key];
    if (next != null) {
      e.preventDefault();
      e.stopPropagation();
      seek(next);
    }
  }
  function choose(n) {
    C(n);
    H(null);
    if (v.b != null) set({ ...v, a: n, b: null, p: -1 });
    else set({ ...v, a: Math.min(n, v.a), b: Math.max(n, v.a), p: -1 });
  }
  function grid(m) {
    const first = startMonth(m),
      offset = (date(first).getUTCDay() + 6) % 7;
    return (
      <V c="grow" s={{ gap: 8 }}>
        <b style={{ textAlign: "center" }}>
          {fmt(first, { month: "long", year: "numeric" })}
        </b>
        <Grid n={7} role="grid" s={{ gap: 2, textAlign: "center" }}>
          {split("Mo|Tu|We|Th|Fr|Sa|Su").map((t) => (
            <small key={t}>{t}</small>
          ))}
          {series(42, (k) => {
            const n = first + k - offset;
            if (base(n) !== m) return <span key={k} role="gridcell" />;
            const b = v.b ?? hover ?? v.a,
              mid = n >= Math.min(b, v.a) && n <= Math.max(b, v.a);
            return (
              <div key={k} role="gridcell" aria-selected={mid}>
                <B
                  data-day={n}
                  aria-label={fmt(n, {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                  tabIndex={cursor === n ? 0 : -1}
                  onKeyDown={(e) => key(e, n)}
                  onFocus={() => {
                    C(n);
                    H(n);
                  }}
                  onMouseEnter={() => H(n)}
                  onMouseLeave={() => H(null)}
                  act={() => choose(n)}
                  c={mid ? "sel" : "flat"}
                  dark={n === v.a || n === v.b}
                  style={{ padding: 0, width: "100%", height: 32 }}
                >
                  {date(n).getUTCDate()}
                </B>
              </div>
            );
          })}
        </Grid>
      </V>
    );
  }
  return (
    <V
      s={{ gap: 12 }}
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          e.stopPropagation();
          e.preventDefault();
          close(false);
        }
      }}
    >
      <R>
        <B
          ref={btn}
          aria-haspopup="dialog"
          aria-controls={dialog}
          aria-expanded={open}
          act={() => {
            if (open) close(false);
            else {
              reset(stored);
              O(true);
            }
          }}
        >
          <G n={6} />
          {short(stored.a, stored.b)}
        </B>
      </R>
      {open && (
        <Box
          id={dialog}
          role="dialog"
          aria-label="Select date range"
          ref={area}
          c="appear"
        >
          <R s={{ gap: 17, alignItems: "stretch" }}>
            <V role="listbox" aria-label="Presets" s={{ width: 138, gap: 3 }}>
              {names.map((s, j) => (
                <B
                  key={s}
                  role="option"
                  aria-selected={v.p === j}
                  c={"row " + (v.p === j ? "sel" : "flat")}
                  act={() => preset(j)}
                  onKeyDown={(e) => {
                    if (
                      ["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)
                    ) {
                      e.preventDefault();
                      e.stopPropagation();
                      let k =
                        e.key === "Home"
                          ? 0
                          : e.key === "End"
                            ? 8
                            : (j + (e.key === "ArrowDown" ? 1 : 8)) % 9;
                      e.currentTarget.parentElement.children[k].focus();
                      preset(k);
                    }
                  }}
                >
                  {s}
                </B>
              ))}
            </V>
            <V c="grow" s={{ gap: 8 }}>
              <R>
                <B
                  c="flat"
                  aria-label="Previous month"
                  act={() => {
                    L(left - 1);
                    C(shift(-1));
                  }}
                >
                  ‹
                </B>
                {space}
                <B
                  c="flat"
                  aria-label="Next month"
                  act={() => {
                    L(left + 1);
                    C(shift(1));
                  }}
                >
                  ›
                </B>
              </R>
              <R s={{ gap: 16 }}>
                {grid(left)}
                {grid(left + 1)}
              </R>
            </V>
          </R>
          <R c="hr">
            <small>Compare</small>
            {["Off", "Previous period", "Previous year"].map((s, j) => (
              <B
                key={s}
                role="radio"
                aria-checked={v.c === j}
                c={v.c === j ? "sel" : "flat"}
                act={() => set({ ...v, c: j })}
                onKeyDown={(e) => {
                  if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
                    e.preventDefault();
                    e.stopPropagation();
                    const k = (j + (e.key === "ArrowLeft" ? 2 : 1)) % 3;
                    e.currentTarget.parentElement
                      .querySelectorAll("[role=radio]")
                      [k].focus();
                    set({ ...v, c: k });
                  }
                }}
              >
                {s}
              </B>
            ))}
          </R>
          {v.c > 0 && v.b != null && (
            <small>{short(compare[0], compare[1])}</small>
          )}
          <R>
            <small>{v.b != null ? short(v.a, v.b) : fmt(v.a) + " – …"}</small>
            {space}
            <B act={() => close(false)}>Cancel</B>
            <B dark disabled={v.b == null} act={() => close(true)}>
              Apply
            </B>
          </R>
        </Box>
      )}
    </V>
  );
}

const nets = {
  21: [
    "Launch|Pricing|Docs|Sales",
    "Research|Development|Review|Write",
    "Tasks|Brief|Copy|Design|Publish",
  ],
  24: [
    "Architect|Cost agent|Security agent|Data agent|Ops agent",
    "ClickHouse|Postgres + Timescale|BigQuery",
  ],
  30: [
    "Launch team|Backend team|Support team|Marketing",
    "Design|Coding|Research|Testing",
  ],
  31: [
    "Gmail|GitHub|Notion|Figma",
    "Claude|Gemini|GPT|Llama|Codex",
    "Linear|Slack|Vercel|Drive",
  ],
  41: ["Plan|Build|Review|Test|Ship", "Report|Files|Changes|Checks|Preview"],
  42: ["Inbox|Dispatcher|Files", "Sales|Support|Product"],
  47: [
    "Lena|Alex|Jon|Emil|Sam",
    "Same file|Same class|Conflict|Same line|Same folder|New file|Same field",
    "Maya|Lars|Theo|Noah",
  ],
  52: ["Submit ticket", "Router", "Billing|Tech support|Sales"],
  54: [
    "Queued|Running|Waiting|Retry",
    "Planning|Building|Review|Done",
    "Failed|Expired",
  ],
  64: ["Alex Morgan|Assistant|Integrations", "Gmail|Google Drive|Calendar"],
  74: [
    "Browser|Webhook|API",
    "Read|Miss|Write|Refresh|Retry|Check|Tools",
    "Hit|Cached|Stale|Evict|New",
    "Answered|Error",
  ],
  86: ["New request", "Confidence", "Auto approve|Review manually"],
  97: ["Incoming event", "Triage agent", "Refund|Reject|Send email|Review"],
  98: ["Message|Extract|Classify", "Filter|Route|Respond"],
  100: [
    "Choose rollout",
    "Canary|All users|Pause",
    "5% cohort|25% cohort|Check logs|Notify team|Review SLA",
  ],
  106: ["New invoice", "Extract fields", "Review"],
  107: ["Request", "GPT mini|Claude|Gemini Flash|Llama", "Response"],
  109: [
    "Use title case|Avoid acronyms|Short paragraphs|Clear subject|Limit to 200 words",
    "Copy guidelines|Editorial memory|Document length",
  ],
  110: ["New signup", "Research company", "Company size", "Send email"],
  119: [
    "Draft A|Draft B|Draft C|Draft D|Draft E|Draft F|Draft G|Draft H",
    "Draft A|Draft C|Draft F|Draft H",
    "Draft C|Draft F",
    "Winner",
  ],
  123: [
    "Product notes|Customer data|Preferences",
    "Assistant",
    "Vercel|Notion|Linear|GitHub",
  ],
  127: ["Customer request", "Fast model|Large model|Human review"],
  131: ["Gateway", "Claude Opus|GPT|Gemini Flash|Grok"],
  136: ["Plan|Research|Draft|Review", "Merge|Retry", "Delivery", "Done"],
  156: ["Source document", "Extracted fields"],
  161: ["Customer", "Frontend|Agent|Context", "Tools|Logs|External API"],
  164: [
    "System prompt|File search|Web results|History|Tool output|User input",
    "Claude Sonnet|GPT|Gemini",
    "Answer|Cached|Context",
  ],
  166: [
    "GitHub|Terminal|Stripe|Figma|Database",
    "Coder",
    "Web search|Notion|Slack|HubSpot",
  ],
};
function Circuit({ i }) {
  const [test, Rn] = state(-1),
    [pin, S] = state(-1),
    [peek, hover] = state(-1),
    v = peek < 0 ? pin : peek,
    [run, A] = state(true),
    [q, Q] = state(1),
    t = useClock(run ? 1560 : 0);
  let bands = nets[i].map(split),
    down = [21, 41, 42, 52, 54, 64, 98, 110].includes(i),
    sankey = i === 164,
    radial = i === 31;
  if (i === 110)
    bands = [...bands, ...series(q - 1, (j) => ["Step " + (j + 5)])];
  let h = {
    21: 400,
    24: 301,
    30: 418,
    31: 508,
    41: 331,
    42: 382,
    47: 395,
    52: 441,
    54: 409,
    64: 301,
    74: 284,
    86: 230,
    97: 342,
    98: 340,
    100: 403,
    106: 292,
    107: 342,
    109: 316,
    110: bands.length * 128,
    119: 443,
    123: 444,
    127: 303,
    131: 210,
    136: 307,
    156: 325,
    161: 379,
    164: 452,
    166: 348,
  }[i];
  const ribbon = [24, 47, 74, 109, 131, 156, 164].includes(i);
  const pts = bands.map((b, j) =>
    b.map((name, k) => {
      let count = b.length,
        levels = bands.length,
        u = down ? (k + 0.5) / count : (j + 0.5) / levels,
        w = down ? (j + 0.5) / levels : (k + 0.5) / count;
      let x = u * 746,
        y = w * h,
        width = down
          ? Math.min(255, 722 / count - 10)
          : Math.min(310, 718 / levels - 14),
        height = Math.min(
          down ? h / levels - 29 : h / count - 11,
          down ? 118 : 135,
        );
      if (i === 52 && j === 2) height = 80;
      if (i === 98 && j === 1) x = 746 - x;
      if (i === 24 || i === 109 || i === 156) {
        x = j ? 575 : 170;
        width = j ? 298 : 279;
        if (i === 156) height = j ? 306 : 226;
      }
      if (i === 47) {
        width = j === 1 ? 120 : 189;
        height = 37;
      }
      if (i === 41 && j === 1) height = 91;
      if (i === 21 && j !== 1) height = 43;
      if (i === 31) {
        width = Math.min(width, 68);
      }
      if ((i === 97 && j === 1) || (i === 106 && j === 1)) height = 264;
      if (i === 86) {
        width = 193;
        if (j === 1) {
          width = 272;
          height = 204;
        }
      }
      if (i === 131) {
        width = j ? 212 : 26;
        height = j ? 38 : 13;
        x = j ? 533 : 32;
      }
      if (radial) {
        let a = (k / count) * Math.PI * 2 + (j === 1 ? 0.5 : 0);
        x = 373 + Math.cos(a) * [302, 112, 299][j];
        y = 240 + Math.sin(a) * [206, 103, 205][j];
        width = j === 1 ? 79 : 50;
        height = j === 1 ? 62 : 42;
      }
      if (i === 74) {
        width = j === 0 || j === 3 ? 124 : 89;
        height = 25;
      }
      if (i === 119) {
        width = 137;
        height = Math.min(54, height);
      }
      if (i === 164) {
        height = Math.min(57, height);
        width = 158;
      }
      return { name, j, k, x, y, width, height, id: j * 20 + k };
    }),
  );
  const all = pts.flat();
  useEffect(() => {
    if (i !== 110 || test < 0 || test >= all.length) return;
    const h = setTimeout(() => {
      S(all[test].id);
      Rn(test + 1);
    }, 520);
    return () => clearTimeout(h);
  }, [test, i, all.length]);
  let paths = [],
    linked = new Set();
  function link(a, b, n, back = false) {
    let { x, y } = a,
      xx = b.x,
      yy = b.y,
      mid = (x + xx) / 2,
      midy = (y + yy) / 2;
    let d = down
      ? "M" + x + " " + y + "V" + midy + "H" + xx + "V" + yy
      : "M" + x + " " + y + "H" + mid + "V" + yy + "H" + xx;
    if (i === 98 && y === yy) d = "M" + x + " " + y + "H" + xx;
    if (ribbon)
      d =
        "M" +
        x +
        " " +
        y +
        "C" +
        mid +
        " " +
        y +
        " " +
        mid +
        " " +
        yy +
        " " +
        xx +
        " " +
        yy;
    if (radial) d = "M" + x + " " + y + "L373 240L" + xx + " " + yy;
    if (back) d = "M" + x + " " + y + "V152H" + xx + "V" + yy;
    const hot = v === a.id || v === b.id || (v === -1 && t % 5 === n % 5);
    if (hot && v >= 0) {
      linked.add(a.id);
      linked.add(b.id);
    }
    const color = hot
      ? col[n % 6]
      : sankey || [24, 47, 109, 131, 156].includes(i)
        ? col[(n + i) % 6]
        : i === 74
          ? "#87bcff"
          : "#accdfd";
    paths.push(
      <path
        key={paths.length}
        d={d}
        stroke={color}
        strokeWidth={sankey ? 4 + rnd(n) * 10 : hot ? 2.7 : 1.6}
        opacity={v >= 0 && !hot ? 0.12 : sankey ? 0.26 : hot ? 1 : 0.58}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        strokeDasharray={i === 74 ? "6 9" : undefined}
        style={{
          transition: "opacity var(--in),stroke var(--in)",
          animation: i === 74 ? "moveDash .8s linear infinite" : "none",
        }}
      />,
    );
  }
  pts.slice(1).forEach((b, j) => {
    let a = pts[j];
    if (i === 98 && j === 0) {
      link(a[0], a[1], 1);
      link(a[1], a[2], 2);
      link(a[2], b[0], 3);
      link(b[0], b[1], 4);
      link(b[1], b[2], 5);
      return;
    }
    series(Math.max(a.length, b.length), (k) =>
      link(
        a[Math.floor((k * a.length) / Math.max(a.length, b.length))],
        b[Math.floor((k * b.length) / Math.max(a.length, b.length))],
        k + j,
      ),
    );
    if (i === 41) {
      for (let k = 1; k < 5; k++) link(a[k], a[0], k, true);
    }
    if (i === 74 || sankey || i === 21 || i === 47)
      series(i === 74 ? 26 : 5, (k) =>
        link(a[(k * 5 + 1) % a.length], b[(k * 3 + 1) % b.length], k + j),
      );
  });
  const headline =
    {
      24: "Consensus　 ·　 Which database for analytics?",
      52: "Support inbox",
      110: "Onboard new signups",
      156: "Source map",
      131: "Model router",
      164: "Answer a customer question",
    }[i] || title(i);
  return (
    <V c={"net net" + i}>
      <Head a={headline}>
        <small>
          {i === 131
            ? ["$0.0120", "$0.0046", "$0.0012"][q]
            : i === 164
              ? "62K tokens"
              : i === 110
                ? bands.length + " steps"
                : run
                  ? "Live"
                  : "Paused"}
        </small>
        {i === 110 ? (
          <B
            act={() => {
              Rn(test < 0 || test === all.length ? 0 : -1);
              S(-1);
            }}
          >
            {test < 0
              ? "Run test"
              : test === all.length
                ? "Run again"
                : "Stop test"}
          </B>
        ) : i === 166 ? null : (
          <B act={() => A(!run)}>{run ? "Pause" : "Run"}</B>
        )}
      </Head>
      {i === 131 && (
        <Tabs
          labels="Cost|Balanced|Quality"
          v={q}
          set={(x) => {
            Q(x);
            S(20 + x);
          }}
        />
      )}
      {i === 166 && (
        <Tabs
          kind="tab"
          labels="Researcher|Coder|Writer|Analyst"
          v={q}
          set={Q}
        />
      )}
      <div
        style={{ width: "100%", position: "relative", aspectRatio: "746/" + h }}
        className={i === 107 ? "xgrid" : ""}
      >
        <svg
          width="100%"
          height="100%"
          viewBox={"0 0 746 " + h}
          style={{ position: "absolute" }}
        >
          {paths}
        </svg>
        {all.map(({ name, x, y, j, k, width, height, id }, l) => {
          const active = v === id || (v < 0 && t % all.length === l),
            huge = height > 155;
          return (
            <V
              key={id}
              c="click node"
              style={{
                position: "absolute",
                width: width / 7.46 + "%",
                height: (height / h) * 100 + "%",
                left: x / 7.46 + "%",
                top: (y / h) * 100 + "%",
                translate: "-50% -50%",
                transition:
                  "border-color var(--in),box-shadow var(--in),opacity var(--in)",
                borderColor: active ? col[(k + j) % 6] : line,
                boxShadow: active ? "0 0 0 3px #7295ff17" : "var(--sh)",
                background: i === 47 && j === 1 ? "var(--tint)" : paper,
                gap: height < 60 ? 2 : 8,
                paddingInline: width < 101 ? 3 : 10,
                opacity:
                  v >= 0 && !active && !linked.has(id)
                    ? 0.44
                    : i === 98 && !active
                      ? 0.66
                      : 1,
              }}
              role="button"
              tabIndex={0}
              aria-pressed={pin === id}
              onPointerEnter={() => hover(id)}
              onPointerLeave={() => hover(-1)}
              onFocus={() => hover(id)}
              onBlur={() => hover(-1)}
              onKeyDown={(e) => {
                if (e.key === "Enter") S(pin === id ? -1 : id);
                if (e.key === "Escape") S(-1);
              }}
              title={name}
              onClick={() => S(pin === id ? -1 : id)}
            >
              {radial ? (
                <Brand n={l} z={25} />
              ) : i === 131 && !j ? (
                <i className="dot" />
              ) : (
                <R s={{ gap: 5 }}>
                  {width > 104 &&
                    ((i === 21 && j === 0) || (i === 109 && j === 0) ? (
                      <Face n={k} z={18} />
                    ) : (
                      <Brand n={l} z={14} />
                    ))}
                  <b className="trunc">
                    {i === 166 && j === 1 ? agents[q + 1] : name}
                  </b>
                  {space}
                  {active && width > 140 && <i className="dot" />}
                </R>
              )}
              {!radial && height >= 48 && (
                <small className="trunc">
                  {i === 119
                    ? 70 + k + " / 100"
                    : i === 131
                      ? "$0.00" + (k + 4)
                      : i === 24
                        ? j
                          ? k + 1 + " votes"
                          : "Vote " + (k + 1)
                        : i === 164
                          ? (k + 1) * 1204 + " tokens"
                          : jobs[(l + i) % 9]}
                </small>
              )}
              {height > 80 && width > 100 && (
                <R>
                  <small>{active ? "Working…" : "✓ Ready"}</small>
                  {space}
                  <small>{k + 2}.2 s</small>
                </R>
              )}
              {huge &&
                (i === 86 ? (
                  <MiniBars color={col[0]} h={72} n={29} />
                ) : (
                  <>
                    {series(i === 156 ? 6 : 4, (z) => (
                      <R key={z}>
                        <Brand n={z} z={13} />
                        <small className="trunc">
                          {i === 106 || i === 156
                            ? [
                                "Vendor",
                                "Total",
                                "Tax",
                                "Date",
                                "City",
                                "Currency",
                              ][z]
                            : agents[z]}
                        </small>
                        {space}
                        <small>
                          {i === 156
                            ? ["Acme", "$765", "$41", "Jun 3", "Berlin", "EUR"][
                                z
                              ]
                            : z * 23 + "%"}
                        </small>
                      </R>
                    ))}
                  </>
                ))}
            </V>
          );
        })}
        {radial && (
          <Box
            s={{
              position: "absolute",
              left: "50%",
              top: "47%",
              translate: "-50% -50%",
              padding: 11,
            }}
          >
            <Brand n={0} z={32} />
          </Box>
        )}
      </div>
      {i === 110 && test >= 0 && <Bar v={(test / all.length) * 100} />}
      {i === 110 && <B act={() => Q(q === 4 ? 1 : q + 1)}>＋ Add step</B>}
      {i === 106 && (
        <Box s={{ marginInline: "18%" }}>
          <Head a="Review matches">
            <Tag n={1}>4 approved</Tag>
          </Head>
          <Bar v={88} />
        </Box>
      )}
      {i === 74 && (
        <Numbers
          labels="Cache hit|Cost saved|Latency"
          values="82.2%|$168|143ms"
        />
      )}
      {pin >= 0 && (
        <R key={pin} c="soft appear">
          <Bot n={pin} />
          {all.find((a) => a.id === pin)?.name}　·　{jobs[pin % 9]}
          {space}
          <B act={() => S(-1)}>Close</B>
        </R>
      )}
    </V>
  );
}
function Subway() {
  const [v, S] = state(0);
  const routes = [
    "15,174 91,174 172,98 316,98 397,174 491,174 571,254 724,254",
    "15,174 91,174 172,254 305,254 387,174 485,174 578,82 722,82",
    "15,174 226,174 306,253 385,253 467,332 620,332",
    "55,20 151,20 230,98 315,98 397,174 555,174 638,254 724,254",
  ];
  return (
    <Box>
      <Head a="Ship v2.4">
        {agents.slice(1, 5).map((x, j) => (
          <B c="flat" key={x} act={() => S(j)}>
            <i style={{ color: col[j] }}>●</i>
            {x}
          </B>
        ))}
      </Head>
      <svg viewBox="-37 -22 817 430">
        {routes.map((d, j) => (
          <g
            key={j}
            onClick={() => S(j)}
            style={{ cursor: "pointer", transition: "opacity 200ms" }}
            opacity={j === v ? 1 : 0.54}
          >
            <polyline
              points={d}
              fill="none"
              stroke={col[j]}
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <circle r="5" fill={col[j]} stroke={paper} strokeWidth="2">
              <animateMotion
                path={"M" + d.replaceAll(" ", " L")}
                dur={5 + j + "s"}
                repeatCount="indefinite"
              />
            </circle>
            {d.split(" ").map((p, k) => {
              let [x, y] = p.split(",").map(Number);
              return (
                <g key={k}>
                  <circle
                    cx={x}
                    cy={y}
                    r="6"
                    stroke={col[j]}
                    strokeWidth="2"
                    fill={paper}
                  />
                  {(v === j || k === 1 || k === 5) && (
                    <text
                      x={x}
                      y={y + (j % 2 ? 24 : -13)}
                      textAnchor="middle"
                      fontSize="12"
                      stroke={paper}
                      strokeWidth="3"
                      paintOrder="stroke"
                      fill={ink}
                    >
                      {agents[(j + k) % 9]}
                    </text>
                  )}
                </g>
              );
            })}
          </g>
        ))}
      </svg>
    </Box>
  );
}

const clientLedger = [
  {
    name: "Northwind Logistics",
    detail: "Northwind Logistics GmbH · EUR · Fiscal year ends Dec 31",
    color: "#008bfd",
    connected: true,
    metrics: [
      ["MRR", "€48.2k", "€44.9k", "+7.4%"],
      ["Cash", "€612k", "€648k", "−5.6%"],
      ["Gross margin", "64.1%", "62.8%", "+1.3%"],
      ["Net burn", "€36.0k", "€41.5k", "−13.3%"],
    ],
    reports: [
      [
        "Monthly P&L",
        "1d ago",
        "Revenue rose 7% after the Hamburg routes opened. Freight costs held steady and margin grew 1.3 points.",
      ],
      [
        "Cash runway",
        "6d ago",
        "Cash covers 17 months of spending. Signing the Q1 fleet lease in January would reduce that to 15 months.",
      ],
      [
        "Board pack Q3",
        "2w ago",
        "Key figures and decisions on pricing, the fleet lease and the Nordics pilot.",
      ],
    ],
    entries: [
      [
        1,
        "Lena Hart",
        "today",
        "CFO wants every figure in the @Monthly P&L in EUR, also for the Danish entity – no converted totals.",
      ],
      [3, "Jonas Weber", "1d ago", "Monthly P&L"],
      [2, "Jonas Weber", "2d ago", "budget-2027.pdf and fleet-costs-Q3.xlsx"],
      [
        1,
        "Lena Hart",
        "4d ago",
        "Renewal talks start in November. They'll ask for a lower rate if the Nordics pilot slips – keep the @Cash runway current.",
      ],
      [4, "", "1w ago", "Stripe"],
    ],
  },
  {
    name: "Lumen Labs",
    detail: "Lumen Labs, Inc. · GBP · Fiscal year ends Mar 31",
    color: "#fa882b",
    connected: false,
    metrics: [
      ["ARR", "£1.84m", "£1.62m", "+13.6%"],
      ["Cash", "£980k", "£1.06m", "−7.5%"],
      ["Gross margin", "78.0%", "77.2%", "+0.8%"],
      ["Runway", "17 mo", "18 mo", "−5.6%"],
    ],
    reports: [
      [
        "Runway forecast",
        "today",
        "The four engineering hires planned for Q1 reduce runway by two months, leaving 17 months.",
      ],
    ],
    entries: [
      [3, "Mara Novak", "today", "Runway forecast"],
      [
        1,
        "Mara Novak",
        "2d ago",
        "Hiring plan adds four engineers in Q1 – reflect it in the @Runway forecast before the board meeting.",
      ],
      [2, "Theo Brandt", "4d ago", "hiring-plan.doc"],
    ],
  },
  {
    name: "Halcyon Health",
    detail: "Halcyon Health Ltd · USD · Fiscal year ends Jun 30",
    color: "#008675",
    connected: true,
    metrics: [
      ["Revenue", "$212k", "$198k", "+7.1%"],
      ["Cash", "$1.21m", "$1.19m", "+1.7%"],
      ["Gross margin", "58.3%", "59.0%", "−0.7%"],
      ["Net profit", "$18.4k", "$12.0k", "+53.3%"],
    ],
    reports: [
      [
        "Clinic margins",
        "3d ago",
        "Two clinics opened this year have margins below 40%. The other seven are above that threshold.",
      ],
    ],
    entries: [
      [
        1,
        "Theo Brandt",
        "yesterday",
        "New clinics need 12 months before they count in the @Clinic margins comparison.",
      ],
      [4, "", "2w ago", "Stripe"],
    ],
  },
];
const clientPreferences = [
  ["Use context in AI answers", "Notes and files are read before every answer"],
  ["Daily digest", "A short email when new context or files arrive"],
  [
    "Share reports with the client",
    "Generated reports show up in their portal",
  ],
];
const clientFilters = ["All", "Notes", "Files", "Reports", "Integrations"];
const clientFiles = [
  "board-deck-Q3.pdf",
  "pipeline-export.csv",
  "headcount.xlsx",
];
function ClientPage() {
  const [clients, setClients] = state(() =>
      clientLedger.map((x) => ({ ...x, settings: [true, false, false] })),
    ),
    [id, choose] = state(0),
    [tab, show] = state(0),
    [metric, select] = state(-1),
    [open, expand] = state(-1);
  const [menu, display] = state(""),
    [creating, create] = state(false),
    [name, rename] = state(""),
    [filter, setFilter] = state(0),
    [query, search] = state(""),
    [text, write] = state(""),
    [files, attach] = state([]);
  const [active, highlight] = state(0),
    [hidden, hide] = state(false),
    [sync, update] = state(0);
  const client = clients[id],
    area = useRef(null),
    popup = useRef(null),
    switcher = useRef(null),
    filterBtn = useRef(null),
    serial = useRef(0),
    jobs = useRef(new Set());
  const key = React.useId(),
    titles = ["Context", "Reports", "Financials", "Settings"];
  const edit = (fn, index = id) =>
    setClients((list) => list.map((c, k) => (index === k ? fn(c) : c)));
  function after(ms, fn) {
    const timer = setTimeout(() => {
      jobs.current.delete(timer);
      fn();
    }, ms);
    jobs.current.add(timer);
  }
  useEffect(() => () => jobs.current.forEach(clearTimeout), []);
  function close(restore = true) {
    if (restore)
      (menu === "client" ? switcher : filterBtn).current?.focus({
        preventScroll: true,
      });
    display("");
    create(false);
    rename("");
  }
  const list = () =>
    Array.from(
      popup.current?.querySelectorAll("[role=option],button[data-create]") ||
        [],
    );
  useLayoutEffect(() => {
    if (!menu) return;
    list()[menu === "client" ? id : filter]?.focus({ preventScroll: true });
    const outside = (e) => {
      if (
        !popup.current?.contains(e.target) &&
        !switcher.current?.contains(e.target) &&
        !filterBtn.current?.contains(e.target)
      )
        close(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [menu]);
  function nav(e) {
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      close();
      return;
    }
    if (creating) return;
    if (e.key === "Tab") {
      close(false);
      return;
    }
    const items = list(),
      i = items.indexOf(e.target);
    const dest = {
      ArrowUp: i - 1,
      ArrowDown: i + 1,
      Home: 0,
      End: items.length - 1,
    }[e.key];
    if (dest == null) return;
    e.preventDefault();
    e.stopPropagation();
    items[(dest + items.length) % items.length]?.focus();
  }
  function change(j) {
    close();
    choose(j);
    setFilter(0);
    search("");
    select(-1);
    expand(-1);
  }
  function addClient() {
    if (!name.trim()) return;
    setClients((old) =>
      old.concat({
        name: name.trim(),
        detail: "New client · connect their books under Settings",
        color: "#6c65e8",
        settings: [true, false, false],
        metrics: clientLedger[0].metrics.map(([n]) => [n, "–", "–", ""]),
        reports: [],
        entries: [],
        connected: false,
      }),
    );
    change(clients.length);
  }
  function setTab(j) {
    show(j);
    expand(-1);
    display("");
  }
  function selectMetric(j, fromCard = false) {
    select(metric === j && tab === 2 && !fromCard ? -1 : j);
    setTab(2);
  }
  const needle = text.match(/(?:^|\s)@([^@\n]*?)(?=\s@|$)/)?.[1];
  const suggestions =
    hidden || needle == null
      ? []
      : client.reports.filter(([t]) =>
          t.toLowerCase().includes(needle.toLowerCase()),
        );
  const mention = (title, replace = false) => {
    write(
      (replace
        ? text.slice(0, text.lastIndexOf("@"))
        : text + (text && !text.endsWith(" ") ? " " : "")) +
        "@" +
        title +
        " ",
    );
    hide(replace || needle == null);
    highlight(0);
    setTab(0);
    setFilter(0);
    requestAnimationFrame(() => area.current?.focus());
  };
  function addEntry(item) {
    const uid = ++serial.current;
    edit((c) => ({ ...c, entries: [[...item, uid], ...c.entries] }));
  }
  function send() {
    if (!files.length && !text.trim()) return;
    addEntry([
      files.length ? 2 : 1,
      "Sofia Lind",
      "just now",
      files.length
        ? files.length > 2
          ? files.slice(0, -1).join(", ") + " and " + files.at(-1)
          : files.join(" and ")
        : text.trim(),
      files.length ? text.trim() : "",
    ]);
    attach([]);
    write("");
    setFilter(0);
    search("");
    hide(false);
  }
  function keys(e) {
    if (e.nativeEvent.isComposing) return;
    if (e.key === "Escape") {
      e.stopPropagation();
      hide(true);
      return;
    }
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      send();
      return;
    }
    if (!suggestions.length) return;
    if (e.key === "Enter") {
      e.preventDefault();
      mention(suggestions[active][0], true);
    }
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      highlight(
        (active + (e.key === "ArrowUp" ? -1 : 1) + suggestions.length) %
          suggestions.length,
      );
    }
  }
  function generate(j) {
    const revise = (c, age) => ({
      ...c,
      reports: c.reports.map((r, k) => (j === k ? [r[0], age, r[2]] : r)),
    });
    edit((c) => revise(c, "…"));
    after(1100, () => {
      const uid = ++serial.current;
      edit((c) => ({
        ...revise(c, "just now"),
        entries: [
          [3, "Sofia Lind", "just now", c.reports[j][0], "", uid],
          ...c.entries,
        ],
      }));
    });
  }
  function link(title, chip = true) {
    return (
      <button
        key={title}
        title={chip ? title : undefined}
        className={chip ? "bookRef" : "bookLink"}
        onClick={() => {
          show(1);
          expand(client.reports.findIndex((r) => r[0] === title));
        }}
      >
        {chip && <G n={14} z={10} />}
        {title}
      </button>
    );
  }
  function withLinks(line) {
    let parts = [line];
    for (const [title] of client.reports)
      parts = parts.flatMap((x) =>
        typeof x === "string" && x.includes("@" + title)
          ? x.split("@" + title).flatMap((v, j) => (j ? [link(title), v] : [v]))
          : [x],
      );
    return parts;
  }
  const shown = client.entries.filter(
    ([kind, user, age, body, more]) =>
      (!filter || kind === filter) &&
      [body, more, user]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const logo = (c) => (
    <span className="bookBadge" style={{ background: c.color }}>
      {c.name[0].toUpperCase()}
    </span>
  );
  const spark = (j, wide = false) => (
    <svg
      aria-hidden
      className="bookChart"
      width={wide ? 70 : 46}
      height="19"
      viewBox="0 0 46 19"
      preserveAspectRatio="none"
      style={{ "--delay": j * 90 + "ms" }}
    >
      <path
        d={
          [
            "M1 16l5-2 5 1 5-4 5-1 4 1 6-4 6-1 7-4",
            "M1 4l5 1 6-1 5 3 5 1 4-1 5 4 6 2 7 2",
            "M1 16l5-3 4 2 5-6 5 3 5-7 5 3 7-5 7-1",
            "M1 3l5 1 5-2 6 4 7 1 5-1 5 4 5 1 5 4",
          ][j]
        }
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        pathLength="1"
      />
      <circle cx="44" cy={j % 2 ? 15 : 2} r="2" fill="currentColor" />
    </svg>
  );
  return (
    <div
      className="clientStage"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          if (menu) close();
        }
      }}
    >
      <div className="bookHead">
        {logo(client)}
        <div key={id} className="bookIdentity">
          <div className="bookName">{client.name}</div>
          <small>{client.detail}</small>
        </div>
        {space}
        <button
          aria-label="Sync now"
          className="bookBtn bookSync"
          data-busy={sync === 1}
          onClick={() => {
            if (sync === 1) return;
            update(1);
            after(930, () => update(2));
          }}
        >
          <i />
          {sync === 1
            ? "Syncing…"
            : sync === 2
              ? "Synced just now"
              : "Synced 3m ago"}
          <G n={16} z={11} />
        </button>
        <div className="bookAnchor">
          <button
            className="bookBtn"
            aria-expanded={menu === "client"}
            aria-haspopup="listbox"
            ref={switcher}
            onClick={() => (menu === "client" ? close() : display("client"))}
          >
            Switch client <G n={15} z={12} />
          </button>
          {menu === "client" && (
            <div
              ref={popup}
              className="bookPopup"
              role="listbox"
              aria-label="Client"
              onKeyDown={nav}
            >
              {clients.map((c, j) => (
                <button
                  key={j}
                  tabIndex={-1}
                  title={c.name}
                  role="option"
                  aria-selected={j === id}
                  onClick={() => change(j)}
                >
                  {logo(c)} {c.name}
                  {space}
                  {j === id && <G n={12} z={11} />}
                </button>
              ))}
              {creating ? (
                <div className="bookNew">
                  <input
                    aria-label="New client name"
                    autoFocus
                    placeholder="Client name"
                    value={name}
                    onChange={(e) => rename(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                        e.preventDefault();
                        addClient();
                      }
                    }}
                  />
                  <button disabled={!name.trim()} onClick={addClient}>
                    Add
                  </button>
                </div>
              ) : (
                <button data-create tabIndex={-1} onClick={() => create(true)}>
                  <G n={3} z={12} />
                  New client
                </button>
              )}
            </div>
          )}
        </div>
      </div>
      <div className="bookMetrics" key={id}>
        {client.metrics.map(([n, value], j) => (
          <button
            key={n}
            aria-pressed={tab === 2 && metric === j}
            style={{ "--stagger": j * 50 + "ms" }}
            onClick={() => selectMetric(j, true)}
          >
            <span>{n}</span>
            <span>{value}</span>
            {spark(j)}
          </button>
        ))}
      </div>
      <div className="bookCard">
        <div className="bookRow">
          <div className="bookTabs" role="tablist">
            <i style={{ transform: "translateX(" + 100 * tab + "%)" }} />
            {titles.map((s, j) => (
              <button
                role="tab"
                aria-selected={tab === j}
                tabIndex={tab === j ? 0 : -1}
                key={s}
                onClick={() => setTab(j)}
                onKeyDown={(e) => {
                  const n = {
                    ArrowLeft: (j + 3) % 4,
                    ArrowRight: (j + 1) % 4,
                    Home: 0,
                    End: 3,
                  }[e.key];
                  if (n != null) {
                    e.preventDefault();
                    e.stopPropagation();
                    e.currentTarget.parentElement
                      .querySelectorAll("button")
                      [n].focus();
                    setTab(n);
                  }
                }}
              >
                {s}
              </button>
            ))}
          </div>
          {space}
          {tab === 0 && (
            <>
              <div className="bookSearch">
                <G n={0} z={11} />
                <input
                  aria-label="Search context"
                  placeholder="Search"
                  value={query}
                  onChange={(e) => search(e.target.value)}
                />
                {query && (
                  <button aria-label="Clear search" onClick={() => search("")}>
                    <G n={17} z={12} />
                  </button>
                )}
              </div>
              <div className="bookAnchor">
                <button
                  className="bookBtn"
                  aria-haspopup="listbox"
                  ref={filterBtn}
                  aria-expanded={menu === "show"}
                  onClick={() => (menu === "show" ? close() : display("show"))}
                >
                  <G n={18} z={12} />
                  {clientFilters[filter]}
                  <G n={15} z={10} />
                </button>
                {menu === "show" && (
                  <div
                    className="bookPopup filters"
                    role="listbox"
                    aria-label="Show"
                    ref={popup}
                    onKeyDown={nav}
                  >
                    {clientFilters.map((n, j) => (
                      <button
                        key={n}
                        role="option"
                        tabIndex={-1}
                        aria-selected={j === filter}
                        onClick={() => {
                          setFilter(j);
                          close();
                        }}
                      >
                        {n} {space}
                        <span>
                          {
                            client.entries.filter((a) => !j || a[0] === j)
                              .length
                          }
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
        <div className="bookBody" key={id + "-" + tab}>
          {tab === 0 ? (
            <>
              <div className="bookCompose">
                <Face z={23} n={1} />
                <div>
                  <textarea
                    aria-label="New context"
                    rows={2}
                    placeholder="Add a goal, request or decision – type @ to mention a report"
                    value={text}
                    ref={area}
                    onKeyDown={keys}
                    onChange={(e) => {
                      write(e.target.value);
                      highlight(0);
                      hide(false);
                    }}
                    aria-activedescendant={
                      suggestions.length ? key + active : undefined
                    }
                  />
                  {!!suggestions.length && (
                    <div
                      className="bookPopup bookHints"
                      role="listbox"
                      aria-label="Reports"
                    >
                      {suggestions.map(([n], j) => (
                        <button
                          type="button"
                          id={key + j}
                          key={n}
                          role="option"
                          aria-selected={active === j}
                          tabIndex={-1}
                          onMouseEnter={() => highlight(j)}
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => mention(n, true)}
                        >
                          {n}
                        </button>
                      ))}
                    </div>
                  )}
                  {files.map((f) => (
                    <button
                      className="bookAttached"
                      key={f}
                      aria-label={"Remove " + f}
                      onClick={() =>
                        attach((old) => old.filter((x) => x !== f))
                      }
                    >
                      {f}
                      <G n={17} z={10} />
                    </button>
                  ))}
                  <div className="bookRow">
                    <button
                      aria-label="Attach a file"
                      className="bookAttach"
                      disabled={files.length === clientFiles.length}
                      onClick={() =>
                        attach(
                          files.concat(
                            clientFiles.find((f) => !files.includes(f)),
                          ),
                        )
                      }
                    >
                      <G n={24} z={12} />
                    </button>
                    {space}
                    <kbd>⌘</kbd>
                    <kbd>Enter</kbd>
                    <button
                      className="bookAdd"
                      disabled={!text.trim() && !files.length}
                      onClick={send}
                    >
                      Add context
                    </button>
                  </div>
                </div>
              </div>
              {shown.map(([kind, by, age, body, more, uid], j) => (
                <div
                  key={uid || j + "old"}
                  className="bookEntry"
                  data-fresh={age === "just now"}
                >
                  {kind === 4 ? (
                    <span className="bookStripe" aria-hidden />
                  ) : (
                    <span className="bookSymbol">
                      <G n={[0, 5, 1, 8][kind]} z={11} />
                    </span>
                  )}
                  <div className="bookCopy">
                    <div className="bookRow">
                      {kind === 4 ? (
                        <>
                          {by || "Connected"} <b>Stripe</b>
                        </>
                      ) : (
                        <>
                          <Face n={by === "Lena Hart" ? 2 : 0} z={16} />
                          <b>{by}</b>{" "}
                          {kind === 3
                            ? "generated"
                            : kind === 1
                              ? "added context"
                              : "added"}{" "}
                          {kind === 3 ? (
                            link(body, false)
                          ) : kind === 2 ? (
                            <u>{body}</u>
                          ) : null}
                        </>
                      )}{" "}
                      <small>{age}</small>
                      {space}
                      {uid != null && (
                        <button
                          aria-label="Remove entry"
                          onClick={() =>
                            edit((c) => ({
                              ...c,
                              entries: c.entries.filter((e) => e[5] !== uid),
                            }))
                          }
                        >
                          <G n={17} z={12} />
                        </button>
                      )}
                    </div>
                    {(kind === 1 || more) && (
                      <p>{withLinks(kind === 1 ? body : more)}</p>
                    )}
                  </div>
                </div>
              ))}
              {!shown.length && (
                <div className="bookEmpty">
                  {!client.entries.length && !query ? (
                    "No context yet – add the first goal or file above."
                  ) : (
                    <>
                      Nothing matches “{query}”
                      {filter
                        ? " in " + clientFilters[filter].toLowerCase()
                        : ""}
                      .{" "}
                      <button
                        className="bookBtn"
                        onClick={() => {
                          search("");
                          setFilter(0);
                        }}
                      >
                        Show everything
                      </button>
                    </>
                  )}
                </div>
              )}
            </>
          ) : tab === 1 ? (
            <>
              {client.reports.map(([title, age, body], j) => (
                <div key={title} className="bookReport">
                  <button
                    onClick={() => expand(j === open ? -1 : j)}
                    aria-expanded={open === j}
                  >
                    <span className="bookSymbol">
                      <G n={8} z={12} />
                    </span>
                    <span>
                      {title}{" "}
                      <small>
                        {age === "…" ? "Regenerating…" : "Generated " + age}
                      </small>
                    </span>
                    {space}
                    <span className="bookTurn">
                      <G n={15} z={11} />
                    </span>
                  </button>
                  <div
                    className="bookReportContent"
                    inert={open !== j}
                    aria-hidden={open !== j}
                  >
                    <div>
                      <p>{body}</p>
                      <div className="bookRow">
                        <button
                          className="bookBtn"
                          onClick={() => mention(title)}
                        >
                          <G n={24} z={11} />
                          Mention in context
                        </button>
                        <button
                          className="bookBtn"
                          disabled={age === "…"}
                          onClick={() => generate(j)}
                        >
                          <G n={16} z={10} />
                          {age === "…" ? "Regenerating…" : "Regenerate"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              {!client.reports.length && (
                <div className="bookEmpty">
                  No reports yet. Connect the books under Settings to generate
                  the first one.
                </div>
              )}
            </>
          ) : tab === 2 ? (
            client.metrics.map(([title, val, prev, delta], j) => (
              <button
                className="bookNumber"
                key={title}
                onClick={() => selectMetric(j)}
                aria-pressed={metric === j}
              >
                <span>
                  {title}
                  <small>Previous month {prev}</small>
                </span>
                {space}
                {spark(j, true)}
                <span>
                  {val}
                  {delta && (
                    <small className={delta.startsWith("+") ? "up" : "down"}>
                      {delta}
                    </small>
                  )}
                </span>
              </button>
            ))
          ) : (
            <>
              <div className="bookSetting">
                <span className="bookStripe" aria-hidden />
                <div>
                  Stripe
                  <small>
                    {client.connected
                      ? "Revenue and payouts sync every hour"
                      : "Not connected"}
                  </small>
                </div>
                {space}
                <button
                  className="bookBtn"
                  onClick={() =>
                    edit((c) => ({
                      ...c,
                      connected: !c.connected,
                      entries: [
                        [
                          4,
                          c.connected ? "Disconnected" : "Connected",
                          "just now",
                          "Stripe",
                        ],
                        ...c.entries,
                      ],
                    }))
                  }
                >
                  {client.connected ? "Disconnect" : "Connect"}
                </button>
              </div>
              {clientPreferences.map(([n, note], j) => (
                <div key={n} className="bookSetting">
                  <div>
                    {n}
                    <small>{note}</small>
                  </div>
                  {space}
                  <button
                    role="switch"
                    aria-checked={client.settings[j]}
                    aria-label={n}
                    onClick={() =>
                      edit((c) => ({
                        ...c,
                        settings: c.settings.map((x, k) => (j === k ? !x : x)),
                      }))
                    }
                  >
                    <i />
                  </button>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function Composer({
  text,
  T,
  send,
  full = false,
  screen = 77,
  replied = false,
}) {
  const [menu, M] = state(""),
    [model, S] = state("Auto"),
    [policy, P] = state("Request approval"),
    [folder, F] = state(""),
    [links, L] = state([0]),
    [rec, Vc] = state(false),
    [index, J] = state(0),
    [plan, Plan] = state(false),
    [announce, Announce] = state("");
  const ref = useRef(null),
    box = useRef(null),
    recorded = useRef(false),
    started = useRef(0),
    uid = useId(),
    popup = useRef(null),
    opener = useRef(null),
    folderButton = useRef(null),
    ticks = useClock(rec ? 1000 : 0);
  const home = [236, 237].includes(screen),
    upload = useRef(null);
  const [attachments, Attach] = state([]),
    [moved, Move] = state(false);
  const [closing, Closing] = state("");
  useEffect(() => {
    if (screen !== 15) return;
    if (menu) {
      Closing(menu);
      return;
    }
    const id = setTimeout(() => Closing(""), 300);
    return () => clearTimeout(id);
  }, [screen, menu]);
  const supportsFiles = screen === 201 || screen === 220;
  const titles = {
    Add: "Add to the chat",
    models: "Select a model",
    policy: "How should actions be approved?",
    folder: "Work in a folder",
    apps: "Apps",
  };
  const menus = {
    Add: [
      "Files and folders",
      "Attach Claude",
      full ? "Work in a folder" : "Connect apps",
      "Goal",
      "Plan mode",
      "Record a skill",
      "Draw",
      "Documents",
      "PDF",
    ],
    models: [
      "Auto",
      "Claude Fable 5.1",
      "Claude Opus 5.5",
      "Claude Sonnet 5.5",
      "Claude Haiku 5.5",
      "GPT-5",
      "GPT-5 mini",
    ],
    policy: ["Request approval", "Approve for me", "Full access"],
    folder: ["Q3 Campaign", "Brand assets", "Hiring", "Research"],
    apps: ["Gmail", "Slack", "ClickUp"],
  };
  const hints = {
    Add: [
      "",
      "",
      full ? "Choose a folder for this chat" : links.length + " connected",
      "Set a goal to keep working toward",
      plan ? "Turn off plan mode" : "Turn on plan mode",
      "",
      "Sketch a drawing",
      "Create and edit documents",
      "Read, create and verify PDFs",
    ],
    policy: [
      "Always ask before editing outside files or using the internet",
      "Only ask for potentially unsafe actions",
      "Unrestricted access to the internet and all files on your computer",
    ],
  };
  const placeholder =
    {
      15: "Ask about revenue, customers or plans…",
      77: "Start by typing...",
      96: "Ask for anything…",
      200: "Reply…",
      201: "Ask anything – it searches the web",
      202: "Ask anything or @ to add context",
      220: "Ask for anything…",
      226: "Ask anything or use / for commands…",
      227: "Ask about the connection…",
      228: "Ask about revenue, customers or plans…",
      229: "Ask about spend, models or teams…",
      230: "Ask anything or use / for commands…",
    }[screen] ||
    (home
      ? replied
        ? "Reply…"
        : "Help me brainstorm ideas for…"
      : "Start by typing...");

  const options = menus[menu] || [];
  const direct = home && (menu === "folder" || menu === "apps");
  const isList = !direct && ["folder", "models", "policy"].includes(menu);
  const selected = (m, s, j) =>
    m === "apps"
      ? links.includes(j)
      : m === "models"
        ? s === model
        : m === "folder"
          ? s === folder
          : m === "policy"
            ? s === policy
            : s === "Plan mode" && plan;
  function open(name, from) {
    if (from) opener.current = from;
    Move(false);
    J(
      name === "apps"
        ? Math.max(
            0,
            menus.apps.findIndex((s, j) => links.includes(j)),
          )
        : name === "Add" && plan
          ? 4
          : ["folder", "models", "policy"].includes(name)
            ? Math.max(
                0,
                menus[name].findIndex((s, j) => selected(name, s, j)),
              )
            : 0,
    );
    M(name);
  }
  function openFrom(e, name) {
    if (menu === name) dismiss();
    else open(name, e.currentTarget);
  }
  function dismiss(restore = true) {
    M("");
    if (restore) opener.current?.focus({ preventScroll: true });
  }
  function select(s, j) {
    if (menu === "apps")
      L((a) => (a.includes(j) ? a.filter((u) => u !== j) : [...a, j]));
    if (menu === "models") {
      S(s);
      if (screen === 15) Announce(s + " selected.");
    }
    if (menu === "policy") P(s);
    if (menu === "folder") F(s);
    if (menu === "Add") {
      if (s === "Files and folders" && supportsFiles) upload.current?.click();
      if (s === "Connect apps") {
        open("apps");
        return;
      }
      if (s === "Work in a folder" && !home) {
        open("folder", folderButton.current);
        return;
      }
      if (s === "Plan mode") {
        Plan(!plan);
        Announce(plan ? "Plan mode off." : "Plan mode on.");
      }
    }
    dismiss();
  }
  useLayoutEffect(() => {
    if (!rec && recorded.current) ref.current?.focus({ preventScroll: true });
    recorded.current = rec;
  }, [rec]);
  useEffect(() => {
    if (!menu) return;
    const outside = (e) => {
      if (
        !popup.current?.contains(e.target) &&
        !opener.current?.contains(e.target)
      )
        dismiss(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [menu]);
  useLayoutEffect(() => {
    const el = popup.current;
    if (!menu || !el) return;
    el.scrollTop = 0;
    if (!direct) el.focus({ preventScroll: true });
  }, [menu]);
  useLayoutEffect(() => {
    if (!menu) return;
    let choice = popup.current?.querySelector('[data-option="' + index + '"]');
    if (!choice) return;
    if (direct) choice.focus({ preventScroll: true });
    const el = popup.current;
    const y = choice.offsetTop,
      h = choice.offsetHeight;
    if (index === 0) el.scrollTop = 0;
    else if (y < el.scrollTop) el.scrollTop = y;
    else if (y + h > el.scrollTop + el.clientHeight)
      el.scrollTop = y + h - el.clientHeight + 4;
  }, [index, menu]);
  function key(e) {
    if (e.key === "Escape" && (menu || rec)) {
      e.stopPropagation();
      e.preventDefault();
      if (menu) dismiss();
      return;
    }
    if (!menu || e.nativeEvent.isComposing) return;
    if (e.key === "Tab") {
      dismiss();
      return;
    }
    if (
      e.target !== popup.current &&
      e.target.matches("button:not([data-option])")
    )
      return;
    if (
      [
        "ArrowUp",
        "ArrowDown",
        "ArrowLeft",
        "ArrowRight",
        "Home",
        "End",
        "Enter",
        " ",
      ].includes(e.key)
    ) {
      e.preventDefault();
      e.stopPropagation();
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") return;
      if (e.key === "Enter" || e.key === " ") {
        const j = Number(e.target.dataset.option ?? index);
        select(options[j], j);
        return;
      }
      Move(true);
      const next = index + (e.key === "ArrowUp" ? -1 : 1);
      J(
        e.key === "Home"
          ? 0
          : e.key === "End"
            ? options.length - 1
            : direct
              ? (next + options.length) % options.length
              : Math.min(options.length - 1, Math.max(0, next)),
      );
    }
  }
  const appLogo = (j) =>
    j === 0 ? (
      <Brand n={4} z={16} />
    ) : j === 1 ? (
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
        {["#28b8ec", "#2ab482", "#ecb42e", "#d52659"].map((c, k) => (
          <g key={k} fill={c} transform={"rotate(" + 90 * k + " 8 8)"}>
            <rect x="1" y="4.5" rx="1.5" width="6.6" height="3" />
            <circle cx="6.1" cy="2.4" r="1.45" />
          </g>
        ))}
      </svg>
    ) : (
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        strokeWidth="3"
        aria-hidden
      >
        <path d="M2 7L8 2L14 7" stroke="#ff487e" />
        <path d="M2 11Q8 18 14 11" stroke="#7a49fc" />
      </svg>
    );
  const icon = (m, j) =>
    m === "apps" ? (
      appLogo(j)
    ) : m === "models" ? (
      j === 0 ? (
        <G n={22} />
      ) : (
        <Brand n={j > 4 ? 10 : 0} />
      )
    ) : m === "Add" && j === 1 ? (
      <Brand n={0} />
    ) : (
      <G
        n={
          m === "folder"
            ? 1
            : m === "Add"
              ? [24, 24, 1, 22, 14, 19, 33, 14, 31][j]
              : [28, 12, 28][j]
        }
        z={17}
      />
    );
  function list(m) {
    if (screen === 236 && m !== menu) return null;
    if (screen === 15 && m !== menu && m !== closing) return null;
    const on = menu === m,
      roving = home && ["folder", "apps"].includes(m),
      asList = !roving && ["folder", "models", "policy"].includes(m);
    const activeId = uid + "-" + m;
    return (
      <V
        key={m}
        id={activeId}
        ref={on ? popup : undefined}
        role={asList ? "listbox" : "menu"}
        tabIndex={-1}
        aria-label={roving ? undefined : titles[m]}
        aria-hidden={!on}
        inert={!on}
        aria-activedescendant={
          on && !roving ? activeId + "-" + index : undefined
        }
        c={
          "draftMenu pop-" +
          m +
          (on ? " popShown" : "") +
          (roving ? " popDirect" : "")
        }
      >
        {m === "Add" && <small>Add</small>}
        {m === "apps" && !roving && <small>Apps</small>}
        {m === "policy" && (
          <R c="policyTitle">
            <small>{titles[m]}</small>
            {space}
            <B c="flat" act={() => {}}>
              Learn more
            </B>
          </R>
        )}
        {menus[m].map((s, j) => {
          const hint = hints[m]?.[j],
            checked = selected(m, s, j),
            checkbox = m === "apps" || (m === "Add" && s === "Plan mode");
          return (
            <React.Fragment key={s}>
              {m === "Add" && s === "Documents" && <small>Plugins</small>}
              <B
                role={
                  roving
                    ? "menuitemradio"
                    : asList
                      ? "option"
                      : checkbox
                        ? "menuitemcheckbox"
                        : "menuitem"
                }
                aria-checked={checkbox || roving ? checked : undefined}
                aria-selected={asList ? checked : undefined}
                data-option={j}
                id={activeId + "-" + j}
                tabIndex={-1}
                aria-label={!hint ? s : undefined}
                onMouseDown={(e) => e.preventDefault()}
                onMouseLeave={() => {
                  if (screen === 236 && on && roving) Move(null);
                }}
                onMouseMove={(e) => {
                  if (on && (e.movementX || e.movementY)) {
                    Move(true);
                    J(j);
                  }
                }}
                c={
                  "row " +
                  (on && index === j && (moved || (direct && moved !== null))
                    ? "current"
                    : "")
                }
                act={() => select(s, j)}
              >
                <span className="composerIcon" aria-hidden="true">
                  {icon(m, j)}
                </span>
                <span className="composerLabel">
                  <span>{s}</span>
                  {hint && <small> {hint}</small>}
                </span>
                {space}
                {checked &&
                  (screen === 236 && roving ? (
                    <svg
                      width="15"
                      height="15"
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                    >
                      <path
                        d="m3 8 3 3 7-7"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    <G n={12} />
                  ))}
              </B>
            </React.Fragment>
          );
        })}
      </V>
    );
  }
  function trigger(m) {
    return {
      "aria-haspopup":
        (home && ["folder", "apps"].includes(m)) || ["Add", "apps"].includes(m)
          ? "menu"
          : "listbox",
      "aria-expanded": menu === m,
      "aria-controls": uid + "-" + m,
      act: (e) => openFrom(e, m),
    };
  }
  function finish() {
    const words =
      "Draft a short update for the team about this week's progress".split(" ");
    const count = Math.floor(
      Math.max(
        0,
        performance.now() -
          started.current -
          ([226, 230].includes(screen) ? 12 : 0),
      ) / 320,
    );
    if (screen === 201)
      Announce(
        count ? "Recording added to your message." : "Recording discarded.",
      );
    if (!count) {
      Vc(false);
      return;
    }
    T(
      text +
        (text && !/\s$/.test(text) ? " " : "") +
        words.slice(0, count).join(" "),
    );
    Vc(false);
  }
  return (
    <div
      ref={box}
      onKeyDown={key}
      className={"draftArea" + (full ? " draftFull" : "")}
      data-recording={rec || undefined}
    >
      {supportsFiles && (
        <input
          type="file"
          ref={upload}
          hidden
          multiple
          onChange={(e) => {
            Attach((a) => [...a, ...Array.from(e.target.files, (f) => f.name)]);
            e.target.value = "";
          }}
        />
      )}
      {attachments.length > 0 && (
        <R c="wraps">
          {attachments.map((s, j) => (
            <B
              key={s + j}
              aria-label={"Remove " + s}
              act={() => Attach((a) => a.filter((_, k) => k !== j))}
            >
              <G n={14} />
              {s} ×
            </B>
          ))}
        </R>
      )}
      <Box c="messageBox">
        <textarea
          ref={ref}
          aria-label="Message"
          rows={2}
          placeholder={placeholder}
          value={text}
          onChange={(e) => T(e.target.value)}
          onKeyDown={(e) => {
            if (
              !menu &&
              !rec &&
              !e.nativeEvent.isComposing &&
              e.key === "Enter" &&
              !e.shiftKey
            ) {
              e.preventDefault();
              if (text.trim()) {
                send();
                Attach([]);
              }
            }
          }}
        />
        <R c="draftButtons">
          <B c="flat" aria-label="Add" {...trigger("Add")}>
            <G n={3} z={18} />
          </B>
          <B c="flat" aria-label={policy} {...trigger("policy")}>
            <G n={policy === "Approve for me" ? 12 : 28} />
            <span className="trunc">{policy}</span>
          </B>
          {space}
          {(rec || [15, 201, 226, 227, 230].includes(screen)) && (
            <R
              c="recordControls"
              inert={!rec}
              s={
                !rec
                  ? {
                      visibility: "hidden",
                      position: "absolute",
                      pointerEvents: "none",
                    }
                  : {}
              }
            >
              <Wave count={16} />
              <small>{ticks}s</small>
              <B
                aria-label="Discard recording"
                act={() => {
                  Vc(false);
                  if (screen === 15 || screen === 201)
                    Announce("Recording discarded.");
                }}
                style={
                  screen === 15
                    ? undefined
                    : [201, 226, 230].includes(screen)
                      ? { transition: "background-color 160ms ease" }
                      : { transitionDuration: "160ms" }
                }
              >
                ×
              </B>
              <B
                aria-label="Use recording"
                act={finish}
                style={
                  [201, 226, 230].includes(screen)
                    ? {
                        transition: "none",
                        background: "#161616",
                        color: "#fff",
                      }
                    : { transitionDuration: "160ms" }
                }
              >
                ✓
              </B>
            </R>
          )}
          {screen !== 220 && (
            <B
              hidden={rec}
              c="flat modelButton"
              style={{ transitionDuration: "160ms" }}
              aria-label={model}
              {...trigger("models")}
            >
              <span className="trunc">{model}</span>
              <G n={15} z={13} />
            </B>
          )}
          <B
            hidden={rec && screen !== 227}
            inert={rec && screen === 227}
            style={
              rec && screen === 227
                ? {
                    visibility: "hidden",
                    position: "absolute",
                    pointerEvents: "none",
                  }
                : undefined
            }
            c="flat"
            aria-label="Voice input"
            act={() => {
              M("");
              if (screen === 201) Announce("");
              started.current = performance.now();
              Vc(true);
            }}
          >
            <G n={19} z={17} />
          </B>
          <B
            hidden={rec}
            aria-label="Send message"
            disabled={!text.trim()}
            dark={!!text.trim()}
            act={() => {
              send();
              Attach([]);
              ref.current?.focus({ preventScroll: true });
            }}
          >
            <G n={7} z={17} />
          </B>
        </R>
      </Box>
      {full && (
        <R c="composerFoot">
          <B
            ref={folderButton}
            c="flat"
            aria-label={folder || "Work in a folder"}
            {...trigger("folder")}
          >
            <G n={1} />
            {folder || "Work in a folder"}
          </B>
          {screen === 236 && list("folder")}
          {space}
          <B c="flat" aria-label="Connect apps" {...trigger("apps")}>
            Connect apps{" "}
            {menus.apps.map((s, j) => (
              <React.Fragment key={s}>{appLogo(j)}</React.Fragment>
            ))}
          </B>
        </R>
      )}
      {Object.keys(menus)
        .filter((m) => m !== "folder" || (full && screen !== 236))
        .filter((m) => m !== "models" || screen !== 220)
        .map(list)}
      {((screen !== 236 && screen !== 96 && screen !== 15) || announce) && (
        <span
          className="draftAnnounce"
          role={screen === 15 ? undefined : "status"}
          aria-live={screen === 15 ? "polite" : undefined}
        >
          {announce}
        </span>
      )}
    </div>
  );
}
function LiveThread() {
  const [tab, T] = state(0),
    [preview, P] = state(-1),
    [msg, Q] = state(""),
    [sent, S] = state([]),
    [menu, M] = state(false),
    [reply, Rp] = state("");
  const posts = [
    "Compare three plans and prepare a draft",
    "Checking competitor pricing",
    "Found the latest price table",
    "I will update plans-copy.md",
    "Review the launch brief",
  ];
  function send() {
    if (msg.trim()) {
      S([...sent, { msg, reply }]);
      Q("");
      Rp("");
      M(false);
      T(0);
    }
  }
  return (
    <V>
      <Tabs labels="Everyone|You|Researcher|Writer" v={tab} set={T} />
      {posts.map(
        (s, j) =>
          (!tab || j % 3 === tab - 1) && (
            <V key={s} c="lineup">
              <Head
                a={["You", "Researcher", "Writer"][j % 3]}
                icon={j % 3 ? <Bot n={j} /> : <Face />}
              >
                <B c="flat" act={() => Rp(s)}>
                  Reply
                </B>
              </Head>
              {s}
              {j > 0 && j < 4 && (
                <B act={() => P(j === preview ? -1 : j)}>
                  {
                    [
                      "",
                      "Open web_search ×3",
                      "Open pricing-table.csv",
                      "Open plans-copy.md",
                    ][j]
                  }
                </B>
              )}
              {preview === j && (
                <Box c="appear">
                  <Head a="Preview">
                    <B aria-label="Close preview" act={() => P(-1)}>
                      ×
                    </B>
                  </Head>
                  {j === 1
                    ? "Search · competitor pricing"
                    : j === 2
                      ? "Product　　 Free　　 Team　　 Pro"
                      : "The essentials to get your team started."}
                </Box>
              )}
            </V>
          ),
      )}
      {sent.map(({ msg, reply }, j) => (
        <V key={j} c="soft appear">
          <small>{reply ? "Replying to " + reply : "You"}</small>
          {msg}
        </V>
      ))}
      {reply && (
        <R>
          <small>{reply}</small>
          {space}
          <B act={() => Rp("")}>×</B>
        </R>
      )}{" "}
      {menu && (
        <R
          c="wraps appear"
          role="listbox"
          aria-label="Agents"
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.stopPropagation();
              M(false);
              e.currentTarget.parentElement
                .querySelector('button[aria-label="Name an agent"]')
                ?.focus();
            } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              const all = [...e.currentTarget.querySelectorAll("button")];
              all[
                (all.indexOf(e.target) +
                  (e.key === "ArrowDown" ? 1 : -1) +
                  all.length) %
                  all.length
              ].focus();
            }
          }}
        >
          {agents.slice(0, 4).map((a, j) => (
            <B
              role="option"
              autoFocus={j === 0 && !msg.endsWith("@")}
              aria-selected={false}
              key={a}
              act={() => {
                Q(msg + "@" + a + " ");
                M(false);
              }}
            >
              {a}
            </B>
          ))}
        </R>
      )}
      <R>
        <input
          className="grow"
          aria-label="Message the agents"
          placeholder="Message the agents"
          value={msg}
          onChange={(e) => {
            Q(e.target.value);
            M(e.target.value.endsWith("@"));
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") send();
          }}
        />
        <B
          aria-label="Name an agent"
          aria-haspopup="listbox"
          aria-expanded={menu}
          act={() => M(!menu)}
        >
          @
        </B>
        <B aria-label="Send" disabled={!msg.trim()} act={send}>
          ↑
        </B>
      </R>
    </V>
  );
}
const commentSeeds = [
  [
    "Mara Lindqvist",
    "2min ago",
    "Rename every “customers” to “members” on the pricing page.",
    "edit",
  ],
  [
    "Jonas Weber",
    "5min ago",
    "Should we mention the launch discount in the hero too?",
    "question",
  ],
  [
    "Lena Hart",
    "11min ago",
    "The new illustrations look great on mobile.",
    "note",
  ],
  [
    "Theo Brandt",
    "18min ago",
    "Shorten every FAQ answer to two sentences.",
    "edit",
  ],
  ["Sofia Marin", "26min ago", "Can we ship this before Friday?", "question"],
];
function ReviewComments() {
  const [tab, T] = state(0),
    [sort, S] = state(false),
    [menu, M] = state(false),
    [msg, Q] = state("");
  const [notes, L] = state(() =>
    commentSeeds.map(([author, age, text, kind], id) => ({
      author,
      age,
      text,
      kind,
      id,
      done: false,
      edit: 0,
    })),
  );
  const panel = useRef(null),
    scroll = useRef(null),
    order = useRef(null),
    seq = useRef(5),
    pending = useRef(new Map());
  const clock = useClock(60000);
  const [height, size] = state(260);
  useLayoutEffect(() => {
    const body = scroll.current.firstElementChild;
    const measure = () => size(Math.min(260, body.offsetHeight));
    const watch = new ResizeObserver(measure);
    watch.observe(body);
    measure();
    return () => watch.disconnect();
  }, []);
  useEffect(() => () => pending.current.forEach(clearTimeout), []);
  useEffect(() => {
    if (!menu) return;
    const dismiss = (e) => {
      if (!order.current?.contains(e.target)) M(false);
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [menu]);
  function moveTop() {
    scroll.current.scrollTop = 0;
  }
  function update(id, fn) {
    L((old) => old.map((n) => (n.id === id ? { ...n, ...fn(n) } : n)));
  }
  function run(n) {
    if (n.edit) return;
    update(n.id, () => ({ edit: 1 }));
    pending.current.set(
      n.id,
      setTimeout(() => {
        update(n.id, () => ({ edit: 2 }));
        pending.current.delete(n.id);
      }, 1100),
    );
  }
  function send() {
    const raw = msg.trim();
    if (!raw) return;
    const task = raw.match(/^\/edit\b\s*(.+)$/i);
    const note = {
      id: seq.current++,
      author: "Noah Keller",
      age: "just now",
      created: clock,
      text: task ? task[1] : raw,
      kind: task ? "edit" : raw.endsWith("?") ? "question" : "note",
      done: false,
      edit: 0,
    };
    L((l) => [note, ...l]);
    Q("");
    T(0);
    S(false);
    moveTop();
  }
  const edits = notes.filter(
    (n) => !n.done && n.kind === "edit" && n.edit !== 2,
  ).length;
  const visible = (sort ? [...notes].reverse() : notes).filter(
    (n) => !tab || n.kind === (tab === 1 ? "question" : "edit"),
  );
  return (
    <div className="commentStage">
      <div
        className="commentPanel"
        ref={panel}
        onKeyDown={(e) => {
          if (e.key === "Escape") e.stopPropagation();
        }}
      >
        <div className="commentBar">
          <b>Comments</b>
          <button aria-label="Close comments">
            <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden>
              <path
                d="M4 4l8 8m0-8-8 8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.25"
              />
            </svg>
          </button>
        </div>
        <div className="commentControls">
          <div role="tablist" aria-label="Comment filters">
            {["All", "Questions", "Edits"].map((s, j) => (
              <button
                key={s}
                role="tab"
                aria-selected={tab === j}
                onClick={() => {
                  T(j);
                  moveTop();
                }}
              >
                {s}
                {j === 2 && edits > 0 && (
                  <>
                    {" "}
                    <span>{edits}</span>
                  </>
                )}
              </button>
            ))}
          </div>
          <div ref={order}>
            <button
              aria-label="Sort comments"
              aria-haspopup="menu"
              aria-expanded={menu}
              onClick={() => M(!menu)}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
                <path
                  d="M2 4h12M4 7.5h8M6 11h4"
                  fill="none"
                  stroke="currentColor"
                />
              </svg>
            </button>
            {menu && (
              <div className="commentOrder" role="menu">
                {["Newest first", "Oldest first"].map((s, j) => (
                  <button
                    role="menuitemradio"
                    aria-checked={sort === !!j}
                    key={s}
                    onClick={() => {
                      S(!!j);
                      M(false);
                      moveTop();
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="commentScroll" ref={scroll} style={{ height }}>
          <div>
            {visible.map((n) => (
              <div
                key={n.id}
                className={"commentItem" + (n.done ? " resolved" : "")}
              >
                <div className="commentPerson">
                  <Face n={n.id} z={20} />
                  <b>{n.author}</b>
                  <time>
                    {n.age === "just now"
                      ? clock === n.created
                        ? "just now"
                        : clock - n.created + "min ago"
                      : parseInt(n.age) + clock + "min ago"}
                  </time>
                  <button
                    className="commentCheck"
                    title={n.done ? "Reopen" : "Resolve"}
                    aria-label={n.done ? "Reopen comment" : "Resolve comment"}
                    aria-pressed={n.done}
                    onClick={() => update(n.id, (a) => ({ done: !a.done }))}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      aria-hidden
                    >
                      <circle cx="8" cy="8" r="6" />
                      <path d="m5.4 8 1.8 1.8 3.5-3.6" />
                    </svg>
                  </button>
                </div>
                <div className="commentCopy">
                  {n.kind === "edit" && <span>/Edit </span>}
                  {n.text}
                </div>
                {n.kind === "edit" && !n.done && (
                  <div className="commentAction">
                    {n.edit === 2 ? (
                      <>
                        <span role="status">Edit applied</span>
                        <button
                          onClick={() => update(n.id, () => ({ edit: 0 }))}
                        >
                          Undo
                        </button>
                      </>
                    ) : (
                      <button
                        className="runTask"
                        disabled={n.edit === 1}
                        onClick={() => run(n)}
                      >
                        {n.edit === 1 ? "Running…" : "Run edit"}
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="commentEntry">
          <Face n={5} z={20} />
          <input
            aria-label="Add a comment"
            placeholder="Add a comment or /edit…"
            value={msg}
            onChange={(e) => Q(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                e.preventDefault();
                send();
              }
            }}
          />
          <button
            aria-label="Send comment"
            disabled={!msg.trim()}
            onClick={send}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.45"
              aria-hidden
            >
              <path d="M8 13V3m-5 5 5-5 5 5" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

function ModelPick() {
  const [open, O] = state(false),
    [v, S] = state(1),
    [opts, P] = state([true, false]);
  const names = ["Opus 4.6", "Sonnet 4.5", "Haiku 4.5", "Auto"];
  return (
    <V
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          e.stopPropagation();
          O(false);
        }
      }}
    >
      <B
        aria-expanded={open}
        aria-label={"Model: " + names[v]}
        act={() => O(!open)}
      >
        <Brand n={0} />
        {names[v]} ⌄
      </B>
      {open && (
        <Box c="appear" role="menu">
          <small>Model</small>
          {names.map((s, j) => (
            <B
              key={s}
              c="row"
              act={() => {
                S(j);
                O(false);
              }}
            >
              <V s={{ gap: 1 }}>
                <b>{s}</b>
                <small>
                  {
                    [
                      "Hardest problems",
                      "Everyday work",
                      "Quick and light",
                      "Picks per message",
                    ][j]
                  }
                </small>
              </V>
              {space}
              {v === j ? "✓" : ""}
            </B>
          ))}
          {["Extended thinking", "Web search"].map((s, j) => (
            <Head key={s} a={s}>
              <Switch
                aria-label={s}
                checked={opts[j]}
                onChange={() => P(opts.map((v, k) => (k === j ? !v : v)))}
              />
            </Head>
          ))}
        </Box>
      )}
    </V>
  );
}

function ConnectionDemo() {
  const [width, resize] = state(342),
    [run, test] = state(0),
    [stage, setStage] = state(-1),
    [attempt, restart] = state(0),
    [fixed, fix] = state(false),
    [declined, decline] = state(false);
  const [pending, prompt] = state(""),
    [log, append] = state([]),
    [saved, save] = state(false),
    [copy, type] = state(""),
    [message, write] = state(""),
    [sent, confirm] = state(false);
  const feed = useRef(null),
    timer = useRef(null),
    sequence = useRef(0);
  const org = "org-Nw7cKp4R",
    old = "org-8FqLx2mT";
  const running = stage >= 0 && stage < 10,
    passed = stage >= 10 && run === 2 && sequence.current === 2;
  const checks = [
    ["Reached the server", "200 OK from api.openai.com", "142ms"],
    ["API key is active", "Project key, created Oct 2", "96ms"],
    [
      "Key and organization match",
      run === 2
        ? "Northwind · " + org
        : "The key is in Northwind, the field says " + old,
      "88ms",
    ],
    [
      "The model answers",
      run === 2
        ? "gpt-5.1 answered a test call · 9 tokens"
        : "Skipped – needs the organization check",
      run === 2 ? "1.2s" : "",
    ],
    ["Usage left", "$412 of $500 left this month", "64ms"],
  ];
  const results = checks.map((_, j) =>
    stage < j * 2
      ? "wait"
      : stage === j * 2
        ? "busy"
        : run !== 2 && j === 2
          ? "failed"
          : run !== 2 && j === 3
            ? "skip"
            : "ok",
  );
  const errorText =
    "Found it: the Organization field still says " +
    old +
    ", the workspace you left on Nov 12. The key belongs to Northwind (" +
    org +
    "). OpenAI turns down every call where the two don't match – that's the 401.";
  const passText =
    "All 5 checks pass – a test call to gpt-5.1 answered in 1.2s.";
  function add(...lines) {
    append((list) => list.concat(lines));
  }
  function stream(line, next) {
    clearInterval(timer.current);
    const parts = line.split(" "),
      interval = 26;
    const delay =
      next === "fix" || next === "save"
        ? 0
        : next === "defer" || next === "hold"
          ? 300
          : 400;
    let count = -Math.floor(delay / interval);
    type("");
    timer.current = setInterval(() => {
      count++;
      if (count < 1) return;
      if (count >= parts.length) {
        clearInterval(timer.current);
        type("");
        add(line);
        prompt(next);
      } else type(parts.slice(0, count).join(" "));
    }, interval);
  }
  function start(good = fixed, automatic = false) {
    if (!automatic && results.includes("busy")) return;
    setStage(0);
    test(good ? 2 : 1);
    restart((n) => n + 1);
  }
  useEffect(() => {
    if (attempt) return;
    const t = setTimeout(() => start(false, true), 1350);
    return () => clearTimeout(t);
  }, [attempt]);
  useEffect(() => {
    if (!attempt) return;
    const scheduled = [];
    for (let k = 0; k < 5; k++) {
      if (k) scheduled.push(setTimeout(() => setStage(k * 2), 620 * k));
      scheduled.push(setTimeout(() => setStage(k * 2 + 1), 620 * k + 550));
    }
    scheduled.push(
      setTimeout(() => {
        setStage(10);
        if (
          !sequence.current ||
          (run === 2 && sequence.current === 1 && fixed)
        ) {
          sequence.current = run;
          stream(run === 2 ? passText : errorText, run === 2 ? "save" : "fix");
        }
      }, 3210),
    );
    return () => scheduled.forEach(clearTimeout);
  }, [attempt]);
  useEffect(() => () => clearInterval(timer.current), []);
  useLayoutEffect(() => {
    if (feed.current) feed.current.scrollTop = feed.current.scrollHeight;
  }, [log, copy, pending]);
  function choose(action) {
    prompt("");
    if (action === "Not now") {
      decline(true);
      add({ tag: action });
      stream(
        "Okay – nothing changed. The connection keeps failing until the organization matches the key.",
        "defer",
      );
    } else if (action === "Apply and test" || action === "Apply the fix") {
      fix(true);
      add(declined ? { tag: action } : { tag: "Applied – testing again" });
      if (declined) stream("Applying it and testing again.", "");
      clearTimeout(delayed.current);
      delayed.current = setTimeout(() => start(true, true), 510);
    } else if (action === "Not yet") {
      add({ tag: action });
      stream(
        "Okay – it stays unsaved for now. Save it here or from the chat whenever you're ready.",
        "hold",
      );
    } else if (action === "Save the connection") {
      save(true);
      add({ tag: action });
      stream("Saved – it's live for the next run.", "");
    } else if (action === "Save connection") {
      save(true);
      add({ tag: "Saved" });
      stream(
        "Saved. Write post uses it from its next run – the 3 posts that failed since Monday can run again now.",
        "after",
      );
    } else {
      add({ tag: action });
      stream(
        action.startsWith("Re-run")
          ? "Started – the 3 posts run again now. I'll tell you if one fails."
          : "Slack is fine – all 4 checks pass, the last message went out 12 minutes ago.",
        "",
      );
    }
  }
  const delayed = useRef(null);
  useEffect(() => () => clearTimeout(delayed.current), []);
  const buttons = {
    fix: ["Apply and test", "Not now"],
    defer: ["Apply the fix"],
    save: ["Save connection", "Not yet"],
    hold: ["Save the connection"],
    after: ["Re-run the 3 failed posts", "Test the Slack connection"],
  };
  const send = () => {
    if (!message.trim()) return;
    const value = message.trim();
    const apply = /\b(fix|apply)\b/i.test(value);
    add({ mine: value });
    write("");
    confirm(true);
    const phrase = apply
      ? "Applying it and testing again."
      : "Testing it again.";
    if (copy || pending) {
      add(phrase);
    } else stream(phrase, "");
    if (apply) fix(true);
    if (running && apply) {
      test(2);
    } else if (!running) {
      clearTimeout(delayed.current);
      delayed.current = setTimeout(() => start(apply || fixed, true), 510);
    }
  };
  return (
    <div className="connectCanvas">
      <div className="connectChat" style={{ width }}>
        <div className="connectTop">
          <Bot z={22} /> Assistant
          <span style={{ flex: 1 }} />
          <button aria-label="History">
            <G n={16} z={13} />
          </button>
          <button aria-label="New chat">
            <G n={3} z={13} />
          </button>
        </div>
        <div ref={feed} className="connectThread">
          <div className="connectMine">
            Write post fails with a 401 since Monday – can you fix the OpenAI
            connection?
          </div>
          <p>
            I'll test the connection step by step – nothing changes until you
            say so.
          </p>
          {log.map((m, j) =>
            m.tag ? (
              <div key={j} className="connectTag">
                {m.tag}
              </div>
            ) : m.mine ? (
              <div className="connectMine" key={j}>
                {m.mine}
              </div>
            ) : (
              <p key={j}>{m}</p>
            ),
          )}
          {copy && <p>{copy}</p>}
          {pending && (
            <div className={"connectDecide " + pending}>
              {pending === "fix" && (
                <>
                  <b>Use {org} and test again?</b>
                  <small>
                    Nothing is saved until every check passes and you say so
                  </small>
                </>
              )}
              {pending === "save" && (
                <>
                  <b>Save the connection?</b>
                  <small>
                    Write post and 2 other workflows use it from their next run
                  </small>
                </>
              )}
              {buttons[pending].map((label, j) => (
                <button
                  className={
                    !j && ["fix", "save"].includes(pending) ? "primary" : ""
                  }
                  key={label}
                  disabled={running}
                  onClick={() => choose(label)}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="tightcomposer">
          <Composer
            text={message}
            T={write}
            screen={227}
            send={send}
            replied={sent}
          />
        </div>
        <ResizeHandle
          label="the chat"
          size={width}
          set={resize}
          lo={269}
          hi={503}
          home={342}
        />
      </div>
      <div className="connectWork">
        <div className="connectSheet">
          <div className="connectTop">
            <span className="connectLogo">
              <Brand n={0} />
            </span>
            <div>
              OpenAI<small>API key · used by 3 workflows</small>
            </div>
            <span
              className={
                "connectBadge " +
                (saved ? "ok" : passed ? "blue" : running ? "busy" : "failed")
              }
            >
              {running
                ? "Testing…"
                : saved
                  ? "Connected"
                  : passed
                    ? "Works – not saved"
                    : "Couldn't connect"}
            </span>
          </div>
          <small>Settings</small>
          <div className="connectSpecs">
            {[
              ["API key", "sk-proj-••••••••••••3fQa"],
              [
                "Organization",
                !fixed ? (
                  old
                ) : saved ? (
                  org
                ) : (
                  <>
                    <del>{old}</del> <ins>{org}</ins>
                  </>
                ),
              ],
              ["Base URL", "https://api.openai.com/v1"],
            ].map(([label, value], j) => (
              <div key={j}>
                <G n={[4, 8, 24][j]} z={13} />
                <span>{label}</span>
                <code>{value}</code>
              </div>
            ))}
          </div>
          <small>
            Checks
            <span>
              {stage < 0
                ? "Not tested yet"
                : results.includes("busy")
                  ? "Testing…"
                  : results.filter((r) => r === "ok").length + " of 5 passed"}
            </span>
          </small>
          <div className="connectChecks">
            {checks.map(([label, detail, ms], j) => {
              const status = results[j];
              return (
                <div key={j} className={status}>
                  <i />
                  <div>
                    {label}
                    <small>
                      {status === "busy"
                        ? "Checking…"
                        : status === "wait"
                          ? "Not run yet"
                          : detail}
                    </small>
                  </div>
                  {!["wait", "busy"].includes(status) && <small>{ms}</small>}
                </div>
              );
            })}
          </div>
          <button
            className="connectTest"
            disabled={results.includes("busy")}
            onClick={() => start()}
          >
            <G n={16} z={12} />
            Test connection
          </button>
        </div>
      </div>
    </div>
  );
}

import React, {
  useState as state,
  useEffect,
  useLayoutEffect,
  useRef,
  useMemo,
  useId,
} from "react";
import records from "./catalog.json";
import { icons, countries } from "./assets";
import { portrait, toast } from "./data";
import { Avatar } from "./affectui-source/components/avatar-clean";
import { Badge } from "./affectui-source/components/badge-clean";
import { Switch } from "./affectui-source/components/switch-clean";
import { ThinkingLoader } from "./affectui-source/components/thinking-loader-clean";
import { NumberTicker } from "./affectui-source/motion/number-ticker";
import { Button } from "./affectui-source/components/button-clean";
import { Button as Raised } from "./affectui-source/components/button";
import { CodeBlock } from "./affectui-source/components/code-block-clean";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Search01Icon,
  Folder01Icon,
  Home01Icon,
  Add01Icon,
  Settings01Icon,
  Message01Icon,
  Calendar01Icon,
  ArrowUp01Icon,
  ChartLineData01Icon,
  Mail01Icon,
  Menu01Icon,
  MoreHorizontalIcon,
  Tick02Icon,
  UserGroupIcon,
  File01Icon,
  ArrowDown01Icon,
  RefreshIcon,
  Cancel01Icon,
  FilterHorizontalIcon,
  Mic01Icon,
  Copy01Icon,
  ArrowRight01Icon,
  DashboardSquare01Icon,
  Clock01Icon,
  Link01Icon,
  ArrowLeft01Icon,
  PauseIcon,
  PlayIcon,
  Shield01Icon,
  Database01Icon,
  Notification01Icon,
  Invoice01Icon,
  Delete02Icon,
  Edit01Icon,
  ArrowRight02Icon,
} from "@hugeicons/core-free-icons";
const glyphs = [
  Search01Icon,
  Folder01Icon,
  Home01Icon,
  Add01Icon,
  Settings01Icon,
  Message01Icon,
  Calendar01Icon,
  ArrowUp01Icon,
  ChartLineData01Icon,
  Mail01Icon,
  Menu01Icon,
  MoreHorizontalIcon,
  Tick02Icon,
  UserGroupIcon,
  File01Icon,
  ArrowDown01Icon,
  RefreshIcon,
  Cancel01Icon,
  FilterHorizontalIcon,
  Mic01Icon,
  Copy01Icon,
  ArrowRight01Icon,
  DashboardSquare01Icon,
  Clock01Icon,
  Link01Icon,
  ArrowLeft01Icon,
  PauseIcon,
  PlayIcon,
  Shield01Icon,
  Database01Icon,
  Notification01Icon,
  Invoice01Icon,
  Delete02Icon,
  Edit01Icon,
  ArrowRight02Icon,
];
const col = [
  "#3885ff",
  "#a784fa",
  "#ff719f",
  "#17bb99",
  "#ffa347",
  "#47c5e8",
  "#ed7963",
  "#7f8ea6",
];
const ink = "var(--ink)",
  muted = "var(--muted)",
  line = "var(--line)",
  paper = "var(--card)";
const rnd = (n) => Math.abs(Math.sin(n * 23.43 + 2.7) * 294.7) % 1;
const series = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
const split = (s) => (s ? s.split("|") : []);
const map = (str, fn) => split(str).map(fn);
const by = (k) => records.findIndex((t) => t.key === k);
const title = (i) => records[i].title.split(" / ").at(-1);
const ppls = split(
  "Lena Hartmann|Jonas Weber|Maya Chen|Theo Klein|Noah Patel|Aria Lee",
);
const agents = split(
  "Orchestrator|Researcher|Coder|Reviewer|Analyst|Writer|Designer|Planner|Scout",
);
const jobs = split(
  "Launch the new pricing page|Compare five competitors|Build the page|Review the changes|Analyze pricing trends|Write the first draft|Update the hero section|Outline the release|Check accessibility",
);
const appNames = icons.map((i) => i[0]);
function G({ n = 0, z = 16 }) {
  return <HugeiconsIcon icon={glyphs[n]} size={z} strokeWidth={1.65} />;
}
function Brand({ n = 0, z = 18 }) {
  const [label, d, c] = icons[n % icons.length];
  return (
    <svg
      role="img"
      aria-label={label}
      width={z}
      height={z}
      viewBox="0 0 24 24"
      fill={c === "-" ? "currentColor" : "#" + c}
    >
      <path d={d} />
    </svg>
  );
}
function Bot({ n = 0, z = 24 }) {
  return (
    <Avatar
      size={z}
      seed={"agent" + n}
      name={agents[n % 9]}
      kind="agent"
      shape="square"
    />
  );
}
function Face({ n = 0, z = 24 }) {
  return <Avatar size={z} src={portrait(n % 3)} name={ppls[n % 6]} />;
}
function Tag({ n = 0, children = null }) {
  return (
    <Badge
      tone={
        ["info", "success", "warning", "danger", "neutral", "purple"][n % 6]
      }
      size="sm"
      live={n === 0}
    >
      {children ||
        ["Running", "Done", "Needs you", "Failed", "Queued", "In review"][
          n % 6
        ]}
    </Badge>
  );
}
function R({ children, c = "", s = {}, ...props }) {
  return (
    <div className={"xr " + c} style={s} {...props}>
      {children}
    </div>
  );
}
function V({ children, c = "", s = {}, ...props }) {
  return (
    <div className={"xv " + c} style={s} {...props}>
      {children}
    </div>
  );
}
function Grid({ n = 2, children, s = {}, ...props }) {
  return (
    <div
      style={{
        display: "grid",
        gap: 12,
        gridTemplateColumns: "repeat(" + n + ", minmax(0,1fr))",
        ...s,
      }}
      {...props}
    >
      {children}
    </div>
  );
}
function Box({ children, c = "", s = {}, ...props }) {
  return (
    <V s={s} c={"xb " + c} {...props}>
      {children}
    </V>
  );
}
function B({
  children,
  act = () => toast("데모에 적용했습니다"),
  dark = false,
  c = "",
  ...props
}) {
  const timings = React.useContext(DurationScope);
  const label = (props["aria-label"] || props.title || controlLabel(children))
    .trim()
    .toLowerCase();
  const ms =
    timings[label] ??
    timings[label + " ⌄"] ??
    timings[label.replace(/\s*⌄$/, " ⌄")];
  if (typeof ms === "number")
    props.style = { ...props.style, "--in": ms + "ms", "--out": ms + "ms" };
  return (
    <button
      className={"xbtn " + (dark ? "solid " : "") + c}
      type="button"
      onClick={act}
      {...props}
    >
      {children}
    </button>
  );
}
const space = <span style={{ flex: 1 }} />;
const tabGroups = new Set([
  "Context|Reports|Financials|Settings",
  "Invoice|Credit note",
  "All|Questions|Edits",
  "Usage|Overview|Workflow Builder|Run Detail|Kanban Board",
  "All|Connected|Available",
  "All|Writing|Research|Engineering|Data|Documents",
  "All agents|Working|Idle|Paused",
  "All tasks|Needs you|Running|Done",
  "All|Shared|Private",
  "Members|Teams|Usage & limits",
  "Researcher|Coder|Writer|Analyst",
]);
const pressGroups = new Set([
  "Select|Comment",
  "Stack|Cycle",
  "Changes|Full context",
  "Everyone|You|Researcher|Writer",
  "Review|Follow up|Resolve",
  "Any|First|All",
  "All|Notes|Reports",
]);
function Tabs({
  labels,
  v,
  set,
  kind = tabGroups.has(labels)
    ? "tab"
    : pressGroups.has(labels)
      ? "button"
      : "radio",
}) {
  const values = split(labels),
    tab = kind === "tab",
    radio = kind === "radio" || kind === "menuitemradio";
  function navigate(e, j) {
    const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
    const step = {
      ArrowUp: -1,
      ArrowLeft: rtl ? 1 : -1,
      ArrowDown: 1,
      ArrowRight: rtl ? -1 : 1,
    }[e.key];
    if (!step && e.key !== "Home" && e.key !== "End") return;
    e.stopPropagation();
    e.preventDefault();
    const next =
      e.key === "Home"
        ? 0
        : e.key === "End"
          ? values.length - 1
          : (j + values.length + step) % values.length;
    const target = e.currentTarget.parentElement.children[next];
    target?.focus({ preventScroll: true });
    if (next !== v && kind !== "menuitemradio") set(next);
  }
  return (
    <R
      c="xtabs"
      role={tab ? "tablist" : radio ? "radiogroup" : "group"}
      aria-label={values.join(", ")}
    >
      {values.map((a, j) => (
        <B
          key={j}
          aria-label={
            labels === "All|Questions|Edits" && j === 2 ? "Edits 2" : undefined
          }
          role={kind}
          autoFocus={kind === "menuitemradio" && j === v}
          tabIndex={
            labels === "All|Questions|Edits"
              ? 0
              : tab || radio
                ? j === v || (j === 0 && !(v >= 0 && v < values.length))
                  ? 0
                  : -1
                : 0
          }
          aria-checked={radio ? v === j : undefined}
          aria-selected={tab ? v === j : undefined}
          aria-pressed={kind === "button" ? v === j : undefined}
          onKeyDown={(e) => navigate(e, j)}
          c={v === j ? "sel" : ""}
          act={() => set(j)}
        >
          {a}
        </B>
      ))}
    </R>
  );
}

function Bar({ v, n = 0, h = 6 }) {
  return (
    <div
      style={{
        borderRadius: 6,
        height: h,
        background: "var(--hover)",
        overflow: "hidden",
        width: "100%",
      }}
    >
      <div
        style={{
          height: "100%",
          width: Math.min(v, 100) + "%",
          background: col[n % 8],
          borderRadius: 6,
          transition: "width var(--progress,550ms) cubic-bezier(.2,.75,.2,1)",
        }}
      />
    </div>
  );
}
function Head({ a, b = "", icon = null, children }) {
  return (
    <R>
      {icon}
      <V s={{ gap: 3, minWidth: 0 }}>
        <b>{a}</b>
        {b && <small>{b}</small>}
      </V>
      {space}
      {children}
    </R>
  );
}
function useClock(ms = 2000) {
  const [t, set] = state(0);
  useEffect(() => {
    if (!ms) return;
    const h = setInterval(() => set((v) => v + 1), ms);
    return () => clearInterval(h);
  }, [ms]);
  return t;
}
function Wave({ count = 65, active = true }) {
  return (
    <R c="xwave">
      {series(count, (i) => (
        <i
          key={i}
          style={{
            height: 12 + 80 * rnd(i) * Math.sin((i / count) * 3.14) + "%",
            animationDelay: -i * 0.14 + "s",
            animationPlayState: active ? "running" : "paused",
          }}
        />
      ))}
    </R>
  );
}
function World({ metric = false }) {
  const [r, set] = state(2),
    [hover, h] = state("");
  const id = "world" + useId().replace(/[^a-z0-9]/gi, "");
  return (
    <V>
      <R>
        <select value={r} onChange={(e) => set(+e.target.value)}>
          {map(
            "North America|South America|Europe|Africa|Asia|Oceania",
            (v, i) => (
              <option key={v} value={i}>
                {v}
              </option>
            ),
          )}
        </select>
        {space}
        <small>{hover}</small>
      </R>
      <svg viewBox="0 0 720 294" width="100%">
        <defs>
          <linearGradient id={id}>
            <stop stopColor="#8dc9ff" />
            <stop offset=".5" stopColor="#ffbdda" />
            <stop offset="1" stopColor="#d4c8ff" />
            <animateTransform
              attributeName="gradientTransform"
              type="rotate"
              from="0 .5 .5"
              to="360 .5 .5"
              dur="14s"
              repeatCount="indefinite"
            />
          </linearGradient>
        </defs>
        {countries.map(([name, region, d], i) => (
          <path
            key={i}
            d={d}
            stroke={metric ? paper : region === r ? "url(#" + id + ")" : line}
            strokeWidth={region === r ? 1.1 : 0.5}
            fill={
              hover === name
                ? "#82adff"
                : metric
                  ? "rgba(72,128,240," +
                    (rnd(i) > 0.72 ? rnd(i) * 0.74 : 0.08) +
                    ")"
                  : region === r
                    ? paper
                    : "var(--hover)"
            }
            onMouseEnter={() => h(name)}
            onMouseLeave={() => h("")}
            onClick={() => set(region)}
            style={{ cursor: "pointer", transition: "fill .45s" }}
          />
        ))}
      </svg>
    </V>
  );
}
function useSizeMotion(inner, index, live) {
  useLayoutEffect(() => {
    if (
      !live ||
      ![32, 37, 38, 40, 48, 59, 63, 66, 67, 77, 83, 96, 113, 135, 191].includes(
        index,
      ) ||
      matchMedia("(prefers-reduced-motion:reduce)").matches
    )
      return;
    const root = inner.current;
    let prev = 0,
      task = null;
    const obs = new ResizeObserver(() => {
      let h = root.offsetHeight;
      if (prev && Math.abs(prev - h) > 10) {
        task?.cancel();
        task = root.animate(
          [
            {
              clipPath:
                "inset(0 0 " + Math.max(0, h - prev) + "px 0 round 14px)",
              opacity: 0.78,
            },
            { clipPath: "inset(0 0 0 0 round 0)", opacity: 1 },
          ],
          {
            duration:
              { 63: 220, 66: 520, 191: 420 }[index] ||
              parseInt(getComputedStyle(root).getPropertyValue("--swap")),
            easing: "cubic-bezier(.2,.75,.2,1)",
          },
        );
      }
      prev = h;
    });
    obs.observe(root);
    return () => {
      obs.disconnect();
      task?.cancel();
    };
  }, [inner, index, live]);
}
function Frame({ index, clean, big }) {
  const rec = records[index],
    screen = rec.cat === "screens",
    block = rec.cat === "blocks",
    art = index >= 176 && index <= 196,
    el = useRef(null),
    inner = useRef(null);
  const base = [
    0, 2, 3, 5, 6, 7, 8, 15, 18, 38, 41, 42, 44, 52, 53, 54, 60, 68, 77, 79, 82,
    96, 116, 121, 123, 150, 151, 163, 167,
  ].includes(index)
    ? 894
    : screen
      ? 1300
      : block
        ? 1040
        : art
          ? 620
          : [
                19, 27, 31, 48, 51, 52, 53, 54, 64, 74, 79, 85, 89, 90, 95, 101,
                102, 106, 107, 109, 117, 119, 123, 128, 136, 140, 143, 146, 153,
                156, 161, 164, 166, 169,
              ].includes(index)
            ? 800
            : [
                  26, 32, 44, 45, 55, 57, 58, 59, 69, 78, 80, 82, 88, 91, 124,
                  133, 135, 138, 155, 158, 172, 175,
                ].includes(index)
              ? 450
              : wideIds.includes(index)
                ? 800
                : compactIds.includes(index)
                  ? 450
                  : 580;
  const [zoom, z] = state(0),
    [height, size] = state(0),
    [live, toggle] = state(big);
  useSizeMotion(inner, index, live);
  useLayoutEffect(() => {
    const ro = new ResizeObserver(() => {
      const x = el.current?.clientWidth;
      if (!x) return;
      const content = inner.current?.offsetHeight || 0;
      const ratio =
        screen || art || big
          ? 1
          : block
            ? 0.96
            : [37, 145].includes(index)
              ? 0.87
              : base === 450
                ? 0.53
                : base === 800
                  ? 0.81
                  : 0.72;
      const scale = Math.min(
        (x * ratio) / base,
        big ? (art ? 1.4 : 1) : 1,
        big || art || screen || !content
          ? 10
          : (block ? 586 : Math.min(370, x * 0.54)) / content,
      );
      z(scale);
      if (inner.current && live) size(Math.ceil(content * scale));
    });
    ro.observe(el.current);
    ro.observe(inner.current);
    const io = new IntersectionObserver(
      ([e]) => toggle(big || e.isIntersecting),
      { rootMargin: "160px" },
    );
    io.observe(el.current);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, [base, live]);
  return (
    <div
      className={
        "xouter " +
        (screen ? "xscreen" : art ? "xart" : block ? "xblock" : "xcomp") +
        (big ? " xbig" : "")
      }
      ref={el}
      style={{ height: height || Math.round((zoom || 0.5) * base * 0.62) }}
    >
      <div
        className={"xu " + (clean || !rec.dual ? "" : "xclassic")}
        style={{
          width: base,
          transform: "scale(" + (zoom || 0.6) + ")",
          visibility: zoom ? "visible" : "hidden",
        }}
        ref={inner}
        data-motion={index}
      >
        {live ? (
          <DurationScope.Provider value={hoverDurationByDemo[index] || {}}>
            <Preview i={index} clean={clean} />
          </DurationScope.Provider>
        ) : null}
      </div>
    </div>
  );
}
const wideIds = [
  86, 20, 21, 22, 23, 24, 25, 29, 30, 31, 33, 35, 39, 41, 42, 43, 46, 47, 49,
  50, 51, 52, 53, 54, 61, 63, 64, 72, 73, 74, 75, 76, 83, 85, 87, 90, 92, 93,
  94, 95, 97, 98, 99, 100, 101, 102, 103, 106, 107, 110, 112, 114, 115, 119,
  123, 125, 131, 136, 137, 141, 147, 148, 153, 156, 159, 161, 164, 166, 169,
  170, 174,
];
const compactIds = [
  32, 34, 36, 37, 38, 44, 56, 57, 58, 59, 66, 69, 80, 84, 105, 117, 118, 129,
  138, 152, 157, 162, 175,
];
export function Preview({ i, clean = true }) {
  if (i === 123) return <MemoryMap />;
  if (i === 41) return <DevLoop />;
  if (i === 54) return <AtlasMachine />;
  if (i === 42) return <Mailroom />;
  if (i === 52) return <TicketRouter />;
  if (i === 53) return <SequenceTimeline />;
  if (i === 38) return <Issues />;
  if (i === 44) return <Monitor />;
  if (i === 96) return <Decisions />;
  if (i === 67) return <ApprovalGates />;
  if (i === 68) return <Autonomy />;
  if (i === 116) return <Edits />;
  if (i === 173) return <VoiceControl />;
  if (i === 82) return <ReviewComments />;
  if (i === 129) return <ModelPick />;
  if (i === 79) return <LiveSession solo />;
  if ([32, 34, 36, 56, 57, 58, 105, 138].includes(i))
    return <Disclosure i={i} />;
  if (i === 37) return <Island />;
  if ([48, 59].includes(i)) return <Steps i={i} />;
  if (i === 2 || insightIds.includes(i)) return <AgentInsights i={i} />;
  if (i === 86) return <Gate />;
  if (i === 162) return <ToastDemo />;
  if (i >= 197) return <Screen i={i} />;
  if (i >= 176) return <Art i={i} />;
  if (i < 20) return <Block i={i} />;
  return <Widget i={i} clean={clean} />;
}
export { Frame };

function CasePanel({ i }) {
  const [v, S] = state(0),
    [q, Q] = state(0),
    [done, D] = state([]);
  const acts = (j) =>
    D(done.includes(j) ? done.filter((x) => x !== j) : [...done, j]);
  if (i === 76)
    return (
      <V>
        <Head a="Case model">
          <Tabs labels="Review|Follow up|Resolve" v={v} set={S} />
        </Head>
        <Grid n={3}>
          {map("Intake|Review|Resolution", (s, j) => (
            <V
              key={s}
              c="soft"
              s={{ border: v === j ? "1px dashed #6a9afd" : hair }}
            >
              <Head a={s}>
                <small>{j + 2} tasks</small>
              </Head>
              {series(j === 0 ? 2 : 3, (k) => (
                <Box
                  key={k}
                  c="click"
                  onClick={() => acts(j * 3 + k)}
                  s={{
                    padding: 11,
                    gap: 6,
                    opacity: done.includes(j * 3 + k) ? 0.55 : 1,
                  }}
                >
                  <Head
                    a={jobs[j * 3 + k]}
                    icon={<Bot n={j * 3 + k} z={17} />}
                    b={agents[j * 3 + k]}
                  />
                  <R>
                    <small>
                      {done.includes(j * 3 + k) ? "✓ Completed" : "○ Pending"}
                    </small>
                    {space}
                    <Face n={k} z={17} />
                  </R>
                </Box>
              ))}
            </V>
          ))}
        </Grid>
      </V>
    );
  if (i === 90)
    return (
      <V>
        <Grid s={{ gap: 65, position: "relative" }}>
          <svg
            width="100%"
            height="40"
            style={{ position: "absolute", top: 29 }}
          >
            <path
              d="M0 20H800"
              stroke={col[0]}
              strokeDasharray="7 4"
              style={{ animation: "moveDash 2s linear infinite" }}
            />
          </svg>
          {[0, 1].map((j) => (
            <V key={j} s={{ position: "relative" }}>
              <Box>
                <Head
                  a={"Researcher 0" + (j + 1)}
                  b={j ? "Receiving summary" : "Sending context"}
                  icon={<Bot n={j} />}
                />
                <Bar v={j ? 24 + v * 21 : 96 - v * 21} n={j ? 3 : 4} />
              </Box>
              <V c="soft" s={{ minHeight: 272 }}>
                <b>Task queue</b>
                {jobs.slice(j ? 4 - v : 0, j ? 7 : 4 - v).map((s, k) => (
                  <Box key={s} s={{ padding: 11 }}>
                    <Head a={s} b={k ? "Queued" : "In progress"} />
                  </Box>
                ))}
              </V>
            </V>
          ))}
        </Grid>
        <B act={() => S((v + 1) % 4)}>Transfer context →</B>
      </V>
    );
  if (i === 156 || i === 106)
    return (
      <V>
        <Head a={title(i)}>
          <small>{done.length} approved</small>
        </Head>
        <Grid
          s={{
            gridTemplateColumns: i === 106 ? "1fr 1.12fr .86fr" : "1fr 1fr",
            gap: i === 106 ? 37 : 76,
            alignItems: "center",
            position: "relative",
          }}
        >
          <svg
            viewBox="0 0 720 332"
            width="100%"
            height="100%"
            preserveAspectRatio="none"
            style={{ position: "absolute" }}
          >
            {series(5, (j) => (
              <path
                key={j}
                d={
                  "M164 " +
                  (92 + j * 33) +
                  "C350 " +
                  (92 + j * 33) +
                  " 335 " +
                  (70 + j * 47) +
                  " " +
                  (i === 106 ? 368 : 474) +
                  " " +
                  (70 + j * 47)
                }
                stroke={col[j]}
                strokeWidth={v === j ? 3 : 1}
                fill="none"
              />
            ))}
          </svg>
          <Box s={{ zIndex: 1 }}>
            <Head a="Invoice" b="Document · June 24" icon={<Brand n={4} />} />
            <p>Hi Jordan,</p>
            <p>
              Thank you for your order from <mark>Acme</mark>. The attached
              invoice for <mark>$11,359</mark> includes tax of $410. Payment is
              due on July 24.
            </p>
            <small>Accounts team　 ·　 Berlin</small>
          </Box>
          <Box s={{ zIndex: 1, padding: 12 }}>
            <Head a="Extracted fields">
              <Tag n={1}>5</Tag>
            </Head>
            {map("Vendor|Total|Tax|Due date|City", (s, j) => (
              <R
                key={s}
                c={"click " + (v === j ? "sel" : "")}
                s={{ padding: 6, borderBottom: hair }}
                onClick={() => S(j)}
              >
                <span style={{ color: col[j] }}>{s}</span>
                {space}
                <b>{["Acme", "$11,359", "$410", "July 24", "Berlin"][j]}</b>
                <input
                  type="checkbox"
                  checked={done.includes(j)}
                  onChange={() => acts(j)}
                />
              </R>
            ))}
          </Box>
          {i === 106 && (
            <Box>
              <b>Review</b>
              <small>{["Vendor", "Total", "Tax", "Due date", "City"][v]}</small>
              <input
                defaultValue={
                  ["Acme", "$11,359", "$410", "July 24", "Berlin"][v]
                }
                key={v}
              />
              <B act={() => acts(v)}>{done.includes(v) ? "Undo" : "Approve"}</B>
            </Box>
          )}
        </Grid>
        {i === 106 && (
          <Box s={{ marginInline: "18%" }}>
            <b>Review matches</b>
            <Bar v={done.length * 20} />
          </Box>
        )}
      </V>
    );
  if (i === 147)
    return (
      <V>
        <Head a="Migrate validation logic">
          <B act={() => S(0)}>Rewind</B>
        </Head>
        <V
          s={{
            position: "relative",
            height: 245,
            paddingTop: 29,
            background:
              "linear-gradient(90deg," +
              line +
              " 1px,transparent 1px) 0 0/16.66% 100%",
            border: hair,
          }}
        >
          <R s={{ gap: 0 }}>
            {map("Plan|Read files|Update|Rebuild|Test", (s, j) => (
              <B
                key={j}
                act={() => S(j)}
                style={{
                  width: "16.66%",
                  background: j <= v ? "var(--tint)" : paper,
                  color: j <= v ? col[0] : muted,
                }}
              >
                {s}
              </B>
            ))}
          </R>
          <span
            style={{
              position: "absolute",
              left: (v + 1) * 16.66 + "%",
              height: "100%",
              top: 0,
              borderLeft: "2px solid " + col[0],
            }}
          />
          {v > 0 && (
            <R
              s={{
                marginLeft: v * 16.66 + "%",
                borderLeft: "1px dashed " + col[1],
                padding: 8,
              }}
            >
              <Tag n={5}>Retry</Tag>
            </R>
          )}
        </V>
        <V c="soft">
          <small>Context</small>
          {agents.slice(0, 3).map((s, j) => (
            <R key={s}>
              <small style={{ width: 106 }}>{s}</small>
              <div className="grow">
                <Bar v={v * 8 + 12 - j * 5} n={j} h={4} />
              </div>
            </R>
          ))}
        </V>
      </V>
    );
  if (i === 71) return <BillingSchedule />;
  if (i === 99)
    return (
      <Box>
        <Head a="Refund request" icon={<Brand n={12} />}>
          <Tabs labels="Any|First|All" v={v} set={S} />
        </Head>
        <R c="soft">
          <Face /> Lena Hartmann　 ·　 Order #8214{space}
          <small>Refund review</small>
        </R>
        <Grid n={6} s={{ gap: 0 }}>
          {series(48, (j) => {
            let r = Math.floor(j / 6),
              k = j % 6;
            return (
              <div
                key={j}
                className="click"
                role="button"
                aria-label={"Rule " + r + " field " + k}
                onClick={() => Q(r)}
                style={{
                  borderRight: hair,
                  borderBottom: hair,
                  padding: "13px 5px",
                  fontSize: 12,
                  background:
                    r === (q || 3) ? "#34c89022" : r ? paper : "var(--soft)",
                }}
              >
                {!r
                  ? ["Order", "Amount", "Age", "Risk", "Decision", "Policy"][k]
                  : [
                      r,
                      "$" + r * 27,
                      r * 2 + " days",
                      r % 2 ? "Low" : "High",
                      r % 2 ? "Approve" : "Review",
                      v ? "Refund" : "Return",
                    ][k]}
              </div>
            );
          })}
        </Grid>
        <R>
          <Tag n={1}>Matched rule {q || 3}</Tag>
          {space}
          <Face />
          <Face n={2} />
        </R>
      </Box>
    );
}
const decisionItems = [
  {
    project: "Ingest pipeline",
    question: "Which queue should the ingest service use?",
    options: ["Kafka", "SQS", "Postgres queue", "NATS JetStream"],
    notes: [
      "A durable log – a day of events to replay after a bad deploy",
      "Managed, nothing to run – but no replay",
      "The database you already have – won't keep up with the bursts",
      "Light, with replay – a smaller community",
    ],
    best: 0,
  },
  {
    project: "Client dashboard",
    question: "Which empty state for the dashboard?",
    options: ["Illustration", "Setup checklist", "Sample data"],
    best: 1,
  },
  {
    project: "Weekly update",
    question: "Send the weekly update to Northwind?",
    options: ["Approve", "Decline"],
    best: 0,
  },
];
function DecisionExample({ n }) {
  return (
    <svg className="decisionSample" viewBox="0 0 184 124" aria-hidden="true">
      <rect x="9" y="6" width="166" height="111" rx="8" fill="var(--card)" />
      {n === 0 ? (
        <>
          <rect x="75" y="28" width="34" height="28" rx="7" fill="#8885" />
          <rect x="56" y="67" width="73" height="6" rx="3" fill="#8885" />
          <rect x="67" y="78" width="50" height="4" rx="2" fill="#8882" />
          <rect x="78" y="91" width="28" height="10" rx="5" fill="#888c" />
        </>
      ) : n === 1 ? (
        <>
          <rect x="25" y="22" width="62" height="7" rx="3" fill="#8885" />
          <rect x="25" y="36" width="135" height="4" rx="2" fill="#8882" />
          <rect x="25" y="36" width="45" height="4" rx="2" fill="#888" />
          {[0, 1, 2].map((j) => (
            <g key={j} transform={"translate(0," + j * 20 + ")"}>
              <circle cx="31" cy="59" r="6" fill={j ? "#8882" : "#888c"} />
              <rect
                x="45"
                y="56"
                width={75 - 11 * j}
                height="6"
                rx="3"
                fill={j ? "#8882" : "#8885"}
              />
            </g>
          ))}
        </>
      ) : (
        <>
          <rect x="56" y="22" width="73" height="17" rx="8" fill="#888c" />
          {[31, 45, 39, 57, 40, 65].map((h, j) => (
            <rect
              key={j}
              x={29 + j * 22}
              y={101 - h}
              width="14"
              height={h}
              rx="3"
              fill="#8882"
            />
          ))}
        </>
      )}
    </svg>
  );
}
function Decisions() {
  const greeting = "Three tasks wait on you – everything else keeps running.";
  const [items, setItems] = state([0, 1, 2]),
    [pos, move] = state(0),
    [later, hide] = state(false),
    [hot, mark] = state(0),
    [message, notify] = state(greeting),
    [live, say] = state(""),
    [custom, write] = state(""),
    [cycle, reset] = state(0),
    [chat, type] = state(""),
    [sent, sentNotice] = state(false);
  const refs = useRef([]),
    card = useRef(null),
    focus = useRef(null),
    other = useRef(null),
    show = useRef(null),
    last = useRef(0),
    queue = useRef(null);
  const id = items[pos] ?? last.current,
    data = decisionItems[id],
    len = data.options.length;
  const waiting = (n) => n + " decision" + (n === 1 ? "" : "s") + " waiting";
  function restart() {
    setItems([0, 1, 2]);
    move(0);
    mark(0);
    hide(false);
    write("");
    say("");
    notify(greeting);
    reset((j) => j + 1);
  }
  function answer(k, text = "", auto = false) {
    const selected = decisionItems[k],
      index = items.indexOf(k);
    if (index < 0) return;
    const label = text || selected.options[selected.best];
    const remaining = items.filter((x) => x !== k),
      n = Math.max(0, Math.min(index, remaining.length - 1)),
      j = decisionItems[remaining[n]]?.best ?? 0;
    notify(
      (selected.options.includes(label)
        ? label === "Approve"
          ? "Approved"
          : label === "Decline"
            ? "Declined"
            : label
        : "“" + label + "”") + " – on it.",
    );
    if (!auto)
      say(
        "Answered: " +
          label +
          ". " +
          (remaining.length ? waiting(remaining.length) : "Nothing else waits"),
      );
    last.current = items[pos];
    if (
      (!auto || card.current?.contains(document.activeElement)) &&
      remaining.length
    )
      focus.current = j;
    move(n);
    mark(j);
    setItems(remaining);
    write("");
  }
  queue.current = () => answer(items[0], undefined, true);
  useEffect(() => {
    if (later) return;
    const t = setTimeout(
      () => {
        if (!items.length) restart();
        else queue.current();
      },
      !items.length ? 2600 : 3400,
    );
    return () => clearTimeout(t);
  }, [items, later, cycle, live]);
  useLayoutEffect(() => {
    if (focus.current == null) return;
    const j = focus.current;
    focus.current = null;
    const node =
      j === "show" ? show.current : j === len ? other.current : refs.current[j];
    node?.focus({ preventScroll: true });
  }, [pos, items, later, hot]);
  function flip(delta) {
    const n = (pos + delta + items.length) % items.length;
    move(n);
    mark(decisionItems[items[n]].best);
    write("");
  }
  function defer() {
    mark(data.best);
    focus.current = "show";
    say("Later – " + waiting(items.length));
    hide(true);
  }
  function navigate(e) {
    if (e.nativeEvent.isComposing || later || !items.length) return;
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      defer();
      return;
    }
    const input = e.target === other.current;
    if (!input && !e.target.closest("[role=option]")) return;
    const index = input ? len : hot;
    if (e.key === "Enter" || (!input && e.key === " ")) {
      e.preventDefault();
      if (!input || custom.trim())
        answer(id, input ? custom.trim() : data.options[hot]);
      return;
    }
    if (!input && /^[1-5]$/.test(e.key)) {
      e.preventDefault();
      const j = +e.key - 1;
      if (j < len) answer(id, data.options[j]);
      else if (j === len) other.current.focus();
      return;
    }
    const j = {
      ArrowDown: index + 1,
      ArrowUp: index - 1,
      ...(!input
        ? {
            End: len - 1,
            Home: 0,
            ...(id === 1
              ? { ArrowRight: index + 1, ArrowLeft: index - 1 }
              : {}),
          }
        : {}),
    }[e.key];
    if (j == null) return;
    e.preventDefault();
    const n = Math.max(0, Math.min(len, j));
    if (n === len) other.current.focus();
    else {
      mark(n);
      refs.current[n]?.focus();
    }
  }
  return (
    <div className="decisionStage">
      <div className="decisionInner">
        <div className="decisionStatus">
          <StreamGlyph n={2} />
          {message}
        </div>
        <span className="decisionNotice" role="status">
          {live}
        </span>
        <div
          className="decisionWrap"
          data-empty={!items.length}
          inert={!items.length}
        >
          <div>
            <section ref={card} className="decisionPanel" onKeyDown={navigate}>
              <header>
                <b>Needs you</b>
                {later ? waiting(items.length) : data.project}
                <span />
                {later ? (
                  <button
                    className="decisionShow"
                    ref={show}
                    onClick={() => {
                      focus.current = hot;
                      hide(false);
                    }}
                  >
                    Show
                  </button>
                ) : (
                  <>
                    {items.length > 1 && (
                      <>
                        <button
                          aria-label="Previous decision"
                          onClick={() => flip(-1)}
                        >
                          <G n={25} z={10} />
                        </button>
                        {pos + 1} of {items.length}
                        <button
                          aria-label="Next decision"
                          onClick={() => flip(1)}
                        >
                          <G n={21} z={10} />
                        </button>
                      </>
                    )}
                    <button aria-keyshortcuts="Escape" onClick={defer}>
                      Later
                    </button>
                  </>
                )}
              </header>
              {!later && (
                <div className="decisionBody" key={id}>
                  <b>{data.question}</b>
                  {id === 2 && (
                    <div className="decisionMail">
                      <div>To</div>Dana Reyes, Northwind<div>Subject</div>Week
                      45: ingest is live, dashboard in review<div>Body</div>
                      Ingest runs on staging and took Tuesday's spike without
                      losing an event…
                    </div>
                  )}
                  <div
                    role="listbox"
                    className={"decisionOptions variant" + id}
                    aria-label={data.question}
                  >
                    {data.options.map((name, j) => (
                      <div
                        key={j}
                        className="decisionOption"
                        role="option"
                        aria-keyshortcuts={String(j + 1)}
                        aria-selected={hot === j}
                        tabIndex={hot === j ? 0 : -1}
                        ref={(n) => (refs.current[j] = n)}
                        onFocus={() => mark(j)}
                        onClick={() => answer(id, name)}
                      >
                        {id === 1 && (
                          <>
                            <DecisionExample n={j} />
                            {j === 1 && <em>Recommended</em>}
                          </>
                        )}
                        <kbd>{j + 1}</kbd>
                        <span>
                          <b>{name}</b>
                          {data.notes && <small>{data.notes[j]}</small>}
                        </span>
                        {id === 0 && j === 0 && <em>Recommended</em>}
                      </div>
                    ))}
                  </div>
                  <div className="decisionCustom">
                    <kbd>{len + 1}</kbd>
                    <input
                      ref={other}
                      aria-keyshortcuts={String(len + 1)}
                      aria-label={"Something else: " + data.question}
                      placeholder="Something else…"
                      value={custom}
                      onChange={(e) => write(e.target.value)}
                    />
                    <button
                      title="Send"
                      aria-label="Send"
                      disabled={!custom.trim()}
                      tabIndex={custom.trim() ? 0 : -1}
                      onClick={() => answer(id, custom.trim())}
                    >
                      <G n={7} z={13} />
                    </button>
                  </div>
                </div>
              )}
            </section>
          </div>
        </div>
        <Composer
          text={chat}
          T={type}
          screen={96}
          send={() => {
            if (chat.trim()) {
              type("");
              sentNotice(true);
            }
          }}
        />
        {sent && <span className="decisionNotice">Message sent.</span>}
      </div>
    </div>
  );
}

const hair = "1px solid " + line;
function MiniBars({ n = 18, h = 54, color = col[0], seed = 0 }) {
  return (
    <R c="barSet" s={{ height: h, alignItems: "end", gap: 3 }}>
      {series(n, (j) => (
        <i
          key={j}
          title={String(j + 1)}
          style={{
            flex: 1,
            borderRadius: "2px 2px 0 0",
            background: color,
            opacity: j < n / 2 ? 0.45 : 0.85,
            height: Math.floor(10 + 65 * rnd(seed + j) + (20 * j) / n) + "%",
          }}
        />
      ))}
    </R>
  );
}
function Trends({
  n = 3,
  h = 155,
  seed = 0,
  up = false,
  events = false,
  label = "",
}) {
  const [hover, H] = state(-1),
    [pin, F] = state(-1);
  return (
    <svg
      tabIndex={label ? 0 : undefined}
      role={label ? "group" : undefined}
      aria-label={label || undefined}
      onKeyDown={(e) => {
        if (e.key.startsWith("Arrow")) {
          e.preventDefault();
          e.stopPropagation();
          H(
            Math.min(
              600,
              Math.max(0, hover + (e.key === "ArrowLeft" ? -50 : 50)),
            ),
          );
        }
      }}
      width="100%"
      height={h}
      viewBox="0 0 600 200"
      preserveAspectRatio="none"
      onMouseMove={(e) => {
        let r = e.currentTarget.getBoundingClientRect();
        H(((e.clientX - r.x) / r.width) * 600);
      }}
      onClick={() => F(pin === hover ? -1 : hover)}
      onMouseLeave={() => H(pin)}
    >
      {series(5, (j) => (
        <path
          key={j}
          d={"M0 " + (j * 43 + 12) + "h600"}
          stroke={line}
          strokeDasharray="3 3"
        />
      ))}
      {series(n, (j) => {
        let pts = series(up || events ? 61 : 13, (k) => [
          k * (up || events ? 10 : 50),
          events
            ? 165 - rnd(k) * 14 - (k % 7 === 0 ? 94 * rnd(k) : 0)
            : up
              ? 172 -
                k * 1.74 -
                rnd(k) * 3 -
                (seed === 98 ? 46 * Math.exp(-Math.pow((k - 39) / 3, 2)) : 0)
              : Math.min(
                  185,
                  105 +
                    24 * j -
                    k * 6 +
                    38 * Math.sin(k * 0.55 + j + seed) +
                    rnd(k + j) * 27,
                ),
        ]);
        return (
          <g key={j}>
            {up && (
              <path d={"M" + pts.join(" L") + "V190H0Z"} fill="#448aff10" />
            )}
            <polyline
              points={pts.join(" ")}
              stroke={col[[0, 2, 1, 3, 4][j]]}
              fill="none"
              strokeWidth="2.2"
              strokeDasharray={up ? "441 6 3 6" : undefined}
            />
          </g>
        );
      })}
      {(hover >= 0 || events) && (
        <path
          d={"M" + (hover < 0 ? 250 : hover) + " 5v183"}
          stroke={muted}
          strokeDasharray="5 4"
        />
      )}
    </svg>
  );
}
function Numbers({ labels, values, mini = false }) {
  const [v, S] = state(-1);
  return (
    <Grid
      n={split(labels).length}
      s={{ gap: 0, borderBlock: hair, paddingBlock: 16 }}
    >
      {map(labels, (s, j) => (
        <V
          key={s}
          c="click"
          onClick={() => S(j)}
          s={{
            gap: 6,
            padding: "0 13px",
            borderLeft: j ? hair : 0,
            background: v === j ? "var(--soft)" : "",
          }}
        >
          <small>{s}</small>
          <b className="h">{split(values)[j]}</b>
          <R>
            <span style={{ color: col[3], fontSize: 11 }}>
              ↗ {j * 4 + 6}.3%
            </span>
            {space}
            {mini && (
              <div style={{ width: 88 }}>
                <MiniBars n={8} color={muted} h={18} seed={j} />
              </div>
            )}
          </R>
        </V>
      ))}
    </Grid>
  );
}
function Pages({ i }) {
  const [v, S] = state(-1),
    [q, Q] = state(""),
    [on, A] = state([0, 2, 3, 4, 6]),
    [a, T] = state(0);
  const toggle = (j) =>
    A(on.includes(j) ? on.filter((k) => k !== j) : [...on, j]);
  const inputs = (
    <R>
      <input
        className="grow"
        value={q}
        onChange={(e) => Q(e.target.value)}
        placeholder={i === 245 ? "Search integrations" : "Search…"}
      />
      <Tabs labels="All|Recent|Shared" v={a} set={T} />
      <B>
        <G n={18} />
      </B>
    </R>
  );
  const show = (s, j) =>
    s.toLowerCase().includes(q.toLowerCase()) &&
    (!a || on.includes(j) === (a === 1));
  if (i === 242 || i === 243)
    return (
      <V s={{ gap: 24 }}>
        <Head
          a={
            i === 242
              ? "Files"
              : "Files　 /　 " + (history.state?.folder || "Acme Studio")
          }
        >
          <B dark>＋ New</B>
        </Head>
        {inputs}
        {i === 242 && (
          <>
            <small>Folders</small>
            <Grid n={4}>
              {map(
                "Acme Studio|Marketing|Finance|Product research|Client projects|Weekly reports|Team assets|Design system",
                (s, j) =>
                  j < 4 &&
                  show(s, j) && (
                    <B
                      key={s}
                      act={() => S(j)}
                      c={v === j ? "sel" : ""}
                      style={{ padding: 14, justifyContent: "start" }}
                    >
                      <svg width="26" height="22">
                        <path
                          fill="#5cabf8"
                          d="M1 20V2Q1 0 3 0H10L13 4H24V20Z"
                        />
                        <rect
                          x="1"
                          y="6"
                          width="23"
                          height="15"
                          rx="2"
                          fill="#8dcbff"
                        />
                      </svg>
                      {s}
                      {space}
                      <small>{j + 2}</small>
                    </B>
                  ),
              )}
            </Grid>
          </>
        )}
        <b>
          {v < 0
            ? i === 242
              ? "Suggested templates"
              : "All files"
            : "Folder " + (v + 1)}
        </b>
        <Grid n={i === 242 ? 4 : 5}>
          {map(
            "Project brief|Campaign plan|Quarterly report|Team notes|Brand guide|New proposal|Budget forecast|Outreach list|Launch ideas|Research|Sales review|Website copy",
            (s, j) =>
              j < (i === 242 ? 4 : 5) &&
              show(s, j) && (
                <Box
                  key={s}
                  c="click"
                  onClick={() => toggle(j)}
                  s={{ background: paper, padding: 10 }}
                >
                  <V
                    s={{
                      height: 152,
                      padding: 12,
                      gap: 6,
                      background: paper,
                      borderRadius: 6,
                      overflow: "hidden",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span style={{ color: line }}>
                      <G n={14} z={53} />
                    </span>
                    <small style={{ color: col[j % 5], marginTop: -24 }}>
                      {["DOC", "PDF", "XLS", "DOC", "XLS"][j]}
                    </small>
                  </V>
                  <R>
                    <Brand n={(j % 4) + 2} z={14} />
                    <b className="trunc">{s}</b>
                    {space}
                    {on.includes(j) && "☆"}
                  </R>
                </Box>
              ),
          )}
        </Grid>
      </V>
    );
  if (i === 245 || i === 252)
    return (
      <Grid
        s={{
          gridTemplateColumns: i === 252 ? "28% 1fr" : "1fr",
          gap: 46,
          padding: 36,
        }}
      >
        {i === 252 && (
          <V>
            <small>Getting started</small>
            <b className="h">Welcome to Acme, Alex</b>
            {map(
              "Create workspace|Connect your tools|Invite team|Start a project|Watch tutorial",
              (s, j) => (
                <B key={s} c={"row " + (j === 1 ? "sel" : "")}>
                  <G n={j === 0 ? 12 : 22} />
                  {s}
                </B>
              ),
            )}
          </V>
        )}
        <V s={{ gap: 20 }}>
          <b className="h">
            {i === 252 ? "Connect your tools" : "Integrations"}
          </b>
          <small>
            Bring files and messages from your favorite tools into your
            workspace.
          </small>
          {i === 245 && inputs}
          {series(i === 245 ? 3 : 1, (k) => (
            <V key={k}>
              {i === 245 && (
                <b>{["Connected", "Productivity", "Developer tools"][k]}</b>
              )}
              <Grid n={i === 245 ? 2 : 1}>
                {series(k === 0 && i === 245 ? 4 : 6, (l) => {
                  const j = k * 5 + l;
                  return (
                    show(appNames[j], j) && (
                      <R key={j} c="hr">
                        <Brand n={j} z={24} />
                        <V c="grow" s={{ gap: 2 }}>
                          <b>{appNames[j]}</b>
                          <small>
                            {jobs[j % 9]} in {appNames[j]}
                          </small>
                        </V>
                        {i === 252 ? (
                          <Switch
                            checked={on.includes(j)}
                            onChange={() => toggle(j)}
                          />
                        ) : (
                          <B c="flat" act={() => toggle(j)}>
                            <G n={on.includes(j) ? 12 : 3} />
                          </B>
                        )}
                      </R>
                    )
                  );
                })}
              </Grid>
            </V>
          ))}
          {i === 252 && (
            <R>
              {space}
              <B>Skip</B>
              <B dark>Continue →</B>
            </R>
          )}
        </V>
      </Grid>
    );
  if (i === 253)
    return (
      <V s={{ gap: 26 }}>
        <V
          c="center"
          s={{
            padding: "80px 30px",
            background:
              "radial-gradient(ellipse at 25% 20%,#d3eaff,transparent 62%),linear-gradient(#cfccff99,#ffe7ff55,transparent)",
          }}
        >
          <b className="big">What do people ask AI?</b>
          <R>
            <input
              style={{
                width: 510,
                boxShadow: "0 10px 28px #6556ad19",
                padding: 16,
              }}
              value={q}
              onChange={(e) => Q(e.target.value)}
              placeholder="Search prompts and topics"
            />
            <B dark act={() => T(a + 1)}>
              Explore ↗
            </B>
          </R>
        </V>
        <Head a="Trending prompts">
          <small>Last 30 days ⌄</small>
        </Head>
        <Grid>
          {map(
            "Best platforms for|How to choose|Alternatives to|Pricing for|Compare tools for|Getting started with|How to automate|Top solutions for|New software for|How much does it cost for",
            (s, j) => (
              <R c="hr click" key={s} onClick={() => S(j)}>
                <Brand n={j} />
                {s} {q || "customer support"}
                {space}
                <small>{(j + 1) * 41 + a}K</small>
                <div style={{ width: 70 }}>
                  <Trends n={1} h={27} seed={j} />
                </div>
                {v === j ? "✓" : "↗"}
              </R>
            ),
          )}
        </Grid>
      </V>
    );
  if (i === 238)
    return (
      <V>
        {inputs}
        <Grid
          s={{
            gridTemplateColumns: "2.35fr 1fr",
            alignItems: "center",
            gap: 35,
          }}
        >
          <World metric />
          <V>
            <Head a="Brand visibility" b="By country" />
            {map(
              "🇺🇸 United States|🇬🇧 United Kingdom|🇩🇪 Germany|🇫🇷 France|🇨🇦 Canada|🇧🇷 Brazil|🇪🇸 Spain|🇦🇺 Australia|🇨🇭 Switzerland|🇮🇳 India|🇮🇹 Italy|🇯🇵 Japan",
              (s, j) =>
                show(s, j) && (
                  <R key={s} c="hr click" onClick={() => S(j)}>
                    {s}
                    {space}
                    {v === j ? "Selected" : 84 - j * 5 + ".2%"}
                  </R>
                ),
            )}
          </V>
        </Grid>
      </V>
    );
  const m = i === 247,
    pr = i === 254,
    crm = i === 239;
  return (
    <V>
      {inputs}
      <R c="soft">
        <b>{m ? "From" : pr ? "Pull request" : "Company"}</b>
        {space}
        <small>
          {m
            ? "Messages　　　　　　　　　　　　　　　　Label　　　　 Received"
            : pr
              ? "Checks　　　Reviewers　　　　Changes　　　Updated"
              : "Stage　　　　　Owner　　　　　Value　　　　Last activity"}
        </small>
      </R>
      <div style={{ position: "relative" }}>
        {pr && (
          <svg width="55" height="630" style={{ position: "absolute" }}>
            {series(12, (j) => (
              <g key={j}>
                <path
                  d={
                    "M8 " +
                    (j * 49 + 26) +
                    "q" +
                    (j % 3) * 12 +
                    " 0 " +
                    (j % 3) * 12 +
                    " 17v56q0 24 -" +
                    (j % 3) * 12 +
                    " 24"
                  }
                  fill="none"
                  stroke={col[j % 5]}
                  strokeWidth="2"
                />
                <circle
                  cx={8 + (j % 3) * 12}
                  cy={j * 49 + 24}
                  r="5"
                  fill={col[j % 5]}
                />
              </g>
            ))}
          </svg>
        )}
        {series(14, (j) => {
          const s = m ? ppls[j % 6] : pr ? jobs[j % 9] : appNames[j];
          return (
            show(s, j) && (
              <V key={j} s={{ gap: 2 }}>
                <R
                  c={"click " + (v === j ? "sel" : "")}
                  s={{
                    height: 49,
                    paddingLeft: pr ? 55 : 5,
                    borderBottom: hair,
                    gap: 15,
                  }}
                  onClick={() => S(v === j ? -1 : j)}
                >
                  <small>{pr ? "" : j + 1}</small>
                  {m || pr ? <Face n={j} z={21} /> : <Brand n={j} />}
                  <b style={{ width: pr ? 260 : m ? 133 : 112 }}>{s}</b>
                  {m && (
                    <span className="grow trunc">
                      {jobs[j % 9]}　
                      <small style={{ display: "inline" }}>
                        Here’s the latest update from our team…
                      </small>
                    </span>
                  )}
                  {space}
                  <Tag n={j % 6}>
                    {
                      split(
                        m
                          ? "Draft|Read|Reply|Urgent|Updates|Review"
                          : pr
                            ? "Open|Merged|Pending|Review|Draft|Changes"
                            : "Proposal|Won|Negotiation|Lost|Research|Qualified",
                      )[j % 6]
                    }
                  </Tag>
                  {space}
                  {!m && (
                    <>
                      <Face n={j} z={18} />
                      {crm && <small>{ppls[j % 6]}</small>}
                      {space}
                      <span style={{ width: 86, color: pr ? col[3] : ink }}>
                        {pr ? "+" + (98 - j) + "　−" + j : "$" + (j + 1) * 3100}
                      </span>
                    </>
                  )}
                  <small>{j + 1}h ago</small>
                  {crm && <small>{j % 2 ? "Email" : "Call"}</small>}
                  <G n={11} />
                </R>
                {v === j && (
                  <V c="soft">
                    <Head
                      a={jobs[j % 9]}
                      b="We’ve added the changes from yesterday’s meeting."
                    />
                    <B act={() => S(-1)}>Close</B>
                  </V>
                )}
              </V>
            )
          );
        })}
      </div>
    </V>
  );
}
function Welcome({ i }) {
  const [s, S] = state([251, 248, 250, 249].indexOf(i)),
    [site, U] = state(""),
    [brand, A] = state("Acme"),
    [t, T] = state(1),
    [l, L] = state(0);
  return (
    <Grid s={{ height: 813, alignItems: "center" }}>
      <V s={{ width: 392, margin: "auto", gap: 18 }} key={s} c="appear">
        <small style={{ textAlign: "center" }}>STEP {s + 1}　/　4</small>
        <b className="h" style={{ textAlign: "center" }}>
          {
            [
              "What’s your company’s website?",
              "What’s your company called?",
              "How should your assistant sound?",
              "Your assistant is ready",
            ][s]
          }
        </b>
        {s < 2 ? (
          <>
            <small>
              Use your company {s ? "name" : "website"} to personalize your
              assistant.
            </small>
            <R
              s={{
                padding: 5,
                boxShadow: "-20px 10px 50px #70c3ff55,25px 8px 46px #fa76c641",
                borderRadius: 12,
                border: hair,
              }}
            >
              <input
                className="grow"
                style={{ border: 0 }}
                placeholder="example.com"
                value={s ? brand : site}
                onChange={(e) => (s ? A : U)(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && S(s + 1)}
              />
              <B dark act={() => S(s + 1)}>
                →
              </B>
            </R>
          </>
        ) : s === 2 ? (
          <>
            <b>Name</b>
            <input defaultValue={brand + " assistant"} />
            <small>Tone</small>
            <Tabs labels="Friendly|Neutral|Formal" v={t} set={T} />
            <small>Reply length</small>
            <Tabs labels="Short|Balanced|Detailed" v={l} set={L} />
            <Head a="Escalate to a human">
              <Switch defaultChecked />
            </Head>
            <input defaultValue="support@example.com" />
          </>
        ) : (
          map("Learned from|Name|Tone|Reply length", (a, j) => (
            <R key={a} c="hr">
              <small>{a}</small>
              {space}
              {
                [
                  site || "example.com",
                  brand,
                  ["Friendly", "Balanced", "Formal"][t],
                  ["Short", "Standard", "Long"][l],
                ][j]
              }
              <B c="flat" act={() => S(Math.min(j, 2))}>
                Edit
              </B>
            </R>
          ))
        )}
        {s > 1 && (
          <B dark act={() => S((s + 1) % 4)}>
            {s === 3 ? "Open dashboard" : "Continue →"}
          </B>
        )}
        {s > 0 && (
          <B c="flat" act={() => S(s - 1)}>
            ← Back
          </B>
        )}
      </V>
      <R
        s={{
          height: "90%",
          opacity: 0.18,
          filter: "blur(1.4px)",
          pointerEvents: "none",
        }}
        aria-hidden="true"
        inert
      >
        <Sidebar />
        <V c="grow">
          <Numbers labels="Conversations|Leads" values="1,432|324" />
          <Box>
            <b>{brand} assistant</b>
            {jobs.slice(0, 5).map((s) => (
              <small key={s}>{s}</small>
            ))}
          </Box>
          <MiniBars h={155} color={muted} />
          <Bar v={62} />
        </V>
      </R>
    </Grid>
  );
}

function DevLoop() {
  const names = ["Plan", "Build", "QA", "Review", "Security"];
  const jobs = [
    [
      "Planner",
      "Opus 5.5",
      0,
      "#ae62ff",
      [
        [2, "Linear – the issue"],
        [3, "Notion – the spec"],
      ],
    ],
    [
      "Builder",
      "GPT-5.1 Codex",
      10,
      "#22c965",
      [
        [1, "GitHub – the repo"],
        [13, "Vercel – preview deploys"],
      ],
    ],
    [
      "",
      "Gemini 3 Pro",
      7,
      "#ff9822",
      [
        [6, "Chrome – browser checks"],
        [13, "Vercel – the preview"],
      ],
    ],
    [
      "Reviewer",
      "Sonnet 5.5",
      0,
      "#1cb2ff",
      [[1, "GitHub – the pull request"]],
    ],
    [
      "",
      "Haiku 5.5",
      0,
      "#fb58b0",
      [
        [20, "Sentry – recent errors"],
        [1, "GitHub – Dependabot"],
      ],
    ],
  ];
  const runs = [
    [
      0,
      66,
      15400,
      "Reading the issue and the checkout code",
      "Split the coupon feature into 4 changes",
    ],
    [
      1,
      78,
      41600,
      "Writing the coupon field and its API route",
      "Changed 6 files, +214 −38",
    ],
    [2, 66, 19800, "Running 6 browser checks", "2 of 6 checks failed"],
    [
      1,
      60,
      32000,
      "Moving Pay out of the sticky footer",
      "Pay no longer overlaps on mobile",
    ],
    [2, 57, 17100, "Running 6 browser checks", "1 of 6 checks failed"],
    [
      1,
      54,
      28800,
      "Rounding the discount before tax",
      "Totals match to the cent",
    ],
    [2, 54, 16200, "Running 6 browser checks", "6 of 6 checks passed"],
    [3, 66, 13200, "Reading the diff", "Asked for an error state"],
    [
      1,
      51,
      27200,
      "Adding an error state for bad codes",
      "Added the error state and a test",
    ],
    [2, 48, 14400, "Running 6 browser checks", "6 of 6 checks passed"],
    [3, 54, 10800, "Reading the diff", "Approved – 2 small nits"],
    [
      4,
      66,
      11000,
      "Scanning the new route and the deps",
      "No issues found – PR #482 is ready",
    ],
  ];
  const feedback = ["checks failed", "changes requested", "vulnerability"];
  const reasons = [
    [
      "Pay button overlaps the sticky footer at 375px",
      "Coupon total is off by one cent",
    ],
    ["No error state when the coupon code is invalid"],
    [],
  ];
  const files = [
    "Checkout · 375px",
    "Checkout · 1440px",
    "Coupon applied",
    "Build log",
    "Security scan",
  ];
  const [now, update] = state(0),
    [opened, open] = state(-1),
    [over, hover] = state(-1),
    [focus, point] = state(-1);
  const flash = useRef(null),
    pulse = useRef([]),
    nodes = useRef([]),
    back = useRef(null),
    popup = useRef(null),
    byKey = useRef(false);
  useEffect(() => {
    const start = performance.now() - 473;
    const tick = () =>
      update(
        Math.min(720, (((performance.now() - start) % 28850) * 720) / 24180),
      );
    tick();
    const t = setInterval(tick, 70);
    return () => clearInterval(t);
  }, []);
  const fmt = (s) => {
    let v = Math.round(s);
    return v < 60
      ? v + "s"
      : Math.floor(v / 60) + "m " + String(v % 60).padStart(2, "0") + "s";
  };
  const tokens = (n) =>
    n < 1000
      ? Math.round(n) + ""
      : (n < 10000 ? Math.round(n / 100) / 10 : Math.round(n / 1000)) + "K";
  const records = names.map(() => ({ time: 0, total: 0, count: 0, note: "" }));
  let left = now,
    phase = 0,
    progress = 0;
  for (let [j, seconds, size, doing, done] of runs) {
    const current = records[j],
      fraction = Math.min(1, left / seconds);
    current.time += seconds * fraction;
    current.total += size * fraction;
    current.note = fraction < 1 ? doing : done;
    current.count++;
    if (fraction < 1) {
      progress = fraction;
      break;
    }
    left -= seconds;
    phase++;
  }
  const complete = phase === runs.length,
    idx = complete ? 5 : runs[phase][0];
  const status = complete ? "Done" : "Running · " + names[idx];
  const iteration =
    1 + Number(phase >= 3) + Number(phase >= 5) + Number(phase >= 8);
  const total = records.reduce((v, s) => v + s.total, 0);
  const rollbacks = [
    Number(phase >= 3) + Number(phase >= 5),
    Number(phase >= 8),
    0,
  ];
  const stage = (j) => (idx === j ? "Running" : j < idx ? "Done" : "Queued");
  const result = (j) => {
    if (j === 3) return phase < 2 ? "pending" : "passed";
    if (j === 4) return complete ? "passed" : "pending";
    if (phase < 3) return "pending";
    if ((j === 0 && phase < 5) || (j === 2 && phase < 7)) return "failed";
    return "passed";
  };
  const source = (j) => (j < 3 ? 2 : j === 3 ? 1 : 4);
  const details = (j) =>
    j === 3
      ? "Build · Vercel · npm run build"
      : j === 4
        ? "Security · GitHub · npm audit, semgrep"
        : j === 0
          ? "QA · iPhone 15 viewport · Chrome"
          : "QA · Desktop · Chrome";
  const log = (j) =>
    j === 3
      ? "vite v7.2 building for production…\n✓ 412 modules transformed\ndist/checkout.js 84.1 kB\n✓ built in 3.8s"
      : "$ npm audit --omit=dev\nfound 0 vulnerabilities\n$ semgrep --config auto src/api\n✓ 0 findings in 18 files";
  const taskLabel = (j) => {
    const m = records[j];
    return (
      names[j] +
      ", step " +
      (j + 1) +
      " of 5: " +
      stage(j) +
      ", " +
      jobs[j][1] +
      (m.note ? ". " + m.note : "") +
      (m.time >= 0.5
        ? ". " + fmt(m.time) + ", " + tokens(m.total) + " tokens"
        : "") +
      (m.count > 1 ? ", ran " + m.count + " times" : "") +
      ". Tools: " +
      jobs[j][4].map((t) => t[1]).join(", ")
    );
  };
  const active = over >= 0 && over < 8 ? over : focus >= 0 ? focus : opened;
  const related = (j) =>
    active < 0 ||
    active >= 8 ||
    (active < 5 && active === j) ||
    (active >= 5 && (j === 1 || j === active - 3));
  const linkHot = (j) =>
    active < 0 ||
    active >= 8 ||
    active === 1 ||
    active === 2 + j ||
    active === 5 + j;
  const ic = (n, k = 0) => (
    <i className="dlIcon" key={k} aria-hidden="true">
      {n === 6 ? (
        <i className="dlChrome" />
      ) : n === 10 ? (
        <i className="dlCog" />
      ) : (
        <Brand n={n} z={10} />
      )}
    </i>
  );
  const badge = (j) => (
    <i
      aria-hidden="true"
      className={"dlDots dlD" + j}
      style={{ color: jobs[j][3] }}
    />
  );
  useLayoutEffect(() => {
    if (opened >= 0 && byKey.current)
      back.current?.focus({ preventScroll: true });
  }, [opened]);
  function close() {
    open(-1);
    nodes.current[opened]?.focus({ preventScroll: true });
  }
  useEffect(() => {
    if (opened === -1) return;
    const outside = (e) => {
      if (
        !popup.current?.contains(e.target) &&
        !nodes.current[opened]?.contains(e.target)
      )
        open(-1);
    };
    const key = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        e.preventDefault();
        close();
      }
    };
    window.addEventListener("keydown", key, true);
    document.addEventListener("pointerdown", outside);
    return () => {
      window.removeEventListener("keydown", key, true);
      document.removeEventListener("pointerdown", outside);
    };
  }, [opened]);
  function props(id, label) {
    return {
      "aria-label": label,
      "aria-expanded": opened === id,
      ref: (b) => {
        nodes.current[id] = b;
      },
      onClick: (e) => {
        byKey.current = e.detail === 0;
        open(opened === id ? -1 : id);
      },
      onPointerEnter: () => hover(id),
      onPointerLeave: () => hover(-1),
      onFocus: () => point(id),
      onBlur: () => point(-1),
      onKeyDown: (e) => {
        if (e.key === "Escape") e.stopPropagation();
        if (id > 4) return;
        const next = {
          ArrowLeft: id - 1,
          ArrowUp: id - 1,
          ArrowRight: id + 1,
          ArrowDown: id + 1,
          Home: 0,
          End: 4,
        }[e.key];
        if (next !== undefined) {
          e.preventDefault();
          nodes.current[Math.max(0, Math.min(4, next))]?.focus({
            preventScroll: true,
          });
        }
      },
    };
  }
  useLayoutEffect(() => {
    if (phase === 0 || complete) return;
    if ([3, 5, 8].includes(phase)) {
      const k = phase === 8 ? 1 : 0;
      if (phase !== 5)
        pulse.current[k]?.animate(
          [
            { strokeDashoffset: 9, opacity: 0 },
            { opacity: 1, offset: 0.18 },
            { strokeDashoffset: -105, opacity: 0 },
          ],
          { duration: 560, delay: (0.36 + k * 0.05) * 1000 },
        );
    } else
      flash.current?.animate(
        [
          { opacity: 0, strokeDashoffset: 11 },
          { opacity: 1, offset: 0.3 },
          { opacity: 0, strokeDashoffset: -100 },
        ],
        { duration: 240, delay: (0.56 + (idx - 1) * 0.05) * 1000 },
      );
  }, [phase]);
  const item = opened - 8,
    curve = opened - 5,
    selected = records[opened];
  const title = names[opened] || feedback[curve] || files[item];
  const w = item >= 0 ? 360 : 264;
  const h = selected
    ? [206, 279, 239, 219, 239][opened] - (selected.note ? 0 : 24)
    : item >= 0
      ? item < 3 || result(item) === "pending"
        ? 314
        : item === 3
          ? 211
          : 194
      : rollbacks[curve]
        ? [160, 140, 91][curve]
        : 91;
  const pos = [28, 153, 315, 477, 602, 234, 310, 386, 28, 107, 267, 427, 506][
    opened
  ];
  const checkpoint = (j) =>
    result(j) === "pending" ? null : (
      <small data-result={result(j)}>
        {result(j) === "passed" ? "Pass" : "Fail"}
      </small>
    );
  const art = (j) =>
    result(j) === "pending" ? null : j > 2 ? (
      <pre>
        {log(j)
          .split("\n")
          .map((line, k) => (
            <React.Fragment key={k}>
              <span data-ok={line.includes("✓") || line.startsWith("found 0")}>
                {line}
              </span>
              {k < 3 ? "\n" : ""}
            </React.Fragment>
          ))}
      </pre>
    ) : (
      <div
        data-failed={result(j) === "failed"}
        className={"dlSite " + (j === 0 ? "dlPhone" : "")}
        aria-hidden="true"
      >
        <i />
        <div>
          <section>
            <i />
            <b />
            <i />
            <i />
          </section>
          <section>
            <i />
            <b />
            <b />
          </section>
        </div>
      </div>
    );
  return (
    <div className="dlDesk">
      <div className="dlFrame" />
      <header className="dlTitle">
        <b>Dev loop</b>
        {ic(1)}shop · feat/coupons
        <span />
        Iteration {iteration}
        {now >= 0.5 && (
          <>
            <span>{fmt(now)}</span>
            <span>{tokens(total)} tokens</span>
          </>
        )}
        <strong
          role="status"
          data-done={complete}
          style={{ width: [105, 108, 98, 121, 127, 44][idx] }}
        >
          {status}
        </strong>
      </header>
      {records.map((m, j) => (
        <React.Fragment key={j}>
          <button
            {...props(j, taskLabel(j))}
            className="dlNode"
            data-state={stage(j)}
            style={{
              left: [52, 214, 375, 537, 698][j],
              opacity: active >= 5 && active < 8 && !related(j) ? 0.45 : 1,
            }}
          >
            <header>
              {badge(j)}
              <b>{names[j]}</b>
              {ic(jobs[j][2])}
              <i className="dlFlag">{j < idx && <G n={12} z={8} />}</i>
            </header>
            <span>{m.note || "Waiting for its turn"}</span>
            <footer>
              {m.total >= 1 ? tokens(m.total) + " tokens" : "–"}
              <div>{jobs[j][4].map(([n], k) => ic(n, k))}</div>
            </footer>
            {idx === j && (
              <div className="dlProgress">
                <i style={{ width: progress * 100 + "%" }} />
              </div>
            )}
          </button>
          {j < 4 && <i className="dlArrow" style={{ left: 202 + 161.5 * j }} />}
        </React.Fragment>
      ))}
      <svg
        className="dlWires"
        width="894"
        height="323"
        fill="none"
        strokeWidth="1.5"
      >
        {[0, 1, 2].map((j) => {
          const y = 239 + j * 26,
            x = 271.5 - j * 10,
            end = 461 + 161.5 * j;
          const d =
            "M" +
            end +
            " 215V" +
            (y - 4) +
            "Q" +
            end +
            " " +
            y +
            " " +
            (end - 4) +
            " " +
            y +
            "H" +
            (x + 4) +
            "Q" +
            x +
            " " +
            y +
            " " +
            x +
            " " +
            (y - 4) +
            "V219";
          const color =
            curve === j || over === j + 5
              ? "#888"
              : rollbacks[j]
                ? "#b5b5b5"
                : "#d7d7d7";
          return (
            <g
              key={j}
              stroke="currentColor"
              style={{ color }}
              opacity={linkHot(j) ? 1 : 0.35}
            >
              <path d={d} />
              <path
                ref={(p) => {
                  pulse.current[j] = p;
                }}
                opacity="0"
                d={d}
                stroke="#1789ff"
                pathLength="100"
                strokeDasharray="12 115"
              />
              <path
                d={"M" + (x - 3.5) + " 221l3.5 -6 3.5 6Z"}
                fill={color}
                stroke="none"
              />
            </g>
          );
        })}
        {idx > 0 && idx < 5 && (
          <path
            ref={flash}
            stroke="#278dff"
            d={"M" + (56 + 161.5 * idx - 20) + " 163h14"}
            opacity="0"
            pathLength="100"
            strokeDasharray="12 115"
          />
        )}
      </svg>
      {feedback.map((s, j) => (
        <button
          key={s}
          className="dlBack"
          style={{
            left: [316, 377, 471][j],
            width: [100, 130, 94][j],
            top: 229 + 26 * j,
            opacity: linkHot(j) ? 1 : 0.35,
          }}
          data-used={!!rollbacks[j]}
          {...props(
            5 + j,
            s +
              ": " +
              names[j + 2] +
              " back to Build, " +
              (rollbacks[j]
                ? rollbacks[j] + " time" + (rollbacks[j] > 1 ? "s" : "")
                : "never"),
          )}
        >
          {s}{" "}
          <b
            key={rollbacks[j]}
            className={rollbacks[j] ? "dlBounce" : undefined}
          >
            {rollbacks[j]}×
          </b>
        </button>
      ))}
      <div className="dlArtifacts">
        <b>Artifacts</b> 5
      </div>
      {files.map((s, j) => (
        <button
          key={s}
          {...props(j + 8, s + ", from " + names[source(j)] + ", " + result(j))}
          className="dlOutput"
          style={{ left: 52 + 160 * j, opacity: related(source(j)) ? 1 : 0.4 }}
        >
          <div className="dlThumb">
            {art(j)}
            {checkpoint(j)}
          </div>
          <b>
            {ic([6, 6, 6, 13, 1][j])}
            {s}
          </b>
          <span>
            {result(j) === "pending" ? "Pending" : j < 3 ? "Screenshot" : "Log"}{" "}
            · {names[source(j)]}
          </span>
        </button>
      ))}
      {opened >= 0 && (
        <section
          ref={popup}
          className="dlPopup"
          role="dialog"
          aria-label={title}
          key={opened}
          data-file={item >= 0}
          data-route={curve >= 0 && curve < 3}
          style={{
            width: w,
            height: h,
            left: pos,
            top: item >= 0 ? 533 : selected ? 217 : 257 + curve * 26,
          }}
        >
          <header>
            {selected ? (
              <>
                <small data-result={stage(opened)}>{stage(opened)}</small>Step{" "}
                {opened + 1} of 5
              </>
            ) : item >= 0 ? (
              <>
                <small>{item < 3 ? "Screenshot" : "Log"}</small>
                {checkpoint(item)}
              </>
            ) : (
              <>
                <small>Went back</small>
                {rollbacks[curve] ? rollbacks[curve] + "×" : "Never"}
              </>
            )}
            <button ref={back} aria-label="Close" onClick={close}>
              <G n={17} z={12} />
            </button>
          </header>
          <b>{title}</b>
          {selected ? (
            <>
              <div className="dlModel">
                {badge(opened)}
                {jobs[opened][0]} {ic(jobs[opened][2])}
                {jobs[opened][1]}
              </div>
              {selected.note && <p>{selected.note}</p>}
              {jobs[opened][4].map(([n, txt]) => (
                <div key={txt} className="dlTool">
                  {ic(n)}
                  {txt}
                </div>
              ))}
              <footer>
                <div>
                  Time<b>{selected.time >= 0.5 ? fmt(selected.time) : "–"}</b>
                </div>
                <div>
                  Tokens
                  <b>
                    {selected.total >= 1
                      ? Math.round(selected.total).toLocaleString("en-US")
                      : "–"}
                  </b>
                </div>
                <div>
                  Ran<b>{selected.count ? selected.count + "×" : "Not yet"}</b>
                </div>
              </footer>
              {opened !== 0 && (
                <div className="dlHistory">
                  {feedback.map((s, j) =>
                    opened === 1 || opened === j + 2 ? (
                      <div key={s}>
                        {names[j + 2]} <G n={21} z={11} /> Build
                        <span>{rollbacks[j]}×</span>
                      </div>
                    ) : null,
                  )}
                </div>
              )}
            </>
          ) : item >= 0 ? (
            <>
              <p>{details(item)}</p>
              <div
                className="dlFull"
                data-log={item > 2 && result(item) === "passed"}
              >
                {item === 3 && result(3) === "passed" && (
                  <pre>$ npm run build</pre>
                )}
                {art(item)}
              </div>
            </>
          ) : (
            <>
              <div className="dlTool">
                {names[curve + 2]} <G n={21} z={11} /> Build
              </div>
              {rollbacks[curve] > 0 && (
                <div className="dlHistory">
                  {reasons[curve]
                    .slice(0, rollbacks[curve])
                    .map((reason, j) => (
                      <div key={j}>
                        #{j + 1} {reason}
                      </div>
                    ))}
                </div>
              )}
            </>
          )}
        </section>
      )}
    </div>
  );
}

function AppDirectory({ names, groups, category, links, busy, toggle, mark }) {
  const [group, Gp] = state(0),
    [query, Q] = state(""),
    [filter, F] = state(0),
    [show, M] = state(false);
  const panel = useRef(null),
    trigger = useRef(null),
    area = useRef(null);
  const filters = ["All apps", "Connected", "Not connected"];
  const categories = ["Essentials", "All apps", ...groups];
  const descriptions = split(
    "Receive alerts and take action directly from Slack channels.|Create pages from records and sync project docs in both directions.|Track customer feedback as issues through each release.|Link design frames to tasks and preview them inline.|Check deploy status and link pull requests to tasks.|Keep invoices, customers and subscriptions in sync.|Build no-code workflows across thousands of apps and triggers.|Sync contacts, companies and deals with your CRM.|Launch meetings from a record and store a recording link.|Share product updates in community channels.|Record scheduled meetings along with booking answers.|Review upcoming meetings in each contact’s timeline.|Design multi-step automations with filters and branches.|Report on product usage and send events.|Explore the campaigns and pages behind new signups.|Manage subscriptions, tax and checkout for your store.|Attach files and link shared folders to your work.|Choose and preview files from Drive without downloads.|Turn form answers into records as they arrive.|Update issue status and assignees in your Jira projects.|Read customer conversations and reply in one place.|Keep tables, bases and fields in sync automatically.",
  );
  const phrase = query.trim(),
    maker = (s) =>
      s.startsWith("Google") ? "Google" : s === "Jira" ? "Atlassian" : s;
  const visible = names.filter(
    (s, j) =>
      (phrase
        ? [s, maker(s), descriptions[j]]
            .join(" ")
            .toLowerCase()
            .includes(phrase.toLowerCase())
        : group === 0
          ? j < 8
          : group === 1 || category[j].includes(group - 2)) &&
      (!filter || links.includes(s) === (filter === 1)),
  );
  const more = group === 0 && !filter && !phrase;
  const close = () => {
    M(false);
    trigger.current?.focus({ preventScroll: true });
  };
  useLayoutEffect(() => {
    if (!show) return;
    panel.current.children[filter]?.focus({ preventScroll: true });
    const outside = (e) => {
      if (!area.current?.contains(e.target)) M(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [show]);
  function keys(e) {
    const k = e.key;
    if (k === "Tab") {
      M(false);
      return;
    }
    if (!["Escape", "ArrowUp", "ArrowDown", "Home", "End"].includes(k)) return;
    e.preventDefault();
    e.stopPropagation();
    if (k === "Escape") return close();
    const items = Array.from(panel.current.children),
      j = items.indexOf(document.activeElement);
    items[
      k === "Home" ? 0 : k === "End" ? 2 : (j + (k === "ArrowUp" ? 2 : 1)) % 3
    ].focus();
  }
  const pattern = group + "|" + phrase + "|" + filter;
  const rows = Math.ceil((visible.length + Number(more)) / 3);
  return (
    <div
      className="directory"
      style={{ height: Math.max(520, 197 + rows * 127.5) }}
    >
      <div className="dirTitle">
        <strong>Integrations</strong>
        <span>{links.length} connected</span>
      </div>
      <div className="dirLead">
        Connect the tools your team already works in.{" "}
        <a href="#" onClick={(e) => e.preventDefault()}>
          Learn more
        </a>
      </div>
      <div className="dirBar">
        <label>
          <G n={0} z={12} />
          <input
            type="search"
            placeholder="Search apps"
            value={query}
            onChange={(e) => Q(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.stopPropagation();
                e.preventDefault();
                Q("");
              }
            }}
          />
        </label>
        <div ref={area} className="dirFilters">
          <button
            ref={trigger}
            className={filter ? "chosen" : ""}
            aria-haspopup="menu"
            aria-expanded={show}
            onKeyDown={(e) => {
              if (["ArrowDown", "ArrowUp"].includes(e.key)) {
                e.preventDefault();
                M(true);
              }
            }}
            onClick={() => M(!show)}
          >
            <G n={18} z={11} />
            {filter ? filters[filter] : "Filter"}
          </button>
          {show && (
            <div
              ref={panel}
              role="menu"
              aria-label="Show"
              tabIndex={-1}
              onKeyDown={keys}
            >
              {filters.map((s, j) => (
                <button
                  key={s}
                  role="menuitemradio"
                  tabIndex={-1}
                  aria-checked={filter === j}
                  onClick={() => {
                    F(j);
                    close();
                  }}
                >
                  {s}
                  {j === filter && <G n={12} z={11} />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="dirBody">
        <div className="dirRail">
          {categories.map((s, j) => (
            <button
              key={s}
              className={!phrase && j === group ? "selected" : ""}
              onClick={() => {
                Gp(j);
                Q("");
              }}
            >
              <G
                n={[22, 22, 8, 16, 31, 5, 13, 33, 4, 14, 1, 6, 29][j]}
                z={11}
              />
              {s}
              <span>
                {j === 0
                  ? 8
                  : j === 1
                    ? names.length
                    : category.filter((a) => a.includes(j - 2)).length}
              </span>
            </button>
          ))}
        </div>
        <div>
          <strong className="dirHead">
            {phrase ? "Results for “" + phrase + "”" : categories[group]}{" "}
            <span>{visible.length}</span>
          </strong>
          <div key={pattern} className="dirCards">
            {visible.map((s, j) => {
              const linked = links.includes(s),
                pending = busy.includes(s);
              return (
                <div
                  key={s}
                  className="dirCard"
                  style={{ animationDelay: Math.min(12, j) * 30 + "ms" }}
                >
                  <div className="dirBrand">
                    <div aria-hidden="true">{mark(s)}</div>
                    <div>
                      <strong>{s}</strong>
                      <span>By {maker(s)}</span>
                    </div>
                  </div>
                  <p>{descriptions[names.indexOf(s)]}</p>
                  <button
                    className={
                      "dirAction " +
                      (pending ? "pending" : linked ? "linked" : "")
                    }
                    aria-label={(linked ? "Disconnect " : "Connect ") + s}
                    aria-busy={pending || undefined}
                    onClick={() => toggle(s)}
                  >
                    {pending ? (
                      <>
                        <i className="connectingRing" aria-hidden="true" />
                        Connecting…
                      </>
                    ) : linked ? (
                      <>
                        <G n={24} z={10} />
                        <span>Connected</span>
                        <span>Disconnect</span>
                      </>
                    ) : (
                      "Connect"
                    )}
                  </button>
                </div>
              );
            })}
            {more && (
              <div
                className="dirCard discover"
                style={{ animationDelay: "210ms" }}
              >
                <strong>Discover more</strong>
                <span>+14 apps</span>
                <div aria-hidden="true">
                  {[18, 22, 19].map((n) => (
                    <Brand key={n} n={n} z={19} />
                  ))}
                </div>
                <button onClick={() => Gp(1)}>
                  View all <G n={21} z={10} />
                </button>
              </div>
            )}
            {!visible.length && (
              <div className="dirEmpty">
                No apps match.
                <button
                  onClick={() => {
                    F(0);
                    Q("");
                  }}
                >
                  Clear search
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Disclosure({ i }) {
  const [lock, L] = state([56, 57, 58].includes(i)),
    [hover, H] = state(false),
    [skip, K] = state(false);
  const auto = [32, 105, 138].includes(i),
    show = lock || (auto && hover && !skip);
  const [metric, M] = state(0),
    [winner, W] = state(-1),
    [person, F] = state(-1),
    [done, D] = state([0, 1]),
    [focus, A] = state(-1),
    [back, Y] = state(false);
  const names = {
    32: "Pricing launch",
    34: "Agent health",
    36: "Checkout failures",
    56: "Prepare launch",
    57: "Pricing page",
    58: "In progress",
    105: "Checkout conversion",
    138: "Onboarding flow",
  };
  const summary = {
    32: "3 agents",
    34: "98.6% success",
    36: back ? "Rolled back" : "12 errors",
    56: "3 agents · Running",
    57: "2 of 4 steps",
    58: "2 tasks",
    105: winner < 0 ? "A / B  ·  +12%" : "Winner " + (winner ? "B" : "A"),
    138: done.length + " of 4 done",
  };
  function toggle() {
    if (lock) {
      L(false);
      K(true);
    } else L(true);
  }
  return (
    <div
      className={"disclosure d" + i}
      onMouseEnter={() => H(true)}
      onMouseLeave={() => {
        H(false);
        K(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          K(true);
          L(false);
          e.stopPropagation();
        }
      }}
    >
      <button className="disHead" aria-expanded={show} onClick={toggle}>
        {i === 32 || i === 58 ? (
          <R s={{ gap: 2 }}>
            {series(3, (j) => (
              <Brand key={j} n={[1, 7, 9][j]} />
            ))}
          </R>
        ) : i === 138 ? (
          <svg width="38" height="38" viewBox="0 0 40 40">
            {series(4, (j) => (
              <circle
                key={j}
                cx="20"
                cy="20"
                r="16"
                stroke={focus === j ? col[1] : done.includes(j) ? col[0] : line}
                strokeWidth={focus === j ? 6 : 4}
                fill="none"
                pathLength="100"
                strokeDasharray="22 78"
                transform={"rotate(" + (90 * j - 90) + " 20 20)"}
              />
            ))}
          </svg>
        ) : (
          <Bot n={i} />
        )}
        <V s={{ gap: 2 }}>
          <b>{names[i]}</b>
          <small>{summary[i]}</small>
        </V>
        {space}
        {[34, 36, 105].includes(i) && (
          <div style={{ width: 95 }}>
            <MiniBars
              n={18}
              h={24}
              color={i === 36 && !back ? col[6] : col[3]}
            />
          </div>
        )}
        <span
          style={{
            transition: "rotate var(--swap)",
            rotate: show ? "180deg" : "0deg",
          }}
        >
          <G n={15} />
        </span>
      </button>
      <div className="reveal" aria-hidden={!show} inert={!show}>
        <div>
          {i === 105 ? (
            <Box>
              <Tabs labels="Conversion|Revenue" v={metric} set={M} />
              <Trends n={2} h={120} seed={metric} />
              {["A", "B"].map((s, j) => (
                <B
                  c={j === winner ? "sel row" : "row"}
                  key={s}
                  act={() => W(j)}
                >
                  Variant {s}
                  {space}
                  <NumberTicker
                    duration={380}
                    value={(metric ? 335 : 17) + j * (metric ? 58 : 2)}
                  />
                  {metric ? " $" : "%"}　{winner === j ? "✓ Winner" : "Pick"}
                </B>
              ))}
            </Box>
          ) : i === 138 ? (
            <Box>
              <R>
                <B act={() => F(-1)}>All</B>
                {series(3, (j) => (
                  <B key={j} c={j === person ? "sel" : ""} act={() => F(j)}>
                    <Face n={j} />
                  </B>
                ))}
              </R>
              {map(
                "Create wireframes|Review copy|Publish assets|QA review",
                (s, j) =>
                  (person < 0 || person === j % 3) && (
                    <B
                      key={s}
                      c="row"
                      onMouseEnter={() => A(j)}
                      onMouseLeave={() => A(-1)}
                      act={() =>
                        D(
                          done.includes(j)
                            ? done.filter((a) => a !== j)
                            : [...done, j],
                        )
                      }
                    >
                      <Face n={j % 3} />
                      {s}
                      {space}
                      {done.includes(j) ? "✓ Done" : "To do"}
                    </B>
                  ),
              )}
            </Box>
          ) : (
            <>
              <Widget i={i} />
              {i === 36 && (
                <B act={() => Y(!back)}>{back ? "Restore" : "Roll back"}</B>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
function Island() {
  const [open, O] = state(false),
    [run, Ru] = state(0),
    t = useClock(run ? 0 : 1000);
  return (
    <V c="center">
      <B
        style={{ borderRadius: 40, padding: 14 }}
        aria-expanded={open}
        act={() => O(!open)}
      >
        <Bot />
        <span key={Math.floor(t / 3)} className="appear">
          {
            ["Reading files", "Building the page", "Checking changes"][
              Math.floor(t / 3) % 3
            ]
          }
        </span>{" "}
        · {t}s
      </B>
      {open && (
        <Box c="appear" s={{ width: 352 }}>
          {series(3, (j) => (
            <Head key={j} a={jobs[j + 1]} icon={<Bot n={j + 1} />} />
          ))}
          <R>
            <Tag n={[0, 4, 3][run]}>
              {["Running", "Paused", "Stopped"][run]}
            </Tag>
            {space}
            <B act={() => Ru(run ? 0 : 1)}>{run ? "Resume" : "Pause"}</B>
            <B act={() => Ru(2)}>Stop</B>
          </R>
        </Box>
      )}
    </V>
  );
}
function Steps({ i }) {
  const plan = i === 48,
    initial = plan
      ? [
          "Read the brief",
          "Gather numbers",
          "Draft the update",
          "Send for review",
        ]
      : ["Refund order #8821", "Reply to Maya", "Check payment"];
  const [rows, L] = state(initial),
    [on, O] = state(plan),
    [step, S] = state(-1),
    [bad, F] = state(false),
    [retry, T] = state(false),
    [draft, D] = state("");
  const running = step >= 0 && step < rows.length && !bad;
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(
      () => (step === 2 && !retry ? F(true) : S(step + 1)),
      1300,
    );
    return () => clearTimeout(timer);
  }, [running, step, retry]);
  function move(a, b) {
    if (
      !Number.isInteger(a) ||
      a < 0 ||
      b < 0 ||
      a >= rows.length ||
      b >= rows.length ||
      running
    )
      return;
    const next = rows.slice();
    next.splice(b, 0, ...next.splice(a, 1));
    L(next);
    S(-1);
    F(false);
  }
  function add() {
    if (draft.trim()) {
      L([...rows, draft.trim()]);
      D("");
      S(-1);
    }
  }
  return (
    <Box>
      <Head a={plan ? "Prepare the Q3 board update" : "Lumen"} icon={<Bot />}>
        <small>
          {rows.length} {plan ? "steps" : "jobs"}
        </small>
      </Head>
      {rows.slice(0, on ? rows.length : 1).map((s, j) => (
        <R
          key={j}
          c={"soft appear " + (!on ? "piled" : "")}
          draggable={!running && on}
          onDragStart={(e) => e.dataTransfer.setData("text/plain", String(j))}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            move(parseInt(e.dataTransfer.getData("text/plain")), j);
          }}
        >
          <span style={{ cursor: "grab" }}>⠿</span>
          {plan ? (
            <input
              className="grow"
              disabled={running}
              value={s}
              onChange={(e) =>
                L(rows.map((v, k) => (j === k ? e.target.value : v)))
              }
            />
          ) : (
            <b>{s}</b>
          )}
          {space}
          {step >= j ? (
            <Tag n={step > j ? 1 : bad ? 3 : 0} />
          ) : (
            <small>{j + 1}m</small>
          )}
          {on && !running && (
            <>
              <B aria-label="Move up" disabled={!j} act={() => move(j, j - 1)}>
                ↑
              </B>
              <B
                aria-label="Remove step"
                act={() => {
                  L(rows.filter((_, k) => k !== j));
                  F(false);
                  S(-1);
                }}
              >
                ×
              </B>
            </>
          )}
        </R>
      ))}
      {!plan ? (
        <B aria-expanded={on} act={() => O(!on)}>
          {on ? "Show less" : "Show all"}
        </B>
      ) : (
        <R>
          <input
            disabled={running}
            className="grow"
            value={draft}
            placeholder="Add a step"
            onChange={(e) => D(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && add()}
          />
          <B disabled={running} act={add}>
            ＋
          </B>
          <B
            dark
            disabled={!rows.length}
            act={() => {
              if (bad) {
                T(true);
                F(false);
              } else {
                S(running ? -1 : 0);
                T(false);
              }
            }}
          >
            {bad
              ? "Retry"
              : running
                ? "Cancel"
                : step === rows.length
                  ? "Run again"
                  : "Run plan"}
          </B>
        </R>
      )}
    </Box>
  );
}
function ToastDemo() {
  const [list, L] = state([{ id: 1, text: "Draft saved" }]),
    [open, O] = state(false),
    x = useRef(0);
  const drop = (id) => L((a) => a.filter((b) => b.id !== id));
  function add(sync) {
    let id = Date.now();
    L((a) => [
      { id, text: sync ? "Syncing…" : "Draft saved" },
      ...a.slice(0, 3),
    ]);
    if (sync)
      setTimeout(
        () =>
          L((a) =>
            a.map((b) => (b.id === id ? { id, text: "Sync complete" } : b)),
          ),
        760,
      );
  }
  useEffect(() => {
    if (!list.length || open) return;
    let t = setTimeout(() => drop(list.at(-1).id), 4000);
    return () => clearTimeout(t);
  }, [open, list]);
  return (
    <V>
      <R c="center">
        <B act={() => add(false)}>Save draft</B>
        <B act={() => add(true)}>Sync</B>
      </R>
      <div
        style={{
          height: open ? Math.max(100, list.length * 66) : 105,
          position: "relative",
          transition: "height 320ms",
        }}
        onMouseEnter={() => O(true)}
        onMouseLeave={() => O(false)}
      >
        {list.map(({ id, text }, j) => (
          <Box
            key={id}
            c="appear"
            s={{
              position: "absolute",
              width: "100%",
              touchAction: "pan-y",
              top: j * (open ? 66 : 11),
              zIndex: 5 - j,
              padding: 10,
              scale: open ? 1 : 1 - j * 0.045,
              transition: "scale 440ms,top 320ms,translate 160ms",
            }}
            onPointerDown={(e) => {
              if (!e.target.closest("button")) {
                x.current = e.clientX;
                e.currentTarget.setPointerCapture(e.pointerId);
              }
            }}
            onPointerMove={(e) => {
              if (e.currentTarget.hasPointerCapture(e.pointerId))
                e.currentTarget.style.translate =
                  e.clientX - x.current + "px 0";
            }}
            onPointerUp={(e) => {
              if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                if (Math.abs(e.clientX - x.current) > 68) drop(id);
                e.currentTarget.style.translate = "0 0";
              }
            }}
          >
            <Head a={text} icon={<G n={text.includes("…") ? 16 : 12} />}>
              <B act={() => drop(id)}>×</B>
            </Head>
          </Box>
        ))}
      </div>
    </V>
  );
}

const sheetCol = (n) => String.fromCharCode(65 + n);
const cellName = (r, c) => sheetCol(c) + (r + 1);
const sheetData = () =>
  [
    ["Channel", "Weekly", "Weeks", "Total"],
    ["Search", "1,200", "6", "=B2*C2"],
    ["Social", "800", "6", "=B3*C3"],
    ["Newsletter", "300", "4", "=B4*C4"],
    ["Events", "2,500", "1", "=B5*C5"],
    ["Total", "=SUM(B2:B5)", "", "=SUM(D2:D5)"],
    [],
    [],
    [],
    [],
  ].map((a, j) =>
    Array.from({ length: 6 }, (_, k) => ({
      text: a[k] || "",
      bold: j === 0 || j === 5,
      fmt: j && k === 3 ? "Currency" : "General",
    })),
  );
function cellNumber(rows, r, c, seen = new Set()) {
  const key = cellName(r, c);
  if (seen.has(key) || !rows[r]?.[c]) return NaN;
  const val = rows[r][c].text;
  if (!val.startsWith("=")) return Number(val.replaceAll(",", ""));
  const trail = new Set(seen);
  trail.add(key);
  const get = (l, k) =>
    cellNumber(rows, Number(k) - 1, l.charCodeAt(0) - 65, trail);
  const sum = val.toUpperCase().match(/^=SUM\(([A-Z])(\d+):([A-Z])(\d+)\)$/);
  if (sum) {
    let total = 0;
    for (let j = +sum[2]; j <= Math.min(rows.length, +sum[4]); j++)
      for (let col = sum[1].charCodeAt(0); col <= sum[3].charCodeAt(0); col++)
        total += get(String.fromCharCode(col), j);
    return total;
  }
  const pair = val
    .toUpperCase()
    .match(/^=([A-Z])(\d+)(?:([+*/-])([A-Z])(\d+))?$/);
  if (!pair) return NaN;
  const a = get(pair[1], pair[2]);
  if (!pair[3]) return a;
  const b = get(pair[4], pair[5]);
  return { "+": a + b, "-": a - b, "*": a * b, "/": a / b }[pair[3]];
}
function shownCell(rows, r, c) {
  const { text, fmt } = rows[r][c],
    num = cellNumber(rows, r, c);
  if (!text) return "";
  if (!Number.isFinite(num)) return text.startsWith("=") ? "#REF!" : text;
  if (fmt === "Currency")
    return num.toLocaleString("en-US", { style: "currency", currency: "USD" });
  if (fmt === "Percent") return Math.round(num * 100) + "%";
  return fmt === "Number"
    ? num.toLocaleString("en-US")
    : text.startsWith("=")
      ? num.toLocaleString("en-US")
      : text;
}
function ToolEditor({ item, current, flat }) {
  const uid = useId(),
    [edited, Edited] = state(false),
    [styleLabel, StyleLabel] = state("Text");
  const sheet = item.type === 3,
    title = toolPages[item.type];
  const [history, Stack] = state(() => [sheetData()]),
    [step, Step] = state(0),
    [at, At] = state([1, 0]),
    [address, Address] = state("A2"),
    [draft, Draft] = state(null),
    [announce, Say] = state("");
  const [menu, Menu] = state(""),
    [tool, Tool] = state(0),
    [block, Block] = state(1),
    [pressed, Press] = state(""),
    [summary, Summary] = state("");
  const rows = history[step],
    [r, c] = at,
    cell = rows[r][c],
    col = sheetCol(c);
  const buttons = useRef([]),
    popup = useRef(),
    editor = useRef(),
    table = useRef(),
    input = useRef(),
    selected = useRef(null);
  const controls = sheet
    ? [
        "Undo",
        "Redo",
        "Bold",
        "Number format",
        "Sort A to Z by " + col,
        "Sort Z to A by " + col,
        "Rows and columns",
      ]
    : [
        "Undo",
        "Redo",
        "Block style",
        "Bold",
        "Italic",
        "Underline",
        "Link",
        "More formatting",
      ];
  const icons = sheet
    ? ["↶", "↷", "B", "Aa⌄", "A↓", "Z↓", "▦⌄"]
    : ["↶", "↷", "T⌄", "B", "I", "U", "🔗", "···⌄"];
  const opts = {
    "Block style": ["Text", "Heading 1", "Heading 2", "Heading 3", "Quote"],
    "More formatting": [
      "Bulleted list Shift+Ctrl+8",
      "Numbered list Shift+Ctrl+7",
      "Checklist Shift+Ctrl+9",
      "Strikethrough Shift+Ctrl+X",
      "Inline code Ctrl+E",
      "Clear formatting",
    ],
    "Number format": ["General", "Number", "Percent", "Currency"],
    "Rows and columns": [
      "Insert row above",
      "Insert column left",
      "Delete row",
      "Delete column",
    ],
  };
  const activeChoice =
    menu === "Block style"
      ? block
      : menu === "Number format"
        ? opts[menu].indexOf(cell.fmt)
        : -1;
  const radio = menu === "Block style" || menu === "Number format";
  useEffect(() => {
    if (!current && sheet) {
      Stack([rows]);
      Step(0);
      Tool(0);
      Say("");
    }
  }, [current]);
  function back() {
    Menu("");
    buttons.current[tool]?.focus({ preventScroll: true });
  }
  useLayoutEffect(() => {
    if (!menu) return;
    const all = popup.current?.querySelectorAll("button,input");
    all?.[Math.max(0, activeChoice)]?.focus({ preventScroll: true });
    const outside = (e) => {
      if (
        !popup.current?.contains(e.target) &&
        !buttons.current[tool]?.contains(e.target)
      )
        Menu("");
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [menu]);
  function navigate(y, x, focus = true) {
    const v = [
      Math.min(rows.length - 1, Math.max(0, y)),
      Math.min(rows[0].length - 1, Math.max(0, x)),
    ];
    At(v);
    Address(cellName(...v));
    Draft(null);
    if (focus) table.current?.focus({ preventScroll: true });
  }
  function save(change, notice) {
    const next = rows.map((row) => row.map((v) => ({ ...v })));
    change(next, next[r][c]);
    Stack(history.slice(0, step + 1).concat([next]));
    Step(step + 1);
    Say(notice || "");
  }
  function editText(value) {
    if (value !== cell.text) save((a, b) => (b.text = value), "");
    Draft(null);
  }
  function gridKey(e) {
    let k = e.key;
    if ((e.ctrlKey || e.metaKey) && ["z", "y", "b"].includes(k.toLowerCase())) {
      e.preventDefault();
      run(k === "b" ? 2 : k === "y" || e.shiftKey ? 1 : 0);
      return;
    }
    if (k === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    const pos = {
      ArrowLeft: [r, c - 1],
      ArrowRight: [r, c + 1],
      ArrowUp: [r - 1, c],
      ArrowDown: [r + 1, c],
      Tab: [r, c + (e.shiftKey ? -1 : 1)],
      Enter: [r + (e.shiftKey ? -1 : 1), c],
      Home: [r, 0],
      End: [r, rows[0].length - 1],
    }[k];
    if (pos) {
      e.preventDefault();
      navigate(...pos);
    } else if (k === "Delete" || k === "Backspace") editText("");
    else if (k === "F2" || (k.length === 1 && !e.ctrlKey && !e.metaKey)) {
      e.preventDefault();
      Draft(k === "F2" ? cell.text : k);
      input.current.focus();
    }
  }
  function updateDoc() {
    const text = editor.current?.innerText || "";
    Summary(
      text.trim().split(/\s+/).filter(Boolean).length +
        " words · " +
        text.length +
        " characters",
    );
  }
  useLayoutEffect(() => {
    if (!sheet) updateDoc();
  }, []);
  function mark(action, value) {
    const el = editor.current;
    if (!el) return;
    el.focus({ preventScroll: true });
    const range = selected.current,
      sel = window.getSelection();
    if (range && el.contains(range.commonAncestorContainer)) {
      sel.removeAllRanges();
      sel.addRange(range);
    }
    document.execCommand(action, false, value);
    updateDoc();
    Edited(true);
    StyleLabel(opts["Block style"][block]);
  }
  function run(j) {
    const name = controls[j];
    Tool(j);
    if (opts[name] || name === "Link") {
      Menu(menu === name ? "" : name);
      return;
    }
    if (!sheet) {
      mark(name.toLowerCase());
      Press(j >= 3 && j < 6 && pressed !== name ? name : "");
      return;
    }
    if (j < 2) {
      if ((j === 0 && !step) || (j === 1 && step === history.length - 1))
        return;
      Step(Math.max(0, Math.min(history.length - 1, step + (j ? 1 : -1))));
      Say(j ? "Redone" : "Undone");
      return;
    }
    if (j === 2) {
      save((a, b) => (b.bold = !b.bold), cell.bold ? "Regular" : "Bold");
      return;
    }
    save(
      (a) => {
        const sorted = a
          .slice(1)
          .filter((row) => row.some((x) => x.text))
          .sort(
            (u, v) =>
              (j === 4 ? 1 : -1) *
              u[c].text.localeCompare(v[c].text, "en", { numeric: true }),
          );
        a.splice(
          1,
          a.length - 1,
          ...sorted,
          ...a.slice(1).filter((row) => !row.some((x) => x.text)),
        );
      },
      "Sorted by column " + col + ", " + (j === 4 ? "A to Z" : "Z to A"),
    );
  }
  function choose(j) {
    const label = opts[menu][j];
    Menu("");
    if (menu === "Block style") {
      Block(j);
      mark("formatBlock", ["p", "h1", "h2", "h3", "blockquote"][j]);
      return;
    }
    if (menu === "More formatting") {
      mark(
        [
          "insertUnorderedList",
          "insertOrderedList",
          "insertUnorderedList",
          "strikeThrough",
          "fontName",
          "removeFormat",
        ][j],
        j === 4 ? "monospace" : undefined,
      );
      return;
    }
    if (menu === "Number format") save((a, b) => (b.fmt = label), label);
    else {
      const blank = () => ({ text: "", bold: false, fmt: "General" });
      save((a) => {
        if (j === 0) a.splice(r, 0, a[0].map(blank));
        if (j === 1 && a[0].length < 26)
          a.forEach((row) => row.splice(c, 0, blank()));
        if (j === 2 && a.length > 1) a.splice(r, 1);
        if (j === 3 && a[0].length > 1) a.forEach((row) => row.splice(c, 1));
      }, label);
      if (j === 2 && r === rows.length - 1) navigate(r - 1, c);
      if (j === 3 && c === rows[0].length - 1) navigate(r, c - 1);
    }
    buttons.current[tool]?.focus();
  }
  function keys(e, j) {
    const k = e.key;
    if (k === "Escape") {
      e.stopPropagation();
      e.preventDefault();
      back();
      return;
    }
    if (menu === "Link") return;
    const inMenu = !!menu && popup.current?.contains(e.target);
    const nodes = inMenu
      ? [...popup.current.querySelectorAll("button")]
      : buttons.current;
    const n = nodes.length,
      idx = inMenu ? nodes.indexOf(document.activeElement) : j;
    const dest = {
      Home: 0,
      End: n - 1,
      [inMenu ? "ArrowUp" : "ArrowLeft"]: (idx + n - 1) % n,
      [inMenu ? "ArrowDown" : "ArrowRight"]: (idx + 1) % n,
    }[k];
    if (dest != null) {
      e.preventDefault();
      e.stopPropagation();
      nodes[dest]?.focus();
    }
    if (!sheet && k === "Tab" && !e.shiftKey && !menu) {
      e.preventDefault();
      Press("");
      StyleLabel(opts["Block style"][block]);
      editor.current?.focus();
    }
  }
  return (
    <>
      <div className="wtBar" role="toolbar">
        {controls.map((name, j) => (
          <div key={name} onKeyDown={(e) => keys(e, j)}>
            <button
              ref={(el) => (buttons.current[j] = el)}
              aria-label={
                flat && name === "Block style" ? name + ": " + styleLabel : name
              }
              title={name}
              aria-disabled={
                sheet &&
                ((j === 0 && !step) || (j === 1 && step === history.length - 1))
              }
              aria-pressed={
                ["Bold", "Italic", "Underline", "Link"].includes(name)
                  ? sheet
                    ? cell.bold
                    : pressed === name
                  : undefined
              }
              aria-expanded={opts[name] ? name === menu : undefined}
              aria-haspopup={opts[name] ? "menu" : undefined}
              tabIndex={tool === j ? 0 : -1}
              onFocus={() => Tool(j)}
              onClick={() => run(j)}
            >
              {icons[j]}
            </button>
            {menu === name &&
              (name === "Link" ? (
                <form
                  ref={popup}
                  role="dialog"
                  className="wtPop wtLink"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const val = e.target.elements[0].value.trim();
                    if (/^https?:\/\//i.test(val)) mark("createLink", val);
                    Menu("");
                  }}
                >
                  <input aria-label="Link address" placeholder="Paste link" />
                  <button>Apply</button>
                </form>
              ) : (
                <div ref={popup} className="wtPop" role="menu">
                  {opts[menu].map((s, k) => (
                    <button
                      key={s}
                      tabIndex={-1}
                      role={radio ? "menuitemradio" : "menuitem"}
                      aria-checked={radio ? k === activeChoice : undefined}
                      onClick={() => choose(k)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              ))}
          </div>
        ))}
      </div>
      {sheet ? (
        <>
          <div className="wtAddress">
            <input
              aria-label="Cell reference – type one to go there"
              value={address}
              onChange={(e) => Address(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  const m = address.toUpperCase().match(/^([A-Z])(\d+)$/);
                  if (m) navigate(Number(m[2]) - 1, m[1].charCodeAt(0) - 65);
                }
                if (e.key === "Escape") {
                  e.stopPropagation();
                  navigate(r, c);
                }
              }}
            />
            <i>fx</i>
            <input
              aria-label={"Contents of " + cellName(r, c)}
              ref={input}
              value={draft ?? cell.text}
              onChange={(e) => Draft(e.target.value)}
              onBlur={() => {
                if (draft !== null) editText(draft);
              }}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  e.stopPropagation();
                  Draft(null);
                  requestAnimationFrame(() => navigate(r, c));
                }
                if (e.key === "Enter") {
                  e.preventDefault();
                  navigate(r + 1, c);
                }
              }}
            />
          </div>
          <div
            className="wtGrid"
            ref={table}
            role="grid"
            aria-activedescendant={uid + cellName(r, c)}
            tabIndex={0}
            aria-label={title + ", sheet"}
            onKeyDown={gridKey}
          >
            <table>
              <thead>
                <tr>
                  <th />
                  {rows[0].map((_, x) => (
                    <th key={x} data-sel={x === c}>
                      {sheetCol(x)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, y) => (
                  <tr key={y}>
                    <th data-sel={y === r}>{y + 1}</th>
                    {row.map((v, x) => (
                      <td
                        key={x}
                        id={uid + cellName(y, x)}
                        aria-label={
                          (shownCell(rows, y, x) || "Blank") +
                          ", " +
                          cellName(y, x)
                        }
                        aria-selected={r === y && c === x}
                        style={{ fontWeight: v.bold ? 600 : 400 }}
                        onClick={() => navigate(y, x)}
                        onDoubleClick={() => input.current.focus()}
                      >
                        {shownCell(rows, y, x)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <>
          <div
            className="wtDoc"
            ref={editor}
            role="textbox"
            aria-label={title + ", document"}
            aria-multiline="true"
            contentEditable
            suppressContentEditableWarning
            onInput={() => {
              Edited(true);
              updateDoc();
            }}
            onPointerDown={() => {
              StyleLabel("Text");
              Block(0);
              Press("");
            }}
            onPaste={(e) => {
              e.preventDefault();
              document.execCommand(
                "insertText",
                false,
                e.clipboardData.getData("text/plain"),
              );
            }}
            onBlur={() => {
              const s = window.getSelection();
              if (s.rangeCount && editor.current?.contains(s.anchorNode))
                selected.current = s.getRangeAt(0).cloneRange();
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") e.stopPropagation();
            }}
          >
            {item.type === 1 ? (
              <>
                <h2>Design tokens – naming guide</h2>
                <p>
                  Name tokens by their purpose. Start with the category, then
                  describe the role and state. For example, use
                  color-text-muted.
                </p>
                <ul>
                  <li>Category · color, space, radius, shadow</li>
                  <li>Role · text, surface, line</li>
                  <li>State · hover, pressed, disabled</li>
                </ul>
              </>
            ) : (
              <>
                <h2>Q3 launch checklist</h2>
                <p>Check these items before the September 30 launch.</p>
                <ul>
                  {[
                    "Pricing page copy final",
                    "Changelog drafted",
                    "Onboarding emails scheduled",
                    "Support macros updated",
                    "Launch post reviewed",
                  ].map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
          <small className="wtCount">
            {summary}
            {edited ? " · Edited" : ""}
          </small>
        </>
      )}
      <span className="draftAnnounce" role="status">
        {announce}
      </span>
    </>
  );
}

function FlowEditor() {
  const types = split(
    "New signup|Document upload|Schedule|Webhook|AI Agent|HTTP request|Calculation|File parser|Validation|Branch|Merge|Wait|Loop|Database|Notification|Send email|Webhook call|End",
  );
  const initial = [
    "New signup",
    "Document upload",
    "Classify customer",
    "Enrich company",
    "Branch",
    "Notify team",
    "Create record",
  ];
  const labels = [
      "Trigger",
      "Trigger",
      "Agent",
      "Tool",
      "Logic",
      "Action",
      "Action",
    ],
    hints = [
      "When a user signs up",
      "Choose where events come from",
      "Classifies plan and size",
      "Looks the company up by its domain",
      "plan = Pro",
      "#sales on Slack",
      "Adds the customer",
    ],
    status = [
      "Ready",
      "Not configured",
      "2 tools",
      "GET",
      "2 paths",
      "Ready",
      "Ready",
    ];
  const [nodes, L] = state(() =>
      initial.map((name, orig) => ({
        name,
        orig,
        type: name,
        uid: orig,
        from: [null, null, 0, 2, 3, 4, 4][orig],
        outlet: orig === 5 ? "Yes" : orig === 6 ? "No" : "",
      })),
    ),
    list = nodes.map((n) => n.name),
    [active, A] = state(-1),
    [history, H] = state([]),
    [redo, D] = state([]),
    [scale, Z] = state(0.94),
    [open, O] = state(true),
    [mode, M] = state(0),
    [published, P] = state(false),
    [run, Rn] = state(-1),
    [memo, T] = state(""),
    [edge, E] = state(-1),
    [insert, I] = state(-1),
    [q, Q] = state(""),
    [palette, K] = state(0),
    [branch, Br] = state("Main"),
    [project, Pr] = state("Customer onboarding"),
    [menu, Me] = state(""),
    [pane, U] = state(0),
    [show, Sh] = state(false),
    [pos, Pos] = state({}),
    [pick, J] = state(0);
  const [pointerMenu, markPointer] = state(false),
    seq = useRef(8),
    [inspecting, inspect] = state(false),
    [notice, notifyNode] = state(null),
    [outlet, setOutlet] = state("");
  const drag = useRef(null),
    root = useRef(null),
    opener = useRef(null),
    field = useRef(null);
  function change(next) {
    H((h) => [...h, nodes]);
    D([]);
    L(next);
    P(false);
    Rn(-1);
    E(-1);
  }
  function add(s, connect = false) {
    const item =
      typeof s === "string"
        ? { name: s, orig: -1, type: s }
        : { ...s, orig: -1 };
    const id = ++seq.current;
    const parent = connect ? nodes[insert] : null;
    const next = [
      ...nodes,
      { ...item, uid: id, from: parent?.uid, outlet: connect ? outlet : "" },
    ];
    const target = next.length - 1;
    change(next);
    A(target);
    J(target);
    I(-1);
    Q("");
    inspect(false);
    notifyNode({ id, text: item.name + " added" });
    const previous = document.activeElement;
    requestAnimationFrame(() => {
      if (
        document.activeElement === previous ||
        document.activeElement === document.body
      )
        root.current
          ?.querySelector('[data-node="' + target + '"]')
          ?.focus({ preventScroll: true });
    });
  }
  function undo(forward = false) {
    const src = forward ? redo : history;
    if (!src.length) return;
    if (forward) {
      H((h) => [...h, nodes]);
      D(redo.slice(0, -1));
    } else {
      D((d) => [...d, nodes]);
      H(history.slice(0, -1));
    }
    L(src.at(-1));
    J(0);
    A(-1);
    E(-1);
    I(-1);
    Rn(-1);
    P(false);
  }
  function remove(j) {
    if (j < 0 || list.length === 1) return;
    change(
      nodes
        .filter((_, k) => k !== j)
        .map((n) =>
          n.from === nodes[j].uid ? { ...n, from: null, outlet: "" } : n,
        ),
    );
    A(-1);
    J(0);
  }
  function insertAt(e, j, side = "") {
    markPointer(e.detail > 0);
    opener.current = e.currentTarget;
    I(insert === j && outlet === side ? -1 : j);
    setOutlet(side);
    Q("");
    A(j);
    inspect(false);
    Me("");
  }
  function dismiss() {
    opener.current?.focus({ preventScroll: true });
    I(-1);
    Me("");
  }
  const fit = () =>
    Z(
      Math.min(
        1,
        Math.round(55800 / (Math.max(5, list.length - 2) * 113)) / 100,
      ),
    );
  const zoom = (d) =>
    Z((z) =>
      Math.max(
        0.35,
        Math.min(1.6, Math.round(z * (d > 0 ? 1.2 : 1 / 1.2) * 100) / 100),
      ),
    );
  const toggle = (e, title) => {
    opener.current = e.currentTarget;
    Me(menu === title ? "" : title);
    I(-1);
  };
  const [gap, rest] = state(false),
    [panelHeight, setPanelHeight] = state(254),
    [runTime, stamp] = state(""),
    [serial, countRun] = state(0),
    [expanded, expand] = state(true);
  const runningNodes = [];
  let current = nodes.find((n) => n.orig === 0);
  while (current && !runningNodes.includes(current)) {
    runningNodes.push(current);
    current = nodes.find((n) => n.from === current.uid && n.outlet !== "No");
  }
  const flow = runningNodes.map((n) => n.name);
  const duration = (n) => [11, 0, 1420, 318, 2, 204, 0][n.orig] ?? 154;
  const displayMs = (n) => (n >= 1000 ? (n / 1000).toFixed(2) + "s" : n + "ms");
  const cost = (n) => [0.1, 0, 2.4, 0.5, 0, 0.2, 0][n.orig] ?? 0.1;
  const busy = run >= 0 && run < flow.length;
  const finished = run >= flow.length && !!flow.length;
  const completed = runningNodes.slice(0, Math.max(0, run + (gap ? 1 : 0)));
  const elapsed = displayMs(completed.reduce((a, n) => a + duration(n), 0));
  const credits = completed.reduce((a, n) => a + cost(n), 0).toFixed(2);
  function testFlow() {
    Sh(true);
    U(4);
    expand(true);
    if (busy || !flow.length) return;
    stamp(new Date().toTimeString().slice(0, 8));
    countRun((v) => v + 1);
    Rn(0);
    rest(false);
    inspect(false);
    I(-1);
    A(-1);
  }
  useEffect(() => {
    if (!busy) return;
    const id = setTimeout(
      () => {
        if (gap || run === flow.length - 1) {
          Rn((n) => n + 1);
          rest(false);
        } else rest(true);
      },
      gap ? 525 : 1510,
    );
    return () => clearTimeout(id);
  }, [run, gap, flow.length, busy]);
  function badges(n, defaultLabel) {
    const at = runningNodes.indexOf(n);
    return at < 0 || run < at
      ? defaultLabel
      : run === at && !gap
        ? "Running"
        : displayMs(duration(n));
  }
  function resizeRun(e) {
    if (e.button !== 0) return;
    const y = e.clientY,
      h = panelHeight;
    const zoom =
      root.current.getBoundingClientRect().width / root.current.offsetWidth;
    const resize = (e) =>
      setPanelHeight(
        Math.min(625, Math.max(176, Math.round(h + (y - e.clientY) / zoom))),
      );
    const stop = () => {
      window.removeEventListener("pointermove", resize);
      window.removeEventListener("pointerup", stop);
      window.removeEventListener("pointercancel", stop);
    };
    window.addEventListener("pointermove", resize);
    window.addEventListener("pointerup", stop);
    window.addEventListener("pointercancel", stop);
  }
  const runSteps = runningNodes
    .slice(0, Math.max(0, run + (gap ? 2 : 1)))
    .map((n, k) => {
      const kind = labels[n.orig] || "Action",
        done = k < completed.length,
        total = displayMs(duration(n)),
        price = cost(n).toFixed(2);
      return (
        <B
          key={n.uid}
          c="row runStep"
          aria-label={
            n.name +
            ", " +
            kind +
            ", step " +
            (k + 1) +
            " of " +
            flow.length +
            ", " +
            (done ? "done in " + total + ", " + price + " credits" : "running")
          }
          act={() => reveal(nodes.indexOf(n))}
        >
          <i>{done ? "✓" : "◌"}</i>
          {n.name}
          <small>{kind}</small>
          <small>
            {k + 1}/{flow.length}
          </small>
          {space}
          {done ? total : "Running…"}
          <span>{done ? price + " credits" : ""}</span>
        </B>
      );
    });
  const errors = nodes.filter(
    (n) => n.orig === 1 || (n.orig < 0 && types.indexOf(n.type) < 4),
  );
  const previousStep = completed.at(-1);
  const say = finished
    ? "Test run finished: " + flow.length + " steps in " + elapsed
    : busy
      ? (previousStep
          ? previousStep.name +
            " done in " +
            displayMs(duration(previousStep)) +
            ". "
          : "") +
        "Running " +
        flow[completed.length]
      : "";
  const runView = show && (
    <div className="workflowRun" style={{ height: panelHeight }}>
      <div
        className="runSeparator"
        tabIndex={0}
        role="separator"
        aria-orientation="horizontal"
        aria-label="Resize run panel"
        aria-valuenow={panelHeight}
        aria-valuemin={176}
        aria-valuemax={625}
        onPointerDown={resizeRun}
        onKeyDown={(e) => {
          const value = {
            ArrowUp: panelHeight + 24,
            ArrowDown: panelHeight - 24,
            Home: 176,
            End: 625,
          }[e.key];
          if (value) {
            e.preventDefault();
            e.stopPropagation();
            setPanelHeight(Math.min(625, Math.max(176, value)));
          }
        }}
      />
      <R>
        <Tabs
          kind="tab"
          labels={"Payload|Triggers|Errors " + errors.length + "|Timeline|Runs"}
          v={pane}
          set={U}
        />
        {space}
        <B aria-label="Close run panel" c="flat" act={() => Sh(false)}>
          ×
        </B>
      </R>
      <div className="runRows">
        {pane === 0 ? (
          <>
            <small>TEST PAYLOAD</small>
            <pre>
              {JSON.stringify(
                {
                  user: {
                    id: "usr_8f2k41",
                    name: "Ada Brooks",
                    email: "ada@example.test",
                    domain: "example.test",
                  },
                  customer: { plan: "Pro", seats: 12 },
                  signed_up_at: "2026-11-05T09:41:12.084Z",
                },
                null,
                2,
              )}
            </pre>
          </>
        ) : pane === 1 ? (
          nodes
            .filter((n) => n.orig === 0 || errors.includes(n))
            .map((n) => (
              <B key={n.uid} c="row" act={() => reveal(nodes.indexOf(n))}>
                {n.name}　{n.orig === 0 ? "Sign-up form" : "No source"}
                {space}
                {n.orig === 0 ? "Active" : "Not configured"}
              </B>
            ))
        ) : pane === 2 ? (
          errors.map((n) => (
            <B key={n.uid} c="row" act={() => reveal(nodes.indexOf(n))}>
              {n.name}　Has no source yet – runs skip it{space}Not configured
            </B>
          ))
        ) : pane === 3 ? (
          completed.map((n) => (
            <R key={n.uid}>
              <b>{n.name}</b>
              <div
                className="stepLength"
                style={{ width: Math.max(2, duration(n) / 20) + "%" }}
              />
              {space}
              {displayMs(duration(n))}
            </R>
          ))
        ) : (
          <>
            <B c="row" aria-expanded={expanded} act={() => expand(!expanded)}>
              <G n={expanded ? 15 : 21} z={12} />
              Test run #{serial}
              <small>{runTime}</small>
              {space}
              {elapsed}　{credits} credits
            </B>
            {expanded && runSteps}
          </>
        )}
      </div>
      <span role="status" className="runAnnouncement">
        {say}
      </span>
      <R s={{ justifyContent: "center" }}>
        <B disabled={busy} act={testFlow}>
          {busy ? "Running…" : finished ? "Run again" : "Start test run"}
        </B>
      </R>
    </div>
  );

  const choices =
    menu === project
      ? [
          "Customer onboarding",
          "Invoice processing",
          "Support triage",
          "New project",
          "Project settings",
        ]
      : menu === branch
        ? ["Main", "Staging", "enrich-v2", "New branch", "Compare changes"]
        : [
            "affectui",
            "Personal",
            "Organisation settings",
            "Members",
            "New organisation",
          ];
  const info =
    menu === branch
      ? ["Production", "Preview", "Draft · 2 changes"]
      : menu === project
        ? []
        : ["Team · 12 members", "Free"];
  const options = menu === project || menu === branch ? 3 : 2;
  const currentMenu = choices.indexOf(menu);
  function navigateChoices(e) {
    const items = Array.from(
      e.currentTarget.querySelectorAll("[role^=menuitem]"),
    );
    const j = items.indexOf(document.activeElement);
    const index = {
      Home: 0,
      End: items.length - 1,
      ArrowDown: (j + 1) % items.length,
      ArrowUp: (j + items.length - 1) % items.length,
    }[e.key];
    if (index == null) return;
    e.preventDefault();
    e.stopPropagation();
    items[index].focus();
  }
  const menus = menu && (
    <Box
      role="menu"
      onKeyDown={navigateChoices}
      c="nodePop workflowMenu appear"
      s={{
        left: menu === branch ? 316 : menu === project ? 137 : 9,
        top: 43,
        width: 338,
      }}
    >
      {choices.map((s, j) => (
        <B
          key={s}
          role={j < options ? "menuitemradio" : "menuitem"}
          aria-checked={j < options ? j === currentMenu : undefined}
          tabIndex={-1}
          c="row"
          autoFocus={j === Math.max(0, currentMenu)}
          act={() => {
            if (menu === project && j < 3) Pr(s);
            if (menu === branch && j < 3) Br(s);
            if (menu === "affectui" && j === 1)
              notifyNode({ id: ++seq.current, text: "Switched to Personal" });
            dismiss();
          }}
        >
          <G n={j < options ? 1 : 3} />
          <V>
            {s === "affectui" ? "A affectui" : s}
            {info[j] && <small>{info[j]}</small>}
          </V>
          {space}
          {j === currentMenu && <G n={12} />}
        </B>
      ))}
    </Box>
  );

  useLayoutEffect(() => {
    if (insert >= 0) field.current?.focus();
  }, [insert]);
  useEffect(() => {
    if (insert < 0 && !menu) return;
    const close = (e) => {
      if (!e.target.closest(".nodePop,[aria-haspopup]")) {
        I(-1);
        Me("");
      }
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [insert, menu]);
  function key(e) {
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      if (menu || insert >= 0) dismiss();
      else if (inspecting) inspect(false);
      else if (show) Sh(false);
      else {
        A(-1);
        E(-1);
        M(0);
      }
      return;
    }
    if (e.target.matches("input,textarea") || e.nativeEvent.isComposing) return;
    const k = e.key.toLowerCase();

    if (e.ctrlKey || e.metaKey) return;
    const j = Number(e.target.dataset.node ?? -1);
    if (j >= 0 && k.startsWith("arrow")) {
      e.preventDefault();
      e.stopPropagation();
      const d = k === "arrowup" || k === "arrowleft" ? -1 : 1;
      if (e.altKey) {
        let [x, y] = pos[j] || [0, 0];
        Pos({
          ...pos,
          [j]: [
            x + (k.includes("left") || k.includes("right") ? d * 12 : 0),
            y + (k.includes("down") || k.includes("up") ? d * 12 : 0),
          ],
        });
        return;
      }
      const n = (j + d + list.length) % list.length;
      J(n);
      root.current.querySelector('[data-node="' + n + '"]')?.focus();
      return;
    }
    if (j >= 0 && k === "a") {
      e.preventDefault();
      e.stopPropagation();
      const plus = e.target.closest(".flowBranch")?.querySelector(".nodePlus");
      if (plus) insertAt({ currentTarget: plus }, j, plus.dataset.outlet || "");
      return;
    }
    if (j >= 0 && ["e", "enter", " "].includes(k)) {
      e.preventDefault();
      reveal(j);
      return;
    }
    if (k === "delete" || k === "backspace") {
      if (j >= 0) remove(j);
      else if (edge >= 0) E(-1);
      return;
    }
    if (k === "c") M(1);
    if (k === "v") M(0);
    if (k === "+" || k === "=") zoom(0.1);
    if (k === "-") zoom(-0.1);
    if (e.shiftKey && e.code === "Digit1") fit();
  }
  function drop(e, j) {
    e.preventDefault();
    e.stopPropagation();
    let from = drag.current;
    drag.current = null;
    if (typeof from === "string") add(from);
    else if (typeof from === "number") {
      const graph = root.current.querySelector(".graphSpace"),
        b = graph.getBoundingClientRect();
      const ratio = b.width / graph.offsetWidth;
      const [x, y] = places.get(nodes[from].uid);
      Pos((old) => ({
        ...old,
        [from]: [
          Math.round((e.clientX - b.left) / ratio - 122 - x),
          Math.round((e.clientY - b.top) / ratio - 65 - y),
        ],
      }));
      A(from);
    }
  }
  const initialXY = [
    [243, 20],
    [540, 20],
    [243, 155],
    [243, 290],
    [243, 425],
    [98, 560],
    [387, 560],
  ];
  const places = new Map(initialXY.map((p, i) => [i, p]));
  let free = 0;
  for (const n of nodes) {
    if (n.orig !== -1) continue;
    const base = places.get(n.from);
    if (base)
      places.set(n.uid, [
        base[0] + (n.outlet === "Yes" ? -145 : n.outlet === "No" ? 145 : 0),
        base[1] + 135,
      ]);
    else {
      places.set(n.uid, [
        540 + Math.floor(free / 3) * 286,
        299 + (free % 3) * 147,
      ]);
      free++;
    }
  }
  const location = (j) => {
    const [x, y] = places.get(nodes[j].uid) || [540, 299];
    const d = pos[j] || [0, 0];
    return [x + d[0], y + d[1]];
  };
  const child = (j, side = "") =>
    nodes.some((n) => n.from === nodes[j].uid && n.outlet === side);
  const trace = nodes.map((n, j) => {
    const parent = nodes.findIndex((x) => x.uid === n.from);
    if (parent < 0) return null;
    const [sx, sy] = location(parent),
      [tx, ty] = location(j);
    const x =
        sx + 122 + (n.outlet === "Yes" ? -50 : n.outlet === "No" ? 50 : 0),
      y = sy + 122;
    const xx = tx + 122,
      yy = ty + 22;
    return (
      <React.Fragment key={n.uid}>
        <path
          d={
            "M" +
            x +
            " " +
            y +
            " C" +
            x +
            " " +
            (y + 17) +
            " " +
            xx +
            " " +
            (yy - 17) +
            " " +
            xx +
            " " +
            yy
          }
        />
        <circle cx={x} cy={y} r="4" />
        <circle cx={xx} cy={yy} r="4" />
      </React.Fragment>
    );
  });
  const details = [
    "Choose where events come from",
    "Choose where events come from",
    "Choose where events come from",
    "Choose where events come from",
    "Decide what to do next and call tools using a model",
    "Send a request and pass the response to the next step",
    "Calculate a value from the input",
    "Extract fields from a document or spreadsheet",
    "Check input data against a schema",
    "plan = …",
    "Collect results from multiple paths",
    "Pause until a time or duration has passed",
    "Repeat the next steps for each item",
    "Insert or update a table row",
    "Post a message to a person or channel",
    "Choose a template and send an email",
    "Post the result to a webhook and finish",
    "End the workflow",
  ];
  const config = [
    "auth.user_created",
    "Any file",
    "cron",
    "POST /hooks",
    "Auto",
    "GET – no URL yet",
    "math.eval",
    "file.parse",
    "schema.check",
    "Yes → … · No → …",
    "merge.all",
    "delay",
    "for.each",
    "table · insert",
    "No message yet",
    "No message yet",
    "POST url",
    "end",
  ];
  const shift = Math.max(0, ...nodes.map((n, j) => location(j)[1] - 602));
  const plus = (j, side = "") => {
    const n = nodes[j];
    if (n.type === "End" || child(j, side)) return null;
    const expanded = insert === j && outlet === side;
    return (
      <button
        type="button"
        key={side}
        className="nodePlus"
        data-outlet={side}
        style={side ? { left: side === "Yes" ? "25%" : "75%" } : undefined}
        tabIndex={-1}
        aria-haspopup="dialog"
        aria-expanded={expanded}
        aria-label={
          "Add node after " + n.name + (side ? " (" + side + ")" : "")
        }
        onClick={(e) => insertAt(e, j, side)}
      >
        <span>＋</span>
      </button>
    );
  };
  const reveal = (j) => {
    A(j);
    inspect(true);
  };
  const editPosition = insert >= 0 && nodes[insert] ? location(insert) : null;
  const menuPlace = editPosition
    ? {
        left: Math.max(
          20,
          Math.min(
            818,
            (open ? 207 : 9) +
              (editPosition[0] +
                122 +
                (outlet === "Yes" ? -61 : outlet === "No" ? 61 : 0)) *
                scale -
              108,
          ),
        ),
        top: Math.max(
          12,
          Math.min(
            472,
            58 +
              (editPosition[1] - shift + 122) * scale +
              (editPosition[1] - shift > 334 ? -308 : 37),
          ),
        ),
      }
    : {};

  const panel = (floating = false) => (
    <V c="nodePalette" s={{ padding: 9, gap: 2 }}>
      {!floating ? (
        <Head a="Nodes">
          <B c="flat" aria-label="Close nodes" act={() => O(false)}>
            ×
          </B>
        </Head>
      ) : (
        <input
          ref={field}
          aria-label="Search nodes"
          placeholder="Search nodes…"
          value={q}
          onChange={(e) => Q(e.target.value)}
          onKeyDown={(e) => {
            let first = types
              .slice(4)
              .find((s) => s.toLowerCase().includes(q.toLowerCase()));
            if (first && e.key === "Enter") add(first, true);
            if (e.key === "ArrowDown") {
              e.preventDefault();
              e.currentTarget.parentElement.querySelector("button")?.focus();
            }
          }}
        />
      )}
      {types.map((s, j) =>
        floating &&
        (j < 4 || !s.toLowerCase().includes(q.toLowerCase())) ? null : (
          <React.Fragment key={s}>
            {floating &&
              [4, 9, 13].some(
                (a, b) =>
                  a <= j &&
                  j < [9, 13, 18][b] &&
                  !types
                    .slice(a, j)
                    .some((x) => x.toLowerCase().includes(q.toLowerCase())),
              ) && (
                <small style={{ padding: "8px 6px 2px" }}>
                  {j < 9 ? "TOOLS" : j < 13 ? "LOGIC" : "ACTIONS"}{" "}
                  {
                    types
                      .slice(
                        j < 9 ? 4 : j < 13 ? 9 : 13,
                        j < 9 ? 9 : j < 13 ? 13 : 18,
                      )
                      .filter((x) => x.toLowerCase().includes(q.toLowerCase()))
                      .length
                  }
                </small>
              )}
            {!floating && [0, 4, 9, 13].includes(j) && (
              <small style={{ padding: "8px 6px 2px" }}>
                {
                  {
                    0: "TRIGGERS  4",
                    4: "TOOLS  5",
                    9: "LOGIC  4",
                    13: "ACTIONS  5",
                  }[j]
                }
              </small>
            )}
            <B
              draggable={!floating}
              c="row"
              tabIndex={floating || palette === j ? 0 : -1}
              onDragStart={(e) => {
                drag.current = s;
                e.dataTransfer.setData("text/plain", s);
              }}
              onDragEnd={() => (drag.current = null)}
              onKeyDown={(e) => {
                if (!["Home", "End", "ArrowDown", "ArrowUp"].includes(e.key))
                  return;
                e.preventDefault();
                e.stopPropagation();
                let items = [
                    ...e.currentTarget.parentElement.querySelectorAll(".row"),
                  ],
                  idx = items.indexOf(e.currentTarget),
                  n =
                    e.key === "Home"
                      ? 0
                      : e.key === "End"
                        ? items.length - 1
                        : Math.min(
                            items.length - 1,
                            Math.max(0, idx + (e.key === "ArrowDown" ? 1 : -1)),
                          );
                items[n].focus();
                if (!floating) K(n);
              }}
              act={() => add(s, floating)}
            >
              <G n={[3, 14, 6, 24, 8, 22][j % 6]} z={13} />
              {s}
            </B>
          </React.Fragment>
        ),
      )}
    </V>
  );
  const node = (j) => {
    if (j >= list.length) return null;
    let s = list[j],
      orig = nodes[j].orig,
      k = types.indexOf(nodes[j].type),
      kind =
        labels[orig] ||
        (k < 0
          ? "Action"
          : k < 4
            ? "Trigger"
            : k === 4
              ? "Agent"
              : k < 9
                ? "Tool"
                : k < 13
                  ? "Logic"
                  : "Action"),
      desc = badges(
        nodes[j],
        status[orig] ||
          (k < 4
            ? "Not configured"
            : k === 4
              ? "0 tools"
              : k === 5
                ? "GET"
                : k === 9
                  ? "2 paths"
                  : "Ready"),
      );
    const [x, y] = location(j);
    return (
      <V
        key={nodes[j].uid}
        c="flowBranch"
        s={{ position: "absolute", gap: 4, width: 244, left: x, top: y }}
      >
        <small
          style={{
            color: col[[0, 0, 1, 7, 4, 3, 3][orig] ?? 3],
            fontSize: 9,
            fontWeight: 700,
          }}
        >
          {kind.toUpperCase()}
        </small>
        <Box
          c="click flowNode"
          draggable
          tabIndex={pick === j ? 0 : -1}
          role="button"
          aria-label={s + ", " + kind + ", " + desc}
          aria-pressed={active === j}
          aria-keyshortcuts="Enter Delete A E Alt+ArrowUp Alt+ArrowDown Alt+ArrowLeft Alt+ArrowRight"
          data-node={j}
          onDragStart={(e) => {
            drag.current = j;
            e.dataTransfer.setData("text/plain", s);
          }}
          onDragEnd={() => (drag.current = null)}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => drop(e, j)}
          onFocus={() => J(j)}
          onClick={() => reveal(j)}
          s={{
            width: "100%",
            padding: 9,
            gap: 5,
            borderColor:
              j === active ? "#458dff" : flow[run] === s ? col[3] : line,
          }}
        >
          <R>
            <G n={[13, 14, 8, 22, 1, 9, 29][orig] ?? 14} z={13} />
            <b className="trunc">{s}</b>
            {space}
            <small>{desc}</small>
          </R>
          <small className="trunc">
            {hints[orig] || details[k] || "Configure this step"}
          </small>
          <div
            className="trunc"
            style={{
              fontSize: 10,
              padding: 5,
              background: "var(--soft)",
              borderRadius: 5,
            }}
          >
            {[
              "auth.user_created · Sign-up form",
              ".pdf　.docx",
              "Auto　 CRM lookup　 Web search",
              "GET api.clearbit.com/v2/companies",
              "Yes → Notify team　 No → Create record",
              "New signup: {{user.name}}",
              "customers · insert",
            ][orig] ||
              config[k] ||
              "No configuration"}
          </div>
        </Box>
        {k === 9 || orig === 4 ? (
          <>
            {plus(j, "Yes")}
            {plus(j, "No")}
          </>
        ) : (
          plus(j)
        )}
      </V>
    );
  };
  return (
    <div ref={root} className="workflow xgrid" onKeyDown={key}>
      <R c="wfHead">
        {["affectui", project, branch].map((s, j) => (
          <B
            key={j}
            c="flat"
            aria-haspopup="menu"
            aria-expanded={menu === s}
            act={(e) => toggle(e, s)}
          >
            {j === 0 && <b aria-hidden>A</b>}
            {s}
            {j === 0 ? (
              <small aria-hidden>TEAM</small>
            ) : j === 2 ? (
              <small aria-hidden>
                {branch === "Main"
                  ? "PRODUCTION"
                  : branch === "Staging"
                    ? "PREVIEW"
                    : "DRAFT"}
              </small>
            ) : null}
            <G n={15} z={10} />
          </B>
        ))}
        <B
          dark
          act={() => {
            P(true);
            notifyNode({ id: ++seq.current, text: "Published to Production" });
          }}
        >
          Publish
        </B>
        {history.length > 0 && <B act={() => undo()}>Undo</B>}
        {redo.length > 0 && <B act={() => undo(true)}>Redo</B>}
      </R>
      {menus}
      <R s={{ alignItems: "stretch", gap: 0, flex: 1, minHeight: 0 }}>
        {open && panel()}
        <V
          c="grow flowCanvas"
          role="group"
          aria-label="Workflow canvas"
          tabIndex={-1}
          s={{ overflow: "auto", position: "relative" }}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => drop(e, list.length)}
        >
          <div
            className="graphSpace"
            style={{
              zoom: scale,
              width: Math.max(
                870,
                ...nodes.map((n, j) => location(j)[0] + 290),
              ),
              height: Math.max(
                740,
                ...nodes.map((n, j) => location(j)[1] + 175 - shift),
              ),
              transform: "translateY(-" + shift + "px)",
            }}
          >
            <svg
              className="graphWires"
              aria-hidden
              width="100%"
              height="100%"
              style={{ overflow: "visible" }}
            >
              {trace}
            </svg>
            {nodes.map((n, j) =>
              n.outlet && n.from === 4 ? (
                <button
                  type="button"
                  key={n.uid}
                  tabIndex={-1}
                  className="linkWire"
                  style={{
                    position: "absolute",
                    top: location(j)[1] - 2,
                    left: location(j)[0] + (n.outlet === "Yes" ? 160 : 52),
                    background: edge === j ? col[0] : paper,
                  }}
                  aria-label={
                    "Connection from Branch (" + n.outlet + ") to " + n.name
                  }
                  onClick={() => E(edge === j ? -1 : j)}
                >
                  {n.outlet.toUpperCase()}
                </button>
              ) : null,
            )}
            {nodes.map((n, j) => node(j))}
          </div>
        </V>
      </R>
      {notice && (
        <div
          key={notice.id}
          className="flowNotice"
          role="status"
          onAnimationEnd={() => notifyNode(null)}
        >
          <G n={12} z={12} />
          {notice.text}
        </div>
      )}
      {insert >= 0 && (
        <Box
          role="dialog"
          aria-label="Add a node here"
          c={"nodePop addHere" + (pointerMenu ? " fromPointer" : "")}
          s={{ ...menuPlace, padding: 0 }}
        >
          {panel(true)}
        </Box>
      )}

      {inspecting && active >= 0 && insert < 0 && (
        <Box c="nodePop appear" s={{ right: 12, top: 60, width: 225 }}>
          <Head a="Node details">
            <B aria-label="Close details" act={() => A(-1)}>
              ×
            </B>
          </Head>
          <input
            aria-label="Name"
            value={list[active]}
            onChange={(e) =>
              change(
                nodes.map((s, j) =>
                  j === active ? { ...s, name: e.target.value } : s,
                ),
              )
            }
          />
          <B act={() => add(nodes[active])}>Duplicate</B>
          <B disabled={list.length === 1} act={() => remove(active)}>
            Remove
          </B>
        </Box>
      )}
      {mode === 1 && (
        <textarea
          className="nodePop"
          style={{ right: 16, bottom: 68 }}
          placeholder="Leave a comment"
          value={memo}
          onChange={(e) => T(e.target.value)}
        />
      )}
      <R c="flowTools" s={{ bottom: show ? panelHeight + 14 : 13 }}>
        <B aria-label="Add node" aria-pressed={open} act={() => O(!open)}>
          ＋
        </B>
        {["Select", "Comment"].map((s, j) => (
          <B
            key={s}
            c={mode === j ? "sel" : "flat"}
            aria-label={s}
            aria-keyshortcuts={j ? "C" : "V"}
            aria-pressed={mode === j}
            act={() => M(j)}
          >
            <G n={j ? 5 : 21} />
          </B>
        ))}
        <B aria-label="Fit to view" aria-keyshortcuts="Shift+1" act={fit}>
          ⤢
        </B>
        <B aria-label="Zoom out" aria-keyshortcuts="-" act={() => zoom(-0.1)}>
          −
        </B>
        <B
          aria-label={"Zoom " + Math.round(scale * 100) + "%, reset to 100%"}
          act={() => Z(1)}
        >
          {Math.round(scale * 100)}%
        </B>
        <B aria-label="Zoom in" aria-keyshortcuts="+" act={() => zoom(0.1)}>
          ＋
        </B>
        <B
          dark
          aria-label={busy && !gap ? "Running…" : "Run workflow"}
          act={testFlow}
        >
          <G n={busy ? 16 : 27} />
        </B>
      </R>
      {runView}
    </div>
  );
}

function Setup() {
  const [s, S] = state(1),
    [links, L] = state([1]),
    [name, N] = state("Acme"),
    [invite, A] = state("");
  const labels = split(
    "Create workspace|Connect your tools|Invite team|Start a project|Watch tutorial",
  );
  return (
    <Grid s={{ padding: 30, gridTemplateColumns: "28% 1fr", gap: 36 }}>
      <V>
        <b className="h">Welcome, Alex</b>
        {labels.map((a, j) => (
          <B c={"row " + (s === j ? "sel" : "")} act={() => S(j)} key={a}>
            {s > j ? "✓" : j + 1}　{a}
          </B>
        ))}
        <Bar v={s * 25} />
      </V>
      <V c="appear" key={s}>
        <Head a={labels[s]} b={name} />
        {s === 1 ? (
          map(
            "Slack|Notion|Google Drive|HubSpot|Linear|Google Calendar",
            (a, j) => (
              <Head a={a} key={a} icon={<Brand n={j} />}>
                <Switch
                  aria-label={"Connect " + a}
                  checked={links.includes(j)}
                  onChange={() =>
                    L(
                      links.includes(j)
                        ? links.filter((x) => x !== j)
                        : links.concat(j),
                    )
                  }
                />
              </Head>
            ),
          )
        ) : s === 0 ? (
          <input
            aria-label="Workspace"
            value={name}
            onChange={(e) => N(e.target.value)}
          />
        ) : s === 2 ? (
          <input
            placeholder="Email"
            value={invite}
            onChange={(e) => A(e.target.value)}
          />
        ) : s === 3 ? (
          <input placeholder="Project name" />
        ) : (
          <Box>
            <Tag n={1}>Ready</Tag>
            <b>{links.length} apps connected</b>
          </Box>
        )}
        <R>
          <B disabled={!s} act={() => S(s - 1)}>
            Back
          </B>
          {space}
          <B act={() => S((s + 1) % 5)}>Skip for now</B>
          <B dark act={() => S((s + 1) % 5)}>
            {s === 4 ? "Restart" : "Continue"}
          </B>
        </R>
      </V>
    </Grid>
  );
}
function SettingsForm({ i }) {
  const [rows, L] = state(
      i === 257
        ? split(
            "Alex Morgan|Jonas Weber|Mara Klein|Lea Braun|Tom Fischer|sam@acme.com",
          )
        : i === 258
          ? split(
              "Claude Opus 5.5|Claude Sonnet 5.5|Claude Haiku 5.5|GPT-6|Gemini 3 Pro|GPT Image 2",
            )
          : ["Safari on iPhone", "Desktop app"],
    ),
    [q, Q] = state(""),
    [tag, T] = state(0),
    [modal, M] = state(""),
    [value, Vv] = state(""),
    [active, A] = state([]),
    [theme, H] = state(0),
    [saved, Save] = state(false),
    [more, O] = state(false);
  const local =
    i === 257 ? "Invite members" : i === 258 ? "Custom model" : "Add domain";
  const tabs =
    i === 257 ? "Members|Teams|Usage & limits" : "All|Chat|Image|Custom";
  function toggle(s) {
    A(active.includes(s) ? active.filter((x) => x !== s) : active.concat(s));
  }
  const [optionsByName, SetOption] = state({});
  function options(s, vals) {
    let names = split(vals);
    if (s === "Default chat model" || s === "Default model")
      names = [
        "Auto",
        "Claude Opus 5.5",
        "Claude Sonnet 5.5",
        "Claude Haiku 5.5",
        "GPT-6",
        "GPT-6 mini",
        "Gemini 3 Pro",
      ];
    if (s === "Default image model" || s === "Image model")
      names = ["GPT Image 2"];
    if (s.startsWith("Role of")) names = ["Admin", "Member", "Viewer"];
    if (s.startsWith("Plan of")) names = ["Business", "Pro", "Free"];
    if (s.startsWith("Who can use")) names = ["Everyone", "Admins only"];
    return (
      <BillingChoice
        label={s}
        options={names}
        value={optionsByName[s] || names[0]}
        pick={(j) => {
          SetOption({ ...optionsByName, [s]: names[j] });
          Save(false);
        }}
      />
    );
  }
  const lineItem = (s, child) => (
    <R key={s} c="hr">
      <b>{s}</b>
      {space}
      {child}
    </R>
  );
  const switches = (labels) =>
    map(labels, (s) =>
      lineItem(
        s,
        <Switch
          aria-label={s}
          defaultChecked={
            ![
              "Ad measurement",
              "Weekly usage report",
              "Analytics cookies",
            ].includes(s) && s.length % 3 !== 0
          }
        />,
      ),
    );
  function submit() {
    if (!value.trim()) return;
    if (modal === local) L([...rows, value]);
    else if (modal === "Change email") Save(true);
    M("");
    Vv("");
  }
  return (
    <V
      onChange={() => Save(false)}
      s={{ width: i === 257 ? 790 : 660, margin: "18px auto", gap: 17 }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && modal) {
          e.stopPropagation();
          M("");
        }
      }}
    >
      <Head a={<b className="h">{title(i)}</b>}>
        {[257, 258].includes(i) && (
          <B
            dark
            aria-haspopup="dialog"
            aria-expanded={modal === local}
            act={() => M(local)}
          >
            {local}
          </B>
        )}
      </Head>
      {modal && (
        <Box role="dialog" c="appear">
          <Head a={modal}>
            <B act={() => M("")}>×</B>
          </Head>
          <input
            placeholder={
              modal === "Add domain"
                ? "Domain"
                : modal === "Custom model"
                  ? "Model name"
                  : "Email"
            }
            autoFocus
            value={value}
            onChange={(e) => Vv(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
          />
          <R>
            {space}
            <B act={() => M("")}>Cancel</B>
            <B disabled={!value.trim()} act={submit}>
              Add
            </B>
          </R>
        </Box>
      )}
      {i === 258 &&
        ["Default chat model", "Default image model"].map((s) =>
          lineItem(s, options(s, rows.join("|"))),
        )}
      {i <= 258 && (
        <>
          <Tabs labels={tabs} v={tag} set={T} />
          <R>
            <input
              className="grow"
              placeholder={i === 257 ? "Search name or email" : "Search models"}
              value={q}
              onChange={(e) => Q(e.target.value)}
            />
            {i === 257 && (
              <B act={() => A(active.length ? [] : rows)}>
                {active.length ? "Clear selection" : "Select all"}
              </B>
            )}
          </R>
          {rows.map(
            (s, j) =>
              s.toLowerCase().includes(q.toLowerCase()) &&
              (!tag ||
                i === 257 ||
                (tag === 1 && j < 5) ||
                (tag === 2 && j === 5) ||
                (tag === 3 && j >= 6)) && (
                <R c="hr" key={s + j}>
                  {i === 257 ? (
                    <>
                      <input
                        type="checkbox"
                        aria-label={"Select " + s}
                        checked={active.includes(s)}
                        onChange={() => toggle(s)}
                      />
                      <Face n={j} />
                      <b>{s}</b>
                      {space}
                      {tag === 2 ? (
                        <Bar v={20 + j * 9} />
                      ) : tag === 1 ? (
                        options("Team of " + s, "Design|Product|Sales")
                      ) : (
                        <>
                          {options("Role of " + s, "Member|Admin|Viewer")}
                          {options("Plan of " + s, "Pro|Free|Team")}
                          <B
                            aria-haspopup="menu"
                            aria-expanded={active.includes("show" + j)}
                            aria-label={"More for " + s}
                            act={() => toggle("show" + j)}
                          >
                            ···
                          </B>
                          {active.includes("show" + j) && (
                            <Box
                              role="menu"
                              aria-label={"More for " + s}
                              onKeyDown={(e) => {
                                if (e.key === "Escape") {
                                  e.stopPropagation();
                                  toggle("show" + j);
                                  e.currentTarget.previousElementSibling?.focus();
                                }
                              }}
                              s={{ position: "absolute", right: 28, zIndex: 8 }}
                            >
                              <B
                                role="menuitem"
                                autoFocus
                                act={() => {
                                  L(rows.filter((x) => x !== s));
                                  toggle("show" + j);
                                }}
                              >
                                Remove from workspace
                              </B>
                            </Box>
                          )}
                        </>
                      )}
                    </>
                  ) : (
                    <>
                      <Brand n={j} />
                      <b>{s}</b>
                      {space}
                      {options("Who can use " + s, "Everyone|Admins|No one")}
                      <Switch aria-label={s} defaultChecked />
                    </>
                  )}
                </R>
              ),
          )}
        </>
      )}
      {i === 259 && (
        <>
          {switches("Daily digest|Weekly usage report")}
          {lineItem(
            "Digest time",
            options("Digest time", "9:00 AM|12:00 PM|4:00 PM"),
          )}
          {map(
            "Mentions|Replies|Approvals|Finished runs|Failed runs|Shared documents",
            (s) =>
              lineItem(
                s,
                options(
                  "Where to send " + s,
                  "Email and inbox|Email|Inbox|Off",
                ),
              ),
          )}
        </>
      )}
      {i === 260 && (
        <>
          {map("Default model|Image model|Language", (s) =>
            lineItem(
              s,
              options(
                s,
                s === "Language"
                  ? "English|한국어|Deutsch|Français"
                  : "Auto|Claude|GPT-5|Gemini",
              ),
            ),
          )}
          <Tabs labels="System|Light|Dark" v={theme} set={H} />
          <Box
            c="appear"
            key={theme}
            s={{
              background: theme === 2 ? "#222" : theme === 1 ? "white" : paper,
              color: theme === 2 ? "white" : theme === 1 ? "black" : ink,
            }}
          >
            Theme preview
          </Box>
          {switches(
            "Find app actions|Web search|Image generation|Memory|Use my instructions",
          )}
          <textarea
            rows={more ? 7 : 2}
            placeholder="What should the model know?"
          />
          <B aria-pressed={more} act={() => O(!more)}>
            {more ? "Less room" : "More room"}
          </B>
        </>
      )}
      {i === 261 && (
        <>
          {switches(
            "Ad measurement|Product analytics|Improve models with my data|Subscribe",
          )}
          <B aria-pressed={more} act={() => O(!more)}>
            Manage cookies
          </B>
          {more && switches("Analytics cookies|Personalization")}
          <Head a="Sessions">
            <B act={() => L([])}>Sign out others</B>
          </Head>
          {rows.map((s) =>
            lineItem(
              s,
              <B
                aria-label={"Sign out " + s}
                act={() => L(rows.filter((x) => x !== s))}
              >
                Sign out
              </B>,
            ),
          )}
        </>
      )}
      {i === 262 && (
        <>
          <Face z={52} />
          <input aria-label="Full name" defaultValue="Alex Morgan" />
          <input aria-label="Email" defaultValue="alex@example.com" />
          {lineItem(
            "Role",
            options(
              "Role",
              "Engineering|Design|Product|Marketing|Sales|Operations|Other",
            ),
          )}
          {lineItem(
            "Timezone",
            options("Timezone", "Europe/Vienna|Europe/London|Asia/Seoul|UTC"),
          )}
          {lineItem("Start week on", options("Start week on", "Monday|Sunday"))}
          <textarea placeholder="Personal context" />
          <B act={() => M("Change email")}>Change email</B>
        </>
      )}
      <R>
        {space}
        <B dark act={() => Save(true)}>
          {saved ? "Saved ✓" : "Save changes"}
        </B>
      </R>
    </V>
  );
}

function BrowserTask() {
  const [v, S] = state(false),
    k = useClock(v ? 0 : 1700);
  return (
    <Box>
      <Head a="Browser agent　 ·　 Setup" icon={<Bot />}>
        <Tag n={v ? 4 : 0} />
      </Head>
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          height: 372,
          border: hair,
          borderRadius: 8,
        }}
      >
        <div
          className="appear"
          style={{ width: 1300, scale: ".48", transformOrigin: "top left" }}
          key={(k % 4) + ":" + v}
        >
          <Welcome i={[251, 248, 250, 249][k % 4]} />
        </div>
        <b
          className="soft"
          style={{ position: "absolute", top: 210, left: 183 }}
        >
          ➤　Atlas
        </b>
      </div>
      <Head a={v ? "Manual control" : "Fill in workspace details"}>
        <B act={() => S(!v)}>{v ? "Resume" : "Take over"}</B>
      </Head>
    </Box>
  );
}
function Collab() {
  const [v, S] = state(0);
  return (
    <V>
      <Tabs labels="Everyone|Research|Design|Writing" v={v} set={S} />
      {series(v ? 3 : 5, (j) => (
        <V key={j} c="lineup">
          <Box s={{ padding: 13, gap: 6 }}>
            <Head icon={<Bot n={j + v} />} a={agents[(j + v) % 9]}>
              <small>{j + 2} min</small>
            </Head>
            <p>
              {jobs[(j + v) % 9]}.{" "}
              {
                [
                  "I’ve shared the project notes for review.",
                  "The latest numbers are in the report.",
                  "The updated copy is ready to go.",
                ][j % 3]
              }
            </p>
          </Box>
        </V>
      ))}
    </V>
  );
}
function Feed({ i }) {
  const [v, S] = state(0),
    [open, O] = state(false),
    [q, Q] = state(""),
    [checked, C] = state([]),
    [rows, L] = state(split(listData[i] || "Research|Build|Review|Deploy")),
    t = useClock(open ? 0 : 1300);
  const [undo, preview] = state(-1);
  const toggle = (j) =>
    C(checked.includes(j) ? checked.filter((k) => k !== j) : [...checked, j]);
  const controls = <B act={() => O(!open)}>{open ? "Resume" : "Pause"}</B>;
  const heading = (s, button = controls) => (
    <Head a={s} icon={<Bot n={i} />}>
      {button}
    </Head>
  );
  const create = (
    <R>
      <input
        className="grow"
        placeholder={i === 55 ? "Steer the agent…" : "Add a task"}
        value={q}
        onChange={(e) => Q(e.target.value)}
      />
      <B
        act={() => {
          if (q.trim()) {
            L([...rows, q]);
            Q("");
          }
        }}
      >
        ＋
      </B>
    </R>
  );
  const rail = (arr, limit = 6) =>
    arr.slice(0, limit).map((s, j) => (
      <R
        c={"click " + (j === v ? "sel" : "")}
        key={j}
        onClick={() => S(j)}
        s={{ height: 32, paddingInline: 6 }}
      >
        <Brand n={j} z={15} />
        <span className="trunc">{s}</span>
        {space}
        <small>{j === t % limit ? "Running" : j + 1 + "m ago"}</small>
      </R>
    ));
  if ([20, 23, 62, 83, 139].includes(i)) {
    const labels =
      i === 23
        ? split(
            "Read the brief|Evaluated the pricing page|Write the plan|Build the pricing table",
          )
        : i === 139
          ? split(
              "Draft a launch email|Make it shorter|Add a line about the free tier",
            )
          : rows.concat(
              i === 83
                ? ["Merge release branch", "Fix rounding", "Add checkout copy"]
                : ["Update release notes", "Publish changes"],
            );
    return (
      <Box s={{ gap: 7 }}>
        {heading(
          i === 83
            ? "main　⌄"
            : i === 20
              ? "Activity　 ·　 Ship the pricing page"
              : i === 62
                ? "Fix the checkout crash"
                : title(i),
          <small>
            {labels.length}{" "}
            {i === 139 ? "prompts" : i === 83 ? "commits" : "events"}
          </small>,
        )}
        <div style={{ position: "relative" }}>
          <svg
            width="65"
            height={labels.length * 39}
            style={{ position: "absolute", left: 0 }}
          >
            {series(i === 139 ? 1 : i === 20 ? 4 : 2, (j) => (
              <path
                key={j}
                d={
                  "M7 17V" +
                  (23 + j * 25) +
                  "q0 8 " +
                  j * 10 +
                  " 15v58q0 16 -" +
                  j * 10 +
                  " 24V" +
                  (labels.length * 39 - 13)
                }
                fill="none"
                stroke="#62a9ff"
              />
            ))}
          </svg>
          {labels.map((s, j) => (
            <R
              key={j}
              c={"click " + (v === j ? "sel" : "")}
              onClick={() => S(j)}
              s={{ position: "relative", height: 39, padding: 4, fontSize: 13 }}
            >
              <i className="dot" />
              <div style={{ width: i === 20 ? 35 : 6 }} />
              {i !== 83 && <Brand n={j} z={14} />}
              <span
                contentEditable={i === 139}
                suppressContentEditableWarning
                className="trunc"
              >
                {s}
              </span>
              {space}
              {j % 3 === 0 && (
                <Tag n={j % 5}>
                  {i === 83
                    ? "Release"
                    : i === 139
                      ? "v" + (j + 1)
                      : agents[j % 9]}
                </Tag>
              )}
              <small>{i === 23 ? "$0.0" + (j + 2) : "8:0" + j + " AM"}</small>
            </R>
          ))}
        </div>
        <R className="xr soft appear" key={v}>
          <Bot n={v} />
          <V s={{ gap: 3 }}>
            <b>{labels[v]}</b>
            <small>
              {jobs[v % 9]} · {v + 1}.2s
            </small>
          </V>
          {space}
          {i === 23 && <B act={() => O(!open)}>{open ? "Undo" : "Restore"}</B>}
        </R>
      </Box>
    );
  }
  if (i === 27)
    return (
      <Box>
        <R>
          🔴　🟡　🟢
          <G n={25} />
          <b>Launch v2.4</b>
          {space}
          <input placeholder="Search" onChange={(e) => Q(e.target.value)} />
        </R>
        <Grid s={{ gridTemplateColumns: "1fr 29%" }}>
          <Grid n={5} s={{ alignContent: "start", paddingTop: 35 }}>
            {rows.concat("Support").map(
              (s, j) =>
                s.toLowerCase().includes(q.toLowerCase()) && (
                  <V key={j} c="center click" onClick={() => S(j)}>
                    <i className="folder" /> <small>{s}</small>
                  </V>
                ),
            )}
          </Grid>
          <V c="soft center">
            <i className="folder" />
            <b>{rows[v] || "Support"}</b>
            <small>{jobs[v]}</small>
            <Bar v={v * 12 + 24} />
            <small>
              {v + 4} files　·　{v + 1} MB
            </small>
          </V>
        </Grid>
      </Box>
    );
  if (i === 28 || i === 49)
    return (
      <Box>
        {heading(i === 28 ? "Verification" : "Support queue")}{" "}
        {i === 49 && (
          <Numbers labels="Waiting|Active|Estimated" values="4|3|89ms" />
        )}
        {rows.map((s, j) => (
          <R key={j} c="click" onClick={() => S(j)}>
            <Brand n={j} />
            <V c="grow" s={{ gap: 3 }}>
              <b>{s}</b>
              <small>{jobs[j]}</small>
            </V>
            <div style={{ width: "28%" }}>
              <Bar v={18 + ((j * 9 + t * 3) % 82)} h={4} />
            </div>
            <small>{v === j ? "Selected" : (j + 1) * 4 + "s"}</small>
          </R>
        ))}
        {i === 28 ? (
          <>
            <small>Latest findings</small>
            {rail(jobs.slice(0, 3))}
          </>
        ) : (
          <Plot h={93} seed={t % 4} />
        )}
      </Box>
    );
  if (i === 32 || i === 57 || i === 133 || i === 55 || i === 48)
    return (
      <Box>
        {heading(
          {
            32: "Pricing launch",
            57: "Pricing Page",
            133: "Spring launch",
            55: "Migrate users table",
            48: "Prepare the Q3 board update",
          }[i],
          i === 48 ? <small>{rows.length} steps</small> : controls,
        )}
        {i === 57 && <Bar v={(t % 20) * 5} h={3} />}
        {rows.map((s, j) => (
          <R
            key={j}
            c="click"
            onClick={() => S(j)}
            s={{ opacity: j > t % rows.length && i !== 48 ? 0.58 : 1 }}
          >
            {i === 48 ? (
              <input
                type="checkbox"
                checked={checked.includes(j)}
                onChange={() => toggle(j)}
              />
            ) : (
              <Bot n={j} z={19} />
            )}
            <b>{s}</b>
            {space}
            <small>{i === 48 ? j + 1 + " min" : agents[j % 9]}</small>
            {i === 133 && <Tag n={j % 3} />}
          </R>
        ))}
        {i === 32 ? (
          <R c="soft">
            <Brand n={v} />
            {jobs[v]}
          </R>
        ) : i === 57 ? (
          <>
            <R>
              Priority　 🔺 Urgent {space}Runtime　{t}s
            </R>
            <R>
              {[0, 1, 7].map((j) => (
                <B key={j} act={() => S(j)}>
                  <Brand n={j} />
                  {appNames[j]}
                </B>
              ))}
            </R>
          </>
        ) : i === 133 ? (
          <>
            <Numbers labels="Calls|Time|Cost" values="24|40s|$0.42" />
          </>
        ) : (
          <>
            {create}
            {i === 48 && (
              <R>
                {space}
                <B>Cancel</B>
                <B dark act={() => C(rows.map((_, j) => j))}>
                  Run plan →
                </B>
              </R>
            )}
          </>
        )}
      </Box>
    );
  if (i === 37)
    return (
      <R c="center">
        <B
          act={() => O(!open)}
          style={{ borderRadius: 54, fontSize: 19, padding: "14px 21px" }}
        >
          <Bot />
          {open ? "Paused" : rows[t % 3]}　
          <small>0:{String(t % 60).padStart(2, "0")}</small> ◌
        </B>
      </R>
    );
  if (i === 40)
    return (
      <V>
        {heading("Ledger　 ·　 Launch agent", <small>7 changes</small>)}
        <Box s={{ gap: 5 }}>
          {rows.concat(jobs.slice(1, 4)).map((s, j) => (
            <R
              key={j}
              c="click"
              onClick={() => S(j)}
              s={{
                padding: 6,
                borderBottom: hair,
                opacity: checked.includes(j) ? 0.48 : 1,
                background:
                  undo >= 0 && j > undo && j <= undo + 2
                    ? "#ffac3821"
                    : undefined,
              }}
            >
              <Brand n={j} />
              <V s={{ gap: 1 }}>
                <b>{s}</b>
                <small>
                  {appNames[j]}　 ·　{agents[j]}
                </small>
              </V>
              {space}
              {undo >= 0 && j > undo && j <= undo + 2 ? (
                <Tag n={2}>
                  {j === undo + 1 ? "Depends on this" : "Permanent"}
                </Tag>
              ) : v === j ? (
                <B
                  onMouseEnter={() => preview(j)}
                  onMouseLeave={() => preview(-1)}
                  act={(e) => {
                    e.stopPropagation();
                    toggle(j);
                    preview(-1);
                  }}
                >
                  {checked.includes(j) ? "Restore" : "Undo"}
                </B>
              ) : (
                <small>{j + 1}m ago</small>
              )}
            </R>
          ))}
        </Box>
      </V>
    );
  if (i === 44)
    return (
      <Box>
        <Head
          a="Claude Opus 5.5"
          b="Release agent　 ·　 $0.023"
          icon={<Brand />}
        >
          <Tag n={open ? 4 : 0} />
        </Head>
        <R c="soft">
          <Brand n={1} />
          {rows[t % 4]}
          {space}0:{t % 60}
        </R>
        <Bar v={(t * 8) % 100} h={4} />
        <small>✓　Compared 32 commits</small>
        <small>✓　Collected 14 issues</small>
        <R>
          {controls}
          <B act={() => O(true)}>Cancel</B>
          {space}
          <small>Log　›</small>
        </R>
      </Box>
    );
  if (i === 45)
    return (
      <V c="center">
        {["Refund errors are climbing", "Pricing page", "Model spend"].map(
          (s, j) => (
            <Box
              key={s}
              c="click"
              onClick={() => S(j + 2)}
              s={{
                width: (v + 1) % 3 === j ? "100%" : "88%",
                transition: ".3s",
                padding: 13,
              }}
            >
              <Head a={s} icon={<Bot n={j} />}>
                <small>$0.4{j}</small>
              </Head>
              {(v + 1) % 3 === j && <Rails i={45} rows={3} h={33} />}
            </Box>
          ),
        )}
      </V>
    );
  if (i === 58 || i === 59 || i === 153)
    return (
      <Grid n={i === 153 ? 5 : 1}>
        {series(i === 153 ? 5 : 1, (j) => (
          <V c={i === 59 ? "" : "soft"} key={j} s={{ gap: 8, padding: 7 }}>
            <Head
              a={
                i === 153
                  ? ["Mon", "Tue", "Wed", "Thu", "Fri"][j]
                  : i === 59
                    ? "Lumen　 ·　 2 waiting"
                    : "In Progress　2"
              }
            >
              <G n={11} />
            </Head>
            {series(
              i === 59 && !open ? 1 : i === 153 ? 1 + ((j + 1) % 3) : 2,
              (k) => (
                <Box
                  key={k}
                  onClick={() => S(j * 4 + k)}
                  c="click"
                  s={{
                    padding: 12,
                    gap: 8,
                    borderColor: v === j * 4 + k ? col[0] : line,
                    boxShadow:
                      i === 59
                        ? "0 7px 0 -3px var(--hover),0 12px 0 -4px var(--line),var(--sh)"
                        : "var(--sh)",
                  }}
                >
                  <R>
                    <Bot n={j + k} z={16} />
                    <small className="trunc">{agents[k + j]}</small>
                  </R>
                  <b>{i === 59 ? "Refund order #8821" : jobs[k + j + 1]}</b>
                  <small>
                    {i === 153
                      ? j + 9 + ":00 AM"
                      : "Review the latest changes and prepare a response."}
                  </small>
                </Box>
              ),
            )}
            {i === 59 ? (
              <B c="flat" act={() => O(!open)}>
                Show {open ? "less" : "all"}
              </B>
            ) : i === 58 ? (
              create
            ) : null}
          </V>
        ))}
      </Grid>
    );
  if (i === 69 || i === 152)
    return (
      <V>
        {i === 152 && (
          <Head a="Team / Agents" icon={<G n={22} />}>
            <B act={() => O(!open)}>● 3 running　2 need you　⌄</B>
          </Head>
        )}
        {(!open || i === 69) && (
          <Box
            s={
              i === 152
                ? {
                    width: "74%",
                    alignSelf: "end",
                    boxShadow: "0 9px 25px #1818401c",
                  }
                : {}
            }
          >
            {i === 69 && (
              <Head a="While you were away">
                <small>2 review　 ·　 1 error　 ·　 4 done</small>
              </Head>
            )}
            {map(
              "Legal update|Weekly report|Billing error|Audit logs|Usage page",
              (s, j) => (
                <R key={s}>
                  <Bot n={j} />
                  <V c="grow" s={{ gap: 1 }}>
                    <b>{s}</b>
                    <small>{checked.includes(j) ? "Reviewed" : jobs[j]}</small>
                  </V>
                  <B c="flat" act={() => toggle(j)}>
                    {checked.includes(j) ? "✓" : j < 2 ? "Decide" : "Open"}
                  </B>
                </R>
              ),
            )}
          </Box>
        )}
      </V>
    );
  if (i === 79) return <Collab />;
  if (i === 88)
    return (
      <Box>
        {heading("Fix the cart link", <b>{open ? 32 : 88}%</b>)}
        <Strip i={0} />
        {rail(
          [
            "Tools",
            "Read billing rules",
            "Discussed pricing",
            "Memory notes",
            "Summary.md",
            "New log",
          ],
          open ? 3 : 6,
        )}
        <B act={() => O(!open)}>{open ? "Restore context" : "Compact now"}</B>
      </Box>
    );
  if (i === 90 || i === 101 || i === 102 || i === 146 || i === 140)
    return (
      <Box>
        {heading(title(i), i === 102 ? <Switch defaultChecked /> : controls)}
        <Grid
          s={{
            gridTemplateColumns:
              i === 90 ? "1fr 1fr" : i === 101 ? "42% 1fr" : "36% 1fr",
            gap: 20,
          }}
        >
          <V c={i === 102 ? "soft" : ""}>
            {i === 140 && (
              <input
                placeholder="Search prompts"
                onChange={(e) => Q(e.target.value)}
              />
            )}
            {(i === 140
              ? split(
                  "Summarize|Write release notes|Explain an error|Draft email",
                )
              : i === 101
                ? appNames.slice(0, 8)
                : jobs.slice(1, 7)
            ).map(
              (x, j) =>
                x.toLowerCase().includes(q.toLowerCase()) && (
                  <B
                    c={"row " + (v === j ? "sel" : "")}
                    key={j}
                    draggable
                    onDragStart={(e) =>
                      e.dataTransfer.setData("text/plain", String(j))
                    }
                    act={() => S(j)}
                  >
                    <Brand n={j} z={15} />
                    {x}
                  </B>
                ),
            )}
          </V>
          {i === 146 || i === 140 ? (
            <V key={v} c="appear">
              <Head a={jobs[v]} icon={<Bot n={v} />} />
              <p>
                We’ve prepared the next release for Acme. The update includes a
                refreshed dashboard and a simpler checkout flow.
              </p>
              <textarea
                rows={4}
                placeholder="Add instructions…"
                defaultValue="Highlight the most important changes first."
              />
              <R>
                {space}
                {i === 146 && <B act={() => S((v + 1) % 6)}>Skip</B>}
                <B dark act={() => toggle(v)}>
                  {checked.includes(v)
                    ? "Done"
                    : i === 140
                      ? "Use prompt"
                      : "Approve"}
                </B>
              </R>
            </V>
          ) : (
            <V onDragOver={(e) => e.preventDefault()}>
              {series(i === 90 ? 3 : 4, (j) => (
                <Box
                  key={j}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    S(+e.dataTransfer.getData("text/plain"));
                    toggle(j);
                  }}
                  onClick={() => toggle(j)}
                  c="click"
                  s={{ gap: 4, padding: 11 }}
                >
                  <Head
                    a={i === 101 ? jobs[j] : agents[j + (v % 4)]}
                    b={jobs[(v + j + 1) % 9]}
                    icon={<Bot n={j} />}
                  />
                  <small>
                    {checked.includes(j)
                      ? "Assigned ✓"
                      : i === 90
                        ? "Relayed from previous agent"
                        : i === 101
                          ? "3 sources"
                          : "Drag a task here"}
                  </small>
                </Box>
              ))}
            </V>
          )}
        </Grid>
      </Box>
    );
  if (i === 112)
    return (
      <Box>
        {heading("Handoff Relay")}
        <Grid n={4}>
          {map("Triage|Researcher|Writer|Reviewer", (s, j) => (
            <V key={s} c="center" s={{ opacity: j > t % 4 ? 0.35 : 1 }}>
              <Bot n={j} z={34} />
              {s}
            </V>
          ))}
        </Grid>
        {rail(jobs, 5)}
      </Box>
    );
  if (i === 124)
    return (
      <Box>
        <Head a="Memory">
          <Switch defaultChecked />
        </Head>
        <Tabs labels="All|Personal|Work|Projects" v={v} set={S} />
        {rows.map((a, j) =>
          v && j % 3 !== v - 1 ? null : (
            <V key={a} s={{ gap: 3 }}>
              <small>{a}</small>
              <span contentEditable suppressContentEditableWarning>
                {jobs[j]} with a concise, friendly tone.
              </span>
            </V>
          ),
        )}
        {create}
      </Box>
    );
  if (i === 128)
    return (
      <Box>
        {headModel()}
        <Grid>
          {rows.concat("Qwen 3", "Llama 3.1").map((s, j) => (
            <V key={s}>
              <Head a={s} icon={<Brand n={[8, 11, 7, 9, 0, 8][j]} />}>
                <small>{j * 2 + v + 2} GB</small>
              </Head>
              <Bar v={24 + 13 * j + v * 8} n={j + v > 3 ? 6 : 0} />
            </V>
          ))}
        </Grid>
        <R c="soft">
          16 GB shared memory　{space} {8 + v} GB free
        </R>
      </Box>
    );
  function headModel() {
    return (
      <Head a="MacBook Pro M3 Max" b="16 GB memory">
        <Tabs labels="Q4|Q5|Q8|F16" v={v} set={S} />
      </Head>
    );
  }
  if (i === 130 || i === 134 || i === 144)
    return (
      <V>
        {heading(
          i === 130
            ? "Qwen 2.5 Coder 7B"
            : i === 134
              ? "Best of 3"
              : "Rerank　 ·　 Results",
        )}
        {(i === 130
          ? split(
              "Weights 1 of 3|Weights 2 of 3|Weights 3 of 3|Tokenizer|Template|License",
            )
          : i === 144
            ? rows.concat("Docs", "Support", "Examples")
            : rows.slice(0, 3)
        ).map((s, j) => (
          <R
            key={j}
            c={i === 134 ? "soft click" : "click"}
            onClick={() => S(j)}
            s={{ padding: 7, borderBottom: hair }}
          >
            <Brand n={j} />
            <span className="grow">{s}</span>
            <div style={{ width: "28%" }}>
              <Bar
                h={5}
                v={
                  i === 130 ? (j > 2 ? 100 : (t * 5 + j * 4) % 101) : 84 - j * 9
                }
                n={i === 130 && j > 2 ? 3 : 0}
              />
            </div>
            <small>
              {i === 130
                ? j > 2
                  ? "✓ Ready"
                  : ((t * 5 + j * 4) % 101) + "%"
                : j === v
                  ? "Selected"
                  : 84 - j * 9 + "%"}
            </small>
          </R>
        ))}
        {i === 130 && (
          <small className="soft">
            Pull　　 Verify　　 Load　　 Ready　　　 54 MB/s
          </small>
        )}
      </V>
    );
  return (
    <Box>
      <b>{title(i)}</b>
      {rail(rows)}
    </Box>
  );
}

function Form({ i }) {
  const [val, S] = state(1),
    [text, T] = state(""),
    [done, D] = state([]),
    [pop, O] = state(false),
    [steps, J] = state(0),
    tick = useClock(i === 85 && !pop ? 1250 : 0);
  function toggle(j) {
    D(done.includes(j) ? done.filter((v) => v !== j) : [...done, j]);
  }
  const action = (
    <R>
      {space}
      <B
        act={() => {
          T("");
          D([]);
          O(false);
        }}
      >
        Reset
      </B>
      <B dark act={() => O(true)}>
        {pop ? "Saved ✓" : "Save changes"}
      </B>
    </R>
  );
  if (i === 104)
    return (
      <Box
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          D([...e.dataTransfer.files].map((f) => f.name));
        }}
      >
        <label
          className="xv center soft"
          style={{
            padding: 38,
            border: "2px dashed #609dff",
            background: "var(--tint)",
            cursor: "pointer",
          }}
        >
          <G n={1} z={42} />
          <b>Drop files here or browse</b>
          <small>Local demo · No files are sent</small>
          <input
            type="file"
            multiple
            hidden
            onChange={(e) => D([...e.target.files].map((f) => f.name))}
          />
        </label>
        <small>Up to 10 files　 ·　 PDF, PNG, JPG</small>
        {(done.length ? done : []).map((f, j) => (
          <V key={j}>
            <Head a={f} icon={<G n={14} />}>
              <Tag n={1} />
            </Head>
            <Bar v={100} n={j} />
          </V>
        ))}
      </Box>
    );
  if (i === 85)
    return (
      <Box>
        <R c="soft">
          <Brand n={6} />
          Workspace / New contact{space}
          <G n={11} />
        </R>
        <V s={{ position: "relative", padding: "24px 15%" }}>
          <b className="h">Create contact</b>
          {map("Full name|Email|Company", (v, j) => (
            <V key={j}>
              <small>{v}</small>
              <input
                key={pop ? "human" : tick % 6}
                defaultValue={
                  tick % 6 >= j
                    ? ["Maya Chen", "maya@example.com", "Fieldnote"][j]
                    : ""
                }
                readOnly={!pop}
              />
            </V>
          ))}
          {!pop && (
            <i
              className="blue"
              style={{
                position: "absolute",
                right: "31%",
                top: 90 + Math.min(tick % 6, 2) * 73,
                transition: "top .7s",
              }}
            >
              ➤ Atlas
            </i>
          )}
        </V>
        <Head
          a={pop ? "Manual control" : "Filling in the form…"}
          icon={<Bot />}
        >
          <B act={() => O(!pop)}>{pop ? "Resume" : "Take over"}</B>
        </Head>
      </Box>
    );
  if (i === 116)
    return (
      <Box>
        <Head a="Suggested by AI" b="Pricing announcement">
          <B act={() => D([])}>Undo</B>
        </Head>
        <p style={{ fontSize: 18, lineHeight: 2.1 }}>
          We{" "}
          {map("are thrilled to|announce|a brand new", (s, j) => (
            <React.Fragment key={j}>
              {!done.includes(j) && (
                <del style={{ background: "#ff709933" }}>{s}</del>
              )}{" "}
              <button
                aria-label={"Suggestion " + (j + 1)}
                className="click"
                style={{
                  color: ink,
                  border: 0,
                  background: done.includes(j) ? "transparent" : "#56cc9845",
                }}
                onClick={() => toggle(j)}
              >
                {["will", "launch", "our new"][j]}
              </button>{" "}
            </React.Fragment>
          ))}{" "}
          dashboard this week.
        </p>
        <R>
          {3 - done.length} suggestions{space}
          <B act={() => D([])}>Reject all</B>
          <B dark act={() => D([0, 1, 2])}>
            Accept all
          </B>
        </R>
      </Box>
    );
  if (i === 162)
    return (
      <V c="center">
        <R>
          {map("Success|Error|Promise", (v, j) => (
            <B
              key={j}
              act={() => D([...done, { id: Date.now(), name: v, j }].slice(-4))}
            >
              {v}
            </B>
          ))}
        </R>
        {done.map(({ id, name, j }) => (
          <Box key={id} c="appear" s={{ width: 350, padding: 13 }}>
            <Head
              a={
                ["Changes saved", "Connection failed", "Checking workspace…"][j]
              }
              icon={<Tag n={[1, 3, 0][j]} />}
            >
              <B c="flat" act={() => D(done.filter((d) => d.id !== id))}>
                ×
              </B>
            </Head>
          </Box>
        ))}
      </V>
    );
  if ([155, 138].includes(i))
    return (
      <Box>
        <Head
          a={i === 138 ? "Onboarding flow" : "Getting started"}
          icon={<Bot />}
        >
          <b>{done.length} / 4</b>
          <B act={() => O(!pop)}>
            <G n={15} />
          </B>
        </Head>
        <Bar v={done.length * 25} />
        {(!pop || i === 155) &&
          map(
            i === 138
              ? "Create wireframes|Review copy|Publish assets|QA review"
              : "Create a workspace|Add an integration|Invite your team|Run your first task",
            (s, j) => (
              <R key={s} c="row click" onClick={() => toggle(j)}>
                <input readOnly type="checkbox" checked={done.includes(j)} />
                {done.includes(j) ? <del>{s}</del> : s}
                {space}
                {i === 138 ? <Face n={j} z={16} /> : <G n={21} />}
              </R>
            ),
          )}
      </Box>
    );
  if (i === 158)
    return (
      <Box>
        <R>
          {map("Workspace|Team|Plan", (s, j) => (
            <R key={j} c={j === steps ? "blue" : ""}>
              <Tag n={j === steps ? 0 : j < steps ? 1 : 4}>{String(j + 1)}</Tag>
              <b>{s}</b>
              {j !== 2 && <G n={21} />}
            </R>
          ))}
        </R>
        <V key={steps} c="soft appear">
          <b>
            {["Name your workspace", "Team name", "Invite teammates"][steps]}
          </b>
          <input
            placeholder={
              ["Alex Morgan", "Product team", "team@example.com"][steps]
            }
            value={done[steps] || ""}
            onChange={(e) => {
              const next = done.slice();
              next[steps] = e.target.value;
              D(next);
            }}
          />
        </V>
        {!steps && (
          <>
            <small>Workspace URL</small>
            <input placeholder="acme.app" />
          </>
        )}
        <Bar v={(steps + 1) * 33.34} />
        <R>
          <B act={() => J(Math.max(steps - 1, 0))}>Back</B>
          {space}
          <B dark act={() => (steps === 2 ? O(true) : J(steps + 1))}>
            {pop ? "Done ✓" : steps === 2 ? "Finish" : "Continue"}
          </B>
        </R>
      </Box>
    );
  if (i === 151)
    return (
      <Box>
        <Head a="Run window" b="Research agent" icon={<Bot />}>
          <b>
            {val}:00 – {val + 5}:00
          </b>
        </Head>
        <div className="soft">
          <div
            style={{
              marginLeft: (val / 24) * 100 + "%",
              width: "21%",
              background: "linear-gradient(90deg,#fa407e,#ff9c95)",
              borderRadius: 10,
              padding: 10,
              color: "white",
            }}
          >
            5 hours
          </div>
          <input
            type="range"
            min="0"
            max="19"
            value={val}
            onChange={(e) => S(+e.target.value)}
          />
          <R>
            00:00{space}12:00{space}24:00
          </R>
        </div>
      </Box>
    );
  if ([68, 212].includes(i))
    return (
      <Box>
        <Head
          a="Sales agent"
          b="Choose when Atlas should ask."
          icon={<Bot />}
        />
        <Tabs
          labels={
            i === 68
              ? "Always ask|Balanced|Hands-off"
              : "Careful|Balanced|Hands-off"
          }
          v={val}
          set={S}
        />
        <input
          type="range"
          min={0}
          max={2}
          value={val}
          onChange={(e) => S(+e.target.value)}
        />
        {map("Read files|Run commands|Send emails|Delete records", (s, j) => (
          <Head key={s} a={s} icon={<G n={[14, 22, 9, 28][j]} />}>
            <span className="appear" key={String(j <= val)}>
              <Tag n={j <= val ? 1 : 2}>
                {j <= val
                  ? "Automatic"
                  : j === 3
                    ? "🔒 Always ask"
                    : "Ask first"}
              </Tag>
            </span>
          </Head>
        ))}
      </Box>
    );
  if (i === 71)
    return (
      <Box>
        <Head a="Create a billing schedule" icon={<G n={31} />}>
          <input type="date" defaultValue="2026-12-01" />
        </Head>
        <R>
          Duration
          <input
            type="number"
            value={val}
            min={1}
            onChange={(e) => S(+e.target.value)}
          />
          months
        </R>
        {map("Pro workspace|Member seats|AI credits", (s, j) => (
          <Head key={s} a={s}>
            <b>${[49, 20, 12][j]}</b>
            <Switch checked={!done.includes(j)} onChange={() => toggle(j)} />
          </Head>
        ))}
        <Head a="Total">
          <b className="h">
            $
            {[49, 20, 12].reduce(
              (a, b, j) => a + (done.includes(j) ? 0 : b),
              0,
            ) * val}
          </b>
        </Head>
      </Box>
    );
  return (
    <Box>
      <Head a="Shopify store" b="Connect your store" icon={<Brand n={14} />}>
        <Switch defaultChecked />
      </Head>
      <small>API key</small>
      <input readOnly value="•••••••••••••••••" />
      <small>Workspace URL</small>
      <input
        value={text}
        placeholder="shop.example.com"
        onChange={(e) => T(e.target.value)}
      />
      <select>
        <option>Europe / Berlin</option>
        <option>Asia / Seoul</option>
      </select>
      {action}
    </Box>
  );
}
function Cal({ i }) {
  const label = (d) =>
    new Date(Date.UTC(2026, 11, d)).toLocaleDateString("en-US", {
      timeZone: "UTC",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  function seek(e, d) {
    let day = new Date(Date.UTC(2026, 11, d));
    const jump = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -7,
      ArrowDown: 7,
      Home: -day.getUTCDay(),
      End: 6 - day.getUTCDay(),
    };
    if (e.key === "PageUp" || e.key === "PageDown") {
      const delta = (e.key === "PageUp" ? -1 : 1) * (e.shiftKey ? 12 : 1),
        last = new Date(
          Date.UTC(day.getUTCFullYear(), day.getUTCMonth() + delta + 1, 0),
        ).getUTCDate();
      day.setUTCMonth(
        day.getUTCMonth() + delta,
        Math.min(last, day.getUTCDate()),
      );
    } else if (e.key in jump) day.setUTCDate(day.getUTCDate() + jump[e.key]);
    else return;
    e.preventDefault();
    e.stopPropagation();
    const n =
      Math.round((day.getTime() - Date.UTC(2026, 11, 1)) / 86400000) + 1;
    const m = (day.getUTCFullYear() - 2026) * 12 + day.getUTCMonth() - 11;
    const root = e.currentTarget.closest(".xb");
    if (m < month || m > month + (i === 95 ? 1 : 0)) M(m);
    An(n);
    requestAnimationFrame(() =>
      root?.querySelector('[data-date="' + n + '"]')?.focus(),
    );
  }
  const [preview, H] = state(null),
    [start, S] = state(11),
    [end, E] = state(17),
    [month, M] = state(0),
    [mode, X] = state(1);
  function calendar(j) {
    const date = new Date(2026, 11 + j, 1);
    return (
      <V c="grow">
        <Head
          a={date.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
          })}
        >
          <B act={() => M(month - 1)}>‹</B>
          <B act={() => M(month + 1)}>›</B>
        </Head>
        <Grid n={7} s={{ gap: 3, textAlign: "center" }}>
          {"SMTWTFS".split("").map((s, j) => (
            <small key={j}>{s}</small>
          ))}
          {series(date.getDay(), (k) => (
            <i key={"e" + k} />
          ))}
          {series(new Date(2026, 12 + j, 0).getDate(), (k) => {
            let d =
                Math.round(
                  (Date.UTC(2026, 11 + j, k + 1) - Date.UTC(2026, 11, 1)) /
                    86400000,
                ) + 1,
              final = end ?? preview ?? start;
            return (
              <B
                key={k}
                data-date={d}
                aria-label={label(d)}
                tabIndex={anchor === d ? 0 : -1}
                aria-pressed={
                  d >= Math.min(start, final) && d <= Math.max(start, final)
                }
                onMouseEnter={() => H(d)}
                onMouseLeave={() => H(null)}
                onFocus={() => {
                  An(d);
                  H(d);
                }}
                onKeyDown={(e) => seek(e, d)}
                dark={d === start || d === end}
                c={
                  d > Math.min(start, final) && d < Math.max(start, final)
                    ? "sel"
                    : "flat"
                }
                act={() => {
                  if (i === 75 || end != null) {
                    S(d);
                    E(null);
                  } else {
                    S(Math.min(start, d));
                    E(Math.max(start, d));
                  }
                }}
              >
                {k + 1}
              </B>
            );
          })}
        </Grid>
      </V>
    );
  }
  return (
    <Box>
      <Head a="Calendar" icon={<G n={6} />}>
        <Tabs labels="Day|Week|Month" v={mode} set={X} />
      </Head>
      {mode === 2 ? (
        calendar(month)
      ) : (
        <Grid n={mode ? 5 : 1}>
          {series(mode ? 5 : 1, (j) => (
            <V key={j}>
              <b>
                {["Mon", "Tue", "Wed", "Thu", "Fri"][j]} {14 + j}
              </b>
              {series(4, (k) => (
                <div
                  key={k}
                  className="click"
                  style={{
                    padding: 11,
                    borderLeft: "3px solid " + col[(k + j) % 6],
                    background:
                      col[(k + j) % 6] + (start === j * 4 + k ? "45" : "19"),
                    marginTop: 40 * rnd(j + k),
                    minHeight: 53 + 30 * rnd(j * k),
                    borderRadius: 6,
                  }}
                  onClick={() => S(j * 4 + k)}
                >
                  <small>{9 + 2 * k}:00</small>
                  {["Standup", "Review", "Lunch", "Design"][k]}
                  {start === j * 4 + k && <Face />}
                </div>
              ))}
            </V>
          ))}
        </Grid>
      )}
      <R c="hr">
        <small>All times local</small>
        {space}
        <B dark act={() => toast("Joined demo meeting")}>
          Join meeting
        </B>
      </R>
    </Box>
  );
}
function Sheet({ i }) {
  const headers = split(
    {
      87: "File|Claude|Gemini|Conflict",
      99: "Order|Amount|Region|Action",
      106: "Field|Extracted|Source|Status",
      156: "Invoice|Field|Value|Page",
      197: "Company|Signal|Owner|Stage",
      239: "Company|Owner|Value|Pipeline",
      218: "Input|Action|Output|Result",
    }[i] || "Tool|Category|Website|Created",
  );
  const [sort, S] = state(false),
    [pick, P] = state(-1),
    [q, Q] = state(""),
    [data, D] = state(() =>
      series(7, (j) =>
        [87].includes(i)
          ? [
              [
                "main.ts",
                "auth.ts",
                "layout.tsx",
                "global.css",
                "router.ts",
                "docs.md",
                "task.ts",
              ][j],
              "Edit " + j,
              "Update " + (j + 2),
              j % 2 ? "Review" : "Clear",
            ]
          : i === 99
            ? [
                "Order " + (341 + j),
                "$" + (25 + 220 * j),
                ["US", "EU", "APAC"][j % 3],
                j % 3 ? "Accept" : "Check",
              ]
            : i === 106 || i === 156
              ? [
                  [
                    "Vendor",
                    "Total",
                    "Currency",
                    "Date",
                    "Tax",
                    "Address",
                    "Reference",
                  ][j],
                  [
                    "Northwind",
                    "$11,359",
                    "USD",
                    "Dec 20",
                    "8.2%",
                    "Berlin",
                    "INV-82",
                  ][j],
                  "Invoice.pdf",
                  "Page " + ((j % 2) + 1),
                ]
              : i === 197 || i === 239
                ? [
                    appNames[j + 1],
                    i === 197
                      ? ["New hire", "Funding", "Expansion"][j % 3]
                      : ppls[j % 6],
                    i === 197 ? ppls[j % 6] : "$" + (3 + j) + ",000",
                    ["Lead", "In progress", "Won"][j % 3],
                  ]
                : i === 218
                  ? ["Row " + (j + 1), "Normalize", ppls[j % 6], "Passed"]
                  : [
                      appNames[j + 1],
                      ["Design", "Product", "Engineering"][j % 3],
                      appNames[j + 1].toLowerCase() + ".com",
                      "Jan " + (j + 2) + ", 2026",
                    ],
      ),
    );
  return (
    <Box>
      <Head a={title(i)}>
        <input
          value={q}
          onChange={(e) => Q(e.target.value)}
          placeholder="Search rows"
        />
        <B act={() => S(!sort)}>Sort {sort ? "↓" : "↑"}</B>
      </Head>
      <Grid n={4} className="soft">
        {headers.map((s) => (
          <b key={s}>{s}</b>
        ))}
      </Grid>
      {data.map((r, j) => (
        <Grid
          n={4}
          className={
            "click " + (j === (pick < 0 && i === 99 ? 3 : pick) ? "sel" : "")
          }
          key={j}
          onClick={() => P(j)}
          s={{
            order: sort ? 10 - j : j + 1,
            padding: 9,
            display: r.join(" ").toLowerCase().includes(q.toLowerCase())
              ? "grid"
              : "none",
          }}
        >
          {r.map((v, k) => (
            <R key={k}>
              {k === 0 &&
                (i === 94 ? <input type="checkbox" /> : <Brand n={j + 1} />)}
              {((i === 99 && k === 3) || (i === 94 && k === 1)) && (
                <i
                  style={{
                    background: col[j % 6],
                    width: 9,
                    height: 9,
                    borderRadius: 3,
                  }}
                />
              )}
              <span
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) => {
                  r[k] = e.currentTarget.textContent;
                  D([...data]);
                }}
              >
                {v}
              </span>
            </R>
          ))}
        </Grid>
      ))}
      {pick >= 0 && (
        <R c="soft" s={{ order: 12 }}>
          <Tag n={1} />
          {data[pick].join(" · ")}
        </R>
      )}
    </Box>
  );
}

function Tree({ i = 63 }) {
  const [fold, set] = state({}),
    [focus, select] = state(-1),
    time = useClock(1000);
  const org = i === 46,
    decision = i === 100 || i === 148,
    hand = i === 33;
  const names =
    {
      46: ppls.slice(0, 3).concat(agents),
      100: split(
        "Choose rollout|Gradual release|Launch now|Hold for QA|5% canary|25% cohort",
      ),
      148: split(
        "Checkout failed|Payments API|Client config|Inventory|Expired token|Timeout",
      ),
      25: split("Team lead|Research|Engineering|Design|QA|Review"),
    }[i] || agents;
  function node(j, sub = false) {
    const isLeaf = org ? j > 2 : ![0, 1].includes(j),
      here = focus === j,
      open = !fold[j];
    return (
      <Box
        key={j}
        c="click appear"
        s={{
          width: "100%",
          maxWidth: org ? 232 : 219,
          padding: 11,
          gap: 8,
          fontSize: 12,
          borderColor: here ? col[0] : line,
        }}
        onClick={() => {
          select(here ? -1 : j);
          if (!isLeaf && !sub && i !== 63) set({ ...fold, [j]: open });
        }}
      >
        <Head
          icon={
            org && j < 3 ? <Face n={j} /> : <Brand n={[0, 7, 1, 9, 2, 5][j]} />
          }
          a={<span className="trunc">{names[j]}</span>}
          b={
            org
              ? j < 3
                ? "Team lead"
                : "Reports to lead"
              : decision
                ? "Option " + (j + 1)
                : [
                    "Opus 5.5",
                    "Gemini Pro",
                    "Codex",
                    "Sonnet",
                    "DeepSeek",
                    "Haiku",
                  ][j]
          }
        >
          {!(org && j > 2) && (
            <Tag n={decision ? j % 4 : time % 6 === j ? 1 : 0}>
              {decision ? [95, 84, 32, 23, 94, 80][j] + "%" : null}
            </Tag>
          )}
        </Head>
        <span>
          {decision
            ? [
                "Review evidence",
                "Selected path",
                "High risk",
                "Ruled out",
                "Check session",
                "Passed",
              ][j]
            : jobs[j]}
        </span>
        {i === 25 ? (
          <Bar v={20 + ((time * 5 + j * 17) % 80)} />
        ) : (
          <R>
            <small>
              $0.{42 - j * 5} · {time + 26 - j * 2}s
            </small>
            {space}
            {!isLeaf && !sub && (
              <B
                c="flat"
                aria-expanded={open}
                aria-label={(open ? "Collapse " : "Expand ") + names[j]}
                act={(e) => {
                  e.stopPropagation();
                  set({ ...fold, [j]: open });
                }}
              >
                <G n={open ? 15 : 21} />
              </B>
            )}
          </R>
        )}
        {here &&
          (i === 63 ? (
            <V
              role="dialog"
              c="soft appear"
              onClick={(e) => e.stopPropagation()}
            >
              <Head a="Run log">
                <B act={() => select(-1)}>×</B>
              </Head>
              <small>00:01 · Received task</small>
              <small>00:05 · {jobs[j]}</small>
              <B act={() => select(-1)}>Retry</B>
            </V>
          ) : (
            <small className="blue">
              ✓ {open ? "Selected" : "Show branch"}
            </small>
          ))}
      </Box>
    );
  }
  if (hand)
    return (
      <V>
        <Grid n={3}>{[1, 5, 3].map((j) => node(j, true))}</Grid>
        <svg viewBox="0 0 750 74" width="100%">
          {[120, 370, 370, 630].map((x, j) => (
            <path
              key={j}
              stroke={col[0]}
              opacity=".6"
              fill="none"
              d={
                "M" +
                x +
                " 0V22Q" +
                x +
                " 36 " +
                (x + (j % 2 ? -12 : 12)) +
                " 36H" +
                (j < 2 ? 246 : 505) +
                "v38"
              }
            />
          ))}
        </svg>
        <Grid s={{ width: "70%", margin: "auto" }}>
          {["Researcher → Writer", "Writer → Reviewer"].map((d, j) => (
            <V key={j} c="soft">
              <small>{d}</small>
              {map(
                "Support macro for refunds|API release notes|Changelog v2",
                (s, l) => (
                  <Box
                    key={l}
                    c="click"
                    s={{ padding: 10 }}
                    onClick={() => select(l + j * 3)}
                  >
                    <Head
                      icon={<Brand n={l + 1} />}
                      a={s}
                      b={
                        focus === l + j * 3
                          ? "Files and comments attached"
                          : "✓ Looks good"
                      }
                    />
                  </Box>
                ),
              )}
            </V>
          ))}
        </Grid>
      </V>
    );
  return (
    <V c="xTree">
      <Head a={org ? "Organization" : decision ? title(i) : "✦  Agents"}>
        <small>
          {fold[0]
            ? "1 node"
            : (org
                ? 6 - (fold[1] ? 2 : 0) - (fold[2] ? 1 : 0)
                : i === 25
                  ? fold[1]
                    ? 4
                    : 7
                  : fold[1]
                    ? 4
                    : 6) + " nodes"}
        </small>
        <Tag />{" "}
        <b>{decision ? "Review" : "$" + (0.52 + time * 0.01).toFixed(2)}</b>
      </Head>
      <R c="center">{node(0)}</R>
      {!fold[0] && (
        <>
          <svg
            className="treeLink"
            width="100%"
            height="42"
            viewBox="0 0 750 42"
            preserveAspectRatio="none"
          >
            {(org ? [188, 562] : [120, 375, 630]).map((x) => (
              <path
                key={x}
                stroke={org ? col[x % 7] : i === 148 ? "#c3c3c3" : "#9ac5ff"}
                d={"M375 0C375 33 " + x + " 5 " + x + " 42"}
                fill="none"
              />
            ))}
          </svg>
          <Grid
            n={org ? 2 : 3}
            s={{ justifyItems: "center", alignItems: "start" }}
          >
            {(org ? [1, 2] : [1, 2, 3]).map((j) => (
              <V key={j} s={{ width: "100%", alignItems: "center" }}>
                {node(j)}
                {org
                  ? !fold[j] && (
                      <Grid n={j === 1 ? 2 : 1} s={{ width: "100%" }}>
                        {j === 1 ? (
                          <>
                            {node(3)}
                            {node(4)}
                          </>
                        ) : (
                          node(5)
                        )}
                      </Grid>
                    )
                  : i !== 148 &&
                    (j === 1 || i === 25) &&
                    !fold[1] && (
                      <V c="lineup" s={{ width: "100%" }}>
                        {node(i === 25 ? j + 2 : 4)}
                        {i !== 25 && !org && node(5)}
                      </V>
                    )}
              </V>
            ))}
          </Grid>
          {i === 148 && !fold[1] && (
            <Grid s={{ width: "57%", paddingTop: 16, borderTop: hair }}>
              {node(4)}
              {node(5)}
            </Grid>
          )}
        </>
      )}
    </V>
  );
}

function AssistantLanding() {
  const options = [
    "Company knowledge",
    "Create document",
    "Create presentation",
    "Create table",
    "Generate image",
    "Deep research",
    "Visualize data",
  ];
  const [text, T] = state(""),
    [items, Items] = state([]),
    [expanded, Expand] = state(true),
    [phase, Phase] = state(-1),
    [waiting, Wait] = state(false);
  const panel = useRef(null),
    next = useRef(null);
  const started = items.length > 0;
  const [shown, Shown] = state(0),
    [history, History] = state([]);
  useEffect(() => {
    if (phase !== 3) return;
    const start = performance.now();
    const id = setInterval(() => {
      const elapsed = performance.now() - start;
      const progress = Math.min(
        1,
        Math.max(
          0,
          (elapsed - 170) /
            ([0, 2, 4].includes(options.indexOf(items.at(-1))) ? 2450 : 1570),
        ),
      );
      Shown(progress);
      if (progress === 1) clearInterval(id);
    }, 32);
    return () => clearInterval(id);
  }, [phase]);
  function run(value) {
    if (!value.trim() || waiting) return;
    T("");
    Wait(true);
    next.current = setTimeout(() => {
      Items((a) => [...a, value]);
      Shown(0);
      Phase(0);
      Expand(true);
      Wait(false);
    }, 215);
  }
  useEffect(() => () => clearTimeout(next.current), []);
  useEffect(() => {
    if (!started) return;
    const ids = [670, 1370, 1940].map((ms, j) =>
      setTimeout(() => {
        Phase(j + 1);
        if (j === 2) Expand(false);
      }, ms),
    );
    return () => ids.forEach(clearTimeout);
  }, [items]);
  useLayoutEffect(() => {
    if (panel.current) panel.current.scrollTop = panel.current.scrollHeight;
  }, [phase, items]);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening";
  const mode = (s) =>
    s === options[1]
      ? 1
      : s === options[3] || s === options[6]
        ? 2
        : s === options[5]
          ? 3
          : 0;
  const steps = [
    [
      "Reading your message",
      "Reviewing the campaign and brand files",
      "Ranking ideas by impact",
    ],
    [
      "Reading your request",
      "Checking the brand voice",
      "Outlining the document",
    ],
    [
      "Reading Media-Budget and Results-Q2",
      "Matching spend to results",
      "Preparing the breakdown",
    ],
    [
      "Planning the research",
      "Reviewing market and survey data",
      "Identifying common themes",
    ],
  ];
  const answer = [
    "Three directions to explore",
    "Draft outline",
    "Channel breakdown",
    "Research plan",
  ];
  const details = [
    [
      "Start with the main customer question.",
      "Show how the product solves it.",
      "Invite readers to try a concrete next step.",
    ],
    [
      "Summarize the purpose and audience.",
      "Explain the recommendation and evidence.",
      "List next steps with owners and dates.",
    ],
    [
      "Compare spend and conversion by channel.",
      "Highlight changes from last quarter.",
      "Flag channels with room to improve.",
    ],
    [
      "Define a question for the campaign.",
      "Compare market data with survey responses.",
      "Check findings against the original sources.",
    ],
  ];
  return (
    <div className={"home269" + (started ? " homeThread" : "")}>
      {!started ? (
        <h2>Good {greeting}! What's next on your list?</h2>
      ) : (
        <div className="homeHistory" ref={panel}>
          {items.map((s, j) => {
            const k = mode(s),
              ratio = j === items.length - 1 ? shown : 1,
              stage = j === items.length - 1 ? phase : 3;
            return (
              <div key={j}>
                <div className="homePost">{s}</div>
                <button
                  aria-label={
                    stage === 3
                      ? "Worked for 2s"
                      : "Thinking " + (stage === 0 ? 0 : 1) + "s"
                  }
                  aria-expanded={
                    j === items.length - 1 ? expanded : history.includes(j)
                  }
                  onClick={(e) => {
                    if (j === items.length - 1) Expand(!expanded);
                    else
                      History((a) =>
                        a.includes(j) ? a.filter((x) => x !== j) : [...a, j],
                      );
                  }}
                >
                  {stage === 3
                    ? "Worked for 2s"
                    : "Thinking " + (stage === 0 ? 0 : 1) + "s"}
                </button>
                <div className="homeSteps">
                  {steps[k].slice(0, stage + 1).map((line) => (
                    <div key={line}>{line}</div>
                  ))}
                  {stage === 3 && <div>Ready</div>}
                </div>
                {stage === 3 && (
                  <div className="homeReply">
                    <b>
                      {answer[k].slice(
                        0,
                        Math.ceil(ratio * 8 * answer[k].length),
                      )}
                    </b>
                    <ol>
                      {details[k].map((l, n) => {
                        const t = ((ratio - 0.125) * 3) / 0.875 - n;
                        return t > 0 ? (
                          <li key={l}>{l.slice(0, Math.ceil(l.length * t))}</li>
                        ) : null;
                      })}
                    </ol>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
      <Composer
        text={text}
        T={T}
        send={() => run(text)}
        full={!started}
        screen={236}
        replied={started}
      />
      {!started && (
        <div className="homeQuick">
          {options.map((s, j) => (
            <button key={s} onClick={() => run(s)}>
              <G n={[22, 14, 23, 10, 33, 0, 19][j]} z={14} />
              {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const insightIds = [167, 60, 163, 121, 150, 151];
const insightNames = [
  "Research agent activity",
  "Support agent this week",
  "Research agent tokens",
  "Support agent latency",
  "Customer migration",
  "Nightly reindex",
];
const insightColors = [
  "#ff8135",
  "#aa4cff",
  "#2ac971",
  "#ff409c",
  "#0fb8fd",
  "#fa4435",
];
const insightPaths = [
  "M10 1 3 9h4l-1 6 7-9H9z",
  "M6 2h4M8 2v2m0 3v2l2 1m3-6-1 1M8 4a5.3 5.3 0 1 0 .01 0",
  "M2 5V12C2 15 14 15 14 12V5M2 8C2 11 14 11 14 8M2 5C2 1 14 1 14 5S2 9 2 5",
  "M1 8h3l2-4 3 8 2-5 1 1h3",
  "M13 4H6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H3M13 2.6a1.4 1.4 0 1 0 .01 0M3 10.6a1.4 1.4 0 1 0 .01 0",
  "M2 6h12M5 1v3m6-3v3M4 3h8q2 0 2 2v7q0 2-2 2H4q-2 0-2-2V5q0-2 2-2M5 10h3",
];
function AgentInsights({ i }) {
  const all = i === 2;
  return (
    <div className={"aiSurface" + (all ? " aiAll" : "")}>
      <div
        className="aiDeck"
        onKeyDown={(e) => {
          if (e.key === "Escape") e.stopPropagation();
        }}
      >
        {(all ? insightIds : [i]).map((n) => {
          const j = insightIds.indexOf(n);
          return (
            <div className="aiWidget" key={n}>
              <div className="aiTop">
                <span style={{ color: insightColors[j] }}>
                  <svg width="16" height="16" viewBox="0 0 16 16">
                    <path
                      d={insightPaths[j]}
                      fill={j ? "none" : "currentColor"}
                      stroke="currentColor"
                      strokeWidth={j ? 1.4 : 0.2}
                      strokeLinejoin="round"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                {all
                  ? [
                      "Tool calls",
                      "Time this week",
                      "Tokens per run",
                      "Response time",
                      "Customer migration",
                      "Next run",
                    ][j]
                  : insightNames[j]}
                <button type="button">
                  Open{" "}
                  <svg width="14" height="14" viewBox="0 0 16 16">
                    <path
                      d="M2 8h11m-4-4 4 4-4 4"
                      stroke="currentColor"
                      fill="none"
                      strokeWidth="1.2"
                    />
                  </svg>
                </button>
              </div>
              <div className="aiBody">
                {n === 151 ? (
                  <MinuteWindow />
                ) : n === 150 ? (
                  <InsightMigration />
                ) : n === 60 ? (
                  <InsightWeek />
                ) : (
                  <InsightPlot n={n} all={all} />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
function useInsightTime(ms, count = 10000) {
  const [idx, set] = state(0);
  useEffect(() => {
    const id = setInterval(() => set((t) => (t + 1) % count), ms);
    return () => clearInterval(id);
  }, [ms, count]);
  return idx;
}
const aiPad = (n) => String(n).padStart(2, "0");
const aiHM = (m) =>
  (m >= 60 ? Math.floor(m / 60) + "h " + aiPad(m % 60) : m) + "m";
const aiWithin = (x, low, high) => Math.max(low, Math.min(high, x));
function InsightWeek() {
  const t = useInsightTime(1400, 60),
    [mouse, M] = state(-1),
    [focus, F] = state(-1),
    sel = mouse >= 0 ? mouse : focus;
  const names = ["Working", "Tool calls", "Waiting on you", "Idle"],
    colors = ["#0096ff", "#a64cfa", "#fe4099", "#efb000"];
  const round = Math.floor(t / 10),
    part = t % 10,
    work = 1468 + round * 70 + Math.min(part, 6) * 7,
    amounts = [
      work,
      372 + t * 3,
      641 + round * 18 + Math.max(0, part - 6) * 6,
      219,
    ];
  const total = amounts.reduce((a, b) => a + b),
    sizes = amounts.map((x) => Math.round((x * 100) / total));
  const bind = (j) => ({
    onPointerEnter: () => M(j),
    onPointerLeave: () => M(-1),
  });
  return (
    <div className="aiWeek">
      <div className="aiFlex">
        <strong>{aiHM(total)}</strong>
        <div className="aiLegend">
          {names.map((x, j) => (
            <span
              key={x}
              style={{
                opacity: sel < 0 || sel === j ? 1 : 0.4,
                color: sel === j ? "#333" : "",
              }}
            >
              <i style={{ background: colors[j] }} />
              {x}
            </span>
          ))}
        </div>
      </div>
      <div className="aiStripes">
        {Array.from({ length: 60 }, (_, k) => {
          let part = 0;
          const j = amounts.findIndex(
            (v) => (part += v) > ((k + 0.5) * total) / 60,
          );
          return (
            <i
              key={k}
              style={{
                background: colors[j],
                opacity: sel < 0 || sel === j ? 1 : 0.2,
                animationDelay: 9 * k + "ms",
              }}
            />
          );
        })}
      </div>
      <ul>
        {names.map((x, j) => (
          <li
            key={x}
            aria-label={x + ": " + aiHM(amounts[j]) + ", " + sizes[j] + "%"}
            tabIndex={0}
            {...bind(j)}
            onFocus={() => F(j)}
            onBlur={() => F(-1)}
            style={{ opacity: sel < 0 || sel === j ? 1 : 0.4 }}
          >
            <div style={{ borderColor: colors[j] }}>
              {aiHM(amounts[j])}
              <span>{sizes[j]}%</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
function InsightMigration() {
  const tick = useInsightTime(200, 88),
    done = tick >= 70,
    frac = Math.min(tick / 70, 1);
  const sec = done
    ? 846
    : Math.round(846 * (1 - frac) + 50 * Math.sin(Math.PI * frac));
  return (
    <div className="aiMigration">
      <div className="aiFlex">
        <div>
          <strong>Postgres</strong>
          <div>prod-eu-1</div>
        </div>
        <div className="aiLink">
          <span className="aiPill">
            {done ? "DONE" : "ETA"}{" "}
            <span>
              ·{" "}
              <b style={{ color: done ? "#23b868" : "" }}>
                {sec >= 60
                  ? Math.floor(sec / 60) + "M " + aiPad(sec % 60)
                  : sec}
                S
              </b>
            </span>
          </span>
        </div>
        <div style={{ textAlign: "right" }}>
          <strong>Supabase</strong>
          <div>eu-central-1</div>
        </div>
      </div>
      <div className="aiRail">
        <div
          key={tick < 1 ? "reset" : "moving"}
          style={{
            width: (done ? 100 : Math.max(5, 100 * frac)) + "%",
            background: done ? "#30cc79" : "",
          }}
        >
          <i className={done ? "aiDone" : ""} />
        </div>
      </div>
    </div>
  );
}

function InvoicePaper() {
  const [front, flip] = state(0),
    [issued, issue] = state(false);
  const [checked, change] = state([null, null, null]);
  const [amounts, update] = state([1250, 480, 7736.4]);
  const [editing, edit] = state(-1),
    [draft, write] = state("");
  const pages = useRef([]);
  const money = (v) =>
    v.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  const dollars = (v) => "$" + money(v);
  const debt = (v) => (v > 0 ? "-" : "") + dollars(v);
  const rows = [
    ["Growth plan", 1, 1250, 1250],
    ["Extra seats", 12, 40, 480],
    ["API calls (per 1k)", 18420, 0.42, 7736.4],
  ];
  const cents = amounts.reduce(
    (n, a, j) => n + (checked[j] === false ? 0 : Math.round(a * 100)),
    0,
  );
  const tax = Math.round(cents / 5),
    total = (cents + tax) / 100;
  const navigate = (j) => {
    flip(j);
    pages.current[j]?.focus({ preventScroll: true });
  };
  const byKey = (e, j) => {
    const to = {
      ArrowUp: 1 - j,
      ArrowDown: 1 - j,
      ArrowLeft: 1 - j,
      ArrowRight: 1 - j,
      Home: 0,
      End: 1,
    }[e.key];
    if (to !== undefined) {
      e.preventDefault();
      navigate(to);
    }
  };
  const toggle = (j) => change((v) => v.map((x, k) => (j === k ? !x : x)));
  function input(j) {
    const text = editing === j ? draft : money(amounts[j]);
    const save = (e) => {
      const next = Math.min(
        rows[j][3],
        Math.max(0, parseFloat(e.currentTarget.value) || 0),
      );
      update((v) =>
        v.map((x, k) =>
          j === k ? Math.round((next + Number.EPSILON) * 100) / 100 : x,
        ),
      );
      edit(-1);
    };
    return (
      <label>
        <span>$</span>
        <input
          aria-label={"Credit amount for " + rows[j][0]}
          inputMode="decimal"
          disabled={issued || checked[j] === false}
          value={text}
          onFocus={() => {
            edit(j);
            write(String(amounts[j]));
          }}
          onChange={(e) => write(e.target.value.replace(/[^0-9.\-]/g, ""))}
          onBlur={save}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              e.currentTarget.blur();
            }
            if (e.key === "Escape") {
              e.preventDefault();
              e.stopPropagation();
              write(String(amounts[j]));
            }
          }}
        />
      </label>
    );
  }
  const heading = (credit) => (
    <header>
      <b>{credit ? "Credit note" : "$11,359.68"}</b>
      <div>
        {credit ? (
          dollars(total) + " credited on 1 Oct 2026"
        ) : (
          <>
            Due 31 Oct 2026{" "}
            <a href="#pay" onClick={(e) => e.preventDefault()}>
              Pay online
            </a>
          </>
        )}
        {credit && issued && (
          <>
            {" "}
            <strong>Issued</strong>
          </>
        )}
      </div>
      <div>
        <i />
        Lumen Labs, Inc.
      </div>
    </header>
  );
  const terms = (credit) => (
    <div className="ivTerms">
      <small>Terms</small>
      {(credit
        ? [
            ["Credit note no", "CN-0117"],
            [
              "Related invoice",
              <button onClick={() => navigate(0)}>INV-2041</button>,
            ],
            ["Billing period", "1 Sep – 30 Sep 2026"],
            ["Date of issue", "1 Oct 2026"],
          ]
        : [
            ["Invoice no", <b>INV-2041</b>],
            ["Invoice date", "1 Oct 2026"],
            ["Due date", "31 Oct 2026"],
            ["Billing period", "1 Sep – 30 Sep 2026"],
          ]
      ).map(([name, v]) => (
        <div key={name}>
          <span>{name}</span>
          {v}
        </div>
      ))}
    </div>
  );
  const totals = (credit) => (
    <div className="ivTotals">
      <div>
        Subtotal<span>{credit ? dollars(cents / 100) : "$9,466.40"}</span>
      </div>
      <div>
        Tax<span>{credit ? dollars(tax / 100) : "$1,893.28"}</span>
      </div>
      <b>
        {credit ? "Adjustment total" : "Total"}
        <span>{credit ? debt(total) : "$11,359.68"}</span>
      </b>
      {credit && (
        <>
          <div>
            Applied to invoice<span>{debt(total)} USD</span>
          </div>
          <button
            className={issued ? "ivWhite" : "ivDark"}
            disabled={!issued && !cents}
            onClick={() => issue(!issued)}
          >
            {issued ? "Edit credit note" : "Issue credit note"}
          </button>
        </>
      )}
    </div>
  );
  return (
    <div className="ivDesk">
      <div className="ivScale">
        <header className="ivTop">
          <div role="tablist" aria-label="Document">
            <i style={{ transform: "translateX(" + front * 100 + "%)" }} />
            {["Invoice", "Credit note"].map((s, j) => (
              <button
                key={j}
                role="tab"
                ref={(b) => {
                  pages.current[j] = b;
                }}
                aria-selected={j === front}
                onClick={() => navigate(j)}
                onKeyDown={(e) => byKey(e, j)}
                tabIndex={j === front ? 0 : -1}
              >
                {s}
              </button>
            ))}
          </div>
          <button
            key={front}
            className="ivWhite"
            title="Demo – connect your own PDF export"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
            >
              <path d="M7 1v8m-3-3 3 3 3-3M2 11v1h10v-1" />
            </svg>
            PDF
          </button>
          {!front && (
            <button className="ivWhite ivCredit" onClick={() => navigate(1)}>
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                stroke="currentColor"
              >
                <path d="M5 2 1 5.5 5 9M1 5.5h8a3.3 3.3 0 0 1 0 6.6H7" />
              </svg>
              Credit invoice
            </button>
          )}
        </header>
        <div className="ivStack">
          <article className="ivBill" inert={front === 1}>
            <div>
              {heading(false)}
              <div className="ivAddress">
                <div>
                  <small>From</small>
                  <b>Lumen Labs, Inc.</b>48 Harbour Street
                  <br />
                  Bristol
                  <br />
                  BS1 4RN
                  <br />
                  United Kingdom
                </div>
                <div>
                  <small>To</small>
                  <b>Northwind Logistics GmbH</b>Speicherstraße 12
                  <br />
                  Hamburg
                  <br />
                  20457
                  <br />
                  Germany
                </div>
              </div>
              {terms(false)}
              <div className="ivRows">
                <small>
                  Name<span>Qty</span>
                  <span>Rate</span>
                  <span>Tax</span>
                  <span>Price</span>
                </small>
                {rows.map(([name, num, rate, max], j) => (
                  <React.Fragment key={j}>
                    {j === 2 && <b>Metered usage</b>}
                    <div>
                      <span>{name}</span>
                      <span>{num.toLocaleString("en-US")}</span>
                      <span>{dollars(rate)}</span>
                      <span>20%</span>
                      <span>{dollars(max)}</span>
                    </div>
                  </React.Fragment>
                ))}
              </div>
              {totals(false)}
            </div>
          </article>
          <article className="ivNote" inert={front === 0}>
            <div>
              {heading(true)}
              {terms(true)}
              <div className="ivAdjust">
                <small>Lines to credit</small>
                <header>
                  Name<span>Total</span>
                  <span>Credit amount</span>
                </header>
                {rows.map(([name, num, rate, max], j) => (
                  <div key={name} data-off={checked[j] === false}>
                    <button
                      aria-label={"Credit " + name}
                      role="checkbox"
                      aria-checked={checked[j] !== false}
                      disabled={issued}
                      onClick={() => toggle(j)}
                    >
                      <svg
                        width="10"
                        height="10"
                        viewBox="0 0 10 10"
                        fill="none"
                        stroke="white"
                        strokeWidth="1.4"
                      >
                        <path
                          pathLength="10"
                          strokeDasharray="10"
                          strokeDashoffset={checked[j] !== false ? 0 : 10}
                          d="M2 5 4 7 8 3"
                        />
                      </svg>
                    </button>
                    <span>{name}</span>
                    <span>{dollars(max)}</span>
                    {input(j)}
                  </div>
                ))}
              </div>
              {totals(true)}
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}

const issueData = [
  [
    "#412",
    "4 min ago",
    "Fix sign-up after the auth key rotation",
    "New users could not start sessions after the signing key changed. Triage is testing a fix for the cause.",
    "High",
    "78",
    "Triage is on it",
    "#ff198d",
    28,
  ],
  [
    "feat/csv-export",
    "18 min ago",
    "Add CSV export to the billing page",
    "Customers need to export several invoices at once. Coder is adding filters for date and currency.",
    "Medium",
    "+214 −12",
    "Coder is on it",
    "#ff8200",
    31,
  ],
  [
    "#415",
    "32 min ago",
    "Upgrade the app to React 19.2",
    "Migrates forms to actions and removes two polyfills. A reviewer needs to approve the move to staging.",
    "Medium",
    "+96 −131",
    "Upkeep",
    "#8754ec",
    16,
  ],
  [
    "#405",
    "1 h ago",
    "API docs updated for v2.4",
    "Adds examples for the latest endpoints and points readers of the pagination guide to cursor navigation.",
    "Low",
    "+540 −310",
    "Docs",
    "#03bda9",
    14,
  ],
  [
    "fix/tool-backoff",
    "Just now",
    "Researcher loops on a rate-limited tool",
    "Researcher kept retrying after a rate limit from github.search_code. There were 2,400 calls in ten minutes.",
    "Urgent",
    "",
    "Watchdog is on it",
    "#e44525",
    30,
  ],
  [
    "#409",
    "2 h ago",
    "Round invoice totals once, not per line",
    "Rounding each item caused a cent difference from the PDF. The fix rounds the total and covers 14 currencies.",
    "Medium",
    "207",
    "Ledger is on it",
    "#08b1a4",
    31,
  ],
];
function Issues() {
  const [cycle, Mode] = state(false),
    [index, I] = state(0),
    [exit, Leaving] = state(-1);
  const [hover, H] = state(false),
    [focused, F] = state(false),
    [delta, D] = state(0);
  const drag = useRef(null),
    timer = useRef();
  function go(to, advance = false) {
    const next = (to + 6) % 6;
    if (index === next) return;
    clearTimeout(timer.current);
    Leaving(advance && !cycle ? index : -1);
    I(next);
    timer.current = setTimeout(() => Leaving(-1), 285);
  }
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (hover || focused) return;
    const t = setTimeout(() => go(index + 1, true), 3200);
    return () => clearTimeout(t);
  }, [cycle, index, hover, focused]);
  const key = (e) => {
    const k = e.key;
    if (k === "Escape") {
      e.stopPropagation();
      return;
    }
    const n = {
      Home: 0,
      End: 5,
      ArrowLeft: index - 1,
      ArrowUp: index - 1,
      ArrowRight: index + 1,
      ArrowDown: index + 1,
    }[k];
    if (n != null) {
      e.preventDefault();
      e.stopPropagation();
      go(n, k === "ArrowDown" || k === "ArrowRight" || k === "End");
    }
  };
  const switchMode = (v) => {
    if (v !== cycle) {
      Mode(v);
      H(false);
      F(false);
      I(0);
      Leaving(-1);
      D(0);
    }
  };
  const swiping = (e) => {
    if (!cycle && drag.current !== null) {
      if (
        Math.abs(e.clientX - drag.current) > 6 &&
        !e.currentTarget.hasPointerCapture(e.pointerId)
      )
        e.currentTarget.setPointerCapture(e.pointerId);
      D(e.clientX - drag.current);
    }
  };
  return (
    <div className="issueDemo">
      <div className="issueTabs">
        {["Stack", "Cycle"].map((s, j) => (
          <button
            key={s}
            aria-pressed={cycle === !!j}
            onClick={() => switchMode(!!j)}
          >
            {s}
          </button>
        ))}
      </div>
      <div
        key={String(cycle)}
        className={cycle ? "issueCycle" : "issueStack"}
        tabIndex={0}
        role="region"
        aria-label="Issues the agents found"
        onKeyDown={key}
        onFocus={() => F(true)}
        onBlur={() => F(false)}
        onMouseEnter={() => H(true)}
        onMouseLeave={() => H(false)}
        onPointerDown={(e) => {
          if (cycle || e.button !== 0) return;
          drag.current = e.clientX;
        }}
        onPointerMove={swiping}
        onPointerLeave={(e) => {
          if (!e.currentTarget.hasPointerCapture(e.pointerId)) {
            drag.current = null;
            D(0);
          }
        }}
        onPointerUp={(e) => {
          if (drag.current === null) return;
          const dx = e.clientX - drag.current;
          drag.current = null;
          D(0);
          const rect = e.currentTarget.getBoundingClientRect();
          if (Math.abs(dx) > 60) go(index + (dx < 0 ? 1 : -1), dx < 0);
          else if (
            Math.abs(dx) <= 6 &&
            e.clientY >= rect.top + (30 * rect.height) / 194 &&
            e.clientY <= rect.bottom
          )
            go(index + 1, true);
        }}
        onPointerCancel={() => {
          drag.current = null;
          D(0);
        }}
      >
        {issueData.map(
          ([id, age, title, body, priority, count, owner, c, glyph], j) => {
            const pos = (j - index + 6) % 6,
              layer = Math.min(3, pos),
              top = pos === 0,
              slot = top ? 1 : pos === 1 ? 0 : pos === 5 ? 2 : pos < 4 ? -1 : 3;
            const icon = (
              <span
                className="issueIcon"
                style={{ color: c, background: c + "16" }}
              >
                <G n={glyph} z={14} />
              </span>
            );
            const style = cycle
              ? {
                  top:
                    slot === 1
                      ? 52
                      : slot === 0
                        ? 0
                        : slot === 2
                          ? 224
                          : slot < 0
                            ? -48
                            : 272,
                  left: top ? 0 : 14,
                  right: top ? 0 : 14,
                  height: top ? 164 : 44,
                  opacity: slot < 0 || slot > 2 ? 0 : 1,
                  zIndex: top ? 4 : 1,
                }
              : {
                  transform:
                    top && delta
                      ? "translateX(" +
                        delta +
                        "px) rotate(" +
                        delta * 0.04 +
                        "deg)"
                      : "translateY(" +
                        -layer * 10 +
                        "px) scale(" +
                        (1 - 0.05 * layer) +
                        ")",
                  zIndex: exit === j ? 9 : 6 - pos,
                  opacity: pos > 3 ? 0 : 1,
                };
            return (
              <article
                key={id}
                className={
                  "issueCard " +
                  (top ? "front " : "") +
                  (exit === j ? "issueOut " : "") +
                  (top && delta ? "issueDrag" : "")
                }
                style={style}
                aria-hidden={!top}
              >
                {cycle && (
                  <div className="issueMini">
                    {icon}
                    <b>{title}</b>
                    <span>{id}</span>
                  </div>
                )}
                <div className="issueFull">
                  <div className="issueHead">
                    {icon}
                    <span>{id}</span>
                    <time>{age}</time>
                  </div>
                  <b>{title}</b>
                  <p>{body}</p>
                  <div className="issueMeta">
                    <G n={8} z={13} />
                    {priority}
                    {count && (
                      <>
                        <G n={13} z={13} />
                        {count}
                      </>
                    )}
                    <span>{owner}</span>
                    <i />
                  </div>
                </div>
              </article>
            );
          },
        )}
      </div>
      {cycle ? (
        <div aria-live="polite" className="issueSR">
          {index + 1} of 6: {issueData[index][2]}
        </div>
      ) : (
        <div
          className="issueNav"
          onMouseEnter={() => H(true)}
          onMouseLeave={() => H(false)}
        >
          <button aria-label="Previous issue" onClick={() => go(index - 1)}>
            <G n={25} />
          </button>
          <span aria-live="polite">{index + 1} / 6</span>
          <button aria-label="Next issue" onClick={() => go(index + 1, true)}>
            <G n={21} />
          </button>
        </div>
      )}
    </div>
  );
}

const dashboardPeriods = [
  {
    dates: [
      "5 Oct",
      "5 Oct",
      "6 Oct",
      "6 Oct",
      "6 Oct",
      "7 Oct",
      "7 Oct",
      "7 Oct",
      "8 Oct",
      "8 Oct",
      "8 Oct",
      "9 Oct",
      "9 Oct",
      "9 Oct",
      "10 Oct",
      "10 Oct",
      "10 Oct",
      "11 Oct",
      "11 Oct",
      "11 Oct",
      "Today",
    ],
    series: [
      [
        57, 50, 57, 58, 62, 62, 67, 61, 62, 60, 58, 57, 62, 67, 72, 76, 73, 79,
        82, 83, 82,
      ],
      [
        554, 556, 558, 507, 441, 497, 601, 604, 618, 621, 553, 652, 655, 658,
        660, 541, 544, 640, 665, 692, 623,
      ],
      [3, 3, 3, 5, 3, 2, 3, 3, 3, 3, 3, 2, 1, 2, 2, 1, 4, 2, 3, 3, 2],
      [7, 9, 8, 8, 10, 9, 10, 9, 9, 9, 8, 10, 8, 9, 10, 10, 10, 10, 11, 10, 12],
    ],
    overview: [
      {
        sum: "$1,269.00",
        change: "50.5",
        current: [
          43, 44, 42, 47, 49, 48, 50, 53, 59, 62, 60, 62, 67, 66, 69, 69, 73,
          75, 73, 78, 80,
        ],
        previous: [
          36, 34, 33, 34, 34, 38, 39, 37, 38, 39, 40, 39, 41, 41, 45, 46, 46,
          44, 44, 45, 50,
        ],
      },
      {
        sum: "$798.00",
        change: "49.2",
        current: [
          26, 28, 29, 28, 27, 30, 34, 35, 37, 38, 37, 41, 42, 43, 44, 42, 43,
          47, 48, 50, 49,
        ],
        previous: [
          23, 23, 22, 21, 21, 24, 24, 25, 26, 25, 24, 25, 24, 26, 28, 28, 27,
          28, 30, 31, 30,
        ],
      },
      {
        sum: "$443.00",
        change: "52.8",
        current: [
          14, 16, 17, 19, 17, 17, 19, 19, 20, 21, 21, 21, 21, 22, 22, 23, 27,
          25, 27, 28, 27,
        ],
        previous: [
          11, 12, 12, 12, 13, 12, 12, 14, 14, 14, 15, 14, 14, 15, 15, 15, 14,
          15, 15, 16, 16,
        ],
      },
    ],
  },
  {
    dates: [
      "13 Sep",
      "14 Sep",
      "15 Sep",
      "16 Sep",
      "17 Sep",
      "18 Sep",
      "19 Sep",
      "20 Sep",
      "21 Sep",
      "22 Sep",
      "23 Sep",
      "24 Sep",
      "25 Sep",
      "26 Sep",
      "27 Sep",
      "28 Sep",
      "29 Sep",
      "30 Sep",
      "1 Oct",
      "2 Oct",
      "3 Oct",
      "4 Oct",
      "5 Oct",
      "6 Oct",
      "7 Oct",
      "8 Oct",
      "9 Oct",
      "10 Oct",
      "11 Oct",
      "Today",
    ],
    series: [
      [
        156, 189, 170, 170, 167, 169, 153, 179, 164, 188, 197, 227, 193, 205,
        182, 203, 194, 205, 208, 207, 226, 229, 218, 234, 237, 229, 234, 240,
        243, 245,
      ],
      [
        1620, 1589, 1594, 1702, 1613, 1414, 1624, 1395, 1549, 1305, 1595, 1754,
        2202, 1747, 1472, 1788, 1655, 1642, 1507, 1820, 1826, 1831, 1836, 1775,
        1780, 1733, 1768, 1944, 2002, 1704,
      ],
      [
        4, 3, 4, 4, 5, 5, 3, 2, 2, 2, 4, 3, 5, 5, 4, 6, 5, 4, 5, 3, 3, 3, 2, 3,
        3, 4, 3, 4, 3, 1,
      ],
      [
        23, 21, 23, 25, 26, 23, 25, 23, 25, 27, 25, 25, 28, 30, 32, 32, 34, 32,
        32, 29, 30, 33, 34, 34, 34, 36, 35, 35, 36, 36,
      ],
    ],
    overview: [
      {
        sum: "$5,192.00",
        change: "44.9",
        current: [
          122, 129, 132, 123, 126, 129, 133, 127, 158, 156, 159, 163, 164, 168,
          184, 172, 182, 173, 183, 184, 188, 205, 209, 199, 203, 213, 207, 220,
          236, 245,
        ],
        previous: [
          102, 97, 98, 104, 95, 111, 106, 110, 107, 115, 120, 114, 110, 120,
          122, 121, 124, 128, 129, 130, 124, 131, 125, 124, 125, 128, 139, 136,
          140, 148,
        ],
      },
      {
        sum: "$3,355.00",
        change: "45.4",
        current: [
          78, 79, 82, 87, 87, 83, 91, 87, 94, 89, 99, 106, 121, 110, 104, 116,
          114, 116, 114, 125, 128, 130, 132, 133, 135, 136, 139, 146, 150, 144,
        ],
        previous: [
          64, 65, 62, 59, 66, 72, 67, 71, 71, 74, 73, 73, 70, 67, 68, 79, 79,
          82, 81, 84, 82, 80, 87, 85, 89, 90, 92, 89, 93, 94,
        ],
      },
      {
        sum: "$1,903.00",
        change: "50.1",
        current: [
          43, 43, 48, 49, 53, 54, 50, 49, 48, 50, 58, 58, 63, 65, 65, 73, 70,
          68, 72, 68, 69, 71, 71, 74, 75, 78, 77, 83, 80, 78,
        ],
        previous: [
          35, 34, 34, 35, 36, 40, 38, 36, 42, 42, 44, 42, 44, 44, 43, 46, 43,
          45, 44, 44, 43, 45, 46, 47, 45, 45, 46, 46, 46, 48,
        ],
      },
    ],
  },
  {
    dates: [
      "16 Jul",
      "18 Jul",
      "20 Jul",
      "22 Jul",
      "24 Jul",
      "26 Jul",
      "28 Jul",
      "30 Jul",
      "1 Aug",
      "3 Aug",
      "5 Aug",
      "7 Aug",
      "9 Aug",
      "11 Aug",
      "13 Aug",
      "15 Aug",
      "17 Aug",
      "19 Aug",
      "21 Aug",
      "23 Aug",
      "25 Aug",
      "27 Aug",
      "29 Aug",
      "31 Aug",
      "2 Sep",
      "4 Sep",
      "6 Sep",
      "8 Sep",
      "10 Sep",
      "12 Sep",
      "14 Sep",
      "16 Sep",
      "18 Sep",
      "20 Sep",
      "22 Sep",
      "24 Sep",
      "26 Sep",
      "28 Sep",
      "30 Sep",
      "2 Oct",
      "4 Oct",
      "6 Oct",
      "8 Oct",
      "10 Oct",
      "Today",
    ],
    series: [
      [
        323, 370, 321, 376, 364, 326, 323, 322, 395, 386, 368, 365, 340, 383,
        356, 394, 443, 413, 416, 420, 423, 386, 400, 375, 418, 425, 428, 413,
        416, 389, 423, 461, 449, 455, 452, 427, 431, 470, 445, 418, 444, 451,
        476, 488, 505,
      ],
      [
        3024, 2725, 3055, 2654, 2944, 3651, 2907, 3568, 4322, 3125, 3132, 3685,
        3758, 3208, 3215, 3797, 3805, 3881, 3220, 2796, 3444, 3508, 3855, 4048,
        4156, 4183, 4313, 4011, 3640, 3419, 3082, 3742, 3561, 3868, 3723, 3638,
        3985, 4022, 4225, 4069, 4170, 4177, 4770, 3771, 3778,
      ],
      [
        6, 6, 8, 7, 7, 7, 8, 8, 7, 6, 5, 5, 5, 3, 5, 8, 5, 3, 6, 7, 7, 11, 10,
        9, 5, 7, 4, 6, 6, 1, 6, 4, 7, 5, 8, 8, 9, 5, 4, 6, 6, 6, 4, 8, 6,
      ],
      [
        54, 54, 53, 46, 47, 52, 53, 48, 48, 53, 53, 56, 58, 54, 53, 54, 55, 56,
        60, 59, 53, 51, 60, 60, 57, 58, 67, 62, 62, 59, 61, 62, 67, 68, 68, 69,
        65, 67, 66, 71, 74, 73, 74, 75, 78,
      ],
    ],
    overview: [
      {
        sum: "$15,939",
        change: "48.4",
        current: [
          243, 269, 261, 267, 286, 266, 272, 277, 278, 309, 288, 281, 286, 323,
          309, 313, 344, 349, 355, 339, 343, 352, 357, 340, 345, 366, 370, 386,
          398, 413, 418, 426, 431, 407, 404, 434, 452, 423, 428, 424, 417, 422,
          408, 419, 441,
        ],
        previous: [
          209, 189, 206, 213, 216, 207, 199, 206, 208, 197, 210, 205, 209, 228,
          227, 216, 218, 238, 238, 250, 246, 233, 250, 241, 243, 255, 246, 239,
          231, 258, 244, 265, 256, 278, 262, 264, 259, 277, 286, 265, 260, 274,
          278, 269, 274,
        ],
      },
      {
        sum: "$10,430",
        change: "52.6",
        current: [
          150, 144, 157, 148, 159, 183, 164, 186, 211, 179, 182, 201, 206, 193,
          196, 216, 219, 224, 208, 199, 220, 225, 238, 247, 253, 256, 263, 257,
          249, 246, 239, 261, 259, 271, 269, 270, 283, 287, 295, 294, 300, 303,
          323, 297, 300,
        ],
        previous: [
          119, 124, 125, 122, 120, 126, 130, 125, 132, 129, 137, 154, 147, 136,
          148, 142, 147, 164, 148, 155, 149, 143, 137, 148, 148, 163, 156, 158,
          167, 171, 174, 173, 161, 158, 156, 166, 162, 164, 166, 179, 181, 184,
          173, 182, 187,
        ],
      },
      {
        sum: "$5,603.00",
        change: "45.7",
        current: [
          81, 84, 90, 90, 91, 96, 100, 102, 99, 99, 98, 99, 102, 97, 104, 116,
          108, 105, 116, 120, 122, 137, 137, 134, 126, 134, 126, 133, 135, 122,
          138, 136, 145, 141, 155, 156, 161, 150, 147, 158, 159, 161, 156, 172,
          165,
        ],
        previous: [
          67, 71, 72, 71, 80, 79, 72, 69, 77, 77, 83, 75, 76, 76, 83, 83, 79,
          84, 82, 82, 82, 78, 80, 90, 88, 89, 88, 88, 89, 94, 91, 93, 98, 91,
          91, 90, 88, 95, 101, 98, 101, 102, 99, 100, 104,
        ],
      },
    ],
  },
];

function BoardSelect({ name, options, idx, set, segment = false }) {
  const [opened, toggle] = state(false),
    [active, point] = state(idx);
  const wrap = useRef(null),
    control = useRef(null),
    id = useId();
  const close = () => toggle(false);
  const choose = (j) => {
    set(j);
    close();
    control.current?.focus({ preventScroll: true });
  };
  const show = () => {
    point(idx);
    toggle(true);
  };
  useEffect(() => {
    if (!opened) return;
    const outside = (e) => {
      if (!wrap.current?.contains(e.target)) close();
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [opened]);
  function onKey(e) {
    if (e.key === "Escape") {
      e.stopPropagation();
      e.preventDefault();
      close();
      return;
    }
    if (e.key === "Tab") {
      close();
      return;
    }
    if (!["ArrowDown", "ArrowUp", "Home", "End", "Enter", " "].includes(e.key))
      return;
    if (!opened && (e.key === "Home" || e.key === "End")) return;
    e.preventDefault();
    if (!opened) show();
    else if (e.key === "Enter" || e.key === " ") choose(active);
    else
      point(
        {
          ArrowUp: (active + 2) % 3,
          ArrowDown: (active + 1) % 3,
          Home: 0,
          End: 2,
        }[e.key],
      );
  }
  return (
    <div
      className={"kbSelect " + (segment ? "kbSegment" : "kbRange")}
      ref={wrap}
      style={{ width: segment ? [79, 54.2, 64.2][idx] : idx === 0 ? 92 : 99 }}
    >
      <button
        role="combobox"
        aria-label={name}
        aria-controls={opened ? id : undefined}
        aria-expanded={opened}
        aria-activedescendant={opened ? id + "-" + active : undefined}
        ref={control}
        onKeyDown={onKey}
        onClick={opened ? close : show}
      >
        <G n={segment ? 18 : 6} z={10} />
        {options[idx]}
        <i />
      </button>
      {opened && (
        <div role="listbox" aria-label={name} id={id}>
          {options.map((o, j) => (
            <div
              role="option"
              aria-selected={idx === j}
              data-active={active === j}
              id={id + "-" + j}
              key={o}
              onPointerMove={() => point(j)}
              onPointerDown={(e) => e.preventDefault()}
              onClick={() => choose(j)}
            >
              {o}
              {idx === j && <G n={12} z={11} />}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
function BoardNumber({ amount }) {
  const price = amount.startsWith("$"),
    target = Number(amount.replace(/[$,]/g, ""));
  const prev = useRef(target),
    node = useRef(null);
  useLayoutEffect(() => {
    if (prev.current === target) return;
    const start = performance.now(),
      origin = prev.current;
    let timer;
    function update() {
      const progress = Math.min(1, (performance.now() - start) / 720);
      const n = target + (origin - target) * (1 - progress) ** 4;
      prev.current = n;
      const digits = price && n < 10000 ? 2 : 0;
      node.current.textContent =
        (price ? "$" : "") +
        n.toLocaleString("en-US", {
          minimumFractionDigits: digits,
          maximumFractionDigits: digits,
        });
      if (progress < 1) timer = requestAnimationFrame(update);
    }
    update();
    const finish = setTimeout(() => {
      cancelAnimationFrame(timer);
      prev.current = target;
      node.current.textContent = amount;
    }, 720);
    return () => {
      clearTimeout(finish);
      cancelAnimationFrame(timer);
    };
  }, [target, price]);
  return <span ref={node}>{amount}</span>;
}
function BoardAmount({ amount }) {
  return (
    <div className="kbAmount">
      <span className="kbRead">
        <BoardNumber amount={amount} />
      </span>
      <span aria-hidden="true" key={amount}>
        {[...amount].map((d, j) => (
          <i key={j} style={{ animationDelay: Math.min(j, 8) * 22 + "ms" }}>
            {d}
          </i>
        ))}
      </span>
    </div>
  );
}
function BoardGraph({ j, label, data, dates, previous, limit, read }) {
  const [marker, locate] = state(0),
    [active, light] = state(false);
  const uid = useId(),
    long = j === 3,
    licenses = j === 4;
  const width = long ? 457 : 212,
    height = long ? 144 : licenses ? 85 : 42;
  const end = data.length - 1,
    index = Math.min(marker, end);
  const hi = Math.max(...data),
    lo = Math.min(...data);
  const at = (k) => (width * k) / end;
  const y = (v) =>
    long
      ? height * (1 - v / limit)
      : height - 4 - ((v - lo) / Math.max(1, hi - lo)) * (height - 8);
  const line = (values) =>
    values.map((v, k) => (k ? "L" : "M") + at(k) + " " + y(v)).join("");
  const x = at(index),
    value = data[index],
    cy = y(value),
    date = dates[index];
  const display = (v, double = false) =>
    (double ? "$" : "") + v.toLocaleString("en-US") + (double ? ".00" : "");
  const money = (k) => display(k, true);
  const current = display(value, j === 0);
  const hide = () => {
    light(false);
    read?.(null);
  };
  const move = (k) => {
    const t = Math.min(end, Math.max(0, k));
    locate(t);
    light(true);
    read?.(t);
  };
  const keyboard = (e) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      e.preventDefault();
      hide();
      return;
    }
    const k = {
      ArrowLeft: active ? index - 1 : end,
      ArrowRight: active ? index + 1 : 0,
      Home: 0,
      End: end,
    }[e.key];
    if (k === undefined) return;
    e.preventDefault();
    move(k);
  };
  const point = (e) => {
    const b = e.currentTarget.getBoundingClientRect();
    move(Math.round(((e.clientX - b.left) * end) / b.width));
  };
  const right = x > width * (long ? 0.68 : 0.66);
  const left = x + (right ? (long ? -11.5 : -6) : long ? 10.5 : 6);
  return (
    <div
      className={
        "kbGraph " + (long ? "kbLong" : licenses ? "kbLicenses" : "kbMini")
      }
      style={{ width, height }}
      tabIndex={0}
      role="group"
      aria-label={
        label +
        (long ? ", This period against Last period" : ", by day") +
        " – use the arrow keys to read the values"
      }
      onKeyDown={keyboard}
      onBlur={hide}
      onPointerMove={point}
      onPointerDown={point}
      onPointerLeave={hide}
    >
      <svg width={width} height={height} aria-hidden="true">
        <defs>
          <linearGradient id={uid} x1="0" x2="0" y1="0" y2="1">
            <stop stopColor="#2681d4" stopOpacity={long ? 0.23 : 0.18} />
            <stop offset="1" stopColor="#2681d4" stopOpacity="0" />
          </linearGradient>
        </defs>
        {long &&
          [0, 72, 144].map((v) => (
            <path key={v} d={"M0 " + v + "h457"} stroke="#eee" />
          ))}
        <path
          d={line(data) + "V" + height + "H0Z"}
          fill={"url(#" + uid + ")"}
        />
        {previous && (
          <path
            d={line(previous)}
            fill="none"
            stroke="#9cc4ff"
            strokeDasharray="3 2"
          />
        )}
        <path
          d={line(data)}
          fill="none"
          stroke="#0074e5"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <g opacity={active ? 1 : 0}>
          <path d={"M" + x + " 0v" + height} stroke="#0002" />
          <circle
            cx={x}
            cy={cy}
            r={long ? 4 : 3}
            fill="#0476df"
            stroke="white"
            strokeWidth="1.5"
          />
          {previous && (
            <circle
              cx={x}
              cy={y(previous[index])}
              r="3"
              fill="#8abaff"
              stroke="white"
            />
          )}
        </g>
      </svg>
      {!licenses && (
        <div
          role="status"
          className="kbTip"
          data-side={right ? "end" : "start"}
          data-active={active}
          style={{
            left,
            minWidth: long
              ? 125 +
                Math.max(
                  0,
                  (Math.max(value, previous[index]) + "").length - 2,
                ) *
                  6.6
              : undefined,
            top: long ? -6 : Math.min(height - 12, cy - (j === 0 ? 7.5 : 7.81)),
          }}
        >
          {long ? (
            <>
              <b>{date}</b>
              <div>
                This period <span>{money(value)}</span>
              </div>
              <div>
                Last period <span>{money(previous[index])}</span>
              </div>
            </>
          ) : (
            <>
              <b>{current}</b>
              <span>{date}</span>
            </>
          )}
        </div>
      )}
    </div>
  );
}
function KpiBoard() {
  const [range, setRange] = state(1),
    [segment, setSegment] = state(0),
    [license, setLicense] = state(null);
  const cycle = useRef(null);
  const stop = () => clearInterval(cycle.current);
  useEffect(() => {
    cycle.current = setInterval(() => setRange((x) => (x + 1) % 3), 3600);
    return stop;
  }, []);
  const { dates, series, overview } = dashboardPeriods[range],
    sales = overview[segment];
  const names = [
    "Total revenue",
    "Emails sent",
    "Refunds",
    "Sales overview",
    "Licenses sold",
  ];
  const numbers = [
    ["$1,387.00", "12,440", "56"],
    ["$6,061.00", "50,786", "107"],
    ["$18,272", "163,630", "280"],
  ][range];
  const change = [
    "20.5",
    ["15.4", "9.9", "18.1"][range],
    ["26.3", "25.7", "35.2"][range],
    sales.change,
  ];
  const licensed = ["196", "883", "2,693"][range],
    last = ["174", "786", "2,397"][range];
  const graph = (j) => (
    <BoardGraph
      key={j}
      j={j}
      label={names[j]}
      data={j === 3 ? sales.current : j === 4 ? series[3] : series[j]}
      previous={j === 3 ? sales.previous : null}
      dates={dates}
      limit={
        [
          [80, 60, 30],
          [300, 160, 100],
          [500, 400, 200],
        ][range][segment]
      }
      read={j === 4 ? setLicense : undefined}
    />
  );
  const labels = (j) => (
    <footer>
      {dates[0]}
      {j === 3 && <span>{dates[Math.floor(dates.length / 2)]}</span>}
      <span>Today</span>
    </footer>
  );
  const header = (j) => (
    <>
      <div className="kbHeading">{names[j]}</div>
      <BoardAmount amount={j === 3 ? sales.sum : numbers[j]} />
      <div className="kbDelta">
        <b data-down={j === 2}>{change[j]}%</b>
        <span className="kbRead">
          {j === 2 ? "down" : "up"} {change[j]}% vs. last period
        </span>
        <span>vs. last period</span>
      </div>
    </>
  );
  return (
    <div
      className="kbDesk"
      onPointerEnter={stop}
      onPointerDown={stop}
      onFocusCapture={stop}
    >
      <header>
        Dashboard
        <BoardSelect
          name="Date range"
          options={["Last 7 days", "Last 30 days", "Last 90 days"]}
          idx={range}
          set={setRange}
        />
      </header>
      {[0, 1, 2].map((j) => (
        <article
          key={j}
          style={{ left: 84 + j * 245, animationDelay: 60 * j + "ms" }}
        >
          {header(j)}
          {graph(j)}
          {labels(j)}
        </article>
      ))}
      <article className="kbOverview">
        <BoardSelect
          name="Segment"
          options={["All items", "Pro", "Team"]}
          idx={segment}
          set={setSegment}
          segment
        />
        {header(3)}
        {graph(3)}
        {labels(3)}
      </article>
      <article className="kbLicense">
        <header>
          <i>
            <svg
              width="11"
              height="11"
              viewBox="0 0 12 12"
              stroke="currentColor"
              fill="none"
            >
              <path d="M6 1 11 3.5V9L6 11 1 9V3.5ZM1 3.5 6 6 11 3.5M6 6V11" />
            </svg>
          </i>
          <div>
            Pro license<span>One-time</span>
          </div>
          <button>
            <G n={4} z={10} />
            Set up
          </button>
        </header>
        <div className="kbHeading">Licenses sold</div>
        <div className="kbCount">
          {license === null ? (
            <>
              <b>
                <BoardNumber amount={licensed} /> licenses
              </b>
              <div className="kbDelta">
                <b>{range === 0 ? 13 : 12}%</b> vs. last period
              </div>
            </>
          ) : (
            <>
              <b>{series[3][license]} licenses</b>
              {dates[license]}
            </>
          )}
        </div>
        <span className="kbRead" role="status">
          {license === null
            ? ""
            : dates[license] + ": " + series[3][license] + " licenses"}
        </span>
        {graph(4)}
        <footer>
          Last period{" "}
          <b>
            <BoardNumber amount={last} />
          </b>
          <span>This period</span>{" "}
          <b>
            <BoardNumber amount={licensed} />
          </b>
        </footer>
        <button>See full analytics</button>
      </article>
    </div>
  );
}

function Conversation({ i }) {
  if (i === 228 || i === 229) return <RevenueConversation screen={i} />;
  if (i === 226) return <ReportFlow />;
  if (i === 227) return <ConnectionDemo />;
  const [helpful, Vt] = state(false),
    [seed, Re] = state(0),
    [prompt, L] = state(""),
    [v, S] = state(0);
  const [cw, resize] = state(335);
  const splitView = [226, 230].includes(i),
    money = [228, 229].includes(i),
    start = i === 236 || i === 237;
  const ask =
    {
      226: "Prepare a launch report and assign the research.",
      228: "How did revenue develop last quarter?",
      229: "Where does our AI spend go?",
      230: "Build a workflow to triage customer issues.",
      220: "What changed in the launch plan?",
    }[i] || "Help me plan our upcoming launch.";
  return (
    <R s={{ alignItems: "stretch", height: "100%", gap: 0 }}>
      <V
        s={{
          position: "relative",
          width: splitView ? cw : "100%",
          maxWidth: i === 237 ? 790 : 710,
          margin: "0 auto",
          padding: "18px 22px",
          gap: 18,
          borderRight: splitView ? hair : 0,
        }}
      >
        {splitView && (
          <ResizeHandle
            label="the chat"
            size={cw}
            set={resize}
            lo={275}
            hi={520}
          />
        )}
        {start ? (
          <>
            <div style={{ height: i === 236 ? 262 : 142 }} />
            <b style={{ textAlign: "center", fontSize: 24 }}>
              {i === 236
                ? "Good afternoon! What’s next on your list?"
                : "✦ affectUI"}
            </b>
          </>
        ) : (
          <>
            <R>
              {space}
              <span className="soft">{ask}</span>
            </R>
            {!splitView && (
              <>
                <Head
                  a={
                    money
                      ? i === 228
                        ? "Q3 closed at $1.24M, 11% above the plan."
                        : "You spent $48.2K across three providers."
                      : i === 202
                        ? "I’ve got your instructions. Here’s how the team will proceed."
                        : "I checked the project files and put together an update."
                  }
                  icon={<Bot z={18} />}
                />
                {money ? (
                  <>
                    <Numbers
                      labels={
                        i === 228
                          ? "Revenue|Orders|Conversion"
                          : "Total spend|Per request|Tokens"
                      }
                      values={
                        i === 228 ? "$1.24M|868K|2.1%" : "$48.2K|$3.10|18.4K"
                      }
                    />
                    <Box>
                      <Head
                        a={i === 228 ? "Weekly revenue" : "Spend by provider"}
                      >
                        <small>Last quarter ⌄</small>
                      </Head>
                      {i === 228 ? (
                        <Trends n={1} seed={98 + seed} h={194} up />
                      ) : (
                        <R c="center" s={{ alignItems: "end", height: 185 }}>
                          {[138, 46, 24].map((h, j) => (
                            <V key={j} c="center" s={{ width: "30%" }}>
                              <div
                                style={{
                                  height: h,
                                  width: 56,
                                  background: ["#dc764d", "#13b8a4", "#3091fa"][
                                    j
                                  ],
                                  borderTop: h * 0.3 + "px solid #fff6",
                                }}
                              />
                              {["Anthropic", "OpenAI", "Google"][j]}
                            </V>
                          ))}
                        </R>
                      )}
                    </Box>
                  </>
                ) : (
                  <>
                    <p>
                      We’re ready to move forward with the Q3 campaign. Research
                      is complete and the team has reviewed the latest changes
                      to pricing and messaging.
                    </p>
                    {i === 220 ? (
                      <DeskList rows={2} />
                    ) : (
                      <R className="dim">
                        ✓　Searched 12 sources　 ·　 Read launch brief　 ·　 12s
                      </R>
                    )}
                    <p>
                      Next I’ll prepare the final draft, compare it with the
                      launch checklist and flag any decisions that need your
                      review.
                    </p>
                    {i !== 202 && (
                      <>
                        <R>
                          {space}
                          <span className="soft">What did the team find?</span>
                        </R>
                        <R>
                          <Bot z={18} /> The new positioning performed best with
                          small teams.
                        </R>
                      </>
                    )}
                  </>
                )}
                <R>
                  {map("View sources|Open report|Next steps", (s, j) => (
                    <B key={s} act={() => S(j)} c={j === v ? "sel" : ""}>
                      {s}
                    </B>
                  ))}
                </R>
              </>
            )}
            {money && (
              <R c="wraps answerFeedback">
                <B c={helpful ? "sel" : ""} act={() => Vt(!helpful)}>
                  Good answer
                </B>
                <B act={() => Re(seed + 1)}>Try again</B>
                {map(
                  "Split it by region|Forecast Q4|Why did week 3 jump?",
                  (s) => (
                    <B key={s} act={() => L(s)}>
                      {s}
                    </B>
                  ),
                )}
              </R>
            )}
            {splitView && i !== 226 && (
              <p>
                I’ll connect a new message to the classifier and draft a reply
                for the support team.
              </p>
            )}
            {space}
          </>
        )}
        <div
          className={splitView ? "tightcomposer" : ""}
          style={{ width: start ? 595 : "100%", alignSelf: "center" }}
        >
          <Chat
            key={prompt}
            screen={i}
            initial={prompt}
            full={i === 236 || i === 237}
          />
        </div>
        {i === 236 ? (
          <R c="center">
            {map(
              "Generate a report|Summarize a file|Create an agent|Analyze data",
              (s, j) => (
                <B
                  key={s}
                  act={() => {
                    S(j);
                    L(s);
                  }}
                  c={v === j ? "sel" : "flat"}
                >
                  {s}
                </B>
              ),
            )}
          </R>
        ) : i === 237 ? (
          <>
            <Grid>
              <Box>
                <b>Activity</b>
                <Grid n={34} s={{ gap: 2 }}>
                  {series(238, (j) => (
                    <i
                      key={j}
                      style={{ height: 9, opacity: rnd(j), background: col[0] }}
                    />
                  ))}
                </Grid>
              </Box>
              <Box>
                <b>Recent chats</b>
                {jobs.slice(1, 4).map((s) => (
                  <small key={s}>{s}</small>
                ))}
              </Box>
            </Grid>
            <Grid n={3}>
              <Box>
                Usage<b className="h">1,284</b>
                <Bar v={73} />
              </Box>
              <Box>
                Files
                {jobs.slice(3, 6).map((s) => (
                  <small key={s}>{s}</small>
                ))}
              </Box>
              <Box>
                This month
                <MiniBars />
              </Box>
            </Grid>
          </>
        ) : null}
      </V>
      {splitView && (
        <V c="xgrid" s={{ flex: 1, justifyContent: "center" }}>
          <>
            <Fan i={i} />
            {i === 230 && (
              <V
                s={{
                  padding: 20,
                  background: paper,
                  borderTop: hair,
                  height: 208,
                }}
              >
                <Head a="Logs　　 Output">
                  <B act={() => S(v + 1)}>Test workflow</B>
                </Head>
                <small>
                  {v ? "Run " + v + " completed" : "Waiting for a test run"}
                </small>
              </V>
            )}
          </>
        </V>
      )}
    </R>
  );
}
function Config({ i }) {
  if (i === 263) return <SecuritySettings />;
  if ([257, 258, 259, 260, 261, 262].includes(i))
    return <SettingsForm key={i} i={i} />;
  const [v, S] = state(0),
    [save, A] = state(false),
    [q, Q] = state("");
  const names = {
    256: "Workspace name|Workspace URL|Company context",
    257: ppls.join("|"),
    258: "Default model|Image model|Claude|Gemini|Mistral|Llama|ChatGPT|DeepSeek",
    259: "Daily digest|Send time|Weekly usage report|Mentions|Replies|Approvals|Completed runs|Invitations|Security alerts",
    260: "Default model|Image model|Language|Shortcuts|Show suggestions|Chat style|Custom instructions",
    261: "Allow analytics|Improve models|Conversation history|Export my data|Product updates|Active sessions",
    262: "Full name|Work email|Job title|Language|Time zone|Date format",
    263: "Verified domains|Single sign-on|Require 2FA|Session timeout|Identity provider",
    264: "Current plan|Plan options",
  }[i];
  useEffect(() => {
    if (!save) return;
    let h = setTimeout(() => A(false), 2200);
    return () => clearTimeout(h);
  }, [save]);
  return (
    <V
      onChange={() => A(false)}
      s={{ width: i === 264 ? 750 : 638, margin: "22px auto", gap: 18 }}
    >
      <Head
        a={<span className="h">{title(i)}</span>}
        b="Manage your account and workspace preferences."
      >
        {i === 257 && <B dark>＋ Invite members</B>}
      </Head>
      {(i === 262 || i === 256) && (
        <R>
          {i === 262 ? <Face z={54} /> : <Bot z={54} />}
          <B>Change {i === 262 ? "photo" : "icon"}</B>
        </R>
      )}
      {i === 257 && (
        <>
          <Tabs labels="Members|Invitations|Groups" v={v} set={S} />
          <Numbers labels="Members|Pending|Seats left" values="12|3|5" />
          <R c="soft blue">ⓘ　You have 5 seats available in your plan.</R>
          <input
            placeholder="Search members"
            onChange={(e) => Q(e.target.value)}
          />
        </>
      )}
      {i === 264 && (
        <>
          <Box>
            <Head a="✦　Pro plan" b="Monthly subscription">
              <b className="h">$294</b>
            </Head>
            <Grid n={4}>
              {map("Seats|Credits|Storage|Agents", (s, j) => (
                <V key={s}>
                  <small>{s}</small>
                  <Bar n={j} v={28 + j * 15} />
                </V>
              ))}
            </Grid>
          </Box>
          <Head a="Plans and add-ons">
            <Tabs labels="Monthly|Yearly −20%" v={v} set={S} />
          </Head>
          <Grid>
            {["Team", "Business"].map((s, j) => (
              <Box key={s}>
                <b>{s}</b>
                <span className="big">
                  $
                  <NumberTicker
                    duration={320}
                    value={Math.round((j ? 89 : 69) * (v ? 0.8 : 1))}
                  />
                </span>
                {map(
                  "Unlimited projects|Team members|Usage insights|Shared library|Access controls",
                  (x) => (
                    <small key={x}>✓　{x}</small>
                  ),
                )}
                <B dark={!!j}>{j ? "Upgrade" : "Current plan"}</B>
              </Box>
            ))}
          </Grid>
        </>
      )}
      {map(names, (s, j) =>
        !(i === 258 && j <= 2) &&
        !s.toLowerCase().includes(q.toLowerCase()) ? null : (
          <V key={j} s={{ gap: 8 }}>
            {i === 259 && j === 3 && <b>Notification types</b>}
            {i === 258 && j === 2 && (
              <R>
                <b>Providers</b>
                {space}
                <input
                  placeholder="Filter models"
                  value={q}
                  onChange={(e) => Q(e.target.value)}
                />
              </R>
            )}
            <R c="hr">
              {i === 257 ? (
                <Face n={j} />
              ) : i === 258 && j > 1 ? (
                <Brand n={j} />
              ) : null}
              <V s={{ gap: 2 }}>
                <b>{s}</b>
                <small>
                  {i === 257
                    ? s.split(" ")[0] + "@example.com"
                    : i === 263 && !j
                      ? "example.com　 ✓ Verified"
                      : s + " for your workspace"}
                </small>
              </V>
              {space}
              {i === 256 || (i === 262 && j < 3) ? null : i === 257 ||
                (i === 258 && j < 2) ||
                (i === 260 && j < 4) ||
                (i === 259 && (j === 1 || j > 2)) ||
                i === 262 ||
                (i === 263 && j === 3) ? (
                <select>
                  {map(
                    i === 257
                      ? "Member|Admin|Viewer"
                      : i === 259
                        ? j === 1
                          ? "9:00 AM|12:00 PM"
                          : "Email and inbox|Email|Off"
                        : i === 262 || s === "Language"
                          ? "English|Korean|Berlin|UTC|MM/DD/YYYY"
                          : i === 263
                            ? "30 days|7 days"
                            : "Auto|Claude|Gemini",
                    (a) => (
                      <option key={a}>{a}</option>
                    ),
                  )}
                </select>
              ) : i === 260 && j >= 5 ? null : (i === 261 &&
                  (j === 3 || j === 5)) ||
                (i === 263 && (j === 0 || j === 4)) ||
                i === 264 ? (
                <B>Manage</B>
              ) : (
                <Switch defaultChecked={j % 3 !== 1} />
              )}
            </R>
            {i === 256 && j === 2 ? (
              <textarea
                rows={3}
                defaultValue="We help small teams manage customer projects."
              />
            ) : i === 256 || (i === 262 && j < 3) ? (
              <input
                defaultValue={
                  (i === 262
                    ? ["Alex Morgan", "alex@example.com", "Product designer"]
                    : ["Acme", "acme.app"])[j]
                }
              />
            ) : null}
            {i === 260 && j === 5 && (
              <Grid n={3}>
                {map("Light|Dark|System", (s, l) => (
                  <B
                    key={s}
                    act={() => S(l)}
                    style={{
                      height: 90,
                      background:
                        l === 1
                          ? "#22242a"
                          : l === 2
                            ? "linear-gradient(120deg,#7772 50%,#9996 50%)"
                            : paper,
                      color: l === 1 ? "white" : ink,
                      borderColor: v === l ? col[0] : line,
                    }}
                  >
                    <span style={{ color: l === 1 ? ink : muted }}>
                      <G n={22} />
                    </span>
                    {s}
                  </B>
                ))}
              </Grid>
            )}
            {i === 261 && j === 5 && (
              <Box>
                {["Chrome · Berlin", "Safari · iPhone", "Desktop · Home"].map(
                  (s) => (
                    <Head key={s} a={s}>
                      <B>Sign out</B>
                    </Head>
                  ),
                )}
              </Box>
            )}
          </V>
        ),
      )}
      {i === 262 && <textarea rows={3} placeholder="Personal context" />}
      {i === 256 && (
        <R style={{ color: "#d84a43" }}>
          <b>Danger zone</b>
          {space}
          <B>Delete workspace</B>
        </R>
      )}
      <R>
        {space}
        <B dark act={() => A(!save)}>
          {save ? "Saved ✓" : "Save changes"}
        </B>
      </R>
    </V>
  );
}
function DeskBody({ i, v, S }) {
  const [t, T] = state(0),
    [steps, D] = state(5);
  if (i === 197) return <AccountGrid />;
  if (i === 245) return <Integrations i={245} />;
  if (i === 265) return <FlowEditor />;
  if (i === 252) return <Setup />;
  if ([238, 239, 242, 243, 245, 247, 252, 253, 254].includes(i))
    return <Pages i={i} />;
  if ([199, 204, 205, 207, 214, 215, 216, 222, 223, 224, 231, 241].includes(i))
    return <Dashboard i={i} />;
  if ([203, 208, 246].includes(i)) return <BoardPlus i={i} />;
  if (i === 211 || i === 221)
    return (
      <V>
        <V c="xgrid" s={{ minHeight: 425, justifyContent: "center" }}>
          <Fan i={i} />
        </V>
        <b>{i === 221 ? "Call log" : "Live trace"}</b>
        {i === 221 ? (
          <DeskList labels={appNames} rows={6} />
        ) : (
          <Rails i={i} rows={6} h={30} />
        )}
      </V>
    );
  if (i === 218 || i === 240 || i === 244 || i === 265)
    return (
      <Grid
        s={{ gridTemplateColumns: (i === 265 ? 200 : 238) + "px 1fr", gap: 25 }}
      >
        <V s={{ borderRight: hair, paddingRight: 14 }}>
          <input placeholder={i === 265 ? "Search steps" : "Search…"} />
          {(i === 265
            ? split(
                "Triggers|New email|Scheduled event|Webhook|AI tools|Classify|Extract data|Summarize|Transform|Connections|Gmail|Notion|Slack|Actions|Create issue|Send email",
              )
            : jobs
          ).map((s, j) => (
            <B
              c={"row " + (v === j ? "sel" : "")}
              key={s}
              act={() => {
                S(j);
                if (i === 265) D(Math.min(8, steps + 1));
              }}
            >
              <Brand n={j} z={15} />
              {s}
            </B>
          ))}
        </V>
        {i === 265 ? (
          <V c="center xgrid" s={{ gap: 0 }}>
            {series(steps - 2, (j) => (
              <V key={j} c="center" s={{ gap: 0 }}>
                <Box
                  c="click appear"
                  onClick={() => S(v === j + 1 ? 0 : j + 1)}
                  s={{
                    width: 235,
                    padding: 12,
                    borderColor: v === j + 1 ? col[0] : line,
                  }}
                >
                  {v === j + 1 && (
                    <input
                      placeholder="Edit step"
                      onClick={(e) => e.stopPropagation()}
                    />
                  )}
                  <Head
                    a={
                      j > 2
                        ? "Step " + (j + 3)
                        : ["New email", "Classify sentiment", "Route"][j]
                    }
                    b={appNames[j]}
                    icon={<Brand n={j} />}
                  />
                </Box>
                <div style={{ height: 25, borderLeft: hair }} />
              </V>
            ))}
            <B act={() => D(steps === 8 ? 5 : steps + 1)}>＋</B>
            <Grid
              s={{ marginTop: 15, gap: 60, borderTop: hair, paddingTop: 15 }}
            >
              {["Notify team", "Create task"].map((s, j) => (
                <Box key={j} s={{ width: 205 }}>
                  <Head a={s} icon={<Brand n={j + 3} />} />
                </Box>
              ))}
            </Grid>
            <B c="flat" act={() => D(5)}>
              −　　100%　　+　　Reset
            </B>
          </V>
        ) : i === 218 ? (
          <V>
            <Head a={jobs[v]} icon={<Bot n={v} />} />
            <b>Input</b>
            <Box c="mono">
              Read project notes and extract changes for the weekly summary.
            </Box>
            <Rails i={i} rows={5} h={45} />
            <b>Output</b>
            <Box>
              {jobs[v]} is complete. The research team reviewed 23 files and
              added three action items.
            </Box>
            <input placeholder="Ask about this step…" />
          </V>
        ) : (
          <V s={{ gap: 22, padding: 20 }}>
            <b className="h">
              {v
                ? jobs[v]
                : i === 240
                  ? "Send this reply to Dana about the outage?"
                  : "Which queue should the ingest service use?"}
            </b>
            <Head
              a={ppls[v % 6]}
              b="Support agent · Just now"
              icon={<Face n={v} />}
            />
            {i === 244 ? (
              map("Redis|SQS|Postgres", (s, j) => (
                <B
                  key={s}
                  c={j === t ? "sel" : "row"}
                  act={() => T(j)}
                  style={{ height: 73 }}
                >
                  {s}　
                  <small>
                    {
                      [
                        "Fast, managed cache",
                        "Durable queue",
                        "Use the existing database",
                      ][j]
                    }
                  </small>
                </B>
              ))
            ) : (
              <Box>
                <p>Hi Dana,</p>
                <p>
                  We found the source of the interruption and restored service.
                  I’ve attached the updated status report and a short list of
                  the changes we made.
                </p>
                <p>Let us know if there is anything else we can help with.</p>
                Thanks,
                <br />
                Alex
              </Box>
            )}
            <V c="soft">The agent needs your approval before continuing.</V>
            <textarea placeholder="Add a comment" />
            <R>
              {space}
              <B>Cancel</B>
              <B dark act={() => S((v + 1) % 9)}>
                {i === 240 ? "Send email" : "Confirm"}
              </B>
            </R>
          </V>
        )}
      </Grid>
    );
  if (i === 217 || i === 225) return <DirectoryGrid i={i} S={S} />;
  if (i === 255)
    return (
      <V>
        <Grid n={4}>
          {jobs.slice(1, 5).map((s, j) => (
            <Box key={s}>
              <b>{s}</b>
              <Head a={j + 9 + ":00"} icon={<Face n={j} />} />
            </Box>
          ))}
        </Grid>
        <Grid n={5} s={{ gap: 0 }}>
          {map("Mon 14|Tue 15|Wed 16|Thu 17|Fri 18", (s, j) => (
            <V
              key={s}
              s={{
                borderLeft: hair,
                height: 565,
                padding: 6,
                background:
                  "linear-gradient(" +
                  line +
                  " 1px,transparent 1px) 0 0/100% 66px",
              }}
            >
              <small>{s}</small>
              {series(3, (k) => (
                <V
                  key={k}
                  c="click"
                  onClick={() => S(j * 3 + k)}
                  s={{
                    marginTop: Math.round(76 * rnd(j * 4 + k)),
                    height: 65 + rnd(j + k) * 52,
                    padding: 9,
                    borderLeft: "3px solid " + col[j + k],
                    background: col[j + k] + (v === j * 3 + k ? "55" : "1c"),
                  }}
                >
                  <small>
                    {k * 3 + 9}:00　{jobs[j + k]}
                  </small>
                  <Face n={k} z={18} />
                </V>
              ))}
            </V>
          ))}
        </Grid>
      </V>
    );
  if (i === 206 || i === 209)
    return (
      <V>
        <HandoffMap i={i} />
        {i === 209 ? (
          <Grid>
            <DeskList rows={5} />
            <DeskList labels={appNames} kind={199} rows={5} />
          </Grid>
        ) : (
          <DeskList rows={5} labels={agents} />
        )}
      </V>
    );
  if (i === 212 || i === 213)
    return (
      <V s={{ gap: 22 }}>
        {i === 212 ? (
          <>
            <b>Choose how much your agent can do on its own</b>
            <Grid n={3}>
              {map("Careful|Balanced|Hands-off", (s, j) => (
                <Box
                  c="click"
                  onClick={() => T(j)}
                  key={s}
                  s={{ borderColor: t === j ? col[0] : line }}
                >
                  <b>{s}</b>
                  <small>
                    {
                      [
                        "Ask before each action",
                        "Confirm sensitive steps",
                        "Run independently",
                      ][j]
                    }
                  </small>
                </Box>
              ))}
            </Grid>
            <Bar v={20 + t * 38} n={t} />
          </>
        ) : (
          <Box>
            <Head a="Atlas v2.3" icon={<Bot />}>
              <Tabs labels="10%|25%|50%|100%" v={t} set={T} />
            </Head>
            <Bar v={[10, 25, 50, 100][t]} />
          </Box>
        )}
        <b>{i === 212 ? "Tools" : "Version comparison"}</b>
        <DeskList
          labels={
            i === 212 ? appNames : split("Latency|Pass rate|Token cost|Memory")
          }
          kind={i === 212 ? 212 : 199}
          rows={i === 212 ? 8 : 4}
        />
        <b>{i === 212 ? "Exceptions" : "Release gates"}</b>
        <DeskList rows={5} />
      </V>
    );
  return (
    <V>
      <R>
        <Tabs
          labels={i === 198 ? "All|Recent|Undone" : "All|Recent|Assigned"}
          v={t}
          set={T}
        />
        {space}
        <input placeholder="Search…" />
      </R>
      {map(
        {
          198: "Today|Yesterday",
          210: "Workspace|Project|Personal",
          219: "Website launch|Product analytics|Team operations",
        }[i],
        (s, k) => (
          <V key={s}>
            <b className="soft">{s}</b>
            <DeskList
              key={t}
              kind={i}
              labels={jobs.slice(k * 2 + t)}
              rows={i === 198 ? (t === 2 ? 1 : 5) : 4}
              pick={S}
            />
          </V>
        ),
      )}
    </V>
  );
}
function Screen({ i }) {
  const [theme, Theme] = state(0),
    [right, U] = state(true),
    [wide, W] = state(307),
    [page, P] = state(i),
    [narrow, N] = state((i >= 226 && i <= 230) || i === 218),
    [v, S] = state(0);
  const shell = page >= 232 && page <= 235,
    settings = page >= 256 && page <= 264,
    chat = [200, 201, 202, 220, 226, 227, 228, 229, 230, 236, 237].includes(
      page,
    );
  const panel = [
    198, 200, 201, 202, 204, 205, 208, 210, 212, 213, 214, 215, 216, 217, 219,
    222, 225, 244,
  ].includes(page);
  if (i >= 248 && i <= 251) return <Welcome i={i} />;
  if ((shell || i === 236) && i === page)
    return (
      <R
        c={
          "xdesktop layout" +
          i +
          " wtLayout" +
          (theme === 2 ? " insideDark" : theme === 1 ? " insideLight" : "")
        }
        onKeyDown={(e) => {
          if (e.key === "Escape") e.stopPropagation();
        }}
      >
        <PanelDemo
          i={i}
          rail={
            <WorkspaceRail
              i={i}
              page={page}
              narrow={narrow}
              N={N}
              theme={theme}
              Theme={Theme}
              P={P}
            />
          }
        />
      </R>
    );
  if (i === 225 && page === i) {
    const visit = (x) => {
      if (document.querySelector(".detail .layout225"))
        window.dispatchEvent(
          new CustomEvent("gallery:navigate", { detail: x }),
        );
      else P(x);
    };
    return (
      <R
        c={
          "xdesktop layout225" +
          (theme === 2 ? " insideDark" : theme === 1 ? " insideLight" : "")
        }
        onKeyDown={(e) => {
          if (e.key === "Escape") e.stopPropagation();
        }}
      >
        <AgentWorkspace
          visit={visit}
          rail={
            <WorkspaceRail
              i={i}
              page={page}
              narrow={narrow}
              N={N}
              theme={theme}
              Theme={Theme}
              P={P}
            />
          }
        />
      </R>
    );
  }
  return (
    <R
      c={
        "xdesktop layout" +
        i +
        (theme === 2 ? " insideDark" : theme === 1 ? " insideLight" : "")
      }
      onKeyDown={(e) => {
        if (e.key === "Escape" && page !== i) {
          e.stopPropagation();
          P(i);
        }
      }}
    >
      <WorkspaceRail
        i={i}
        page={page}
        narrow={narrow}
        N={N}
        theme={theme}
        Theme={Theme}
        P={(x) => {
          S(0);
          P(x);
          U(true);
        }}
      />
      <V
        c="grow"
        s={{
          height: "100%",
          background: i === 233 ? "transparent" : paper,
          borderRadius: i === 235 ? 14 : 0,
          gap: 0,
        }}
      >
        {(page !== i ||
          (!settings &&
            page !== 265 &&
            page !== 236 &&
            page !== 237 &&
            !(i >= 226 && i <= 230))) && (
          <R s={{ padding: "8px 12px", borderBottom: i === 233 ? 0 : hair }}>
            {page !== i && (
              <B
                aria-label="Back to demo"
                act={() => {
                  P(i);
                  S(0);
                  U(true);
                }}
              >
                ←
              </B>
            )}
            <b>
              {shell || page === 236 || page === 237 ? "New chat" : title(page)}
            </b>
            {space}
            {(panel || shell) && (
              <B c="flat" aria-label="Toggle tools" act={() => U(!right)}>
                <G n={22} />
              </B>
            )}
            <B c="flat" act={() => P(244)}>
              <G n={30} />
            </B>
            <G n={11} />
          </R>
        )}
        <V
          key={page}
          c="xcontent"
          s={{
            padding:
              chat || page === 265 || page === 253
                ? 0
                : panel
                  ? "16px 22px"
                  : "16px 27px",
          }}
        >
          {settings ? (
            <Config i={page} />
          ) : shell ? (
            <V c="center" s={{ height: "100%" }}>
              <span className="soft">
                <G n={14} />
              </span>
              <b>Your page goes here</b>
              <small>
                Use this space for your dashboard, inbox or workspace.
              </small>
            </V>
          ) : chat ? (
            <Conversation i={page} />
          ) : (
            <DeskBody
              i={page}
              v={v}
              S={(j) => {
                U(true);
                S(j);
              }}
            />
          )}
        </V>
      </V>
      {shell
        ? right && (
            <V
              c="paneSwap"
              s={{
                width: wide,
                position: "relative",
                flexShrink: 0,
                padding: 16,
                height: "100%",
                background: i === 234 ? "var(--soft)" : paper,
                borderRadius: i === 232 ? 0 : 12,
                borderLeft: hair,
                boxShadow: i === 233 ? "var(--sh)" : "none",
              }}
            >
              <ResizeHandle
                label="workspace"
                side={-1}
                size={wide}
                set={W}
                lo={250}
                hi={510}
              />
              <ToolTabs close={() => U(false)} />
            </V>
          )
        : panel &&
          right && (
            <V
              c="paneSwap"
              s={{
                width: wide,
                position: "relative",
                flexShrink: 0,
                borderLeft: hair,
                padding: 13,
              }}
            >
              <ResizeHandle
                size={wide}
                set={W}
                label="details"
                lo={250}
                hi={490}
                side={-1}
              />
              <R>
                {space}
                <B c="flat" aria-label="Close details" act={() => U(false)}>
                  ×
                </B>
              </R>
              <V
                s={{ overflow: "auto", scrollbarWidth: "thin" }}
                c="paneSwap"
                key={page + "-" + v}
              >
                <Panel i={page} v={v} />
              </V>
            </V>
          )}
    </R>
  );
}

const listData = {
  20: "Started the run|Read the design brief|Researcher joined|Compared 5 products|Review proposed changes",
  27: "Research|Design|Pricing|Reports|Archive",
  28: "Competitor pricing|Customer reviews|Market share|Traffic analysis",
  30: "Launch week|Pricing review|Weekly report",
  32: "Researcher|Coder|Reviewer|Writer",
  37: "Search sources|Read the latest report|Draft an answer",
  40: "Updated price in Stripe|Added row to CRM|Changed the release date|Drafted an email",
  44: "Read the brief|Collect data|Analyze trends|Create summary",
  45: "Handoffs|Errors|Subagents|Context|Health|Spend",
  48: "Read customer feedback|Find recurring issues|Draft a response|Review with the team",
  49: "Waiting|Worker 01|Worker 02|Completed|Failed",
  55: "Read files|Find dependencies|Update components|Run tests",
  57: "Review landing page|Adjust spacing|Verify links|Test on mobile",
  58: "Issue triage|Daily summary|Website audit",
  59: "Write a report|Verify sources|Prepare slides|Share with team",
  62: "Read project|Inspect package|Build feature|Run tests",
  69: "Waiting for approval|Failed jobs|Completed tasks",
  83: "Add launch page|Adjust grid columns|Refactor app shell|Fix menu position",
  88: "System prompt|Tool results|Memory|Chat history",
  101: "Wikipedia|Official docs|Research paper|Product notes",
  109: "Use shorter sentences|Keep brand names|Prefer bullet points",
  124: "Personal preferences|Project context|Writing style|Team notes",
  128: "Llama 3.2|Mistral Small|Gemma 3|DeepSeek R1",
  130: "Manifest|Layer 8bd92f|Layer 641c8e|Verify digest",
  133: "Research|Writing|Product|Review",
  134: "Sonnet|Gemini|Mistral|Llama",
  144: "Product guide|API reference|Pricing policy|Archive|FAQ",
};
function ListDemo({ i }) {
  const tick = useClock(1500);
  if (i === 26)
    return (
      <Box>
        <Head a="Launch notes" b="3 agents are editing">
          <Face />
          <Bot />
          <Bot n={2} />
        </Head>
        <V s={{ position: "relative", minHeight: 330, padding: 28 }}>
          <b className="h">Pulse 2.0 — Launch plan</b>
          <p contentEditable suppressContentEditableWarning>
            Our new plans make the workspace easier to scale. Compare features
            and choose the option that fits your team.
          </p>
          <p className="soft">
            {
              ["Draft an overview", "Collect feedback", "Review the new copy"][
                tick % 3
              ]
            }
          </p>
          {series(3, (j) => (
            <span
              key={j}
              style={{
                position: "absolute",
                top: 25 + j * 68,
                left: 15 + 60 * rnd(tick + j) + "%",
                transition: "1.2s",
                color: col[j],
                pointerEvents: "none",
              }}
            >
              ➤{" "}
              <b
                style={{
                  color: "white",
                  background: ink,
                  borderRadius: 6,
                  padding: 5,
                }}
              >
                {agents[j + 1]}
              </b>
            </span>
          ))}
        </V>
      </Box>
    );
}

const streamNames = [
  "Everyone",
  "You",
  "Researcher",
  "Writer",
  "Orchestrator",
  "Coder",
];
const streamModels = [
  "",
  "",
  "Gemini 3.8 Flash",
  "Sonnet 5.5",
  "Gemini 3.8",
  "Opus 5.5",
];
const streamFiles = [
  [
    "web_search ×6",
    "6 calls",
    '"linear pricing per seat 2026"\n"notion plus plan price per member"\n"figma professional seat price"\n"linear free plan limits"\n"notion free plan guest limit"\n"figma starter plan files limit"',
  ],
  [
    "pricing-table.csv",
    "4 rows",
    "Product|Free tier|Per seat|Annual\nLinear|250 issues|$10|$8\nNotion|10 guests|$12|$10\nFigma|3 files|$15|$12\nOurs|No seat limit|$12|$10",
  ],
  [
    "plans-copy.md",
    "1 KB",
    "Plans\nFree – Everything you need to start. No seat limit.\nPro – For people who ship every day. $12 per seat.\nTeam – Everything, together – for teams of 3 and more.\nFootnote: prices per seat and month, billed yearly.",
  ],
  [
    "src/billing/",
    "6 items",
    "plans/\ncheckout/\nprices.ts\nseats.ts\nstripe.ts\nREADME.md",
  ],
  [
    "Pricing / Desktop",
    "Figma",
    "Pricing / Desktop – 1440 × 2200\nThree plan cards, the comparison table and the FAQ.\nLast edited by Writer at 14:05.",
  ],
  [
    "PR #482",
    "+214 −38",
    "Pricing page with per-seat plans\n\n– Plans, prices and copy from plans-copy.md\n– Seat picker in checkout, priced through Stripe\n– Free tier without a seat limit\nPreview deploy ready for review.",
  ],
];
const streamLines = [
  [
    1,
    4,
    "14:02",
    "Launch the new pricing page by Friday – per-seat plans, keep a free tier.",
  ],
  [
    4,
    2,
    "",
    "Find out what Linear, Notion and Figma charge per seat, and what their free tiers allow.",
  ],
  [
    4,
    3,
    "",
    "Draft the copy for Free, Pro and Team – short, one line per plan.",
  ],
  [
    2,
    4,
    "14:04",
    "Linear $10, Notion $12, Figma $15 per seat. All three keep a free tier.",
    1,
    [0, 1],
  ],
  [
    3,
    2,
    "14:04",
    "Do any of them cap seats on the free tier? I'd like to say ours doesn't.",
    2,
  ],
  [
    2,
    3,
    "14:05",
    "None cap seats – Notion limits guests to 10, Linear caps issues at 250.",
  ],
  [
    3,
    4,
    "14:06",
    "Copy for the three plans is ready in Notion – Free says “no seat limit”.",
    2,
    [2],
  ],
  [4, 5, "", "Build /pricing from the copy and the competitor table."],
  [
    4,
    5,
    "14:06",
    "Here's everything you need – copy, prices and the Figma frames.",
    null,
    [3, 2, 1, 4],
  ],
  [
    5,
    3,
    "14:09",
    "The Team line is two lines too long for its card – can you cut it?",
  ],
  [3, 5, "14:09", "“Everything, together – for teams of 3 and more.”"],
  [
    5,
    1,
    "14:11",
    "The brief says Team is $12, the table suggests $15. Which one do I ship? Both prices are ready in Stripe.",
    0,
  ],
  [
    4,
    0,
    "14:12",
    "The pricing page is up for review on the preview deploy.",
    null,
    [5],
  ],
];
function StreamGlyph({ n }) {
  if (!n) return null;
  return (
    <span
      aria-hidden
      className="streamGlyph"
      style={{
        color: ["", "#222", "#be65ff", "#22caff", "#3885ff", "#ff8f45"][n],
      }}
    >
      {Array.from({ length: 9 }, (_, j) => (
        <i
          key={j}
          style={{
            opacity: [
              "",
              "111111111",
              "101001110",
              "101000111",
              "000111111",
              "101010001",
            ][n][j],
          }}
        />
      ))}
    </span>
  );
}
function StreamMeter({ step, time, filter, added }) {
  const files = [12.8, 12.8, 19.2, 19.2, 44.8, 44.8, 44.8, 44.8, 51.2][step],
    history = 18 + (step + added) * 3.6;
  const [levels, setLevels] = state([files, history]),
    previous = useRef(levels);
  useLayoutEffect(() => {
    if (!step && !added) {
      previous.current = [files, history];
      setLevels(previous.current);
      return;
    }
    const start = performance.now(),
      old = previous.current;
    let frame;
    function draw(now) {
      const u = Math.min(1, (now - start) / 420),
        v = [files, history].map((x, j) => x + (old[j] - x) * (1 - u) ** 3);
      setLevels(v);
      previous.current = v;
      if (u < 1) frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [step, added]);
  const unit = (n) => n.toFixed(1) + "K",
    all = 20.9 + files + history,
    shown = 20.9 + levels[0] + levels[1];
  const amounts = [4.2, 12.8, ...levels, 3.9],
    palette = ["#4087ff", "#7eb2ff", "#b9d7ff", "#ba70fb", "#f282c2"];
  const active = step >= 8 ? 4 : step >= 2 ? 2 : 1;
  const clock = (x) =>
    Math.floor(x / 60) +
    "m " +
    String(Math.floor(x) % 60).padStart(2, "0") +
    "s";
  return (
    <div className="streamSide">
      <div>
        <div className="streamPlan">
          <b>✦</b>
          <div>
            Team plan<small>4 agents　·　Step {active + 1} of 5</small>
            <small>
              <i /> Running · {clock(540 + time)}
            </small>
          </div>
        </div>
        <div className="streamSteps">
          {[
            "Compare per-seat prices",
            "Draft the copy for the three plans",
            "Build /pricing with the seat picker",
            "Pick the Team price",
            "Review the preview deploy",
          ].map((x, j) => {
            const current = j === active || (j === 3 && step === 7),
              done = j < active;
            return (
              <div
                key={x}
                style={{
                  opacity: filter && filter !== [2, 3, 5, 1, 4][j] ? 0.4 : 1,
                }}
                className={done ? "done" : current ? "now" : ""}
              >
                <i>{done ? "✓" : ""}</i>
                {x}
                <small>
                  {
                    [
                      "1m 24s",
                      step < 2 ? clock(456 + time) : "2m 48s",
                      step < 2 ? "" : step >= 8 ? "3m 30s" : clock(246 + time),
                      step < 7 ? "" : step > 7 ? "42.0s" : clock(78 + time),
                      step === 8 ? (36 + time).toFixed(1) + "s" : "",
                    ][j]
                  }
                </small>
              </div>
            );
          })}
        </div>
      </div>
      <div className="streamUsage">
        <div>
          Shared context <span>✳　Opus 5.5</span>
        </div>
        <div>
          <b>{unit(shown)}</b>
          <small className="streamCount">of 200K tokens</small>{" "}
          <span className="streamPct">{Math.round(shown / 2)}%</span>
        </div>
        <div
          className="streamSquares"
          role="img"
          aria-label={
            unit(all) +
            " of 200K tokens used, " +
            Math.round(all / 2) +
            " percent"
          }
        >
          {Array.from({ length: 120 }, (_, j) => {
            let tail = ((j + 0.5) * 200) / 120;
            let i = [4.2, 12.8, files, history, 3.9].findIndex(
              (n) => (tail -= n) <= 0,
            );
            return (
              <i
                key={j}
                style={{
                  background: palette[i] || "#8882",
                  transitionDelay: 2 * j + "ms",
                }}
              />
            );
          })}
        </div>
        {["System prompt", "Tools", "Files", "Conversation", "Memory"].map(
          (x, j) => (
            <div key={x}>
              <i style={{ background: palette[j] }} />
              {x}
              <small>{unit(amounts[j])}</small>
            </div>
          ),
        )}
        <footer>{unit(200 - all)} free</footer>
      </div>
    </div>
  );
}
const streamInsights = {
  3: {
    data: [
      ["MODEL", "Gemini 3.8 Flash"],
      ["TOKENS", "41.2k"],
      ["COST", "$0.02"],
      ["TOOK", "1m 48s"],
    ],
    links: [
      ["web_search", "6 searches – per-seat pricing 2026"],
      ["notion.com/pricing", "Plus $12 · Business $18 per seat"],
      ["figma.com/pricing", "Professional $15 per editor"],
      ["linear.app/pricing", "Basic $10 per user"],
    ],
  },
  8: {
    data: [
      ["FROM", "Orchestrator"],
      ["TO", "Coder"],
      ["CONTEXT", "18.4k tokens"],
    ],
    links: [
      ["Pricing / Desktop", "Figma – 3 frames"],
      ["plans-copy.md", "Notion – Launch / Pricing copy"],
      ["feat/pricing-page", "GitHub – branch to build on"],
    ],
  },
  11: {
    data: [
      ["MODEL", "Opus 5.5"],
      ["WAITING", "2m"],
      ["HOLDS", "Deploy"],
    ],
    links: [
      ["price_team_12", "Stripe – $12 per seat, test mode"],
      ["price_team_15", "Stripe – $15 per seat, test mode"],
    ],
  },
};
function StreamInsight({ item, expanded }) {
  return (
    <div className="streamInsight" data-open={expanded} aria-hidden={!expanded}>
      <div>
        {item.data.map(([title, val]) => (
          <div key={title}>
            <small>{title}</small>
            <b>{val}</b>
          </div>
        ))}
      </div>
      {item.links.map(([label, caption], j) => (
        <div key={label}>
          <span>
            <G n={[0, 1, 24, 8][j]} z={11} />
          </span>
          {label}
          <small>{caption}</small>
        </div>
      ))}
    </div>
  );
}
function LiveSession({ solo = false }) {
  const [detail, inspect] = state(-1),
    [since, noteSince] = state(-1);
  const previousLast = useRef(4);

  const [elapsed, tick] = state(0),
    [filter, pick] = state(0),
    [chip, focusChip] = state(0),
    [draft, write] = state(""),
    [target, reply] = state(false),
    [hot, light] = state(-1),
    [open, menu] = state(false),
    [explicit, manual] = state(false);
  const [clock, setClock] = state(0),
    [editing, setEditing] = state(false),
    [answered, setAnswered] = state(false),
    [preview, display] = state(null),
    [messages, post] = state([]),
    [waiting, setWaiting] = state(false),
    [focusRow, mark] = state(-1),
    [flash, show] = state(-1);
  const feed = useRef(null),
    area = useRef(null),
    modal = useRef(null),
    picker = useRef(null),
    buttons = useRef([]),
    refs = useRef([]),
    start = useRef(0),
    stopped = useRef(false),
    jobs = useRef(new Set());
  const names = streamNames,
    step = Math.min(8, Math.floor(elapsed / 1500)),
    last = 4 + step,
    phase = elapsed - step * 1500;
  const rows = streamLines.slice(0, last + 1).concat(messages),
    latest = rows.length - 1,
    active = focusRow < 0 || focusRow > latest ? latest : focusRow;
  const paused = !!(messages.length || target || editing),
    time = clock / 1000;
  const writing = (j) =>
    j === latest &&
    (waiting || (!messages.length && phase < 700 && !!rows[j][2]));
  useEffect(() => {
    const initial = performance.now();
    start.current = initial;
    let prior = 0;
    const handle = setInterval(() => {
      const now = performance.now();
      setClock(Math.floor((now - initial) / 100) * 100);
      if (stopped.current) {
        const limit = Math.floor(stopped.current / 1500) * 1500 + 720;
        if (stopped.current < limit)
          tick(Math.min(limit, Math.floor((now - start.current) % 18000)));
        return;
      }
      const ms = Math.floor((now - start.current) % 18000);
      if (ms < prior && prior > 15000) {
        inspect(-1);
        noteSince(-1);
        mark(-1);
        focusChip((j) => (j > 3 ? 0 : j));
        pick((j) => (j > 3 ? 0 : j));
      }
      prior = ms;
      tick(ms);
    }, 25);
    return () => {
      clearInterval(handle);
      jobs.current.forEach(clearTimeout);
    };
  }, []);
  function later(ms, fn) {
    const k = setTimeout(() => {
      jobs.current.delete(k);
      fn();
    }, ms);
    jobs.current.add(k);
  }
  useLayoutEffect(() => {
    if (paused && !stopped.current) {
      stopped.current = elapsed || 1;
    }
    if (!paused && stopped.current) {
      start.current =
        performance.now() - Math.floor(stopped.current / 1500) * 1500;
      stopped.current = false;
    }
  }, [paused]);
  useLayoutEffect(() => {
    const node = feed.current;
    if (!node) return;
    const previous = previousLast.current;
    previousLast.current = latest;
    if (preview || since >= 0) return;
    const prior = refs.current[previous];
    if (latest > previous && prior && !messages.length) {
      const gap =
        prior.offsetTop +
        prior.offsetHeight +
        25 -
        node.scrollTop -
        node.clientHeight;
      if (gap > 44) {
        noteSince(previous);
        return;
      }
    }
    const reading = refs.current[focusRow];
    if (
      reading &&
      focusRow < latest &&
      reading.offsetTop < node.scrollHeight - node.clientHeight + 12
    )
      return;
    if (detail >= 0 && latest - detail > 2 && streamInsights[detail]) return;
    node.scrollTo({
      top: node.scrollHeight,
      behavior: elapsed < 100 ? "instant" : "smooth",
    });
  }, [latest, writing(latest), target]);
  useEffect(() => {
    if (!preview) return;
    modal.current?.querySelector("button")?.focus({ preventScroll: true });
  }, [preview]);
  function dismiss() {
    const el = preview?.opener;
    display(null);
    if (el?.isConnected) el.focus({ preventScroll: true });
    else area.current?.focus();
  }
  const typed = draft.match(/@([a-z]*)$/i);
  const choices = [4, 2, 3, 5].filter(
    (j) => !typed || names[j].toLowerCase().startsWith(typed[1].toLowerCase()),
  );
  const list = open && choices.length > 0;
  const selected = choices[Math.max(0, hot)] || choices[0];
  const to = target
    ? 5
    : [4, 2, 3, 5].find((n) =>
        draft.toLowerCase().includes("@" + names[n].toLowerCase()),
      ) || 0;
  function insert(j) {
    const before = typed ? draft.slice(0, typed.index) : draft;
    write(
      before +
        (before && !/\s$/.test(before) ? " " : "") +
        "@" +
        names[j] +
        " ",
    );
    menu(false);
    area.current?.focus();
  }
  function send() {
    if (!draft.trim() || waiting) return;
    noteSince(-1);
    inspect(-1);
    const stamp = new Date().toTimeString().slice(0, 5);
    const body = [
      "Got it – I’ll pass that on and keep everyone on it.",
      "",
      "On it – I’ll check that against the competitor pages.",
      "I’ll update the copy for all three plans.",
      "Got it – I’ll pass that on and keep everyone on it.",
      "Done – switching it over and rebuilding the preview.",
    ][to];
    if (target) setAnswered(true);
    post((old) => [
      ...old,
      [1, to, stamp, draft.trim(), null],
      [to || 4, 1, stamp, body.replaceAll("’", "'")],
    ]);
    mark(-1);
    write("");
    menu(false);
    reply(false);
    setWaiting(true);
    later(850, () => setWaiting(false));
    area.current?.focus();
  }
  function compose(e) {
    if (e.nativeEvent.isComposing) return;
    if (e.key === "Home" && draft) {
      menu(false);
      return;
    }
    if (e.key === "End" && typed) {
      menu(true);
      return;
    }
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      if (list && explicit) menu(false);
      else reply(false);
      return;
    }
    if (list && ["ArrowUp", "ArrowDown", "Enter", "Tab"].includes(e.key)) {
      e.preventDefault();
      if (["Tab", "Enter"].includes(e.key)) insert(selected);
      else
        light(
          hot < 0
            ? 0
            : (hot + (e.key === "ArrowDown" ? 1 : -1) + choices.length) %
                choices.length,
        );
    } else if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  }
  function jumpLatest() {
    noteSince(-1);
    mark(-1);
    inspect(-1);
    const node = feed.current;
    if (!node) return;
    const start = performance.now(),
      from = node.scrollTop;
    function advance(now) {
      if (!node.isConnected) return;
      const t = Math.max(0, Math.min(1, (now - start) / 380));
      node.scrollTop =
        from +
        (node.scrollHeight - node.clientHeight - from) * (1 - (1 - t) ** 3);
      if (t < 1) requestAnimationFrame(advance);
    }
    requestAnimationFrame(advance);
  }
  function select(j) {
    inspect(-1);
    pick(j === filter ? 0 : j);
    focusChip(j);
  }
  function jump(j) {
    const el = refs.current[j];
    if (!el) return;
    el.scrollIntoView({ block: "center", behavior: "smooth" });
    show(j);
    later(1350, () => show((x) => (x === j ? -1 : x)));
  }
  function toggleRow(j) {
    const opening = detail !== j;
    inspect(opening ? j : -1);
  }
  useLayoutEffect(() => {
    if (detail < 0) return;
    const row = refs.current[detail],
      parent = feed.current;
    const card = row?.querySelector(".streamInsight");
    if (!parent || !card) return;
    const bottom = row.offsetTop + row.offsetHeight + card.offsetHeight + 36;
    if (bottom > parent.scrollTop + parent.clientHeight)
      parent.scrollTo({
        top: bottom - parent.clientHeight,
        behavior: "smooth",
      });
  }, [detail]);
  function roam(e, j) {
    if (e.key === "Escape" && detail >= 0) {
      e.preventDefault();
      e.stopPropagation();
      inspect(-1);
      return;
    }
    if (e.target.closest(".streamFiles")) return;
    const k = { Home: 0, End: latest, ArrowUp: j - 1, ArrowDown: j + 1 }[e.key];
    if (k != null) {
      e.preventDefault();
      const n = Math.min(latest, Math.max(0, k));
      mark(n);
      refs.current[n]?.focus({ preventScroll: true });
      refs.current[n]?.scrollIntoView({ block: "nearest" });
    } else if (e.target === e.currentTarget && ["Enter", " "].includes(e.key)) {
      e.preventDefault();
      toggleRow(j);
    }
  }
  useEffect(() => {
    const outside = (e) => {
      if (!picker.current?.contains(e.target)) menu(false);
      if (!e.target.closest(".streamLine,.streamStarted")) inspect(-1);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);
  return (
    <div
      className={solo ? "streamShell streamSolo" : "streamShell"}
      onKeyDown={(e) => {
        if (e.key === "Escape") e.stopPropagation();
      }}
    >
      <div className="streamMain">
        <div className="streamBar">
          {names.slice(0, step >= 5 ? 6 : step >= 4 ? 5 : 4).map((x, j) => (
            <button
              key={x}
              ref={(n) => (buttons.current[j] = n)}
              aria-pressed={filter === j}
              title={
                j ? x + (j === 1 ? "" : " · " + streamModels[j]) : undefined
              }
              tabIndex={
                j === Math.min(chip, step >= 5 ? 5 : step >= 4 ? 4 : 3) ? 0 : -1
              }
              onClick={() => select(j)}
              onKeyDown={(e) => {
                const max = step >= 5 ? 5 : step >= 4 ? 4 : 3,
                  k = {
                    ArrowLeft: j - 1,
                    ArrowRight: j + 1,
                    Home: 0,
                    End: max,
                  }[e.key];
                if (k == null) return;
                e.preventDefault();
                const n = Math.min(max, Math.max(0, k));
                focusChip(n);
                buttons.current[n]?.focus();
              }}
            >
              <StreamGlyph n={j} />
              {x}
            </button>
          ))}
          <small>
            <i />
            Live
          </small>
        </div>
        <div
          className="streamFeed"
          ref={feed}
          onWheel={(e) => {
            const node = e.currentTarget;
            if (e.deltaY < 0 && node.scrollHeight > node.clientHeight) {
              node.scrollTo({ top: node.scrollTop, behavior: "instant" });
              if (since < 0) noteSince(latest);
            }
          }}
          onScroll={(e) => {
            const node = e.currentTarget;
            if (
              node.scrollHeight - node.clientHeight - node.scrollTop < 16 &&
              since >= 0 &&
              latest > since
            )
              noteSince(-1);
          }}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) mark(-1);
          }}
        >
          {rows.map(([from, dest, stamp, body, quote, files], j) => {
            const fromName = names[from],
              q = streamLines[quote],
              pending = writing(j),
              dim =
                detail >= 0
                  ? j !== detail
                  : !!filter && from !== filter && dest !== filter;
            const name = stamp
              ? fromName +
                " to " +
                (dest ? names[dest] : "everyone") +
                ", " +
                stamp +
                ": " +
                (pending ? "writing…" : body)
              : fromName + " started " + names[dest] + ": " + body;
            const attr = {
              ref: (e) => (refs.current[j] = e),
              tabIndex: active === j ? 0 : -1,
              "aria-label": name,
              onClick: (e) => {
                if (!e.target.closest("button,.streamInsight")) {
                  e.currentTarget.focus({ preventScroll: true });
                  toggleRow(j);
                }
              },
              onKeyDown: (e) => roam(e, j),
              onFocus: () => mark(j),
              "data-dim": dim,
              "data-flash": j === flash,
            };
            if (!stamp)
              return (
                <div className="streamStarted" key={j} {...attr}>
                  {fromName} started <b>{names[dest]}</b>
                </div>
              );
            return (
              <div
                key={j}
                className={"streamLine" + (from === 1 ? " mine" : "")}
                {...attr}
              >
                {from !== 1 && <StreamGlyph n={from} />}
                <div className="streamNote" data-inspect={detail === j}>
                  <div>
                    <b>{fromName}</b>
                    {j === 8 && j <= last && <em>Handoff</em>}
                    {j === 11 && j <= last && !pending && !answered && (
                      <>
                        <em>Needs you</em>
                        <button
                          aria-label="Reply to Coder"
                          tabIndex={active === j ? 0 : -1}
                          onClick={() => {
                            reply(true);
                            area.current?.focus();
                          }}
                        >
                          Reply
                        </button>
                      </>
                    )}
                    {!pending && <small>{stamp}</small>}
                  </div>
                  {q ? (
                    <button
                      className="streamQuote"
                      tabIndex={-1}
                      aria-label={
                        "Replying to " +
                        names[q[0]] +
                        ": " +
                        q[3] +
                        " – show it"
                      }
                      onClick={() => {
                        mark(quote);
                        jump(quote);
                      }}
                    >
                      <span>
                        {q[0] === dest ? "to " : ""}
                        <StreamGlyph n={q[0]} />
                        {names[q[0]]}
                      </span>
                      {q[3]}
                    </button>
                  ) : (
                    <span className="streamTo">
                      to <StreamGlyph n={dest} />
                      {names[dest]}
                    </span>
                  )}
                  {pending ? (
                    <div className="streamTyping">Writing…</div>
                  ) : (
                    <>
                      <div className="streamText">{body}</div>
                      {files && (
                        <div className="streamFiles">
                          {files.map((f) => (
                            <button
                              key={f}
                              title={streamFiles[f][0]}
                              tabIndex={j === active ? 0 : -1}
                              aria-label={"Open " + streamFiles[f][0]}
                              onClick={(e) =>
                                display({
                                  f,
                                  from,
                                  stamp,
                                  opener: e.currentTarget,
                                })
                              }
                            >
                              <G n={[14, 8, 1, 4, 24, 24][f]} z={10} />
                              {streamFiles[f][0]}
                            </button>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                  {j <= last && !pending && streamInsights[j] && (
                    <StreamInsight
                      item={streamInsights[j]}
                      expanded={detail === j}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
        {since >= 0 && latest > since && (
          <button className="streamNew" onClick={jumpLatest}>
            {latest - since} new ↓
          </button>
        )}
        <div ref={picker} className="streamEditor">
          {target && (
            <div className="streamResponse">
              <button
                aria-label="Don't reply to this message"
                onClick={() => {
                  reply(false);
                  area.current.focus();
                }}
              >
                ×
              </button>
              to <StreamGlyph n={5} /> Coder
              <br />
              {streamLines[11][3]}
            </div>
          )}
          {list && (
            <ul role="listbox" aria-label="Agents" className="streamOptions">
              {choices.map((j, k) => (
                <li
                  role="option"
                  key={j}
                  aria-selected={selected === j}
                  onMouseMove={() => light(k)}
                  onPointerDown={(e) => {
                    e.preventDefault();
                    insert(j);
                  }}
                  onClick={() => insert(j)}
                >
                  <StreamGlyph n={j} />
                  {names[j]} <small>{streamModels[j]}</small>
                </li>
              ))}
            </ul>
          )}
          <textarea
            ref={area}
            aria-label="Message the agents"
            aria-expanded={list}
            onFocus={() => setEditing(true)}
            onBlur={() => setEditing(false)}
            placeholder={
              target ? "Answer Coder…" : "Message the agents – @ to name one"
            }
            onKeyDown={compose}
            value={draft}
            onChange={(e) => {
              write(e.target.value);
              manual(false);
              light(-1);
              menu(/@[a-z]*$/i.test(e.target.value));
            }}
          />
          <div className="streamActions">
            <button
              aria-label="Name an agent"
              aria-expanded={list && explicit}
              onClick={() => {
                manual(true);
                menu(!explicit || !list);
                light(-1);
                area.current.focus();
              }}
            >
              @
            </button>
            to <StreamGlyph n={to} />
            {to ? names[to] : "everyone"}
            <button
              aria-label="Send"
              disabled={!draft.trim() || waiting}
              onClick={send}
            >
              ↑
            </button>
          </div>
        </div>
        {preview && (
          <div
            className="streamVeil"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) {
                e.preventDefault();
                display(null);
              }
            }}
          >
            <div
              className="streamPreview"
              aria-modal="true"
              role="dialog"
              ref={modal}
              aria-label={streamFiles[preview.f][0]}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  e.stopPropagation();
                  e.preventDefault();
                  dismiss();
                }
                if (e.key === "Tab") {
                  e.preventDefault();
                  const [b, content] =
                    e.currentTarget.querySelectorAll("button,[tabindex]");
                  (document.activeElement === b ? content : b).focus();
                }
              }}
            >
              <header>
                <G n={preview.f === 3 ? 4 : 14} z={13} />
                <div>
                  {streamFiles[preview.f][0]}
                  <small>
                    <StreamGlyph n={preview.from} /> {names[preview.from]} ·{" "}
                    {preview.stamp} · {streamFiles[preview.f][1]}
                  </small>
                </div>
                <button aria-label="Close preview" onClick={dismiss}>
                  ×
                </button>
              </header>
              <div tabIndex={0}>
                {preview.f === 1 ? (
                  <table>
                    <tbody>
                      {streamFiles[1][2].split("\n").map((line, k) => (
                        <tr key={k}>
                          {line.split("|").map((cell) => (
                            <td key={cell}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  streamFiles[preview.f][2]
                )}
              </div>
            </div>
          </div>
        )}
      </div>
      {!solo && (
        <StreamMeter
          added={messages.length}
          time={time}
          step={step}
          filter={filter}
        />
      )}
    </div>
  );
}

function Mailroom() {
  const teams = ["Billing", "Support", "Sales", "You"];
  const palette = ["#fd4391", "#4286ff", "#06bcaa", "#fd4391"];
  const messages = [
    [
      "Charged twice for March",
      "Lena Park",
      "Stripe",
      "1m",
      0,
      "Refunds",
      "double charge",
      "My card was charged twice on March 3rd for the same Pro plan.",
    ],
    [
      "Need a VAT invoice for Q1",
      "Northwind Ops",
      "Gmail",
      "3m",
      0,
      "Invoices",
      "invoice",
      "Our finance team needs a VAT invoice covering January to March.",
    ],
    [
      "Reset link never arrives",
      "Tomás Ruiz",
      "Intercom",
      "4m",
      1,
      "Account access",
      "login",
      "I requested a reset link three times, nothing arrives – not even in spam.",
    ],
    [
      "Can we pause instead of cancel?",
      "Dana Okafor",
      "Gmail",
      "5m",
      3,
      "You",
      "Not sure which team",
      "We'd like to pause our plan for two months instead of cancelling. Is that possible?",
    ],
    [
      "Export crashes on large files",
      "#eng-alerts",
      "Slack",
      "6m",
      1,
      "Bug triage",
      "crash",
      "Exports over 50 MB crash with a 502 since yesterday's release.",
    ],
    [
      "Pricing for 40 seats?",
      "Aiko Tanaka",
      "HubSpot",
      "now",
      2,
      "New leads",
      "40 seats",
      "What would 40 seats cost on the annual plan, and is SSO included?",
    ],
    [
      "Our plan renews next week",
      "Bram de Vries",
      "Gmail",
      "now",
      2,
      "Renewals",
      "renewal",
      "Our plan renews on the 18th – we'd like to move to annual billing first.",
    ],
    [
      "Locked out after 2FA change",
      "Sofia Marin",
      "Gmail",
      "now",
      1,
      "Account access",
      "2FA",
      "I changed phones and now the 2FA codes don't work anymore.",
    ],
    [
      "Invoice shows wrong address",
      "#billing-ops",
      "Slack",
      "20m",
      0,
      "Invoices",
      "invoice",
      "The address on invoice INV-2041 is our old office. Can you reissue it?",
    ],
    [
      "Refund for a cancelled seat",
      "Mia Lindqvist",
      "Gmail",
      "1h",
      0,
      "Refunds",
      "refund",
      "I cancelled one of our five seats on the 2nd but was still billed for it this month.",
    ],
    [
      "CSV import drops rows",
      "ENG-2171",
      "Linear",
      "12m",
      1,
      "Bug triage",
      "bug report",
      "Importing a 20k-row CSV silently drops about 300 rows at the end.",
    ],
    [
      "SSO login loops back",
      "Kai Fischer",
      "Intercom",
      "40m",
      1,
      "Account access",
      "login",
      "Since this morning our SSO login sends everyone back to the sign-in page.",
    ],
    [
      "Demo for our team?",
      "Helio Labs",
      "HubSpot",
      "35m",
      2,
      "New leads",
      "new team",
      "We're a team of 12 designers and would love a walkthrough this week.",
    ],
  ];
  const [phase, setPhase] = state(0),
    [opened, open] = state(-1);
  const frame = useRef(null),
    places = useRef(new Map());
  useLayoutEffect(() => {
    const prev = places.current;
    const next = new Map();
    frame.current.querySelectorAll(".mlAction").forEach((el) => {
      const pos = el.getBoundingClientRect().top;
      next.set(el, pos);
      if (prev.has(el)) {
        const offset =
          (prev.get(el) - pos) /
          (frame.current.getBoundingClientRect().width / 756 || 1);
        if (Math.abs(offset) > 6)
          el.animate(
            [
              { transform: "translateY(" + offset + "px)" },
              { transform: "translateY(0)" },
            ],
            { duration: 460, easing: "cubic-bezier(.32,.72,.24,1)" },
          );
      }
    });
    places.current = next;
  }, [phase]);
  const origin = useRef(null),
    dialog = useRef(null),
    dismiss = useRef(null);
  useEffect(() => {
    let timer;
    let anchor = performance.now() + 1050;
    function tick() {
      const time = performance.now() - anchor;
      const step = Math.floor(time / 1300) % 19;
      setPhase(Math.min(step + 1, 17));
      timer = setTimeout(tick, 1301 - (time % 1300));
    }
    timer = setTimeout(tick, 1052);
    return () => clearTimeout(timer);
  }, []);
  useLayoutEffect(() => {
    if (opened >= 0) dialog.current?.focus({ preventScroll: true });
  }, [opened]);
  const n = phase ? Math.floor((phase - 1) / 2) : 1,
    reading = phase % 2 === 1,
    idle = n === 8;
  const current = messages[n];
  const next = Array.from(
    { length: Math.min(7 - n, reading ? 3 : 4) },
    (_, j) => n + j + 1,
  ).reverse();
  const complete = [
    ...Array.from({ length: n }, (_, j) => n - 1 - j),
    10,
    8,
    9,
    11,
    12,
  ];
  const history = complete.slice(0, 2);
  const description = idle
    ? "0 waiting in the inbox"
    : reading
      ? "Dispatcher is reading “" + current[0] + "”"
      : n === 3
        ? "Dispatcher isn’t sure about “" + current[0] + "” and asks you"
        : "Dispatcher sends “" +
          current[0] +
          "” to " +
          current[5] +
          ", " +
          teams[current[4]];
  const icon = (j, size = 14) => {
    const brand = messages[j][2];
    return (
      <span
        aria-hidden="true"
        className={"mlIcon ml" + brand}
        style={{ width: size, height: size }}
      >
        {brand === "Gmail" ? (
          <svg viewBox="0 0 16 13" width={size}>
            <path fill="#4285f4" d="M0 3h3v10H0z" />
            <path fill="#0f9d58" d="M13 3h3v10h-3z" />
            <path fill="#ea4335" d="M0 0l8 6 8-6v4L8 10 0 4z" />
            <path fill="#fbbc04" d="M13 2l3-2v4l-3 2z" />
          </svg>
        ) : brand === "Slack" ? (
          <svg width={size} viewBox="0 0 16 16">
            {["#2eb67d", "#ecb22e", "#e01e5a", "#36c5f0"].map((fill, k) => (
              <g key={k} transform={"rotate(" + k * 90 + " 8 8)"} fill={fill}>
                <rect x="8.6" width="3" height="7.5" rx="1.5" />
                <circle cx="14" cy="6" r="1.5" />
              </g>
            ))}
          </svg>
        ) : brand === "Intercom" ? (
          <svg width={size} viewBox="0 0 16 16">
            <rect width="16" height="16" fill="#199bff" rx="4" />
            <path
              d="M3 4v4m2-5v6m3-6v6m3-6v6m2-5v4M3 11q5 3 10 0"
              stroke="white"
              strokeWidth=".8"
              fill="none"
            />
          </svg>
        ) : (
          <Brand n={{ HubSpot: 15, Stripe: 12, Linear: 2 }[brand]} z={size} />
        )}
      </span>
    );
  };
  const dots = (j) => (
    <i aria-hidden="true" className="mlDots" style={{ color: palette[j] }} />
  );
  const action = (j, kind, children) => (
    <div
      key={j}
      role="button"
      tabIndex={0}
      className={"mlAction ml" + kind}
      onKeyDown={(e) => {
        if (e.key === "Escape") e.stopPropagation();
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          e.stopPropagation();
          e.currentTarget.click();
        }
      }}
      onClick={(e) => {
        origin.current = e.currentTarget;
        open(j);
      }}
    >
      {children}
    </div>
  );
  const strip = (j) =>
    action(
      j,
      "Row",
      <>
        {icon(j)}
        <span>{messages[j][0]}</span> <small>{messages[j][3]}</small>
      </>,
    );
  function close() {
    open(-1);
    if (origin.current?.isConnected)
      origin.current.focus({ preventScroll: true });
  }
  const selected = messages[opened];
  const sorted = opened >= 8 || opened < n;
  const mode = sorted
    ? "Sorted"
    : opened === n
      ? reading
        ? "Reading"
        : "On its way"
      : "Waiting";
  const routed = sorted || mode === "On its way",
    manual = selected?.[4] === 3;
  const ago = selected?.[3] === "now" ? "Just now" : selected?.[3] + " ago";
  const heading = (j, name, text, badge) => (
    <header>
      <i>{j === 0 ? <G n={9} z={14} /> : dots(j === 1 ? 1 : 3)}</i>
      <div>
        <strong>{name}</strong>
        <span>{text}</span>
      </div>
      {badge !== null && <b>{badge}</b>}
    </header>
  );
  return (
    <div className="mlDesk">
      <div className="mlFrame" ref={frame}>
        <div role="status" className="mlStatus">
          {description}
        </div>
        <svg
          aria-hidden="true"
          className="mlLinks"
          viewBox="0 0 756 200"
          fill="none"
        >
          {[
            "M220 26H252",
            "M504 26H536",
            "M313 144V159Q313 166 306 166H128Q121 166 121 173V188",
            "M378 144V188",
            "M445 144V159Q445 166 452 166H629Q636 166 636 173V188",
          ].map((d, j) => {
            const active =
              !idle &&
              (reading ? j === 0 : j === (n === 3 ? 1 : current[4] + 2));
            return (
              <g
                key={j}
                stroke={active ? "#82bdff" : "#dedede"}
                strokeWidth="1.3"
              >
                <path d={d} />
                {active && (
                  <path
                    key={phase}
                    className="mlFlow"
                    d={d}
                    stroke="#2789ff"
                    pathLength="100"
                  />
                )}
                {[
                  [220, 26, 252, 26],
                  [504, 26, 536, 26],
                  [313, 144, 121, 188],
                  [378, 144, 378, 188],
                  [445, 144, 636, 188],
                ]
                  .slice(j, j + 1)
                  .map(([x, y, a, b]) => (
                    <g key={x} fill="white">
                      <circle cx={x} cy={y} r="3.2" />
                      <circle cx={a} cy={b} r="3.2" />
                    </g>
                  ))}
              </g>
            );
          })}
        </svg>
        <div className="mlTop">
          <section>
            {heading(0, "Inbox", "Mail, chat and tickets", next.length)}
            {next.length ? (
              next.slice(0, 3).map(strip)
            ) : (
              <div className="mlBlank">
                <G n={12} z={12} /> Inbox zero
              </div>
            )}
          </section>
          <section>
            {heading(
              1,
              "Dispatcher",
              "Sorts every request",
              idle ? (
                "Idle"
              ) : (
                <>
                  <i className="mlSpin" />
                  Sorting
                </>
              ),
            )}
            <div className="mlWell">
              {idle ? (
                <div className="mlBlank">
                  <G n={9} z={12} />
                  Waiting for mail
                </div>
              ) : (
                action(
                  n,
                  "Now",
                  <>
                    {icon(n)}
                    <span>{current[0]}</span>
                    <small>
                      {!reading && dots(current[4])}
                      {reading ? "Reading…" : current[5]}
                    </small>
                  </>,
                )
              )}
            </div>
            {history.map((j) =>
              action(
                j,
                "History",
                <>
                  {dots(messages[j][4])}
                  <strong>{messages[j][5]}</strong>{" "}
                  <span>{messages[j][0]}</span>
                </>,
              ),
            )}
          </section>
          <section>
            {heading(2, "You", "When it isn’t sure", n > 3 ? 1 : null)}
            {n > 3 ? (
              strip(3)
            ) : (
              <div className="mlWell mlBlank">
                <G n={12} z={12} />
                Nothing for you
              </div>
            )}
          </section>
        </div>
        <div className="mlLists">
          {teams.slice(0, 3).map((team, k) => {
            const list = complete.filter((j) => messages[j][4] === k);
            return (
              <section key={team}>
                <header>
                  {dots(k)}
                  {dots(k)}
                  <span>{team.toUpperCase()}</span>
                  <small>{[9, 14, 6][k] + list.length}</small>
                </header>
                <div className="mlScroll">
                  {list.map((j) => {
                    const [title, from, source, age, area, agent] = messages[j];
                    return action(
                      j,
                      "Card",
                      <>
                        {icon(j)}
                        <div>
                          <strong>{title}</strong>
                          <span>{from}</span>
                          <footer>
                            {dots(k)}
                            {agent}
                            <small>
                              <G z={11} n={23} /> {age}
                            </small>
                          </footer>
                        </div>
                      </>,
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>
      {selected && (
        <div
          className="mlScrim"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.stopPropagation();
              e.preventDefault();
              close();
            }
            if (e.key === "Tab") {
              e.preventDefault();
              dismiss.current?.focus({ preventScroll: true });
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            tabIndex={-1}
            ref={dialog}
            className="mlModal"
            style={{ minHeight: routed ? (manual ? 259 : 283) : 235 }}
          >
            <header>
              <i>{icon(opened)}</i>
              <button ref={dismiss} aria-label="Close" onClick={close}>
                <G n={17} z={12} />
              </button>
            </header>
            <article>
              <small>
                <G n={23} z={11} />
                {ago}
              </small>
              <strong>{selected[0]}</strong>
              <span>{selected[7]}</span>
            </article>
            <div className="mlMeta">
              <div>
                <span>From</span>
                <b>
                  {dots(0)}
                  {selected[1]}
                </b>
                <span>Source</span>
                <b>
                  {icon(opened, 12)}
                  {selected[2]}
                </b>
                <span>Received</span>
                <b>
                  <G n={23} z={12} />
                  {ago}
                </b>
              </div>
              <div>
                <span>Status</span>
                <b>
                  <G n={sorted ? 12 : 9} z={12} />
                  {mode}
                </b>
                {routed ? (
                  <>
                    {!manual && (
                      <>
                        <span>Team</span>
                        <b>
                          {dots(selected[4])}
                          {teams[selected[4]]}
                        </b>
                      </>
                    )}
                    <span>{manual ? "Asks" : "Agent"}</span>
                    <b>
                      {dots(selected[4])}
                      {selected[5]}
                    </b>
                    <span>Why</span>
                    <b>{selected[6]}</b>
                    <span>Sorted by</span>
                    <b>{dots(1)}Dispatcher</b>
                  </>
                ) : (
                  <>
                    <span>Up next</span>
                    <b>{dots(1)}Dispatcher</b>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Cells({ i, rows = 5, n = 36 }) {
  const [v, S] = state(-1),
    t = useClock(1200);
  return (
    <Grid n={n} s={{ gap: i === 167 ? 8 : 2 }}>
      {series(n * rows, (j) => (
        <i
          key={j}
          className="heatCell"
          title={j + 1 + " events"}
          onClick={() => S(j)}
          style={{
            cursor: "pointer",
            aspectRatio: "1",
            outline: j === v ? "2px solid " + ink : "",
            borderRadius: i === 167 ? "50%" : 1,
            background:
              i === 108
                ? j < (t * 6 + 29) % (rows * n)
                  ? col[j % 13 === 0 ? 0 : 3]
                  : line
                : col[(i === 167 ? j : Math.floor((j / (rows * n)) * 5)) % 6],
            opacity: i === 91 ? 0.94 : i === 108 ? 0.47 : 0.15 + 0.85 * rnd(j),
          }}
        />
      ))}
    </Grid>
  );
}
function Strip({ i = 60 }) {
  return (
    <R c="strip" s={{ height: i === 60 ? 24 : 11, gap: 1 }}>
      {series(69, (j) => (
        <i
          key={j}
          title={
            i === 34
              ? "Run " + (j + 1) + (rnd(j) > 0.92 ? " · Failed" : " · Passed")
              : "Step " + (j + 1)
          }
          style={{
            height: "100%",
            flex: 1,
            background:
              i === 34
                ? rnd(j) > 0.92
                  ? "#ff7257"
                  : line
                : col[j < 33 ? 0 : j < 45 ? 1 : j < 63 ? 2 : 4],
          }}
        />
      ))}
    </R>
  );
}
function Measurement({ i }) {
  const [v, S] = state(0),
    [open, O] = state(false),
    [n, N] = state(45),
    t = useClock(open ? 0 : 2000);
  const head = (title, opts = "Day|Week|Month") => (
    <Head a={title}>
      <Tabs labels={opts} v={v} set={S} />
    </Head>
  );
  const foot = (names = "Claude|GPT|Gemini|Other") =>
    map(names, (s, j) => (
      <R key={s} c="click" onClick={() => S(j % 3)}>
        <i
          style={{ background: col[j], width: 7, height: 7, borderRadius: 3 }}
        />
        {s}
        {space}
        <b>{(v + 1) * (49 - j * 9)}K</b>
        <small>{[46, 29, 15, 10][j]}%</small>
      </R>
    ));
  if (i === 34)
    return (
      <Box>
        <Head a="All agents healthy" icon={<G n={28} />}>
          <b>99.83%</b>
        </Head>
        {agents.slice(1, open ? 7 : 5).map((s, j) => (
          <V key={s} s={{ gap: 6 }}>
            <Head a={s} icon={<Bot n={j} z={18} />}>
              <small>
                {j + 1}.2 s　　 99.{j}%
              </small>
            </Head>
            <div style={{ transform: j % 2 ? "scaleX(-1)" : "" }}>
              <Strip i={34} />
            </div>
          </V>
        ))}
        <B c="flat" act={() => O(!open)}>
          Last 24 hours　⌄
        </B>
      </Box>
    );
  if (i === 36)
    return (
      <Box>
        <Head
          a="Refunds are failing"
          icon={<span style={{ color: "#f44" }}>▲</span>}
        >
          <b>38%</b>
        </Head>
        <R>
          <Bot />
          Support agent<Tag n={3}>Ongoing</Tag>
          {space}
          <small>12 min</small>
        </R>
        <svg viewBox="0 0 400 150" onClick={() => O(!open)}>
          <path d="M0 135H190V4" stroke={line} fill="none" />
          <path
            d="M190 135L204 92L230 62L246 66L265 45L290 50L305 38L329 43L361 31L387 42V135Z"
            fill="#ff545419"
          />
          <path
            d="M190 135L204 92L230 62L246 66L265 45L290 50L305 38L329 43L361 31L387 42"
            stroke="#fa5c55"
            strokeWidth="3"
            fill="none"
          />
          <text x="106" y="17" fill={muted}>
            Prompt v16
          </text>
        </svg>
        <B act={() => O(!open)}>
          {open ? "Restore v15" : "Prompt v16 went live"}
        </B>
      </Box>
    );
  if (i === 50)
    return (
      <Box>
        {head("While you were away", "Today|Yesterday")}
        <div style={{ filter: "grayscale(.94)" }}>
          <Plot h={95} seed={v} />
        </div>
        <Grid n={3}>
          {map("Needs you|In progress|Completed", (s, j) => (
            <V key={s} c="soft">
              <b>{s}</b>
              {series(2 + (j % 2), (k) => (
                <Box
                  key={k}
                  c="click"
                  onClick={() => N(n === j * 2 + k ? -1 : j * 2 + k)}
                  s={{ padding: 10 }}
                >
                  {n === j * 2 + k && (
                    <small className="appear">Review · {jobs[j * 2 + k]}</small>
                  )}
                  <Head
                    a={jobs[j * 2 + k]}
                    icon={<Bot n={j} />}
                    b={agents[k + j]}
                  />
                </Box>
              ))}
            </V>
          ))}
        </Grid>
      </Box>
    );
  if (i === 60)
    return (
      <V>
        <Head a="Support agent this week" icon={<Bot />}>
          <B act={() => O(!open)}>Open →</B>
        </Head>
        <Box>
          <Head a={<span className="h">45h 00m</span>}>
            <small>Working　 Tool calls　 Waiting　 Idle</small>
          </Head>
          <Strip />
          <Grid n={4}>
            {map("24h 20m|9h 45m|8h 12m|2h 43m", (s, j) => (
              <V
                key={s}
                s={{ borderLeft: "2px solid " + col[j], paddingLeft: 8 }}
              >
                <b>{s}</b>
                <small>{["Work", "Tools", "Wait", "Idle"][j]}</small>
              </V>
            ))}
          </Grid>
          {open && <DeskList rows={3} kind={223} />}
        </Box>
      </V>
    );
  if (i === 70)
    return (
      <Box>
        {head("Belief trail", "Evidence|Sources")}
        <V s={{ borderLeft: hair, paddingLeft: 20 }}>
          {series(6, (j) => (
            <R key={j} c="click" onClick={() => S(j % 2)} s={{ height: 40 }}>
              {j <= t % 7 ? (
                <>
                  <small>{j + 1}m</small>
                  <Brand n={j} />
                  <span className="soft" style={{ padding: 6, fontSize: 12 }}>
                    {v ? appNames[j] : jobs[j]}
                  </span>
                  {space}
                  <b style={{ color: col[j % 2 ? 2 : 0] }}>
                    {j % 2 ? "−" : "+"}
                    {j + 2}
                  </b>
                </>
              ) : (
                <div
                  style={{
                    width: 30 + 50 * rnd(j) + "%",
                    height: 6,
                    background: line,
                  }}
                />
              )}
            </R>
          ))}
        </V>
      </Box>
    );
  if (i === 73 || i === 132)
    return (
      <Box>
        {i === 73 ? (
          <>
            <Head a="Sprint 24">
              <small>232 tasks</small>
            </Head>
            <Grid n={3}>
              {map("Measure|Slice|Segment", (s, j) => (
                <V key={s}>
                  <small>{s}</small>
                  <select onChange={(e) => S(+e.target.value)}>
                    <option value="0">
                      {["Task count", "Status", "Priority"][j]}
                    </option>
                    <option value="1">Owner</option>
                  </select>
                </V>
              ))}
            </Grid>
          </>
        ) : (
          head("This week　8.74M", "Tokens|Cost|Requests")
        )}
        <R
          s={{
            height: 224,
            alignItems: "end",
            justifyContent: "space-around",
            background:
              "linear-gradient(" + line + " 1px,transparent 1px) 0 0/100% 45px",
          }}
        >
          {series(i === 73 ? 6 : 4, (j) => (
            <V key={j} c="center" s={{ gap: 2 }}>
              <small>{(1 + rnd(j) * 4).toFixed(2)}M</small>
              {series(3, (k) => (
                <div
                  key={k}
                  style={{
                    width: i === 73 ? 18 : 72,
                    height:
                      (((i === 73
                        ? [43, 64, 73, 24, 150, 7][j]
                        : [150, 97, 68, 33][j]) *
                        (k + 1)) /
                        6) *
                      (1 - v * 0.14),
                    background:
                      i === 73
                        ? ["#dadcde", "#298aff", "#ffbf34"][k]
                        : ["#ef4639", "#ffb619", "#4fc684", "#1888fc"][j],
                    opacity: i === 73 ? 1 : 0.36 + k * 0.32,
                  }}
                />
              ))}
              <small>
                {i === 73
                  ? agents[j]
                  : ["Anthropic", "OpenAI", "Google", "xAI"][j]}
              </small>
            </V>
          ))}
        </R>
      </Box>
    );
  if (i === 84 || i === 172 || i === 142)
    return (
      <Box>
        {head(
          i === 84
            ? "Revenue by channel"
            : i === 142
              ? "Reasoning"
              : "Plan usage",
          i === 142 ? "Time|Calls" : "7d|30d|90d",
        )}
        <b className="h">
          {i === 84
            ? "$57,600"
            : i === 142
              ? (t % 12) + 3 + ".7s"
              : "7,420 credits"}
        </b>
        <Strip i={0} />
        {i === 142 && (
          <Grid>
            {map("Search|Analyze|Code|Test", (s, j) => (
              <Head a={s} key={s} icon={<Bot n={j} />}>
                <small>{j + 1}.2 s</small>
              </Head>
            ))}
          </Grid>
        )}
        {foot(
          i === 84
            ? "Organic search|Direct|Social|Referrals"
            : "Claude|GPT|Gemini|Other",
        )}
        {i === 172 && (
          <>
            <MiniBars color={muted} h={48} />
            <Grid n={3}>
              {map("Tools|Storage|Requests", (s, j) => (
                <V key={j}>
                  <small>{s}</small>
                  <Bar v={72 - j * 15} n={j} />
                </V>
              ))}
            </Grid>
            <B dark>Upgrade</B>
          </>
        )}
        <small>{i === 142 ? "Searched 24 sources" : "Updated just now"}</small>
      </Box>
    );
  if (i === 89 || i === 143)
    return (
      <V>
        {head(i === 143 ? "Repo map" : "Context", "All|Agent|Tools")}
        <Grid
          n={i === 143 ? 7 : 5}
          s={{
            gap: 3,
            gridAutoFlow: "dense",
            gridAutoRows: i === 143 ? 59 : 54,
          }}
        >
          {series(i === 143 ? 23 : 10, (j) => (
            <V
              c="click"
              key={j}
              onClick={() => N(j)}
              s={{
                gridRow: "span " + (j % 4 === 1 ? 3 : j % 3 ? 1 : 2),
                gridColumn: "span " + (j % 6 ? 1 : 2),
                padding: 8,
                borderRadius: 4,
                background: i === 143 && j % 3 ? line : col[(j + v) % 6] + "27",
                outline: n === j ? "1px solid " + col[0] : "",
              }}
            >
              <small>
                {i === 143
                  ? ["src", "lib", "tests", "pages", "api", "styles", "docs"][
                      j % 7
                    ]
                  : split(
                      "System|Project|Tools|Chat|Data|Files|History|Other|Notes|Free",
                    )[j]}
                　{j + 2}K
              </small>
            </V>
          ))}
        </Grid>
      </V>
    );
  if (i === 91)
    return (
      <Box>
        <Head a="Context window">
          <Tag n={2}>200K</Tag>
        </Head>
        <b className="big">{88 + (t % 19)}.0K</b>
        <Cells i={91} rows={5} n={49} />
        {foot("System prompt|Tools|Files|Conversation")}
        <B act={() => O(!open)}>Show other</B>
        {open && <Bar v={33} />}
      </Box>
    );
  if (i === 103)
    return (
      <Box>
        <Head a="PricingPage.tsx">
          <Tag n={1}>+348</Tag>
          <Tag n={3}>−72</Tag>
        </Head>
        <svg viewBox="0 0 580 190">
          {[0, 1].map((j) => (
            <polyline
              key={j}
              fill="none"
              stroke={j ? "#fa928b" : "#28cb98"}
              strokeWidth="2"
              points={series(20, (k) => [
                k * 30,
                175 - (k * 5 + rnd(k) * 11) * (j ? 0.35 : 1.4),
              ]).join(" ")}
            />
          ))}
        </svg>
        {[
          "components/pricing.tsx",
          "components/button.ts",
          "theme.css",
          "index.ts",
        ].map((s, j) => (
          <R key={s}>
            <G n={14} />
            <span style={{ width: 185 }}>{s}</span>
            <div className="grow">
              <Bar v={30 + rnd(j) * 50} n={j === 2 ? 6 : 3} />
            </div>
            <small>+{j * 23}</small>
          </R>
        ))}
      </Box>
    );
  if (i === 105)
    return (
      <Box>
        <Head
          a="Signup button copy"
          b="Running　 Day 4 of 14"
          icon={<G n={8} />}
        />
        <Tabs labels="Conversion|Revenue|Bounce" v={v} set={S} />
        {map("Start free trial|Try for free|Get started", (s, j) => (
          <V key={j} c="click" onClick={() => N(j)}>
            <Head a={s}>
              <b>{(3.84 + rnd(j + v)).toFixed(2)}%</b>
              <Tag n={j === 1 ? 1 : 3} />
            </Head>
            {(j === n || j === 2) && <Bar v={77} />}
          </V>
        ))}
        <small>Pick a winner</small>
      </Box>
    );
  if (i === 108 || i === 167)
    return (
      <V>
        {head(
          i === 167
            ? "Research agent activity"
            : "Fan out　 ·　 Classify comments",
          "Day|Week",
        )}
        <Box>
          {i === 167 ? (
            <Grid s={{ gridTemplateColumns: "28% 1fr" }}>
              <V>
                <small>Tool calls</small>
                <b className="h">{1842 + v * 210} calls</b>
              </V>
              <Cells i={167} rows={5} n={15} />
            </Grid>
          ) : (
            <>
              <Cells i={108} n={48} rows={6} />
              <small>✓ Done　　 ● Running　　 ○ Waiting</small>
            </>
          )}
        </Box>
      </V>
    );
  if (i === 111)
    return (
      <Box>
        {head("Guardrails", "1h|24h")}
        {map(
          "Requests|Input checks|PII redaction|Tool call allowed|Output check|Delivered",
          (s, j) => (
            <R key={s} onClick={() => N(j)} c="click">
              <Brand n={j} z={16} />
              <b style={{ width: 150 }}>{s}</b>
              <div className="grow" style={{ paddingInline: 7 * j }}>
                <Bar v={100 - 3 * j} h={17} n={j === 3 ? 4 : 0} />
              </div>
              {14234 - j * 243}
            </R>
          ),
        )}
        <V c="soft">
          <b>{n < 6 ? agents[n] : "Tool call allowed"}</b>
          <small>5 requests flagged for manual review</small>
          <B>Allow once</B>
        </V>
      </Box>
    );
  if (i === 121)
    return (
      <V>
        <Head a="Support agent latency" icon={<Bot />}>
          <B act={() => O(!open)}>Open →</B>
        </Head>
        <Box>
          <Grid s={{ gridTemplateColumns: "30% 1fr" }}>
            <V>
              <small>Range</small>
              <b className="h">0.6 – 1.7s</b>
              <small>Median response</small>
            </V>
            <R s={{ height: 132, alignItems: "center", gap: 9 }}>
              {series(15, (j) => (
                <i
                  key={j}
                  style={{
                    flex: 1,
                    height: 36 + rnd(j) * 48,
                    translate:
                      "0 " + Math.round(Math.cos(j * 0.54) * 18) + "px",
                    background: "#92d9ff88",
                    borderTop: j > 4 && j < 9 ? "19px solid #ff6868" : "none",
                    borderRadius: 6,
                  }}
                />
              ))}
            </R>
          </Grid>
          {open && <Rails i={115} rows={3} />}
        </Box>
      </V>
    );
  if (i === 141)
    return (
      <Box>
        <Head a="Rate limit">
          <Tag n={3}>Over limit</Tag>
          <B act={() => N(n > 45 ? 25 : 80)}>Spread out</B>
        </Head>
        <svg viewBox="0 0 690 190">
          <path d="M0 50H690" stroke="#ff9999" strokeDasharray="5 4" />
          <path
            d={
              "M0 167H120L156 97Q180 165 285 164L310 " +
              n +
              "Q350 166 550 166H690"
            }
            stroke={col[1]}
            strokeWidth="3"
            fill="#b487ff22"
          />
        </svg>
        <Rails i={i} rows={4} h={31} />
      </Box>
    );
  if (i === 157)
    return (
      <Grid>
        {map("Spend|Tokens|Avg. latency|Error rate", (s, j) => (
          <Box key={s} onClick={() => S(j)} c="click">
            <b>{s}</b>
            <Head
              a={
                <span className="h">
                  {["$2.7k", "257.7M", "1.18s", "0.35%"][j]}
                </span>
              }
            >
              <Tag n={j === 3 ? 3 : 1} />
            </Head>
            {j === 1 ? (
              <MiniBars h={56} n={7} />
            ) : (
              <Trends h={60} n={1} seed={v + j} />
            )}
          </Box>
        ))}
      </Grid>
    );
  if (i === 154)
    return (
      <Box>
        <Head a="Self-review　 Launch email">
          <small>Round {(t % 4) + 1} / 4</small>
        </Head>
        <Grid s={{ gridTemplateColumns: "34% 1fr" }}>
          <div
            className="xring"
            style={{
              background:
                "conic-gradient(#788dff " +
                (58 + (t % 4) * 10) +
                "%,#ecefff 0)",
            }}
          >
            <b>{58 + (t % 4) * 10}</b>
          </div>
          <V>
            <Tabs labels="Writer|Critic" v={v} set={S} />
            <p className="soft">
              {v
                ? "Make the opening shorter and include one benefit."
                : "Ready to meet your new workspace? Start a project with your team today."}
            </p>
            <Bar v={55 + (t % 4) * 10} />
          </V>
        </Grid>
      </Box>
    );
  if (i === 163 || i === 126)
    return (
      <Box>
        <Head a={i === 163 ? "Research agent tokens" : "API calls"}>
          <small>Last 30 days</small>
        </Head>
        <b className="h">{i === 163 ? "167K / day" : "$52.41"}</b>
        <R
          s={{
            height: i === 163 ? 101 : 165,
            alignItems: "end",
            gap: i === 163 ? 12 : 8,
            borderTop: i === 163 ? "2px dashed #ff6699" : "none",
          }}
        >
          {series(26, (j) => (
            <div
              key={j}
              onClick={() => N(j)}
              className="grow click"
              style={{
                height: 23 + 70 * rnd(j) + "%",
                opacity: j === n ? 1 : 0.64,
                background:
                  i === 163
                    ? col[[3, 3, 4, 0][j % 4]]
                    : "linear-gradient(" +
                      (j < 6 ? "#7fc2ff" : "#bfaff8") +
                      ",#e9e9ff55)",
              }}
            />
          ))}
        </R>
        <small>
          {n < 26
            ? "Selected day " + (n + 1)
            : "Jan 1　　　　　　　　　　　 Jan 14　　　　　　　　　　 Jan 26"}
        </small>
      </Box>
    );
  if (i === 165)
    return (
      <Box>
        {head("Agent token forecast", "Baseline|Scenario")}
        <svg viewBox="0 0 580 283">
          <path
            d="M8 252Q205 247 280 149T560 47L560 112Q394 107 280 149"
            fill="#c490ff25"
          />
          <path
            d={"M8 252Q205 247 280 149T560 " + (v ? 28 : 79)}
            stroke="#9782f5"
            fill="none"
            strokeWidth="2"
          />
          {series(3, (j) => (
            <path
              key={j}
              d={"M" + (91 + j * 108) + " 18V266"}
              stroke={col[j]}
              opacity=".48"
            />
          ))}
        </svg>
        <Numbers
          labels="Total tokens|Forecast|Growth"
          values="7.9M|9.8M|+80%"
        />
      </Box>
    );
  if (i === 168)
    return (
      <Box>
        {head("Tool call latency", "1h|1d|7d")}
        <b className="h">573 ms</b>
        <svg
          viewBox="0 0 600 194"
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            N(((e.clientX - r.left) / r.width) * 545);
          }}
        >
          {series(450, (j) => (
            <path
              key={j}
              d={
                "M" +
                j * 1.33 +
                " " +
                (21 + rnd(j + v) * 98) +
                "v" +
                (6 + rnd(j + 2) * 55)
              }
              stroke={
                j * 1.33 > n && j * 1.33 < n + 55 ? "#ce157f" : "#ff99bb85"
              }
            />
          ))}
          <rect
            x={n}
            y="10"
            width="55"
            height="174"
            fill="#3b99fe22"
            stroke={col[0]}
          />
        </svg>
        <Numbers labels="Calls|P50|P95" values="241|262ms|1.4s" />
      </Box>
    );
  return (
    <V>
      <Box>
        {head(
          i === 120 ? "Revenue by channel" : "AI spend",
          i === 120 ? "7d|30d|90d" : "Line|Area|Bar",
        )}
        <span className="big">{i === 120 ? "$96.4K" : "$2.7k"}</span>
        {i === 120 ? (
          <Trends n={4} h={190} seed={v} />
        ) : v === 2 ? (
          <MiniBars h={187} />
        ) : v === 1 ? (
          <Plot h={187} />
        ) : (
          <Trends n={1} h={187} />
        )}
      </Box>
      {i === 171 && (
        <Grid n={3}>
          {map("Tokens|Requests|Cost per 1m tokens", (s, j) => (
            <Box key={s}>
              <small>{s}</small>
              <b>{["257.7M", "144.8K", "$18.60"][j]}</b>
              <Trends n={1} h={61} seed={j} />
            </Box>
          ))}
        </Grid>
      )}
    </V>
  );
}

function MemoryMap() {
  const facts = [
    [
      "Prefers short answers",
      "You asked for it twice",
      "Chat · Feedback",
      "Preference",
      "Chat",
      "Sep 5",
      63,
    ],
    [
      "Product designer at Lumen",
      "From your profile",
      "maya-cv.pdf",
      "About you",
      "PDF",
      "Sep 2",
      41,
    ],
    [
      "Redesign ships Dec 4",
      "From the kickoff notes",
      "kickoff-notes.docx",
      "Project",
      "Word · via Notion",
      "Oct 6",
      17,
    ],
    [
      "Q4 design budget €48k",
      "From the budget sheet",
      "budget-q4.xlsx",
      "Project",
      "Excel",
      "Oct 28",
      5,
    ],
    [
      "Likes dark mockups",
      "Picked in the last three drafts",
      "redesign-drafts.fig",
      "Preference",
      "Figma · via Figma",
      "Nov 15",
      0,
    ],
    [
      "Redesign ships Dec 11",
      "Lea moved it in today's standup",
      "standup-nov-14.md",
      "Project",
      "Markdown · via Notion",
      "Nov 15",
      0,
    ],
  ];
  const apps = [
    [
      "GitHub",
      "Read & write",
      "lumen/web",
      "Opened PR #482",
      "42m ago",
      318,
      1,
    ],
    [
      "Linear",
      "Read",
      "Redesign",
      "Listed the redesign issues",
      "3h ago",
      96,
      2,
    ],
    [
      "Notion",
      "Read",
      "Design wiki",
      "Read the standup notes",
      "1d ago",
      71,
      3,
    ],
    [
      "Figma",
      "Read",
      "Lumen files",
      "Looked at the latest drafts",
      "5h ago",
      44,
      5,
    ],
    ["Vercel", "Deploy", "Previews", "Deployed a preview", "2d ago", 23, 13],
    ["Slack", "Read", "#redesign", "Just connected", "", 0, 27],
    ["Gmail", "Read", "Inbox", "Just connected", "", 0, 4],
    ["Google Drive", "Read", "Lumen", "Just connected", "", 0, 14],
  ];
  const [extra, append] = state([]),
    [tools, connect] = state([0, 1, 2, 3, 4]),
    [gone, forget] = state([]),
    [off, setOff] = state([]);
  const [left, setLeft] = state(null),
    [right, setRight] = state(null),
    [opened, open] = state(""),
    [adding, expand] = state(false);
  const [job, work] = state(-1),
    [note, announce] = state(""),
    [over, hover] = state(""),
    [learning, learn] = state(false),
    [drop, drag] = state(false);
  const [showNew, show] = state([]),
    [run, cycle] = state(0);
  const origin = useRef({}),
    popup = useRef(null),
    picker = useRef(null),
    root = useRef(null),
    deadline = useRef(0),
    live = useRef(""),
    serial = useRef(0),
    waiter = useRef(0);
  live.current = opened;
  const busy = (duration = 1200) => {
    learn(true);
    clearTimeout(waiter.current);
    waiter.current = window.setTimeout(() => learn(false), duration);
  };
  useEffect(() => {
    const tick = (at, fn) => window.setTimeout(fn, at - (run ? 0 : 640));
    const start = (j) => {
      work(j);
      announce("Assistant is using " + apps[j][0]);
    };
    const save = (j) => {
      append((a) => [...a, { id: "m" + j, data: facts[j] }]);
      announce("Assistant learned: " + facts[j][0]);
      busy(1300);
    };
    const timers = [
      tick(900, () => start(1)),
      tick(2980, () => work(-1)),
      tick(3610, () => start(3)),
      tick(4660, () => save(4)),
      tick(5550, () => work(-1)),
      tick(7200, () => start(2)),
      tick(8260, () => save(5)),
      tick(9150, () => work(-1)),
      tick(11400, () => start(0)),
      tick(14150, () => work(-1)),
      tick(17900, () => {
        if (
          live.current ||
          root.current?.contains(document.activeElement) ||
          root.current?.querySelector("button:hover")
        )
          return;
        append([]);
        forget([]);
        setOff([]);
        connect([0, 1, 2, 3, 4]);
        setLeft(null);
        setRight(null);
        announce("");
        cycle((v) => v + 1);
      }),
    ];
    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(waiter.current);
    };
  }, [run]);
  useLayoutEffect(() => {
    const ids = extra
      .map((x) => x.id)
      .concat(tools.slice(5).map((j) => "a" + j));
    if (!ids.length) {
      show([]);
      return;
    }
    const id = requestAnimationFrame(() => {
      deadline.current = requestAnimationFrame(() => show(ids));
    });
    return () => {
      cancelAnimationFrame(id);
      cancelAnimationFrame(deadline.current);
    };
  }, [extra, tools]);
  const memories = [
    ...facts.slice(0, 4).map((data, j) => ({ id: "m" + j, data })),
    ...extra,
  ].filter((x) => !gone.includes(x.id));
  const keys = memories.map((x) => x.id),
    appsKeys = tools.map((n) => "a" + n);
  const stale = keys.includes("m5") ? "m2" : "";
  const count = keys.length - Number(keys.includes("m2") && !!stale);
  const grid = (items, group) =>
    items.length > 6 ? [...items.slice(0, 5), group] : items;
  const side = grid(keys, "lm"),
    other = grid(appsKeys, "ra");
  const all = [
    "main",
    ...side.filter((x) => x !== "lm"),
    ...other.filter((x) => x !== "ra"),
    ...["lm", "ra"].filter((x) => side.includes(x) || other.includes(x)),
  ];
  const isMem = (k) => k.startsWith("m") || k === "lm";
  const isGroup = (k) => k === "lm" || k === "ra";
  const hidden = (k) => (isMem(k) ? keys.slice(5) : appsKeys.slice(5));
  const data = (k) =>
    isMem(k)
      ? memories.find((x) => x.id === k)?.data
      : apps[Number(k.slice(1))];
  const y = [285, 387, 189, 483, 81, 591];
  function slot(k) {
    if (k === "main") return 0;
    if (isGroup(k)) return 5;
    if (/^m[0-3]$/.test(k)) return Number(k[1]);
    if (isMem(k)) return Math.min(5, 4 + extra.findIndex((x) => x.id === k));
    return Math.min(5, appsKeys.indexOf(k));
  }
  const sorted = (list) => [...list].sort((a, b) => y[slot(a)] - y[slot(b)]);
  const l = sorted(side),
    r = sorted(other);
  const first = l.includes(left) ? left : l[0],
    last = r.includes(right) ? right : r[0];
  const coord = (k) => {
    if (k === "main") return [335, 323];
    const j = slot(k),
      x = [73, 73, 106, 106, 206, 206][j];
    return [isMem(k) ? x : 686 - x, y[j]];
  };
  const group = (k) => (isMem(k) ? "lm" : "ra");
  const id = opened && !all.includes(opened) ? group(opened) : opened;
  const setCurrent = (k) => {
    if (k !== "main") (isMem(k) ? setLeft : setRight)(k);
  };
  function focus(k) {
    origin.current[k]?.focus({ preventScroll: true });
  }
  function dismiss(back = false) {
    open("");
    expand(false);
    drag(false);
    if (back && opened === id) focus(id);
  }
  useLayoutEffect(() => {
    if (adding) {
      popup.current?.focus({ preventScroll: true });
      popup.current?.animate(
        [
          { transform: "scale(.55,.15)", opacity: 0.6 },
          { transform: "scale(1)", opacity: 1 },
        ],
        { duration: 300, easing: "cubic-bezier(.32,.72,.24,1)" },
      );
    }
  }, [adding]);
  useEffect(() => {
    if (!opened) return;
    const outside = (e) => {
      if (
        !popup.current?.contains(e.target) &&
        !origin.current[id]?.contains(e.target)
      )
        dismiss();
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [opened, id]);
  const activate = (k) => {
    setCurrent(k);
    expand(false);
    open(k === opened ? "" : k);
  };
  function navigate(e, k) {
    if (e.key === "Escape") return;
    const a = isMem(k) ? l : r,
      j = a.indexOf(k);
    const next =
      k === "main"
        ? { ArrowLeft: first, ArrowRight: last }[e.key]
        : {
            ArrowLeft: isMem(k) ? null : "main",
            ArrowRight: isMem(k) ? "main" : null,
            ArrowDown: a[j + 1] || k,
            ArrowUp: a[j - 1] || k,
            Home: a[0],
            End: a.at(-1),
          }[e.key];
    if (!next) return;
    e.preventDefault();
    setCurrent(next);
    focus(next);
  }
  const active = off.includes("a" + job) ? -1 : job;
  const hot = (k) =>
    !off.includes(k) &&
    (k === "a" + active ||
      (job === 1 && k === "m0") ||
      (job === 0 && (k === "m3" || k === "m5")));
  const recalled = keys.filter(hot).length;
  const status =
    active >= 0
      ? "Using " + apps[active][0]
      : recalled
        ? "Recalling " + recalled + " memor" + (recalled === 1 ? "y" : "ies")
        : learning
          ? "Learning…"
          : "Personal assistant";
  const badge = (k) => (off.includes(k) ? "Off" : hot(k) ? "In use" : "");
  const label = (k) => {
    if (k === "main")
      return (
        "Assistant, Personal assistant – " +
        (status === "Personal assistant" ? count + " memories" : status) +
        ". Add files or tools"
      );
    if (isGroup(k))
      return hidden(k).length + " more " + (isMem(k) ? "memories" : "tools");
    const d = data(k);
    return (
      d[0] +
      (isMem(k) ? ", from " + d[2] : ", " + d[1] + ", " + d[2]) +
      (k === stale ? ", outdated" : "") +
      (off.includes(k)
        ? ", switched off"
        : hot(k)
          ? isMem(k)
            ? ", recalled now"
            : ", in use"
          : "")
    );
  };
  const props = (k) => ({
    ref: (n) => {
      origin.current[k] = n;
    },
    "aria-expanded": opened === k,
    "aria-label": label(k),
    tabIndex: k === "main" || k === first || k === last ? 0 : -1,
    onClick: () => activate(k),
    onKeyDown: (e) => navigate(e, k),
    onPointerEnter: () => hover(k),
    onPointerLeave: () => hover(""),
  });
  const icon = (n, z = 14) => (
    <i
      className={"mmIcon mmIcon" + n}
      style={{ width: z, height: z }}
      aria-hidden="true"
    >
      {n === 27 ? <i /> : <Brand n={n} z={z} />}
    </i>
  );
  const doc = (k, z = 14) => {
    const type = data(k)[4].split(" ")[0];
    return type === "Figma" ? (
      icon(5, z)
    ) : (
      <i
        aria-hidden="true"
        className={"mmDoc mm" + type}
        style={{ width: z, height: z, fontSize: z * 0.58 }}
      />
    );
  };
  const addFiles = (files) => {
    if (!files?.length) return;
    const now = new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    const items = Array.from(files).map((file) => {
      const ext = file.name.split(".").at(-1).toLowerCase();
      const format =
        {
          md: "Markdown",
          pdf: "PDF",
          txt: "Word",
          docx: "Word",
          xlsx: "Excel",
          csv: "Google Sheets",
          fig: "Figma",
          png: "Image",
          jpg: "Image",
        }[ext] || "File";
      return {
        id: "mf" + serial.current++,
        data: [
          file.name.replace(/\.[^.]+$/, "") || file.name,
          "You added it just now",
          file.name,
          "File",
          format,
          now,
          0,
        ],
      };
    });
    append((v) => [...v, ...items]);
    announce("Assistant learned: " + items.at(-1).data[0]);
    busy();
    dismiss();
  };
  const doors = [5, 6, 7].filter((x) => !tools.includes(x));
  const addTool = (j) => {
    connect((v) => [...v, j]);
    announce("Assistant can now reach " + apps[j][0]);
    busy();
    dismiss();
  };
  const links = (k) =>
    (k === "a2" || k === "m3"
      ? ["m2", "m5"]
      : k === "a3"
        ? ["m4"]
        : k === "m2" || k === "m5"
          ? ["m3"]
          : []
    ).filter((x) => keys.includes(x));
  const old =
    opened === "m5" && keys.includes("m2")
      ? "m2"
      : opened === "m2" && stale
        ? "m5"
        : "";
  const list = links(opened);
  const d = data(opened),
    memory = isMem(opened),
    more = isGroup(opened),
    hub = opened === "main";
  const [x, top] = coord(id || "main");
  const w = hub ? (adding ? 264 : 60) : 272;
  const h = hub
    ? adding
      ? 81 + (doors.length ? 28 + 46 * doors.length : 0)
      : 28
    : more
      ? 49 + 46 * hidden(opened).length
      : (memory ? 226 : d?.[4] ? 140 : 107) +
        (list.length ? 26 + 22 * (list.length - 1) : 0) +
        (old ? 24 : 0);
  const px = hub ? 447 - w / 2 : Math.min(555, Math.max(67, x - 32));
  const py = hub ? 429 : top + 82;
  const title = hub
    ? "Add to Assistant"
    : more
      ? hidden(opened).length + " more"
      : d?.[0];
  const jump = (k) => (
    <button
      key={k}
      data-to={k}
      data-stale={k === stale}
      onClick={() => open(k)}
    >
      {data(k)[0]}
    </button>
  );
  const linked = list.length > 0 && (
    <div className="mmLinked">
      {memory ? "Linked to" : "Taught"}
      {list.map(jump)}
    </div>
  );
  const toggle = (
    <button
      role="switch"
      aria-checked={!off.includes(opened)}
      className="mmToggle"
      onClick={() =>
        setOff((a) =>
          a.includes(opened) ? a.filter((x) => x !== opened) : [...a, opened],
        )
      }
    >
      {memory ? "Use this memory" : "Allow access"}
      <i />
    </button>
  );
  const close = (
    <button
      className="mmClose"
      aria-label="Close"
      onClick={() => dismiss(true)}
    >
      <G n={17} z={12} />
    </button>
  );
  const row = (k, add = false) => {
    const a = data(k),
      text = isMem(k) ? a[2] : a[1] + " · " + a[2];
    return (
      <button
        className="mmRow"
        key={k}
        onClick={() => (add ? addTool(Number(k.slice(1))) : open(k))}
      >
        <i>{isMem(k) ? doc(k) : icon(a[6])}</i>
        <div>
          <b>{a[0]}</b>
          <span>{text}</span>
        </div>
        {add && <G n={3} z={14} />}
      </button>
    );
  };
  useLayoutEffect(() => {
    const paths = root.current.querySelectorAll("[data-pulse]");
    for (let el of paths) {
      if (el.dataset.started) continue;
      el.dataset.started = "1";
      el.animate(
        [
          { strokeDashoffset: -100, opacity: 0 },
          { opacity: 1, offset: 0.22 },
          { opacity: 1, offset: 0.8 },
          { strokeDashoffset: 16, opacity: 0 },
        ],
        { duration: +el.dataset.pulse, easing: "cubic-bezier(.45,0,.3,1)" },
      );
    }
  }, [job, extra, tools]);
  useEffect(() => {
    const dots = root.current.querySelector(".mmHub>div>i");
    let flash;
    const timer = setTimeout(
      () => {
        flash = dots.animate(
          [{ opacity: 1 }, { opacity: 0.52 }, { opacity: 1 }],
          { duration: 950, fill: "forwards" },
        );
      },
      run ? 1350 : 710,
    );
    return () => {
      clearTimeout(timer);
      flash?.cancel();
    };
  }, [run]);
  const wire = (k) => {
    const s = slot(k),
      mem = isMem(k),
      sx = mem ? 335 : 559;
    const v = [362, 384, 341, 405, 323, 423][s],
      u = s < 4 ? sx : mem ? 355 : 539;
    const path = [
      "M335 362H316Q308 362 308 354V330Q308 322 300 322H281",
      "M335 384H316Q308 384 308 392V416Q308 424 300 424H281",
      "M335 341H332Q325 341 325 334V233Q325 226 318 226H314",
      "M335 405H332Q325 405 325 412V513Q325 520 318 520H314",
      "M355 323V177Q355 169 347 169H318Q310 169 310 161V155",
      "M355 423V569Q355 577 347 577H318Q310 577 310 585V591",
    ][s];
    const dash = hot(k) || over === k;
    const ms = [
      520.754833984375, 520.754833984375, 587.954833984375, 587.954833984375,
      711.154833984375, 711.154833984375,
    ][s];
    return (
      <g key={k} opacity={off.includes(k) || k === stale ? 0.4 : 1}>
        <g transform={mem ? undefined : "translate(894 0) scale(-1 1)"}>
          <path
            d={path}
            fill="none"
            stroke={dash ? "#188dff" : "#91c4ff"}
            strokeWidth="1.5"
            className={dash ? "mmDashes" : ""}
          />
          {((hot(k) && !mem) || (s > 3 && k !== "a4")) && (
            <path
              d={path}
              fill="none"
              className="mmPulse"
              pathLength="100"
              data-pulse={
                s > 3 && mem
                  ? 1270.89140625
                  : active === 0
                    ? 520.7548461914063
                    : ms
              }
            />
          )}
        </g>
        <circle
          cx={u}
          cy={v}
          r="3"
          fill="white"
          stroke="#91c4ff"
          strokeWidth="1.5"
        />
      </g>
    );
  };
  return (
    <div
      className="mmDesk"
      ref={root}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          if (opened) dismiss(popup.current?.contains(e.target));
        }
      }}
    >
      <header>
        <b>What Assistant knows and can reach</b>
        <span>{count} memories</span>
        <span>{tools.length} tools</span>
      </header>
      <button className="mmHub" {...props("main")}>
        <div>
          <i />
          <div>
            <b>Assistant</b>
            <span data-busy={status !== "Personal assistant"}>{status}</span>
          </div>
        </div>
        <footer>
          {tools.slice(0, 5).map((j) => (
            <span key={j} data-hot={active === j}>
              {icon(apps[j][6], 12)}
            </span>
          ))}
          {tools.length > 5 && <span>+{tools.length - 5}</span>}
        </footer>
      </button>
      <svg width="894" height="730" className="mmLines" aria-hidden="true">
        {all.slice(1).map(wire)}
        {links(over || opened).map((k) => {
          const [a, b] = coord(over || opened),
            [c, f] = coord(k);
          return (
            <path
              key={k}
              className="mmRelation"
              d={
                "M" +
                a +
                " " +
                (b + 37) +
                "h-7q-7 0 -7 " +
                (f > b ? 7 : -7) +
                "V" +
                (f + 37) +
                "H" +
                c
              }
            />
          );
        })}
      </svg>
      {all.slice(1).map((k) => {
        const [left, top] = coord(k),
          d = data(k),
          dim = k === stale || off.includes(k);
        return (
          <button
            {...props(k)}
            key={k}
            className="mmCard"
            style={{ left, top }}
            data-hot={hot(k)}
            data-stale={k === stale}
            data-dim={dim}
            data-entering={
              slot(k) > 3 && !isGroup(k) && !showNew.includes(k) && k !== "a4"
            }
          >
            {isGroup(k) ? (
              <b>+{label(k)}</b>
            ) : isMem(k) ? (
              <>
                <b>{d[0]}</b>
                <span>{d[1]}</span>
                <div>
                  {doc(k)}
                  {d[2]}
                </div>
              </>
            ) : (
              <>
                <div>
                  {icon(d[6])}
                  <b>{d[0]}</b>
                  <small>{badge(k) || d[4]}</small>
                </div>
                <div>
                  {d[1]} · {d[2]}
                </div>
                <span>{d[3]}</span>
              </>
            )}
          </button>
        );
      })}
      {opened && (
        <section
          key={opened}
          role="dialog"
          tabIndex={-1}
          aria-label={title}
          ref={popup}
          className={
            "mmDialog " +
            (hub
              ? adding
                ? "mmAdding"
                : "mmSmall"
              : more
                ? "mmMore"
                : memory
                  ? "mmFact"
                  : "mmApp")
          }
          style={{ width: w, height: h, left: px, top: py }}
        >
          {(!hub || adding) && close}
          {hub ? (
            adding ? (
              <>
                <b>Add to Assistant</b>
                <div
                  className="mmDrop"
                  data-drag={drop}
                  onDragEnter={() => drag(true)}
                  onDragLeave={() => drag(false)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    addFiles(e.dataTransfer.files);
                  }}
                >
                  <G n={1} z={16} />
                  <b>Drop a file</b> or{" "}
                  <button onClick={() => picker.current?.click()}>
                    browse
                  </button>
                  <input
                    hidden
                    type="file"
                    multiple
                    ref={picker}
                    onChange={(e) => addFiles(e.target.files)}
                  />
                </div>
                {doors.length > 0 && (
                  <>
                    <div className="mmConnect">Connect a tool</div>
                    {doors.map((j) => row("a" + j, true))}
                  </>
                )}
              </>
            ) : (
              <button onClick={() => expand(true)}>
                <G n={3} z={13} />
                Add
              </button>
            )
          ) : more ? (
            <>
              <b>More {memory ? "memories" : "tools"}</b>
              {hidden(opened).map((k) => row(k))}
            </>
          ) : memory ? (
            <>
              <header>
                <small>{d[3]}</small>
                {off.includes(opened)
                  ? "Off"
                  : opened === stale
                    ? "Outdated"
                    : hot(opened)
                      ? "Recalled now"
                      : ""}
              </header>
              <b>{d[0]}</b>
              <div className="mmFile">
                {doc(opened, 20)}
                <div>
                  <b>{d[2]}</b>
                  <span>{d[4]}</span>
                </div>
              </div>
              <div className="mmReason">{d[1]}</div>
              {old && (
                <div className="mmOld">
                  {opened === "m2" ? "Replaced by" : "Replaces"}
                  {jump(old)}
                </div>
              )}
              {linked}
              {toggle}
              <footer>
                Learned {d[5]}
                <span>Used {d[6]}×</span>
                <button
                  onClick={() => {
                    forget((v) => [...v, opened]);
                    dismiss();
                  }}
                >
                  <i />
                  Forget
                </button>
              </footer>
            </>
          ) : (
            <>
              <header>
                <i>{icon(d[6])}</i>
                <b>{title}</b>
                {hot(opened) && "In use"}
              </header>
              <div className="mmScope">
                <small>{d[1]}</small>
                <small>{d[2]}</small>
              </div>
              {toggle}
              {linked}
              {d[4] && (
                <footer>
                  Used {d[4]}
                  <span>{d[5]} calls</span>
                </footer>
              )}
            </>
          )}
        </section>
      )}
      <span className="mmLive" aria-live="polite">
        {note}
      </span>
    </div>
  );
}

const supportFlow = [
  [
    "Reading the customer thread",
    "Read the customer thread",
    "Slack",
    -2,
    2000,
    "12 messages describe a duplicate charge on one order.",
    "#support › Maria Lopez",
  ],
  [
    "Looking up the refund policy",
    "Found the refund policy",
    "Notion",
    3,
    2100,
    "Duplicate charges qualify for a full refund without approval.",
    "Policies / Refunds",
  ],
  [
    "Checking the orders sheet",
    "Orders sheet was locked",
    "Google Drive",
    14,
    2250,
    "The sheet was in use when the lookup started.",
    "Orders 2026 › October",
  ],
  [
    "Checking the orders sheet",
    "Matched order #20931",
    "Google Drive",
    14,
    2050,
    "Order #20931 shows two charges of $129 one minute apart.",
    "Orders 2026 › October",
  ],
  [
    "Writing the reply",
    "Wrote the reply",
    "Edit",
    -1,
    2780,
    "Apologized and explained that the $129 refund should arrive in 3 to 5 days.",
    "",
  ],
  [
    "Closing SUP-4821",
    "Closed SUP-4821",
    "Linear",
    2,
    1320,
    "Closed the refund ticket after sending the reply.",
    "SUP-4821",
  ],
];

const releaseFlow = [
  [
    "Collecting the v3.2 issues",
    "Collected 14 issues",
    "Linear",
    2,
    1700,
    "14 completed issues in v3.2 cover 9 features and 5 fixes. Two remain for v3.3.",
    "cycle:v3.2 status:done",
  ],
  [
    "Comparing v3.1…main",
    "Compared 38 commits",
    "GitHub",
    1,
    2350,
    "Matched all 38 commits by 6 contributors since v3.1 to their corresponding issues.",
    "git log v3.1..main --oneline",
  ],
  [
    "Drafting the release notes",
    "Drafted the release notes",
    "Notion",
    3,
    2840,
    "The notes lead with two breaking changes and group the rest by area.",
    "Releases / v3.2",
  ],
  [
    "Building the preview",
    "Built the preview in 41s",
    "Terminal",
    -1,
    2650,
    "The build passed without warnings. All three high-traffic routes passed the preview checks.",
    "npm run build && npm run smoke",
  ],
  [
    "Publishing v3.2.0",
    "Published v3.2.0",
    "GitHub",
    1,
    1640,
    "Tagged the main branch and attached the notes to the published release.",
    "gh release create v3.2.0 --latest",
  ],
  [
    "Announcing in #releases",
    "Announced in #releases",
    "Slack",
    -2,
    1330,
    "Shared and pinned the highlights with a link to the full notes.",
    "#releases",
  ],
];
function ReleaseIcon({ n, steps: releaseSteps }) {
  const icon = releaseSteps[n]?.[3];
  return (
    <span className="rmIcon">
      {icon >= 0 ? (
        <Brand n={icon} z={12} />
      ) : icon === -2 ? (
        <i className="rmSlack" />
      ) : (
        <G n={22} z={12} />
      )}
    </span>
  );
}
function Monitor() {
  const [time, tick] = state(0),
    [pause, stop] = state(false),
    [fold, pack] = state(false),
    [cancel, abort] = state(false),
    [grant, allow] = state(null),
    [detail, show] = state(-1),
    [idle, rest] = state(false);
  const base = useRef(null),
    toggle = useRef(null),
    steps = useRef(null),
    opener = useRef(null),
    dismiss = useRef(null),
    returning = useRef(false);
  const [support, second] = state(false);
  const releaseSteps = support ? supportFlow : releaseFlow,
    model = support ? "GPT-5" : "Claude Opus 5.5";
  const checkAt = support ? 6350 : 9540,
    launch = grant ?? (support ? 10450 : 16160),
    finish = launch + (support ? 6150 : 2970);
  const ends = support
    ? [2000, 4100, checkAt, launch + 2050, launch + 4830, finish]
    : [1700, 4050, 6890, checkAt, launch + 1640, finish];
  const n = ends.filter((x) => time >= x).length;
  const failed = support && n === 3 && time < launch && !cancel,
    gate = !support && n === 4 && time < launch && !cancel,
    done = n === 6,
    active = !cancel && !done && !idle;
  const status = failed
    ? "Failed"
    : idle
      ? "Idle"
      : cancel
        ? "Cancelled"
        : done
          ? "Finished"
          : pause
            ? "Paused"
            : gate
              ? "Needs you"
              : "Running";
  const stamp = (t) =>
    Math.floor(t / 60000) +
    ":" +
    String(Math.floor(t / 1000) % 60).padStart(2, "0");
  const start = (j) => (j === (support ? 3 : 4) ? launch : j ? ends[j - 1] : 0);
  const cost = support
    ? (
        (Math.min(time, checkAt) + Math.max(0, time - launch)) *
        0.00000362
      ).toFixed(3)
    : (
        Math.min(time, checkAt) * 0.00000585 +
        Math.max(0, Math.min(time, launch) - checkAt) * 0.00000077 +
        Math.max(0, time - launch) * 0.0000058
      ).toFixed(3);
  const current = failed
    ? "The orders sheet is locked"
    : idle
      ? "No task yet"
      : cancel
        ? "Cancelled after " + Math.floor(time / 1000) + "s"
        : done
          ? "Finished in " + Math.floor(time / 1000) + "s"
          : gate
            ? "Ready to ship"
            : releaseSteps[n][0];
  const declined = !support && cancel && n === 4 && time < launch;
  const count = idle ? 0 : cancel && !declined ? n + 1 : n;
  const total = cancel && !declined ? count : support && time < launch ? 5 : 6;
  const title = (j) => releaseSteps[j][j < n ? 1 : 0],
    took = (j) => Math.max(0, Math.min(time, ends[j]) - start(j));
  const seconds = (ms) => (ms / 1000).toFixed(1) + "s";
  const indices = Array.from({ length: count }, (_, k) => count - 1 - k);
  const tool = detail >= 0 && releaseSteps[detail];
  function reset() {
    second((v) => !v);
    rest(false);
    abort(false);
    stop(false);
    show(-1);
    allow(null);
    tick(0);
  }
  useEffect(() => {
    if (pause || !active) return;
    let last = performance.now();
    let timer;
    const update = (now) => {
      const delta = now - last;
      last = now;
      tick((t) => Math.min(finish, t + Math.max(0, delta)));
      timer = requestAnimationFrame(update);
    };
    timer = requestAnimationFrame(update);
    return () => cancelAnimationFrame(timer);
  }, [pause, active, finish]);
  useEffect(() => {
    if (active) return;
    const timer = setTimeout(
      () => {
        if (idle) reset();
        else {
          rest(true);
          show(-1);
          abort(false);
          tick(0);
          allow(null);
        }
      },
      idle ? 2430 : cancel ? 4460 : 5360,
    );
    return () => clearTimeout(timer);
  }, [active, idle, cancel]);
  useLayoutEffect(() => {
    if (returning.current) {
      toggle.current?.focus({ preventScroll: true });
      returning.current = false;
    }
  }, [fold]);
  useLayoutEffect(() => {
    if (detail >= 0) dismiss.current?.focus({ preventScroll: true });
  }, [detail]);
  function flip() {
    show(-1);
    returning.current = true;
    pack(!fold);
  }
  function close() {
    show(-1);
    opener.current?.focus({ preventScroll: true });
  }
  function decide(ok) {
    show(-1);
    if (ok) allow(time);
    else abort(true);
  }
  function keys(e) {
    if (e.key === "Escape") {
      e.stopPropagation();
      if (detail >= 0) {
        e.preventDefault();
        close();
      } else if (gate) {
        e.preventDefault();
        decide(false);
      }
    } else if (gate && e.key === "Enter" && e.target === e.currentTarget) {
      e.preventDefault();
      decide(true);
    }
  }
  useEffect(() => {
    function outside(e) {
      if (!e.target.closest(".rmInfo,.rmHistory button")) show(-1);
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);
  const progress =
    failed || cancel || gate || done ? count : Math.min(6, n + 1);
  return (
    <div className="rmStage">
      {fold ? (
        <button
          ref={toggle}
          className={pause ? "rmFold paused" : "rmFold"}
          title={
            model +
            ": " +
            status +
            (status === "Running" ? " – " + current : "")
          }
          aria-label={
            model +
            ": " +
            status +
            (status === "Running" ? " – " + current : "") +
            " – open"
          }
          aria-expanded={false}
          onClick={flip}
          onKeyDown={(e) => {
            if (e.key === "Escape") e.stopPropagation();
          }}
        >
          <span className="rmBrand">
            {support ? <i className="rmModel" /> : <Brand z={14} />}
          </span>
          <b>{model}</b>
          <span className="rmFoldIcon">
            <ReleaseIcon steps={releaseSteps} n={Math.min(5, n)} />
          </span>
          <span className="rmPeek">
            {[
              ...indices.slice(0, 1),
              ...(!done && !cancel && !idle ? [n] : []),
            ].map((j) => (
              <span key={j}>
                {title(j)}
                <span>
                  {releaseSteps[j][2]} · {seconds(took(j))}
                </span>
              </span>
            ))}
          </span>
          {stamp(time)}
        </button>
      ) : (
        <section
          ref={base}
          className="rmPanel"
          data-state={status}
          tabIndex={gate ? 0 : undefined}
          aria-label={gate ? model + ": Needs you – Ready to ship" : undefined}
          onKeyDown={keys}
        >
          <header>
            <span className="rmBrand">
              {support ? <i className="rmModel" /> : <Brand z={14} />}
            </span>
            <div>
              <b>{model}</b>
              <small>
                {support
                  ? "Support agent · ticket #4821"
                  : "Release agent · web-app v3.2"}
              </small>
            </div>
            {!idle && <span className="rmCost">${cost}</span>}
            <span
              className="rmState"
              style={{
                width: {
                  Running: 66,
                  Paused: 62,
                  Cancelled: 73,
                  Finished: 67,
                  Failed: 53,
                  Idle: 39,
                  "Needs you": 79,
                }[status],
              }}
            >
              <span key={status}>{status}</span>
            </span>
            <button
              ref={toggle}
              aria-expanded={true}
              aria-label="Fold away"
              onClick={flip}
            >
              <G n={15} z={11} />
            </button>
          </header>
          <div className="rmAction">
            {(gate || active) && (
              <ReleaseIcon steps={releaseSteps} n={Math.min(5, n)} />
            )}
            <b key={String(current) + status}>
              {pause ? "Paused · " : ""}
              {current}
            </b>
            {gate && <code>{releaseSteps[4][6]}</code>}
            {done && (
              <span>
                {support
                  ? "Refund sent · ticket closed"
                  : "v3.2.0 is live · 14 changes"}
              </span>
            )}
            {active && <time>{stamp(time)}</time>}
          </div>
          <div className="rmProgress">
            {!idle &&
              Array.from({ length: Math.min(6, n + 1) }, (_, j) => (
                <i
                  key={j}
                  style={{
                    flexGrow:
                      j < n
                        ? releaseSteps[j][4]
                        : gate
                          ? 440
                          : Math.max(time - start(j), 45),
                  }}
                />
              ))}
          </div>
          <ol
            className="rmHistory"
            ref={steps}
            tabIndex={count > 3 ? 0 : undefined}
            aria-label="Finished steps"
            style={{ height: Math.min(3, count) * 26 }}
          >
            {indices.map((j) => (
              <li key={j}>
                <button
                  aria-label={title(j) + " – details"}
                  aria-expanded={detail === j}
                  onClick={(e) => {
                    if (detail === j) close();
                    else {
                      opener.current = e.currentTarget;
                      show(j);
                    }
                  }}
                >
                  <ReleaseIcon steps={releaseSteps} n={j} />
                  {title(j)}
                  <span>
                    {support && j === 2 ? "Failed" : seconds(took(j))}
                  </span>
                </button>
              </li>
            ))}
          </ol>
          {tool && (
            <div
              className="rmInfo"
              role="dialog"
              aria-label={title(detail)}
              tabIndex={-1}
              style={{ top: 152 + Math.min(2, indices.indexOf(detail)) * 26 }}
            >
              <header>
                <ReleaseIcon steps={releaseSteps} n={detail} />
                <div>
                  <b>{title(detail)}</b>
                  <small>{tool[2]}</small>
                </div>
                <button ref={dismiss} aria-label="Close" onClick={close}>
                  <G n={17} z={10} />
                </button>
              </header>
              <div>
                {[
                  ["Started", "+" + stamp(start(detail))],
                  ["Took", seconds(took(detail))],
                  [
                    "Share",
                    Math.round(
                      (100 * took(detail)) /
                        Math.max(
                          1,
                          Math.min(time, checkAt) + Math.max(0, time - launch),
                        ),
                    ) + "%",
                  ],
                  ["State", support && detail === 2 ? "Failed" : "Done"],
                ].map(([k, v]) => (
                  <span key={k}>
                    <small>{k}</small>
                    <b>{v}</b>
                  </span>
                ))}
              </div>
              <p>{tool[5]}</p>
              {tool[6] && <code>{tool[6]}</code>}
            </div>
          )}
          <footer>
            {failed ? (
              <button key="retry" className="rmRun" onClick={() => allow(time)}>
                Try again
              </button>
            ) : gate ? (
              <>
                <button key="decline" onClick={() => decide(false)}>
                  Decline <kbd>Esc</kbd>
                </button>
                <button
                  key="allow"
                  className="rmAllow"
                  onClick={() => decide(true)}
                >
                  Allow <kbd>⏎</kbd>
                </button>
              </>
            ) : active ? (
              <>
                <button
                  className="rmRun"
                  onClick={() => {
                    stop(!pause);
                  }}
                >
                  <G n={pause ? 27 : 26} z={10} />
                  {pause ? "Resume" : "Pause"}
                </button>
                <button
                  className="rmRun"
                  onClick={() => {
                    stop(false);
                    abort(true);
                  }}
                >
                  <G n={17} z={10} />
                  Cancel
                </button>
              </>
            ) : null}
            <span>{!idle && progress + "/" + total}</span>
            <button className="rmLog">
              Log <G n={7} z={11} />
            </button>
          </footer>
        </section>
      )}
    </div>
  );
}

function Rails({ i, rows = 6, h = 42 }) {
  const [hot, H] = state(-1),
    [v, S] = state(-1);
  const gantt = i === 224 || i === 51,
    guard = i === 205 || i === 161,
    road = split(
      "Product launch|Research opportunities|Competitive analysis|Prepare landing page|Review content|Schedule campaign|Production release|Measure adoption",
    );
  return (
    <V s={{ gap: 0, position: "relative" }}>
      <R s={{ paddingBlock: 12 }}>
        <small style={{ width: 180 }}>{gantt ? "June 2026" : "Name"}</small>
        {series(gantt ? 21 : 7, (j) => (
          <small key={j} style={{ flex: 1, fontSize: 10 }}>
            {gantt ? j + 1 : j * 5 + "s"}
          </small>
        ))}
      </R>
      {series(rows, (j) => {
        let n = j % 9,
          name = guard
            ? split(
                "Sensitive data|External domains|Tool access|Spend limit|PII protection|Prompt injection|File size|Rate limit",
              )[j % 8]
            : gantt
              ? road[j % 8]
              : [214, 170, 115].includes(i)
                ? jobs[(j + 1) % 9]
                : agents[n];
        let start = gantt ? j * 7 : i === 204 ? 55 + j * 4 : (j * 78) / rows,
          w = gantt
            ? 15 + rnd(j) * 20
            : i === 204
              ? 3 + rnd(j) * 7
              : 3 + rnd(j) * 25;
        return (
          <R
            key={j}
            c={"click " + (v === j ? "sel" : "")}
            s={{ height: h, borderTop: hair, gap: 4 }}
            onMouseEnter={() => H(j)}
            onMouseLeave={() => H(-1)}
            onClick={() => S(v === j ? -1 : j)}
          >
            <R
              s={{
                width: 180,
                paddingLeft: gantt ? (j % 4) * 13 : 0,
                fontSize: 12,
              }}
            >
              {guard ? <G n={28} /> : <Bot n={n} z={17} />}
              <span className="trunc">{name}</span>
            </R>
            <div
              className="grow"
              style={{
                height: "100%",
                background:
                  "linear-gradient(90deg," +
                  line +
                  " 1px,transparent 1px) 0 0/" +
                  (gantt ? "4.76%" : "14.28%") +
                  " 100%",
                position: "relative",
              }}
            >
              {guard ? (
                series((j % 4) + 1, (k) => (
                  <i
                    key={k}
                    style={{
                      position: "absolute",
                      top: "32%",
                      height: "36%",
                      width: 3,
                      left: rnd(k + j) * 97 + "%",
                      background: "#ed4949",
                    }}
                  />
                ))
              ) : (
                <>
                  <div
                    style={{
                      position: "absolute",
                      left: start + "%",
                      height: gantt ? 24 : 12,
                      top: "31%",
                      width: Math.min(100 - start, w) + "%",
                      borderRadius: 4,
                      background: (gantt ? "#a890ed" : col[n % 6]) + "36",
                      borderLeft: "2px solid " + col[n % 6],
                    }}
                  >
                    {(hot === j || v === j) && (
                      <small
                        className="paneSwap"
                        style={{
                          position: "absolute",
                          bottom: "100%",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {Math.round(w * 47)} ms
                      </small>
                    )}
                  </div>
                  <i
                    style={{
                      position: "absolute",
                      left: gantt ? "45%" : "79%",
                      borderLeft: "1px solid #6598ff77",
                      height: "100%",
                    }}
                  />
                </>
              )}
            </div>
            {guard && (
              <>
                <Tag n={j % 3 ? 3 : 1}>{j % 3 ? "Block" : "Allow"}</Tag>
                <Switch defaultChecked />
              </>
            )}
          </R>
        );
      })}
    </V>
  );
}
function Fan({ i }) {
  const [peek, H] = state(-1),
    [detail, A] = state(-1),
    [v, S] = state(0),
    hq = i === 207,
    tools = i === 221,
    flow = i === 230,
    org = i === 211,
    n = hq || org ? 5 : tools ? 6 : flow || i === 16 ? 3 : 4;
  return (
    <V
      c="center"
      s={{ width: "100%", gap: 0, padding: hq ? "50px 3%" : "30px 4%" }}
    >
      {!flow && (
        <Grid n={hq ? 2 : 1} s={{ width: hq ? "74%" : 180, gap: 45 }}>
          {series(hq ? 2 : 1, (j) => (
            <Box key={j} s={{ padding: 10 }}>
              <Head
                a={hq ? ["Launch", "Pricing"][j] : agents[0]}
                icon={<Bot />}
                b={jobs[v]}
              />
            </Box>
          ))}
        </Grid>
      )}
      {!flow && (
        <svg
          width="100%"
          height={hq ? 119 : 52}
          viewBox="0 0 1000 80"
          preserveAspectRatio="none"
        >
          {series(n, (j) => (
            <path
              key={j}
              d={
                "M" +
                (hq ? (j < 2 ? 300 : 700) : 500) +
                " 0V" +
                (20 + j * 6) +
                "H" +
                ((j + 0.5) * 1000) / n +
                "V80"
              }
              stroke={hq ? col[j] : col[0]}
              opacity={peek < 0 ? 0.52 : peek === j ? 1 : 0.18}
              style={{ transition: "opacity var(--in)" }}
              strokeWidth={j === peek ? 3 : 1.5}
              fill="none"
            />
          ))}
        </svg>
      )}
      <Grid n={n} s={{ width: "100%", gap: 8, textAlign: "left" }}>
        {series(n, (j) => (
          <V key={j} s={{ gap: 6 }}>
            {series(
              i === 16 ? 3 : org ? 4 - (j % 3) : tools && j < 3 ? 2 : 1,
              (k) => (
                <Box
                  key={k}
                  c="click"
                  onPointerEnter={() => H(j)}
                  onPointerLeave={() => H(-1)}
                  onClick={() => {
                    S(j + 1);
                    A(detail === j * 10 + k ? -1 : j * 10 + k);
                  }}
                  s={{
                    padding: 10,
                    gap: 7,
                    minHeight: flow || i === 226 ? 105 : 0,
                    borderColor: v === j + 1 ? col[j] : line,
                    fontSize: 12,
                  }}
                >
                  <Head
                    a={
                      tools
                        ? appNames[j + k * 6]
                        : flow
                          ? ["New email", "Classify issue", "Reply"][j]
                          : k
                            ? jobs[(j + k) % 9]
                            : agents[j + 1]
                    }
                    icon={
                      tools || flow ? (
                        <Brand n={j + k * 6} />
                      ) : (
                        <Bot n={j + 1} z={17} />
                      )
                    }
                  />
                  {!tools && <small>{jobs[(j + k + 1) % 9]}</small>}
                  {detail === j * 10 + k && (
                    <V c="soft appear">
                      <small>
                        {k + 2} calls · {j + 1}.2s
                      </small>
                      <Tag n={k === 1 ? 3 : 1} />
                    </V>
                  )}
                  {hq && <MiniBars color={col[j]} n={15} h={18} />}
                </Box>
              ),
            )}
          </V>
        ))}
      </Grid>
      {hq && (
        <Grid n={5} s={{ width: "100%", marginTop: 75 }}>
          {series(5, (j) => (
            <V key={j} s={{ borderTop: "2px solid " + col[j], paddingTop: 15 }}>
              <G n={14} />
              {jobs[j]}
            </V>
          ))}
        </Grid>
      )}
    </V>
  );
}
function DeskList({ labels = jobs, rows = 6, kind = 0, pick = () => {} }) {
  const [undo, U] = state([]),
    [v, S] = state(-1);
  return (
    <V s={{ gap: 0 }}>
      {series(rows, (j) => (
        <R
          key={j}
          c={"click " + (j === v ? "sel" : "")}
          onClick={() => {
            S(j);
            pick(j);
          }}
          s={{
            height: kind === 210 ? 38 : 45,
            borderTop: hair,
            padding: "0 6px",
            fontSize: 12,
          }}
        >
          {kind === 219 ? (
            <input type="checkbox" />
          ) : kind === 210 ? (
            <G n={14} />
          ) : (
            <Brand n={j + (kind % 4)} z={16} />
          )}
          <span className="trunc grow">{labels[j % labels.length]}</span>
          {kind === 198 ? (
            <B
              act={(e) => {
                e.stopPropagation();
                U(
                  undo.includes(j) ? undo.filter((x) => x !== j) : [...undo, j],
                );
              }}
            >
              {undo.includes(j) ? "Restored" : "↶ Undo"}
            </B>
          ) : kind === 216 ? (
            <>
              <small>Every day at {j + 8} am</small>
              <Switch defaultChecked={j < 5} />
            </>
          ) : kind === 212 ? (
            <select>
              <option>Ask first</option>
              <option>Always allow</option>
              <option>Block</option>
            </select>
          ) : kind === 223 || kind === 199 || kind === 222 ? (
            <>
              <div style={{ width: "25%" }}>
                <Bar v={30 + 63 * rnd(j)} n={kind === 223 ? 0 : j} />
              </div>
              <small>
                {Math.floor(32 + rnd(j) * 654)}K　　 {j + 14}.4%
              </small>
            </>
          ) : (
            kind !== 210 && <Tag n={j % 5} />
          )}
          <small>{kind === 210 ? ppls[j % 6] : j + 1 + "m ago"}</small>
        </R>
      ))}
    </V>
  );
}
function WorkBoard({ i }) {
  const n = i === 203 ? 5 : i === 246 ? 4 : 3;
  const [task, show] = state(-1),
    [list, S] = state(series(11, (j) => j % n)),
    [q, Q] = state(""),
    [view, Vw] = state(0);
  const labels =
    i === 203
      ? agents
      : split(
          i === 246
            ? "No priority|Low priority|Medium priority|High priority"
            : "Needs you|Running|Done",
        );
  return (
    <V
      s={{ position: "relative" }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && task >= 0) {
          show(-1);
          e.stopPropagation();
        }
      }}
    >
      <R>
        <Tabs labels="Board|List" v={view} set={Vw} />
        {space}
        <input
          placeholder="Search tasks"
          value={q}
          onChange={(e) => Q(e.target.value)}
        />
        <B act={() => S([...list, 0])}>＋ New task</B>
      </R>
      <Grid n={view ? 1 : n} s={{ gap: 8 }}>
        {series(n, (j) => (
          <V
            key={j}
            c="soft"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) =>
              S(
                list.map((v, k) =>
                  k === +e.dataTransfer.getData("text/plain") ? j : v,
                ),
              )
            }
            s={{ minHeight: view ? 0 : 568, padding: 7, gap: 6 }}
          >
            <Head
              a={labels[j]}
              icon={
                i === 203 ? (
                  <Bot n={j} z={16} />
                ) : (
                  <span style={{ color: col[j] }}>●</span>
                )
              }
            >
              <small>{list.filter((a) => a === j).length}</small>
            </Head>
            {list.map(
              (lane, k) =>
                lane === j &&
                jobs[k % 9].toLowerCase().includes(q.toLowerCase()) && (
                  <Box
                    key={k}
                    draggable
                    onDragStart={(e) => e.dataTransfer.setData("text/plain", k)}
                    c="click"
                    onClick={() => show(k === task ? -1 : k)}
                    s={{ padding: 10, fontSize: 12, gap: 7 }}
                  >
                    <b>{jobs[k % 9]}</b>
                    <small>
                      {i === 203
                        ? "Waiting for input"
                        : "Check progress and share the latest results."}
                    </small>
                    <R>
                      <Bot n={k} z={16} />
                      <small>{agents[k % 9]}</small>
                      {space}
                      <small>#{k + 41}</small>
                    </R>
                  </Box>
                ),
            )}
          </V>
        ))}
      </Grid>
      {task >= 0 && (
        <Box role="dialog" c="taskSheet">
          <Head a={"Task #" + (task + 41)} icon={<Bot n={task} />}>
            <B aria-label="Close" act={() => show(-1)}>
              ×
            </B>
          </Head>
          <b className="h">{jobs[task % 9]}</b>
          <small>{i === 203 ? "Assigned agent" : "Move to"}</small>
          {labels.slice(0, n).map((s, j) => (
            <B
              key={s}
              c={"row " + (list[task] === j ? "sel" : "")}
              act={() => {
                S(list.map((v, k) => (task === k ? j : v)));
                show(-1);
              }}
            >
              <i className="dot" style={{ background: col[j] }} />
              {s}
              {space}
              {list[task] === j ? "✓" : ""}
            </B>
          ))}
          <textarea placeholder="Add a note" rows={4} />
        </Box>
      )}
    </V>
  );
}
function Dashboard({ i }) {
  const [testing, E] = state(0),
    [v, S] = state(0);
  useEffect(() => {
    if (testing !== 1) return;
    let h = setTimeout(() => {
      E(2);
      S((v + 1) % 3);
    }, 1040);
    return () => clearTimeout(h);
  }, [testing]);
  const names = {
    199: "Runs|Success rate|Tokens|Spend",
    214: "Steps|Time|Tokens|Cost",
    231: "Revenue|Customers|Conversion|Refunds",
    241: "Pass rate|Latency|Errors|Cost",
    223: "Active|Tasks|Avg. load",
    207: "Agents|Active|Tasks|Cost",
    215: "Steps|Agents|Tools|Cost",
  }[i];
  const values = {
    199: "1,243|99.7%|32.5M|$231",
    214: "24|48.2 s|11K|$0.43",
    231: "$98,410|2,847|3.26%|1.5%",
    241: "92%|4.6 s|3.1%|$0.68",
    223: "2,187|2,326|64.4%",
    207: "126|38|1,248|$184.32",
    215: "2 / 6|4|624|$1.28",
  }[i];
  const parts = (
    <DeskList labels={i === 199 ? appNames : agents} rows={6} kind={i} />
  );
  return (
    <V s={{ gap: 20 }}>
      {i === 215 && (
        <>
          <b className="h">Prepare the Q3 board update</b>
          <Bar v={36} />
        </>
      )}
      {names && (
        <Numbers labels={names} values={values} mini={i === 231 || i === 207} />
      )}
      {i === 207 ? (
        <Fan i={i} />
      ) : i === 214 || i === 204 || i === 224 || i === 205 ? (
        <Rails
          i={i}
          h={i === 224 ? 65 : i === 204 ? 34 : 39}
          rows={i === 214 ? 13 : i === 204 ? 4 : 8}
        />
      ) : i === 215 ? (
        <>
          <V c="soft">
            <b>Plan</b>
            {jobs.slice(1, 6).map((x, j) => (
              <R key={x}>
                <input type="checkbox" defaultChecked={j < 2} />
                {x}
              </R>
            ))}
          </V>
          <b>Activity</b>
          <DeskList rows={5} />
        </>
      ) : i === 223 ? (
        <>
          <b>Activity by hour</b>
          <Grid n={48} s={{ gap: 3 }}>
            {series(288, (j) => (
              <i
                key={j}
                className="heatCell"
                title={j + " events"}
                style={{
                  height: 17,
                  background: col[0],
                  opacity: 0.07 + rnd(j) * 0.93 * (j % 48 > 31 ? 0.25 : 1),
                }}
              />
            ))}
          </Grid>
          <b>Agents</b>
          {parts}
        </>
      ) : i === 222 ? (
        <>
          <small>Spend this month</small>
          <b className="big">$270.40</b>
          <Trends n={1} h={155} up />
          <Numbers
            labels="Forecast|Budget|Requests|Tokens"
            values="$384|$750|41.4k|4.2M"
          />
          {parts}
        </>
      ) : i === 216 ? (
        <>
          <b>Upcoming runs</b>
          <Trends n={1} events />
          <b>Schedules</b>
          <DeskList kind={216} rows={7} />
        </>
      ) : (
        <>
          <Head
            a={
              i === 241
                ? "Pass rate by version"
                : i === 231
                  ? "Revenue by channel"
                  : "Tokens by model"
            }
          >
            <Tabs labels="Week|Month|Year" v={v} set={S} />
          </Head>
          <Grid
            s={{
              gridTemplateColumns: i === 199 ? "1fr" : "2.3fr 1fr",
              gap: 26,
            }}
          >
            <Trends
              label={
                i === 199
                  ? "Tokens by model"
                  : i === 231
                    ? "Sessions over time"
                    : ""
              }
              n={i === 241 ? 1 : 4}
              h={i === 199 ? 260 : 205}
              seed={v}
              up={i === 241}
            />
            {i === 231 ? (
              <DeskList labels={appNames} rows={5} kind={199} />
            ) : i === 241 ? (
              <V c="soft">
                <b>Proposed change</b>
                <del style={{ background: "#ff666638" }}>
                  Always provide an answer immediately.
                </del>
                <span style={{ background: "#22bb8833" }}>
                  Ask a clarifying question if context is missing.
                </span>
                <B act={() => E(1)}>
                  {["Run eval", "Testing…", "Run again"][testing]}
                </B>
                {testing === 2 && <Tag n={1}>Evaluation passed</Tag>}
              </V>
            ) : null}
          </Grid>
          {i === 231 ? (
            <Grid n={3}>
              <DeskList rows={4} labels={agents} kind={223} />
              {["Weekly sales", "Average order"].map((s, j) => (
                <Box key={s}>
                  <small>{s}</small>
                  <b className="h">{j ? "$142" : "16.4K"}</b>
                  <Trends n={1} h={105} seed={j} />
                </Box>
              ))}
            </Grid>
          ) : i === 241 ? (
            <DeskList labels={jobs} rows={7} />
          ) : (
            parts
          )}
        </>
      )}
    </V>
  );
}
function Panel({ i, v }) {
  const [ok, S] = state(false);
  const label = {
    197: "Assistant",
    198: "Action details",
    200: "Progress",
    201: "Browser",
    202: "Custom brief",
    204: "Execution",
    205: "Guardrail alert",
    208: "Task details",
    210: "Memory update",
    212: "Tool access",
    213: "Version changes",
    214: "Step inspector",
    215: "Review draft",
    216: "Schedule",
    217: "Skill details",
    219: "Task details",
    222: "Spend by agent",
    225: "Agent settings",
    244: "Context",
  }[i];
  if (i === 197)
    return (
      <V c="center" s={{ height: "100%" }}>
        <Bot />
        <b>Ask an account agent</b>
        <small>Choose a company to get started.</small>
      </V>
    );
  return (
    <V s={{ gap: 19 }}>
      <Head a={label}>
        <G n={11} />
      </Head>
      {i === 201 ? (
        <>
          <R>
            <G n={25} />
            <G n={21} />
            <input className="grow" defaultValue="acme.app/files" />
          </R>
          <Grid n={3} s={{ gap: 0 }}>
            {series(27, (j) => (
              <small key={j} style={{ border: hair, padding: 6 }}>
                {j % 3 ? [j * 31, "Assets"][j % 2] : appNames[j % 10]}
              </small>
            ))}
          </Grid>
        </>
      ) : (
        <>
          {i === 202 && (
            <Tabs labels="Brief|Assets|Activity" v={0} set={() => S(!ok)} />
          )}
          <Head
            icon={i === 212 || i === 198 ? <Brand n={v} /> : <Bot n={v + 1} />}
            a={
              i === 222 ? "Sentinel" : i === 225 ? agents[v] : jobs[(v + i) % 9]
            }
            b="Updated 2 minutes ago"
          />
          {[217, 222, 225].includes(i) && (
            <>
              <b className="h">{i === 222 ? "$118.40" : "1,842"}</b>
              <MiniBars
                color={i === 217 ? col[2] : i === 222 ? col[4] : col[0]}
                h={77}
              />
            </>
          )}
          {i === 205 && (
            <V s={{ padding: 15, background: "#ffb33522" }}>
              External action blocked
              <B dark act={() => S(true)}>
                {ok ? "Approved" : "Approve"}
              </B>
            </V>
          )}
          {[200, 202, 215].includes(i) ? (
            <V c="soft">
              {jobs.slice(0, 4).map((s, j) => (
                <R key={j}>
                  <input type="checkbox" defaultChecked={j < 2} />
                  {s}
                </R>
              ))}
            </V>
          ) : (
            map("Status|Agent|Time|Project", (s, j) => (
              <R key={s}>
                <small>{s}</small>
                {space}
                {["In progress", agents[v % 9], "10:43 AM", "Q3 Launch"][j]}
              </R>
            ))
          )}
          <V c="soft">
            <b>{i === 214 ? "Input" : "Notes"}</b>Review the latest changes to
            the launch plan and send a summary to the project team.
          </V>
          {i === 213 ? (
            <>
              <del style={{ background: "#ff656526" }}>Run on every update</del>
              <span style={{ background: "#12bb7226" }}>
                Require approval first
              </span>
            </>
          ) : i === 215 ? (
            <textarea rows={6} defaultValue="Quarterly update draft" />
          ) : (
            <>
              <b>
                {i === 214
                  ? "Output"
                  : i === 200
                    ? "Files and tools"
                    : "Connections"}
              </b>
              {series(4, (j) => (
                <R key={j}>
                  <Brand n={j} />
                  {appNames[j]}
                  {space}
                  {i === 212 || i === 202 ? (
                    <Switch defaultChecked={j % 2 === 0} />
                  ) : (
                    <small>{j + 1}m ago</small>
                  )}
                </R>
              ))}
            </>
          )}
          {i === 202 && (
            <R>
              {col.slice(0, 5).map((c) => (
                <i
                  key={c}
                  style={{
                    height: 22,
                    width: 22,
                    background: c,
                    borderRadius: 20,
                  }}
                />
              ))}
            </R>
          )}
          <B dark act={() => S(!ok)}>
            {ok ? "Done ✓" : i === 215 ? "Approve" : "Save changes"}
          </B>
        </>
      )}
    </V>
  );
}

const times = {
  29: "Launch page|Research|Design|Code|Tools|Draft|Check",
  39: "Planner|Researcher|Writer|Coder|Reviewer",
  43: "Planning|Research|Writing|Design|QA",
  51: "Discovery|Design system|API integration|Implementation|Release",
  53: "You|Lead|Researcher|Coder|GitHub|Vercel",
  56: "Researcher|Designer|Developer",
  61: "Planner|Claude|Gemini|GPT|Llama",
  72: "Copy review|Budget|Deploy|Contacts|Send",
  92: "Input tokens|GPT call|Search|Tool calls|Cache|Total cost",
  93: "Discovery|Research|Code|Test|Review|Publish",
  114: "Lena|Planner|GitHub|Developer|Reviewer",
  115: "Load model|Prefill|Decode|First token|Stream",
  137: "Read brief|Write code|Build|Run tests|Commit",
  153: "Digest|Research|Sync|Review|Send",
  159: "Web page|Agent|Memory|Tool call|Reply",
  169: "POST /search|GET /files|LLM Gemini|POST /issue|LLM Claude|GET /report",
  170: "Orchestrator|Plan the launch|Researcher|Search|Read pricing|Write brief|Review|Summarize|Read files|Validate|Send email",
  174: "Workflow 54|Workflow 55|Workflow 56|Workflow 57|Workflow 58",
};
function Timing({ i }) {
  const [pick, P] = state(-1),
    [stop, H] = state(false),
    [shift, X] = state(0),
    t = useClock(stop ? 0 : 930),
    rows = split(times[i]),
    n = rows.length;
  const axis =
    i === 51
      ? "Mon|Tue|Wed|Thu|Fri|Sat|Sun"
      : i === 153
        ? "M|T|W|T|F|S|S"
        : "0s|2s|4s|6s|8s|10s|12s";
  const colV = [53, 159].includes(i);
  return (
    <Box s={{ gap: 12 }}>
      <Head
        a={i === 170 ? "Trace" : title(i)}
        b={i === 170 ? "Launch the new pricing page by Friday" : ""}
        icon={<Bot />}
      >
        <Tag n={stop ? 4 : 0}>{stop ? "Paused" : "Live"}</Tag>
        <B act={() => H(!stop)}>
          <G n={stop ? 27 : 26} />
        </B>
      </Head>
      {[169, 170, 115, 92].includes(i) && (
        <Grid n={5} className="hr">
          {map("Duration|Cost|Tokens|LLM calls|Tools", (s, j) => (
            <div key={j}>
              <small>{s}</small>
              <b>
                {
                  [
                    (7.2 + t * 0.12).toFixed(1) + "s",
                    "$0.11",
                    "4.0k",
                    "3",
                    "6",
                  ][j]
                }
              </b>
            </div>
          ))}
        </Grid>
      )}
      {colV ? (
        <>
          <Grid n={n}>
            {rows.map((s, j) => (
              <B
                key={s}
                aria-expanded={pick === j}
                act={() => P(pick === j ? -1 : j)}
              >
                <Bot n={j} />
                {s}
              </B>
            ))}
          </Grid>
          <svg viewBox="0 0 700 287">
            {series(n, (j) => (
              <path
                key={j}
                d={"M" + (350 / n + (700 / n) * j) + " 0v278"}
                stroke={line}
                strokeWidth="2"
                strokeDasharray="5 4"
              />
            ))}
            {map(
              "Request|Search|Read document|Save|Return result|Response",
              (s, j) => {
                let a = [0, 1, 2, 1, 4, 2][j],
                  b = [1, 2, 3, 4, 2, 0][j],
                  x = 70 + 140 * a,
                  y = 30 + j * 43,
                  d = 140 * (b - a),
                  sign = Math.sign(d);
                return (
                  <g
                    key={s}
                    onClick={() => P(a)}
                    style={{
                      cursor: "pointer",
                      opacity: pick < 0 || pick === a ? 1 : 0.36,
                    }}
                  >
                    <path
                      d={
                        "M" +
                        x +
                        " " +
                        y +
                        "h" +
                        d +
                        "l" +
                        -sign * 7 +
                        " -5m0 10l" +
                        sign * 7 +
                        " -5"
                      }
                      fill="none"
                      stroke={i === 159 && j >= 2 ? "#ff6059" : col[0]}
                      strokeWidth={i === 159 ? 3 : 1.5}
                      strokeDasharray={j >= 4 ? "6 4" : undefined}
                    />
                    <text
                      x={x + d / 2}
                      y={y - 9}
                      textAnchor="middle"
                      fontSize="13"
                      fill={ink}
                    >
                      {s}
                    </text>
                  </g>
                );
              },
            )}
          </svg>
        </>
      ) : (
        <>
          <R>
            <small style={{ width: "23%" }}>SPAN</small>
            <R c="grow" s={{ justifyContent: "space-between" }}>
              {map(axis, (v, x) => (
                <small key={x}>{v}</small>
              ))}
            </R>
          </R>
          <V s={{ gap: 0 }}>
            {rows.map((s, j) => {
              const start = [92, 115].includes(i)
                  ? j * 13
                  : i === 29
                    ? j * 4
                    : Math.min(70, j * 9 + shift * (j % 2)),
                w =
                  i === 29
                    ? 97 - j * 9
                    : [92, 115].includes(i)
                      ? 13
                      : Math.min(
                          99 - start,
                          18 + 24 * rnd(j + i) + (j === n - 1 ? t % 14 : 0),
                        );
              const c = col[(j + (i === 72 ? 2 : 0)) % 6];
              return (
                <R
                  key={j}
                  c={"click " + (pick === j ? "sel" : "")}
                  s={{ height: i === 170 ? 36 : 48 }}
                  onClick={() => P(j === pick ? -1 : j)}
                >
                  <R
                    s={{
                      width: "23%",
                      fontSize: 13,
                      paddingLeft: i === 170 && j ? 12 : 0,
                    }}
                  >
                    {i !== 29 && <Brand n={j} z={15} />}
                    <span className="trunc">{s}</span>
                  </R>
                  <div
                    className="grow"
                    style={{
                      height: "100%",
                      position: "relative",
                      background:
                        "repeating-linear-gradient(90deg,var(--line) 0 1px,transparent 1px 16.6%)",
                    }}
                  >
                    {i === 137 && (
                      <div
                        style={{
                          position: "absolute",
                          top: 5,
                          left: start + "%",
                          width: Math.min(32, 100 - start) + "%",
                          height: 19,
                          border: "1px dashed " + muted,
                          borderRadius: 6,
                        }}
                      />
                    )}
                    {i === 61 || i === 43 ? (
                      <svg
                        width="100%"
                        height="48"
                        preserveAspectRatio="none"
                        viewBox="0 0 460 48"
                      >
                        <path
                          d={
                            i === 61
                              ? "M0 39h" +
                                start * 3 +
                                "V" +
                                (7 + j * 3) +
                                "h" +
                                (45 + j * 12) +
                                "V39h52V8h" +
                                (45 + (t % 9) * 7) +
                                "V39H460"
                              : "M0 27H" +
                                (50 + 35 * j) +
                                "l20 -18H380l20 18H460"
                          }
                          fill="none"
                          stroke={c}
                          strokeWidth={i === 43 ? 5 : 1.6}
                        />
                        {series(4, (k) => (
                          <circle
                            key={k}
                            cx={120 + 65 * k + j * 4}
                            cy={i === 43 ? 9 : 8}
                            r={5}
                            fill={paper}
                            stroke={c}
                            strokeWidth="2"
                          />
                        ))}
                      </svg>
                    ) : (
                      <R
                        s={{
                          position: "absolute",
                          top: "50%",
                          translate: "0 -50%",
                          left: start + "%",
                          width: w + "%",
                          height: i === 170 ? 10 : i === 137 ? 9 : 19,
                          background:
                            i === 174
                              ? "linear-gradient(90deg,#9bd3ff 30%,#baa9ff 30% 70%,#6bdab5 70%)"
                              : c + "46",
                          borderLeft: "3px solid " + c,
                          borderRadius: 5,
                          paddingLeft: 6,
                          fontSize: 11,
                          whiteSpace: "nowrap",
                          transition: "all .4s",
                        }}
                      >
                        {i === 92
                          ? "$0.0" + (j + 2)
                          : i === 29
                            ? s
                            : i === 51
                              ? Math.round(w) + "%"
                              : (w / 10).toFixed(1) + "s"}
                      </R>
                    )}
                    {[39, 51, 72, 114, 170, 174].includes(i) && (
                      <i
                        style={{
                          position: "absolute",
                          left: 65 + (t % 28) + "%",
                          height: "100%",
                          borderLeft: "1px solid #57a3ff",
                        }}
                      />
                    )}
                  </div>
                </R>
              );
            })}
          </V>
        </>
      )}
      {pick >= 0 && (
        <Head
          a={rows[pick]}
          b={"Step " + (pick + 1) + " · " + (300 + 173 * pick) + " ms"}
        >
          <Tag n={pick % 3} />
          <B act={() => P(-1)}>Close</B>
        </Head>
      )}
      {[93, 51, 153, 137].includes(i) && (
        <input
          aria-label="Shift start"
          type="range"
          min={0}
          max={24}
          value={shift}
          onChange={(e) => X(+e.target.value)}
        />
      )}
    </Box>
  );
}
const metrics = {
  34: "Success rate|99.4%|Last 24 hours",
  36: "Error rate|4.2%|Checkout agent",
  50: "Overnight activity|128 events|While you were away",
  60: "Time spent|2h 42m|Today",
  70: "Confidence|86%|Verdict",
  73: "Revenue|$292,464|By channel",
  84: "Total revenue|$84,280|By region",
  86: "Auto-approved|78%|Confidence threshold",
  103: "Changes|+348 −72|Pull request 482",
  105: "Conversion|8.24%|Experiment A / B",
  120: "Revenue|$48,240|vs last year",
  121: "Latency|1.24 s|p50 – p95",
  126: "Requests|84,320|Real-time",
  132: "Model usage|34.2M|Tokens",
  141: "API limit|420 rpm|Today",
  142: "Time to answer|14.8 s|Reasoning",
  157: "Net revenue|$12,580|This month",
  163: "Avg. tokens|4,280|Per run",
  165: "Token forecast|18.4M|This quarter",
  168: "Tool latency|456 ms|42 calls",
  171: "Performance|18,230|Weekly",
  172: "Plan usage|68%|Monthly credits",
};
function Plot({ i = 120, h = 158, seed = 0 }) {
  const [pin, P] = state(-1),
    [pos, H] = state(-1),
    id = "area" + useId().replace(/[^a-z0-9]/gi, ""),
    bars =
      [34, 50, 60, 73, 103, 121, 126, 163, 168].includes(i) ||
      (i === 171 && seed % 2),
    n = bars ? (i === 60 ? 84 : 30) : 31;
  const values = series(n, (j) =>
    Math.max(
      8,
      Math.min(
        93,
        32 +
          26 * Math.sin(j * 0.54 + seed) +
          rnd(j + seed * 5 + i) * 28 +
          j * 0.52,
      ),
    ),
  );
  const pts = values
      .map((v, j) => (j * 600) / (n - 1) + "," + (110 - v))
      .join(" "),
    color = col[i === 36 || i === 103 ? 2 : i === 70 ? 3 : 0];
  return (
    <div
      style={{ height: h, position: "relative" }}
      onPointerMove={(e) => {
        const b = e.currentTarget.getBoundingClientRect();
        H(
          Math.min(
            n - 1,
            Math.max(0, Math.floor(((e.clientX - b.x) / b.width) * n)),
          ),
        );
      }}
      onPointerLeave={() => H(pin)}
      onClick={() => P(pin === pos ? -1 : pos)}
    >
      <svg
        width="100%"
        height={h}
        viewBox="0 0 600 118"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={id} x2="0" y2="1">
            <stop stopColor={color} stopOpacity=".24" />
            <stop offset="1" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {series(4, (j) => (
          <path
            key={j}
            d={"M0 " + (10 + j * 33) + "h600"}
            stroke={line}
            strokeDasharray="3 4"
          />
        ))}
        {bars ? (
          values.map((v, j) => {
            const height = i === 34 || i === 60 ? 85 : i === 121 ? 34 : v;
            return (
              <g key={j}>
                <rect
                  x={(j * 600) / n}
                  y={i === 121 ? 86 - v * 0.85 : 110 - height}
                  height={height}
                  rx="2"
                  width={480 / n}
                  fill={
                    i === 34
                      ? col[v > 80 ? 2 : 3]
                      : i === 126
                        ? "hsl(" + (205 + 2 * j) + ",83%,74%)"
                        : i === 121 && v > 70
                          ? col[2]
                          : [60, 163, 50].includes(i)
                            ? col[Math.floor(j / 5) % 6]
                            : color
                  }
                  opacity={j === pos ? 1 : 0.72}
                />
                {i === 73 && (
                  <rect
                    x={(j * 600) / n}
                    y={110 - v * 0.54}
                    width={480 / n}
                    height={v * 0.54}
                    fill={col[1]}
                  />
                )}
              </g>
            );
          })
        ) : (
          <>
            <polygon
              points={"0,110 " + pts + " 600,110"}
              fill={"url(#" + id + ")"}
            />
            <polyline
              points={pts}
              fill="none"
              stroke={color}
              strokeWidth="2.2"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
            {i !== 157 && (
              <polyline
                points={values
                  .map(
                    (v, j) =>
                      j * 20 + "," + (99 - v * 0.52 + Math.sin(j * 0.37) * 13),
                  )
                  .join(" ")}
                stroke={i === 103 ? col[3] : col[1]}
                strokeWidth="1.6"
                strokeDasharray="4 4"
                fill="none"
              />
            )}
            {i === 165 && <path d="M375 64L600 6V89Z" fill="#e967b43b" />}
          </>
        )}
        {pos >= 0 && (
          <path stroke={muted} d={"M" + (600 * pos) / n + " 0V118"} />
        )}
      </svg>
      {pos >= 0 && (
        <b
          className="pop paneSwap"
          style={{
            left: Math.min(68, (pos / n) * 100) + "%",
            top: 2,
            fontSize: 12,
            pointerEvents: "none",
          }}
        >
          Day {pos + 1} · {Math.round(values[pos] * 54)}
        </b>
      )}
    </div>
  );
}

const insightRuns = [
  187, 157, 177, 155, 191, 69, 99, 186, 151, 63, 118, 217, 222, 371, 173, 205,
  136, 167, 141, 124, 203, 163, 158, 104, 215, 169, 218, 153, 121, 179, 198,
  152, 122, 124, 171, 186, 170, 116, 82, 135, 157, 178, 124, 122, 221,
];
const insightModels = "200013300330001031110003000011001201033120310";
const insightTraffic = [
  [227, 1.5, 631],
  [189, 2.1, 781],
  [204, 1.8, 644],
  [270, 1.8, 721],
  [246, 1.9, 733],
  [349, 1.8, 692],
  [443, 2.2, 760],
  [584, 2.4, 971],
  [663, 2.7, 1100],
  [807, 3.2, 1200],
  [885, 3.2, 1100],
  [778, 3.2, 1100],
  [724, 4.3, 1100],
  [552, 2.8, 1000],
  [451, 2.1, 859],
  [313, 2, 737],
  [311, 2, 662],
  [241, 2, 753],
  [274, 1.7, 654],
  [234, 1.7, 638],
  [209, 1.8, 720],
  [227, 1.8, 767],
  [251, 1.9, 662],
  [260, 1.7, 772],
  [244, 1.9, 628],
  [226, 1.6, 623],
  [247, 1.8, 757],
  [248, 2, 742],
  [230, 1.9, 656],
  [327, 1.9, 695],
  [411, 2.3, 763],
  [560, 2.7, 888],
];
const insightCounts = [
  [32, 86, 48, 49, 68, 61, 46, 70, 29, 79, 54, 97, 66],
  [71, 59, 69, 60, 0, 67, 62, 30, 39, 37, 47, 23, 35],
  [16, 50, 0, 0, 0, 0, 0, 37, 41, 0, 34, 0, 0],
  [9, 0, 0, 0, 5, 6, 0, 0, 0, 13, 0, 0, 15],
  [0, 0, 31, 23, 12, 19, 31, 11, 0, 0, 0, 33, 0],
];
function InsightPlot({ n, all }) {
  const dots = n === 167,
    tokens = n === 163,
    cols = dots ? 14 : tokens ? 26 : 16;
  const t = useInsightTime(
    dots ? 700 : tokens ? (all ? 2100 : 2200) : all ? 2800 : 2600,
    dots ? 150 : 240,
  );
  const [key, K] = state(null),
    [ptr, P] = state(null);
  const selected =
    ptr && !dots && ptr[0] + ptr[2] < t
      ? key
      : ptr && !dots
        ? [ptr[0] + ptr[2] - t, ptr[1]]
        : (ptr ?? key);
  const [x, y] = selected ?? [-1, 0];
  const colors = ["#0093ff", "#fc4198", "#aa48ff", "#19b8fa", "#ff8924"];
  const tools = ["Web search", "Code runner", "Browser", "Email", "Database"];
  const models = ["Opus 5.5", "GPT-5", "Gemini Pro", "Haiku 5.5"],
    palette = ["#5dca87", "#12b9f5", "#ac4df9", "#efb000"];
  const runs = Array.from(
    { length: cols },
    (_, j) => insightRuns[(t + j) % insightRuns.length],
  );
  const model = (j) => Number(insightModels[(t + j) % insightModels.length]);
  const traffic = (j) => insightTraffic[(t + j) % insightTraffic.length];
  const day = (j) => (dots ? 13 + j : (3 + j + t) % 24);
  const current = [0, 0, 0, 0, 0];
  for (let j = 0; j < t; j++) current[Number("001041021040120"[j % 15])] += 4;
  const amount = (j, row) => (j === 13 ? current[row] : insightCounts[row][j]);
  const total = (1770 + t * 4).toLocaleString("en-US");
  function move(e) {
    const k = e.key;
    if (k === "Escape") {
      K(null);
      e.stopPropagation();
      return;
    }
    if (
      ![
        "ArrowRight",
        "ArrowLeft",
        "Home",
        "End",
        ...(dots ? ["ArrowUp", "ArrowDown"] : []),
      ].includes(k)
    )
      return;
    e.preventDefault();
    e.stopPropagation();
    K((prev) => {
      if (!prev) return [dots && k === "Home" ? 0 : cols - 1, 0];
      const [a, b] = prev;
      return [
        k === "Home"
          ? 0
          : k === "End"
            ? cols - 1
            : aiWithin(
                a + Number(k === "ArrowRight") - Number(k === "ArrowLeft"),
                0,
                cols - 1,
              ),
        aiWithin(b + Number(k === "ArrowDown") - Number(k === "ArrowUp"), 0, 4),
      ];
    });
  }
  function hover(e) {
    const b = e.currentTarget.getBoundingClientRect();
    const [u, v] = [
      ((e.clientX - b.x) / b.width) * (tokens ? 460 : 298),
      ((e.clientY - b.y) / b.height) * (tokens ? 56 : 150),
    ];
    if (tokens) {
      if (u < 32) return P(null);
      const j = aiWithin(Math.floor(((u - 32) * 26) / 428), 0, 25);
      if (v >= 56 - Math.min(56, runs[j] * 0.18) - 3) P([j, 0, t]);
    } else if (dots) {
      if (u < 15 || u > 284 || v < 22 || v > 104) return P(null);
      P([
        aiWithin(Math.floor((u - 14.25) / 19.23), 0, 13),
        aiWithin(Math.floor((v - 22) / 16.35), 0, 4),
      ]);
    } else
      P(
        v < 12 || v > 112 || u < 14 || u > 284
          ? null
          : [aiWithin(Math.floor(((u - 14) * 16) / 270), 0, 15), 0, t],
      );
  }
  const label = dots
    ? (all ? "Tool calls" : "Research agent activity") +
      ": " +
      total +
      " calls over 14 days – arrow keys show each day and tool"
    : tokens
      ? "Tokens per run, 26 runs, " +
        runs.filter((v) => v > 250).length +
        " over the limit – arrow keys show each one"
      : "Latency by hour, 16 hours – arrow keys show each one";
  const bind = {
    role: "group",
    tabIndex: 0,
    "aria-label": label,
    onKeyDown: move,
    onBlur: () => K(null),
    onPointerMove: hover,
    onPointerLeave: () => P(null),
  };
  const tip = (a, b, inner, w = 128) => (
    <div
      role="tooltip"
      className="aiTip"
      style={{ left: a + (x <= cols / 2 ? 11 : -w - 11), top: b, width: w }}
    >
      {inner}
    </div>
  );
  if (tokens) {
    const over = runs.filter((v) => v > 250).length;
    return (
      <div className="aiTokens">
        <div className="aiFlex">
          <span>
            <strong>
              {Math.round(runs.reduce((a, b) => a + b) / 26 - 0.05)}k
            </strong>{" "}
            avg / run
          </span>
          <div className="aiLink">
            <span className="aiPill">
              LIMIT{" "}
              <span>
                · <b>250K</b>
              </span>
            </span>
          </div>
          <span style={{ color: over ? "#ff3e9e" : "#35be70" }}>
            {over ? over + " over budget" : "All within budget"}
          </span>
        </div>
        <div className="aiHistogram" {...bind}>
          <span>250k</span>
          <span>0</span>
          {runs.map((v, j) => (
            <div
              key={t + j}
              className="aiBar"
              style={{
                left: 40 + j * 16.46,
                height: Math.min(56, Math.round(v * 0.18)),
                background: v > 250 ? "#fc398f" : palette[model(j)],
                opacity: x === j ? 1 : x >= 0 ? 0.2 : j ? 0.75 : 0.35,
                animationDelay: (t + j < 26 ? (t + j) * 22 : 0) + "ms",
              }}
            >
              {v > 250 && <i />}
            </div>
          ))}
          {selected &&
            tip(
              40 + x * 16.46,
              31 - Math.min(56, runs[x] * 0.18) - (runs[x] > 250 ? 9 : 0),
              <>
                <div>
                  <i style={{ background: palette[model(x)] }} />
                  Run #{1200 + t + x} <span>· {models[model(x)]}</span>
                </div>
                <div>
                  <span>Tokens</span> {runs[x]}k
                </div>
                {runs[x] > 250 && (
                  <div>
                    <span>Over by</span> {runs[x] - 250}k
                  </div>
                )}
              </>,
              x >= 18 ? 132 : model(x) === 1 ? 141 : 156,
            )}
        </div>
        <div className="aiLegend">
          {models.map((s, j) => (
            <span key={s}>
              <i style={{ background: palette[j] }} />
              {s}
            </span>
          ))}
        </div>
      </div>
    );
  }
  const times = traffic(15),
    high = times[1].toFixed(1) + "s";
  const vals = x >= 0 ? traffic(x) : null;
  return (
    <>
      <div className="aiSummary">
        <span className="aiPill">
          {dots ? "TODAY" : "NOW"}{" "}
          <span>
            · <b>{dots ? t * 4 : high.toUpperCase()}</b>
          </span>
        </span>
        <div>
          <strong>
            {dots ? total : (times[2] / 1000).toFixed(1) + " – " + high}
          </strong>
          {dots ? " calls" : ""}
        </div>
        {dots
          ? "14 days · 5 tools"
          : times[1] > 2.5
            ? "Above the 2.5s target"
            : "Stable range"}
      </div>
      <div className={"aiPlot" + (dots ? "" : " aiLatency")} {...bind}>
        {dots
          ? tools.map((s, k) =>
              Array.from({ length: 14 }, (_, j) => {
                const value = amount(j, k),
                  active = x === j && y === k;
                return (
                  <i
                    key={k + "-" + j}
                    style={{
                      left: 21 + j * 19.23,
                      top: 27 + k * 16.3,
                      background: value ? colors[k] : "#ececec",
                      opacity: active
                        ? 1
                        : x >= 0
                          ? 0.22
                          : value
                            ? Math.min(1, 0.36 + value / (90 - 16 * k))
                            : 1,
                      animationDelay: (k + j) * 14 + "ms",
                    }}
                  />
                );
              }),
            )
          : Array.from({ length: 16 }, (_, j) => {
              const [, hi, lo] = traffic(j),
                top = Math.max(16, 101 - hi * 20),
                height = Math.max(5, 109 - lo * 0.02 - top);
              return (
                <div
                  key={t + j}
                  className="aiBar"
                  style={{
                    left: 23 + j * 16.87,
                    top,
                    height,
                    animationDelay: (t + j < 16 ? (t + j) * 30 : 0) + "ms",
                    opacity: x >= 0 && x !== j ? 0.34 : j ? 1 : 0.45,
                    background:
                      top < 51
                        ? "linear-gradient(#ff8c35,#ff3b9a " +
                          (51 - top) +
                          "px,#b4e6ff " +
                          (51 - top) +
                          "px)"
                        : x === j || j === 15
                          ? "#0096ff"
                          : "#b4e6ff",
                  }}
                >
                  {hi >= 4 && <i />}
                </div>
              );
            })}
        {selected &&
          (dots
            ? tip(
                24 + x * 19.23,
                5 + y * 16.3,
                <>
                  <div>
                    <i style={{ background: colors[y] }} />
                    {tools[y]}
                  </div>
                  <div>
                    <span>Day {day(x)}</span> {amount(x, y)} calls
                  </div>
                </>,
              )
            : tip(
                23 + x * 16.87,
                Math.max(-18, Math.round(70 - vals[1] * 21)),
                <>
                  <div>
                    {aiPad(day(x))}:00 <span>· {vals[0]} runs</span>
                  </div>
                  <div>
                    <span>p95</span> {vals[1].toFixed(1)}s
                  </div>
                  <div>
                    <span>p50</span>{" "}
                    {vals[2] >= 1000
                      ? (vals[2] / 1000).toFixed(1) + "s"
                      : vals[2] + "ms"}
                  </div>
                </>,
                116,
              ))}
        {(selected ? [x] : dots ? [1, 5, 9, 13] : [3, 7, 11, 15]).map((j) => (
          <span
            key={j}
            style={{
              left: dots ? 24 + j * 19.23 : 23 + j * 16.87,
              color: selected ? "#333" : "",
            }}
          >
            {aiPad(day(j))}
          </span>
        ))}
      </div>
    </>
  );
}

function Gate() {
  const [v, S] = state(85),
    [pt, P] = state(null);
  const cols = [
    0, 0, 0, 1, 2, 1, 2, 2, 2, 1, 1, 1, 2, 2, 1, 1, 2, 1, 2, 2, 4, 4, 4, 4, 4,
    5, 6, 7, 6,
  ];
  const n = cols.reduce(
      (a, k, j) => a + (j >= Math.round((v - 50) * 0.56) ? k : 0),
      0,
    ),
    sum = cols.reduce((a, b) => a + b, 0),
    x = (v - 50) * 2 + "%";
  return (
    <Grid
      s={{
        gridTemplateColumns: "1fr 294px 1fr",
        gap: 22,
        alignItems: "center",
        fontSize: 12,
      }}
    >
      <Box s={{ gap: 8, padding: 10 }}>
        <Head a="Gmail" b="Just came in" icon={<Brand n={4} />} />
        <V c="soft">
          <b>Change my address</b>Move order #5240 to the new address.
        </V>
        <Head a="intent · update">
          <b>0.86</b>
        </Head>
      </Box>
      <Box s={{ padding: 8, gap: 8 }}>
        <Head a="Jev" b="Reads the intent" icon={<Bot z={24} />}>
          <small>{sum} decisions</small>
        </Head>
        <V c="soft" s={{ padding: 10 }}>
          <R>
            <span style={{ color: col[2] }}>Human review</span>
            {space}
            <b className="blue">On its own</b>
          </R>
          <div style={{ height: 116, position: "relative" }}>
            <div
              style={{
                position: "absolute",
                bottom: 0,
                display: "flex",
                gap: 2,
                width: "100%",
                alignItems: "end",
              }}
            >
              {cols.map((h, j) => (
                <V key={j} s={{ gap: 2, flex: 1 }}>
                  {series(h, (k) => (
                    <i
                      key={k}
                      style={{
                        height: 7,
                        background:
                          j >= Math.round((v - 50) * 0.56)
                            ? "#83c8ff"
                            : "#ff809d",
                        transition: "background 220ms",
                      }}
                    />
                  ))}
                </V>
              ))}
            </div>
            <div
              style={{
                position: "absolute",
                height: "100%",
                left: x,
                borderLeft: "1px solid " + col[0],
              }}
            >
              <b
                style={{
                  display: "block",
                  background: col[0],
                  color: "white",
                  padding: "1px 4px",
                  borderRadius: 5,
                  translate: "-50% 0",
                }}
              >
                {(v / 100).toFixed(2)}
              </b>
            </div>
            <input
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                margin: 0,
                opacity: 0,
                cursor: "ew-resize",
              }}
              type="range"
              aria-label="Confidence threshold"
              min=".5"
              max="1"
              step=".01"
              value={v / 100}
              onChange={(e) => S(Math.round(+e.target.value * 100))}
            />
          </div>
          <R>
            0.50{space}0.75{space}1.00
          </R>
        </V>
        <Grid n={3} s={{ gap: 5 }}>
          {map("Automated|Accuracy|Caught", (s, j) => (
            <Box key={s} s={{ padding: 8, gap: 3 }}>
              <small>{s}</small>
              <b key={v} className="appear">
                {
                  [
                    Math.round((n / sum) * 100) + "%",
                    Math.min(100, 15 + v) + "%",
                    Math.min(10, Math.floor(v / 8)) + " of 10",
                  ][j]
                }
              </b>
            </Box>
          ))}
        </Grid>
      </Box>
      <V>
        {["On its own", "Human review"].map((s, j) => (
          <Box
            key={s}
            s={{
              padding: 12,
              borderColor: (v <= 86 ? 0 : 1) === j ? col[0] : line,
              transition: "border-color 520ms",
            }}
          >
            <Head a={s} b={j ? "Support team" : "Refund, reply"}>
              <b>{j ? sum - n : n}</b>
            </Head>
          </Box>
        ))}
      </V>
    </Grid>
  );
}

const railMenus = {
  1: [
    ["", "Agents|Runs|Approvals|Schedules"],
    ["Pinned agents", "Lead qualifier|Invoice logger"],
  ],
  4: [
    ["", "Home|Workflows|Runs|Connections|Templates"],
    [
      "Pinned",
      "New lead to HubSpot|Triage support emails|Stripe refunds to Slack|Weekly digest to Notion|Invoice sync",
    ],
  ],
  12: [
    ["", "Models|Knowledge bases|Deployments|Agents|Usage & billing"],
    ["Environments", "Production|Staging|Private cloud|Sandbox"],
  ],
  14: [
    ["", "Sources|Projects|Alerts"],
    [
      "Urban mobility",
      "Interview notes|Evidence board|Survey results|Ask this project",
    ],
    [
      "Recent",
      "Bike lanes and local shops|Congestion charge, year one|Night bus demand|Parking fees and footfall|School streets pilot",
    ],
  ],
  17: [
    ["", "Inbox|Assigned to me|Mentions|Agent drafts"],
    ["Views", "All conversations|Open|Snoozed|Waiting on customer"],
    ["Channels", "Email|Slack Connect|HubSpot tickets"],
    ["Team", "Mara Quinn|Theo Berg|Lena Vogt"],
  ],
};
function HourlyRuns({ runs }) {
  const [point, K] = state(null);
  const samples = [
    3,
    2,
    2,
    1,
    2,
    4,
    7,
    11,
    15,
    17,
    16,
    14,
    17,
    19,
    18,
    16,
    14,
    12,
    10,
    8,
    6,
    5,
    4,
    runs - 223,
  ];
  const time = (n) => String(n % 24).padStart(2, "0") + ":00";
  return (
    <V
      c="hourlyRuns"
      role="group"
      tabIndex={0}
      aria-label={
        runs +
        " runs in the last 24 hours, 1 with retries. Arrow keys read each hour"
      }
      onPointerLeave={() => K(null)}
      onBlur={() => K(null)}
      onKeyDown={(e) => {
        if (
          !["ArrowLeft", "ArrowRight", "Home", "End", "Escape"].includes(e.key)
        )
          return;
        e.preventDefault();
        e.stopPropagation();
        K(
          e.key === "Escape"
            ? null
            : e.key === "Home"
              ? 0
              : e.key === "End"
                ? 23
                : Math.min(
                    23,
                    Math.max(
                      0,
                      (point ?? 23) + (e.key === "ArrowLeft" ? -1 : 1),
                    ),
                  ),
        );
      }}
    >
      <R>
        <small>Last 24 hours</small>
        {space}
        <small>
          <i className="runStatus" />
          Healthy
        </small>
      </R>
      <div className="chartBars">
        <div
          className="chartHint"
          aria-hidden={point == null}
          style={{
            left:
              "clamp(0px,calc(" +
              (((point ?? 23) + 0.5) * 100) / 24 +
              "% - 66px),100% - 132px)",
            opacity: point == null ? 0 : 1,
            translate: point == null ? "0 5px" : "0 0",
          }}
        >
          {point != null && (
            <>
              <b>
                {time(point)}–{time(point + 1)}
                {point === 23 ? " · now" : ""}
              </b>
              <div>
                {samples[point]} {samples[point] === 1 ? "run" : "runs"}
              </div>
              <small>{point === 9 ? "With retries" : "No retries"}</small>
            </>
          )}
        </div>
        {samples.map((n, j) => (
          <div
            key={j}
            onPointerEnter={() => K(j)}
            style={{ opacity: point === null || point === j ? 1 : 0.38 }}
          >
            <i
              style={{
                height: Math.min(n * 2.4, 48),
                background: j === 9 ? "#f72c99" : "#0796fe",
              }}
            />
          </div>
        ))}
      </div>
      <R s={{ justifyContent: "space-between" }}>
        {["00", "06", "12", "18", "23"].map((s) => (
          <small key={s}>{s}</small>
        ))}
      </R>
      <R>
        <span>{runs} runs</span>
        {space}
        <small>1 retry</small>
      </R>
    </V>
  );
}
function BlockRail({ i }) {
  const groups = railMenus[i],
    initial = {
      1: "Lead qualifier",
      4: "New lead to HubSpot",
      12: "Production",
      14: "Interview notes",
      17: "Inbox",
    }[i];
  const [active, A] = state(initial),
    [closed, C] = state(false),
    [fold, F] = state({}),
    [off, O] = state({ "Invoice logger": true }),
    [hidden, H] = state(false),
    [tab, T] = state("Home");
  const [total, count] = state(225),
    [amount, inc] = state([214, 41]);
  useEffect(() => {
    if (i !== 1) return;
    let j = 0;
    const timer = setInterval(() => {
      count((n) => n + 1);
      let k = j++ % 2;
      if (!off[["Lead qualifier", "Invoice logger"][k]])
        inc((a) => a.map((x, m) => x + (k === m ? 1 : 0)));
    }, 2400);
    return () => clearInterval(timer);
  }, [off, i]);
  const toggleFocus = useRef(null),
    restoreFocus = useRef(false);
  useLayoutEffect(() => {
    if (restoreFocus.current) {
      toggleFocus.current?.focus({ preventScroll: true });
      restoreFocus.current = false;
    }
  }, [closed]);
  const noop = () => {};
  const close = (
    <B
      ref={toggleFocus}
      c="flat"
      style={
        closed
          ? {
              position: "absolute",
              left: 15,
              top: 14,
              zIndex: 3,
              visibility: "visible",
            }
          : undefined
      }
      aria-label={closed ? "Open sidebar" : "Close sidebar"}
      aria-expanded={!closed}
      act={() => {
        restoreFocus.current = true;
        C(!closed);
      }}
    >
      <G n={10} />
    </B>
  );
  const action = (name, icon) => (
    <B c="flat" aria-label={name} act={noop}>
      <G n={icon} z={15} />
    </B>
  );
  const search = action("Search", 0);
  const profile =
    i === 14 ? "Nora Lind Policy lab" : i === 12 ? "Account menu" : "Settings";
  const [person, job] = {
    1: ["Mara Quinn", "Ops lead"],
    4: ["Jonas Weber", "Ops lead"],
    12: ["Theo Berg", "Platform admin"],
    14: ["Nora Lind", "Policy lab"],
    17: ["Sofia Reyes", "Support lead"],
  }[i];
  const primary =
    i === 4
      ? "New workflow"
      : i === 14
        ? "Start a brief ⌘ N"
        : i === 1
          ? "Find an agent"
          : "";
  const isEnv = split(groups[1][1]).includes(active);
  const section = {
    1: "Agents",
    4: isEnv ? "Workflows" : "Automations",
    12: tab === "Ask" ? "Ask" : isEnv ? "Environments" : "Platform",
    14: "Urban mobility",
    17: "Support",
  }[i];
  const brand = (
    <>
      <i className="railBrand" />
      <b>affectUI</b>
      {i === 4 && <small>Pro</small>}
    </>
  );
  const toggle = (s, label) => (
    <label className="railSwitch">
      <input
        role="switch"
        aria-labelledby={s === "scout" ? "research-mode-" + i : undefined}
        type="checkbox"
        checked={!off[s]}
        aria-label={label}
        onChange={() => O({ ...off, [s]: !off[s] })}
      />
      <i />
    </label>
  );
  const badges = {
    1: { Agents: 8, Approvals: 2, Schedules: 5 },
    4: { Workflows: 12, Runs: 2, Connections: 9 },
    12: {
      Models: 12,
      "Knowledge bases": 6,
      Deployments: 1,
      Agents: 4,
      Production: "v2.4 Live",
      Staging: "Deploying",
    },
    14: {
      Sources: 126,
      Alerts: 2,
      "Interview notes": 12,
      "Evidence board": 27,
      "Survey results": 4,
      "Ask this project": "⌘ J",
    },
    17: {
      Inbox: 12,
      "Assigned to me": 5,
      Mentions: "●",
      "Agent drafts": 6,
      Open: 24,
      Snoozed: 8,
      "Waiting on customer": 5,
      Email: "●",
      "Slack Connect": 3,
      "HubSpot tickets": 7,
      "Mara Quinn": 4,
      "Theo Berg": 2,
    },
  };
  const workflow = [
    "6 succeeded, 1 failed, 1 running",
    "7 succeeded, 1 running",
    "7 succeeded, 1 skipped",
    "5 succeeded, 2 failed, 1 skipped",
  ];
  const item = (s, j, g, heading) => {
    const status = heading === "Team" ? ["online", "away", "offline"][j] : "";
    const badge =
      heading === "Recent" ? ["8m", "2h", "1d", "3d", "1w"][j] : badges[i][s];
    const flow = i === 4 && g === 1,
      agent = i === 1 && g === 1;
    const label = status
      ? s + ", " + status
      : badge === "●"
        ? s + ", unread"
        : s === "Runs" && i === 4
          ? "Runs, running now, 2"
          : flow
            ? s + (j === 4 ? ". paused" : ". Last runs: " + workflow[j])
            : s;
    return (
      <R key={s} c={agent ? "agentRow" : ""} s={{ gap: 1 }}>
        <B
          c={"grow railItem " + (s === active ? "sel" : "flat")}
          title={badge && label === s ? s : undefined}
          aria-label={
            closed
              ? status || flow
                ? label
                : s === "Production"
                  ? "Production, Live"
                  : s === "Inbox"
                    ? "Inbox, 12"
                    : s
              : badge && label === s
                ? undefined
                : label
          }
          aria-current={s === active ? "page" : undefined}
          act={() => A(s)}
          style={{ "--in": agent ? "200ms" : "150ms", "--out": "150ms" }}
        >
          {agent ? (
            <Bot n={j + 1} />
          ) : status ? (
            <Face n={j} z={17} />
          ) : heading === "Recent" ? null : flow ? (
            <Brand n={j} z={15} />
          ) : (
            <G n={[2, 5, 13, 14, 8, 1, 30, 7][(j + g * 3) % 8]} z={15} />
          )}
          <span className="trunc">{s}</span>
          {space}
          {badge === "●" ? (
            <i
              style={{
                background: col[6],
                borderRadius: 8,
                width: 6,
                height: 6,
              }}
            />
          ) : (
            badge && <small>{badge}</small>
          )}
          {flow &&
            (j === 4 ? (
              <small>Paused</small>
            ) : (
              <R s={{ gap: 2 }}>
                {series(8, (k) => (
                  <i
                    key={k}
                    style={{
                      width: 2,
                      height: 12,
                      borderRadius: 2,
                      background:
                        k === j + 1 && j !== 1
                          ? j === 2
                            ? line
                            : "#f53295"
                          : "#0899ff",
                    }}
                  />
                ))}
              </R>
            ))}
        </B>
        {agent && (
          <>
            {toggle(s, s + " on")}
            <R c="agentBottom">
              {series(3 - j, (k) => (
                <Brand n={j * 3 + k} z={14} />
              ))}
              {space}
              <small>{off[s] ? "Paused" : amount[j] + " runs"}</small>
            </R>
          </>
        )}
        {s === "All conversations" && (
          <B
            aria-label={(hidden ? "Show" : "Hide") + " All conversations"}
            aria-expanded={!hidden}
            c="flat"
            act={() => H(!hidden)}
          >
            <i className="railArrow" />
          </B>
        )}
        {s === "Projects" && action("New project", 3)}
      </R>
    );
  };
  function disclosure(key, collapsed, children) {
    return (
      <div
        className="railFold"
        key={key}
        inert={collapsed}
        aria-hidden={collapsed}
        style={{
          gridTemplateRows: collapsed ? "0fr" : "1fr",
          opacity: collapsed ? 0 : 1,
        }}
      >
        <div>{children}</div>
      </div>
    );
  }
  return (
    <R
      c="railBlock"
      s={{
        alignItems: "stretch",
        position: "relative",
        height: 760,
        gap: 0,
        width: 722,
        margin: "auto",
      }}
    >
      <V c="railDock" s={{ width: closed ? 0 : 258 }}>
        <V
          s={{ width: 258, padding: 10, gap: 5, height: "100%" }}
          data-folded={closed}
        >
          <R>
            {i === 17 || i === 14 ? (
              <R s={{ paddingLeft: 6 }}>{brand}</R>
            ) : (
              <B
                c="flat"
                aria-label={
                  i === 4 ? "affectUI, Pro. Switch workspace" : "affectUI"
                }
                act={noop}
              >
                {brand}
              </B>
            )}
            {space}
            {i === 12 && action("Notifications, 3 unread", 30)}
            {[12, 17].includes(i) && search}
            {close}
          </R>
          {primary && (
            <R>
              <B
                c="grow"
                dark={i !== 1}
                title={i === 1 ? primary : undefined}
                aria-label={i === 1 ? undefined : primary}
                act={noop}
              >
                <G n={i === 1 ? 0 : 3} />
                {primary}
                {i === 1 && (
                  <>
                    {space}
                    <small>/</small>
                  </>
                )}
              </B>
              {i !== 1 && search}
            </R>
          )}
          {i === 12 && (
            <R
              role="tablist"
              onKeyDown={(e) => {
                if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
                e.preventDefault();
                e.stopPropagation();
                T(tab === "Ask" ? "Home" : "Ask");
                e.currentTarget.querySelector("[aria-selected=false]")?.focus();
              }}
            >
              {["Home", "Ask"].map((s) => (
                <B
                  key={s}
                  c={"grow " + (s === tab ? "sel" : "flat")}
                  role="tab"
                  aria-label={s}
                  tabIndex={tab === s ? 0 : -1}
                  aria-selected={s === tab}
                  act={() => T(s)}
                >
                  <G n={s === "Home" ? 2 : 5} />
                  {s}
                </B>
              ))}
            </R>
          )}
          <V c="railScroll">
            {groups.map(([heading, items], g) => {
              const rows = split(items).map((s, j) => item(s, j, g, heading));
              return (
                <V key={g} s={{ gap: 1 }}>
                  {heading && (
                    <R s={{ paddingTop: 8 }}>
                      {i === 17 || heading === "Urban mobility" ? (
                        <B
                          c="flat"
                          aria-label={heading}
                          aria-expanded={!fold[g]}
                          act={() => F({ ...fold, [g]: !fold[g] })}
                        >
                          <small>{heading}</small>
                          <i className="railArrow" />
                        </B>
                      ) : (
                        <small style={{ paddingLeft: 8 }}>{heading}</small>
                      )}
                      {space}
                      {i === 1
                        ? action("Filter agents", 18)
                        : i === 4
                          ? action("Add workflow", 3)
                          : i === 12
                            ? action("New environment", 3)
                            : heading === "Recent"
                              ? action("All research", 21)
                              : null}
                    </R>
                  )}
                  {disclosure(
                    g,
                    !!fold[g] || (closed && i === 14 && g === 1),
                    heading === "Views" ? (
                      <>
                        {rows[0]}
                        {disclosure("conversations", hidden, rows.slice(1))}
                      </>
                    ) : (
                      rows
                    ),
                  )}
                </V>
              );
            })}
          </V>
          {i === 1 && <HourlyRuns runs={total} />}
          {i === 4 && (
            <V c="railBox">
              <R>Task runs{space}8,420 / 10,000</R>
              <progress max={10000} value={8420} />
              <R>
                <small>Resets Jan 1</small>
                {space}
                <B c="flat" act={noop}>
                  Upgrade
                </B>
              </R>
            </V>
          )}
          {i === 12 && (
            <>
              <B title="GPU hours · 62%" act={noop}>
                GPU hours <small>Dec</small>
                {space}62%
              </B>
              {map("Documentation|Support", (s) => (
                <B
                  key={s}
                  c={"railItem " + (active === s ? "sel" : "flat")}
                  aria-current={active === s ? "page" : undefined}
                  act={() => A(s)}
                >
                  {s}
                </B>
              ))}
            </>
          )}
          {i === 14 && (
            <V c="railBox">
              <B c="flat" aria-label="126 sources" act={noop}>
                <Brand n={1} />
                <Brand n={3} />
                {space}126 sources
              </B>
              <R>
                <B c="flat" act={noop}>
                  Scout 2
                </B>
                {space}
                <small id={"research-mode-" + i}>Deep research</small>
                {toggle("scout", undefined)}
              </R>
            </V>
          )}
          {i === 17 && (
            <B
              c="railBox"
              aria-label="First reply, 4m median. 41 on time, 3 at risk, 1 breached"
              act={noop}
            >
              <R>First reply{space}4m median</R>
              <progress max={45} value={41} />
              <small>3 at risk　 1 breached</small>
            </B>
          )}
          <R c="railAccount">
            <Face n={i} z={29} />
            <V s={{ gap: 1 }}>
              <b>{person}</b>
              <small>{job}</small>
            </V>
            {space}
            {action(profile, 4)}
          </R>
        </V>
      </V>
      <V
        c="grow"
        s={{ padding: 31, paddingLeft: closed ? 60 : 31, gap: 8, minWidth: 0 }}
      >
        <small>{section}</small>
        <b className="big">
          {["Documentation", "Support"].includes(active)
            ? "Production"
            : active}
        </b>
        <V key={active} c="railLines">
          {[355, 326, 340, 230, 0, 335, 294, 347, 186].map((w, j) => (
            <div
              key={j}
              style={{
                height: 8,
                borderRadius: 4,
                background: line,
                opacity: 0.55,
                width: w,
              }}
            />
          ))}
        </V>
      </V>
    </R>
  );
}

const weeklyNow = [82, 86, 84, 89, 91, 94, 93, 97, 134, 104, 102, 106, 109];
const weeklyPrior = [74, 75, 73, 77, 78, 79, 81, 80, 84, 86, 85, 88, 90];
const monthlyValues = [366, 399, 430, 452, 468, 490];
const monthNames = split("Jul|Aug|Sep|Oct|Nov|Dec");
const dollars = (n) =>
  n >= 1000 ? "$" + Number((n / 1000).toFixed(2)) + "M" : "$" + n + "K";
const changePct = (n, b) =>
  ((n / b - 1) * 100 >= 0 ? "+" : "") + ((n / b - 1) * 100).toFixed(1) + "%";
function RevenueAsk({ ask, back, send }) {
  const field = useRef(null);
  useLayoutEffect(() => {
    field.current?.focus({ preventScroll: true });
    const dismiss = (e) => {
      if (field.current && !field.current.parentNode.contains(e.target))
        back(false);
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, []);
  return (
    <form
      role="dialog"
      className="revAsk"
      aria-label={"Ask about " + ask.title}
      style={{ left: Math.min(79, Math.max(21, ask.x)) + "%" }}
      onSubmit={(e) => {
        e.preventDefault();
        const text = field.current.value.trim();
        if (text) {
          back(false);
          send(text, ask);
        }
      }}
    >
      <input
        ref={field}
        aria-label={"Ask about " + ask.title + " – " + ask.sub}
        placeholder={"Ask about " + ask.title + "…"}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.preventDefault();
            e.stopPropagation();
            back(true);
          }
        }}
      />
    </form>
  );
}
function RevenueRange({
  start = 0,
  end = 12,
  monthly = false,
  send,
  initial = true,
  spend = false,
  plan = 0,
}) {
  const [pointed, Pointed] = state(false);
  const uid = useId(),
    group = useRef(null),
    anchor = useRef(null),
    moved = useRef(false);
  const last = monthly || plan ? 5 : end - start;
  const baseline = plan ? 0 : initial ? (monthly ? 2 : 8) : 0;
  const [index, SetIndex] = state(baseline),
    [range, Select] = state(null),
    [ask, Ask] = state(null),
    [keyboard, Keys] = state(false);
  const items = plan
    ? costTimeline(plan)
    : (spend ? costsNow : monthly ? monthlyValues : weeklyNow).slice(
        start,
        start + last + 1,
      );
  const prior = plan
    ? costTimeline(48.2)
    : spend
      ? costsBefore.slice(start, end + 1)
      : monthly
        ? items.map(() => 450)
        : weeklyPrior.slice(start, end + 1);
  const title = (j) =>
    plan
      ? ["Dec", "Jan", "Feb", "Mar", "Apr", "May"][j]
      : spend
        ? "W" + (36 + start + j)
        : monthly
          ? monthNames[start + j]
          : "W" + (27 + start + j);
  const point = (j) => (j / last) * 660;
  const interval = plan
    ? 40
    : spend
      ? initial
        ? 15
        : Math.max(
            1,
            Math.ceil((Math.max(...items) - Math.min(...prior)) / 2) + 1,
          )
      : monthly
        ? 150
        : initial
          ? 50
          : Math.max(
              10,
              Math.ceil((Math.max(...items) - Math.min(...prior)) / 20) * 5,
            );
  const max = plan
    ? 80
    : spend
      ? initial
        ? 30
        : Math.ceil(Math.max(...items) / interval) * interval
      : monthly
        ? 600
        : initial
          ? 150
          : Math.ceil(Math.max(...items) / 10) * 10;
  const y = (v) => (183 * (max - v)) / (interval * 2);
  const path = (values, from = 0, to = last) =>
    values
      .map((v, j) =>
        j >= from && j <= to
          ? (j === from ? "M" : "L") + point(j) + " " + y(v)
          : "",
      )
      .join("");
  const heading = plan
    ? "Monthly AI spend · today's path against the plan"
    : spend
      ? initial
        ? "Weekly AI spend · the last 12 weeks against the 12 before · eval run in W44"
        : "Weekly AI spend · " + title(0) + " – " + title(last)
      : monthly
        ? "Monthly revenue · forecast from 18 months of history"
        : initial
          ? "Weekly revenue · Q3 2026 against Q3 2025 · back to school in W35"
          : "Weekly revenue · " + title(0) + " – " + title(last);
  const at = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    return Math.min(
      last,
      Math.max(0, Math.round((last * (e.clientX - r.left)) / r.width)),
    );
  };
  const reset = (focus = true) => {
    moved.current = false;
    anchor.current = null;
    Select(null);
    Ask(null);
    SetIndex(baseline);
    if (focus) {
      group.current?.focus({ preventScroll: true });
      Keys(true);
    }
  };
  function open(a, b) {
    const lo = Math.min(a, b),
      hi = Math.max(a, b);
    const total = (series) =>
      series.slice(lo, hi + 1).reduce((a, v) => a + v, 0);
    const n = total(items),
      old = total(prior);
    const sub = spend
      ? costK(n) + " · " + changePct(n, old) + " on the weeks before"
      : dollars(n) +
        (monthly
          ? hi > 2
            ? " · partly forecast"
            : ""
          : " · " + changePct(n, old) + " on last year");
    anchor.current = null;
    SetIndex(baseline);
    Select([lo, hi]);
    Ask({
      title: title(lo) + (lo === hi ? "" : " – " + title(hi)),
      x: ((lo + hi) * 50) / last,
      sub,
      kind: monthly ? "months" : "weeks",
      lo: start + lo,
      hi: start + hi,
      n,
      old,
    });
  }
  const key = (e) => {
    if (plan && ["Escape", "Enter"].includes(e.key)) return;
    if (
      !["Escape", "Home", "End", "ArrowRight", "ArrowLeft", "Enter"].includes(
        e.key,
      )
    )
      return;
    e.preventDefault();
    e.stopPropagation();
    Keys(true);
    if (e.key === "Escape") return reset();
    if (e.key === "Enter") {
      if (!moved.current) return;
      if (range) open(range[0], index);
      else Select([index, index]);
      return;
    }
    const j =
      e.key === "Home"
        ? 0
        : e.key === "End"
          ? last
          : Math.max(
              0,
              Math.min(last, index + (e.key === "ArrowLeft" ? -1 : 1)),
            );
    moved.current = true;
    SetIndex(j);
    if (range) Select([range[0], j]);
  };
  const rows = plan
    ? [
        ["With the plan", costK(items[index])],
        ["Today's path", costK(prior[index])],
      ]
    : spend
      ? [
          ["Now", costK(items[index])],
          ["Before", costK(prior[index])],
        ]
      : monthly
        ? index > 2
          ? [
              ["Revenue", "—"],
              ["Forecast", dollars(items[index])],
              ["Target", "$450K"],
            ]
          : [
              ["Revenue", dollars(items[index])],
              ["Target", "$450K"],
              ["Forecast", index === 2 ? "$430K" : "—"],
            ]
        : [
            ["This year", dollars(items[index])],
            ["Last year", dollars(prior[index])],
          ];
  const pos = point(index),
    top = y(items[index]),
    ticks = [0, Math.round(last / 2), last];
  return (
    <div className="revenuePlot">
      <div className="revLegend">
        {heading}
        <i />
        {(plan
          ? ["Today's path", "With the plan"]
          : spend
            ? ["Now", "Before"]
            : monthly
              ? ["Revenue", "Forecast", "Target"]
              : ["This year", "Last year"]
        ).map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
      <div className="revData">
        {[0, 1, 2].map((j) => (
          <span key={j} style={{ top: j * 50 + "%" }}>
            {(plan || spend ? costK : dollars)(max - j * interval)}
          </span>
        ))}
        <div
          className="revScale"
          role="group"
          aria-label={heading + " – use the arrow keys to read the values"}
          tabIndex={0}
          ref={group}
          onKeyDown={key}
          onFocus={(e) => {
            if (
              !moved.current &&
              e.currentTarget.matches(":focus-visible") &&
              document.activeElement === e.currentTarget
            )
              Keys(false);
          }}
          onBlur={() => Keys(false)}
          onPointerDown={(e) => {
            if (plan || e.button !== 0) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            const j = at(e);
            anchor.current = j;
            Select([j, j]);
            SetIndex(baseline);
            Keys(false);
          }}
          onPointerMove={(e) => {
            if (plan) Pointed(true);
            if (ask) return;
            const j = at(e);
            moved.current = true;
            if (anchor.current !== null) Select([anchor.current, j]);
            else if (!range) SetIndex(j);
          }}
          onPointerLeave={() => {
            if (plan) Pointed(false);
            if (!plan && anchor.current === null && !range) {
              moved.current = false;
              SetIndex(baseline);
            }
          }}
          onPointerCancel={() => reset(false)}
          onPointerUp={(e) => {
            if (anchor.current !== null) open(anchor.current, at(e));
          }}
        >
          <svg
            preserveAspectRatio={plan ? "none" : undefined}
            viewBox="0 0 660 183"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={uid} x1="0" y1="0" x2="0" y2="1">
                <stop stopColor="#298eff" stopOpacity=".21" />
                <stop offset="1" stopColor="#2a9eff" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[0, 91.5, 183].map((v) => (
              <path key={v} d={"M0 " + v + "h660"} stroke="#0001" />
            ))}
            {!monthly && (
              <path
                d={path(items) + "L660 183H0Z"}
                fill={"url(#" + uid + ")"}
              />
            )}
            <path
              d={path(prior)}
              fill="none"
              stroke={monthly ? "#078948" : "#999"}
              strokeDasharray="4 2"
            />
            <path
              d={path(items, 0, monthly ? 2 : last)}
              fill="none"
              stroke="#008aff"
              strokeWidth="1.2"
            />
            {monthly && (
              <path
                d={path(items, 2)}
                fill="none"
                stroke="#008aff"
                strokeDasharray="4 2"
              />
            )}
            {!range && (!plan || keyboard || pointed) && (
              <g>
                <path d={"M" + pos + " -4v191"} stroke="#0002" />
                {[prior, items].map((values, j) => (
                  <circle
                    key={j}
                    cx={pos}
                    cy={y(values[index])}
                    r={j ? 4.5 : 3.5}
                    fill={j ? "#008aff" : monthly ? "#078948" : "#999"}
                    stroke="white"
                    strokeWidth={2}
                  />
                ))}
              </g>
            )}
          </svg>
          {range && (
            <div
              className="revBrush"
              style={{
                left: Math.max(0, point(Math.min(...range)) - 17),
                right: Math.max(0, 660 - point(Math.max(...range)) - 17),
              }}
            />
          )}
          <div
            className="revTip"
            role="status"
            style={{
              opacity: range || (plan && !keyboard && !pointed) ? 0 : 1,
              left: pos + 13,
              transform: pos > 390 ? "translateX(-173px)" : "translateX(0)",
              top: Math.min(87, Math.max(-8, top - 53)),
            }}
          >
            <b>{title(index)}</b>
            {rows.map(([k, v]) => (
              <div key={k}>
                <span>{k}</span> <span>{v}</span>
              </div>
            ))}
          </div>
        </div>
        {ask && <RevenueAsk ask={ask} send={send} back={reset} />}
        <div className="revTicks">
          {ticks.map((j) => (
            <span
              key={j}
              style={{
                left: point(j),
                transform: j
                  ? "translateX(" + (j === last ? -100 : -50) + "%)"
                  : "",
              }}
            >
              {title(j)}
            </span>
          ))}
        </div>
      </div>
      {!plan && (
        <div className="revHint">
          Drag across the chart to ask about those{" "}
          {monthly ? "months" : "weeks"}
          {keyboard ? " – or press Enter, move with ← →, then Enter again" : ""}
        </div>
      )}
    </div>
  );
}

const geoNames = split("Europe|North America|Asia-Pacific|Latin America");
const tierLabels = split("Business|Pro|Starter");
const regionsData = [
  [318, 196, 99],
  [236, 128, 57],
  [52, 74, 35],
  [9, 21, 14],
];
const revenueLabel = (n) => (n >= 100 ? "$" + n + "k" : "$" + n + ",000");
const regionBars = geoNames.map((name, i) => ({
  name,
  total: regionsData[i].reduce((a, b) => a + b),
  parts: regionsData[i]
    .map((total, j) => ({ name: tierLabels[j], total }))
    .sort((a, b) => b.total - a.total),
}));
const baseQuestions = split(
  "Split it by region|Forecast Q4|Why did week 35 jump?",
);
const churnQuestion = "What if churn doubles?";
function revenueReply(question, selection) {
  const fallback = baseQuestions.slice(0, 2);
  if (selection) {
    const { kind, title, n, old, lo, hi, parts } = selection;
    if (kind === "weeks") {
      const diff = changePct(n, old);
      return {
        time: lo === hi ? 680 : 750,
        body:
          title +
          " brought in " +
          dollars(n) +
          " (" +
          diff +
          " year over year). " +
          (lo <= 8 && hi >= 8
            ? "The back-to-school peak appears in week 35."
            : "Revenue grew steadily during that period."),
        numbers: [
          ["This year", dollars(n)],
          ["Last year", dollars(old)],
          ["Change", diff],
        ],
        line: hi !== lo ? { start: lo, end: hi, initial: false } : null,
        sources: ["Stripe"],
        options: fallback,
      };
    }
    if (kind === "months")
      return {
        time: 620,
        body:
          title +
          " totals " +
          dollars(n) +
          ". " +
          (hi > 2 ? "Estimates are less certain for later months. " : "") +
          monthlyValues.slice(lo, hi + 1).filter((x) => x >= 450).length +
          " of " +
          (hi - lo + 1) +
          " months meet the $450K target.",
        numbers: [
          ["Total", dollars(n)],
          ["Per month", dollars(Math.round(n / (hi - lo + 1)))],
        ],
        sources: ["Stripe", "Forecast model"],
        options: [churnQuestion],
      };
    const lead = parts[0];
    return {
      time: 690,
      body:
        title +
        " accounts for " +
        dollars(n) +
        ". " +
        lead.name +
        " leads with " +
        Math.round((lead.total / n) * 100) +
        "% of this revenue.",
      numbers: parts.map((p) => [p.name, dollars(p.total)]),
      bars: parts.map((p) => ({ ...p, parts: [p] })),
      label: title + " · " + (selection.parent || "Q3 2026"),
      sources: ["Stripe"],
      options: [fallback[1]],
    };
  }
  if (question === baseQuestions[0])
    return {
      body: "Europe accounts for nearly half of revenue. North America led growth at 31% quarter over quarter, while Asia-Pacific was flat.",
      bars: regionBars,
      sources: ["Stripe"],
      options: [fallback[1], "Which plans grew in North America?"],
      time: 720,
    };
  if (question === baseQuestions[1])
    return {
      body: "We expect $1.41M in Q4, with a likely range of $1.33M to $1.49M. Doubling churn could put the $1.35M goal at risk.",
      numbers: [
        ["Q4 forecast", "$1.41M", "+13.7% vs. last quarter"],
        ["Likely range", "$1.33–1.49M"],
        ["Chance to hit target", "78%"],
      ],
      line: { monthly: true },
      sources: ["Stripe", "Forecast model"],
      options: [churnQuestion, "Export as slides"],
      time: 680,
    };
  return {
    body: "This demo answers the sample questions. Connect your own revenue data to explore other questions.",
    options: fallback,
    time: 550,
  };
}
function RevenueBars({ rows, label, send, spend, desktop }) {
  const [active, SetActive] = state(0),
    [tip, Tip] = state(-1),
    [ask, Ask] = state(null);
  const refs = useRef([]),
    total = rows.reduce((a, x) => a + x.total, 0),
    max = spend
      ? [2000, 4000, 6000, 8000, 10000, 15000, 20000, 30000, 40000].find(
          (n) => n >= rows[0].total,
        ) || 40000
      : [12, 24, 40, 60, 80, 120, 160, 240, 400, 800].find(
          (x) => x >= rows[0].total,
        ) || 800;
  const amount = spend ? costFull : revenueLabel;
  const compact = (n) =>
    spend
      ? "$" + (n >= 10000 ? Math.round(n / 1000) : n / 1000) + "k"
      : "$" + n + "k";
  const selected = rows[tip];
  const x = (j) => (100 * (j + 0.5)) / rows.length;
  const back = (focus) => {
    Ask(null);
    if (focus) refs.current[active]?.focus({ preventScroll: true });
  };
  const pct = (v, all) => Math.round((v / all) * 100) + "%";
  const key = (e, j) => {
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      Tip(-1);
      return;
    }
    const n = {
      Home: 0,
      End: rows.length - 1,
      ArrowLeft: j - 1,
      ArrowRight: j + 1,
    }[e.key];
    if (n != null) {
      e.preventDefault();
      refs.current[Math.min(rows.length - 1, Math.max(0, n))].focus({
        preventScroll: true,
      });
    }
  };
  return (
    <>
      <div className="revBars">
        {spend ? (
          <div>
            {label || "November"} <b>{costFull(total)}</b>{" "}
            {rows === costProviders && <span>+ 22% since October</span>}
          </div>
        ) : (
          <div>
            {label || "Q3 2026"} <b>{label ? revenueLabel(total) : "$1.24M"}</b>{" "}
            {!label && <span>+18% since Q2</span>}
          </div>
        )}
        <div
          className="revColumns"
          role={desktop ? "group" : undefined}
          aria-label={desktop ? "Cost per company" : undefined}
        >
          {[max, max / 2, 0].map((n, j) => (
            <span key={n} style={{ top: 50 * j + "%" }}>
              {n
                ? spend
                  ? costK(n / 1000).toLowerCase()
                  : "$" + n + "k"
                : "$0"}
            </span>
          ))}
          {rows.map(({ name, total: n, parts }, j) => (
            <button
              key={name}
              ref={(el) => (refs.current[j] = el)}
              aria-label={name + ": " + amount(n)}
              tabIndex={active === j ? 0 : -1}
              onFocus={() => {
                SetActive(j);
                Tip(j);
              }}
              onBlur={() => Tip(-1)}
              onPointerEnter={() => Tip(j)}
              onPointerLeave={() => Tip(-1)}
              data-muted={(tip >= 0 && tip !== j) || undefined}
              onKeyDown={(e) => key(e, j)}
              onClick={() => {
                SetActive(j);
                Tip(-1);
                Ask({
                  kind: "bar",
                  x: x(j),
                  title: name,
                  n,
                  parts,
                  parent: label,
                  sub:
                    (spend ? costK(n / 1000) : dollars(n)) +
                    " · " +
                    pct(n, total) +
                    (spend ? " of spend" : " of revenue"),
                });
              }}
            >
              <span
                style={{
                  height: (n / max) * 100 + "%",
                  background:
                    rows === costProviders
                      ? ["#d97757", "#10b5a0", "#0088ff"][j]
                      : ["#0088ff", "#a050e9", "#0ab6a5", "#ffb100"][j],
                }}
              >
                <i>{compact(n)}</i>
                {parts
                  .slice()
                  .reverse()
                  .map((v, k) => (
                    <span
                      key={v.name}
                      style={{
                        height: (v.total / n) * 100 + "%",
                        background:
                          "rgba(255,255,255," +
                          Math.min(
                            0.86,
                            (parts.length - k - 1) *
                              (parts.length > 3 ? 0.18 : 0.35),
                          ) +
                          ")",
                      }}
                    />
                  ))}
              </span>
              <em>
                {rows === costProviders && (
                  <b
                    aria-hidden="true"
                    style={{ color: ["#d97757", "#777", "#0088ff"][j] }}
                  >
                    {["✳ ", "◎ ", "✦ "][j]}
                  </b>
                )}
                {name}
              </em>
            </button>
          ))}
          {selected && !ask && (
            <div
              role="tooltip"
              className="revTip"
              style={{
                left: "clamp(0px,calc(" + x(tip) + "% - 110px),100% - 220px)",
              }}
            >
              <b>{selected.name}</b>
              {selected.parts.map(({ name, total: n }) => (
                <div key={name}>
                  {name} <span>{pct(n, selected.total)}</span>{" "}
                  <span>{amount(n)}</span>
                </div>
              ))}
              <div>
                Total <span>{amount(selected.total)}</span>
              </div>
            </div>
          )}
          {ask && <RevenueAsk ask={ask} send={send} back={back} />}
        </div>
      </div>
      <div className="revHint">Click a bar to ask about it</div>
    </>
  );
}
function RevenueActions({ answer }) {
  const [copied, Copy] = state(false),
    [like, Like] = state(false),
    [retry, Retry] = state(0);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);
  const names = ["Copy answer", "Download chart", "Good answer", "Try again"];
  function act(j) {
    if (j === 0) {
      navigator.clipboard?.writeText(answer.body).catch(() => {});
      clearTimeout(timer.current);
      Copy(true);
      timer.current = setTimeout(() => Copy(false), 1600);
    }
    if (j === 2) Like(!like);
    if (j === 3) Retry((x) => x + 1);
  }
  return (
    <div className="revActions">
      {answer.sources && (
        <>
          From{" "}
          {answer.sources.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </>
      )}
      <i />
      {names.map((s, j) =>
        j === 1 && !answer.line && !answer.bars && !answer.plan ? null : (
          <button
            key={s}
            aria-label={s}
            data-tip={["Copy", "Download", "Good answer", "Try again"][j]}
            className={j === 2 && like ? "liked" : ""}
            onClick={() => act(j)}
          >
            {j === 1 ? (
              <svg
                aria-hidden="true"
                width="14"
                height="14"
                viewBox="0 0 20 20"
                stroke="currentColor"
                fill="none"
                strokeWidth="1.5"
              >
                <path d="M4 17h12M10 2v11m-4-4 4 4 4-4" />
              </svg>
            ) : j === 2 ? (
              <svg
                width="14"
                height="14"
                viewBox="0 0 20 20"
                stroke="currentColor"
                strokeWidth="1.4"
                fill={like ? "currentColor" : "none"}
                aria-hidden="true"
              >
                <path d="M2 9h3v8H2zm5 0L11 2c2 0 2 2 1 6h5q2 0 1 3l-2 6H7Z" />
              </svg>
            ) : (
              <span
                key={j === 3 ? retry : 0}
                className={j === 3 && retry ? "revAgain" : ""}
              >
                <G
                  n={j === 0 ? (copied ? 12 : 20) : j === 1 ? 15 : 16}
                  z={14}
                />
              </span>
            )}
          </button>
        ),
      )}
      {copied && <div className="revNotice">Copied</div>}
    </div>
  );
}
const revenueStart = {
  body: "Q3 revenue reached $1.24M, up 18% year over year. After steady growth in August, back-to-school sales lifted revenue about 12% above its earlier level.",
  numbers: [
    ["Revenue", "$1.24M", "+18.2% vs. last year"],
    ["New MRR", "$86K", "+9.4% vs. last year"],
    ["Churn", "2.1%", "−0.6% vs. last year"],
  ],
  line: {},
  options: baseQuestions,
  sources: ["Stripe", "HubSpot"],
};
function RevenueConversation({ screen = 15 }) {
  const spend = screen === 229;
  const [turns, Turns] = state([
      spend
        ? { question: "Where does our AI spend go?", answer: costStart }
        : {
            question: "How did revenue develop last quarter?",
            answer: revenueStart,
          },
    ]),
    [text, Text] = state(""),
    [progress, Progress] = state(-1),
    [sent, Sent] = state(false);
  const followUntil = useRef(0),
    followTimer = useRef(),
    scrollFrame = useRef(),
    scheduled = useRef(null),
    scroll = useRef(null),
    active = useRef(false),
    frame = useRef(null);
  const cancelAuto = () => {
    clearTimeout(scheduled.current);
    clearTimeout(followTimer.current);
    cancelAnimationFrame(scrollFrame.current);
    followUntil.current = 0;
  };
  function glide() {
    const el = scroll.current;
    if (!el) return;
    const start = performance.now(),
      from = el.scrollTop;
    cancelAnimationFrame(scrollFrame.current);
    function move(now) {
      const t = Math.min(1, Math.max(0, (now - start) / 330));
      el.scrollTop =
        from + (el.scrollHeight - el.clientHeight - from) * (1 - (1 - t) ** 3);
      if (t < 1) scrollFrame.current = requestAnimationFrame(move);
    }
    scrollFrame.current = requestAnimationFrame(move);
  }
  function wheel() {
    cancelAnimationFrame(scrollFrame.current);
    clearTimeout(followTimer.current);
    if (performance.now() < followUntil.current)
      followTimer.current = setTimeout(glide, 260);
  }
  useEffect(() => {
    scheduled.current = setTimeout(
      () => {
        send(spend ? costQuestions[0] : baseQuestions[0]);
        followUntil.current = performance.now() + 5300;
      },
      screen === 15 ? 2200 : 2010,
    );
    return () => {
      cancelAuto();
      cancelAnimationFrame(frame.current);
    };
  }, []);
  useLayoutEffect(() => {
    if (turns.length > 1 && scroll.current) {
      if (progress < 0) glide();
      else scroll.current.scrollTop = scroll.current.scrollHeight;
    }
  }, [turns, progress]);
  function send(question, selection) {
    if (active.current || !question.trim()) return;
    cancelAuto();
    active.current = true;
    const answer = (spend ? costResponse : revenueReply)(question, selection);
    Turns((a) => [...a, { question, answer, selection }]);
    Progress(0);
    const start = performance.now();
    const update = (now) => {
      const elapsed = now - start - (spend ? 1230 : 1400);
      if (elapsed >= (answer.time || 660)) {
        Progress(-1);
        active.current = false;
        return;
      }
      if (elapsed >= 0)
        Progress(
          1 +
            Math.floor(
              (elapsed / (answer.time || 660)) * answer.body.split(" ").length,
            ),
        );
      frame.current = requestAnimationFrame(update);
    };
    frame.current = requestAnimationFrame(update);
  }
  return (
    <div
      className={screen === 15 ? "revPage" : "revPage revDesktop"}
      onPointerDownCapture={cancelAuto}
      onKeyDownCapture={cancelAuto}
    >
      {" "}
      {screen !== 15 && (
        <div className="costTitle">
          {spend ? "AI spend in November" : "Q3 revenue review"}
        </div>
      )}
      <div className="revScroll" ref={scroll} onWheel={wheel}>
        {turns.map(({ question, answer, selection }, j) => {
          const loading = j === turns.length - 1 && progress >= 0;
          return (
            <div key={j} className="revTurn">
              <div className="revQ">
                {selection && (
                  <small>
                    {selection.title}
                    {selection.sub ? " · " + selection.sub : ""}
                  </small>
                )}
                {question}
              </div>
              <div className="revAnswer">
                <i aria-hidden="true" />
                {loading ? (
                  progress === 0 ? (
                    <span role="status">
                      {spend
                        ? "Reading your usage…"
                        : "Reading Stripe and HubSpot…"}
                    </span>
                  ) : (
                    answer.body
                      .split(" ")
                      .slice(0, progress - 1)
                      .join(" ")
                  )
                ) : (
                  answer.body
                )}
              </div>
              {!loading && (
                <>
                  {answer.numbers && (
                    <div className="revStats">
                      {answer.numbers.map(([label, value, d]) => (
                        <div key={label}>
                          {label}
                          <strong>{value}</strong>
                          {d && <span>{d}</span>}
                        </div>
                      ))}
                    </div>
                  )}
                  {answer.line && <RevenueRange {...answer.line} send={send} />}
                  {answer.bars && (
                    <RevenueBars
                      desktop={screen !== 15}
                      spend={spend}
                      rows={answer.bars}
                      label={answer.label}
                      send={send}
                    />
                  )}
                  {answer.plan && <SavingsPlan send={send} />}
                  <RevenueActions answer={answer} />
                  <div className="revChips">
                    {answer.options.map((n) => (
                      <button key={n} onClick={() => send(n)}>
                        {n}
                        <span aria-hidden="true">
                          <G n={7} z={11} />
                        </span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
      <Composer
        screen={screen}
        text={text}
        T={Text}
        send={() => {
          if (!active.current && text.trim()) {
            send(text.trim());
            Text("");
            Sent(true);
          }
        }}
      />
      <div className="revAnnounce" aria-live="polite">
        {sent ? "Message sent. " : ""}
        {progress === 0 ? "Working on it" : ""}
      </div>
    </div>
  );
}

function HandoffMap({ i }) {
  const [v, S] = state(0),
    fork = i === 209 || i === 22;
  return (
    <V>
      <Head a={title(i)}>
        <Tag n={v % 3} />
      </Head>
      <svg width="100%" viewBox="0 0 820 320">
        {series(6, (j) => (
          <g key={j}>
            <path
              d={"M0 " + (j * 50 + 48) + "h820"}
              stroke={line}
              strokeDasharray="3 4"
            />
            <text x={2} y={j * 50 + 26} fontSize="12" fill={muted}>
              {agents[j]}
            </text>
          </g>
        ))}
        {series(8, (j) => {
          const lane = fork
              ? [0, 0, 1, 2, 3, 4, 0, 0]
              : [0, 1, 3, 2, 3, 5, 4, 5],
            x = fork
              ? [100, 200, 320, 320, 320, 320, 610, 705][j]
              : 100 + j * 87,
            y = lane[j] * 50 + 8;
          return (
            <g key={j} onClick={() => S(j)} style={{ cursor: "pointer" }}>
              {j > 0 &&
                (fork && j === 6 ? (
                  series(4, (l) => (
                    <path
                      key={l}
                      d={
                        "M540 " +
                        (l * 50 + 75) +
                        " H565 Q580 " +
                        (l * 50 + 75) +
                        " 580 " +
                        (l * 50 + 60) +
                        " V40 Q580 25 595 25 H610"
                      }
                      stroke={col[l + 1]}
                      fill="none"
                    />
                  ))
                ) : (
                  <path
                    d={
                      "M" +
                      (fork ? (j === 7 ? 690 : j === 1 ? 180 : 280) : x - 18) +
                      " " +
                      ((fork ? 0 : lane[j - 1]) * 50 + 25) +
                      " H" +
                      (x - 10) +
                      "V" +
                      (y + 17) +
                      "H" +
                      x
                    }
                    fill="none"
                    stroke={col[j]}
                    strokeWidth="2"
                  />
                ))}
              <rect
                x={x}
                y={y}
                width={fork && j >= 2 && j <= 5 ? 220 : 76}
                height="32"
                fill={fork ? col[j] + "22" : paper}
                rx="5"
                stroke={v === j ? col[j] : line}
              />
              <text x={x + 5} y={y + 20} fontSize="11" fill={ink}>
                {fork && j >= 2 && j <= 5 ? jobs[j] : agents[j]}
              </text>
            </g>
          );
        })}
      </svg>
    </V>
  );
}

function TicketRouter() {
  const names = ["Billing", "Tech support", "Sales", "Support lead"];
  const models = ["Claude Sonnet", "GPT-5", "Gemini 2.5 Flash"];
  const colors = ["#aa6bff", "#24b7fc", "#54ce8d", "#666"];
  const tickets = [
    [
      "Refund for order #4821",
      "maria@northwind.io",
      "My order was charged twice. Please refund the extra payment.",
      [94, 12, 8, 5],
      "Refund",
      "Refunding order #4821",
    ],
    [
      "Can't log in after reset",
      "Jonas · Chat",
      "I reset my password but still cannot sign in.",
      [5, 90, 4, 8],
      "Login",
      "Checking the reset token",
    ],
    [
      "Pricing for 300 seats",
      "Acme · Ticket",
      "Could we get a quote for 300 users with SSO?",
      [18, 5, 92, 9],
      "Enterprise",
      "Drafting an offer for Acme",
    ],
    [
      "Delete all my data",
      "lena@fastmail.com",
      "Please erase the data associated with my account.",
      [19, 35, 5, 48],
      "Privacy",
      "Passing to the support lead",
    ],
    [
      "Invoice address change",
      "Kai · Chat",
      "Use the updated billing address on our next invoice.",
      [96, 0, 10, 0],
      "Invoice",
      "Updating the invoice address",
    ],
    [
      "API returns 502",
      "Bolt · Ticket",
      "Our production API calls return a gateway error.",
      [4, 88, 0, 0],
      "Outage",
      "Investigating the outage",
    ],
  ];
  const [held, Hold] = state(false),
    resuming = useRef(false);
  const [stage, Stage] = state(0),
    [focus, F] = state("in"),
    [picked, P] = state(-1),
    [open, O] = state(-1);
  const [moving, Moving] = state(-1),
    transfer = useRef(null);
  useEffect(() => () => clearTimeout(transfer.current), []);
  const [assign, Assign] = state({ 4: 0, 5: 1 }),
    [pending, Pending] = state(null),
    [notice, Notice] = state("");
  const view = useRef(null),
    nodes = useRef({}),
    origin = useRef(""),
    clock = useRef(null),
    human = useRef(null);
  const events = [
    0, 2130, 3850, 4475, 7370, 9090, 9360, 12610, 14330, 14960, 17850, 19570,
    23790,
  ];
  const curr = Math.floor((stage + 1) / 3),
    routing = stage % 3 === 1 && curr < 4,
    prev = curr - 1;
  const incoming = tickets[curr],
    group = (id) => assign[id] ?? id;
  const ready = stage >= 11;
  const waiting = [0, 1, 2, 3, 4, 5].filter(
    (j) => (j < curr || j >= 4) && group(j) === 3,
  );
  const queue = (id) =>
    [0, 1, 2, 3, 4, 5].filter(
      (j) =>
        j !== moving &&
        group(j) === id &&
        (j >= 4 || (j < curr && !(j === prev && stage % 3 === 2))),
    );
  const working = curr > 0 && !ready ? group(prev) : -1;
  const keys = [
    ...(!ready ? ["in"] : []),
    "router",
    ...[0, 1, 2].flatMap((j) => [
      "agent" + j,
      ...queue(j).map((v) => "ticket" + v),
    ]),
  ];
  const tab = keys.includes(focus) ? focus : keys[0];
  useEffect(() => {
    if (held) {
      resuming.current = true;
      return;
    }
    if (resuming.current) {
      if (
        pending !== null ||
        performance.now() >= clock.current + events[stage + 1]
      )
        clock.current =
          performance.now() - events[stage] + (pending !== null ? 1370 : 0);
      resuming.current = false;
    }
    if (clock.current === null) clock.current = performance.now() - 590;
    let timer;
    function run() {
      if (stage === 11) {
        if (view.current?.contains(document.activeElement)) {
          timer = setTimeout(run, 400);
          return;
        }
        clock.current = performance.now();
        Stage(0);
        F("in");
        P(-1);
        O(-1);
        Assign({ 4: 0, 5: 1 });
        Pending(null);
        Notice("");
      } else {
        if (stage % 3 === 1) {
          if (pending !== null) {
            Assign((a) => ({ ...a, [curr]: pending }));
            Pending(null);
          }
          F((x) => (x === "in" ? "ticket" + curr : x));
          Notice("");
        }
        Stage(stage + 1);
      }
    }
    timer = setTimeout(
      run,
      Math.max(0, clock.current + events[stage + 1] - performance.now()),
    );
    return () => clearTimeout(timer);
  }, [stage, pending, held]);
  useEffect(() => {
    if (open < 0) return;
    const close = (e) => {
      if (
        !human.current?.contains(e.target) &&
        !nodes.current[origin.current]?.contains(e.target)
      )
        O(-1);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);
  function close(e) {
    if (e?.detail) Hold(false);
    O(-1);
    const key = open < curr ? "ticket" + open : origin.current;
    nodes.current[key]?.focus({ preventScroll: true });
  }
  function attrs(id, title, task = -1, agent = -1) {
    function activate(el) {
      el.focus({ preventScroll: true });
      if (task !== -1) {
        Notice("");
        origin.current = id;
        O(open === task ? -1 : task);
      } else {
        O(-1);
        if (agent !== -1) P(agent === picked ? -1 : agent);
      }
    }
    return {
      ref: (el) => (nodes.current[id] = el),
      tabIndex: tab === id ? 0 : -1,
      "aria-label": title,
      "aria-expanded": task !== -1 ? open === task : undefined,
      "aria-pressed": agent !== -1 ? picked === agent : undefined,
      onFocus: () => F(id),
      onClick: (e) => activate(e.currentTarget),
      onKeyDown: (e) => {
        const j = keys.indexOf(id),
          l = keys.length;
        const k = {
          ArrowDown: (j + 1) % l,
          ArrowRight: (j + 1) % l,
          ArrowUp: (j + l - 1) % l,
          ArrowLeft: (j + l - 1) % l,
          Home: 0,
          End: l - 1,
        }[e.key];
        if (k !== undefined) {
          e.preventDefault();
          e.stopPropagation();
          O(-1);
          nodes.current[keys[k]]?.focus({ preventScroll: true });
        }
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activate(e.currentTarget);
        }
      },
    };
  }
  function route(j) {
    if (open === curr) {
      Pending(j);
      if (held && document.activeElement?.matches(":focus-visible") === false)
        Hold(false);
    } else if (group(open) !== j) {
      clearTimeout(transfer.current);
      Moving(open);
      Assign((a) => ({ ...a, [open]: j }));
      transfer.current = setTimeout(() => Moving(-1), j === 1 ? 230 : 570);
    }
    Notice("Moved to " + names[j]);
  }
  const selected = tickets[open],
    addressed = open >= 4 || open < curr;
  const candidates = selected
    ? [0, 1, 2, 3].sort((a, b) => selected[3][b] - selected[3][a])
    : [];
  const dest = group(open),
    shift = moving === open || (open === prev && stage % 3 === 2);
  const slot = dest === 3 ? -1 : Math.max(0, queue(dest).indexOf(open));
  const moved =
    addressed &&
    dest !== 3 &&
    dest !== (open === 4 ? 0 : open === 5 ? 1 : open);
  const location =
    origin.current === "in" && (!addressed || dest === 3)
      ? [566, notice ? 18 : 10]
      : dest === 3
        ? [open === 5 ? 573 : 315, 456]
        : [
            dest === 2
              ? 330
              : dest === 1
                ? moved
                  ? 571
                  : 573
                : moved
                  ? 314
                  : 315,
            456 +
              (moved ? -3 : 0) +
              78 * (moving === open && open === 5 && dest === 0 ? 1 : slot),
          ];
  if (shift && dest !== 3 && addressed) {
    location[0] = [312, 569, 332][dest];
    location[1] = 450 + (moving === 5 && dest === 0 ? 78 : 0);
  }
  const label = (s, c) => (
    <span className="rtBadge" style={{ color: c }}>
      {s}
    </span>
  );
  const brand = (s, m, c) => (
    <div className="rtHead">
      <i style={{ color: c }}>{m.includes("@") ? "✉" : "⠿"}</i>
      <div>
        <strong>{s}</strong>
        <small>{m}</small>
      </div>
    </div>
  );
  const meter = (v, c) => (
    <div className="rtTrack">
      <i style={{ width: v + "%", background: c }} />
    </div>
  );
  const percent =
    curr < 4 && routing
      ? incoming[3][curr]
      : curr
        ? tickets[prev][3][prev]
        : 96;
  return (
    <div
      ref={view}
      className="rtDemo"
      onKeyDownCapture={(e) => {
        if (
          [
            "Enter",
            " ",
            "ArrowDown",
            "ArrowLeft",
            "ArrowRight",
            "ArrowUp",
            "Home",
            "End",
            "Tab",
          ].includes(e.key)
        )
          Hold(true);
      }}
      onBlur={(e) => {
        if (!view.current?.contains(e.relatedTarget)) Hold(false);
      }}
      onPointerDownCapture={(e) => {
        if (!human.current?.contains(e.target)) Hold(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          if (open !== -1) close();
        }
      }}
    >
      <div className="rtTitle">
        <strong>Support inbox</strong>
        {routing && <span>1 routing</span>}
        {waiting.length > 0 && <span>{waiting.length} needs you</span>}
        {2 + curr - waiting.length} routed
      </div>
      <svg
        width="760"
        height="298"
        viewBox="0 0 760 298"
        className="rtLinks"
        aria-hidden="true"
      >
        <g
          style={{
            stroke: routing ? "#5aafff" : "#9dd3ff",
            opacity: picked >= 0 ? 0.5 : 1,
          }}
          stroke="#9dd3ff"
          strokeWidth="1.2"
          fill="none"
        >
          <path d="M380 0V42M380 156V196M380 156V167Q380 176 372 176H131Q122 176 122 185V196M380 156V167Q380 176 388 176H629Q638 176 638 185V196M492 99H760" />
          {[0, 156].map((y) => (
            <circle key={y} cx="380" cy={y} r="3" fill="white" />
          ))}
        </g>
      </svg>
      <div className="rtHuman">Human {waiting.length || ""}</div>
      {!ready ? (
        <div
          key={"incoming-" + curr}
          className="rtCard rtIncoming"
          {...attrs(
            "in",
            incoming[0] +
              ", from " +
              incoming[1] +
              ": " +
              (routing ? "Routing, " + percent + "% sure" : "New"),
            curr,
          )}
        >
          {brand(incoming[0], incoming[1], "#727272")}
          {label(routing ? "◌ Routing" : "New", "#198ae8")}
          <p>{incoming[2]}</p>
          <small>{routing ? "Matching an agent…" : "In the queue"}</small>
        </div>
      ) : (
        <div className="rtEmpty">Waiting for the next request</div>
      )}
      <div
        className="rtCard rtDispatcher"
        data-busy={routing || curr > 0}
        {...attrs(
          "router",
          "Router, Claude Haiku: " +
            (routing
              ? "Routing, Reading “" + incoming[0] + "”"
              : "Idle, Waiting for requests"),
        )}
      >
        {brand("Router", "Claude Haiku", "#338aff")}
        {label(routing ? "◌ Routing" : "Idle", routing ? "#198ae8" : "#777")}
        <p>
          {routing ? "Reading “" + incoming[0] + "”" : "Waiting for requests"}
        </p>
        <section>
          {meter(percent, "#4385ff")}
          {percent}% sure
        </section>
        <small>↳　{tickets[routing ? curr : curr ? prev : 4][0]}</small>
      </div>
      <div className="rtAgents">
        {names.slice(0, 3).map((s, j) => {
          const active = working === j,
            items = queue(j),
            status = active ? tickets[prev][5] : "Waiting for work";
          return (
            <div key={s} style={{ "--agent": colors[j] }}>
              <div
                className="rtCard rtTeam"
                {...attrs(
                  "agent" + j,
                  s +
                    ", " +
                    models[j] +
                    ": " +
                    (active ? "Working" : "Idle") +
                    ", " +
                    status,
                  -1,
                  j,
                )}
              >
                {brand(s, models[j], colors[j])}
                {label(
                  active ? "Working" : "◌",
                  active ? colors[j] : "#696969",
                )}
                <p>{status}</p>
                <section>
                  {meter(
                    Math.min(100, items.length * 20 + (j === 1 ? 15 : 0)),
                    colors[j],
                  )}
                  {items.length} in queue
                </section>
                <small>
                  ↳　{items.length ? tickets[items[0]][0] : "Nothing yet"}
                </small>
              </div>
              <div className="rtQueue">
                <header>
                  Task queue <span>{items.length}</span>
                </header>
                {items.map((id) => {
                  const [title, who, copy, rates, tag] = tickets[id];
                  return (
                    <div
                      className="rtCard rtTicket"
                      key={id}
                      {...attrs(
                        "ticket" + id,
                        title +
                          ", from " +
                          who +
                          ", in " +
                          s +
                          "'s inbox" +
                          ((id === 4 ? 0 : id === 5 ? 1 : id) === j
                            ? ", " + rates[j] + "% sure"
                            : ""),
                        id,
                      )}
                    >
                      <strong>{title}</strong>
                      <section>
                        {who}
                        <b>{rates[j]}%</b>
                      </section>
                      {label(tag, id === 5 ? "#e54444" : "#686868")}
                    </div>
                  );
                })}
                {!items.length && <p>No tasks yet</p>}
              </div>
            </div>
          );
        })}
      </div>
      {selected && (
        <div
          key={"popup-" + open}
          ref={human}
          role="dialog"
          aria-label={selected[0]}
          className="rtDetails"
          style={{
            transition: shift ? "none" : undefined,
            left: location[0],
            top: location[1],
            height: !addressed && !notice ? 249 : 233,
          }}
        >
          <strong>{selected[0]}</strong>
          <button aria-label="Close" onClick={close}>
            ×
          </button>
          <p>{selected[2]}</p>
          <div>
            {candidates.map((j) => {
              const score = addressed ? selected[3][j] : 0,
                sent = addressed && group(open) === j;
              return (
                <button
                  key={j}
                  aria-label={
                    (sent ? "Sent to " : "Send to ") +
                    names[j] +
                    (score ? ", " + score + "%" : "")
                  }
                  aria-pressed={sent}
                  onClick={() => route(j)}
                >
                  <i style={{ color: colors[j] }}>⠿</i>
                  {names[j]}
                  {meter(score, colors[j])}
                  <span>{score ? score + "%" : "—"}</span>
                </button>
              );
            })}
          </div>
          <small>
            {notice ||
              [
                "An order number and a duplicate charge point to a billing problem.",
                "Login problems go to technical support.",
                "Enterprise pricing is handled by sales.",
                "A person must review this request.",
                "Invoice changes go to billing.",
                "Gateway errors need technical support.",
              ][open]}
          </small>
        </div>
      )}
    </div>
  );
}

const sideLabels = {
  1: "Overview|Agents|Runs|Approvals|Costs|Pinned agents|Lead qualifier|Researcher|Support",
  4: "Home|Workflows|Runs|Connections|Templates|My workflows|New lead to HubSpot|Sync tasks|Invoice reminders",
  12: "Overview|Playground|Agents|Datasets|Evaluations|Deployments|API keys|Usage|Settings",
  14: "Search|Library|Notebooks|My research|Interview notes|Customer calls|Market analysis|Recent|Product launches",
  17: "Inbox|Assigned to me|Unassigned|Waiting|AI replies|Views|High priority|Escalations|Resolved",
  222: "Overview|Tool calls|Model usage|Agent spend|Run details|Reports|API requests|Schedules",
  256: "General|Members|Notifications|Models|Billing|Personal|Profile|Preferences|Privacy|Security",
};
function Sidebar({ i = 235, narrow = false, choose }) {
  const k = sideLabels[i]
    ? i
    : i >= 256 && i <= 264
      ? 256
      : i >= 198 && i <= 225
        ? 222
        : 0;
  const labels = split(
    sideLabels[k] ||
      "Home|Inbox|Integrations|Projects|Q4 Campaign|Brand research|Hiring|Launch notes",
  );
  const [active, activate] = state([6, 7]),
    [sel, S] = state(
      k > 0 && k < 20
        ? 6
        : k === 256
          ? [0, 1, 3, 2, 7, 8, 6, 9, 4][i - 256]
          : 0,
    ),
    [q, Q] = state("");
  return (
    <V
      c="xnav"
      s={{
        width: narrow ? 60 : i < 20 ? 300 : k === 256 ? 224 : 235,
        gap: 8,
        flexShrink: 0,
        padding: narrow ? 9 : 14,
        background: i === 233 || i === 17 ? paper : "var(--soft)",
        height: "100%",
        borderRadius: [233, 234, 235].includes(i) ? 14 : 0,
        boxShadow: i === 233 ? "var(--sh)" : "none",
      }}
    >
      <R s={{ padding: "3px 6px 12px" }}>
        <Bot z={24} />
        {!narrow && (
          <>
            <b>{k === 256 ? "Settings" : "affectUI"}</b>
            {space}
            <G n={15} />
          </>
        )}
      </R>
      {!narrow && [4, 14].includes(i) ? (
        <B dark>{i === 4 ? "＋ New workflow" : "＋ Start a chat"}</B>
      ) : (
        !narrow && (
          <input
            placeholder="Search…"
            value={q}
            onChange={(e) => Q(e.target.value)}
          />
        )
      )}
      <V s={{ gap: 2 }}>
        {labels.map((v, j) =>
          !v.toLowerCase().includes(q.toLowerCase()) ? null : (
            <B
              key={v}
              c={"row " + (sel === j ? "sel" : "")}
              act={() => {
                S(j);
                choose?.(v, j);
              }}
              title={v}
              style={{
                fontSize: 13,
                gap: 8,
                padding: "9px 8px",
                color: sel === j ? ink : muted,
                background: sel === j ? "var(--line)" : undefined,
              }}
            >
              {j > 4 && k !== 256 && !narrow ? (
                <Brand n={j - 2} z={15} />
              ) : (
                <G
                  n={
                    (k === 256
                      ? [4, 13, 30, 22, 31, 2, 13, 18, 28, 28]
                      : [2, 9, 22, 1, 14, 1, 8, 23, 4, 4])[j]
                  }
                  z={15}
                />
              )}
              {!narrow && (
                <>
                  <span className="trunc">{v}</span>
                  {space}
                  {i === 1 && j >= 6 ? (
                    <span
                      role="switch"
                      tabIndex={0}
                      aria-label={v}
                      aria-checked={active.includes(j)}
                      onClick={(e) => {
                        e.stopPropagation();
                        activate(
                          active.includes(j)
                            ? active.filter((x) => x !== j)
                            : [...active, j],
                        );
                      }}
                      onKeyDown={(e) => {
                        if (e.key === " " || e.key === "Enter") {
                          e.preventDefault();
                          e.currentTarget.click();
                        }
                      }}
                      style={{
                        transition: "background 200ms",
                        width: 29,
                        padding: 3,
                        background: active.includes(j) ? ink : line,
                        borderRadius: 20,
                      }}
                    >
                      <i
                        style={{
                          display: "block",
                          background: paper,
                          width: 12,
                          height: 12,
                          borderRadius: 12,
                          transition: "margin 220ms",
                          marginLeft: active.includes(j) ? 11 : 0,
                        }}
                      />
                    </span>
                  ) : i === 4 && j >= 6 ? (
                    <R>
                      <Brand n={j} />
                      <Brand n={j + 1} />
                    </R>
                  ) : i === 12 && j >= 5 ? (
                    <i
                      style={{
                        background: col[j % 6],
                        width: 12,
                        height: 12,
                        borderRadius: 4,
                      }}
                    />
                  ) : i === 17 ? (
                    <small style={{ color: col[j % 6] }}>●　{j * 2}</small>
                  ) : (
                    j === 1 && k !== 256 && <small>12</small>
                  )}
                </>
              )}
            </B>
          ),
        )}
      </V>
      {space}
      {!narrow && k !== 256 && i >= 230 && (
        <Box s={{ padding: 10, gap: 5 }}>
          <small>Shortcuts</small>
          <b>New chat　　 ⌘ K</b>
          <small>Shared folders</small>
          <small>Find resources</small>
        </Box>
      )}{" "}
      {!narrow && k !== 256 && i > 19 && (
        <Box s={{ padding: 12, fontSize: 12, gap: 8 }}>
          <Head
            a={
              k === 17
                ? "AI replies"
                : k === 1
                  ? "Live agents"
                  : "Getting started"
            }
          >
            <small>3/5</small>
          </Head>
          <Bar v={60} h={4} />
          <small>Connect your tools</small>
        </Box>
      )}
      <R s={{ padding: 4 }}>
        <Face />
        {!narrow && (
          <>
            <b>Alex Morgan</b>
            {space}
            <G n={11} />
          </>
        )}
      </R>
    </V>
  );
}
function Stats({ i, number = 3, range = 0, segment = 0 }) {
  const [pick, S] = state(0),
    [mode, T] = state(0),
    [point, Pt] = state(null),
    [compare, Cp] = state(true);
  let labels = split(
    {
      2: "Tool activity|Context|Latency|Cost per run|Model usage|Token budget",
      7: "Total revenue|Average order|Customers|Orders",
      9: "Revenue|Orders|Avg. order|Refund rate",
      199: "Runs|Success rate|Tokens|Spend",
      222: "Total spend|Forecast|Remaining|Requests",
      231: "Net revenue|New customers|Recurring|Conversion",
      241: "Pass rate|Evaluations|Latency|Failures",
      5: "MRR|ARR|Health score|Last activity",
    }[i] || "Revenue|Growth|Customers|Retention",
  );
  const vals =
    {
      9: ["$292,444", "4,434", "$65.95", "2.1%"],
      199: ["1,243", "99.7%", "32.5M", "$231"],
      222: ["$874.20", "$1,126", "$625.80", "1,237"],
      241: ["94.2%", "1,210", "1.3 s", "32"],
      5: ["$8,900", "$106,800", "96.2%", "2m ago"],
    }[i] ||
    (i === 7
      ? ["$1,287.00", "12,440", "56"]
      : ["$292,464", "4,321", "$65.05", "2.1%"]);
  if (i === 2 && mode)
    return (
      <Box c="appear">
        <Head a={labels[mode - 1]}>
          <B act={() => T(0)}>Close</B>
        </Head>
        <Widget i={[167, 89, 121, 126, 132, 163][mode - 1]} />
      </Box>
    );
  if (i === 2)
    return (
      <Grid>
        {[167, 89, 121, 126, 132, 163].map((a, j) => (
          <Box key={a}>
            <Head a={labels[j]} icon={<Bot n={j} />}>
              <Tag n={1}>{vals[j % 4]}</Tag>
              <B act={() => T(j + 1)}>Open</B>
            </Head>
            {j === 0 ? (
              <Grid n={25} s={{ gap: 4 }}>
                {series(150, (k) => (
                  <i
                    key={k}
                    style={{
                      background: col[k % 6],
                      height: 10,
                      width: 10,
                      borderRadius: 5,
                      opacity: rnd(k),
                    }}
                  />
                ))}
              </Grid>
            ) : j === 1 ? (
              <Cells i={91} rows={3} />
            ) : j === 4 ? (
              <V>
                <small>Prompt　　　　　　Completion</small>
                <Bar v={60} h={12} />
                <Bar v={32} n={4} h={8} />
              </V>
            ) : j === 5 ? (
              <V>
                <small>Now　　2h　　4h　　6h</small>
                <div className="soft" style={{ height: 42 }}>
                  <div
                    style={{
                      background: "#ff875f8a",
                      marginLeft: "16%",
                      height: 18,
                      width: "30%",
                    }}
                  />
                </div>
              </V>
            ) : (
              <Plot h={108} i={a} />
            )}
          </Box>
        ))}
      </Grid>
    );
  return (
    <V>
      <Grid n={number} role={i === 9 ? "tablist" : "group"}>
        {series(number, (j) => (
          <Box
            key={j}
            role={i === 9 ? "tab" : "button"}
            aria-selected={i === 9 ? pick === j : undefined}
            tabIndex={i === 9 && pick !== j ? -1 : 0}
            aria-label={
              i === 9
                ? labels[j] +
                  ": " +
                  vals[j] +
                  ", " +
                  ["up 6.7%", "up 5.8%", "up 0.76%", "down 0.0 pts"][j]
                : undefined
            }
            onKeyDown={(e) => {
              let k = {
                Home: 0,
                End: number - 1,
                ArrowRight: (j + 1) % number,
                ArrowLeft: (j + number - 1) % number,
                Enter: j,
                " ": j,
              }[e.key];
              if (k != null) {
                e.preventDefault();
                e.stopPropagation();
                S(k);
                e.currentTarget.parentNode.children[k].focus();
              }
            }}
            c="click"
            s={{
              padding: 13,
              gap: 7,
              borderColor: pick === j ? "#94bfff" : line,
            }}
            onClick={() => S(j)}
          >
            <small>{labels[j]}</small>
            <b className="h">
              {i === 7 ? (
                <>
                  {j ? "" : "$"}
                  <NumberTicker
                    duration={620}
                    value={Math.round(
                      [1287, 12440, 56][j] *
                        [0.26, 1, 3][range] *
                        (1 - 0.22 * segment),
                    )}
                  />
                </>
              ) : (
                vals[j]
              )}
            </b>
            <R>
              <Tag n={j === 1 ? 3 : 1}>
                {i === 9
                  ? ["↗ 6.7%", "↗ 5.8%", "↗ 0.76%", "↘ 0.0 pts"][j]
                  : j === 1
                    ? "↘ 2.8%"
                    : "↗ 10.6%"}
              </Tag>
              <small>vs last month</small>
            </R>
            {[7, 5].includes(i) && <Plot h={55} seed={j * 3} />}
          </Box>
        ))}
      </Grid>
      {i !== 5 && (
        <Grid n={1} s={{ gridTemplateColumns: i === 7 ? "2fr 1fr" : "1fr" }}>
          <Box>
            <Head
              a={labels[pick] + " overview"}
              b="This period compared to last period"
            >
              <Tabs labels="Line chart|Bar chart" v={mode} set={T} />
            </Head>
            {i === 9 && (
              <label>
                <input
                  type="checkbox"
                  checked={compare}
                  onChange={(e) => Cp(e.target.checked)}
                />{" "}
                Compare previous period
              </label>
            )}
            <div
              role="group"
              tabIndex={0}
              aria-label={
                labels[pick] +
                " over the last " +
                [7, 30, 90][range] +
                " days – use the arrow keys to inspect"
              }
              style={{ position: "relative" }}
              onBlur={() => Pt(null)}
              onMouseLeave={() => Pt(null)}
              onMouseMove={(e) => {
                let b = e.currentTarget.getBoundingClientRect();
                Pt(
                  Math.max(
                    0,
                    Math.min(
                      29,
                      Math.floor(((e.clientX - b.x) / b.width) * 30),
                    ),
                  ),
                );
              }}
              onKeyDown={(e) => {
                const k = {
                  ArrowRight: Math.min(29, (point ?? -1) + 1),
                  ArrowLeft: Math.max(0, (point ?? 30) - 1),
                  Home: 0,
                  End: 29,
                  Escape: null,
                };
                if (e.key in k) {
                  e.preventDefault();
                  e.stopPropagation();
                  Pt(k[e.key]);
                }
              }}
            >
              <Plot
                i={mode ? 126 : 120}
                seed={i + pick + range + segment}
                h={i === 9 ? 287 : 193}
              />
              {point != null && (
                <small
                  className="soft"
                  role="status"
                  style={{
                    position: "absolute",
                    left: Math.min(75, (point / 29) * 100) + "%",
                    top: 6,
                  }}
                >
                  Day {point + 1} · {labels[pick]}{" "}
                  {compare ? "· vs previous period" : ""}
                </small>
              )}
            </div>
            <R s={{ justifyContent: "space-between" }}>
              {map("Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec", (s) => (
                <small key={s}>{s}</small>
              ))}
            </R>
          </Box>
          {i === 7 && (
            <Box>
              <Head a="Revenue" />
              <b className="h">188 items</b>
              <Plot h={167} seed={3} />
            </Box>
          )}
        </Grid>
      )}
    </V>
  );
}

function SecurityDuration({ notify }) {
  const labels = ["12 hours", "1 day", "7 days", "30 days", "90 days"];
  const [chosen, choose] = state(3),
    [active, activate] = state(-1),
    id = useId(),
    button = useRef(null);
  const open = active !== -1;
  function select(j) {
    if (j !== chosen) notify("Sessions last " + labels[j]);
    choose(j);
    activate(-1);
    button.current?.focus();
  }
  function key(e) {
    const k = e.key;
    if (open && /^[0-9]$/.test(k)) {
      const match = labels.findIndex((s) => s.startsWith(k));
      if (match >= 0) activate(match);
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    if (k === "Tab") {
      activate(-1);
      return;
    }
    if (
      !["Enter", " ", "Escape", "Home", "End", "ArrowUp", "ArrowDown"].includes(
        k,
      )
    )
      return;
    e.stopPropagation();
    e.preventDefault();
    if (k === "Escape") return activate(-1);
    if (k === "Home" || k === "End") return activate(k === "Home" ? 0 : 4);
    if (!open) return activate(chosen);
    if (k === "Enter" || k === " ") return select(active);
    activate(Math.max(0, Math.min(4, active + (k === "ArrowUp" ? -1 : 1))));
  }
  return (
    <div className="secLength" onBlur={() => activate(-1)}>
      <button
        ref={button}
        type="button"
        aria-haspopup="listbox"
        role="combobox"
        aria-label="Session length"
        aria-controls={open ? id : undefined}
        aria-expanded={open}
        aria-activedescendant={open ? id + active : undefined}
        onKeyDown={key}
        onClick={() => activate(open ? -1 : chosen)}
      >
        <G n={23} />
        {labels[chosen]}
        <G n={15} z={12} />
      </button>
      {open && (
        <div
          id={id}
          role="listbox"
          aria-label="Session length"
          onMouseDown={(e) => e.preventDefault()}
        >
          <span
            aria-hidden="true"
            className="secHighlight"
            style={{ transform: "translateY(" + active * 100 + "%)" }}
          />
          <div className="secOptions">
            {labels.map((l, j) => (
              <div
                role="option"
                key={l}
                id={id + j}
                aria-selected={j === chosen}
                data-current={j === active}
                onMouseMove={() => activate(j)}
                onClick={() => select(j)}
              >
                {l}
                {j === chosen && <G n={12} />}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
function SecurityEditor({ ip, values, onAdd, onCancel, notify }) {
  const [text, setText] = state("");
  const clean = text.trim().toLowerCase();
  function submit(e) {
    e.preventDefault();
    if (!clean) return;
    const valid = ip
      ? /^(\d{1,3}\.){3}\d{1,3}\/\d{1,2}$/.test(clean) &&
        clean
          .split("/")[0]
          .split(".")
          .every((x) => +x <= 255) &&
        +clean.split("/")[1] <= 32
      : /^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/.test(clean);
    if (!valid || values.includes(clean)) {
      notify(
        !valid
          ? ip
            ? "Enter a range like 203.0.113.0/24"
            : "Enter a domain like acme.com"
          : clean + " is already on the list",
      );

      return;
    }
    onAdd(clean);
  }
  return (
    <form
      className="secLine"
      onSubmit={submit}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          onCancel();
        }
      }}
    >
      <input
        autoFocus
        aria-label={ip ? "IP range" : "Domain"}
        placeholder={ip ? "203.0.113.0/24" : "acme.com"}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="button" onClick={onCancel}>
        Cancel
      </button>
      <button disabled={!clean} type="submit" className="secPrimary">
        Add
      </button>
    </form>
  );
}
function SecuritySettings() {
  const [domains, setDomains] = state(["acme.com", "acme.io"]),
    [verified, verify] = state(["acme.com"]),
    [pending, check] = state([]),
    [ips, setIps] = state([]);
  const [enabled, toggle] = state([true, true, false]),
    [editing, edit] = state([false, false]),
    [danger, confirm] = state(false),
    [copied, copy] = state(-1),
    [notice, show] = state(null);
  const [metadata, setMetadata] = state(
    "https://acme.okta.com/app/exk4p2/sso/saml/metadata",
  );
  const timers = useRef(new Map()),
    root = useRef(null),
    restore = useRef(""),
    serial = useRef(0);
  useEffect(
    () => () => {
      timers.current.forEach((t) => clearTimeout(t));
      timers.current.clear();
    },
    [],
  );
  useLayoutEffect(() => {
    if (restore.current) {
      root.current.querySelector(restore.current)?.focus();
      restore.current = "";
    }
  });
  function after(key, ms, fn) {
    clearTimeout(timers.current.get(key));
    timers.current.set(
      key,
      setTimeout(() => {
        timers.current.delete(key);
        fn();
      }, ms),
    );
  }
  function notify(text) {
    show({ id: ++serial.current, text });
    after("notice", 2200, () => show(null));
  }
  function testDomain(name) {
    check((a) => [...a, name]);
    after("check" + name, 1400, () => {
      check((a) => a.filter((s) => s !== name));
      verify((a) => [...a, name]);
      notify(name + " verified");
    });
  }
  function section(j) {
    const ip = !!j,
      list = ip ? ips : domains,
      set = ip ? setIps : setDomains,
      label = ip ? "Add range" : "Add domain";
    const open = editing[j],
      change = (v) => edit((a) => a.map((b, k) => (k === j ? v : b)));
    function cancel() {
      restore.current = ".secTop" + j;
      change(false);
    }
    function add(name) {
      set([...list, name]);
      cancel();
      notify(ip ? "Range added" : name + " added – verify it next");
    }
    function remove(name, k) {
      const next = list.filter((s) => s !== name);
      set(next);
      if (!ip) {
        const left = verified.filter((s) => s !== name);
        verify(left);
        clearTimeout(timers.current.get("check" + name));
        check((a) => a.filter((s) => s !== name));
        if (!left.length) toggle((a) => [false, false, a[2]]);
      }
      restore.current = next.length
        ? '[data-remove="' + next[Math.min(k, next.length - 1)] + '"]'
        : ".secEmpty" + j;
      notify(ip ? "Range removed" : name + " removed");
    }
    function trigger(empty = false) {
      return (
        <button
          className={(empty ? "secEmpty" : "secTop") + j}
          onClick={() => change(true)}
        >
          <span className="secIcon">
            <G n={3} z={13} />
          </span>
          <span className="secText">{label}</span>
        </button>
      );
    }
    return (
      <>
        <div className="secHeading">
          <div>
            <strong>{ip ? "IP allowlist" : "Email domains"}</strong>
            <div>
              {ip
                ? "Only let people in from these ranges. With none, every network can reach the workspace."
                : "Verify the domains your team signs in with. Verified domains unlock joining by domain and single sign-on."}
            </div>
          </div>
          {!open && trigger()}
        </div>
        <div className="secBox">
          {list.map((name, k) => {
            const ok = verified.includes(name),
              busy = pending.includes(name);
            return (
              <div className="secLine secAddress" key={name}>
                <span className="secGlobe">
                  {ip ? (
                    <G n={28} />
                  ) : (
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                    >
                      <circle cx="8" cy="8" r="7" />
                      <ellipse cx="8" cy="8" rx="3" ry="7" />
                      <path d="M1 8h14M2 5h12M2 11h12" />
                    </svg>
                  )}
                </span>
                <b>{name}</b>
                {!ip && (
                  <span className={ok ? "secOk" : "secPending"}>
                    {ok ? "Verified" : busy ? "Checking…" : "Pending"}
                  </span>
                )}
                <span style={{ flex: 1 }} />
                {!ip && !ok && (
                  <button disabled={busy} onClick={() => testDomain(name)}>
                    {busy ? (
                      <span
                        className="secChanged"
                        role="status"
                        aria-label="Checking"
                      >
                        <G n={16} z={13} />
                      </span>
                    ) : (
                      <span className="secText">Verify</span>
                    )}
                  </button>
                )}
                <button
                  data-remove={name}
                  aria-label={"Remove " + name}
                  onClick={() => remove(name, k)}
                >
                  <G n={17} />
                </button>
              </div>
            );
          })}
          {!list.length && !open && (
            <div className="secEmpty">
              <G n={ip ? 28 : 24} z={24} />
              <b>{ip ? "No IP ranges" : "No domains yet"}</b>
              {ip
                ? "Every network can reach the workspace until you add a range."
                : "Add your company's domain to unlock joining by domain and SSO."}
              {trigger(true)}
            </div>
          )}
          {open && (
            <SecurityEditor
              ip={ip}
              values={list}
              onAdd={add}
              onCancel={cancel}
              notify={notify}
            />
          )}
          {!ip && domains.some((s) => !verified.includes(s)) && (
            <div className="secHint">
              <G n={23} z={13} />
              Add a TXT record <code>workspace-verify=7f3a9c</code> to the
              domain's DNS, then press Verify.
            </div>
          )}
        </div>
      </>
    );
  }
  const line = (title, sub, control) => (
    <div className="secLine" key={title}>
      <div className="secLabel">
        <b>{title}</b>
        <div>{sub}</div>
      </div>
      {control}
    </div>
  );
  function option(j) {
    const label = [
        "Join by domain",
        "Require single sign-on (SAML)",
        "Two-step verification",
      ][j],
      locked = !verified.length && j < 2;
    const sub = locked
      ? j
        ? "Verify a domain before turning on SSO"
        : "Verify a domain first"
      : [
          "Anyone with a verified address joins as a member without an invite",
          "Members at a verified domain sign in through your identity provider",
          "Everyone without SSO adds a code from an authenticator app",
        ][j];
    return line(
      label,
      sub,
      <label className="secToggle">
        <input
          type="checkbox"
          role="switch"
          aria-label={label}
          disabled={locked}
          checked={enabled[j]}
          onChange={(e) => {
            const v = e.target.checked;
            toggle((a) => a.map((b, k) => (k === j ? v : b)));
            notify(
              [
                v ? "Joining by domain on" : "Joining by domain off",
                v ? "Single sign-on required" : "Single sign-on off",
                v
                  ? "Two-step verification required"
                  : "Two-step verification optional",
              ][j],
            );
          }}
        />
        <span />
      </label>,
    );
  }
  function close() {
    confirm(false);
    restore.current = ".secDanger";
  }
  return (
    <div className="securityDemo" ref={root}>
      <div className="secTitle">Security</div>Decide who can sign in to your
      workspace and how.
      {section(0)}
      <div className="secBox">{option(0)}</div>
      <div className="secHeading">
        <strong>Sign-in</strong>
      </div>
      <div className="secBox">
        {option(1)}
        {option(2)}
        {line(
          "Session length",
          "How long people stay signed in without activity",
          <SecurityDuration notify={notify} />,
        )}
      </div>
      {enabled[1] && (
        <>
          <div className="secHeading secIntro">
            <div>
              <strong>Identity provider</strong>
              <div>
                Copy these into Okta, Entra ID or Google Workspace, then paste
                the metadata URL they give you.
              </div>
            </div>
          </div>
          <div className="secBox secIntro">
            {["Audience URI", "ACS URL"].map((title, j) => {
              const url =
                "https://app.workspace.ai/saml/acme" + (j ? "/acs" : "");
              return line(
                title,
                j ? "Assertion consumer service" : "SP entity ID",
                <>
                  <span className="secField secStatic">
                    <input
                      aria-label={title}
                      value={url}
                      readOnly
                      onFocus={(e) => e.target.select()}
                    />
                  </span>
                  <button
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(url);
                        copy(j);
                        notify("Copied");
                        after("copy", 1600, () => copy(-1));
                      } catch {
                        notify("Copy failed");
                      }
                    }}
                  >
                    <span className="secIcon" key={String(copied === j)}>
                      <G n={copied === j ? 12 : 20} z={13} />
                    </span>
                    <span
                      key={copied === j ? "done" : "idle"}
                      className={copied === j ? "secChanged" : "secText"}
                    >
                      {copied === j ? "Copied" : "Copy"}
                    </span>
                  </button>
                </>,
              );
            })}
            {line(
              "Metadata URL",
              "From your identity provider",
              <span className="secField">
                <input
                  aria-label="https://idp.example.com/metadata"
                  placeholder="https://idp.example.com/metadata"
                  defaultValue={metadata}
                  onBlur={(e) => {
                    if (e.target.value !== metadata) {
                      setMetadata(e.target.value);
                      notify("Metadata URL saved");
                    }
                  }}
                />
              </span>,
            )}
          </div>
        </>
      )}
      {section(1)}
      <div className="secHeading">
        <strong>Danger zone</strong>
      </div>
      <div
        className="secBox"
        onKeyDown={(e) => {
          if (danger && e.key === "Escape") {
            e.stopPropagation();
            close();
          }
        }}
      >
        {line(
          "Sign out everyone",
          "Ends every session in the workspace, yours included. People sign in again.",
          danger ? (
            <>
              <button onClick={close}>Cancel</button>
              <button
                className="secDanger"
                autoFocus
                onClick={() => {
                  close();
                  notify("Everyone signed out");
                }}
              >
                Sign out now
              </button>
            </>
          ) : (
            <button className="secDanger" onClick={() => confirm(true)}>
              <G n={25} />
              Sign out everyone
            </button>
          ),
        )}
      </div>
      {notice && (
        <div role="status" className="secNotice" key={notice.id}>
          {notice.text}
        </div>
      )}
    </div>
  );
}

function SequenceTimeline() {
  const names = ["You", "Lead", "Researcher", "Coder", "GitHub", "Vercel"];
  const details = [
    "Requests and approves the change.",
    "Coordinates the investigation and assigns implementation work.",
    "Traces the checkout exception to the failing source line.",
    "Creates a branch, tests the patch and prepares a pull request.",
    "Searches the repository and hosts pull requests.",
    "Builds the preview environment.",
  ];
  const rows = [
    [0, 1, 0, "Fix the checkout crash"],
    [1, 1, 2, "Plan: find, patch, preview"],
    [1, 2, 3, "Find the cause"],
    [1, 3, 3, "Prepare a branch"],
    [2, 4, 5, 'search_code("emptyCart")'],
    [4, 2, 6, "3 matches"],
    [3, 1, 8, "fix/empty-cart ready"],
    [2, 1, 11, "Null total in cart.ts:42"],
    [1, 3, 12, "Guard empty carts"],
    [3, 5, 31, "deploy_preview()"],
    [5, 3, 49, "Build failed"],
    [3, 5, 52, "deploy_preview()"],
    [5, 3, 68, "Preview ready"],
    [3, 1, 70, "PR #482 opened"],
    [1, 0, 72, "Fixed – PR #482 ready to merge"],
  ];
  const tone = ["#272727", "#347af7", "#a65cfa", "#15a9e3", "#757575", "#777"];
  const more = [
    "",
    "1. Investigate the error.\n2. Set up the patch branch.\n3. Build and check a preview.",
    "Reproduce a checkout with no cart items, then trace the error.",
    "",
    '{ "repo": "shop/web", "query": "emptyCart" }',
    "Cart calculation · line 42\nCheckout · line 118\nCart tests · line 9",
    "",
    "An empty array leaves the cart total unset. The checkout still expects a number.",
    "Use zero as the default total and cover the empty cart in a regression test.",
    "branch: fix/empty-cart",
    "The empty-cart test expected a zero total and got no value.",
    "",
    "Preview build completed. The empty cart now opens normally.",
    "One extra test and a fallback value for the cart total.",
    "",
  ];
  const spans = [
    "1m 12s",
    "",
    "8s",
    "5s",
    "1s",
    "1s",
    "5s",
    "8s",
    "58s",
    "18s",
    "18s",
    "16s",
    "16s",
    "58s",
    "1m 12s",
  ];
  const [n, N] = state(1),
    [open, O] = state(null),
    [active, A] = state(0);
  const trigger = useRef(null),
    root = useRef(null),
    dialog = useRef(null),
    lines = useRef([]);
  const fmt = (t) => Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0");
  const started = useRef(null);
  useEffect(() => {
    const times = [
      0, 635, 1535, 2335, 2685, 3485, 4285, 5185, 6085, 6985, 7885, 8885, 9785,
      10785, 11685, 12585, 17205,
    ];
    if (started.current === null) started.current = performance.now() - 930;
    let id;
    function advance() {
      if (n !== 15) {
        N(n + 1);
        return;
      }
      if (
        root.current?.contains(document.activeElement) ||
        root.current?.querySelector("button:hover,li:hover,[role=dialog]")
      ) {
        id = setTimeout(advance, 435);
        return;
      }
      started.current = performance.now();
      N(0);
      A(0);
    }
    id = setTimeout(
      advance,
      Math.max(0, started.current + times[n + 1] - performance.now()),
    );
    return () => clearTimeout(id);
  }, [n]);
  useEffect(() => {
    if (open === null) return;
    function outside(e) {
      if (
        !dialog.current?.contains(e.target) &&
        !trigger.current?.contains(e.target)
      )
        O(null);
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  function show(el, id) {
    trigger.current = el;
    el.focus({ preventScroll: true });
    O(open === id ? null : id);
  }
  function close() {
    O(null);
    trigger.current?.focus({ preventScroll: true });
  }
  const pos = [
    0, 36, 102, 138, 174, 210, 246, 282, 326, 384, 420, 456, 492, 536, 572,
  ];
  const height = n ? pos[n - 1] + (n === 2 ? 44 : 36) + 20 : 20;
  const x = (j) => 100 + 120 * j;
  function working(j) {
    return j === 1
      ? n > 0 && n < 15
      : j === 2
        ? n >= 3 && n < 8
        : j === 3
          ? n === 4 || n === 5 || (n >= 9 && n < 14)
          : j === 4
            ? n === 5
            : j === 5 && (n === 10 || n === 12);
  }
  function icon(j) {
    return j === 5 ? (
      <span aria-hidden="true">▲</span>
    ) : j === 4 ? (
      <span aria-hidden="true">
        <G n={23} z={14} />
      </span>
    ) : (
      <i
        aria-hidden="true"
        className={working(j) ? "sqWorking" : ""}
        style={{ color: tone[j] }}
      >
        {Array.from({ length: 9 }, (_, k) => (
          <b
            key={k}
            style={{
              animationDelay: (Math.floor(k / 3) + (k % 3)) * 120 + "ms",
              opacity: ["", "48", "457", "134578"][j].includes(String(k))
                ? 0.08
                : 1,
            }}
          />
        ))}
      </i>
    );
  }
  const visible = rows.slice(0, n),
    idx = open >= 6 ? open - 6 : -1,
    info = rows[idx];
  const busy = [0, 1, 1, 2, 3, 4, 3, 2, 1, 2, 3, 2, 3, 2, 1, 0][n];
  function rowKey(e, j) {
    const to = {
      Home: 0,
      End: n - 1,
      ArrowUp: Math.max(0, j - 1),
      ArrowDown: Math.min(n - 1, j + 1),
    }[e.key];
    if (to !== undefined) {
      e.preventDefault();
      A(to);
      O(null);
      lines.current[to]?.focus({ preventScroll: true });
    }
    if (["Enter", " "].includes(e.key)) {
      e.preventDefault();
      show(e.currentTarget, 6 + j);
    }
  }
  const left = info
    ? [
        240, 415, 338, 405, 120, 506, 415, 357, 409, 268, 285, 268, 276, 404,
        267,
      ][idx]
    : Math.min(512, Math.max(0, x(open) - 124));
  const work = [
    null,
    [0, 14],
    [2, 7],
    [3, 6],
    [4, 5],
    [8, 13],
    [9, 10],
    [11, 12],
  ].slice(1);
  return (
    <div
      className="sqStage"
      ref={root}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          if (info || dialog.current?.contains(e.target)) close();
        }
      }}
    >
      <div className="sqContent">
        <div className="sqTitle">
          <strong>{rows[0][3]}</strong>
          {n === 15 ? (
            <span style={{ color: "#e33" }}>1 failure</span>
          ) : (
            busy > 0 && <span style={{ color: "#287cfb" }}>{busy} working</span>
          )}
          <span>
            {n} message{n !== 1 ? "s" : ""}
          </span>
          {n > 0 && <span>{fmt(rows[n - 1][2])}</span>}
        </div>
        <div className="sqPeople">
          {names.map((s, j) => (
            <button
              key={s}
              aria-label={s}
              title={s}
              aria-expanded={open === j}
              onClick={(e) => show(e.currentTarget, j)}
            >
              {icon(j)}
              {s}
            </button>
          ))}
        </div>
        <div className="sqField" style={{ height }}>
          {[
            [2, 7, "PAR", 198, 404],
            [9, 12, "RETRY", 438, 284],
          ].map(
            ([a, b, label, l, w]) =>
              n > a && (
                <div
                  className="sqGroup"
                  key={label}
                  style={{
                    left: l,
                    width: w,
                    top: pos[a] - 18,
                    height: pos[Math.min(n - 1, b)] - pos[a] + 56,
                  }}
                >
                  <span>{label}</span>
                </div>
              ),
          )}
          {names.map((s, j) => (
            <div key={s} className="sqDash" style={{ left: x(j) }} />
          ))}
          {work.map(([a, b], j) => {
            const col = [1, 2, 3, 4, 3, 5, 5][j];
            return (
              n > a && (
                <div
                  key={a}
                  className="sqDuration"
                  style={{
                    top: pos[a] + 25,
                    height: Math.max(10, pos[Math.min(n - 1, b)] - pos[a]),
                    left: x(col) - 3,
                    color: tone[col],
                  }}
                />
              )
            );
          })}
          <ol>
            {visible.map(([from, to, time, text], j) => {
              const failed = j === 10,
                reply = [5, 6, 7, 10, 12, 13, 14].includes(j),
                self = from === to;
              const color = failed ? "#f43a32" : tone[from],
                left = Math.min(x(from), x(to)),
                w = Math.abs(x(from) - x(to));
              return (
                <li
                  key={j}
                  ref={(el) => (lines.current[j] = el)}
                  aria-label={
                    (self ? names[from] : names[from] + " to " + names[to]) +
                    ": " +
                    text +
                    (failed ? ", failed" : "") +
                    ", " +
                    fmt(time)
                  }
                  tabIndex={active === j ? 0 : -1}
                  aria-expanded={open === j + 6}
                  style={{
                    top: pos[j],
                    height: self ? 44 : 36,
                    color,
                    opacity: idx >= 0 && idx !== j ? 0.26 : 1,
                  }}
                  onFocus={() => A(j)}
                  onKeyDown={(e) => rowKey(e, j)}
                  onClick={(e) => show(e.currentTarget, j + 6)}
                >
                  <time>{fmt(time)}</time>
                  <span
                    className={
                      "sqLine" + (self ? " self" : "") + (reply ? " reply" : "")
                    }
                    style={{ left: left + 4, width: self ? 17 : w - 8 }}
                  >
                    <i
                      style={{
                        animationDirection: from > to ? "reverse" : "normal",
                      }}
                    />
                  </span>
                  <span
                    className="sqText"
                    style={{
                      left: self ? left + 30 : left + w / 2,
                      transform: self ? "none" : "translateX(-50%)",
                    }}
                  >
                    {text}
                  </span>
                  {failed && (
                    <span className="sqError" style={{ left: left + 4 }}>
                      ×
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
        {open !== null && (
          <div
            ref={dialog}
            role="dialog"
            aria-label={info ? info[3] : names[open]}
            className="sqDialog"
            style={{
              left,
              minHeight: info
                ? [
                    117, 185, 169, 117, 169, 185, 117, 185, 169, 153, 169, 117,
                    169, 169, 117,
                  ][idx]
                : open === 0 || open === 5
                  ? 138
                  : 154,
              top: info ? pos[idx] + (idx === 1 ? 72 : 65) : 74,
            }}
          >
            <div>
              {icon(info ? info[0] : open)}
              {names[info ? info[0] : open]}
              {info && info[0] !== info[1] && (
                <>
                  {" "}
                  → {icon(info[1])}
                  {names[info[1]]}
                </>
              )}
              <button aria-label="Close" onClick={close}>
                ×
              </button>
            </div>
            {info ? (
              <>
                <div>{info[3]}</div>
                <span>
                  {idx === 10
                    ? "Failed"
                    : info[0] === info[1]
                      ? "Note"
                      : [5, 6, 7, 12, 13, 14].includes(idx)
                        ? "Response"
                        : "Call"}
                </span>
                {idx >= 2 && idx <= 7 && <span>PAR</span>}
                {idx >= 9 && idx <= 12 && <span>RETRY</span>}
                {more[idx] && <p className="sqNote">{more[idx]}</p>}
                <p>
                  Sent {fmt(info[2])}　
                  {spans[idx] &&
                    ([5, 6, 7, 10, 12, 13, 14].includes(idx)
                      ? "Took "
                      : "Answered in ") + spans[idx]}
                </p>
              </>
            ) : (
              <>
                <span>
                  {open === 0 ? "Person" : open > 3 ? "Tool" : "Agent"}
                </span>
                <p>{details[open]}</p>
                <section>
                  {["Sent", "Received"].map((s, k) => (
                    <div key={s}>
                      {s}
                      <strong>
                        {
                          visible.filter((m) => m[k] === open && m[0] !== m[1])
                            .length
                        }
                      </strong>
                    </div>
                  ))}
                  {open > 0 && (
                    <>
                      <div>
                        {open > 3 ? "Calls" : "Tasks"}
                        <strong>
                          {
                            visible.filter(
                              (m) =>
                                m[1] === open && m[0] !== open && m[0] < open,
                            ).length
                          }
                        </strong>
                      </div>
                      <div>
                        Busy
                        <strong>
                          {Math.min(
                            rows[n - 1]?.[2] || 0,
                            [0, 72, 8, 63, 1, 34][open],
                          )}
                          s
                        </strong>
                      </div>
                    </>
                  )}
                </section>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

const destinations = {
  Overview: 199,
  Thread: 220,
  Inbox: 208,
  Tasks: 219,
  Memory: 210,
  Skills: 217,
  Schedules: 216,
  Activity: 198,
  Usage: 222,
  Permissions: 212,
  Settings: 256,
  Tools: 221,
  Guardrails: 205,
  Agents: 225,
  Executions: 204,
  Workflows: 265,
  Accounts: 197,
  People: 239,
  Lists: 239,
  Dashboards: 231,
  "New chat": 236,
  Folders: 242,
  Integrations: 245,
  Runs: 214,
  Coordination: 203,
  Investigation: 209,
  Models: 258,
  "Model usage": 222,
  Workload: 223,
  Projects: 242,
  Files: 242,
  Calendar: 255,
  Mail: 247,
  Issues: 254,
  Decisions: 240,
  Analytics: 231,
  General: 256,
  Members: 257,
  Notifications: 259,
  Billing: 264,
  Profile: 262,
  Preferences: 260,
  Privacy: 261,
  Security: 263,
  Deployments: 213,
  "Research agent": 200,
  Investors: 239,
  Launches: 242,
};
function ResizeHandle({
  label,
  size,
  set,
  side = 1,
  lo = 220,
  hi = 380,
  home,
}) {
  const start = useRef(null),
    apply = (v) => set(Math.max(lo, Math.min(hi, Math.round(v))));
  const sidebar = label === "sidebar",
    scale = sidebar ? 1440 / 1300 : 1;
  function key(e) {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      const step = home
        ? e.shiftKey
          ? 42
          : 14
        : sidebar
          ? e.shiftKey
            ? 48
            : 16
          : 12;
      apply(size + (e.key === "ArrowRight" ? step : -step) * side);
    } else if ((home || sidebar) && (e.key === "Home" || e.key === "End")) {
      e.preventDefault();
      apply(e.key === "Home" ? lo : hi);
    }
  }
  return (
    <div
      role="separator"
      tabIndex={0}
      aria-label={"Resize " + label}
      aria-orientation="vertical"
      aria-valuemin={lo}
      aria-valuemax={hi}
      aria-valuenow={size}
      className="railGrip"
      style={
        side === 1
          ? {
              left: "auto",
              right: home ? -6.5 : sidebar ? -5.5 : -5,
              width: sidebar ? 11 : 10,
            }
          : {}
      }
      onKeyDown={key}
      onDoubleClick={() =>
        apply(home ?? (sidebar ? 272 : side === 1 ? 254 : 320))
      }
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        e.preventDefault();
        e.currentTarget.focus({ preventScroll: true });
        e.currentTarget.setPointerCapture(e.pointerId);
        const frame = e.currentTarget.closest(".xdesktop");
        start.current = [
          e.clientX,
          size,
          (scale * frame.offsetWidth) / frame.getBoundingClientRect().width,
        ];
      }}
      onPointerMove={(e) => {
        if (start.current)
          apply(
            start.current[1] +
              (e.clientX - start.current[0]) * side * start.current[2],
          );
      }}
      onLostPointerCapture={() => (start.current = null)}
    />
  );
}
function WorkspaceRail({ i, page, P, narrow, N, theme, Theme }) {
  const demoShell = i >= 232 && i <= 235;
  const accountDelay = useRef(null),
    fullAccount =
      demoShell ||
      [
        202, 212, 214, 216, 218, 219, 220, 222, 223, 224, 226, 228, 229, 230,
        232, 236, 239, 240, 242, 244, 253,
      ].includes(i),
    teamRail = i === 225,
    fromWorkspace = useRef(false),
    accountClick = useRef(false),
    analytics = [228, 229].includes(i),
    connect = i === 227 || analytics || i === 236,
    restoreItem = useRef("");
  const [order, sortChats] = state(
      i === 236
        ? [0, 3, 4, 8, 9, 10, 11, 12, 13]
        : [2, 3, 4, 8, 9, 10, 11, 12, 13],
    ),
    [parents, reparent] = state({
      0: analytics || i === 236 ? 1 : undefined,
      2: i === 229 ? undefined : 1,
      3: 1,
      4: 1,
      10: 5,
      11: 6,
      12: 7,
      13: 7,
    });
  const projects = i === 201,
    projectIds = [1, 5, 6, 7],
    members = connect
      ? projectIds.map((p) => order.filter((j) => parents[j] === p))
      : [[2, 3, 4], [], [10], [11, 12]];
  const [project, Project] = state("All projects"),
    searchTrigger = useRef(null),
    file = useRef(null);
  const [width, W] = state(272),
    [menu, M] = state(""),
    [q, Q] = state(""),
    [org, O] = state(0),
    [lang, L] = state(0),
    [star, F] = state([0]),
    [threads, D] = state(
      split(
        connect
          ? "Q3 launch messaging|Q3 Campaign|" +
              (i === 228
                ? "Q3 revenue review"
                : i === 229
                  ? "AI spend in November"
                  : "Fix the OpenAI connection") +
              "|Ad hooks for the linen overshirt|Q3 budget split by channel|Brand assets|Hiring|Research|Onboarding email draft|August content calendar|Logo usage on partner sites|Interview questions for designers|Competitor pricing comparison|Summary of last week's reviews"
          : projects
            ? "Tone of voice, in five rules|Summer collection|Best fabric for a summer overshirt|Colour names for the linen line|Size chart for relaxed fits|Brand|Hiring|Research|Packing list for Lisbon|Reply to the agency|Interview questions for a designer|Linen suppliers in Portugal|Why people return shirts"
            : "Q3 launch messaging|Q3 Campaign|Follow-up after sales calls|Ad hooks for the linen overshirt|Q3 budget split by channel|Brand assets|Hiring|Research|Onboarding email draft|August content calendar",
      ),
    ),
    [active, A] = state(projects || analytics ? 2 : -1);
  const settingsRail =
    i === 263 ||
    i === 225 ||
    (fullAccount &&
      ["Account", "Language", "Appearance", "Learn more"].includes(menu));
  const root = useRef(null),
    companies = ["affectui", "Northwind", "Northwind Labs"],
    langs = ["English", "Deutsch", "Français", "Español"];
  const chat = [200, 201, 202, 226, 227, 228, 229, 230, 236, 237].includes(i);
  const fixedLinks = {
    218: ["Overview", "Executions", "Workflows", "Tools"],
    223: ["Overview", "Executions", "Guardrails"],
    224: ["Overview", "Executions", "Workflows"],
    253: ["Overview"],
  };
  const threadMenu = {
    223: "Overview|Agents|Executions|Workload|Guardrails",
    224: "Overview|Agents|Roadmap|Executions|Workflows",
    253: "Overview|Answer Engine Insights|My Website|Conversations|Actions",
    239: "Home|Companies 284|Contacts|Deals|Reports|New business|Renewals|Partnerships",
    214: "Thread|Inbox|Agents|Tasks|Memory|Skills|Schedules|Activity|Usage|Permissions|Settings",
    220: "Thread|Inbox|Tasks|Memory|Settings",
    222: "Thread|Inbox|Tasks|Memory|Schedules|Activity|Usage|Permissions|Settings",
    244: "Thread|Inbox|Tasks|Memory|Settings",
    218: "Overview|Agents|Executions|Workflows|Tools",
  };
  let nav = split(
    threadMenu[i] ??
      (i === 225
        ? "Thread|Inbox|Agents|Tasks|Memory|Skills|Schedules|Activity|Usage|Permissions|Settings"
        : i === 265
          ? "Workflows|Runs|Templates|Integrations|Variables|Data tables|Knowledge|Settings"
          : i >= 256 && i <= 264
            ? "Profile|Preferences|Notifications|Privacy|General|Members|Models|Security|Billing"
            : chat || i === 242 || i === 245
              ? "New chat|Folders|Integrations"
              : i === 197
                ? "Research agent|Accounts|People|Investors|Launches|Lists|Dashboards"
                : [198, 203, 208, 210, 212, 216, 217, 219].includes(i)
                  ? "Thread|Inbox|Coordination|Tasks|Memory|Skills|Schedules|Activity|Usage|Permissions|Settings"
                  : i === 199
                    ? "Overview|Agents|Model usage|Runs|Tools"
                    : i >= 204 && i <= 225
                      ? "Overview|Agents|Executions|Runs|Workload|Guardrails|Workflows|Tools"
                      : demoShell
                        ? "New chat|Folders|Integrations"
                        : "Overview|Inbox|Files|Mail|Calendar|Decisions|Analytics|Settings"),
  );
  const [archived, Archive] = state([]),
    [sections, Sections] = state({}),
    [unread, Unread] = state(analytics || i === 236 ? [3] : []),
    [folders, Fold] = state(
      connect
        ? ["Q3 Campaign"]
        : projects
          ? ["Summer collection"]
          : ["Q3 Campaign", "Brand assets", "Research"],
    ),
    [command, Cmd] = state(0);
  const trigger = useRef(null),
    menuRef = useRef(null),
    panel = useId();
  const quick = {
    "Write an email": 247,
    "Ask assistant": 236,
    "Create a task": 219,
    "Add contact to CRM": 197,
    "Schedule a meeting": 255,
    "Post an update": 220,
    "Save as page": 232,
    "New document": 232,
  };
  const choices = { ...quick, ...destinations };
  const commands = [
    ...Object.keys(quick),
    "Invite teammates",
    "Upload files",
    "Switch to dark mode",
    ...(settingsRail
      ? teamRail
        ? nav.slice(6)
        : nav
      : ["New chat", ...projectIds.map((j) => threads[j])]),
  ];
  const hints = [
    "Gmail",
    "Summaries, drafts, answers",
    "ClickUp",
    "HubSpot",
    "Google Calendar",
    "#team-updates",
    "Notion · Meeting notes",
    "N",
    "I",
    "U",
    "⇧ D",
  ];
  const detailedSearch = projects || settingsRail;
  const paths = (detailedSearch ? commands : Object.keys(choices)).filter((s) =>
    (
      s +
      " " +
      (teamRail && [5, 6].includes(commands.indexOf(s)) ? "message " : "") +
      (detailedSearch ? hints[commands.indexOf(s)] || "" : "")
    )
      .toLowerCase()
      .includes(q.toLowerCase()),
  );
  if (settingsRail && q.trim())
    paths.unshift("Ask assistant about “" + q.trim() + "”");
  function pickProject(s) {
    Project(s);
    if (s !== "All projects") Fold([s]);
    closeMenu();
  }
  function runCommand(s) {
    if (!detailedSearch) return go(choices[s]);
    if (settingsRail && s.startsWith("Ask assistant about")) return follow(236);
    if (s === "Invite teammates") return follow(257);
    if (s === "Upload files") {
      file.current?.click();
      return closeMenu();
    }
    if (s === "Switch to dark mode") {
      Theme(theme === 2 ? 1 : 2);
      return closeMenu();
    }
    if (projectIds.some((j) => threads[j] === s)) return pickProject(s);
    follow(choices[s]);
  }
  function pin(j) {
    if (connect)
      sortChats((list) =>
        list.includes(j) ? [j, ...list.filter((x) => x !== j)] : list,
      );
    F(
      star.includes(j)
        ? star.filter((x) => x !== j)
        : connect
          ? [j, ...star]
          : [...star, j],
    );
  }
  function projectRow(j) {
    if (archived.includes(j)) return null;
    const s = threads[j],
      folder = projectIds.includes(j);
    return (
      <R
        key={j}
        c={
          "threadLine" +
          (analytics && narrow ? " costCollapsed" : "") +
          ((analytics || i === 236) && !folder && parents[j]
            ? " costMember"
            : "")
        }
        s={{
          gap: 0,
          display: analytics && narrow && !folder ? "none" : undefined,
        }}
      >
        <B
          c={"row grow " + (active === j ? "sel" : "")}
          title={analytics && narrow ? s : undefined}
          aria-label={analytics && narrow ? undefined : s}
          aria-expanded={folder ? folders.includes(s) : undefined}
          act={() => {
            if (folder)
              Fold(
                folders.includes(s)
                  ? folders.filter((x) => x !== s)
                  : [...folders, s],
              );
            else A(j);
          }}
        >
          {folder && <G n={1} z={14} />}
          {(!analytics || !narrow) && <span className="trunc">{s}</span>}
        </B>
        <B
          c="flat"
          aria-haspopup="menu"
          aria-expanded={(menu === "Chat" || projectSub) && active === j}
          aria-label={"Options for " + s}
          act={() => {
            A(j);
            open("Chat");
          }}
        >
          ···
        </B>
        <B
          c="flat"
          tabIndex={analytics || i === 236 ? -1 : undefined}
          aria-label={(star.includes(j) ? "Unpin " : "Pin ") + s}
          aria-pressed={i === 236 ? star.includes(j) : undefined}
          act={() => pin(j)}
        >
          {star.includes(j) ? "★" : "☆"}
        </B>
      </R>
    );
  }
  const submenu =
    (i === 236 && menu === "Copy") ||
    [
      "Language",
      "Appearance",
      "Switch workspace",
      "Learn more",
      "Project",
      "Section",
      "Rename",
    ].includes(menu);
  useEffect(() => () => clearTimeout(accountDelay.current), [menu]);
  function closeMenu(back = false) {
    clearTimeout(accountDelay.current);
    if (back && submenu) {
      if (connect || settingsRail) {
        restoreItem.current = menu;
        showPeek(menu);
      }
      M(
        (connect || settingsRail) && !teamSub && menu === "Learn more"
          ? "Account"
          : ["Switch workspace", "Learn more"].includes(menu)
            ? "Workspace"
            : ["Rename", "Project", "Section", "Copy"].includes(menu)
              ? "Chat"
              : "Account",
      );
      return;
    }
    M("");
    if (connect || settingsRail || fullAccount)
      trigger.current?.focus({ preventScroll: true });
    else
      requestAnimationFrame(() =>
        trigger.current?.focus({ preventScroll: true }),
      );
  }
  function open(x) {
    fromWorkspace.current = x === "Workspace";
    accountClick.current = false;
    showPeek("");
    if (!menu) trigger.current = document.activeElement;
    M(menu === x ? "" : x);
    Q("");
    Cmd(0);
  }
  const go = (x) => {
    M("");
    P(x);
  };
  function follow(x) {
    if (x !== i && root.current?.closest(".detail")) {
      window.dispatchEvent(new CustomEvent("gallery:navigate", { detail: x }));
    } else go(x);
  }
  const pages = { ...destinations, Inbox: 244, Settings: 262, Runs: 215 };
  const entries = () =>
    [
      ...((projectSub
        ? menuRef.current?.querySelector(".connectChild")
        : menuRef.current
      )?.querySelectorAll(
        "[role^=menuitem],[role=option],.row:not([role]),[role=radio]",
      ) || []),
    ].filter((el) => projectSub || !el.closest(".connectChild"));
  useLayoutEffect(() => {
    if (!menu) return;
    if (menu === "Search") {
      menuRef.current?.querySelector("input")?.focus();
      return;
    }
    const buttons = entries();
    if (settingsRail && (accountSub || teamSub) && accountClick.current) {
      root.current
        ?.querySelector('[role=menuitem][aria-label="' + menu + '"]')
        ?.focus();
      return;
    }
    const preferred =
      connect && ["Language", "Appearance"].includes(menu)
        ? buttons[0]
        : buttons.find((b) => b.getAttribute("aria-checked") === "true") ||
          buttons[0];
    const item =
      restoreItem.current &&
      buttons.find((b) => b.textContent.trim().startsWith(restoreItem.current));
    restoreItem.current = "";
    (item || preferred)?.focus({ preventScroll: true });
  }, [menu]);
  function handle(e) {
    if (
      !menu &&
      analytics &&
      e.key === "ArrowDown" &&
      e.target.closest('[aria-label="AM Alex Morgan"],[title="Alex Morgan"]')
    ) {
      e.preventDefault();
      e.stopPropagation();
      open("Account");
      return;
    }
    if (
      !menu &&
      (settingsRail || fullAccount) &&
      e.key === "Escape" &&
      e.target.getAttribute("aria-label") === "AM Alex Morgan"
    ) {
      e.stopPropagation();
      return;
    }
    if (!menu) return;
    clearTimeout(accountDelay.current);
    if (
      menu === "Search" &&
      (e.ctrlKey || e.metaKey) &&
      /^[1-5]$/.test(e.key)
    ) {
      e.preventDefault();
      go(Object.values(quick)[Number(e.key) - 1]);
      return;
    }
    if (settingsRail && menu === "Search" && e.key === "Escape" && q) {
      e.preventDefault();
      e.stopPropagation();
      Q("");
      Cmd(0);
      return;
    }
    if (settingsRail && (accountSub || teamSub) && accountClick.current) {
      if (e.key === "Escape") {
        e.stopPropagation();
        e.preventDefault();
        accountClick.current = false;
        return closeMenu();
      }
      if (["ArrowRight", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        accountClick.current = false;
        entries()[0]?.focus();
        return;
      }
      if (["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) {
        e.preventDefault();
        const k = teamSub
          ? teamWorkspace
          : [
              "Language",
              "Appearance",
              "Integrations",
              "Settings",
              "Download apps",
              "Changelog",
              "Learn more",
              "Log out",
            ];
        restoreItem.current =
          k[
            e.key === "Home"
              ? 0
              : e.key === "End"
                ? 7
                : (k.indexOf(menu) + (e.key === "ArrowDown" ? 1 : 7)) % 8
          ];
        M(teamSub ? "Workspace" : "Account");
        return;
      }
    }
    if (e.key === "Escape" || (e.key === "ArrowLeft" && submenu)) {
      e.stopPropagation();
      e.preventDefault();
      closeMenu(!(analytics && projectSub && e.key === "Escape"));
      return;
    }

    if (detailedSearch && menu === "Search" && ["Home", "End"].includes(e.key))
      return;
    if (e.key === "Tab" && detailedSearch && menu === "Search") {
      e.preventDefault();
      e.stopPropagation();
      const starts = (settingsRail ? [0, 5, 7, 11] : [0, 5, 7, 11, 12])
        .map((a, j) =>
          paths.findIndex(
            (s) =>
              commands.indexOf(s) >= a &&
              commands.indexOf(s) <
                (settingsRail ? [5, 7, 11, 20] : [5, 7, 11, 12, 16])[j],
          ),
        )
        .filter((n) => n >= 0);
      if (starts.length) {
        const group = starts.findLastIndex((n) => n <= command),
          index =
            starts[
              (group + (e.shiftKey ? -1 : 1) + starts.length) % starts.length
            ];
        Cmd(index);
        entries()[index]?.scrollIntoView({ block: "nearest" });
      }
      return;
    }
    if (e.key === "Tab" && menu === "Project filter" && !e.shiftKey) {
      e.preventDefault();
      M("");
      searchTrigger.current?.focus();
      return;
    }
    if (e.key === "Tab") {
      trigger.current?.focus();
      M("");
      return;
    }
    if (e.target.matches("input") && menu !== "Search") return;
    const items = entries(),
      j = menu === "Search" ? command : items.indexOf(document.activeElement);
    if (!items.length) return;
    if (e.key === "ArrowRight" && items[j]?.getAttribute("aria-haspopup")) {
      e.preventDefault();
      e.stopPropagation();
      items[j].click();
      return;
    }
    if (e.key === "Enter" && menu === "Search") {
      e.preventDefault();
      items[j]?.click();
      return;
    }
    if (["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) {
      e.stopPropagation();
      e.preventDefault();
      const k =
        e.key === "Home"
          ? 0
          : e.key === "End"
            ? items.length - 1
            : (j + (e.key === "ArrowDown" ? 1 : -1) + items.length) %
              items.length;
      if (menu === "Search") Cmd(k);
      else items[k].focus({ preventScroll: true });
      items[k].scrollIntoView({ block: "nearest" });
    } else if (
      menu !== "Search" &&
      e.key.length === 1 &&
      e.key !== " " &&
      !e.ctrlKey &&
      !e.metaKey
    ) {
      const t = items
        .slice(j + 1)
        .concat(items.slice(0, j + 1))
        .find((b) =>
          b.innerText.trim().toLowerCase().startsWith(e.key.toLowerCase()),
        );
      if (t) {
        e.preventDefault();
        t.focus();
      }
    }
  }

  useEffect(() => {
    if (!menu) return;
    const close = (e) => {
      if (!root.current?.contains(e.target)) M("");
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [menu]);
  useEffect(() => {
    const trigger = (e) => {
      if (
        root.current?.closest(".detail") &&
        (e.metaKey || e.ctrlKey) &&
        e.key.toLowerCase() === "k"
      ) {
        e.preventDefault();
        trigger.current = document.activeElement;
        M("Search");
        Q("");
        Cmd(0);
      }
    };
    window.addEventListener("keydown", trigger);
    return () => window.removeEventListener("keydown", trigger);
  }, []);
  const w = narrow
    ? connect
      ? 44
      : 46
    : ((width + (projects ? 52 : 0)) * 1300) / 1440;
  const previous = useRef(narrow);
  useLayoutEffect(() => {
    if (previous.current === narrow) return;
    const node = root.current;
    if (
      node &&
      !fullAccount &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      node.animate(
        [
          { width: (previous.current ? 46 : (width * 1300) / 1440) + "px" },
          { width: w + "px" },
        ],
        { duration: 420, easing: "cubic-bezier(.22,1,.36,1)" },
      );
    previous.current = narrow;
  }, [narrow, w, width]);
  function accountHover(e, s, j) {
    if (!settingsRail) return;
    clearTimeout(accountDelay.current);
    e.currentTarget.focus({ preventScroll: true });
    if (j === 0 || j === 1 || j === 6) {
      accountDelay.current = setTimeout(() => {
        accountClick.current = true;
        M(s);
      }, 110);
    } else if (accountSub) {
      restoreItem.current = s;
      M("Account");
    }
  }
  const accountOptions = () =>
    map(
      "Language|Appearance|Integrations|Settings|Download apps|Changelog|Learn more|Log out",
      (s, j) => (
        <B
          key={s}
          role="menuitem"
          tabIndex={settingsRail ? -1 : undefined}
          aria-label={s}
          onMouseEnter={(e) => accountHover(e, s, j)}
          onMouseLeave={(e) => {
            clearTimeout(accountDelay.current);
            if (
              fullAccount &&
              ![0, 1, 6].includes(j) &&
              e.currentTarget === document.activeElement
            ) {
              const list = e.currentTarget.closest('[role="menu"]');
              if (
                list &&
                !list.contains(
                  e.relatedTarget instanceof Node ? e.relatedTarget : null,
                )
              ) {
                list.tabIndex = -1;
                list.focus({ preventScroll: true });
              }
            }
          }}
          aria-expanded={
            (connect || settingsRail) && (j < 2 || j === 6)
              ? menu === s
              : undefined
          }
          aria-haspopup={
            j < 2 || ((connect || settingsRail) && j === 6) ? "menu" : undefined
          }
          c="row"
          act={(e) => {
            clearTimeout(accountDelay.current);
            accountClick.current = e.detail > 0;
            return teamRail && j === 5
              ? closeMenu()
              : j === 2 || j === 3 || j === 5
                ? follow(j === 2 ? 245 : j === 3 ? 262 : 198)
                : M(s);
          }}
        >
          {fullAccount ? (
            <>
              <div className="accountGlyph">
                <G n={[22, 30, 24, 4, 15, 23, 28, 25][j]} z={21} />
              </div>
              <span className="accountText">{s}</span>
            </>
          ) : (
            <>
              {settingsRail && (
                <G n={[22, 30, 24, 4, 15, 23, 28, 25][j]} z={21} />
              )}
              {s}
              {space}
            </>
          )}
          {settingsRail
            ? [0, 1, 6].includes(j) && <G n={21} />
            : j === 0
              ? langs[lang]
              : j === 1
                ? "›"
                : ""}
        </B>
      ),
    );
  const teamSub =
    teamRail &&
    fromWorkspace.current &&
    ["Switch workspace", "Learn more"].includes(menu);
  const teamWorkspace = [
    "Invite people",
    "Workspace settings",
    "Analytics",
    "Billing",
    "Usage & limits",
    "Members",
    "Learn more",
    "Switch workspace",
  ];
  const accountSub =
    !teamSub &&
    (connect || settingsRail) &&
    ["Language", "Appearance", "Learn more"].includes(menu);
  const children =
    i === 236 ? ["Section", "Project", "Copy"] : ["Section", "Project"];
  const projectSub = connect && children.includes(menu);
  const [peek, showPeek] = state("");
  const nested = projectSub ? menu : connect && menu === "Chat" ? peek : "";
  function previewMenu(name) {
    if (connect && menu === "Chat")
      showPeek(children.includes(name) ? name : "");
  }
  const projectActions = projectIds.includes(active)
    ? [
        star.includes(active) ? "Unpin" : "Pin",
        "Rename",
        "Section",
        "Open project page",
        "Archive chats",
        "Remove project",
      ]
    : [
        "Rename",
        star.includes(active) ? "Unpin" : "Pin",
        unread.includes(active) ? "Mark as read" : "Mark as unread",
        "Project",
        "Section",
        "Share",
        "Copy",
        "Open in new window",
        "Archive",
      ];
  const subItems =
    nested === "Copy"
      ? ["Copy link", "Copy as Markdown", "Copy chat ID"]
      : nested === "Project"
        ? [...projectIds.map((j) => threads[j]), "No project"]
        : ["Pinned", projectIds.includes(active) ? "Projects" : "Chats"];
  const currentSub =
    nested === "Project"
      ? i === 229 && active === 2 && parents[2] === undefined
        ? ""
        : threads[parents[active]] || "No project"
      : star.includes(active)
        ? "Pinned"
        : subItems[1];
  function changeSub(s) {
    if (nested === "Copy") {
      const ref = new URL(location.href);
      ref.searchParams.set("chat", String(active));
      const value =
        s === "Copy link"
          ? ref.href
          : s === "Copy chat ID"
            ? String(active)
            : "# " + threads[active];
      navigator.clipboard?.writeText(value).catch(() => {});
      closeMenu();
      return;
    }
    if (nested === "Project") {
      const target = threads.indexOf(s);
      reparent((old) => ({ ...old, [active]: target < 0 ? null : target }));
      sortChats((rows) => [active, ...rows.filter((j) => j !== active)]);
    } else if ((s === "Pinned") !== star.includes(active)) pin(active);
    closeMenu();
  }
  const actionName = (s) =>
    !connect || projectIds.includes(active)
      ? s
      : s +
        ({
          Rename: " ⌥⌘R",
          Pin: " ⌥⌘P",
          Unpin: " ⌥⌘P",
          "Mark as unread": " ⇧⌘U",
          "Mark as read": " ⇧⌘U",
          Archive: " ⇧⌘A",
        }[s] || "");
  return (
    <div
      ref={root}
      className={fullAccount ? "workspaceAccount" : ""}
      style={{
        position: "relative",
        height: "100%",
        width: fullAccount ? "max-content" : w,
        flexShrink: 0,
        zIndex: 5,
        ...(fullAccount
          ? {
              display: "grid",
              gridTemplateColumns: w + "px",
              gridTemplateRows: "100%",
              transition:
                previous.current !== narrow
                  ? "grid-template-columns .42s cubic-bezier(.22,1,.36,1)"
                  : "none",
            }
          : {}),
      }}
      onKeyDown={handle}
    >
      <V
        c="xnav"
        s={{
          width: "100%",
          height: "100%",
          background: i === 233 ? paper : "var(--soft)",
          gap: 5,
          padding: narrow ? 5 : 12,
          overflow: "auto",
          scrollbarWidth: "thin",
          borderRadius: i >= 233 && i <= 235 ? 14 : 0,
        }}
      >
        {projects && (
          <>
            <V c="projectStrip">
              <B
                c="flat"
                aria-label="affectui"
                aria-haspopup="menu"
                aria-expanded={menu === "Workspace"}
                act={() => open("Workspace")}
              >
                <i className="railBrand" />
              </B>
              {map(
                "Chats|Tasks|Runs|Folders|Integrations|Notifications|Settings",
                (s, j) => (
                  <React.Fragment key={s}>
                    {j === 5 && space}
                    <B
                      c={j === 0 ? "sel" : "flat"}
                      aria-label={s}
                      act={() => follow([201, 219, 215, 242, 245, 259, 262][j])}
                    >
                      <G n={[5, 13, 14, 1, 8, 30, 4][j]} />
                    </B>
                  </React.Fragment>
                ),
              )}
              <B
                c="flat"
                aria-label="Alex Morgan"
                aria-haspopup="menu"
                aria-expanded={menu === "Account"}
                act={() => open("Account")}
              >
                AM
              </B>
            </V>
            <R>
              <B
                c="flat grow"
                aria-haspopup="menu"
                aria-expanded={menu === "Project filter"}
                act={() => open("Project filter")}
              >
                {project}
                {space}
                <G n={21} />
              </B>
              <B
                ref={searchTrigger}
                c="flat"
                aria-label="Search"
                aria-haspopup="dialog"
                aria-expanded={menu === "Search"}
                act={() => open("Search")}
              >
                <G n={0} />
              </B>
            </R>
            <B c="row" aria-label="New chat" act={() => follow(236)}>
              <G n={3} />
              New chat
            </B>
            {project === "All projects" && star.length > 0 && (
              <small>Pinned</small>
            )}
            {star.map((j) =>
              project === "All projects" || (j === 0 && project === "Brand")
                ? projectRow(j)
                : null,
            )}
            <small>Projects</small>
            {projectIds.map((j, k) =>
              project !== "All projects" && project !== threads[j] ? null : (
                <React.Fragment key={j}>
                  {projectRow(j)}
                  {folders.includes(threads[j]) && (
                    <V s={{ paddingLeft: 16, gap: 1 }}>
                      {members[k].length ? (
                        members[k].map((m) => projectRow(m))
                      ) : (
                        <small>No chats yet</small>
                      )}
                    </V>
                  )}
                </React.Fragment>
              ),
            )}
            {project === "All projects" && (
              <>
                <small>Chats</small>
                {[8, 9].map((j) => projectRow(j))}
              </>
            )}
          </>
        )}

        {!projects && (
          <>
            <R s={{ justifyContent: narrow ? "center" : "unset" }}>
              {i >= 256 && i <= 264 && !narrow ? (
                <B c="flat grow" aria-label="Back to app" act={() => go(236)}>
                  {i === 263 ? (
                    <>
                      <G n={25} />
                      Settings
                    </>
                  ) : (
                    <>← Back to app</>
                  )}
                </B>
              ) : (
                !narrow && (
                  <B
                    c="flat grow"
                    act={() => open("Workspace")}
                    aria-haspopup="menu"
                    aria-expanded={menu === "Workspace"}
                    aria-label={companies[org]}
                  >
                    {teamRail ? (
                      <span aria-hidden="true" className="teamLogo">
                        <G n={22} z={10} />
                      </span>
                    ) : (
                      <Bot z={22} />
                    )}
                    <b className="trunc">{companies[org]}</b>
                    {space}
                    {i === 225 ? <G n={15} z={11} /> : "⌄"}
                  </B>
                )
              )}
              <B
                c="flat"
                aria-label={narrow ? "Expand sidebar" : "Collapse sidebar"}
                aria-description={
                  narrow ? "Sidebar is collapsed" : "Sidebar is expanded"
                }
                act={() => N(!narrow)}
              >
                <G n={10} />
                {demoShell && !narrow && <PanelHint />}
              </B>
            </R>
            {i === 232 && (
              <div
                className="wtTop"
                style={{ width: 1300 - w - (page === 232 ? 325 : 0), left: w }}
              >
                <button aria-label="New chat">
                  New chat <G n={15} z={11} />
                </button>
                {space}
                <button aria-label="Share">
                  <G n={26} />
                </button>
                <button aria-label="More">···</button>
              </div>
            )}
            <B
              c="row"
              aria-label={narrow ? "Search" : "Search… ⌘K"}
              aria-keyshortcuts={settingsRail ? "Meta+K" : "Meta+K Control+K"}
              aria-haspopup="dialog"
              aria-expanded={menu === "Search"}
              act={() => open("Search")}
            >
              <G n={0} />
              {!narrow && (
                <>
                  Search…{space}
                  <small>⌘K</small>
                </>
              )}
            </B>
            {nav.map((s, j) => (
              <React.Fragment key={s}>
                {i === 225 && !narrow && j === 6 && (
                  <span className="secGroup">Workspace</span>
                )}
                {i === 263 && !narrow && [0, 4].includes(j) && (
                  <span className="secGroup">
                    {j ? "Workspace" : "Personal"}
                  </span>
                )}
                <B
                  key={s}
                  aria-current={
                    ((i === 263 || i === 225 || fullAccount) &&
                      pages[s] === page) ||
                    (i === 218 && s === "Executions") ||
                    (i === 214 && s === "Agents") ||
                    (i === 224 && s === "Roadmap")
                      ? "page"
                      : undefined
                  }
                  aria-label={
                    i === 218 && narrow
                      ? undefined
                      : s === "Inbox" && !narrow && (i === 225 || threadMenu[i])
                        ? i === 225 || i === 214
                          ? "Inbox 2"
                          : "Inbox 5"
                        : s
                  }
                  title={s}
                  c={
                    "row " +
                    (pages[s] === page ? "sel" : "") +
                    (fixedLinks[i]?.includes(s) ? " stayOnPage" : "")
                  }
                  act={() => {
                    if (
                      !fixedLinks[i]?.includes(s) &&
                      !(i === 232 && s === "New chat")
                    )
                      follow(pages[s] ?? i);
                  }}
                >
                  <G
                    n={
                      s === "Settings"
                        ? 4
                        : [2, 9, 22, 1, 14, 1, 8, 23, 4, 30, 31][j]
                    }
                  />
                  {fullAccount ? (
                    <span
                      aria-hidden={narrow}
                      className="railCaption"
                      style={{ opacity: narrow ? 0 : 1 }}
                    >
                      {s}
                    </span>
                  ) : (
                    !narrow && <span className="trunc">{s}</span>
                  )}
                  {(i === 225 || threadMenu[i]) && s === "Inbox" && !narrow && (
                    <>
                      {space}
                      {i === 225 || i === 214 ? 2 : 5}
                    </>
                  )}
                </B>
              </React.Fragment>
            ))}
            {demoShell && (
              <>
                {!narrow && <small className="wtProjects">Projects</small>}
                {map("Q3 Campaign|Brand assets|Hiring|Research", (s) => (
                  <B
                    key={s}
                    c="row"
                    title={s}
                    aria-label={s}
                    act={() => {
                      follow(243);
                      if (location.hash === "#folder")
                        history.replaceState(
                          { ...history.state, folder: s },
                          "",
                        );
                    }}
                  >
                    <G n={1} />
                    {!narrow && s}
                  </B>
                ))}
              </>
            )}
            {chat &&
              narrow &&
              !analytics &&
              map("Q3 Campaign|Brand assets|Hiring|Research", (s, j) => (
                <B
                  key={s}
                  c={connect ? "flat connectFolder" : "flat"}
                  title={s}
                  aria-label={connect ? undefined : s}
                  aria-expanded={folders.includes(s)}
                  act={() => {
                    Fold(
                      folders.includes(s)
                        ? folders.filter((x) => x !== s)
                        : [...folders, s],
                    );
                    if (!connect) N(false);
                  }}
                >
                  <G n={1} />
                </B>
              ))}
            {connect && (!narrow || analytics) && (
              <>
                {!narrow && (
                  <div role="group" aria-label="Pinned" className="railSet">
                    <small className="hr">Pinned</small>
                    {star.map(projectRow)}
                  </div>
                )}
                <div role="group" aria-label="Projects" className="railSet">
                  {!narrow && <small className="hr">Projects</small>}
                  {projectIds.map((j, k) => (
                    <React.Fragment key={j}>
                      {!star.includes(j) && projectRow(j)}
                      {folders.includes(threads[j]) &&
                        members[k]
                          .filter((id) => !star.includes(id))
                          .map(projectRow)}
                    </React.Fragment>
                  ))}
                </div>
                {!narrow && (
                  <div role="group" aria-label="Chats" className="railSet">
                    <small className="hr">Chats</small>
                    {order
                      .filter((id) => !parents[id] && !star.includes(id))
                      .map(projectRow)}
                  </div>
                )}
              </>
            )}
            {chat && !connect && !narrow && (
              <>
                <small className="hr">Chats</small>
                {threads
                  .map((s, j) => ({ s, j }))
                  .filter(({ j }) => !archived.includes(j))
                  .filter(
                    ({ j }) =>
                      ![2, 3, 4, 8, 9].includes(j) ||
                      folders.includes(
                        threads[{ 2: 1, 3: 5, 4: 1, 8: 6, 9: 7 }[j]],
                      ),
                  )
                  .sort(
                    (a, b) =>
                      Number(star.includes(b.j)) - Number(star.includes(a.j)),
                  )
                  .map(({ s, j }) => (
                    <R key={j} c="threadLine" s={{ gap: 0 }}>
                      <B
                        aria-expanded={
                          [1, 5, 6, 7].includes(j)
                            ? folders.includes(s)
                            : undefined
                        }
                        c={"row grow " + (active === j ? "sel" : "")}
                        act={() => {
                          A(j);
                          if ([1, 5, 6, 7].includes(j))
                            Fold(
                              folders.includes(s)
                                ? folders.filter((x) => x !== s)
                                : [...folders, s],
                            );
                          else go(i);
                        }}
                      >
                        <span className="trunc">
                          {unread.includes(j) ? "● " : ""}
                          {s}
                          {sections[j] ? " · " + sections[j] : ""}
                        </span>
                      </B>
                      <B
                        c="flat"
                        tabIndex={analytics || i === 236 ? -1 : undefined}
                        aria-label={(star.includes(j) ? "Unpin " : "Pin ") + s}
                        aria-pressed={i === 236 ? star.includes(j) : undefined}
                        act={() => pin(j)}
                      >
                        {star.includes(j) ? "★" : "☆"}
                      </B>
                      <B
                        c="flat"
                        aria-haspopup="menu"
                        aria-expanded={
                          (menu === "Chat" || projectSub) && active === j
                        }
                        aria-label={"Options for " + s}
                        act={() => {
                          A(j);
                          open("Chat");
                        }}
                      >
                        ···
                      </B>
                    </R>
                  ))}
              </>
            )}
            {space}
            {(demoShell || i === 236) && !narrow && <ShellGuide />}
            {archived.length > 0 && !narrow && (
              <B c="row" act={() => Archive([])}>
                Restore archived · {archived.length}
              </B>
            )}
            <B
              c={
                (connect || fullAccount) && narrow
                  ? "row connectAccount"
                  : "row"
              }
              title={
                (connect || fullAccount) && narrow ? "Alex Morgan" : undefined
              }
              aria-label={
                (connect || fullAccount) && narrow
                  ? undefined
                  : narrow
                    ? "Alex Morgan"
                    : "AM Alex Morgan"
              }
              aria-haspopup="menu"
              aria-expanded={menu === "Account" || accountSub}
              act={() => open("Account")}
            >
              {connect || fullAccount || i === 263 || i === 225 ? (
                <span className="connectAM">AM</span>
              ) : (
                <Face z={22} />
              )}
              {!narrow && (
                <>
                  Alex Morgan{space}
                  {i === 263 || i === 225 ? <G n={15} z={11} /> : "···"}
                </>
              )}
            </B>
          </>
        )}
        {detailedSearch && <input type="file" hidden ref={file} />}
      </V>
      {!narrow && <ResizeHandle label="sidebar" size={width} set={W} />}
      {teamRail && (menu === "Workspace" || teamSub) && (
        <Box
          role="menu"
          ref={menu === "Workspace" ? menuRef : undefined}
          c="workspaceMenu secAccount teamWorkspace"
        >
          {teamWorkspace.map((s, j) => (
            <B
              role="menuitem"
              key={s}
              tabIndex={-1}
              c="row"
              aria-label={s}
              aria-expanded={j > 5 ? menu === s : undefined}
              aria-haspopup={j > 5 ? "menu" : undefined}
              onMouseEnter={(e) => {
                clearTimeout(accountDelay.current);
                e.currentTarget.focus({ preventScroll: true });
                if (j > 5)
                  accountDelay.current = setTimeout(() => {
                    accountClick.current = true;
                    M(s);
                  }, 110);
                else if (teamSub) {
                  restoreItem.current = s;
                  M("Workspace");
                }
              }}
              onMouseLeave={() => clearTimeout(accountDelay.current)}
              act={(e) => {
                clearTimeout(accountDelay.current);
                accountClick.current = e.detail > 0;
                if (j >= 6) M(s);
                else follow([257, 257, 231, 264, 264, 257][j]);
              }}
            >
              <G n={[13, 4, 8, 31, 22, 13, 23, 16][j]} z={20} />
              {s}
              {space}
              {j > 5 && <G n={21} />}
            </B>
          ))}
        </Box>
      )}
      {settingsRail && (menu === "Account" || accountSub) && (
        <Box
          role="menu"
          ref={menu === "Account" ? menuRef : undefined}
          c="workspaceMenu secAccount"
        >
          <R c="secIdentity">
            <span>AM</span>
            <div>
              Alex Morgan<small>alex@affectui.com</small>
            </div>
          </R>
          {accountOptions()}
        </Box>
      )}
      {settingsRail && menu === "Search" && (
        <div className="secBackdrop" onClick={() => closeMenu()} />
      )}
      {accountSub && !settingsRail && (
        <Box
          role="menu"
          c="workspaceMenu"
          s={{ left: 15, bottom: 45, width: 290 }}
        >
          {accountOptions()}
        </Box>
      )}
      {menu &&
        !(teamRail && menu === "Workspace") &&
        !(settingsRail && menu === "Account") && (
          <Box
            key={menu}
            id={panel}
            ref={menuRef}
            role={menu === "Search" ? "dialog" : "menu"}
            aria-label={
              i === 236 && (menu === "Chat" || projectSub) ? undefined : menu
            }
            c={
              "workspaceMenu appear" +
              (settingsRail
                ? menu === "Search"
                  ? " secSearch"
                  : teamSub
                    ? " secNested teamWorkspaceSub"
                    : accountSub
                      ? " secNested"
                      : ""
                : "")
            }
            s={{
              overflow: nested ? "visible" : undefined,
              left: accountSub ? 310 : Math.min(24, w - 8),
              top: [
                "Workspace",
                "Search",
                "Switch workspace",
                "Project filter",
              ].includes(menu)
                ? 52
                : undefined,
              bottom: [
                "Workspace",
                "Search",
                "Switch workspace",
                "Project filter",
              ].includes(menu)
                ? undefined
                : 45,
            }}
          >
            {!connect &&
              !settingsRail &&
              menu !== "Project filter" &&
              !(projects && menu === "Search") && (
                <Head a={menu}>
                  <B aria-label="Close" act={() => closeMenu()}>
                    ×
                  </B>
                </Head>
              )}
            {menu === "Project filter" ? (
              [
                "All projects",
                ...projectIds.map((j) => threads[j]),
                "New project",
              ].map((s, j) => (
                <B
                  c="row"
                  key={s}
                  role={j === 5 ? "menuitem" : "menuitemradio"}
                  aria-checked={j === 5 ? undefined : project === s}
                  act={() => (j === 5 ? closeMenu() : pickProject(s))}
                >
                  {s}
                </B>
              ))
            ) : teamSub && menu === "Switch workspace" ? (
              [
                "affectui Pro · Personal",
                "Personal Free",
                "Create workspace",
              ].map((s, j) => (
                <B
                  key={s}
                  c="row"
                  tabIndex={-1}
                  role={j === 2 ? "menuitem" : "menuitemradio"}
                  aria-checked={j === 2 ? undefined : org === j}
                  aria-label={s}
                  act={() => closeMenu()}
                >
                  {j === 2 ? (
                    <>
                      <G n={3} />
                      {s}
                    </>
                  ) : (
                    <div>
                      {s.split(" ")[0]}
                      <small>{s.split(" ").slice(1).join(" ")}</small>
                    </div>
                  )}
                  {space}
                  {org === j && <G n={12} />}
                </B>
              ))
            ) : menu === "Switch workspace" ? (
              companies.map((s, j) => (
                <B
                  role="menuitemradio"
                  aria-checked={j === org}
                  c="row"
                  key={s}
                  act={() => {
                    O(j);
                    closeMenu();
                  }}
                >
                  <Bot n={j} />
                  {s}
                  {space}
                  {j === org ? "✓" : ""}
                </B>
              ))
            ) : menu === "Workspace" ? (
              map(
                "Invite people|Workspace settings|Analytics|Billing|Usage & limits|Members|Learn more|Switch workspace",
                (s, j) => (
                  <B
                    c="row"
                    role="menuitem"
                    key={s}
                    aria-haspopup={j >= 6 ? "menu" : undefined}
                    act={() =>
                      j === 7
                        ? M(s)
                        : j === 0 || j === 6
                          ? M(s)
                          : go([257, 256, 231, 264, 222, 257][j])
                    }
                  >
                    {s}
                  </B>
                ),
              )
            ) : menu === "Search" ? (
              <>
                <input
                  autoFocus
                  aria-label="Command"
                  role="combobox"
                  aria-controls={panel + "-commands"}
                  aria-expanded={true}
                  aria-activedescendant={
                    paths.length ? panel + "-cmd-" + command : undefined
                  }
                  placeholder={
                    settingsRail ? "Type a command or search…" : "Search…"
                  }
                  value={q}
                  onChange={(e) => {
                    Q(e.target.value);
                    Cmd(0);
                    if (settingsRail)
                      menuRef.current
                        ?.querySelector("[role=listbox]")
                        ?.scrollTo(0, 0);
                  }}
                />
                <V
                  role="listbox"
                  id={panel + "-commands"}
                  aria-label="Commands"
                >
                  {paths.map((s, j) => (
                    <React.Fragment key={s}>
                      {settingsRail && !q && [0, 5, 7, 11].includes(j) && (
                        <small className="secCommandsTitle">
                          {
                            {
                              0: "Suggestions",
                              5: "Share",
                              7: "General",
                              11: "Settings",
                            }[j]
                          }
                        </small>
                      )}
                      <B
                        key={s}
                        onMouseMove={settingsRail ? () => Cmd(j) : undefined}
                        id={panel + "-cmd-" + j}
                        role="option"
                        tabIndex={settingsRail ? -1 : undefined}
                        aria-selected={command === j}
                        c={"row " + (command === j ? "sel" : "")}
                        act={() => runCommand(s)}
                      >
                        {settingsRail && (
                          <G
                            n={
                              [9, 22, 12, 13, 6, 5, 14, 14, 13, 7, 30][
                                commands.indexOf(s)
                              ] ?? 4
                            }
                          />
                        )}
                        {s}
                        {detailedSearch && hints[commands.indexOf(s)] && (
                          <small>{hints[commands.indexOf(s)]}</small>
                        )}
                        {(detailedSearch
                          ? commands.indexOf(s) >= 0 && commands.indexOf(s) < 5
                          : j < 5 && !q) && (
                          <small>
                            Ctrl{" "}
                            {(detailedSearch ? commands.indexOf(s) : j) + 1}
                          </small>
                        )}
                      </B>
                    </React.Fragment>
                  ))}
                  {!paths.length && <small>No commands found</small>}
                </V>
                {settingsRail && (
                  <R c="secShortcut">
                    <kbd>Tab</kbd> to jump between sections{space}
                    <kbd>Ctrl</kbd>
                    <kbd>K</kbd> to open
                  </R>
                )}
              </>
            ) : menu === "Chat" || projectSub ? (
              <>
                {projectActions.map((s) => (
                  <React.Fragment key={s}>
                    <B
                      key={s}
                      role="menuitem"
                      tabIndex={analytics || i === 236 ? -1 : undefined}
                      c="row"
                      onFocus={() => previewMenu(s)}
                      onMouseMove={() => previewMenu(s)}
                      aria-haspopup={children.includes(s) ? "menu" : undefined}
                      act={() => {
                        if (s === "Pin" || s === "Unpin") {
                          pin(active);
                          closeMenu();
                        } else if (s.startsWith("Mark")) {
                          Unread(
                            unread.includes(active)
                              ? unread.filter((n) => n !== active)
                              : [...unread, active],
                          );
                          closeMenu();
                        } else if (s === "Open project page") go(242);
                        else if (
                          s === "Archive" ||
                          s === "Archive chats" ||
                          s === "Remove project"
                        ) {
                          Archive([...archived, active]);
                          closeMenu();
                        } else M(s);
                      }}
                    >
                      {actionName(s)}
                      {space}
                      {!connect && ["Section", "Project"].includes(s)
                        ? "›"
                        : ""}
                    </B>
                    {nested && s === nested && (
                      <V
                        role="menu"
                        c="connectChild"
                        s={{
                          position: "absolute",
                          left: "100%",
                          top: 22,
                          background: paper,
                          padding: 5,
                          width: 212,
                          boxShadow: "0 4px 16px #0002",
                          borderRadius: 10,
                        }}
                      >
                        {subItems.map((opt) => (
                          <B
                            key={opt}
                            role={
                              nested === "Copy" ? "menuitem" : "menuitemradio"
                            }
                            tabIndex={analytics || i === 236 ? -1 : undefined}
                            aria-checked={
                              nested === "Copy" ? undefined : opt === currentSub
                            }
                            c="row"
                            act={() => changeSub(opt)}
                          >
                            {opt}
                          </B>
                        ))}
                      </V>
                    )}
                  </React.Fragment>
                ))}
              </>
            ) : menu === "Rename" ? (
              <input
                autoFocus
                aria-label="Rename chat"
                value={threads[active]}
                onChange={(e) =>
                  D(threads.map((s, j) => (active === j ? e.target.value : s)))
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") closeMenu();
                }}
              />
            ) : menu === "Section" || menu === "Project" ? (
              (menu === "Project"
                ? ["No project", threads[1], threads[5], threads[6], threads[7]]
                : ["Recent", "Pinned", "Personal", "Work"]
              ).map((s) => (
                <B
                  c="row"
                  key={s}
                  role="menuitemradio"
                  aria-checked={sections[active] === s}
                  act={() => {
                    Sections({ ...sections, [active]: s });
                    closeMenu();
                  }}
                >
                  {s}
                </B>
              ))
            ) : menu === "Learn more" ? (
              map(
                (connect || settingsRail) && !teamSub
                  ? "Documentation|Help & feedback"
                  : "Documentation|Changelog|Help & feedback",
                (s, j) => (
                  <B
                    key={s}
                    c="row"
                    role="menuitem"
                    tabIndex={settingsRail ? -1 : undefined}
                    act={() =>
                      teamRail ? closeMenu() : j === 1 ? go(198) : M(s)
                    }
                  >
                    {s}
                  </B>
                ),
              )
            ) : menu === "Language" || menu === "Appearance" ? (
              (menu === "Language" ? langs : ["System", "Light", "Dark"]).map(
                (s, j) => (
                  <B
                    key={s}
                    role="menuitemradio"
                    tabIndex={settingsRail ? -1 : undefined}
                    aria-label={s}
                    aria-checked={(menu === "Language" ? lang : theme) === j}
                    c="row"
                    act={() => {
                      if (menu === "Language") L(j);
                      else Theme(j);
                      closeMenu();
                    }}
                  >
                    {settingsRail && menu === "Language" && (
                      <span aria-hidden="true" className={"secFlag flag" + j} />
                    )}
                    {s}
                    {space}
                    {(menu === "Language" ? lang : theme) === j ? "✓" : ""}
                  </B>
                ),
              )
            ) : menu === "Account" ? (
              accountOptions()
            ) : (
              <>
                <small>{menu} · Demo workspace</small>
                <B role="menuitem" act={() => closeMenu()}>
                  Done
                </B>
              </>
            )}
          </Box>
        )}
    </div>
  );
}

function AccountGrid() {
  const data = split(
      "Bluepeak|Lumen Health|Orbit Freight|Fernway|Quanta Retail|Halcyon AI|Kestrel Pay|Mosaic Learning|Tidepool|Ardent Robotics|Corvid Security|Sundial Energy",
    ),
    countries = split(
      "Canada|United States|France|Germany|India|Japan|Singapore|Australia|Portugal|Israel|Netherlands|Spain",
    ),
    signals = split(
      "Hiring surge|New funding|Product launch|New market|Team growth|New leadership",
    );
  const [sort, S] = state(-1),
    [dir, D] = state(1),
    [v, Vv] = state(-1),
    [filter, F] = state([]),
    [open, O] = state(false),
    [pg, P] = state(0),
    [saved, Save] = state([]);
  const items = data
    .map((s, j) => [s, signals[j % 6], 2010 + j, 98 - j * 3, countries[j], j])
    .filter((a) => !filter.length || filter.some((x) => a.includes(x)))
    .sort((a, b) =>
      sort < 0 ? 0 : dir * String(a[sort]).localeCompare(String(b[sort])),
    );
  return (
    <V s={{ position: "relative" }}>
      <Head a="Accounts" b={items.length + " companies"}>
        <B act={() => O(!open)}>
          Filter{filter.length ? " · " + filter.length : ""}
        </B>
      </Head>
      {open && (
        <Box
          c="appear"
          s={{ position: "absolute", right: 0, top: 46, width: 340, zIndex: 3 }}
        >
          <Head a="Filter">
            <B act={() => F([])}>Clear all</B>
            <B act={() => O(false)}>×</B>
          </Head>
          {[signals, countries].map((arr, j) => (
            <V key={j}>
              <small>{j ? "Country" : "Signal"}</small>
              <R c="wraps">
                {arr.map((s) => (
                  <B
                    key={s}
                    c={filter.includes(s) ? "sel" : ""}
                    act={() => {
                      P(0);
                      F(
                        filter.includes(s)
                          ? filter.filter((x) => x !== s)
                          : [...filter, s],
                      );
                    }}
                  >
                    {s}
                  </B>
                ))}
              </R>
            </V>
          ))}
        </Box>
      )}
      <Grid n={4} s={{ gridTemplateColumns: "1.25fr 1.2fr .7fr .6fr" }}>
        {map("Company|Signal|Found|Fit", (s, j) => (
          <B
            c="flat"
            key={s}
            act={() => {
              S(j);
              D(j === sort ? -dir : 1);
            }}
          >
            {s}
            {sort === j ? (dir === 1 ? " ↑" : " ↓") : ""}
          </B>
        ))}
      </Grid>
      {items.slice(pg * 6, pg * 6 + 6).map((a, k) => (
        <Grid
          n={4}
          key={a[0]}
          role="button"
          className={"click " + (a[5] === v ? "sel" : "")}
          s={{ padding: 7, gridTemplateColumns: "1.25fr 1.2fr .7fr .6fr" }}
          onClick={() => Vv(a[5])}
        >
          <R>
            <Brand n={a[5]} />
            {a[0]}
          </R>
          <small>{a[1]}</small>
          <small>{a[2]}</small>
          <b>{a[3]}%</b>
        </Grid>
      ))}
      <R>
        <B disabled={pg === 0} act={() => P(pg - 1)}>
          Previous page
        </B>
        {space}
        {pg + 1}
        {space}
        <B disabled={(pg + 1) * 6 >= items.length} act={() => P(pg + 1)}>
          Next page
        </B>
      </R>
      {v >= 0 && (
        <Box c="taskSheet">
          <Head a={data[v]} b={countries[v]} icon={<Brand n={v} />}>
            <B aria-label="Close account" act={() => Vv(-1)}>
              ×
            </B>
          </Head>
          <b>{signals[v % 6]}</b>
          <MiniBars seed={v} />
          <B
            act={() =>
              Save(
                saved.includes(v)
                  ? saved.filter((x) => x !== v)
                  : [...saved, v],
              )
            }
          >
            {saved.includes(v) ? "Remove from list" : "Add to list"}
          </B>
        </Box>
      )}
    </V>
  );
}

const costUnits = split(
  "Opus 5.5|Sonnet 5.5|Haiku 5.5|GPT-6|GPT-6 mini|Gemini 3.8 Pro|Gemini 3.8 Flash",
);
function costRows(names, values) {
  return split(names).map((name, i) => {
    const parts = values[i]
      .map((total, j) => ({ name: costUnits[j], total }))
      .filter((p) => p.total)
      .sort((a, b) => b.total - a.total);
    return { name, parts, total: parts.reduce((a, b) => a + b.total, 0) };
  });
}
const costProviders = costRows("Anthropic|OpenAI|Google", [
  [26100, 9800, 1400],
  [0, 0, 0, 5900, 1100],
  [0, 0, 0, 0, 0, 3000, 900],
]);
const costTeams = costRows("Engineering|Research|Marketing|Support", [
  [21000, 4200],
  [5100, 0, 200, 1800, 0, 3000, 900],
  [0, 2800, 0, 4100],
  [0, 2800, 1200, 0, 1100],
]);
const costsNow = [
  7.1, 7.4, 7.6, 7.9, 8.3, 8.1, 8.8, 9.2, 17.6, 10.1, 10.6, 11.2,
];
const costsBefore = [5.2, 5.4, 5.3, 5.6, 5.9, 6, 6.1, 6.4, 6.6, 6.9, 7, 7.2];
const costQuestions = split(
  "Where can we save?|Show the trend|Which team spends most?",
);
const costStart = {
  body: "AI spending reached $48.2K in November, up 22% from October. Long agent runs on Opus 5.5 accounted for more than half. GPT-6 and Gemini usage stayed steady.",
  numbers: [
    ["Spend this month", "$48.2K", "+22.0% vs. October"],
    ["Per active user", "$3.10", "+4.2% vs. October"],
    ["Runs", "18.4K", "+31.5% vs. October"],
  ],
  bars: costProviders,
  sources: ["Usage API", "Billing"],
  options: costQuestions,
};
const costK = (n) =>
  n > 0 && n < 1
    ? "$" + Math.round(n * 1000)
    : n
      ? "$" + Math.round(n * 10) / 10 + "K"
      : "$0";
const costFull = (n) =>
  n >= 1000 ? "$" + n.toLocaleString("en-US") : "$" + n.toFixed(2);
const costTimeline = (base) =>
  Array.from(
    { length: 6 },
    (_, j) =>
      Math.round((base * Math.round(482 * 1.06 ** (j + 1))) / 48.2) / 10,
  );
function costResponse(question, selection) {
  const [save, trend, teams] = costQuestions;
  const sources = ["Usage API"];
  if (selection?.kind === "rules")
    return {
      body: "Three rules are ready for review in Permissions. Use Haiku for routine work, cache shared prompts for one hour and batch overnight evaluations. You can change the Monday start date.",
      sources: ["Permissions"],
      options: [trend],
      time: 820,
    };
  if (selection?.kind === "bar") {
    const { title, n, parts } = selection;
    return {
      body:
        title +
        " cost " +
        costK(n / 1000) +
        " in November. " +
        parts[0].name +
        " accounts for " +
        Math.round((parts[0].total / n) * 100) +
        "% of that amount.",
      numbers: parts.map((p) => [p.name, costK(p.total / 1000)]),
      bars: parts.map((p) => ({ ...p, parts: [p] })),
      label: title + " · November",
      sources,
      options: [save],
      time: 650,
    };
  }
  if (selection?.kind === "weeks") {
    const { title, n, old, lo, hi } = selection;
    const pct = changePct(n, old);
    return {
      body:
        title +
        " cost " +
        costK(n) +
        ", a change of " +
        pct +
        " from the earlier period. " +
        (lo <= 8 && hi >= 8
          ? "The evaluation run accounts for the peak in W44."
          : "Spending was steady during this period."),
      numbers: [
        ["Now", costK(n)],
        ["Before", costK(old)],
        ["Change", pct],
      ],
      line:
        lo < hi ? { spend: true, start: lo, end: hi, initial: false } : null,
      sources,
      options: [save, teams],
      time: 660,
    };
  }
  if (question === trend)
    return {
      body: "Costs rose about 4% per week. Running the full evaluation twice on Opus in W44 caused a spike. Without that spike, November spending would have been about $40K.",
      numbers: [
        ["Weekly average", "$9.3K", "+51.0% vs. the 12 weeks before"],
        ["Biggest week", "$17.6K"],
        ["Growth per week", "+4.1%"],
      ],
      line: { spend: true, end: 11 },
      sources,
      options: [save, teams],
      time: 790,
    };
  if (question === teams)
    return {
      body: "Engineering accounts for about half of spending. Its review agents run long Opus sessions on pull requests. Research comes next and uses all three providers.",
      bars: costTeams,
      sources,
      options: [save],
      time: 715,
    };
  if (question === save)
    return {
      body: "Three changes could save about a quarter of monthly spending. Adjust the settings to compare your savings and the six-month forecast.",
      plan: true,
      sources,
      options: [trend, teams],
      time: 720,
    };
  return {
    body: "This demo covers the sample questions. Connect usage data to explore your own spending.",
    options: [save, trend],
    time: 540,
  };
}
function SavingsPlan({ send }) {
  const [route, Route] = state(40),
    [cache, Cache] = state(30),
    [batch, Batch] = state(true);
  const uid = useId();
  const names = split(
    "Route routine work to Haiku|Cache shared prompts|Run overnight evals as a batch",
  );
  const amounts = [route * 0.153, cache * 0.108, batch ? 3.7 : 0];
  const saved = amounts.reduce((a, b) => a + b, 0),
    base = 48.2 - saved;
  const forecast = (b) =>
    "$" +
    Math.round(
      costTimeline(b).reduce((a, x) => a + Math.round(x * 10), 0) / 10,
    ) +
    "K";
  const labels = names
    .map((s, j) => (j < 2 ? s + " " + [route, cache][j] + "%" : batch ? s : ""))
    .filter(Boolean);
  return (
    <div className="costPlan">
      <div className="revStats">
        {["Now", "With the plan", "You save"].map((s, j) => (
          <div key={s}>
            {s}
            <strong>{costK([48.2, base, saved][j])}</strong>
            <span>
              {j === 2 ? "−" + Math.round((saved / 48.2) * 100) + "% " : ""}a
              month
            </span>
          </div>
        ))}
      </div>
      <div className="costLevers" role="group" aria-label="What to change">
        {names.map((name, j) => {
          const v = [route, cache][j],
            max = j ? 80 : 100,
            id = uid + "-" + j;
          return (
            <div key={name}>
              <div>
                <div>
                  <b id={id}>{name}</b>
                  <small>
                    {
                      [
                        "Use a smaller model for tagging, checks and summaries",
                        "Reuse system prompts and tool documentation",
                        "Save half on jobs that can wait until morning",
                      ][j]
                    }
                  </small>
                </div>
                <span>{amounts[j] ? "−" + costK(amounts[j]) : "—"}</span>
                {j === 2 && (
                  <button
                    role="switch"
                    aria-labelledby={id}
                    aria-checked={batch}
                    onClick={() => Batch(!batch)}
                  />
                )}
              </div>
              {j < 2 && (
                <div>
                  <input
                    type="range"
                    min={0}
                    max={max}
                    step={5}
                    value={v}
                    aria-labelledby={id}
                    style={{ "--cost-fill": (v * 100) / max + "%" }}
                    onChange={(e) =>
                      (j ? Cache : Route)(Number(e.target.value))
                    }
                  />
                  <output>{v}%</output>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <RevenueRange plan={base} send={send} />
      <div className="costSummary">
        <span>
          Over 6 months: <b>{forecast(base)}</b> instead of {forecast(48.2)}
        </span>
        <button
          onClick={() =>
            send("Turn the plan into rules", {
              kind: "rules",
              title: labels.join(" · "),
            })
          }
        >
          Turn into rules
        </button>
      </div>
    </div>
  );
}

const sprintLanes = ["Todo", "In review", "In progress", "Done"],
  sprintTags = ["Website", "Billing", "Mobile", "Bug", "Feature"],
  sprintOwners = ["Mara", "Jonas", "Lena", "Theo", "Sofia"],
  sprintRanks = ["Urgent", "High", "Medium", "Low", "No priority"];
const initialSprint = [
  [
    214,
    "Add the launch banner to the marketing site",
    0,
    2,
    [0, 4],
    0,
    "Oct 2",
    "M",
  ],
  [
    209,
    "Currency rounding in annual invoices",
    0,
    1,
    [1, 3],
    3,
    "Sep 28",
    "",
    "2d",
  ],
  [
    197,
    "Follow up with the beta customers about pricing",
    0,
    3,
    [],
    4,
    "Sep 24",
    "",
    "2/4",
  ],
  [
    221,
    "Review the onboarding copy for the new plans",
    1,
    2,
    [0],
    2,
    "Oct 2",
    "",
    "1d",
  ],
  [
    205,
    "Add usage limits to the plan comparison table",
    1,
    1,
    [0, 4],
    1,
    "Sep 27",
    "L",
  ],
  [188, "Push notification opt-in on iOS", 1, 2, [2], 0, "Sep 21", "", "#412"],
  [230, "Export guide for the help center", 2, 2, [0], 1, "Sep 30"],
  [
    201,
    "Proration when teams add seats mid-month",
    2,
    1,
    [1],
    3,
    "Sep 23",
    "",
    "4d",
  ],
  [
    176,
    "Offline mode for the task list",
    2,
    2,
    [2, 4],
    0,
    "Sep 16",
    "XL",
    "#398",
  ],
  [160, "Dark mode for the dashboard", 3, 2, [0, 4], 2, "Sep 12"],
  [171, "Fix crash when uploading large avatars", 3, 1, [2, 3], 1, "Sep 15"],
].map(([id, title, lane, priority, labels, owner, date, estimate, badge]) => ({
  id,
  title,
  lane,
  priority,
  labels,
  owner,
  date,
  estimate,
  badge,
}));
function SprintSymbol({ group, index }) {
  if (group === "owner")
    return index >= 0 ? (
      <img alt="" src={portrait(index % 3)} className="spFace" />
    ) : null;
  if (group === "labels")
    return (
      <i
        className="spDot"
        style={{
          background: ["#52adff", "#a84aff", "#00c6ae", "#fc389d", "#abd6ff"][
            index
          ],
        }}
      />
    );
  if (group === "priority")
    return (
      <i
        className="spPriority"
        style={{
          color: ["#ff593e", "#ff5541", "#ffa900", "#70aeed", "#ccc"][index],
        }}
      >
        {[0, 1, 2].map((j) => (
          <i
            key={j}
            style={{ height: 3 + j * 3, opacity: j < 4 - index ? 1 : 0.2 }}
          />
        ))}
      </i>
    );
  return <i className={"spLane spLane" + index} />;
}
function SprintBoard() {
  const [tasks, setTasks] = state(initialSprint),
    [fav, star] = state(false),
    [compact, shrink] = state(false),
    [query, search] = state(""),
    [filters, filter] = state<number[]>([]),
    [open, menu] = state(false);
  const [draft, create] = state(-1),
    [name, type] = state(""),
    [id, select] = state(null),
    [drag, hold] = state(null);
  const root = useRef(null),
    trigger = useRef(null),
    picker = useRef(null),
    dialog = useRef(null),
    editor = useRef(null),
    counter = useRef(312),
    editing = useRef(false);
  const [leaving, exit] = state(null);
  const item = tasks.find((t) => t.id === id) || leaving,
    label = (t) => "NW-" + t.id + " " + t.title.trim();
  const visible = tasks.filter(
    (t) =>
      label(t).toLowerCase().includes(query.trim().toLowerCase()) &&
      (!filters.length || filters.some((f) => t.labels.includes(f))),
  );
  const ordered = sprintLanes.flatMap((_, j) =>
    visible.filter((t) => t.lane === j),
  );
  const destination = useRef("");
  const focus = (css) => {
    destination.current = css;
  };
  useLayoutEffect(() => {
    if (!destination.current) return;
    const node = root.current?.querySelector(destination.current);
    destination.current = "";
    node?.focus({ preventScroll: true });
  });
  const focusTask = (n) => focus('[data-task="' + n + '"]');
  const toggle = (a, n) =>
    a.includes(n) ? a.filter((v) => v !== n) : [...a, n];
  function edit(data) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...data } : t)));
  }
  function close(remove = false) {
    if (leaving) return;
    const at = ordered.indexOf(item);
    exit(item);
    setTimeout(() => exit((old) => (old === item ? null : old)), 380);
    if (remove) setTasks(tasks.filter((t) => t !== item));
    select(null);
    const next = remove ? ordered[at + 1] || ordered[at - 1] : item;
    if (next && ordered.includes(next)) focusTask(next.id);
    else focus("input[type=search]");
  }
  function finish(save, restore = true) {
    if (!editing.current) return;
    editing.current = false;
    create(-1);
    if (save && name.trim()) {
      const n = counter.current++,
        date = new Date().toLocaleString("en-US", {
          month: "short",
          day: "numeric",
        });
      setTasks((prev) => [
        {
          id: n,
          title: name.trim(),
          lane: draft,
          priority: 4,
          labels: [],
          owner: -1,
          date,
        },
        ...prev,
      ]);
      if (restore) focusTask(n);
    } else if (restore) focus('[data-add="' + draft + '"]');
    type("");
  }
  useLayoutEffect(() => {
    if (draft >= 0) {
      editing.current = true;
      editor.current?.focus();
    }
  }, [draft]);
  useLayoutEffect(() => {
    if (open) picker.current?.querySelector("[role=menuitemcheckbox]")?.focus();
  }, [open]);
  useLayoutEffect(() => {
    if (id !== null) dialog.current?.focus({ preventScroll: true });
  }, [id]);
  useEffect(() => {
    const outside = (e) => {
      if (!picker.current?.contains(e.target)) menu(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);
  function filterKeys(e) {
    const options = [...picker.current.querySelectorAll("[role^=menuitem]")],
      j = options.indexOf(e.target),
      len = options.length;
    const next = {
      Home: 0,
      End: len - 1,
      ArrowUp: (j + len - 1) % len,
      ArrowDown: (j + 1) % len,
    }[e.key];
    if (next != null) {
      e.preventDefault();
      options[next].focus();
    }
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      menu(false);
      trigger.current.focus();
    }
    if (e.key === "Tab") {
      e.preventDefault();
      menu(false);
      (e.shiftKey
        ? trigger.current
        : root.current.querySelector(".spCompact")
      ).focus();
    }
  }
  function category(title, group, options) {
    const radio = group === "lane" || group === "priority";
    function change(j) {
      edit({
        [group]:
          group === "labels"
            ? toggle(item.labels, j)
            : group === "owner" && item.owner === j
              ? -1
              : j,
      });
    }
    return (
      <div className="spFields">
        <span>{title}</span>
        <div role={radio ? "radiogroup" : "group"} aria-label={title}>
          {options.map((x, j) => {
            const on =
              group === "labels" ? item.labels.includes(j) : item[group] === j;
            return (
              <button
                key={x}
                role={radio ? "radio" : undefined}
                aria-checked={radio ? on : undefined}
                aria-pressed={!radio ? on : undefined}
                tabIndex={!radio || on ? 0 : -1}
                onClick={() => change(j)}
                onKeyDown={(e) => {
                  if (!radio) return;
                  const len = options.length,
                    prev = (j + len - 1) % len,
                    next = (j + 1) % len;
                  const n = {
                    ArrowDown: next,
                    ArrowRight: next,
                    ArrowLeft: prev,
                    ArrowUp: prev,
                    Home: 0,
                    End: len - 1,
                  }[e.key];
                  if (n != null) {
                    e.preventDefault();
                    change(n);
                    e.currentTarget.parentElement.children[n].focus();
                  }
                }}
              >
                <SprintSymbol group={group} index={j} />
                {x}
              </button>
            );
          })}
        </div>
      </div>
    );
  }
  function trap(e) {
    if (e.key === "Escape") {
      e.stopPropagation();
      e.preventDefault();
      close();
    }
    if (e.key !== "Tab") return;
    const group = [
      ...dialog.current.querySelectorAll("textarea,button"),
    ].filter((b) => b.tabIndex === 0);
    const j = group.indexOf(document.activeElement);
    e.preventDefault();
    group[
      j < 0
        ? e.shiftKey
          ? group.length - 1
          : 0
        : (j + (e.shiftKey ? -1 : 1) + group.length) % group.length
    ].focus();
  }
  function drop(e, lane, over = null) {
    e.preventDefault();
    e.stopPropagation();
    root.current
      .querySelectorAll("[data-over]")
      .forEach((n) => delete n.dataset.over);
    if (drag == null || drag === over) return;
    const moved = tasks.find((t) => t.id === drag),
      rest = tasks.filter((t) => t !== moved);
    let at = rest.findIndex((t) => t.id === over);
    if (at < 0) at = rest.length;
    else if (
      e.clientY >
      e.currentTarget.getBoundingClientRect().top +
        e.currentTarget.getBoundingClientRect().height / 2
    )
      at++;
    rest.splice(at, 0, { ...moved, lane });
    setTasks(rest);
    hold(null);
    if (moved.lane === lane) focusTask(moved.id);
  }
  return (
    <div className="spStage">
      <div
        className={"spBoard" + (compact ? " spDense" : "")}
        ref={root}
        onKeyDown={(e) => {
          if (e.key === "Escape") e.stopPropagation();
        }}
      >
        <header>
          <span>Northwind</span> / <span>Launch</span> / <b>Sprint 12</b>
          <button
            className="spStar"
            aria-label={fav ? "Remove from favorites" : "Add to favorites"}
            aria-pressed={fav}
            onClick={() => star(!fav)}
          >
            <svg width="14" height="14" viewBox="0 0 24 24">
              <path
                d="M12 2 15 8 22 9 17 14 18 21 12 18 6 21 7 14 2 9 9 8Z"
                stroke="currentColor"
                strokeWidth="2"
                fill={fav ? "currentColor" : "none"}
              />
            </svg>
          </button>
          <span className="spCount">
            {visible.length} {visible.length === 1 ? "task" : "tasks"}
            {query || filters.length ? " of " + tasks.length : ""}
          </span>
          <label>
            <G n={0} z={13} />
            <input
              type="search"
              aria-label="Search tasks"
              placeholder="Search"
              value={query}
              onChange={(e) => search(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  e.stopPropagation();
                  search("");
                }
              }}
            />
          </label>
          <div className="spPicker" ref={picker}>
            <button
              ref={trigger}
              aria-haspopup="menu"
              aria-expanded={open}
              aria-label="Filter by label"
              onClick={() => menu(!open)}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  menu(true);
                }
              }}
            >
              <svg width="14" height="14" viewBox="0 0 16 16">
                <path
                  d="M2 3H14L9 9V13L7 14V9Z"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="1.5"
                />
              </svg>
              Filter{filters.length > 0 && <span>{filters.length}</span>}
            </button>
            {open && (
              <div
                role="menu"
                aria-label="Filter by label"
                tabIndex={-1}
                onKeyDown={filterKeys}
              >
                <span>Labels</span>
                {sprintTags.map((x, j) => (
                  <button
                    role="menuitemcheckbox"
                    key={x}
                    tabIndex={-1}
                    aria-checked={filters.includes(j)}
                    onClick={() => filter(toggle(filters, j))}
                  >
                    <SprintSymbol group="labels" index={j} />
                    {x}
                  </button>
                ))}
                {!!filters.length && (
                  <button
                    role="menuitem"
                    tabIndex={-1}
                    onClick={() => {
                      filter([]);
                      picker.current
                        .querySelector("[role=menuitemcheckbox]")
                        .focus();
                    }}
                  >
                    Clear filter
                  </button>
                )}
              </div>
            )}
          </div>
          <button
            className="spCompact"
            title="Compact cards"
            aria-label="Compact cards"
            aria-pressed={compact}
            onClick={() => shrink(!compact)}
          >
            <i />
            Compact
          </button>
        </header>
        <div className="spGrid">
          {sprintLanes.map((lane, j) => {
            const list = visible.filter((t) => t.lane === j);
            return (
              <section
                key={lane}
                onDragOver={(e) => {
                  e.preventDefault();
                  e.currentTarget.dataset.over = "true";
                }}
                onDragLeave={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget))
                    delete e.currentTarget.dataset.over;
                }}
                onDrop={(e) => drop(e, j)}
              >
                <div>
                  <SprintSymbol group="lane" index={j} />
                  {lane}
                  <span>{list.length}</span>
                </div>
                {list.map((t) => (
                  <article
                    key={t.id}
                    data-task={t.id}
                    tabIndex={0}
                    aria-label={label(t)}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData("text/plain", String(t.id));
                      hold(t.id);
                    }}
                    onDragEnd={() => {
                      hold(null);
                      root.current
                        ?.querySelectorAll("[data-over]")
                        .forEach((n) => delete n.dataset.over);
                    }}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => drop(e, j, t.id)}
                    style={{
                      animationDelay: j * 35 + "ms",
                      opacity: drag === t.id ? 0.45 : 1,
                    }}
                    onClick={() => {
                      exit(null);
                      select(t.id);
                    }}
                    onKeyDown={(e) => {
                      if (["Enter", " "].includes(e.key)) {
                        e.preventDefault();
                        exit(null);
                        select(t.id);
                      }
                    }}
                  >
                    <SprintSymbol group="priority" index={t.priority} />
                    <b>{t.title}</b>
                    {!compact && (
                      <>
                        <span>
                          NW-{t.id} ·{" "}
                          {t.estimate ? "Estimate " + t.estimate + " · " : ""}
                          Created {t.date}
                        </span>
                        <div className="spLabels">
                          {t.labels.length
                            ? t.labels
                                .slice(0, t.labels.length > 3 ? 2 : 3)
                                .map((k) => (
                                  <span key={k}>
                                    <SprintSymbol group="labels" index={k} />
                                    {sprintTags[k]}
                                  </span>
                                ))
                            : "No labels"}
                          {t.labels.length > 3 && (
                            <span>+{t.labels.length - 2}</span>
                          )}
                        </div>
                      </>
                    )}
                    <footer>
                      <SprintSymbol group="lane" index={j} />
                      {lane}
                      <span
                        className={
                          ["1d", "2d"].includes(t.badge) ? "spDue" : ""
                        }
                      >
                        {t.badge}
                      </span>
                      <SprintSymbol group="owner" index={t.owner} />
                    </footer>
                  </article>
                ))}
                {!list.length && (query || filters.length > 0) && (
                  <p style={{ animationDelay: j * 35 + "ms" }}>
                    No matching tasks
                  </p>
                )}
                {draft === j ? (
                  <input
                    ref={editor}
                    value={name}
                    onChange={(e) => type(e.target.value)}
                    aria-label={"New task in " + lane}
                    placeholder="Task title, then Enter"
                    onBlur={() => finish(true, false)}
                    onKeyDown={(e) => {
                      if (e.nativeEvent.isComposing) return;
                      if (["Enter", "Escape"].includes(e.key)) {
                        e.preventDefault();
                        e.stopPropagation();
                        finish(e.key === "Enter");
                      }
                    }}
                  />
                ) : (
                  <button
                    className="spAdd"
                    data-add={j}
                    aria-label={"Add task to " + lane}
                    onClick={() => create(j)}
                  >
                    <G n={3} z={14} />
                  </button>
                )}
              </section>
            );
          })}
        </div>
        {item && (
          <div
            className="spVeil"
            data-exit={!!leaving}
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) {
                e.preventDefault();
                close();
              }
            }}
          >
            <div
              role="dialog"
              ref={dialog}
              aria-modal="true"
              aria-label={"Task details: NW-" + item.id}
              tabIndex={-1}
              onKeyDown={trap}
            >
              <header>
                NW-{item.id}
                <button aria-label="Close details" onClick={() => close()}>
                  <G n={17} z={14} />
                </button>
              </header>
              <textarea
                aria-label="Title"
                rows={2}
                value={item.title}
                onChange={(e) => edit({ title: e.target.value })}
                onBlur={() => {
                  if (!item.title.trim()) edit({ title: "Untitled" });
                }}
              />
              <div className="spMeta">Details</div>
              {category("Status", "lane", sprintLanes)}
              {category("Priority", "priority", sprintRanks)}
              {category("Labels", "labels", sprintTags)}
              {category("Assignee", "owner", sprintOwners)}
              <footer>
                Created {item.date}
                <button onClick={() => close(true)}>Delete task</button>
              </footer>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Timelines({ i }) {
  const [v, S] = state(0),
    [hold, A] = state(false),
    t = useClock(hold ? 0 : 1150);
  const head = (
    <Head a={title(i)}>
      <small>
        {hold ? "Paused" : "Live"}　 {t + 3}s
      </small>
      <B act={() => A(!hold)}>
        <G n={hold ? 27 : 26} />
      </B>
    </Head>
  );
  if (i === 61)
    return (
      <Box>
        {head}
        <V s={{ gap: 0 }}>
          {agents.slice(0, 6).map((s, j) => (
            <R
              key={s}
              onClick={() => S(j)}
              c="click"
              s={{ height: 54, borderTop: hair }}
            >
              <Bot n={j} z={16} />
              <small style={{ width: 105 }}>{s}</small>
              <svg
                viewBox="0 0 540 48"
                className="grow"
                height="48"
                preserveAspectRatio="none"
              >
                {series(6, (k) => (
                  <path key={k} d={"M" + k * 90 + " 0V48"} stroke={line} />
                ))}
                <path
                  d={
                    "M0 37h" +
                    (j * 22 + 12) +
                    "V13h31v11h35V7h" +
                    (j * 6 + 28) +
                    "V37H540"
                  }
                  stroke={col[j]}
                  strokeWidth="1.6"
                  fill="none"
                />
                <rect
                  x={12 + j * 22}
                  y={11}
                  width={94 + j * 6}
                  height={26}
                  fill={col[j] + "1e"}
                />
                <path
                  d={"M" + (153 + (t % 29) * 12) + " 0V48"}
                  stroke={col[0]}
                />
              </svg>
            </R>
          ))}
        </V>
        <small>
          {agents[v]}　　 0s　　　　2s　　　　4s　　　　6s　　　　8s
        </small>
      </Box>
    );
  if (i === 22 || i === 114 || i === 147)
    return (
      <V>
        <Box>
          <HandoffMap i={i} />
        </Box>
        {i !== 114 && (
          <V c="soft">
            <small>Context</small>
            <Grid>
              {agents.slice(1, i === 147 ? 4 : 7).map((s, j) => (
                <R key={s}>
                  <Bot n={j} z={16} />
                  <small style={{ width: 97 }}>{s}</small>
                  <div className="grow">
                    <Bar h={4} v={20 + rnd(j) * 65} n={j} />
                  </div>
                </R>
              ))}
            </Grid>
          </V>
        )}
      </V>
    );
  if (i === 29)
    return (
      <Box>
        {head}
        <MiniBars n={63} color={muted} h={31} />
        <V
          s={{
            gap: 3,
            background:
              "linear-gradient(90deg," +
              line +
              " 1px,transparent 1px) 0 0/10% 100%",
          }}
        >
          {series(7, (j) => (
            <R
              key={j}
              s={{ gap: 3, marginLeft: j * 9 + "%", width: 99 - j * 10 + "%" }}
            >
              {series(j + 1, (k) => (
                <div
                  key={k}
                  className="click trunc"
                  onClick={() => S(j)}
                  style={{
                    background: col[k % 5] + (j === v ? "36" : "18"),
                    borderLeft: "2px solid " + col[k % 5],
                    padding: 5,
                    fontSize: 11,
                    flex: 1,
                  }}
                >
                  {agents[(j + k) % 9]}
                </div>
              ))}
            </R>
          ))}
        </V>
      </Box>
    );
  if (i === 51)
    return (
      <Box>
        {head}
        <Rails i={51} rows={7} h={50} />
      </Box>
    );
  if (i === 56)
    return (
      <Box>
        {head}
        <Rails i={i} rows={3} h={34} />
        <Grid>
          <b>Priority　 🔺 Urgent</b>
          <span>Handoffs　 2/4</span>
          <span>Runtime　{t}s</span>
          <span>Steps　 3/4</span>
        </Grid>
      </Box>
    );
  if (i === 125)
    return (
      <Box>
        {head}
        <Head a="feature/timeout　→　main">
          <Tag n={3}>2 conflicts</Tag>
        </Head>
        <svg viewBox="0 0 650 235" onClick={() => S((v + 1) % 4)}>
          {series(4, (j) => {
            let x = 45 + j * 45,
              y = [61, 167, 200, 19][j];
            return (
              <g key={j}>
                <path
                  d={
                    "M0 116H" +
                    x +
                    "C" +
                    (x + 45) +
                    " 116 " +
                    (x + 25) +
                    " " +
                    y +
                    " " +
                    (x + 72) +
                    " " +
                    y +
                    "H" +
                    (398 + j * 47) +
                    "Q" +
                    (422 + j * 47) +
                    " " +
                    y +
                    " " +
                    (443 + j * 47) +
                    " 116H650"
                  }
                  fill="none"
                  stroke={col[j + 1]}
                  strokeWidth={j === v ? 4 : 2}
                />
                <circle cx={x + 124} cy={y} r="6" fill={col[j + 1]} />
                <text x={x + 139} y={y - 5} fontSize="12" fill={ink}>
                  {
                    [
                      "feature/timeout",
                      "feature/login",
                      "release/June",
                      "fix/header",
                    ][j]
                  }
                </text>
              </g>
            );
          })}
        </svg>
      </Box>
    );
  if (i === 150)
    return (
      <V>
        {head}
        <Box>
          <R>
            <b>Postgres</b>
            {space}
            <small>Migration　 {(t % 20) * 5}%</small>
            {space}
            <b>Supabase</b>
          </R>
          <div
            style={{ borderRadius: 12, background: "var(--soft)", height: 33 }}
          >
            <div
              style={{
                width: "16%",
                height: 33,
                marginLeft: (t % 14) * 6 + "%",
                borderRadius: 11,
                background: "linear-gradient(#68deff,#1f98fe)",
                transition: "margin 1.1s",
              }}
            >
              {" "}
            </div>
          </div>
        </Box>
      </V>
    );
  if (
    i === 39 ||
    i === 72 ||
    i === 92 ||
    i === 115 ||
    i === 169 ||
    i === 174 ||
    i === 93
  ) {
    const net = i === 169,
      tab = i === 92,
      alert = i === 72,
      req = i === 115;
    return (
      <Box>
        {head}
        {net && <MiniBars n={70} color="#b4c9e6" h={33} />}
        {tab && (
          <Numbers
            labels="Total cost|Total tokens|Most expensive"
            values="$2.18|122k|Plan the request"
          />
        )}
        <V s={{ gap: 0 }}>
          {series(net ? 11 : i === 93 ? 9 : i === 39 || alert ? 4 : 6, (j) => {
            let start = alert
              ? j * 4
              : req
                ? [8, 16, 23, 24, 24, 24][j]
                : i === 39
                  ? [0, 35, 6, 39][j]
                  : (j * 65) / (net ? 10 : i === 93 ? 9 : 6);
            return (
              <R
                key={j}
                c={"click " + (j === v ? "sel" : "")}
                onClick={() => S(j)}
                s={{
                  borderTop: hair,
                  height: net ? 32 : alert ? 54 : 42,
                  fontSize: 12,
                }}
              >
                <Brand n={j % 8} z={14} />
                <span style={{ width: net ? "28%" : "21%" }} className="trunc">
                  {split(times[i])[j] || jobs[j % 9]}
                </span>
                {net && (
                  <>
                    <small>{agents[j % 9]}</small>
                    {space}
                    <small>GET　 {j + 1}.1s　 200</small>
                  </>
                )}
                <div
                  className="grow"
                  style={{
                    height: "100%",
                    position: "relative",
                    background:
                      "linear-gradient(90deg," +
                      line +
                      " 1px,transparent 1px) 0 0/20% 100%",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: "30%",
                      left: start + "%",
                      height: req || net ? 7 : alert || i === 39 ? 25 : 14,
                      width:
                        (alert
                          ? 72 - start
                          : i === 39
                            ? 34
                            : req
                              ? j > 3
                                ? 48
                                : 8
                              : net
                                ? 7
                                : 9 + rnd(j) * 13) + "%",
                      background: alert
                        ? "repeating-linear-gradient(125deg,#ff9fbb30 0 5px,#ffd6e8 5px 6px)"
                        : col[j % 6] + (req ? "bb" : "36"),
                      borderLeft: "2px solid " + col[j % 6],
                      borderRadius: 3,
                      fontSize: 11,
                      paddingLeft: 5,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {alert
                      ? [
                          "Waiting for review",
                          "Needs input",
                          "Confirm action",
                          "Send approval",
                        ][j]
                      : i === 39
                        ? jobs[j].slice(0, 12)
                        : tab
                          ? "$0.0" + j
                          : ""}
                  </div>
                  {i === 93 && j < 8 && (
                    <div
                      style={{
                        position: "absolute",
                        top: "50%",
                        left: start + 5 + "%",
                        height: "100%",
                        width: "6%",
                        borderTop: hair,
                        borderRight: "1px solid #999",
                      }}
                    />
                  )}
                  <i
                    style={{
                      position: "absolute",
                      left: req ? "24%" : alert ? "72%" : 65 + (t % 28) + "%",
                      height: "100%",
                      borderLeft: "1px solid #408cfd",
                    }}
                  />
                </div>
                {(req || alert || tab) && (
                  <small>
                    {tab
                      ? j + 2 + "K　 $0." + j + 3
                      : alert
                        ? j + 4 + " min"
                        : (j + 1) * 92 + "ms"}
                  </small>
                )}
              </R>
            );
          })}
        </V>
        {req && <R c="soft">First token　1.1 s{space}21.1 tok/s</R>}
      </Box>
    );
  }
  return <Timing i={i} />;
}
function Dialogues({ i }) {
  const [v, S] = state(0),
    [show, O] = state(false),
    [text, T] = state(""),
    [items, A] = state([]);
  if (i === 38 || i === 113)
    return (
      <Box
        c="appear"
        key={v}
        s={{
          boxShadow:
            i === 38
              ? "0 -9px 0 -3px var(--soft),0 -17px 0 -6px var(--hover),var(--sh)"
              : "var(--sh)",
        }}
      >
        <Head
          a={i === 38 ? "Issues　 ·　 #" + (41 + v) : "Billing"}
          icon={<Bot n={v} />}
        >
          {i === 113 ? (
            <R>
              <Face />
              <Bot />
              <Brand n={4} />
            </R>
          ) : (
            <small>12m ago</small>
          )}
        </Head>
        <b>{i === 113 ? "Tyler Brooks" : jobs[v + 1]}</b>
        {i === 38 && (
          <p>
            {
              [
                "Customers report an error during checkout when they switch between plans.",
                "Invoices are missing the correct currency.",
                "The public page is loading slowly.",
              ][v % 3]
            }
          </p>
        )}
        <R>
          <small>
            {i === 113
              ? "Waiting 3:10　 ·　 Email #204"
              : "▲ High　 ·　 3 comments"}
          </small>
          {space}
          <B
            dark={i === 113}
            act={() => {
              S((v + 1) % 6);
              O(!show);
            }}
          >
            {i === 38 ? "Next issue →" : show ? "Return" : "Take over"}
          </B>
        </R>
      </Box>
    );
  if (i === 67 || i === 96 || i === 135)
    return (
      <V>
        {i === 67 && (
          <Box>
            <Head a="Approvals">
              <Tag n={2}>2 waiting</Tag>
            </Head>
            <small>2 pending　　　 4 resolved　　　　 1 high risk</small>
          </Box>
        )}
        {!show ? (
          <Box>
            <Head
              a={
                i === 67
                  ? "Change prices in pricing.ts"
                  : i === 96
                    ? "Which layout should we use?"
                    : "Coder wants to push to main"
              }
              b="Review before continuing"
              icon={<Brand />}
            >
              <Tag n={2}>Waiting</Tag>
            </Head>
            {i === 67 ? (
              <pre className="soft mono">
                export const prices = [<br />
                <del style={{ color: col[6] }}>− basic　 19</del>
                <br />
                <span style={{ color: col[3] }}>+ basic　 24</span>
                <br />　 pro　　 79
                <br />]
              </pre>
            ) : i === 96 ? (
              <Grid n={3}>
                {map("Minimal|Sidebar|Analytics", (s, j) => (
                  <Box
                    key={s}
                    c="click"
                    onClick={() => S(j)}
                    s={{ padding: 10, borderColor: v === j ? col[0] : line }}
                  >
                    <MiniBars color={line} n={j + 3} h={69} />
                    {s}
                  </Box>
                ))}
              </Grid>
            ) : (
              <>
                <p>Write access is required to update the release branch.</p>
                {map("src/billing.ts|config/plans.json|README.md", (s) => (
                  <R key={s}>
                    <G n={14} />
                    {s}
                    {space}
                    <small>+18　−4</small>
                  </R>
                ))}
                <Tabs labels="Just once|1 hour|Always" v={v} set={S} />
              </>
            )}
            <R>
              <B
                act={() => {
                  T("Declined");
                  O(true);
                }}
              >
                Decline
              </B>
              {space}
              <B
                dark
                act={() => {
                  T("Approved");
                  O(true);
                }}
              >
                {i === 135 ? "Allow for 1 hour" : "Approve"}
              </B>
            </R>
          </Box>
        ) : (
          <B act={() => O(false)}>{text}　　 Undo</B>
        )}
        {i === 96 && <Chat full={false} screen={96} />}
      </V>
    );
  if (i === 82)
    return (
      <Box>
        <Head a="Comments">
          <G n={11} />
        </Head>
        <Tabs labels="All|Questions|Edits" v={v} set={S} />
        {[
          "Can we ship this on Friday?",
          "The new pricing looks good.",
          ...items,
        ].map((s, j) =>
          v && j % 2 !== v - 1 ? null : (
            <V key={j}>
              <Head a={ppls[j % 6]} b={s} icon={<Face n={j} />} />
              <B c="flat" act={() => T("@" + ppls[j % 6] + " ")}>
                Reply
              </B>
            </V>
          ),
        )}
        <R>
          <input
            className="grow"
            value={text}
            onChange={(e) => T(e.target.value)}
            placeholder="Write a comment…"
          />
          <B
            act={() => {
              if (text) A([...items, text]);
              T("");
            }}
          >
            ↑
          </B>
        </R>
      </Box>
    );
  if (i === 162)
    return (
      <V s={{ maxWidth: 450, margin: "auto" }}>
        <Box>
          <Head
            a="Q3 Board Report"
            b="Updated 2 minutes ago"
            icon={<G n={14} />}
          />
          <Grid>
            {map("Save draft|Delete file|Upload report|Sync", (s, j) => (
              <B
                key={s}
                act={() => {
                  S(j);
                  O(false);
                }}
              >
                <G n={[14, 32, 7, 16][j]} />
                {s}
              </B>
            ))}
          </Grid>
        </Box>
        <small>Move over the notification to expand</small>
        {!show && (
          <Box c="toastpile" key={v}>
            <Head
              a={
                [
                  "File moved to trash",
                  "File deleted",
                  "Report uploaded",
                  "Sync complete",
                ][v]
              }
              icon={<G n={14} />}
              b="Changes saved locally"
            >
              <B act={() => O(true)}>Undo</B>
            </Head>
          </Box>
        )}
      </V>
    );
  if (i === 155)
    return (
      <Box>
        <Head a="Setup guide">
          <small>{items.length}/6</small>
        </Head>
        <Bar v={(items.length / 6) * 100} />
        {map(
          "Set up your workspace|Set up billing|Verify your domain",
          (s, j) => (
            <V key={s} c="hr">
              <B
                c="row"
                aria-expanded={v === j}
                act={() => S(v === j ? -1 : j)}
              >
                {s}
                {space}⌄
              </B>
              {v === j &&
                jobs.slice(j * 2, j * 2 + 2).map((x) => (
                  <R key={x}>
                    <input
                      type="checkbox"
                      checked={items.includes(x)}
                      onChange={() =>
                        A(
                          items.includes(x)
                            ? items.filter((a) => a !== x)
                            : [...items, x],
                        )
                      }
                    />
                    {x}
                  </R>
                ))}
            </V>
          ),
        )}
      </Box>
    );
  if (i === 87)
    return (
      <Box>
        <Head a="Parallel work">
          <Tag n={4}>Watching for overlaps</Tag>
        </Head>
        <Grid n={5} s={{ gap: 0 }}>
          {series(30, (j) => (
            <B
              c="flat"
              key={j}
              act={() => S(j)}
              style={{ border: hair, borderRadius: 0, fontSize: 11 }}
            >
              {j < 5
                ? ["Files", "Claude", "Codex", "Writer", "Design"][j]
                : j % 5 === 0
                  ? [
                      "",
                      "main.ts",
                      "theme.css",
                      "app.tsx",
                      "settings",
                      "api.ts",
                    ][j / 5]
                  : j === v
                    ? "Conflict"
                    : j % 4
                      ? ""
                      : "━━"}
            </B>
          ))}
        </Grid>
        <small style={{ padding: 55, textAlign: "center" }}>
          {v
            ? "Review changes in selected file"
            : "Watching for agents to overlap"}
        </small>
      </Box>
    );
  return <Form i={i} />;
}

const hoverDurationByDemo: Record<number, Record<string, number>> = {
  "0": { "previous agent": 160, "next agent": 160, "show meeting recap": 200 },
  "1": {
    agents: 150,
    runs: 150,
    approvals: 150,
    affectui: 150,
    "close sidebar": 150,
    "find an agent": 150,
    schedules: 150,
    "filter agents": 150,
  },
  "5": {
    reports: 200,
    financials: 200,
    settings: 200,
    "switch client": 160,
    all: 160,
  },
  "8": {
    "close preview": 140,
    "open plans-copy.md": 140,
    you: 160,
    "name an agent": 160,
    "open pricing-table.csv": 140,
  },
  "9": { quarter: 200, "bar chart": 200, month: 200 },
  "11": { "needs you 3": 200, retry: 160 },
  "15": {
    "discard recording": 110,
    "auto ⌄": 160,
    add: 160,
    "voice input": 160,
  },
  "18": {
    "add to favorites": 140,
    "filter by label": 140,
    "compact cards": 140,
    "add task to todo": 140,
    "add task to in review": 140,
    "add task to in progress": 140,
    "add task to done": 140,
    "clear filter": 120,
  },
  "31": { close: 160 },
  "38": { "previous issue": 140, "next issue": 140 },
  "52": { close: 140 },
  "68": {
    "always ask before: read files and docs": 160,
    "always ask before: draft emails": 160,
    "always ask before: update crm records": 160,
    "always ask before: send emails": 160,
    "always ask before: delete files": 160,
    "always ask": 180,
    "if risky": 180,
    "full auto": 180,
  },
  "77": { "discard recording": 160, "auto ⌄": 160, "connect apps": 160 },
  "79": {
    "close preview": 140,
    you: 160,
    "name an agent": 160,
    "open pricing-table.csv": 140,
  },
  "82": {
    "close comments": 120,
    "sort comments": 120,
    "resolve comment": 120,
    "run edit": 120,
    questions: 90,
    "newest first": 90,
  },
  "95": {
    apply: 140,
    today: 120,
    "last 7 days": 120,
    "this month": 120,
    "last month": 120,
  },
  "96": {
    add: 160,
    "auto ⌄": 160,
    "voice input": 160,
    "discard recording": 110,
  },
  "112": { pause: 160 },
  "116": {
    "accept suggestion": 140,
    "reject suggestion": 140,
    "next suggestion": 160,
    "reject all": 160,
    "accept all": 160,
    undo: 160,
  },
  "144": { pause: 140 },
  "186": {
    "run detail": 180,
    "kanban board": 180,
    overview: 180,
    "workflow builder": 180,
  },
  "188": { listening: 180, thinking: 180, speaking: 180 },
  "198": { "collapse sidebar": 140, thread: 140, "↶ undo": 140 },
  "200": {
    "collapse sidebar": 140,
    "new chat": 140,
    folders: 140,
    add: 160,
    "auto ⌄": 160,
    "voice input": 160,
  },
  "201": {
    folders: 120,
    search: 140,
    add: 160,
    "auto ⌄": 160,
    "new chat": 140,
  },
  "202": {
    "collapse sidebar": 140,
    "new chat": 140,
    add: 160,
    "voice input": 160,
  },
  "203": {
    "collapse sidebar": 140,
    thread: 140,
    inbox: 140,
    settings: 140,
    "new goal": 140,
  },
  "204": {
    "collapse sidebar": 140,
    overview: 140,
    agents: 140,
    workflows: 140,
    tools: 140,
  },
  "205": {
    "collapse sidebar": 140,
    overview: 140,
    executions: 140,
    tools: 140,
    agents: 140,
  },
  "206": {
    "collapse sidebar": 140,
    overview: 140,
    agents: 140,
    runs: 140,
    workflows: 140,
    tools: 140,
  },
  "207": { "collapse sidebar": 140, close: 140 },
  "208": {
    "collapse sidebar": 140,
    settings: 140,
    "new task": 140,
    close: 140,
    thread: 140,
  },
  "209": {
    "collapse sidebar": 140,
    overview: 140,
    agents: 140,
    workload: 140,
    guardrails: 140,
  },
  "211": { "collapse sidebar": 140, agents: 140 },
  "212": { "collapse sidebar": 140, thread: 140, settings: 140 },
  "213": {
    "collapse sidebar": 140,
    overview: 140,
    executions: 140,
    guardrails: 140,
  },
  "214": { "collapse sidebar": 140, thread: 140 },
  "215": { "collapse sidebar": 140, workflows: 140 },
  "217": {
    "collapse sidebar": 140,
    settings: 140,
    "new skill": 140,
    writing: 140,
    research: 140,
    engineering: 140,
    data: 140,
    documents: 140,
    close: 140,
    thread: 140,
  },
  "218": {
    "expand sidebar": 140,
    overview: 140,
    executions: 140,
    workflows: 140,
    tools: 140,
    "alex morgan": 140,
    agents: 140,
  },
  "220": { "collapse sidebar": 140, thread: 120, add: 160, "voice input": 160 },
  "221": { "collapse sidebar": 140 },
  "222": { "collapse sidebar": 140, thread: 140 },
  "223": {
    "collapse sidebar": 140,
    overview: 140,
    agents: 140,
    executions: 140,
    guardrails: 140,
  },
  "224": {
    "collapse sidebar": 140,
    overview: 140,
    agents: 140,
    executions: 140,
    workflows: 140,
  },
  "226": {
    "expand sidebar": 140,
    integrations: 140,
    "alex morgan": 140,
    "discard recording": 160,
    close: 140,
    "auto ⌄": 160,
    "voice input": 160,
  },
  "227": {
    "voice input": 160,
    "discard recording": 110,
    "auto ⌄": 160,
    folders: 140,
    "q3 campaign": 140,
    "brand assets": 140,
    hiring: 140,
    "expand sidebar": 140,
    "new chat": 140,
    research: 140,
  },
  "228": {
    "expand sidebar": 140,
    "new chat": 140,
    folders: 140,
    integrations: 140,
    "alex morgan": 140,
    "split it by region": 140,
    "forecast q4": 140,
    "auto ⌄": 160,
    "voice input": 160,
    "discard recording": 160,
    add: 160,
  },
  "229": {
    "expand sidebar": 140,
    "new chat": 140,
    folders: 140,
    integrations: 140,
    "alex morgan": 140,
    add: 160,
    "auto ⌄": 160,
    "voice input": 160,
  },
  "230": {
    "auto ⌄": 160,
    "voice input": 160,
    "discard recording": 160,
    "expand sidebar": 140,
  },
  "232": { "close new tab": 120, "new tab": 140, "collapse sidebar": 140 },
  "233": { "close new tab": 120, "collapse sidebar": 140 },
  "234": {
    "new chat": 120,
    "close new tab": 120,
    "new tab": 140,
    "collapse sidebar": 140,
  },
  "235": { "close new tab": 120, "new tab": 140, "collapse sidebar": 140 },
  "236": {
    "collapse sidebar": 140,
    folders: 140,
    "discard recording": 160,
    add: 160,
    "auto ⌄": 160,
    "voice input": 160,
  },
  "237": {
    "collapse sidebar": 140,
    "new chat": 134,
    "discard recording": 110,
    "auto ⌄": 160,
    "voice input": 160,
  },
  "238": { "collapse sidebar": 140, overview: 140 },
  "239": { "collapse sidebar": 140, settings: 120 },
  "243": { "collapse sidebar": 140 },
  "244": { "collapse sidebar": 140, thread: 140 },
  "246": { "collapse sidebar": 140, "new task": 140, list: 200 },
  "250": { "continue →": 160, formal: 200 },
  "252": { "collapse sidebar": 140 },
  "253": { "collapse sidebar": 140, overview: 140, settings: 120 },
  "255": { "collapse sidebar": 140 },
  "258": {
    "collapse sidebar": 140,
    billing: 140,
    chat: 90,
    image: 90,
    custom: 90,
    "custom model": 140,
    profile: 140,
  },
  "259": { "collapse sidebar": 140, billing: 140, profile: 140 },
  "260": { billing: 140, "more room": 140, light: 90, dark: 90 },
  "261": {
    "collapse sidebar": 140,
    billing: 140,
    "manage cookies": 140,
    profile: 140,
  },
  "263": {
    "collapse sidebar": 140,
    profile: 140,
    billing: 140,
    "add domain": 140,
    "remove acme.com": 140,
    verify: 140,
    "remove acme.io": 76,
    "add range": 140,
  },
  "10": { "needs you 3": 200, retry: 160 },
  "111": { "1h": 160, "allow once": 160 },
  "12": {
    affectui: 150,
    "notifications, 3 unread": 150,
    "close sidebar": 150,
    ask: 200,
    models: 150,
    "knowledge bases": 150,
    deployments: 150,
    agents: 150,
    staging: 150,
    "private cloud": 150,
    sandbox: 150,
    "gpu hours · 62%": 200,
    documentation: 150,
    support: 150,
    search: 150,
    "new environment": 150,
    "account menu": 150,
  },
  "128": { q8: 180, f16: 180 },
  "13": { "hide details": 160 },
  "131": { cost: 160, quality: 160 },
  "132": { cost: 160, requests: 160 },
  "135": { "1 hour": 180, always: 180 },
  "14": {
    "scout 2": 150,
    "nora lind policy lab": 150,
    "new project": 150,
    "all research": 150,
  },
  "141": { "spread out": 160 },
  "145": { dismiss: 160 },
  "151": { start: 160 },
  "166": { researcher: 160 },
  "173": { pause: 160, "barge in": 160, "call settings": 160 },
  "175": { "make it shorter": 160 },
  "197": {
    company: 140,
    investors: 140,
    launches: 140,
    "close account": 140,
    "collapse sidebar": 140,
    "research agent": 140,
  },
  "199": { agents: 140, tools: 140, "collapse sidebar": 140 },
  "210": { thread: 140, "collapse sidebar": 140, settings: 140 },
  "216": { "collapse sidebar": 140, settings: 140 },
  "219": { thread: 140 },
  "225": { thread: 140, "new agent": 140, "collapse sidebar": 140, close: 140 },
  "231": { "collapse sidebar": 140 },
  "240": { "collapse sidebar": 140, settings: 140 },
  "241": { analytics: 140, "collapse sidebar": 140 },
  "242": { shared: 140, "collapse sidebar": 140 },
  "245": {
    connected: 140,
    available: 140,
    request: 140,
    "collapse sidebar": 140,
  },
  "247": { "collapse sidebar": 140 },
  "249": { "open dashboard": 160 },
  "254": { overview: 140, "collapse sidebar": 140, settings: 140 },
  "256": { billing: 140 },
  "257": {
    teams: 140,
    "more for jonas weber": 140,
    profile: 140,
    billing: 140,
    "collapse sidebar": 140,
  },
  "262": { preferences: 140, billing: 140, "collapse sidebar": 140 },
  "3": {
    filter: 160,
    "analytics 2": 140,
    "connect google calendar": 160,
    "connect google drive": 160,
    "connect intercom": 160,
    "connect airtable": 160,
  },
  "35": { list: 180 },
  "37": { pause: 160, stop: 160 },
  "4": {
    "affectui, pro. switch workspace": 150,
    "close sidebar": 150,
    home: 150,
    workflows: 150,
    "runs, running now, 2": 150,
    connections: 150,
    templates: 150,
    "add workflow": 150,
    "invoice sync. paused": 150,
    "new workflow": 150,
    search: 150,
    settings: 150,
  },
  "44": { "fold away": 150, pause: 150, cancel: 150, log: 150 },
  "48": { "run plan": 140 },
  "53": { github: 160, you: 160 },
  "59": { "show all": 160 },
  "6": { "credit invoice": 160, "issue credit note": 160 },
  "65": { stop: 160 },
  "67": {
    "full context": 140,
    reject: 140,
    approve: 140,
    "previous request": 140,
    "next request": 140,
  },
  "7": { "see full analytics": 160 },
  "71": { "＋ add product": 140 },
  "74": { api: 160 },
  "75": { day: 160, month: 160 },
  "84": { "90d": 90 },
  "88": { "compact now": 160 },
  "97": { pause: 140 },
  "17": {
    "close sidebar": 150,
    "assigned to me": 150,
    "mentions, unread": 150,
    "agent drafts": 150,
    "views ⌄": 150,
    "all conversations": 150,
    "hide all conversations": 150,
    snoozed: 150,
    "waiting on customer": 150,
    "channels ⌄": 150,
    "email, unread": 150,
    "slack connect": 150,
    "hubspot tickets": 150,
    "team ⌄": 150,
    "mara quinn, online": 150,
    "theo berg, away": 150,
    "lena vogt, offline": 150,
    search: 150,
    open: 150,
    settings: 150,
  },
  "265": {
    "document upload": 120,
    "http request": 120,
    calculation: 120,
    "file parser": 120,
    validation: 120,
    branch: 120,
    merge: 120,
    wait: 120,
    loop: 120,
    database: 120,
    notification: 120,
    "webhook call": 120,
    end: 120,
    comment: 140,
    "fit to view": 140,
    "zoom out": 140,
    "zoom in": 140,
    "new signup": 120,
    "collapse sidebar": 140,
    settings: 140,
  },
  "155": { "set up billing ⌄": 100 },
  "162": { sync: 140 },
  "42": { close: 150 },
};
const DurationScope = React.createContext<Record<string, number>>({});
function controlLabel(children: React.ReactNode): string {
  return React.Children.toArray(children)
    .map((child) =>
      React.isValidElement(child)
        ? controlLabel((child.props as { children?: React.ReactNode }).children)
        : String(child),
    )
    .join("")
    .trim();
}
function ToolTabs({ close }) {
  const [tabs, L] = state([{ name: "New tab", url: "", type: 0 }]),
    [v, S] = state(0),
    [q, Q] = state(""),
    [more, M] = state(false);
  function add(name, type = 0, url = "") {
    L([...tabs, { name, type, url }]);
    S(tabs.length);
    Q(url);
    M(false);
  }
  function remove(j) {
    if (tabs.length === 1) {
      close();
      return;
    }
    const next = tabs.filter((_, k) => k !== j),
      idx = Math.min(next.length - 1, j < v ? v - 1 : v);
    L(next);
    S(idx);
    Q(next[idx].url);
  }
  function visit() {
    if (!q.trim()) return;
    L(tabs.map((t, j) => (v === j ? { name: q, url: q, type: 1 } : t)));
  }
  const item = tabs[v];
  return (
    <>
      <R>
        <div className="xr grow" style={{ overflowX: "auto" }}>
          {tabs.map((t, j) => (
            <R key={j} s={{ gap: 1 }}>
              <B
                c={j === v ? "sel" : "flat"}
                act={() => {
                  S(j);
                  Q(t.url);
                }}
              >
                {t.name.slice(0, 14)}
              </B>
              <B c="flat" aria-label={"Close " + t.name} act={() => remove(j)}>
                ×
              </B>
            </R>
          ))}
        </div>
        <B aria-label="New tab" act={() => add("New tab")}>
          ＋
        </B>
        <B aria-label="Close workspace" act={close}>
          ×
        </B>
      </R>
      <input
        placeholder="Search or enter URL"
        value={q}
        onChange={(e) => Q(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && visit()}
      />
      {item.type === 2 ? (
        <V key={v} c="soft appear">
          <code>Demo terminal</code>
          <input
            placeholder="›"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                Q("Preview · " + e.target.value);
                e.target.value = "";
              }
            }}
          />
        </V>
      ) : item.type === 1 ? (
        <V c="soft appear">
          <G n={14} />
          <b>{item.name}</b>
          <small>Local preview</small>
        </V>
      ) : (
        <>
          <small>Tools</small>
          <B c="row" act={() => add("Terminal", 2)}>
            Terminal{space}⌃ `
          </B>
          <B c="row" act={() => M(!more)}>
            More tools{space}⌄
          </B>
          {more && (
            <R>
              {["Browser", "Notes"].map((x) => (
                <B key={x} act={() => add(x, 1)}>
                  {x}
                </B>
              ))}
            </R>
          )}
          <small>Suggested</small>
          {jobs.slice(1, 5).map((s, j) => (
            <B key={s} c="row" act={() => add(s, 1, s)}>
              <Brand n={j} />
              {s}
            </B>
          ))}
        </>
      )}
    </>
  );
}

function Widget({ i, clean = true }) {
  if ([71, 76, 90, 99, 106, 147, 156].includes(i)) return <CasePanel i={i} />;
  if (nets[i]) return <Circuit i={i} />;
  if (i === 43) return <Subway />;
  if (i === 85) return <BrowserTask />;
  if ([38, 67, 82, 87, 96, 113, 135, 155, 162].includes(i))
    return <Dialogues i={i} />;
  if (
    [
      20, 23, 27, 28, 32, 37, 40, 44, 45, 48, 49, 55, 57, 58, 59, 62, 69, 79,
      83, 88, 90, 101, 102, 112, 124, 128, 130, 133, 134, 139, 140, 144, 146,
      152, 153,
    ].includes(i)
  )
    return <Feed i={i} />;
  if (metrics[i] || [89, 91, 108, 111, 143, 154, 167].includes(i))
    return <Measurement i={i} />;
  if (times[i] || [22, 125, 147, 150].includes(i)) return <Timelines i={i} />;
  if ([25, 33, 46, 63, 148].includes(i)) return <Tree i={i} />;
  if (i === 35) return <Board i={i} />;
  if (i === 95) return <RangeSelect />;
  if (i === 75) return <Cal i={i} />;
  if ([80, 81, 117, 129].includes(i)) return <Picker i={i} />;
  if ([65, 77, 78, 122, 145, 149, 160, 173, 175].includes(i))
    return <Chat i={i} />;
  if (i === 66) return <Approve i={i} clean={clean} />;
  if ([68, 104, 116, 118, 138, 151, 158].includes(i)) return <Form i={i} />;
  if (i === 94) return <Sheet i={i} />;
  return <ListDemo i={i} />;
}
function Board({ i }) {
  const [view, Vw] = state(0),
    [sel, S] = state(i === 35 ? 0 : -1),
    [search, F] = state(""),
    [list, L] = state(
      split(
        "Migrate users table|Review PR #482|Weekly metrics digest|Clean up CRM contacts|Release notes v2.4|Fix billing webhook|Update copy|Check mobile spacing",
      )
        .slice(0, i === 35 ? 6 : 8)
        .map((name, j) => ({ name, id: j, c: j % 3 })),
    );
  const team = i === 102 || i === 203,
    labels = split(
      team
        ? "Scout|Coder|Reviewer"
        : i === 246
          ? "High|Medium|Low"
          : i === 18
            ? "Backlog|In progress|Done"
            : "Needs you|Running|Done",
    );
  function move(id, c) {
    L(list.map((t) => (t.id === id ? { ...t, c } : t)));
    S(-1);
  }
  function add() {
    L([
      ...list,
      {
        id: list.length,
        name: search || "New task " + (list.length + 1),
        c: 0,
      },
    ]);
    F("");
  }
  return (
    <V>
      <Head a={i === 35 ? "Agents  /  Agent inbox" : title(i)}>
        {i !== 35 && (
          <input
            aria-label="Find task"
            placeholder="Find or create a task"
            value={search}
            onChange={(e) => F(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") add();
            }}
          />
        )}
        <Tabs labels="Board|List" v={view} set={Vw} />
        {i !== 35 && (
          <B act={add}>
            <G n={3} />
          </B>
        )}
      </Head>
      <Grid n={view ? 1 : 3} s={{ alignItems: "start" }}>
        {labels.map((label, k) => (
          <V
            c="soft"
            key={k}
            s={{ padding: 7, gap: 8 }}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => move(+e.dataTransfer.getData("text/plain"), k)}
          >
            <R s={{ padding: 6 }}>
              {team ? (
                <Bot n={k} />
              ) : (
                <i className="dot" style={{ background: col[[4, 0, 3][k]] }} />
              )}
              <small>{label.toUpperCase()}</small>
              {space}
              {list.filter((x) => x.c === k).length}
            </R>
            {list
              .filter(
                (x) =>
                  x.c === k &&
                  x.name.toLowerCase().includes(search.toLowerCase()),
              )
              .map(({ id, name }) => (
                <Box
                  key={id}
                  c="click appear"
                  draggable
                  onDragStart={(e) =>
                    e.dataTransfer.setData("text/plain", String(id))
                  }
                  onClick={() => S(sel === id ? -1 : id)}
                  s={{ padding: 13, gap: 9, fontSize: 13 }}
                >
                  <Head a={name} icon={<Bot n={id} z={20} />} />
                  {!view && (
                    <small>
                      {
                        [
                          "Split users into accounts and profiles.",
                          "Check the tests and review billing changes.",
                          "Share key results with the team.",
                        ][id % 3]
                      }
                    </small>
                  )}
                  <R>
                    <Tag n={[2, 0, 1][k]} />
                    <small>
                      {id + 2}m {15 + id}s
                    </small>
                    {space}
                    <Face n={id} z={20} />
                  </R>
                  {id === sel && (
                    <V c="hr appear">
                      {map(
                        "Inspect database schema|Create the migration|Test in staging",
                        (s, j) => (
                          <small className="lineup" key={s}>
                            {s} · {j + 1}m
                          </small>
                        ),
                      )}
                      <R>
                        {labels.map(
                          (l, j) =>
                            j !== k && (
                              <B
                                key={l}
                                dark={j === 2}
                                act={(e) => {
                                  e.stopPropagation();
                                  move(id, j);
                                }}
                              >
                                {i === 35 && k === 0
                                  ? j === 1
                                    ? "Reject"
                                    : "Approve"
                                  : l}
                              </B>
                            ),
                        )}
                      </R>
                    </V>
                  )}
                </Box>
              ))}
          </V>
        ))}
      </Grid>
    </V>
  );
}
function Chat({ i = 77, initial = "", full = i === 77, screen = i }) {
  const [links, U] = state(false),
    [text, T] = state(initial),
    [entries, E] = state([]),
    [mode, M] = state(false),
    [open, O] = state(false),
    [model, A] = state(0),
    [hold, H] = state(false);
  const mail = i === 122,
    voice = i === 173,
    writing = i === 175,
    answer = [65, 78, 145, 149].includes(i),
    feed = i === 79 || i === 82;
  const msg =
    i === 145
      ? "Roll the new billing page out in three steps. First, ship to a small internal team for a week and watch checkout errors."
      : mail
        ? "Hello Lena, here is the updated proposal for our launch. We can start on Monday and have the first draft ready by Thursday."
        : "Alfama is ideal for a relaxed team dinner, while Baixa is a better base for the workshop. Both are a short walk from the river.";
  const [count, C] = state(25);
  useEffect(() => {
    if (hold || (!mail && !answer)) return;
    const h = setInterval(
      () =>
        C((v) => {
          if (v >= msg.length) {
            clearInterval(h);
            return v;
          }
          return v + 2;
        }),
      52,
    );
    return () => clearInterval(h);
  }, [hold, msg, entries]);
  function send() {
    if (!text.trim()) return;
    E([...entries, text]);
    T("");
    C(0);
    H(false);
  }
  const compose = (
    <Composer
      text={text}
      T={T}
      send={send}
      full={full}
      screen={screen}
      replied={entries.length > 0}
    />
  );
  useEffect(() => {
    if (i !== 145) return;
    const key = (e) => {
      if (
        e.key === "Escape" &&
        document.querySelector(".detail .xu[data-motion='145']")
      ) {
        e.stopPropagation();
        H(true);
      }
    };
    document.addEventListener("keydown", key, true);
    return () => document.removeEventListener("keydown", key, true);
  }, [i]);
  if (i === 145)
    return (
      <V>
        <R>
          {space}
          <span className="soft">
            How should we roll out the new billing page?
          </span>
        </R>
        <Head a="Atlas　 Writing" icon={<Bot />}>
          <Tag n={hold ? 4 : count >= msg.length ? 1 : 0}>
            {hold ? "Stopped" : count >= msg.length ? "Complete" : "Streaming"}
          </Tag>
        </Head>
        <p style={{ fontSize: 17, minHeight: 88 }}>
          {msg.slice(0, count)}
          {!hold && count < msg.length ? " ▌" : ""}
        </p>
        <R>
          <B act={() => H(!hold)}>{hold ? "Continue" : "Stop"}</B>
          <B
            act={() => {
              C(0);
              H(false);
              E([...entries]);
            }}
          >
            Retry
          </B>
          {hold && (
            <B
              act={() => {
                C(0);
                H(false);
                E([]);
              }}
            >
              Dismiss
            </B>
          )}
          {space}
          <small>{Math.ceil(count / 4)} tokens</small>
        </R>
      </V>
    );
  if (i === 78)
    return (
      <Box>
        <Head a="Sources　 ·　 3 pages" />
        <p>{msg}</p>
        {map(
          "Stay in Alfama to explore the old city.|Book meeting space near Baixa.|Travel by tram to the waterfront.",
          (s, j) => (
            <R
              key={j}
              aria-label={"Source " + (j + 1)}
              c="click"
              onMouseEnter={() => A(j)}
              onClick={() => O(!open)}
            >
              <span
                style={{
                  background: model === j ? "#6ca5ff26" : "transparent",
                  padding: 4,
                }}
              >
                {s}
              </span>
              <Tag n={5}>{j + 1}</Tag>
            </R>
          ),
        )}
        <Box>
          <Head
            a={["Historic Lisbon", "Meeting spaces", "Travel guide"][model]}
            b={
              open ? "Excerpt · " + msg : "Click a citation to read the excerpt"
            }
            icon={<Brand n={model + 2} />}
          />
        </Box>
        <B>Follow up →</B>
      </Box>
    );
  if (i === 160)
    return (
      <V>
        <ThinkingLoader
          phases={[
            "Thinking",
            "Searching the web",
            "Reading sources",
            "Writing summary",
          ]}
          loop
        />
        <small>Browsing</small>
        <R c="wraps">
          {map(
            "Alfama · Airbnb|Lisbon guide|Hotels in Baixa|Travel notes",
            (s, j) => (
              <B key={s} act={() => A(j)} c={j === model ? "sel" : ""}>
                <Brand n={j + 2} />
                {s}
              </B>
            ),
          )}
        </R>
        <small>
          {
            [
              "Comparing prices",
              "Checking neighborhoods",
              "Reviewing rooms",
              "Preparing notes",
            ][model]
          }
        </small>
      </V>
    );
  if (voice)
    return (
      <Box>
        <Head a="Atlas　 ·　 Billing support" icon={<Bot />}>
          <B act={() => H(!hold)}>{hold ? "Resume" : "Pause"}</B>
        </Head>
        <p>Atlas　　 The renewal ran before the switch was applied.</p>
        <p>Maya　　 Thanks, I will check now.</p>
        <R>
          <Face />
          <Wave active={!hold} />
          <small>04.3s</small>
        </R>
        <R c="blue">
          <Bot />
          <Wave active={!hold} count={49} />
          <small>02.8s</small>
        </R>
        <small>625 ms　 ·　 176 ms audio latency</small>
      </Box>
    );
  if (mail)
    return (
      <Box>
        <Head a="From　 Lena Hartmann" icon={<G n={9} />}>
          <Tag n={count >= msg.length ? 1 : 0}>
            {count >= msg.length ? "Draft" : "Writing"}
          </Tag>
        </Head>
        <R>
          To <Face />
          <Face n={1} /> Maya Chen <small>lena@example.com</small>
        </R>
        <b className="hr">Subject　　 Launch proposal</b>
        <small className="blue">Prompt　 ·　 Draft a brief reply</small>
        <p
          style={{ minHeight: 115 }}
          contentEditable
          suppressContentEditableWarning
        >
          {msg.slice(0, count)}
        </p>
        <R>
          <Brand n={14} /> Launch plan.pdf{space}
          <B act={() => C(0)}>Rewrite</B>
          <B dark act={() => toast("메일 전송 시뮬레이션")}>
            Send
          </B>
        </R>
      </Box>
    );
  return (
    <V
      s={{
        gap: 11,
        ...(writing
          ? {
              background:
                "linear-gradient(165deg,var(--card) 28%,#fa7fb723,#877fff30)",
              padding: 18,
              borderRadius: 16,
              border: "1px solid " + line,
            }
          : {}),
      }}
    >
      {writing && (
        <>
          <Head a="Assist" b="Your writing companion" icon={<Bot />} />
          <div style={{ height: 161 }} />
          <b>What should we write?</b>
          <R c="wraps">
            {map(
              "Draft a reply|Make it shorter|Fix my tone|Summarize",
              (s, j) => (
                <B key={j} act={() => T(s)}>
                  {s}
                </B>
              ),
            )}
          </R>
        </>
      )}
      {i === 149 ? (
        <Box>
          <R>
            {space}
            <span className="soft">Plan four days in Lisbon for our team.</span>
          </R>
          <Head a="Trip planner" icon={<Bot />} />
          <p>{msg.slice(0, count)}</p>
          <R>
            <B act={() => H(!hold)}>{hold ? "Continue" : "Stop"}</B>
            <B act={() => T("Add a packing list")}>Add a packing list</B>
          </R>
        </Box>
      ) : (
        answer && (
          <>
            <b>Where should we host the team offsite in Lisbon?</b>
            <Grid n={3}>
              {map("Airbnb|Wikipedia|Booking.com", (s, j) => (
                <Box
                  key={j}
                  c="click"
                  s={{
                    padding: 10,
                    borderColor: model === j ? col[0] : line,
                    gap: 7,
                  }}
                  onClick={() => A(j)}
                >
                  <Brand n={j + 2} />
                  <small>{s} · Lisbon guide</small>
                  <b>
                    {
                      ["Where to stay", "Lisbon offsite ideas", "Booking tips"][
                        j
                      ]
                    }
                  </b>
                </Box>
              ))}
            </Grid>
            <p>
              {msg.slice(0, count)}{" "}
              <B act={() => A((Number(model) + 1) % 3)}>
                {Number(model) + 1 || 1}
              </B>
            </p>
            <small className="soft">
              {
                [
                  "Two houses near Alfama",
                  "Historic city centre",
                  "Hotels close to the metro",
                ][model]
              }
            </small>
            <R>
              <B act={() => H(!hold)}>{hold ? "Continue" : "Stop"}</B>
              <B
                act={() => {
                  C(0);
                  H(false);
                  E([...entries]);
                }}
              >
                <G n={16} />
                Regenerate
              </B>
              <B act={() => navigator.clipboard?.writeText(msg)}>
                <G n={20} />
              </B>
            </R>
          </>
        )
      )}
      {feed &&
        map(
          i === 79
            ? "Researcher → Writer|Writer → Planner|Planner → You"
            : "Lena Hartmann|Noah Patel|Maya Chen",
          (s, j) => (
            <Box key={s}>
              <Head
                icon={i === 79 ? <Bot n={j} /> : <Face n={j} />}
                a={s}
                b={
                  [
                    "I found six sources for the brief.",
                    "The draft is ready for feedback.",
                    "Could we shorten the title?",
                  ][j]
                }
              >
                <B act={() => A(j)}>{model === j ? "✓ Resolved" : "Resolve"}</B>
              </Head>
            </Box>
          ),
        )}
      {entries.map((s, j) => (
        <V key={j} c="appear">
          <R>
            {space}
            <span className="soft">{s}</span>
          </R>
          <Head
            a={feed ? "Comment added" : "Draft ready"}
            b={
              feed
                ? "Just now"
                : "I’ll start with “" + s + "” and use the project brief."
            }
            icon={<Bot />}
          />
        </V>
      ))}
      {(!answer || i === 149) && compose}
    </V>
  );
}
function Picker({ i }) {
  const [fold, X] = state(false),
    [q, Q] = state(""),
    [v, S] = state(0),
    [chosen, T] = state([]),
    [extra, E] = state([]);
  const list = [
    ...(i === 80
      ? [
          ...ppls,
          "Sara Okafor",
          "Leo Martins",
          "Elif Yilmaz",
          "Daniel Kim",
          "Lucas Moreau",
        ]
      : i === 129
        ? ["Claude Sonnet", "Gemini Pro", "DeepSeek", "Llama", "Mistral"]
        : i === 81
          ? [
              "Write an email",
              "Ask assistant",
              "Create a task",
              "Add contact to CRM",
              "Schedule a meeting",
              "Post an update",
              "Save as page",
              "New document",
              "Invite teammates",
              "Upload files",
              "Switch to dark mode",
              "Home",
              "Inbox",
              "Reports",
              "Settings",
              "Help & feedback",
            ]
          : appNames.slice(0, 9)),
    ...extra,
  ];
  const filtered = list.filter((n) =>
    n.toLowerCase().includes(q.toLowerCase()),
  );
  function toggle(n) {
    T(chosen.includes(n) ? chosen.filter((x) => x !== n) : [...chosen, n]);
  }
  return (
    <Box>
      {i === 80 && <small>Reviewers</small>}
      {i === 129 && <Head a={list[v] || "Model"} icon={<Brand n={7} />} />}
      <R>
        <G n={0} />
        <input
          className="grow"
          placeholder={
            i === 129
              ? "Find a model"
              : i === 80
                ? "Choose reviewers…"
                : "Type a command or search…"
          }
          value={q}
          onChange={(e) => {
            Q(e.target.value);
            X(false);
            S(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              X(true);
              e.stopPropagation();
            }
            if (e.key === "Backspace" && !q && chosen.length)
              T(chosen.slice(0, -1));
            if (e.key === "ArrowDown") S((v + 1) % filtered.length || 0);
            if (e.key === "ArrowUp") S(Math.max(v - 1, 0));
            if (e.key === "Enter" && filtered[v]) toggle(filtered[v]);
          }}
        />
        <B aria-label={fold ? "Open list" : "Close list"} act={() => X(!fold)}>
          {fold ? "⌄" : "×"}
        </B>
      </R>
      {i === 117 && (
        <R c="center soft">
          <Brand n={v} z={31} />
          ······
          <G n={24} />
          ······
          <Bot z={40} />
        </R>
      )}
      {chosen.length > 0 && (
        <R c="wraps">
          {chosen.map((s) => (
            <B act={() => toggle(s)} key={s}>
              {s} ×
            </B>
          ))}
        </R>
      )}
      <Grid
        hidden={fold}
        n={i === 117 ? 2 : 1}
        s={{ display: fold ? "none" : "grid" }}
      >
        <V s={{ gap: 3, maxHeight: 390, overflow: "auto" }}>
          {filtered.map((s, j) => (
            <B
              role="option"
              aria-selected={chosen.includes(s)}
              key={s}
              c={"row " + (j === v ? "sel" : "")}
              onMouseEnter={() => S(j)}
              act={() => toggle(s)}
            >
              {i === 80 ? (
                <Face n={j} />
              ) : (
                <Brand n={i === 129 ? [0, 7, 9, 8, 11][j] : j} />
              )}
              {s}
              {space}
              {i === 80 ? (
                <small>{agents[j % 9]}</small>
              ) : i === 129 ? (
                <small>{"▮".repeat(2 + j)}</small>
              ) : null}
              {chosen.includes(s)
                ? "✓"
                : i === 81
                  ? "⌘ " + (j + 1)
                  : i === 117
                    ? "Connect"
                    : ""}
            </B>
          ))}
          {!filtered.length && (
            <B
              act={() => {
                E([...extra, q]);
                Q("");
              }}
            >
              ＋ Create {q}
            </B>
          )}
        </V>
        {i === 117 && (
          <V c="soft">
            <Head a={list[v] || "Integration"} icon={<Brand n={v} z={34} />} />
            <p>
              Use this integration to read files, organize resources and create
              tasks.
            </p>
            <small>✓ Search projects</small>
            <small>✓ Read activity</small>
            <small>✓ Add new issues</small>
            <B dark act={() => toggle(filtered[v])}>
              {chosen.includes(filtered[v]) ? "Disconnect" : "Connect"}
            </B>
          </V>
        )}
      </Grid>
      {i === 81 && (
        <small>↑ ↓　Navigate　　　 ↵ Select　　　　　　　 Esc Close</small>
      )}
      {i === 129 && (
        <>
          <Grid n={3}>
            {map("Speed|Quality|Cost", (s, j) => (
              <V key={s}>
                <small>{s}</small>
                <Bar v={24 + 72 * rnd(v + j)} n={j} />
              </V>
            ))}
          </Grid>
          <Switch label="Extended thinking" />
        </>
      )}
    </Box>
  );
}
function Approve({ i, clean }) {
  const [result, set] = state(""),
    [sel, S] = state(0),
    [timer, P] = state(false),
    seconds = useClock(timer || result ? 0 : 1000);
  const Btn = clean ? Button : Raised;
  const ref = useRef(null);
  useEffect(() => {
    const key = (e) => {
      if (
        i !== 66 ||
        !(
          ref.current?.matches(":hover,:focus-within") ||
          ref.current?.closest(".detail")
        ) ||
        e.target.closest("input,textarea,select")
      )
        return;
      if (e.key === "Escape" && !result) {
        e.preventDefault();
        e.stopPropagation();
        set("Denied");
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        set("Approved");
        return;
      }
      if (e.ctrlKey || e.metaKey) return;
      if (!result && ["a", "d"].includes(e.key.toLowerCase()))
        set(e.key.toLowerCase() === "a" ? "Approved" : "Declined");
    };
    window.addEventListener("keydown", key, true);
    return () => window.removeEventListener("keydown", key, true);
  }, [result, i]);
  const [a, b] = {
    38: ["Fix checkout regression", "PR #482 · 124 users affected"],
    66: [
      "Send the weekly report?",
      "The agent will send one email to the design team.",
    ],
    67: ["Apply these changes?", "Gate 2 of 4 · Production"],
    96: ["Which approach should I take?", "Choose one option to continue."],
    113: ["Take over this conversation?", "Maya has been waiting for 3m 42s."],
    135: [
      "Allow access to GitHub?",
      "Atlas needs permission to read pull requests.",
    ],
    146: ["Review requested actions", "3 decisions · Highest risk first"],
  }[i];
  return (
    <div ref={ref}>
      <Box
        onMouseEnter={() => P(true)}
        onMouseLeave={() => P(false)}
        s={{
          boxShadow: [38, 67].includes(i)
            ? "0 9px 0 -3px var(--hover),0 15px 0 -4px var(--line),var(--sh)"
            : "var(--sh)",
        }}
      >
        <Head a={a} b={b} icon={i === 113 ? <Face /> : <Bot />}>
          <Tag n={result ? 1 : 2}>{result || "Review"}</Tag>
        </Head>
        {!result ? (
          <>
            {[96, 135, 146].includes(i) ? (
              map(
                i === 96
                  ? "Start with a prototype|Create a complete plan|Ask the team"
                  : i === 135
                    ? "Once|For one hour|Always"
                    : "Update production access|Send renewal emails|Create a ticket",
                (s, j) => (
                  <B
                    key={s}
                    act={() => S(j)}
                    c={"row " + (j === sel ? "sel" : "")}
                  >
                    {j + 1}　{s}
                    {space}
                    {sel === j ? "✓" : ""}
                  </B>
                ),
              )
            ) : (
              <V c="soft">
                <R>
                  <Brand n={i === 66 ? 4 : 1} />
                  {i === 66
                    ? "Mia, Jonas, Aria　 + 3 recipients"
                    : i === 113
                      ? "Conversation history"
                      : "checkout / pricing.ts"}
                </R>
                <small>
                  {i === 66
                    ? "Subject　 This week’s highlights　 ·　 Today, 09:00"
                    : i === 113
                      ? "The billing agent requested a human review."
                      : "− 2 lines    + 16 lines · Review required"}
                </small>
              </V>
            )}
            <R>
              <input type="checkbox" />
              <small>Ctrl ↵　·　Allow　{Math.max(0, 90 - seconds)} s</small>
              {space}
              <Btn size="sm" variant="secondary" onClick={() => set("Denied")}>
                Deny
              </Btn>
              <Btn size="sm" onClick={() => set("Approved")}>
                {i === 113 ? "Take over" : i === 38 ? "Resolve" : "Approve"}
              </Btn>
            </R>
          </>
        ) : (
          <R c="appear">
            <G n={12} />
            {result}
            {space}
            <B act={() => set("")}>Undo</B>
            <B act={() => set("")}>Replay</B>
          </R>
        )}
      </Box>
    </div>
  );
}

function MinuteWindow() {
  const [[start, end], set] = state([540, 600]),
    drag = useRef(null),
    track = useRef(null),
    [down, D] = state(false);
  const [clock, C] = state(520);
  const finished = clock >= end;
  useEffect(() => {
    if (finished) {
      const id = setTimeout(() => C(Math.max(510, start - 20)), 4000);
      return () => clearTimeout(id);
    }
    const now = performance.now();
    let elapsed = 0;
    const id = setInterval(() => {
      const next = Math.round((performance.now() - now) / 200);
      const steps = next - elapsed;
      elapsed = next;
      if (steps > 0) C((v) => Math.min(end, v + steps));
    }, 200);
    return () => clearInterval(id);
  }, [finished, end, start]);
  const format = (n) => aiPad(Math.floor(n / 60)) + ":" + aiPad(n % 60),
    pct = (m) => (m - 510) / 1.8 + "%",
    title = format(start) + " to " + format(end);
  function update(k, a, b, d) {
    const shift = aiWithin(d, 510 - a, 690 - b);
    set(
      k === 1
        ? [aiWithin(a + d, 510, b - 10), b]
        : k === 2
          ? [a, aiWithin(b + d, a + 10, 690)]
          : [a + shift, b + shift],
    );
  }
  function handle(k) {
    return {
      role: "slider",
      tabIndex: 0,
      "aria-label": ["Move the window, " + title, "Start", "End"][k],
      "aria-valuenow": k === 2 ? end : start,
      "aria-valuemin": k === 2 ? start + 10 : 510,
      "aria-valuemax": k === 0 ? 690 - end + start : k === 1 ? end - 10 : 690,
      "aria-valuetext": k === 0 ? title : format(k === 1 ? start : end),
      onKeyDown: (e) => {
        if (
          !["ArrowLeft", "ArrowRight", "ArrowDown", "ArrowUp"].includes(e.key)
        )
          return;
        e.stopPropagation();
        e.preventDefault();
        update(
          k,
          start,
          end,
          (e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : -1) *
            (e.shiftKey ? 30 : 5),
        );
      },
      onPointerDown: (e) => {
        if (e.button !== 0) return;
        e.preventDefault();
        e.stopPropagation();
        drag.current = [k, start, end, e.clientX];
        e.currentTarget.setPointerCapture(e.pointerId);
        D(true);
      },
      onPointerMove: (e) => {
        if (!drag.current) return;
        e.stopPropagation();
        const [idx, a, b, x] = drag.current;
        update(
          idx,
          a,
          b,
          Math.round(
            ((e.clientX - x) * 36) /
              track.current.getBoundingClientRect().width,
          ) * 5,
        );
      },
      onLostPointerCapture: () => {
        drag.current = null;
        D(false);
      },
    };
  }
  return (
    <div className={"aiWindow" + (down ? " aiDragging" : "")}>
      <div className="aiClock">
        {[510, start, end, 690].map((x, k) => (
          <span
            key={k}
            style={{
              left: pct(k === 1 && end - start < 20 ? (start + end) / 2 : x),
              display:
                (k === 0 && start < 530) ||
                (k === 3 && end > 670) ||
                (k === 2 && end - start < 20)
                  ? "none"
                  : "",
            }}
          >
            {k === 1 && end - start < 20
              ? format(start) + "–" + format(end)
              : format(x)}
          </span>
        ))}
      </div>
      <div className="aiTrack" ref={track}>
        {Array.from({ length: 13 }, (_, j) => (
          <i
            key={j}
            style={{ left: (j / 12) * 100 + "%", height: j % 2 ? 12 : 18 }}
          />
        ))}
        <div
          className={"timeBand aiBand" + (clock >= end ? " aiFinished" : "")}
          {...handle(0)}
          style={{ left: pct(start), width: (end - start) / 1.8 + "%" }}
        >
          <div {...handle(1)}>
            <span />
          </div>
          {end - start >= 30 && <strong>Indexer</strong>}
          <div {...handle(2)}>
            <span />
          </div>
        </div>
        <i className="aiMarker" style={{ left: pct(clock) }} />
      </div>
      <div className="aiFlex">
        <span>
          Reindex search <span>· {aiHM(end - start)}</span>
        </span>
        <span
          style={{
            color: clock >= end ? "#19b866" : clock >= start ? "#fe4099" : "",
          }}
        >
          {clock >= end
            ? "Done"
            : clock >= start
              ? "Running · " + aiHM(end - clock) + " left"
              : "Starts in " + aiHM(start - clock)}
        </span>
      </div>
    </div>
  );
}

function BoardPlus({ i }) {
  const labels = split(
    {
      18: "Todo|In review|In progress|Done",
      203: "Builder|Reviewer|Writer|Ops|Researcher",
      208: "Needs you|Running|Done",
      246: "No priority|Low priority|Medium priority|High priority",
    }[i],
  );
  const tags = split("Website|Billing|Mobile|Bug|Feature");
  const [list, L] = state(
      series(11, (j) => ({
        id: j,
        lane: j % labels.length,
        name: jobs[j % 9],
        tag: j % 5,
        note: "",
        owner: j % 6,
      })),
    ),
    [compact, C] = state(false),
    [fav, F] = state(false),
    [tab, T] = state(0),
    [pick, S] = state(-1),
    [filter, P] = state(-1),
    [menu, M] = state(false),
    [q, Q] = state(""),
    [view, Vw] = state(0),
    [draft, A] = state(-1),
    [title, D] = state(""),
    [drag, Gh] = state(-1);
  const board = useRef(null),
    item = list.find((x) => x.id === pick);
  function edit(id, data) {
    L((rows) => rows.map((x) => (x.id === id ? { ...x, ...data } : x)));
  }
  function add() {
    if (!title.trim()) return;
    L([
      ...list,
      {
        name: title.trim(),
        id: list.length,
        lane: draft,
        tag: filter < 0 ? 0 : filter,
        note: "",
        owner: 0,
      },
    ]);
    D("");
    A(-1);
  }
  function drop(e, j, k) {
    e.preventDefault();
    e.stopPropagation();
    if (drag < 0) return;
    const rows = list.filter((x) => x.id !== drag),
      at = rows.findIndex((x) => x.id === k);
    rows.splice(at < 0 ? rows.length : at, 0, {
      ...list.find((x) => x.id === drag),
      lane: j,
    });
    L(rows);
    Gh(-1);
  }
  function visible(x) {
    return (
      x.name.toLowerCase().includes(q.toLowerCase()) &&
      (filter < 0 || x.tag === filter)
    );
  }
  return (
    <div
      ref={board}
      style={{ position: "relative" }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          A(-1);
          M(false);
          S(-1);
        }
      }}
    >
      <V>
        <R c="wraps">
          {i === 18 && (
            <B
              aria-label={fav ? "Remove from favorites" : "Add to favorites"}
              aria-pressed={fav}
              act={() => F(!fav)}
            >
              {fav ? "★" : "☆"}
            </B>
          )}
          {i === 208 ? (
            <Tabs labels="All tasks|Needs you|Running|Done" v={tab} set={T} />
          ) : (
            <input
              className="grow"
              placeholder="Search tasks"
              value={q}
              onChange={(e) => Q(e.target.value)}
            />
          )}
          <B act={() => M(!menu)} aria-expanded={menu}>
            Filter by label
          </B>
          <B
            act={() => C(!compact)}
            aria-pressed={compact}
            c={compact ? "sel" : ""}
          >
            Compact cards
          </B>
          {space}
          <Tabs labels="Board|List" v={view} set={Vw} />
          <B dark act={() => A(0)}>
            {i === 203 ? "New goal" : "New task"}
          </B>
        </R>
        {menu && (
          <R c="wraps appear">
            {tags.map((s, j) => (
              <B key={j} c={filter === j ? "sel" : ""} act={() => P(j)}>
                {s}
              </B>
            ))}
            <B act={() => P(-1)}>Clear filter</B>
          </R>
        )}
        <Grid
          n={view || tab ? 1 : labels.length}
          s={{ gap: 7, alignItems: "start" }}
        >
          {labels.map((name, j) =>
            tab && tab - 1 !== j ? null : (
              <V
                c="soft"
                key={name}
                s={{ padding: 7, gap: 8, minHeight: view ? 0 : 380 }}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => drop(e, j, -1)}
              >
                <Head a={name}>
                  <small>
                    {list.filter((x) => x.lane === j && visible(x)).length}
                  </small>
                </Head>
                {list
                  .filter((x) => x.lane === j && visible(x))
                  .map((x) => (
                    <Box
                      className="xb xv click"
                      role="button"
                      tabIndex={0}
                      key={x.id}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") S(x.id);
                      }}
                      onClick={() => S(x.id)}
                      draggable
                      onDragStart={(e) => {
                        e.dataTransfer.setData("text/plain", String(x.id));
                        Gh(x.id);
                      }}
                      onDragEnd={() => Gh(-1)}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => drop(e, j, x.id)}
                      s={{
                        padding: 10,
                        fontSize: 12,
                        gap: 7,
                        opacity: drag === x.id ? 0.55 : 1,
                      }}
                    >
                      <b>{x.name}</b>
                      {!compact && (
                        <>
                          <small>
                            {x.note ||
                              "Review the latest changes with the team."}
                          </small>
                          <R>
                            <Tag n={x.tag}>{tags[x.tag]}</Tag>
                            {space}
                            <Face n={x.owner} z={16} />
                          </R>
                        </>
                      )}
                      <small>NW-{41 + x.id}</small>
                    </Box>
                  ))}
                {draft === j ? (
                  <V>
                    <input
                      autoFocus
                      placeholder={"New task in " + name}
                      value={title}
                      onChange={(e) => D(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && add()}
                    />
                    <R>
                      <B act={() => A(-1)}>Cancel</B>
                      <B act={add} disabled={!title.trim()}>
                        Add
                      </B>
                    </R>
                  </V>
                ) : (
                  <B
                    c="flat"
                    aria-label={"Add task to " + name}
                    act={() => A(j)}
                  >
                    ＋ Add task
                  </B>
                )}
              </V>
            ),
          )}
        </Grid>
      </V>
      {item && (
        <Box
          role="dialog"
          c="taskSheet"
          s={{ minHeight: 310, overflow: "auto" }}
        >
          <Head a={"NW-" + (41 + item.id)}>
            <B aria-label="Close" act={() => S(-1)}>
              ×
            </B>
          </Head>
          <input
            aria-label="Title"
            value={item.name}
            onChange={(e) => edit(pick, { name: e.target.value })}
          />
          {[
            ["Status", labels, "lane"],
            ["Label", tags, "tag"],
            ["Assignee", ppls, "owner"],
          ].map(([name, options, k]) => (
            <Head a={name} key={name}>
              <select
                aria-label={name}
                value={item[k]}
                onChange={(e) => edit(pick, { [k]: +e.target.value })}
              >
                {options.map((s, j) => (
                  <option value={j} key={j}>
                    {s}
                  </option>
                ))}
              </select>
            </Head>
          ))}
          <textarea
            rows={3}
            placeholder="Add a note"
            value={item.note}
            onChange={(e) => edit(pick, { note: e.target.value })}
          />
          <B dark act={() => S(-1)}>
            Done
          </B>
        </Box>
      )}
    </div>
  );
}
function DirectoryGrid({ i, S }) {
  const skill = i === 217,
    cats = skill
      ? "All|Writing|Research|Engineering|Data|Documents"
      : "All agents|Working|Idle|Paused";
  const [items, L] = state(
      split(
        skill
          ? "Brand voice|Weekly report|Write a post|Sales digest|Triage|Translate|Proofread|PR review|Analyze|Schedule|Invoices|Follow up"
          : "Builder|Reviewer|Writer|Ops|Researcher|Support",
      ).map((name, j) => ({
        name,
        status: (j % (skill ? 5 : 3)) + 1,
        on: j % 4 !== 2,
      })),
    ),
    [q, Q] = state(""),
    [tag, T] = state(0),
    [view, Vw] = state(0),
    [newItem, A] = state(false),
    [name, N] = state("");
  function create() {
    if (!name.trim()) return;
    L(items.concat({ name, status: tag || 1, on: true }));
    T(0);
    A(false);
    N("");
    Q("");
  }
  return (
    <V>
      <R>
        <input
          className="grow"
          placeholder={skill ? "Search skills" : "Search agents"}
          value={q}
          onChange={(e) => Q(e.target.value)}
        />
        {!skill && <Tabs labels="Grid|List" v={view} set={Vw} />}
        <B dark act={() => A(!newItem)}>
          {skill ? "New skill" : "New agent"}
        </B>
      </R>
      {newItem && (
        <R c="appear">
          <input
            aria-label="Name"
            autoFocus
            className="grow"
            value={name}
            onChange={(e) => N(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && create()}
          />
          <B act={() => A(false)}>Cancel</B>
          <B act={create}>Create</B>
        </R>
      )}
      <Tabs labels={cats} v={tag} set={T} />
      <Grid n={view ? 1 : skill ? 3 : 2}>
        {items.map(
          (x, j) =>
            x.name.toLowerCase().includes(q.toLowerCase()) &&
            (!tag || tag === x.status) && (
              <Box
                key={j}
                c="click"
                onClick={() => S(j % 9)}
                s={{ padding: 12, fontSize: 12 }}
              >
                <Head a={x.name} icon={<Bot n={j} z={18} />}>
                  <span onClick={(e) => e.stopPropagation()}>
                    <Switch
                      aria-label={x.name}
                      checked={x.on}
                      onChange={() =>
                        L(
                          items.map((r, k) =>
                            j === k
                              ? {
                                  ...r,
                                  on: !r.on,
                                  status: skill ? r.status : r.on ? 3 : 1,
                                }
                              : r,
                          ),
                        )
                      }
                    />
                  </span>
                </Head>
                <small>{jobs[j % 9]}</small>
                {!skill && (
                  <R>
                    <Tag n={[4, 0, 1, 4][x.status]}>
                      {split(cats)[x.status]}
                    </Tag>
                    {space}
                    <MiniBars n={12} h={21} seed={j} />
                  </R>
                )}
              </Box>
            ),
        )}
      </Grid>
    </V>
  );
}
const agentScenes = [
  [
    "Support triage",
    "Ticket created",
    41,
    97,
    "6.1",
    7,
    "#b070ff",
    "Sorts new tickets by urgency and routes them to the right team.",
    "Read the ticket and detect the product area.",
    "Set priority from customer plan and sentiment. Assign the team and post a summary in the thread.",
  ],
  [
    "Lead enrichment",
    "Lead added",
    64,
    98,
    "6.4",
    3,
    "#6c9edc",
    "Fills in company data for every new lead before sales picks it up.",
    "Look up the company by email domain.",
    "Add size, industry and location to the record. Score the lead and notify the owner above 80.",
  ],
  [
    "Meeting recap",
    "Call ended",
    163,
    95,
    "8.3",
    1,
    "#e56cac",
    "Turns call transcripts into notes, decisions and next steps.",
    "Pull the transcript from the recording.",
    "Write a short recap with decisions and owners. Create follow-up tasks and share the notes.",
  ],
  [
    "Churn watch",
    "Usage drops 30%",
    183,
    97,
    "3.3",
    7,
    "#ff963d",
    "Spots accounts that go quiet and suggests a save play.",
    "Compare weekly usage against the last quarter.",
    "Check open tickets and recent NPS answers. Draft a check-in for the account manager.",
  ],
  [
    "Onboarding coach",
    "Workspace created",
    124,
    98,
    "4.4",
    4,
    "#38bdad",
    "Guides new customers through setup and nudges when they get stuck.",
    "Send a welcome note with the first three steps.",
    "Watch for steps that stay open for two days. Offer a short call when setup stalls.",
  ],
  [
    "Content review",
    "Draft submitted",
    182,
    94,
    "5.2",
    5,
    "#64b9fa",
    "Checks drafts for tone, claims and brand terms before they ship.",
    "Check tone against the brand guide.",
    "Flag claims that need a source. Suggest fixes inline and tag the author.",
  ],
  [
    "Release notes",
    "Release tagged",
    127,
    99,
    "6.7",
    6,
    "#ce805e",
    "Writes customer-facing notes from merged pull requests.",
    "Collect merged pull requests since the last tag.",
    "Group them into features, fixes and changes. Draft notes in plain language for review.",
  ],
];
function AgentPaper({ j }) {
  const [name, trigger, runs, rate, hours, risk, , , first, last] =
    agentScenes[j];
  return (
    <div className="agentPaper" inert>
      <div className="agentPaperTop">
        <i />
        <div>
          <i className="sceneTone" />
          {name}
          <span>⌄</span>
        </div>
        {space}
        <b>＋　New agent</b>
        <small>LH</small>
      </div>
      <section>
        <div className="sceneMeta">
          <i className="sceneTone" />
          {space}3m ago　↻
        </div>
        <strong>{name}</strong>
        <span>Triggered by “{trigger}” · Owner Lena Hart</span>
        <div className="sceneStats">
          {["Runs", "Success", "Time saved", "Escalated"].map((s, m) => (
            <div key={m}>
              <span>{s}</span>
              {[runs, rate + "%", hours + "h", risk][m]}
              <svg width="34" height="13" viewBox="0 0 34 13">
                <polyline
                  points={Array.from(
                    { length: 8 },
                    (_, k) => k * 4.6 + "," + (2 + rnd(21 * j + 7 * m + k) * 8),
                  ).join(" ")}
                  stroke="currentColor"
                  fill="none"
                />
              </svg>
            </div>
          ))}
        </div>
        <div className="sceneTabs">
          Runs　 Tools　 <b>Context</b>　 Settings
        </div>
        <h4>Agent context</h4>
        <span>Goals, files and rules the agent uses on every run.</span>
        <div className="sceneSearch">
          <span>⚲　Search context…</span>
          <span>☰　 All</span>
        </div>
        <div className="sceneInput">
          <small>LH</small>
          <div>
            <span>Add context, e.g. “Cannot offer discounts”</span>
            <div>
              <G n={21} z={13} />
              {space}
              <b>Add context</b>
            </div>
          </div>
        </div>
        <p>JW　 Jonas Weber added context · today　{first}</p>
        <p>ML　 Mara Lindqvist generated a Weekly summary · 1d ago</p>
        <p>
          ML　 Mara Lindqvist added playbook.pdf PDF and accounts.csv CSV · 2d
          ago
        </p>
        <p>JW　 Jonas Weber added context · 2d ago　{last}</p>
        <p>Connected Slack and HubSpot · 3d ago</p>
      </section>
    </div>
  );
}
function GalleryPanels() {
  const [position, go] = state(10),
    [instant, snap] = state(false);
  const v = (position + 21) % 7,
    stage = useRef(null);
  useLayoutEffect(() => {
    if (position >= 7 && position < 14) return;
    const id = setTimeout(() => {
      snap(true);
      go(v + 7);
    }, 670);
    return () => clearTimeout(id);
  }, [position]);
  useLayoutEffect(() => {
    if (!instant) return;
    stage.current?.getBoundingClientRect();
    const id = requestAnimationFrame(() => snap(false));
    return () => cancelAnimationFrame(id);
  }, [instant]);
  function move(n) {
    snap(false);
    go((old) => {
      let k = old + n;
      return k < 1 ? k + 7 : k > 19 ? k - 7 : k;
    });
  }
  function key(e) {
    const n = { Home: -v, End: 6 - v, ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (n == null) return;
    e.preventDefault();
    e.stopPropagation();
    move(n);
  }
  return (
    <div className="agentStage">
      <h3>Agents that run your playbook</h3>
      <div className="agentIntro">
        Give each agent its steps, tools and limits – then
        <br />
        let it work inside the tools your team already uses.
      </div>
      <div
        className="sceneWindow"
        role="group"
        aria-label={
          "Agents, " + (v + 1) + " of 7 – use the arrow keys to switch"
        }
        tabIndex={0}
        onKeyDown={key}
      >
        <div
          ref={stage}
          className={"sceneTrack" + (instant ? " sceneSnap" : "")}
          style={{
            transform: "translateX(" + (134 - position * 86.25) + "px)",
          }}
        >
          {series(21, (k) => {
            const j = k % 7,
              name = agentScenes[j][0],
              active = k === position;
            return (
              <div
                className={"sceneCard" + (active ? " current" : "")}
                key={k}
                style={{ "--tone": agentScenes[j][6] }}
              >
                {(k >= 7 && k < 14) ||
                active ||
                instant ||
                Math.abs(k - position) <= 1 ? (
                  <AgentPaper j={j} />
                ) : null}
                {!active && (
                  <button
                    tabIndex={-1}
                    aria-label={"Show " + name}
                    onClick={() => move(k - position)}
                  >
                    <span>{name}</span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <div className="sceneFoot">
        <div key={v}>
          <b>{agentScenes[v][0]}.</b> {agentScenes[v][7]}
        </div>
        {space}
        {[-1, 1].map((n) => (
          <button
            key={n}
            aria-label={n === 1 ? "Next agent" : "Previous agent"}
            onClick={() => move(n)}
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              style={{ transform: n < 0 ? "rotate(180deg)" : "" }}
            >
              <path d="M5 3l3 3-3 3" stroke="currentColor" fill="none" />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}

const toolPages = [
  "New tab",
  "design-tokens-naming.md",
  "q3-launch-checklist.md",
  "q3-launch-budget.csv",
];
const toolSuggestions = [
  ["A", "GEO: Generative Engine Optimization", "arxiv.org"],
  ["N", "Design tokens – naming guide", "notion.so"],
  ["L", "Q3 launch checklist", "linear.app"],
  ["S", "Q3 launch budget", "sheets.google.com"],
];
function ToolStart({ item, change }) {
  return (
    <div className="wtPage">
      <label className="wtQuery">
        <G n={0} z={13} />
        <input
          aria-label="Search or enter URL"
          placeholder="Search or enter URL"
          value={item.query}
          onChange={(e) => change({ query: e.target.value })}
        />
      </label>
      <small>Tools</small>
      <div className="wtList">
        {["Terminal", "Browser", "Notes"].map((s, j) => (
          <div className="wtRow" key={s}>
            <button aria-label={s + " " + ["⌃`", "⌘⇧B", "⌘⇧N"][j]}>
              <i>
                <G n={[22, 14, 23][j]} z={14} />
              </i>
              {s}
              <span>{["⌃`", "⌘⇧B", "⌘⇧N"][j]}</span>
            </button>
            <button aria-label={"More for " + s}>···</button>
          </div>
        ))}
      </div>
      <small>Suggested</small>
      <div className="wtList">
        {toolSuggestions.map(([a, b, c], k) => (
          <button
            key={b}
            aria-label={a + " " + b + " " + c}
            onClick={() => k && change({ type: k })}
          >
            <i>{a}</i>
            <div>
              {b}
              <small>{c}</small>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
function ToolPanel({ open, setOpen, width, W, i, back, toggle, tip, hover }) {
  const count = useRef(1),
    refs = useRef({}),
    pending = useRef(null);
  const [list, List] = state([{ id: 0, type: 0, query: "" }]),
    [id, ID] = state(0);
  const item = list.find((v) => v.id === id) || list[0];
  const change = (patch) =>
    List((arr) => arr.map((t) => (t.id === item.id ? { ...t, ...patch } : t)));
  useLayoutEffect(() => {
    const dest = pending.current;
    pending.current = null;
    if (dest === "back") back.current?.focus({ preventScroll: true });
    else if (dest != null) refs.current[dest]?.focus({ preventScroll: true });
  }, [list, id, open]);
  function add(e) {
    const next = count.current++;
    if (e.detail === 0) pending.current = next;
    List([...list, { id: next, type: 0, query: "" }]);
    ID(next);
  }
  function remove(j, key) {
    const left = list.filter((_, k) => k !== j);
    if (!left.length) {
      setOpen(false);
      pending.current = "back";
      const n = count.current++;
      List([{ id: n, type: 0, query: "" }]);
      ID(n);
      return;
    }
    const selected =
      id === list[j].id ? left[Math.min(j, left.length - 1)].id : id;
    if (key) pending.current = selected;
    List(left);
    ID(selected);
  }
  function tabKey(e, j) {
    const n = list.length;
    const k = {
      ArrowLeft: (j + n - 1) % n,
      ArrowRight: (j + 1) % n,
      Home: 0,
      End: n - 1,
    }[e.key];
    if (k !== undefined) {
      e.preventDefault();
      ID(list[k].id);
      refs.current[list[k].id]?.focus({ preventScroll: true });
    }
    if (e.key === "Delete") {
      e.preventDefault();
      remove(j, true);
    }
  }
  return (
    <div
      className="wtDock"
      data-open={open}
      style={{ gridTemplateColumns: (open ? width : 0) + "px" }}
    >
      <div className="wtPanel" style={{ width }} inert={!open}>
        <ResizeHandle
          label="workspace"
          side={-1}
          size={width}
          set={W}
          lo={250}
          hi={640}
        />
        <div className="wtHead" onKeyDownCapture={() => hover("")}>
          <div className="wtStrip" role="tablist" aria-label="Workspace">
            {list.map(({ id: key, type }, j) => {
              const name = toolPages[type];
              return (
                <div
                  className="wtSlot"
                  key={key}
                  style={{ width: type ? 141 : 103 }}
                >
                  <button
                    role="tab"
                    ref={(el) => (refs.current[key] = el)}
                    tabIndex={id === key ? 0 : -1}
                    aria-selected={id === key}
                    aria-label={name}
                    onKeyDown={(e) => tabKey(e, j)}
                    onClick={() => ID(key)}
                  >
                    <G n={type ? 23 : 14} z={12} />
                    <span>{name}</span>
                  </button>
                  <button
                    tabIndex={-1}
                    aria-label={"Close " + name}
                    onMouseMove={() => hover("close-" + key)}
                    onMouseLeave={() => hover("")}
                    onClick={() => {
                      hover("");
                      remove(j, false);
                    }}
                  >
                    ×
                  </button>
                  {tip === "close-" + key && (
                    <span className="wtTip" role="tooltip">
                      Close tab
                    </span>
                  )}
                </div>
              );
            })}
          </div>
          <button aria-label="New tab" onClick={add}>
            +
          </button>
          {space}
          <button
            aria-label="Close workspace"
            onMouseEnter={() => hover("Close workspace")}
            onMouseLeave={() => hover("")}
            onClick={(e) => toggle(e, false)}
          >
            <G n={10} z={15} />
          </button>
          {tip === "Close workspace" && open && (
            <span role="tooltip" className="wtTip">
              Close workspace
            </span>
          )}
        </div>
        {list.map((item) => (
          <div
            className="wtBody"
            style={{ display: item.id === id ? "block" : "none" }}
            key={item.id + "-" + item.type}
          >
            {item.type ? (
              <>
                <div className="wtFile">
                  <i>
                    <G n={23} z={13} />
                  </i>
                  <div>
                    {toolPages[item.type]}
                    <small>
                      {toolSuggestions[item.type][2]} · Updated{" "}
                      {["", "Mon", "2h ago", "yesterday"][item.type]}
                    </small>
                  </div>
                </div>
                <ToolEditor
                  item={item}
                  flat={i === 232}
                  current={item.id === id}
                />
              </>
            ) : (
              <ToolStart item={item} change={change} />
            )}
          </div>
        ))}{" "}
      </div>
    </div>
  );
}
function ShellGuide() {
  const [news, News] = state(2),
    [show, Show] = state(false),
    [section, Section] = state(0),
    [done, Done] = state(["Name your workspace"]);
  const close = useRef(null),
    start = useRef(null),
    panel = useRef(null);
  const progress = Math.round(done.length * 12.5),
    restore = useRef(false);
  useLayoutEffect(() => {
    if (restore.current && !show) {
      restore.current = false;
      start.current?.focus({ preventScroll: true });
    }
  }, [show, news]);
  useLayoutEffect(() => {
    if (!news && !show) start.current?.focus({ preventScroll: true });
  }, [news, show]);
  useLayoutEffect(() => {
    if (show) close.current?.focus({ preventScroll: true });
  }, [show]);
  useEffect(() => {
    if (!show) return;
    function outside(e) {
      if (!panel.current?.contains(e.target)) Show(false);
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [show]);
  const titles = ["Set up your workspace", "Start working", "Make it yours"];
  const steps = [
    ["Name your workspace", "Invite your teammates", "Connect your first app"],
    ["Create a folder", "Start your first chat", "Upload a file"],
    ["Add a profile picture", "Choose your notifications"],
  ];
  return (
    <div
      className="wtWelcome"
      ref={panel}
      onKeyDown={(e) => {
        if (e.key === "Escape" && show) e.stopPropagation();
      }}
    >
      {news > 0 && (
        <div className="wtNews">
          {news === 2 && <small>New in affectui</small>}
          <div>
            <small>New in affectui</small>
            {news === 2 ? "Shared folders" : "Scheduled chats"}
            <button
              aria-label="Dismiss"
              onClick={(e) => {
                News(news - 1);
                if (show || news === 1) {
                  restore.current = true;
                  Show(false);
                }
              }}
            >
              ×
            </button>
            <button aria-label="Full changelog">Full changelog {space}›</button>
          </div>
        </div>
      )}
      {!show ? (
        <button
          ref={start}
          aria-label={"Getting started " + progress + "% done · Great start!"}
          className="wtIntro"
          aria-expanded="false"
          onClick={() => Show(true)}
        >
          Getting started
          <small>
            {progress}% done · <span>Great start!</span>
          </small>
          <i style={{ "--progress": progress + "%" }} />
        </button>
      ) : (
        <div className="wtGuide">
          <div>
            Getting started{space}
            <button
              aria-label="Close setup guide"
              ref={close}
              onClick={() => {
                restore.current = true;
                Show(false);
              }}
            >
              <G n={12} z={11} />
            </button>
          </div>
          <div>
            <i style={{ "--progress": progress + "%" }} />
            {done.length}/8
          </div>
          {titles.map((name, j) => (
            <section key={name}>
              <button
                aria-expanded={section === j}
                onClick={() => Section(section === j ? -1 : j)}
              >
                {name}
                <G n={15} z={11} />
              </button>
              {j === section &&
                steps[j].map((s) => (
                  <button
                    key={s}
                    disabled={
                      steps[j].indexOf(s) > 0 &&
                      !done.includes(steps[j][steps[j].indexOf(s) - 1])
                    }
                    aria-pressed={done.includes(s)}
                    onClick={() =>
                      Done(
                        done.includes(s)
                          ? done.filter((n) => n !== s)
                          : [...done, s],
                      )
                    }
                  >
                    {s}
                  </button>
                ))}
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
function PanelDemo({ i, rail }) {
  const [open, SetOpen] = state(i !== 236),
    [width, W] = state(i === 232 ? 325 : 322);
  const [tip, Tip] = state(""),
    back = useRef(null),
    delay = useRef(null),
    swapped = useRef(0);
  useEffect(() => () => clearTimeout(delay.current), []);
  function hover(name) {
    if (performance.now() < swapped.current && !name) return;
    clearTimeout(delay.current);
    if (!name) return Tip("");
    delay.current = setTimeout(() => Tip(name), 400);
  }
  function toggle(e, next) {
    clearTimeout(delay.current);
    SetOpen(next);
    if (e.detail > 0) {
      swapped.current = performance.now() + 250;
      Tip(next ? "Close workspace" : "Open workspace");
    } else Tip("");
  }
  return (
    <>
      <button
        ref={back}
        className="wtReopen"
        data-open={open}
        aria-label="Open workspace"
        inert={open}
        onMouseEnter={() => hover("Open workspace")}
        onMouseLeave={() => hover("")}
        onClick={(e) => toggle(e, true)}
      >
        <G n={10} />
      </button>
      {!open && tip === "Open workspace" && (
        <span role="tooltip" className="wtTip">
          Open workspace
        </span>
      )}
      {rail}
      <div className="wtMain">
        {i === 232 && <div style={{ height: 43 }} />}
        {i === 236 ? (
          <AssistantLanding />
        ) : (
          <div className="wtCenter">
            <i>
              <G n={23} />
            </i>
            <b>Your page goes here</b>
            <small>
              Use the sidebars to organize your work and open tools alongside
              this page.
            </small>
          </div>
        )}
      </div>
      <ToolPanel
        back={back}
        toggle={toggle}
        tip={tip}
        hover={hover}
        i={i}
        open={open}
        setOpen={SetOpen}
        width={width}
        W={W}
      />
    </>
  );
}

function PanelHint() {
  const ref = useRef(null);
  const [show, Show] = state(false);
  useEffect(() => {
    const el = ref.current?.parentElement;
    if (!el) return;
    let timer;
    const start = () => {
      clearTimeout(timer);
      timer = setTimeout(() => Show(true), 400);
    };
    const cancel = () => {
      clearTimeout(timer);
      Show(false);
    };
    el.addEventListener("pointerenter", start);
    el.addEventListener("pointerleave", cancel);
    return () => {
      clearTimeout(timer);
      el.removeEventListener("pointerenter", start);
      el.removeEventListener("pointerleave", cancel);
    };
  }, []);
  return (
    <span ref={ref}>
      {show && (
        <span role="tooltip" className="wtTip">
          Collapse sidebar
        </span>
      )}
    </span>
  );
}
