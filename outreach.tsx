import React, { useEffect, useRef, useState } from "react";
const contacts = [
  ["Lena Hoffmann", "lena@relaylabs.io", 133.09],
  ["Noah Bennett", "noah.bennett@northwind.io", 122.73],
  ["Mara Lindqvist", "mara@fjord.ai", 129.75],
  ["Sofia Marino", "sofia@northwind.io"],
  ["Theo Laurent", "theo.laurent@fjord.ai"],
  ["Jonas Weber", "jonas@kiteworks.dev", 119.72],
  ["Priya Raman", "priya.raman@lumen.so"],
  ["Elias Brandt", "elias@harborlabs.com"],
];
const models = ["Opus 5.5", "Sonnet 5.5", "Haiku 5.5"];
const title = "Quick intro – 15 minutes next week?";
const lines = [
  "Dear ",
  "prospect first name",
  ",\n\nI noticed ",
  "prospect company name",
  " just launched its agent platform.\nWorth a quick chat? Pick a time here ",
  "Lena – Call Intro",
  "\n\nBest regards,\nLena",
];
function Template({ n }) {
  return lines.map((text, i) => {
    const value = text.slice(0, Math.max(0, n));
    n -= text.length;
    if (!value) return null;
    return i % 2 ? (
      <span key={i} contentEditable={false} className={"otVar otV" + i}>
        {i === 5 ? value : "{" + value + "}"}
      </span>
    ) : (
      value
    );
  });
}
export function Outreach({ Face }) {
  const [progress, P] = useState(0),
    [to, T] = useState([1, 2]),
    [modal, M] = useState(null),
    [model, S] = useState(0),
    [pos, I] = useState(0),
    [query, Q] = useState(""),
    [sent, D] = useState(false),
    [subject, U] = useState(title),
    [clear, C] = useState(false),
    [empty, E] = useState(false),
    [files, F] = useState([]),
    [touched, H] = useState(false),
    [copied, Y] = useState(false);
  const wrap = useRef(null),
    trigger = useRef(null),
    menu = useRef(null),
    add = useRef(null),
    file = useRef(null),
    message = useRef(null);
  const writing = progress < 6100,
    people = contacts
      .map((_, i) => i)
      .filter(
        (i) =>
          i > 0 &&
          !to.includes(i) &&
          contacts[i]
            .slice(0, 2)
            .join(" ")
            .toLowerCase()
            .includes(query.toLowerCase()),
      );
  useEffect(() => {
    if (!writing) return;
    const start = performance.now(),
      timer = setInterval(() => P(Math.floor(performance.now() - start)), 30);
    return () => clearInterval(timer);
  }, [writing]);
  useEffect(() => {
    if (touched || writing || modal !== null) return;
    const t = setTimeout(reset, 4800);
    return () => clearTimeout(t);
  }, [writing, touched, modal]);
  useEffect(() => {
    if (modal === "model") menu.current?.children[pos]?.focus();
  }, [modal, pos]);
  useEffect(() => {
    if (modal === null) return;
    function close(e) {
      if (!wrap.current?.contains(e.target)) M(null);
    }
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [modal]);
  function reset() {
    D(false);
    U(title);
    C(false);
    E(false);
    P(0);
  }
  function dismiss() {
    M(null);
    Q("");
    Y(false);
    requestAnimationFrame(() => trigger.current?.focus());
  }
  function pop(e, id) {
    trigger.current = e.currentTarget;
    I(id === "model" ? model : 0);
    M(modal === id ? null : id);
    Q("");
    Y(false);
  }
  function choose(i) {
    if (i === undefined) return;
    T([...to, i]);
    Q("");
    I(0);
  }
  function person(i) {
    const [name, email, width] = contacts[i];
    return (
      <div key={i} className="otChip">
        <button
          aria-label={name}
          aria-expanded={modal === i}
          onClick={(e) => pop(e, i)}
          style={{ width }}
        >
          <span aria-hidden className="otAvatar">
            <Face n={i} z={18} />
          </span>
          {name}
        </button>
        {i !== 0 && (
          <button
            className="otRemove"
            aria-label={"Remove " + name}
            onClick={() => {
              T(to.filter((v) => i !== v));
              M(null);
              add.current.focus();
            }}
          >
            ×
          </button>
        )}
        {modal === i && (
          <div className="otPopup otPerson">
            <Face n={i} z={32} />
            <div>
              {name}
              <div>
                {email}{" "}
                <button
                  aria-label="Copy email"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(email);
                      Y(true);
                    } catch {
                      Y(false);
                    }
                  }}
                >
                  {copied ? "✓" : "⧉"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }
  function key(e) {
    if (e.key === "Escape") {
      e.stopPropagation();
      e.preventDefault();
      if (modal !== null) dismiss();
      return;
    }
    if (modal === "people" || modal === "model") {
      const n = modal === "people" ? people.length : 3;
      if (
        e.key === "Enter" &&
        modal === "people" &&
        e.target.tagName === "INPUT"
      ) {
        e.preventDefault();
        choose(people[pos]);
      }
      if (n && ["ArrowUp", "ArrowDown"].includes(e.key)) {
        e.preventDefault();
        I((pos + (e.key === "ArrowUp" ? -1 : 1) + n) % n);
      }
    }
    if (
      !writing &&
      e.key === "Enter" &&
      (e.ctrlKey || e.metaKey) &&
      !empty &&
      to.length
    )
      D(true);
  }
  return (
    <div
      className="otMail"
      ref={wrap}
      onKeyDown={key}
      onPointerDown={(e) => {
        H(true);
        if (!e.target.closest(".otPopup,.otChip,.otAdd,.otModel")) M(null);
      }}
    >
      <section>
        <div>
          <label>From</label>
          {person(0)}
        </div>
        <div>
          <label>To</label>
          <div role="group" className="otTo">
            {to.map(person)}
            <button
              aria-label="Add"
              className="otAdd"
              ref={add}
              onClick={(e) => pop(e, "people")}
            >
              <i aria-hidden />
              Add
            </button>
          </div>
        </div>
      </section>
      <div className="otSubject">
        <label>Subject</label>
        {writing ? (
          <span>{title.slice(0, Math.floor(progress / 25))}</span>
        ) : (
          <input
            aria-label="Subject"
            value={subject}
            onChange={(e) => {
              U(e.target.value);
              H(true);
              D(false);
            }}
          />
        )}
      </div>
      <div className="otBody">
        {writing ? (
          <div aria-label="Message" role="document">
            <Template n={Math.floor((progress - 840) / 30)} />
            <i />
          </div>
        ) : (
          <div
            key={String(clear)}
            aria-label="Message"
            role="textbox"
            aria-multiline="true"
            ref={message}
            contentEditable
            suppressContentEditableWarning
            onInput={(e) => {
              E(!e.currentTarget.innerText.trim());
              H(true);
              D(false);
            }}
          >
            {!clear && <Template n={999} />}
          </div>
        )}
        {files.map((f, j) => (
          <button key={j} onClick={() => F(files.filter((_, k) => k !== j))}>
            {f} ×
          </button>
        ))}
      </div>
      <footer>
        <input
          type="file"
          hidden
          multiple
          ref={file}
          onChange={(e) =>
            F([...files, ...Array.from(e.target.files, (f) => f.name)])
          }
        />
        <button aria-label="Attach a file" onClick={() => file.current.click()}>
          ⌕
        </button>
        <div role="group" aria-label="AI" className="otAI">
          {writing ? (
            <span
              role="status"
              aria-label="Writing the intro… – Outreach writer"
            >
              <i />
              Writing the intro…
            </span>
          ) : (
            <button onClick={reset}>
              <i />
              Draft with AI
            </button>
          )}
          <button
            className="otModel"
            aria-expanded={modal === "model"}
            aria-haspopup="menu"
            aria-label={"Model: " + models[model]}
            onClick={(e) => pop(e, "model")}
          >
            ✳ ﹀
          </button>
          {modal === "model" && (
            <div ref={menu} className="otPopup otOptions" role="menu">
              {models.map((s, j) => (
                <button
                  key={s}
                  tabIndex={-1}
                  role="menuitemradio"
                  aria-checked={model === j}
                  onClick={() => {
                    S(j);
                    dismiss();
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>
        <button
          disabled={writing}
          onClick={() => {
            D(false);
            U("");
            C(true);
            E(true);
            F([]);
            if (message.current) message.current.textContent = "";
          }}
        >
          Discard
        </button>
        <button
          aria-label={sent ? "Sent" : "Send"}
          disabled={writing || empty || !to.length || sent}
          onClick={(e) => {
            e.currentTarget.blur();
            D(true);
          }}
        >
          <i />
          {sent ? "Sent" : "Send"}
        </button>
      </footer>
      {modal === "people" && (
        <div className="otPopup otPicker">
          <div>
            <input
              role="combobox"
              aria-label="Email or name"
              aria-controls="otPeople"
              aria-expanded
              autoFocus
              value={query}
              placeholder="Type emails or search"
              onChange={(e) => {
                Q(e.target.value);
                I(0);
              }}
            />
            <button aria-label="Close" onClick={dismiss}>
              ×
            </button>
          </div>
          <div id="otPeople" role="listbox" aria-label="People">
            {people.map((v, j) => (
              <button
                key={v}
                role="option"
                aria-selected={false}
                className={j === pos ? "active" : ""}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => choose(v)}
              >
                <Face n={v} z={24} />
                <div>
                  {contacts[v][0]}
                  <small>{contacts[v][1]}</small>
                </div>
              </button>
            ))}
            {!people.length && "No matches"}
          </div>
          <div>
            {to.length} recipients<button onClick={dismiss}>Done</button>
          </div>
        </div>
      )}
    </div>
  );
}
