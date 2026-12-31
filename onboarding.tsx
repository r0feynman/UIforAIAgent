import { useEffect, useRef, useState } from "react";
const ids = [251, 248, 250, 249];
const titles = [
  "What's your company's website?",
  "What's your company called?",
  "How should your assistant sound?",
  "Your assistant is ready",
];
const hints = [
  "Your assistant learns from it. Add your docs or help center, too.",
  "Your assistant introduces itself with it. Add short forms, too.",
  "Give it a name, a voice and someone to ask.",
  "Here's what it knows. You can change all of it later.",
];
const tones = ["Friendly", "Neutral", "Formal"],
  lengths = ["Short", "Balanced", "Detailed"];
const replies = [
  [
    "Sure thing – any time!",
    "Sure thing! You can switch any time – we'll prorate the difference for you.",
    "Sure thing! You can switch any time under Settings → Plan. We'll prorate the difference, so you only pay for the days you spent on each plan.",
  ],
  [
    "Yes, at any time.",
    "Yes. You can change your plan at any time; the difference is prorated.",
    "Yes. You can change your plan at any time under Settings → Plan. The difference is prorated, so you pay only for the days on each plan.",
  ],
  [
    "Certainly, at any time.",
    "Certainly. Your plan may be changed at any time, and the difference will be prorated accordingly.",
    "Certainly. Your plan may be changed at any time under Settings → Plan. The difference will be prorated, so that you are charged only for the days on each plan.",
  ],
];
function domain(value) {
  const name = value
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .split(/[/?#]/)[0]
    .replace(/^www\./, "");
  return /^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/.test(name)
    ? name
    : "";
}
function Options({ items, selected, select }) {
  return (
    <div role="radiogroup">
      {items.map((label, i) => (
        <button
          role="radio"
          key={label}
          aria-checked={selected === i}
          tabIndex={selected === i ? 0 : -1}
          onClick={() => select(i)}
          onKeyDown={(e) => {
            const next = {
              ArrowRight: (i + 1) % 3,
              ArrowDown: (i + 1) % 3,
              ArrowLeft: (i + 2) % 3,
              ArrowUp: (i + 2) % 3,
            }[e.key];
            if (next == null) return;
            e.preventDefault();
            select(next);
            e.currentTarget.parentElement.children[next].focus();
          }}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
function Dashboard({
  step,
  brand,
  aliases,
  sites,
  name,
  tone,
  length,
  email,
  live,
}) {
  const logo = brand.slice(0, 1).toUpperCase();
  const ready = step === 3,
    offset = ready
      ? 0
      : step === 1
        ? -138
        : step === 2
          ? -983
          : sites.length
            ? -691
            : -422;
  return (
    <div className="obPreview" aria-hidden="true">
      <div
        className="obDesk"
        data-landing={step === 2}
        data-step={step}
        data-site={step === 0 && !sites.length}
        style={{ transform: "translateY(" + offset + "px)" }}
      >
        <aside>
          {brand && (
            <div>
              <i>{logo}</i> {brand} ﹢
            </div>
          )}
          {Array.from({ length: 7 }, (_, n) => (
            <section key={n}>
              <b />
              {[68, 56, 76].map((w) => (
                <b key={w} style={{ width: w }} />
              ))}
            </section>
          ))}
        </aside>
        <article>
          <div className="obOverview">{brand && "◫　Overview"}</div>
          <div className="obLinks">
            {["Overview", "Conversations", "Knowledge", "Settings"].map((t) => (
              <div key={t}>▪　{live ? t : ""}</div>
            ))}
          </div>
          <div className="obStats">
            {["Knowledge", "Conversations", "Status"].map((t, j) => (
              <div key={t}>
                {live ? (
                  <>
                    {t}
                    <strong>{["1 source", "0", "Live"][j]}</strong>
                  </>
                ) : (
                  <>
                    <b />
                    <b />
                  </>
                )}
              </div>
            ))}
          </div>
          <div className="obGroup">
            {brand && "Your assistant"}
            <b />
          </div>
          <div className="obIntro">
            <div>
              <em>⠿</em>
              {name}
              <span className={live ? "live" : ""}>
                {live ? "Live" : "Draft"}
              </span>
            </div>
            {brand && (
              <>
                <p>
                  Hi, I'm {step > 1 ? name : "the " + brand + " assistant"} –
                  ask me anything about our products, plans or your account.
                </p>
                {aliases.length > 0 && (
                  <div>
                    Also answers to{" "}
                    {aliases.map((a) => (
                      <mark key={a}>{a}</mark>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
          <div className="obGroup">
            {brand && "Conversations"}
            <b />
          </div>
          <div className="obColumns">
            {[
              44, 71, 64, 86, 78, 98, 87, 74, 91, 115, 128, 102, 133, 124, 95,
              85, 116, 137, 115, 140, 125, 98,
            ].map((h, j) => (
              <div
                key={j}
                style={{ height: h, animationDelay: 300 + j * 24 + "ms" }}
              />
            ))}
          </div>
          <div className="obGroup">
            {brand && "Knowledge"}
            <b />
          </div>
          <div className="obKnowledge">
            {Array.from({ length: 7 }, (_, j) => (
              <div key={j}>
                <b />
                {sites[j - 1] ? (
                  <>
                    <div>
                      <i>{sites[j - 1][0].toUpperCase()}</i> {sites[j - 1]}
                    </div>
                    <div>
                      <mark>Learning</mark>
                    </div>
                  </>
                ) : (
                  <>
                    <b />
                    <b />
                  </>
                )}
                <b />
              </div>
            ))}
          </div>
          <div className="obGroup">
            {brand && "Test chat"}
            <b />
          </div>
          <div className="obChat">
            <div>
              ⠿　<span>Can I change my plan mid-month?</span>
            </div>
            <div>{name || "Assistant"}</div>
            <p key={tone + "-" + length}>{replies[tone][length]}</p>
            <div>
              {email ? (
                <>
                  Not sure? It hands over to <mark>{email}</mark>
                </>
              ) : (
                "It answers everything itself"
              )}
            </div>
          </div>
          <div className="obStats">
            <div>
              <b />
              <b />
            </div>
            <div />
          </div>
        </article>
      </div>
    </div>
  );
}
export function Welcome({ i }) {
  const step = ids.indexOf(i),
    site = step === 0,
    brandStep = step === 1;
  const [entries, setEntries] = useState(site ? [] : ["Northwind"]),
    [draft, setDraft] = useState(""),
    [error, setError] = useState(false);
  const [name, setName] = useState("Northwind Assistant"),
    [tone, setTone] = useState(1),
    [length, setLength] = useState(1),
    [enabled, setEnabled] = useState(true),
    [email, setEmail] = useState("support@northwind.com"),
    [live, setLive] = useState(false);
  const input = useRef(null),
    host = useRef(null),
    timers = useRef([]);
  function stop() {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }
  useEffect(() => {
    if (step === 3) {
      let t = setTimeout(() => setLive(true), 1300);
      return () => clearTimeout(t);
    }
    if (step > 1) return;
    const sample = site ? "northwind.com" : "Northwind Co.",
      delay = site ? 900 : 1100,
      interval = site ? 103 : 108;
    timers.current = Array.from(sample, (_, j) =>
      setTimeout(() => setDraft(sample.slice(0, j + 1)), delay + j * interval),
    );
    timers.current.push(
      setTimeout(
        () => {
          setEntries((list) => [...list, sample]);
          setDraft("");
        },
        delay + (sample.length - 1) * interval + 700,
      ),
    );
    return stop;
  }, [step]);
  function go(idx) {
    stop();
    if (host.current.closest(".detail"))
      window.dispatchEvent(
        new CustomEvent("gallery:navigate", { detail: ids[idx] }),
      );
  }
  const value = site ? domain(draft) : draft.trim();
  const invalidMail = !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  const sources = site ? entries : ["northwind.com"];
  const label = site ? (entries[0] || value).split(".")[0] : "";
  const brand = site
    ? label.charAt(0).toUpperCase() + label.slice(1)
    : brandStep
      ? entries[0] || value
      : "Northwind";
  const assistant =
    step > 1 && name.trim() ? name : brand ? brand + " Assistant" : "";
  function add() {
    stop();
    if (!value) {
      if (site && draft.trim()) setError(true);
      return;
    }
    if (!entries.some((t) => t.toLowerCase() === value.toLowerCase()))
      setEntries([...entries, value]);
    setDraft("");
    setError(false);
  }
  function remove(v) {
    stop();
    setEntries(entries.filter((item) => item !== v));
    input.current.focus();
  }
  return (
    <div className="obFrame" ref={host}>
      <div className="obHeader">
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          role="img"
          aria-label="Lumen"
        >
          <path
            fill="currentColor"
            d="M0 7H7V0H20V13H13V20H0ZM7 7V13H13V7Z"
            fillRule="evenodd"
          />
        </svg>
        {step > 0 && (
          <button aria-label="Back" onClick={() => go(step - 1)}>
            ←　Back
          </button>
        )}
        <div>
          Logged in as <span>alex@northwind.com</span>
        </div>
        <button aria-label="Log out">⇥　Log out</button>
      </div>
      <Dashboard
        step={step}
        brand={brand}
        aliases={
          step > 1
            ? ["Northwind Co."]
            : entries.slice(1).filter(() => brandStep)
        }
        sites={sources}
        name={assistant}
        tone={tone}
        length={length}
        email={step > 1 && enabled && !invalidMail ? email : ""}
        live={live}
      />
      <div
        className="obForm"
        style={{ top: [359.5, 359.5, 209.5, 292.5][step] }}
      >
        <div
          className="obSteps"
          role="img"
          aria-label={"Step " + (step + 1) + " of 4"}
        >
          {ids.map((v, j) => (
            <div key={v} data-active={j <= step} />
          ))}
        </div>
        <div className="obTitle">{titles[step]}</div>
        <div className="obSubtitle">{hints[step]}</div>
        {step < 2 ? (
          <>
            <div className="obEntry">
              <input
                ref={input}
                aria-label={site ? "Website or docs domain" : "Company name"}
                placeholder={
                  site
                    ? entries.length
                      ? "Add another domain"
                      : "northwind.com"
                    : entries.length
                      ? "Add a short form"
                      : "Northwind"
                }
                value={draft}
                onFocus={stop}
                onChange={(e) => {
                  stop();
                  setDraft(e.target.value);
                  setError(false);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    add();
                  } else if (e.key === "Backspace" && !draft && entries.length)
                    remove(entries.at(-1));
                }}
              />
              <button
                aria-label={site ? "Add domain" : "Add name"}
                disabled={!draft.trim()}
                onClick={add}
              >
                ＋
              </button>
              <button
                aria-label="Continue"
                disabled={!entries.length && !value}
                onClick={() => go(1 + step)}
              >
                →
              </button>
            </div>
            <div className="obEntries">
              {entries.map((v) => (
                <div key={v}>
                  {site && <i>{v[0].toUpperCase()}</i>}
                  {v}
                  <button aria-label={"Remove " + v} onClick={() => remove(v)}>
                    ×
                  </button>
                </div>
              ))}
            </div>
            {error ? (
              <div className="obError">
                That doesn't look like a domain – try northwind.com
              </div>
            ) : brandStep && entries.length > 1 ? (
              <div className="obNote">
                The first name is the one your assistant uses
              </div>
            ) : null}
          </>
        ) : step === 2 ? (
          <div className="obVoice">
            <label>
              Name
              <div>
                <input value={name} onChange={(e) => setName(e.target.value)} />
              </div>
            </label>
            <div>
              Tone
              <Options items={tones} selected={tone} select={setTone} />
            </div>
            <div>
              Reply length
              <Options items={lengths} selected={length} select={setLength} />
            </div>
            <div>
              Hand over to a person
              <button
                role="switch"
                aria-checked={enabled}
                onClick={() => setEnabled(!enabled)}
              >
                <span />
              </button>
              <div className="obNote">When it can't answer for sure</div>
              <div className="obField">
                <input
                  aria-label="Hand over to"
                  disabled={!enabled}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
            <button
              className="obNext"
              aria-label="Continue"
              disabled={!name.trim() || (enabled && invalidMail)}
              onClick={() => go(3)}
            >
              Continue　→
            </button>
          </div>
        ) : (
          <div className="obSummary">
            {["Learns from", "Name", "Voice", "Hands over to"].map((t, j) => (
              <div key={t}>
                <span>{t}</span>
                <div>
                  {j === 1 && <em>⠿</em>}
                  {
                    [
                      "northwind.com",
                      "Northwind Assistant",
                      "Neutral, balanced replies",
                      "support@northwind.com",
                    ][j]
                  }
                </div>
                <button
                  aria-label={"Edit " + t.toLowerCase()}
                  onClick={() => go(j === 0 ? 0 : 2)}
                >
                  Edit
                </button>
              </div>
            ))}
            <button className="obNext" aria-label="Open dashboard">
              Open dashboard　→
            </button>
          </div>
        )}
      </div>
      <div className="obFooter">
        © 2026 Lumen
        <a href="#terms" onClick={(e) => e.preventDefault()}>
          Terms
        </a>
        <a href="#privacy" onClick={(e) => e.preventDefault()}>
          Privacy
        </a>
      </div>
    </div>
  );
}
