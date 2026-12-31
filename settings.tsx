import React, {
  useState as state,
  useRef,
  useEffect,
  useContext,
  useId,
} from "react";
const Message = React.createContext((text: string) => {});
const Icon = React.createContext(null);
function I({ n = 15, z = 13 }) {
  const G = useContext(Icon);
  return <G n={n} z={z} />;
}
export function Settings({ i, G }) {
  const [note, notify] = state(null);
  useEffect(() => {
    const t = setTimeout(() => notify(null), 2200);
    return () => clearTimeout(t);
  }, [note]);
  const Page = {
    256: General,
    257: Members,
    258: Models,
    264: Billing,
    259: Notifications,
    260: Preferences,
    261: Privacy,
    262: Profile,
  }[i];
  return (
    <Icon.Provider value={G}>
      <Message.Provider value={(text) => notify({ text })}>
        <div
          className={"securityDemo prefsPage prefs" + i}
          onKeyDown={(e) => {
            if (e.key === "Escape") e.stopPropagation();
          }}
        >
          <Page />
          {note && (
            <div role="status" className="secNotice">
              {note.text}
            </div>
          )}
        </div>
      </Message.Provider>
    </Icon.Provider>
  );
}
function useReturnFocus(open: boolean) {
  const button = useRef<HTMLButtonElement>(null),
    previous = useRef(open);
  useEffect(() => {
    if (previous.current && !open)
      button.current?.focus({ preventScroll: true });
    previous.current = open;
  }, [open]);
  return button;
}
function Title({ name, children }) {
  return (
    <>
      <div className="secTitle">{name}</div>
      <div className="pfIntro">{children}</div>
    </>
  );
}
function Heading({ name, children, action = null }) {
  return (
    <div className="secHeading">
      <div>
        <strong>{name}</strong>
        {children && <div>{children}</div>}
      </div>
      {action}
    </div>
  );
}
function Box({ children }) {
  return <div className="secBox">{children}</div>;
}
function Row({
  name,
  sub = null,
  children,
  onKeyDown = undefined,
  role = undefined,
}) {
  return (
    <div className="secLine" role={role} onKeyDown={onKeyDown}>
      <div className="secLabel">
        <b>{name}</b>
        {sub && <div>{sub}</div>}
      </div>
      {children}
    </div>
  );
}
function Toggle({ name, initial = false, checked, onChange }) {
  const [v, set] = state(initial),
    notify = useContext(Message);
  return (
    <label className="secToggle">
      <input
        type="checkbox"
        role="switch"
        aria-label={name}
        checked={checked ?? v}
        onChange={(e) => {
          const x = e.target.checked;
          set(x);
          onChange?.(x);
          notify(name + (x ? " on" : " off"));
        }}
      />
      <span />
    </label>
  );
}
function Choice({
  name,
  options,
  value,
  initial,
  pick,
  icon,
  width = 144,
  menu = false,
  caption,
  disabled = false,
}) {
  const [active, highlight] = state(-1),
    [chosen, set] = state(initial ?? options[0]),
    ref = useRef(null),
    id = useId();
  const current = value ?? chosen,
    open = active !== -1,
    idx = Math.max(0, options.indexOf(current));
  useEffect(() => {
    if (menu && open)
      document.getElementById(id + active)?.focus({ preventScroll: true });
  }, [menu, open, id, active]);
  const commit = (j) => {
    set(options[j]);
    pick?.(options[j], j);
    highlight(-1);
    ref.current.focus();
  };
  function key(e) {
    const k = e.key;
    if (k === "Tab") {
      highlight(-1);
      return;
    }
    if (
      !["ArrowDown", "ArrowUp", "Home", "End", "Escape", "Enter", " "].includes(
        k,
      )
    ) {
      if (open && k.length === 1) {
        let i = options.findIndex((x) =>
          x.toLowerCase().startsWith(k.toLowerCase()),
        );
        if (i >= 0) highlight(i);
      }
      return;
    }
    e.stopPropagation();
    e.preventDefault();
    if (k === "Escape") {
      ref.current?.focus();
      return highlight(-1);
    }
    if (k === "Home" || k === "End")
      return highlight(k === "Home" ? 0 : options.length - 1);
    if (!open) return highlight(idx);
    if (k === "Enter" || k === " ") return commit(active);
    const next = active + (k === "ArrowDown" ? 1 : -1);
    highlight(
      menu
        ? (next + options.length) % options.length
        : Math.max(0, Math.min(next, options.length - 1)),
    );
  }
  return (
    <div
      className="secLength pfChoice"
      style={{ width }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) highlight(-1);
      }}
    >
      <button
        type="button"
        ref={ref}
        disabled={disabled}
        role={menu ? undefined : "combobox"}
        aria-label={name}
        aria-haspopup={menu ? "menu" : "listbox"}
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        aria-activedescendant={open ? id + active : undefined}
        onKeyDown={key}
        onClick={() => highlight(open ? -1 : idx)}
      >
        {icon != null && <I n={icon} />}
        {caption ?? current}
        <I n={15} z={12} />
      </button>
      {open && (
        <div
          className="pfChoices"
          role={menu ? "menu" : "listbox"}
          id={id}
          aria-label={name}
          onMouseDown={(e) => e.preventDefault()}
        >
          {options.map((x, j) => (
            <div
              role={menu ? "menuitemradio" : "option"}
              tabIndex={menu ? -1 : undefined}
              onKeyDown={menu ? key : undefined}
              aria-selected={menu ? undefined : x === current}
              aria-checked={menu ? x === current : undefined}
              key={x}
              id={id + j}
              data-current={active === j}
              onMouseEnter={() => highlight(j)}
              onClick={() => commit(j)}
            >
              {x}
              {x === current && <I n={12} />}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
function Tabs({ values, index, set, radio = false, label }) {
  return (
    <div
      role={radio ? "radiogroup" : "tablist"}
      aria-label={label}
      className="pfTabs"
    >
      {values.map((x, j) => (
        <button
          key={x}
          type="button"
          role={radio ? "radio" : "tab"}
          aria-selected={radio ? undefined : j === index}
          aria-checked={radio ? j === index : undefined}
          tabIndex={j === index ? 0 : -1}
          onClick={() => set(j)}
          onKeyDown={(e) => {
            const n = {
              ArrowLeft: j - 1,
              ArrowRight: j + 1,
              ArrowDown: j + 1,
              ArrowUp: j - 1,
              Home: 0,
              End: values.length - 1,
            }[e.key];
            if (n === undefined) return;
            e.preventDefault();
            e.stopPropagation();
            const target = (n + values.length) % values.length;
            set(target);
            e.currentTarget.parentNode.children[target].focus();
          }}
        >
          {x}
        </button>
      ))}
    </div>
  );
}
function Memo({ name, initial = "", hint = "", limit = 2000, expand = true }) {
  const [value, set] = state(initial),
    [wide, resize] = state(false),
    field = useRef(null);
  return (
    <>
      <div className="pfMemo">
        <textarea
          aria-label={name}
          ref={field}
          value={value}
          placeholder={hint}
          maxLength={limit}
          style={{
            height: wide
              ? 302
              : limit === 500
                ? 84
                : limit === 1500
                  ? 103
                  : 121,
          }}
          onChange={(e) => set(e.target.value)}
        />
        {expand && (
          <button
            aria-label={wide ? "Less room" : "More room"}
            onClick={() => {
              resize(!wide);
            }}
          >
            ⤢
          </button>
        )}
      </div>
      <div className="pfCount">
        {limit === 2000 && (
          <span>
            Two or three short paragraphs work best: what the company does, how
            it's organised and the terms people use. Leave out slogans and
            history.
          </span>
        )}
        <span>
          {value.length.toLocaleString("en-US")}/{limit.toLocaleString("en-US")}
        </span>
      </div>
    </>
  );
}
function Upload({ profile = false, label }) {
  const field = useRef(null),
    [src, set] = state(""),
    notify = useContext(Message);
  useEffect(
    () => () => {
      if (src) URL.revokeObjectURL(src);
    },
    [src],
  );
  return (
    <>
      <span className="pfAvatar" data-profile={profile}>
        {src ? <img src={src} alt="" /> : label}
      </span>
      <button onClick={() => field.current.click()}>
        <span className="secIcon">
          <I n={21} />
        </span>{" "}
        <span className="secText">Upload</span>
      </button>
      <input
        type="file"
        hidden
        ref={field}
        accept={
          profile ? "image/png,image/jpeg,image/gif" : "image/png,image/jpeg"
        }
        onChange={(e) => {
          const f = e.target.files[0];
          if (!f) return;
          if (
            f.size > (profile ? 10485760 : 524288) ||
            !e.target.accept.split(",").includes(f.type)
          )
            return notify("Check the image format and size");
          set(URL.createObjectURL(f));
          notify(profile ? "Profile picture saved" : "Workspace icon saved");
        }}
      />
    </>
  );
}
function General() {
  const [name, set] = state("Acme"),
    [slug, change] = state("acme"),
    [danger, ask] = state(false),
    [typed, type] = state(""),
    notify = useContext(Message);
  const deleteButton = useReturnFocus(danger);
  return (
    <>
      <Title name="General">Set up the basics of your workspace.</Title>
      <Box>
        <Row name="Workspace icon" sub="Square, PNG or JPEG, up to 512 KB">
          <Upload label={name[0]?.toUpperCase()} />
        </Row>
        <Row name="Workspace name" sub="Shown in the sidebar and in invites">
          <label className="secField">
            <input
              aria-label="Workspace name"
              value={name}
              onChange={(e) => set(e.target.value)}
              onBlur={() => {
                if (!name.trim()) set("Acme");
                else notify("Workspace name saved");
              }}
            />
          </label>
        </Row>
        <Row
          name="Workspace URL"
          sub="Changing it breaks links people have saved"
        >
          <label className="pfURL">
            app.workspace.ai/
            <input
              aria-label="Workspace URL"
              value={slug}
              onChange={(e) =>
                change(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""))
              }
              onBlur={() => {
                if (!slug) change("acme");
                else notify("Workspace URL saved");
              }}
            />
          </label>
        </Row>
      </Box>
      <Heading name="Company context">
        Added to every chat in this workspace, so the assistant already knows
        how your company works.
        <br />
        Keep it short – it counts toward every message.
      </Heading>
      <Memo
        name="Company context"
        hint="E.g. We have three business units – Sales, Operations and Finance. Common terms: CRM (customer relationship management), SLA (service level agreement). Regional leads escalate to the COO."
      />
      <Heading name="Danger zone" />
      <Box>
        <Row
          name="Delete workspace"
          sub={
            "All chats, files and agents of " +
            name +
            " go for good, for every member."
          }
        >
          {!danger ? (
            <button
              ref={deleteButton}
              className="secDanger"
              onClick={() => {
                type("");
                ask(true);
              }}
            >
              <I n={32} />
              Delete workspace
            </button>
          ) : (
            <div
              className="pfConfirm"
              onKeyDown={(e) => {
                if (e.key === "Escape") ask(false);
              }}
            >
              <label>
                Type {name} to confirm
                <input
                  autoFocus
                  value={typed}
                  onChange={(e) => type(e.target.value)}
                />
              </label>
              <button onClick={() => ask(false)}>Cancel</button>
              <button
                className="secDanger"
                disabled={typed !== name || !name}
                onClick={() => {
                  ask(false);
                  notify("Workspace deleted");
                }}
              >
                Delete for good
              </button>
            </div>
          )}
        </Row>
      </Box>
    </>
  );
}
const routes = ["Email and mobile", "Email", "Mobile", "Inbox only"];
const hours = ["06:00", "07:00", "08:00", "09:00", "10:00"];
function Notifications() {
  const [digest, daily] = state(true),
    [quiet, night] = state(false),
    [channels, update] = state([0, 0, 0, 2, 0, 1, 1, 1]);
  const types = [
    ["Mentions", "Someone mentions you in a chat or a file"],
    ["Replies", "Answers to your comments"],
    ["Approvals", "An agent waits for your OK before it acts"],
    ["Finished runs", "An agent you started is done"],
    ["Failed runs", "A run stopped with an error or ran out of budget"],
    ["Shared with you", "Chats, folders and agents others share"],
    ["Access requests", "People asking to join a folder or agent you own"],
    ["Usage limits", "Your plan reaches 80% and 100% of its credits"],
  ];
  return (
    <>
      <Title name="Notifications">
        Choose what you hear about and where. Everything still lands in your
        inbox.
      </Title>
      <Heading name="Digest">
        One email instead of many – what happened while you were away.
      </Heading>
      <Box>
        <Row
          name="Daily digest"
          sub="Approvals waiting, runs that finished or failed, and mentions"
        >
          <Toggle name="Daily digest" checked={digest} onChange={daily} />
        </Row>
        {digest && (
          <Row name="Send at" sub="In your time zone, Europe/Vienna">
            <Choice
              icon={23}
              width={100}
              name="Digest time"
              options={hours}
              initial="08:00"
              key="digest"
            />
          </Row>
        )}
        <Row
          name="Weekly usage report"
          sub="Credits spent, the busiest agents and the models used, every Monday"
        >
          <Toggle name="Weekly usage report" />
        </Row>
      </Box>
      <Heading name="Notification types">
        Choose where each one is delivered.
      </Heading>
      <Box>
        <div className="pfNotify">
          Notify me about
          <Choice
            name="Notify on – for every type"
            caption="Notify on"
            menu
            options={routes}
            width={158}
            pick={(_, v) => update(channels.map(() => v))}
          />
        </div>
        {types.map(([name, sub], j) => (
          <Row name={name} sub={sub} key={name}>
            <Choice
              name={"Where to send " + name}
              width={158}
              icon={[30, 9, 14, 10][channels[j]]}
              options={routes}
              value={routes[channels[j]]}
              pick={(_, v) => update(channels.map((x, i) => (i === j ? v : x)))}
            />
          </Row>
        ))}
      </Box>
      <Heading name="Quiet hours" />
      <Box>
        <Row
          name="Hold pushes at night"
          sub="Mobile pushes wait until morning; emails are sent as usual"
        >
          <Toggle
            name="Hold pushes at night"
            checked={quiet}
            onChange={night}
          />
        </Row>
        {quiet && (
          <Row name="From – to" sub="Every day, in your time zone">
            <Choice
              name="Quiet from"
              options={["20:00", "21:00", "22:00", "23:00", "00:00"]}
              width={100}
              initial="22:00"
            />
            –
            <Choice
              name="Quiet until"
              options={hours}
              initial="08:00"
              width={100}
            />
          </Row>
        )}
      </Box>
    </>
  );
}
const roles = ["Admin", "Member", "Viewer"];
function Popup({
  name,
  children,
  trigger,
  style = {},
  kind = "dialog",
  primary = false,
}) {
  const [open, show] = state(false),
    wrap = useRef(null),
    btn = useRef(null);
  function close() {
    show(false);
    btn.current?.focus();
  }
  useEffect(() => {
    if (!open) return;
    const dismiss = (e) => {
      if (!wrap.current.contains(e.target)) show(false);
    };
    document.addEventListener("pointerdown", dismiss);
    wrap.current
      .querySelector(".pfPopup :is(input,button:not(:disabled))")
      ?.focus({ preventScroll: true });
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);
  return (
    <div
      ref={wrap}
      className="pfPopupWrap"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.stopPropagation();
          e.preventDefault();
          close();
        }
        if (kind === "menu" && open) {
          const items = [...wrap.current.querySelectorAll("[role=menuitem]")];
          const n = {
            Home: 0,
            End: items.length - 1,
            ArrowUp: items.indexOf(e.target) - 1,
            ArrowDown: items.indexOf(e.target) + 1,
          }[e.key];
          if (n != null) {
            e.preventDefault();
            items[(n + items.length) % items.length].focus();
          }
        }
      }}
    >
      <button
        ref={btn}
        className={primary ? "secPrimary" : ""}
        aria-label={name}
        aria-haspopup={kind}
        aria-expanded={open}
        onClick={() => show(!open)}
      >
        {trigger || name}
      </button>
      {open && (
        <div className="pfPopup" style={style} role={kind} aria-label={name}>
          {children(close)}
        </div>
      )}
    </div>
  );
}
function More({ name, options, action }) {
  return (
    <Popup kind="menu" trigger="···" name={"More for " + name}>
      {(close) =>
        options.map((x) => (
          <button
            role="menuitem"
            key={x}
            onClick={() => {
              close();
              action(x);
            }}
          >
            {x}
          </button>
        ))
      }
    </Popup>
  );
}
function initials(name) {
  return name
    .split(" ")
    .map((x) => x[0])
    .join("");
}
function Members() {
  const [team, tab] = state(0),
    [query, search] = state(""),
    [filter, restrict] = state([]),
    [checked, mark] = state([]),
    [email, type] = state(""),
    [role, choose] = state(1),
    [teams, group] = state([
      ["Product", 3],
      ["Marketing", 2],
      ["Engineering", 2],
    ]);
  const [list, set] = state(
    [
      "Alex Morgan",
      "Jonas Weber",
      "Mara Klein",
      "Lea Braun",
      "Tom Fischer",
      "sam@acme.com",
    ].map((name, i) => ({
      name,
      email: i === 5 ? name : name.split(" ")[0].toLowerCase() + "@acme.com",
      role: roles[[0, 0, 1, 1, 2, 1][i]],
      plan: ["Business", "Business", "Pro", "Pro", "Free", "Pro"][i],
      usage: [68, 42, 81, 23, 5, null][i],
    })),
  );
  const notify = useContext(Message),
    visible = list.filter(
      (m) =>
        (!filter.length || filter.includes(m.role)) &&
        (m.name + " " + m.email).toLowerCase().includes(query.toLowerCase()),
    );
  const active = list.filter((x) => x.usage != null).length;
  function edit(names, fields) {
    set(list.map((m) => (names.includes(m.name) ? { ...m, ...fields } : m)));
  }
  function remove(names) {
    set(list.filter((m) => !names.includes(m.name)));
    mark([]);
  }
  function box(name, all = false) {
    const on = all
      ? visible.length > 0 && visible.every((m) => checked.includes(m.name))
      : checked.includes(name);
    return (
      <label>
        <input
          type="checkbox"
          aria-label={all ? "Select all" : "Select " + name}
          checked={on}
          onChange={() =>
            mark(
              all
                ? on
                  ? []
                  : visible.map((m) => m.name)
                : on
                  ? checked.filter((x) => x !== name)
                  : [...checked, name],
            )
          }
        />
      </label>
    );
  }
  return (
    <>
      <Title name="Members & teams">
        Invite people, set what they can do and group them into teams.{" "}
        <a href="#" onClick={(e) => e.preventDefault()}>
          Learn more
        </a>
      </Title>
      <Tabs values={["Members", "Teams"]} index={team} set={tab} />
      {team ? (
        <>
          <div className="pfActions" style={{ margin: "24px 0 10px" }}>
            {teams.length} teams
            <span className="pfSpacer" />
            <button
              className="secPrimary"
              onClick={() => {
                group([...teams, ["New team", 1]]);
                notify("New team created");
              }}
            >
              <I n={3} />
              New team
            </button>
          </div>
          <Box>
            {teams.map(([s, n], j) => (
              <Row key={j} name={s} sub={n + " member" + (n === 1 ? "" : "s")}>
                {list.slice(0, n).map((m) => (
                  <span key={m.name} className="prefsBadge">
                    {initials(m.name)}
                  </span>
                ))}
                <More
                  name={s}
                  options={["Delete team"]}
                  action={() => group(teams.filter((_, i) => i !== j))}
                />
              </Row>
            ))}
          </Box>
        </>
      ) : (
        <>
          <div className="secBox pfStats">
            <div>
              Members<strong>{list.length}</strong>
              {active} active · {list.length - active} invited
            </div>
            <div>
              Seats
              <strong>
                {list.length} <small>of 10</small>
              </strong>
              <progress max={10} value={list.length} />
            </div>
            <div>
              Admins
              <strong>{list.filter((m) => m.role === "Admin").length}</strong>
              Can invite, remove and bill
            </div>
          </div>
          <div className="pfBanner">
            <I n={23} />
            <span>
              Extra usage and spending limits are set on{" "}
              <button
                className="pfLink"
                onClick={() => notify("Usage & limits")}
              >
                Usage & limits
              </button>
              .
            </span>
          </div>
          <div className="pfActions pfMembersTools">
            <label>
              <I n={0} />
              <input
                type="search"
                placeholder="Search name or email"
                value={query}
                onChange={(e) => search(e.target.value)}
              />
            </label>
            <Popup
              name={filter.length ? "Role " + filter.length : "Role"}
              trigger={
                <>
                  <I n={18} />
                  Role{filter.length || null}
                  <I />
                </>
              }
              style={{ left: 0, right: "auto" }}
            >
              {(close) => (
                <>
                  <button
                    disabled={!filter.length}
                    onClick={(e) => {
                      e.currentTarget
                        .closest(".pfPopup")
                        .querySelector("[role=checkbox]")
                        .focus();
                      restrict([]);
                    }}
                  >
                    Clear all
                  </button>
                  <b>Role　3</b>
                  {roles.map((x) => (
                    <button
                      role="checkbox"
                      aria-checked={filter.includes(x)}
                      key={x}
                      onClick={() =>
                        restrict(
                          filter.includes(x)
                            ? filter.filter((y) => x !== y)
                            : [...filter, x],
                        )
                      }
                    >
                      {x}
                    </button>
                  ))}
                </>
              )}
            </Popup>
            <span className="pfSpacer" />
            <button onClick={() => notify("Members exported")}>
              <I n={15} />
              Export
            </button>
            <Popup
              name="Invite members"
              trigger={
                <>
                  <I n={13} />
                  Invite members
                </>
              }
              primary
            >
              {(close) => (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!email.trim() || list.some((m) => m.email === email))
                      return;
                    set([
                      ...list,
                      {
                        name: email,
                        email,
                        role: roles[role],
                        plan: "Pro",
                        usage: null,
                      },
                    ]);
                    type("");
                    close();
                    notify("Invite sent");
                  }}
                >
                  <b>Invite to the workspace</b>They get an email with a link to
                  join.
                  <input
                    type="email"
                    required
                    aria-label="Email address"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => type(e.target.value)}
                  />
                  <Tabs radio values={roles} index={role} set={choose} />
                  <button
                    type="submit"
                    className="secPrimary"
                    disabled={!/.+@.+\..+/.test(email)}
                  >
                    Send invite
                  </button>
                </form>
              )}
            </Popup>
          </div>
          <div role="table" aria-label="Members" className="secBox pfMembers">
            <div role="row">
              {[box("", true), "Name", "Role", "Plan", "Usage", ""].map(
                (x, i) => (
                  <div key={i} role="columnheader">
                    {x}
                  </div>
                ),
              )}
            </div>
            {visible.map((m, j) => (
              <div
                key={m.name}
                role="row"
                style={{ animationDelay: j * 35 + "ms" }}
              >
                <div role="cell">{box(m.name)}</div>
                <div role="cell" className="pfActions">
                  <span className="prefsBadge">
                    {m.usage == null ? "✉" : initials(m.name)}
                  </span>
                  <div>
                    <b>{m.name}</b>{" "}
                    {m.usage == null
                      ? "Invited"
                      : m.name === "Alex Morgan"
                        ? "(You)"
                        : ""}
                    {m.usage != null && <div>{m.email}</div>}
                  </div>
                </div>
                <div role="cell">
                  <Choice
                    menu
                    name={"Role of " + m.name}
                    value={m.role}
                    options={roles}
                    icon={13}
                    pick={(x) => edit([m.name], { role: x })}
                    width={
                      m.role === "Admin" ? 68 : m.role === "Member" ? 79 : 71
                    }
                  />
                </div>
                <div role="cell" className="pfPlan">
                  <Choice
                    menu
                    name={"Plan of " + m.name}
                    value={m.plan}
                    options={["Business", "Pro", "Free"]}
                    pick={(x) => edit([m.name], { plan: x })}
                    width={
                      m.plan === "Business" ? 74 : m.plan === "Pro" ? 44 : 50
                    }
                  />
                </div>
                <div role="cell">
                  {m.usage == null ? (
                    "—"
                  ) : (
                    <>
                      <progress value={m.usage} max={100} />　{m.usage}%
                    </>
                  )}
                </div>
                <div role="cell">
                  <More
                    name={m.name}
                    options={
                      m.usage == null
                        ? ["Resend invite", "Cancel invite"]
                        : ["Remove from workspace"]
                    }
                    action={(x) =>
                      x === "Resend invite"
                        ? notify("Invite sent")
                        : remove([m.name])
                    }
                  />
                </div>
              </div>
            ))}
          </div>
          {checked.length > 0 && (
            <div className="pfActions secBox pfBulk">
              {checked.length} selected
              <Choice
                menu
                name="Change role"
                caption="Change role"
                options={roles}
                pick={(v) => {
                  edit(checked, { role: v });
                  mark([]);
                }}
              />
              <button onClick={() => remove(checked)}>Remove</button>
              <button onClick={() => mark([])}>Clear</button>
            </div>
          )}
        </>
      )}
    </>
  );
}
function Profile() {
  const [a, A] = state("Alex"),
    [b, B] = state("Morgan"),
    notify = useContext(Message);
  return (
    <>
      <Title name="Profile">
        Manage your personal details.{" "}
        <a href="#" onClick={(e) => e.preventDefault()}>
          Learn more
        </a>
      </Title>
      <div className="pfBanner">
        <I n={23} />
        Changes to your profile apply to all of your workspaces.
      </div>
      <Box>
        <Row name="Profile picture" sub="PNG, JPEG or GIF, under 10 MB">
          <Upload profile label={(a[0] || "") + (b[0] || "")} />
        </Row>
        <Row name="First name">
          <label className="secField">
            <input
              aria-label="First name"
              value={a}
              onChange={(e) => A(e.target.value)}
            />
          </label>
        </Row>
        <Row name="Last name">
          <label className="secField">
            <input
              aria-label="Last name"
              value={b}
              onChange={(e) => B(e.target.value)}
            />
          </label>
        </Row>
        <Row name="Role" sub="Helps tailor suggestions to your work">
          <Choice
            name="Role"
            options={[
              "Engineering",
              "Design",
              "Product",
              "Marketing",
              "Sales",
              "Operations",
              "Other",
            ]}
            initial="Choose your role"
            width={216}
          />
        </Row>
        <Row name="Email">
          <label className="secField secStatic">
            <input aria-label="Email" value="alex@acme.com" readOnly />
          </label>
          <button
            onClick={() =>
              notify("We sent a link to change it to alex@acme.com")
            }
          >
            Change
          </button>
        </Row>
      </Box>
      <Heading name="Time preferences">
        Used for reminders, schedules and reports.
      </Heading>
      <Box>
        <Row name="Timezone">
          <Choice
            name="Timezone"
            icon={16}
            width={216}
            options={[
              "Europe/Vienna",
              "Europe/London",
              "America/New_York",
              "America/Los_Angeles",
              "Asia/Tokyo",
            ]}
          />
        </Row>
        <Row name="Start week on">
          <Choice
            name="Start week on"
            icon={6}
            width={216}
            options={["Monday", "Sunday", "Saturday"]}
          />
        </Row>
      </Box>
      <Heading name="Personal context">
        Describe what you do and how you work, so the assistant can adapt to
        you.
      </Heading>
      <Memo
        name="Personal context"
        hint="E.g. I lead product at a small team, prefer short answers and write in British English."
        expand={false}
        limit={500}
      />
      <Box>
        <Row name="Password" sub="You sign in with a link sent to your email">
          <button
            onClick={() => notify("Check alex@acme.com to set your password")}
          >
            Add password
          </button>
        </Row>
      </Box>
    </>
  );
}
function Privacy() {
  const [cookies, manage] = state(false),
    [updates, subscribe] = state(false),
    [confirm, ask] = state(false),
    [device, remove] = state(["Safari on iPhone", "Desktop app on Windows"]),
    [shared, keep] = state([
      ["Q4 pricing review with Finance", "Onboarding checklist for new hires"],
      ["How we write release notes"],
    ]),
    [pub, tab] = state(0),
    notify = useContext(Message);
  return (
    <>
      <Title name="Privacy">
        Decide what you share and where you're signed in.
      </Title>
      <Heading name="Data and cookies">
        Changes apply on all your devices. Your chats and files are never shared
        with ad partners.
      </Heading>
      <Box>
        <Row
          name="Ad measurement"
          sub={
            <>
              Shares a hashed email and sign-up events with ad partners, so we
              can tell which ads work.{" "}
              <a href="#" onClick={(e) => e.preventDefault()}>
                Privacy policy
                <I n={15} z={9} />
              </a>
            </>
          }
        >
          <Toggle name="Ad measurement" />
        </Row>
        <Row
          name="Product analytics"
          sub="Counts which features you use – never what you type. Works without cookies."
        >
          <Toggle name="Product analytics" initial />
        </Row>
        <Row
          name="Improve models with my chats"
          sub="Lets anonymised chats help train future models. Off by default; workspace chats are never used."
        >
          <Toggle name="Improve models with my chats" />
        </Row>
        <Row
          name="Cookies on this browser"
          sub="Choose which cookies this device may keep"
        >
          <button onClick={() => manage(!cookies)}>
            {cookies ? "Done" : "Manage cookies"}
          </button>
        </Row>
        <div hidden={!cookies}>
          <Row name="Necessary" sub="Keep you signed in and secure">
            Always on
          </Row>
          <Row
            name="Preferences"
            sub="Remember the theme, language and sidebar"
          >
            <Toggle name="Preferences cookies" initial />
          </Row>
          <Row
            name="Analytics"
            sub="Measure page loads and errors on this browser"
          >
            <Toggle name="Analytics cookies" />
          </Row>
        </div>
      </Box>
      <Heading name="Emails" />
      <Box>
        <Row
          name="Product updates"
          sub={
            updates
              ? "About one email a month with new features and tips. Unsubscribe any time."
              : "Occasional emails about new features and tips – never more than one a month."
          }
        >
          {updates && "Subscribed"}
          <button
            className={updates ? "" : "secPrimary"}
            onClick={() => {
              subscribe(!updates);
              notify(
                updates ? "Unsubscribed" : "Subscribed to product updates",
              );
            }}
          >
            {updates ? "Unsubscribe" : "Subscribe"}
          </button>
        </Row>
      </Box>
      <Heading
        name="Active sessions"
        action={
          device.length > 0 && (
            <button
              onClick={() => {
                remove([]);
                notify("Signed out everywhere else");
              }}
            >
              <I n={21} />
              Sign out others
            </button>
          )
        }
      >
        Devices signed in to your account. Sign out any you don't recognise.
      </Heading>
      <Box>
        <Row
          name={
            <>
              Chrome on macOS　<span className="secOk">This device</span>
            </>
          }
          sub="Vienna, Austria · Signed in with Google · 82.214.130.34"
        />
        {device.map((x) => (
          <Row
            key={x}
            name={x}
            sub={
              x.startsWith("Safari")
                ? "Vienna, Austria · Active 3 hours ago"
                : "Berlin, Germany · Active 6 days ago"
            }
          >
            <button
              aria-label={"Sign out " + x}
              onClick={() => remove(device.filter((y) => y !== x))}
            >
              Sign out
            </button>
          </Row>
        ))}
      </Box>
      <Heading name="Shared chats">
        Every chat you've shared by link. Stopping a share breaks the link at
        once.
      </Heading>
      <Tabs
        label="Shared with"
        values={[
          "In the workspace " + shared[0].length,
          "Public links " + shared[1].length,
        ]}
        index={pub}
        set={tab}
      />
      <Box>
        {shared[pub].map((x) => (
          <Row
            key={x}
            name={x}
            sub={
              pub
                ? "Shared 3 weeks ago · 208 views"
                : x.startsWith("Q4")
                  ? "Shared 2 days ago · 14 views"
                  : "Shared last week · 31 views"
            }
          >
            <button
              aria-label={"Copy link to " + x}
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(
                    "https://example.test/share/" + encodeURIComponent(x),
                  );
                  notify("Copied");
                } catch {
                  notify("Copy failed");
                }
              }}
            >
              <I n={20} />
              Copy link
            </button>
            <button
              aria-label={"Stop sharing " + x}
              onClick={() => {
                keep(
                  shared.map((a, j) =>
                    j === pub ? a.filter((y) => y !== x) : a,
                  ),
                );
                notify("Stopped sharing “" + x + "”");
              }}
            >
              <I n={17} />
            </button>
          </Row>
        ))}
      </Box>
      <Heading name="Danger zone" />
      <Box>
        <Row
          name="Export my data"
          sub="Every chat and file you own, as a ZIP of Markdown and JSON"
        >
          <button onClick={() => notify("Export requested")}>
            <I n={15} z={10} />
            Export
          </button>
        </Row>
        <Row
          name="Delete all chats"
          sub="Removes every chat you started, shared ones included. Files and agents stay."
        >
          {confirm ? (
            <>
              <button autoFocus onClick={() => ask(false)}>
                Cancel
              </button>
              <button
                className="secDanger"
                onClick={() => {
                  ask(false);
                  notify("Chats deleted");
                }}
              >
                Delete for good
              </button>
            </>
          ) : (
            <button className="secDanger" onClick={() => ask(true)}>
              <I n={17} /> Delete all chats
            </button>
          )}
        </Row>
      </Box>
    </>
  );
}
const models = [
  "Auto",
  "Claude Opus 5.5",
  "Claude Sonnet 5.5",
  "Claude Haiku 5.5",
  "GPT-6",
  "GPT-6 mini",
  "Gemini 3 Pro",
];
function Defaults({ workspace = false }) {
  const [model, set] = state(models[workspace ? 0 : 2]),
    notify = useContext(Message);
  return (
    <>
      <Row
        name={workspace ? "Chat model" : "Default model"}
        sub={
          workspace
            ? "Every new chat starts with it. People can pick their own in their preferences."
            : "Picked whenever you start a new chat"
        }
      >
        <Choice
          width={180}
          name={workspace ? "Default chat model" : "Default model"}
          options={models}
          value={model}
          pick={set}
          icon={22}
        />
      </Row>
      {model === "Auto" ? (
        <div className="pfAuto">
          <div>
            <b>How Auto works</b>
            <div>
              Auto picks the model and how long it thinks for each message – the
              strongest one for hard questions, a fast one for quick replies.
            </div>
            <br />
            ✓　The best answer for what it costs
            <br />
            ✓　Only models you've turned on, hosted in the EU first
          </div>
          <div>
            {models.slice(1).map((x) => (
              <div key={x}>{x}</div>
            ))}
          </div>
        </div>
      ) : (
        !workspace && (
          <div className="pfTip">
            <I n={22} />
            <div>
              <b>Get more out of your plan with Auto</b>
              <div>
                It picks the right model for each message, so quick questions
                don't use up your credits.
              </div>
            </div>
            <button
              className="secPrimary"
              onClick={() => {
                set("Auto");
                notify("New chats use Auto");
              }}
            >
              Switch to Auto
            </button>
          </div>
        )
      )}
      <Row
        name="Image model"
        sub={
          workspace
            ? "Used when someone asks for a picture"
            : "Used when you ask for a picture"
        }
      >
        <Choice
          name={workspace ? "Default image model" : "Image model"}
          options={["GPT Image 2"]}
          width={180}
          icon={2}
        />
      </Row>
    </>
  );
}
function Preferences() {
  const [theme, change] = state(0),
    [enabled, set] = state([true, true, false]),
    [use, activate] = state(true),
    [confirm, ask] = state(false),
    [saved, store] = state([
      "Prefers answers in English, but German examples for customer-facing copy",
      "Works in Figma and Linear; the team ships every second Thursday",
      "Likes short bullet points over long paragraphs",
    ]);
  const clearButton = useReturnFocus(confirm);
  return (
    <>
      <Title name="Preferences">Make the assistant work the way you do.</Title>
      <Heading name="Models" />
      <Box>
        <Defaults />
      </Box>
      <Box>
        <Row name="Language" sub="For menus and the assistant's answers">
          <Choice
            name="Language"
            options={["English", "Deutsch", "Français", "Español"]}
            icon={16}
          />
        </Row>
        <Row name="Appearance" sub="System follows your device">
          <Tabs
            radio
            label="Appearance"
            index={theme}
            set={change}
            values={["System", "Light", "Dark"]}
          />
        </Row>
      </Box>
      <Box>
        <Row
          name={
            <>
              Find app actions on its own　
              <span className="secPending">Beta</span>
            </>
          }
          sub="The chat can use connected apps without you tagging them first"
        >
          <Toggle name="Find app actions on its own" />
        </Row>
      </Box>
      <Heading name="Chat tools">
        Extra tools for your own chats. Agents bring their own.
      </Heading>
      <div className="pfTools" role="group" aria-label="Chat tools">
        {[
          ["Web search", "Looks things up when it needs fresh facts"],
          ["Image generation", "Draws pictures when you ask for one"],
          ["Memory", "Remembers things you tell it across chats"],
        ].map(([k, v], j) => (
          <button
            role="checkbox"
            aria-checked={enabled[j]}
            key={k}
            onClick={() => set(enabled.map((on, i) => (i === j ? !on : on)))}
          >
            <div>
              <I n={[0, 1, 5][j]} />
              <span aria-hidden="true" />
            </div>
            <b>{k}</b>
            {v}
          </button>
        ))}
      </div>
      <Heading name="Custom instructions">
        Added to every message you send, so you don't have to repeat yourself.
      </Heading>
      <Box>
        <Row
          name="Use my instructions"
          sub="Turn them off for a while without losing them"
        >
          <Toggle
            name="Use my instructions"
            checked={use}
            onChange={activate}
          />
        </Row>
        <div className="pfInstructions" hidden={!use}>
          <b>About you</b>
          <Memo
            initial="I lead product design at Acme, a 40-person B2B SaaS company. I mostly ask about UX copy, research synthesis and planning."
            limit={1500}
            hint="What should the model know about you to answer better?"
          />
          <b>How it should answer</b>
          <Memo
            limit={1500}
            hint="E.g. Short and direct. Bullet points for lists. Say when you're unsure."
          />
        </div>
      </Box>
      <Heading
        name="Memory"
        action={
          saved.length > 0 &&
          (confirm ? (
            <>
              <button
                onKeyDown={(e) => {
                  if (e.key === "Escape") ask(false);
                }}
                onClick={() => ask(false)}
              >
                Cancel
              </button>
              <button
                autoFocus
                onKeyDown={(e) => {
                  if (e.key === "Escape") ask(false);
                }}
                className="secDanger"
                onClick={() => {
                  store([]);
                  ask(false);
                }}
              >
                Forget everything
              </button>
            </>
          ) : (
            <button ref={clearButton} onClick={() => ask(true)}>
              Clear all
            </button>
          ))
        }
      >
        What the assistant has kept from your chats. Only you can see it.
      </Heading>
      {!enabled[2] && (
        <div className="pfBanner">
          Memory is off, so nothing new is kept. Turn it on under Chat tools.
        </div>
      )}
      <Box>
        {saved.map((x, j) => (
          <Row
            key={x}
            name={x}
            sub={
              ["Saved 2 days ago", "Saved last week", "Saved 3 weeks ago"][j]
            }
          >
            <button
              aria-label={"Forget: " + x}
              onClick={() => store(saved.filter((y) => x !== y))}
            >
              <I n={17} />
            </button>
          </Row>
        ))}
      </Box>
    </>
  );
}
const vendors = [
  ["Anthropic", models.slice(1, 4)],
  ["OpenAI", ["GPT-6", "GPT-6 mini", "GPT-5.6", "GPT Image 2"]],
  ["Mistral", ["Mistral Large 3", "Mistral Medium 3"]],
  ["Google", ["Gemini 3 Pro", "Gemini 3 Flash", "Imagen 5"]],
];
function Models() {
  const [query, search] = state(""),
    [tab, setTab] = state(0),
    [closed, fold] = state(["OpenAI", "Mistral", "Google"]),
    [enabled, toggle] = state([...models.slice(1), "GPT Image 2"]),
    [custom, add] = state([]),
    [name, type] = state(""),
    [endpoint, url] = state(""),
    [api, edit] = state(false),
    [hasKey, save] = state(false),
    [reveal, show] = state(false),
    [hasText, typed] = state(false);
  const notify = useContext(Message);
  const all = [...vendors, ["Custom", custom]];
  const collapsed = (provider) => !query && closed.includes(provider);
  const keyButton = useReturnFocus(api);
  const groups = all.map(([provider, names]) => [
    provider,
    names.filter(
      (x) =>
        (!tab ||
          (tab === 3 && provider === "Custom") ||
          (tab === 1 && !/Image/.test(x)) ||
          (tab === 2 && /Image/.test(x))) &&
        x.toLowerCase().includes(query.toLowerCase()),
    ),
  ]);
  return (
    <>
      <Title name="Models">
        Choose the models people in your workspace can use.
      </Title>
      <Heading name="Defaults" />
      <Box>
        <Defaults workspace />
      </Box>
      <div className="pfActions pfModels">
        <Tabs
          radio
          values={["All", "Chat", "Image", "Custom"]}
          index={tab}
          set={setTab}
        />
        <span className="pfSpacer" />
        <label>
          <I n={0} />
          <input
            type="search"
            aria-label="Search models"
            placeholder="Search models…"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
        <Popup
          name="Custom model"
          trigger={
            <>
              <I n={3} />
              Custom model
            </>
          }
        >
          {(close) => (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!name.trim() || !endpoint.trim()) return;
                add([...new Set([...custom, name])]);
                type("");
                url("");
                close();
                setTab(3);
              }}
            >
              <b>Add a custom model</b>
              <div>
                Any endpoint that speaks the OpenAI chat format works. Only
                admins can use it until you share it.
              </div>
              <div className="pfActions">
                <input
                  aria-label="Model name"
                  placeholder="Name, e.g. Acme Llama"
                  value={name}
                  onChange={(e) => type(e.target.value)}
                />
                <input
                  type="url"
                  aria-label="Endpoint"
                  placeholder="https://llm.acme.com/v1"
                  value={endpoint}
                  onChange={(e) => url(e.target.value)}
                />
                <button type="button" onClick={close}>
                  Cancel
                </button>
                <button disabled={!endpoint || !name} className="secPrimary">
                  Add model
                </button>
              </div>
            </form>
          )}
        </Popup>
      </div>
      {tab === 3 && !custom.length && (
        <Row
          name="No custom models yet"
          sub="Add a model that runs on your own endpoint."
        />
      )}
      {groups.map(
        ([provider, names], j) =>
          names.length > 0 && (
            <React.Fragment key={provider}>
              {j < 3 && !groups.slice(0, j).some(([, x]) => x.length) && (
                <div className="pfSub">
                  <b>🇪🇺　Hosted in the EU</b>　Zero data retention, data stays
                  in Frankfurt
                </div>
              )}
              {j === 3 && (
                <div className="pfSub">
                  <b>Global</b>　Runs where the provider runs it, mostly in the
                  US
                </div>
              )}
              <Box>
                <button
                  aria-expanded={!collapsed(provider)}
                  className="pfVendor"
                  onClick={() =>
                    fold(
                      closed.includes(provider)
                        ? closed.filter((x) => x !== provider)
                        : [...closed, provider],
                    )
                  }
                >
                  <I n={22} />
                  {provider}
                  <span className="pfSpacer" />
                  <span>
                    {all[j][1].filter((n) => enabled.includes(n)).length}/
                    {all[j][1].length} on
                  </span>
                  <I n={collapsed(provider) ? 15 : 7} />
                </button>
                <div className="pfFold" data-closed={collapsed(provider)}>
                  <div>
                    {names.map((n) => (
                      <Row
                        key={n}
                        name={
                          <>
                            {n}
                            {/Image/.test(n) && "　Image"}
                            {n === "GPT Image 2" && "　Default"}
                          </>
                        }
                        sub={
                          "Hosted by " + provider + (j < 3 ? " in the EU" : "")
                        }
                      >
                        <Choice
                          name={"Who can use " + n}
                          width={135}
                          icon={13}
                          options={[
                            "Everyone",
                            "Admins only",
                            "Engineering",
                            "Design",
                            "Sales",
                          ]}
                          initial={
                            j === 4
                              ? "Admins only"
                              : n === "Gemini 3 Pro"
                                ? "Engineering"
                                : "Everyone"
                          }
                        />
                        <Toggle
                          name={n}
                          checked={enabled.includes(n)}
                          onChange={(on) =>
                            toggle(
                              on
                                ? [...enabled, n]
                                : enabled.filter((x) => x !== n),
                            )
                          }
                        />
                      </Row>
                    ))}
                  </div>
                </div>
              </Box>
            </React.Fragment>
          ),
      )}
      <Heading
        name="API keys"
        action={
          !api && (
            <button ref={keyButton} onClick={() => edit(true)}>
              <I n={3} z={10} />
              Add key
            </button>
          )
        }
      >
        Bring your own key and that provider bills you directly – its usage no
        longer counts toward your plan.
      </Heading>
      <Box>
        {api ? (
          <Row
            name="API key"
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                edit(false);
                typed(false);
              }
            }}
          >
            <input
              autoFocus
              aria-label="API key"
              autoComplete="off"
              type={reveal ? "text" : "password"}
              onChange={(e) => typed(!!e.target.value)}
            />
            <button
              aria-label={reveal ? "Hide password" : "Show password"}
              onClick={() => show(!reveal)}
            >
              <I n={0} />
            </button>
            <button
              onClick={() => {
                edit(false);
                typed(false);
              }}
            >
              Cancel
            </button>
            <button
              disabled={!hasText}
              onClick={() => {
                edit(false);
                typed(false);
                save(true);
                notify("Key saved");
              }}
            >
              Save key
            </button>
          </Row>
        ) : hasKey ? (
          <Row name="••••••••">
            <button onClick={() => save(false)}>Remove</button>
          </Row>
        ) : (
          <div className="pfKeys">
            <I n={10} z={18} />
            <b>No API keys</b>
            Usage runs on your plan until you add a provider's key.
            <button onClick={() => edit(true)}>
              <I n={3} z={10} />
              Add key
            </button>
          </div>
        )}
      </Box>
    </>
  );
}
function Billing() {
  const [year, period] = state(0),
    [expanded, details] = state(false),
    [compare, toggle] = state(false),
    [confirm, cancel] = state(false),
    [editing, edit] = state(false),
    [address, set] = state([
      "billing@acme.com",
      "Acme Inc.",
      "Mariahilfer Straße 1, 1060 Vienna, Austria",
      "",
    ]),
    [runs, pick] = state(1);
  const cancelButton = useReturnFocus(confirm);
  const plans = useRef(null),
    notify = useContext(Message);
  const amounts = [49, 69, 89].map((n) => Math.round(n * (year ? 0.8 : 1)));
  const invoice = [
    "Upcoming",
    "INV-2026-0011",
    "INV-2026-0010",
    "INV-2026-0009",
    "INV-2026-0008",
  ];
  const columns = ["Email", "Company", "Address", "VAT number"];
  return (
    <>
      <a
        href="#"
        style={{ float: "right", marginTop: 8 }}
        onClick={(e) => e.preventDefault()}
      >
        Open docs <I n={15} z={12} />
      </a>
      <Title name="Billing">
        See your plan, what you pay and what you've used.
      </Title>
      <div className="pfBill">
        <Box>
          <div>
            <b>Pro plan</b>
            <div>$49 per member / month, billed monthly</div>
            <button
              className="secPrimary"
              onClick={() =>
                plans.current.scrollIntoView({
                  block: "nearest",
                  behavior: "smooth",
                })
              }
            >
              Explore plans
            </button>
          </div>
          <div>
            <b>Upcoming bill</b>
            <div>Renews on Dec 6, 2026</div>
            <strong style={{ float: "right", fontSize: 21, marginTop: 16 }}>
              $294
            </strong>
            <button onClick={() => details(!expanded)}>
              {expanded ? "Hide details" : "Show details"}
              <I />
            </button>
          </div>
        </Box>
        {expanded && (
          <Row name="Pro · 6 seats × $49" sub="Workflows · Starter">
            Tax　Added at checkout
          </Row>
        )}
        <div className="pfMetrics">
          {["Seats", "Credits", "Storage", "Agent runs"].map((x, j) => (
            <div key={x}>
              <b>{x}</b>
              {!j && (
                <button
                  aria-label="Add seats"
                  onClick={() => notify("Manage members")}
                >
                  +
                </button>
              )}
              <div>
                {
                  [
                    "6 / 10",
                    "34,000 / 50,000",
                    "42.6 GB / 100 GB",
                    "2,310 / 2,500",
                  ][j]
                }
              </div>
              <progress
                aria-label={[60, 68, 43, 92][j] + "% used"}
                value={[60, 68, 43, 92][j]}
                max={100}
              />
            </div>
          ))}
        </div>
      </div>
      <Heading
        name="Plans & add-ons"
        action={
          <Tabs
            radio
            label="Billing period"
            index={year}
            set={period}
            values={["Monthly", "Yearly −20%"]}
          />
        }
      >
        Change your plan any time – we prorate the difference.
      </Heading>
      <div className="pfPricing" ref={plans}>
        <Row name="Plan" sub="Chat, agents, meetings & apps">
          6 members
          <button onClick={() => notify("Manage members")}>
            Manage members
          </button>
        </Row>
        <div className="pfCurrent">
          <b>Pro</b>Current plan
          <span className="pfSpacer" />
          <b>${amounts[0]}</b> per member / month
        </div>
        <div className="pfPair">
          {["Team", "Business"].map((n, j) => (
            <Box key={n}>
              <strong>{n}</strong>
              <div>
                {j
                  ? "Unlimited meetings and app sharing, for the whole company"
                  : "Chat and agents for your whole team"}
              </div>
              <b>${amounts[j + 1]}</b>per member / month
              {year ? ", billed yearly" : ""} · models included
              {(j
                ? [
                    "Everything in Team, plus:",
                    "Unlimited meetings: record, transcribe and sum up every one",
                    "Unlimited app sharing: with anyone, any group or the whole workspace",
                    "4× the workflow runs: 10,000 per month",
                    "Governance: for compliance and access control",
                  ]
                : [
                    "Chat with the leading models in one place",
                    "Your own agents, skills and integrations",
                    "Workflows: 2,500 runs per month",
                    "SSO, SCIM and SAML",
                    "Meetings: 10 recordings per member a month",
                    "Apps: share each app with up to 5 people",
                  ]
              ).map((s) => (
                <div key={s}>✓　{s}</div>
              ))}
              <button
                className={j ? "secPrimary" : ""}
                onClick={() =>
                  notify("Upgrading to " + n + " – opening checkout")
                }
              >
                Upgrade to {n}
              </button>
            </Box>
          ))}
        </div>
        <div>
          Using your own model keys?{" "}
          <a href="#" onClick={(e) => e.preventDefault()}>
            See pricing for your own keys
          </a>
        </div>
        <Row
          name="Enterprise"
          sub="For large rollouts: volume pricing, a dedicated deployment and personal support"
        >
          <button onClick={() => notify("Contact sales")}>Contact sales</button>
        </Row>
        <button aria-expanded={compare} onClick={() => toggle(!compare)}>
          <I n={15} />
          Compare plans
        </button>
        {compare &&
          [
            ["Seats", "Up to 10", "Unlimited", "Unlimited"],
            ["Credits a month", "50,000", "150,000", "400,000"],
            ["Storage", "100 GB", "1 TB", "5 TB"],
            ["Workflow runs", "1,000", "2,500", "10,000"],
            [
              "Meeting recordings",
              "3 per member",
              "10 per member",
              "Unlimited",
            ],
            ["SSO & SCIM", "—", "✓", "✓"],
            ["Audit log", "—", "30 days", "1 year"],
          ].map(([n, ...v]) => (
            <Row key={n} name={n}>
              {v.join("　　 ")}
            </Row>
          ))}
        <Heading
          name="Add-on"
          action={
            <button onClick={() => notify("Manage workflows")}>
              Manage workflows
            </button>
          }
        >
          Workflows
        </Heading>
        <div className="pfPair">
          <Box>
            <strong>Starter</strong>
            <b>Included</b>
            <div>2,500 runs / month</div>Model use in workflows is billed at API
            prices
            <button disabled>Current plan</button>
          </Box>
          <Box>
            <strong>Business</strong>
            <b>${["189", "539", "1,190"][runs]}</b> per workspace / month
            <Choice
              menu
              name="Workflow runs"
              options={["10k", "40k", "100k"].map(
                (x) => x + " workflow runs / month",
              )}
              width={312}
              initial="40k workflow runs / month"
              pick={(_, j) => pick(j)}
            />
            {["10,000", "40,000", "100,000"][runs]} runs / month
            <div>Model use in workflows is billed at API prices</div>
            <button onClick={() => notify("Upgrade")}>Upgrade</button>
          </Box>
        </div>
      </div>
      <Heading name="Billing details">
        Where the invoices go and how they're paid.
      </Heading>
      <div className="pfBillingDetails">
        <Box>
          <Row name="Address" sub="Shown on every invoice">
            {!editing && (
              <button aria-label="Edit address" onClick={() => edit(true)}>
                <I n={2} />
              </button>
            )}
          </Row>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              set(Array.from(new FormData(e.currentTarget).values()));
              edit(false);
            }}
          >
            {columns.map((x, j) => (
              <Row name={x} key={x}>
                {editing ? (
                  <input name={x} aria-label={x} defaultValue={address[j]} />
                ) : (
                  address[j] || "Not provided"
                )}
              </Row>
            ))}
            {editing && (
              <div className="pfActions">
                <button type="button" onClick={() => edit(false)}>
                  Cancel
                </button>
                <button>Save</button>
              </div>
            )}
          </form>
        </Box>
        <Box>
          <Row name="Payment" sub="Charged on every renewal">
            <button
              aria-label="Add payment method"
              onClick={() => notify("Opening a secure form to add a card")}
            >
              <I n={3} />
            </button>
          </Row>
          <Row name="VISA　Visa •••• 4242" sub="Expires 08/2028">
            Default
          </Row>
          <div className="pfCardText">
            Cards are stored by our payment provider – never on our servers.
          </div>
        </Box>
      </div>
      <Heading name="History">Your past invoices and payments.</Heading>
      <div role="table" aria-label="Invoices" className="secBox">
        <div role="row" className="secLine">
          <span role="columnheader">Reference</span>
          <span role="columnheader">Total incl. tax</span>
          <span role="columnheader">Date</span>
        </div>
        {invoice.map((x, j) => (
          <div
            role="row"
            key={x}
            className="secLine"
            style={{ animationDelay: Math.max(0, j - 1) * 35 + "ms" }}
          >
            <span role="cell">{x}</span>
            <span role="cell">${j < 3 ? 294 : 245}</span>
            <span role="cell">
              {["Dec", "Nov", "Oct", "Sep", "Aug"][j]} 6, 2026
            </span>
            <span role="cell">{j ? "Paid" : "Upcoming"}</span>
            <button
              aria-label={j ? "Download " + x : "Preview upcoming invoice"}
              onClick={() => notify(x)}
            >
              <I n={15} />
            </button>
          </div>
        ))}
      </div>
      <Row name="">
        <button
          ref={cancelButton}
          className="pfCancel"
          aria-expanded={confirm}
          onClick={() => cancel(!confirm)}
        >
          <I n={17} z={10} />
          Cancel subscription
        </button>
        {confirm && (
          <div
            role="dialog"
            aria-label="Cancel your subscription?"
            className="pfActions"
            onKeyDown={(e) => {
              if (e.key === "Escape") cancel(false);
            }}
          >
            <div>
              <b>Cancel your subscription?</b>
              <div>
                You keep Pro until Dec 6, 2026, then the workspace moves to
                Free.
              </div>
            </div>
            <button autoFocus onClick={() => cancel(false)}>
              Keep plan
            </button>
            <button
              className="secDanger"
              onClick={() => {
                cancel(false);
                notify("Subscription canceled");
              }}
            >
              Cancel subscription
            </button>
          </div>
        )}
      </Row>
    </>
  );
}
