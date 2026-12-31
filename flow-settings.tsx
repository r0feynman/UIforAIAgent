import React, { useState, useRef, useEffect, useLayoutEffect } from "react";
const original = [
  "New signup",
  "Document upload",
  "AI Agent",
  "HTTP request",
  "Branch",
  "Notification",
  "Database",
];
const source = ["Sign-up form", "Upload form", "Shared folder", "Email inbox"];
const models = ["Auto", "Fast", "Reasoning"],
  hints = [
    "Picks the best model for each step",
    "Short answers, lowest cost",
    "Thinks longer on hard calls",
  ];
const fields = [
  ".pdf",
  ".doc",
  ".docx",
  ".txt",
  ".rtf",
  ".odt",
  ".csv",
  ".xls",
  ".xlsx",
  ".png",
  ".jpg",
  ".svg",
  ".json",
  ".xml",
  ".zip",
  ".eml",
];
const generic = {
  Schedule: ["Schedule", "Every Monday"],
  Webhook: ["Path", "/events"],
  Calculation: ["Expression", "{{value}} * 2"],
  "File parser": ["File", "{{file}}"],
  Validation: ["Required field", "email"],
  Loop: ["Items", "{{items}}"],
  Merge: ["Mode", "All inputs"],
  Wait: ["Duration", "5 minutes"],
  "Send email": ["Recipient", "{{user.email}}"],
  "Webhook call": ["URL", "https://…"],
  End: ["Result", "{{result}}"],
};
const kind = (n) => original[n.orig] || n.type;
export const group = (n) => {
  const type = kind(n);
  return ["New signup", "Document upload", "Schedule", "Webhook"].includes(type)
    ? "Trigger"
    : type === "AI Agent"
      ? "Agent"
      : ["HTTP request", "File parser", "Calculation", "Validation"].includes(
            type,
          )
        ? "Tool"
        : ["Branch", "Loop", "Merge", "Wait"].includes(type)
          ? "Logic"
          : "Action";
};
export const config = (n) => ({
  source: n.orig === 0 ? 0 : -1,
  model: 0,
  method: 0,
  tools: n.orig === 2 ? ["CRM lookup", "Web search"] : [],
  fields: [".pdf", ".docx"],
  specific: true,
  active: true,
  table: -1,
  operation: 0,
  conditions: [["customer.plan", 0, "Pro"]],
  channel: "#sales",
  message: "New Pro signup: {{user.name}} from {{company.name}}",
  url: "https://api.clearbit.com/v2/companies/find?domain={{user.domain}}",
  instructions:
    "Read the signup and the company domain. Decide the segment – Startup, Mid-market or Enterprise – and say why in one line.",
  ...n.config,
});
const methods = ["GET", "POST", "PUT", "DELETE"];
export function badge(n, base) {
  const c = config(n),
    k = kind(n);
  if (k === "AI Agent") return c.tools.length + " tools";
  if (k === "HTTP request") return methods[c.method];
  if (group(n) === "Trigger")
    return c.source === -1 ? "Not configured" : c.active ? "Ready" : "Paused";
  return base;
}
function Picker({
  label,
  options,
  value,
  choose,
  notes = [],
  connect = false,
}) {
  const [pos, cursor] = useState(-1),
    ref = useRef(null),
    menu = useRef(null);
  const open = pos >= 0;
  function close() {
    cursor(-1);
    ref.current?.focus();
  }
  function toggle() {
    cursor(open ? -1 : Math.max(0, value));
  }
  function select(i) {
    close();
    choose(i);
  }
  useLayoutEffect(() => {
    if (open && connect)
      menu.current?.children[pos]?.focus({ preventScroll: true });
  }, [pos]);
  useEffect(() => {
    if (!open) return;
    const outside = (e) => {
      if (!ref.current?.parentElement.contains(e.target)) cursor(-1);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  return (
    <div
      className={"fsPicker" + (connect ? " fsConnect" : "")}
      onKeyDown={(e) => {
        if (e.key === "Escape" && !open) return;
        e.stopPropagation();
        if (e.key === "Escape" && open) {
          e.preventDefault();
          close();
          return;
        }
        if (e.key === "Tab") {
          cursor(-1);
          return;
        }
        if (!open && e.key.startsWith("Arrow")) {
          e.preventDefault();
          toggle();
          return;
        }
        if (!open) return;
        const n = options.length;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          if (n) select(pos);
          return;
        }
        const i = {
          ArrowDown: (pos + 1) % n,
          ArrowUp: (pos + n - 1) % n,
          Home: 0,
          End: n - 1,
        }[e.key];
        if (i != null && n) {
          e.preventDefault();
          cursor(i);
        }
      }}
    >
      <button
        ref={ref}
        aria-label={label}
        role={connect ? undefined : "combobox"}
        aria-haspopup={connect ? "menu" : "listbox"}
        aria-expanded={open}
        onClick={toggle}
      >
        {connect && <i aria-hidden>⚭  </i>}
        <span>{connect ? "Connect to…" : options[value] || "Choose…"}</span>
        {!connect && "⌄"}
      </button>
      {open && (
        <div ref={menu} role={connect ? "menu" : "listbox"}>
          {options.map((s, i) => (
            <button
              key={i}
              role={connect ? "menuitem" : "option"}
              tabIndex={-1}
              aria-label={s + (notes[i] ? " " + notes[i] : "")}
              aria-selected={connect ? undefined : value === i}
              className={pos === i ? "active" : ""}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => select(i)}
            >
              {s}
              {notes[i] && <small>{notes[i]}</small>}
            </button>
          ))}
          {!options.length && "No available nodes"}
        </div>
      )}
    </div>
  );
}
export function FlowSettings({ nodes, index, change, close, remove }) {
  const node = nodes[index],
    k = kind(node),
    c = config(node);
  const update = (obj) =>
    change(
      nodes.map((n) => (n === node ? { ...n, config: { ...c, ...obj } } : n)),
    );
  function toggle(prop, value) {
    update({
      [prop]: c[prop].includes(value)
        ? c[prop].filter((t) => t !== value)
        : [...c[prop], value],
    });
  }
  const pick = (prop, label, options, notes = []) => (
    <Picker
      {...{ label, options, notes }}
      value={c[prop]}
      choose={(i) => update({ [prop]: i })}
    />
  );
  const input = (prop, placeholder, large = false) => {
    const props = {
      placeholder,
      value: c[prop],
      onChange: (e) => update({ [prop]: e.target.value }),
    };
    return large ? (
      <textarea {...props} />
    ) : (
      <label>
        <input {...props} />
      </label>
    );
  };
  function edit(j, col, newValue) {
    update({
      conditions: c.conditions.map((row, i) =>
        j === i ? row.map((a, b) => (col === b ? newValue : a)) : row,
      ),
    });
  }
  const linked = nodes.filter((n) => n.from === node.uid);
  function connections(side) {
    const existing = linked.filter((n) => n.outlet === side);
    const options = nodes.filter(
      (n) => n !== node && group(n) !== "Trigger" && !existing.includes(n),
    );
    return (
      <div key={side} className="fsLinks">
        {side && <p>{side}</p>}
        {existing.map((n) => (
          <div className="fsTarget" key={n.uid}>
            {n.name}
            <button
              aria-label={"Disconnect " + n.name}
              onClick={() =>
                change(
                  nodes.map((x) =>
                    x === n ? { ...x, from: null, outlet: "" } : x,
                  ),
                )
              }
            >
              ×
            </button>
          </div>
        ))}
        <Picker
          label="Connect to…"
          options={options.map((n) => n.name)}
          notes={options.map(group)}
          value={-1}
          connect
          choose={(i) =>
            change(
              nodes.map((n) =>
                n === options[i] ? { ...n, from: node.uid, outlet: side } : n,
              ),
            )
          }
        />
      </div>
    );
  }
  const example = [
    {
      user: {
        id: "usr_8f2k41",
        name: "Ada Brooks",
        email: "ada@brightline.io",
        domain: "brightline.io",
      },
    },
    { file: { name: "contract.pdf", extension: ".pdf", size: 184320 } },
    { segment: "Mid-market", confidence: 0.92 },
    { status: 200, company: { name: "Brightline", employees: 140 } },
    { matched: "yes" },
    { delivered: true },
    { record_id: "cus_31a9" },
  ];
  return (
    <div
      className="nodePop fsPanel"
      role="region"
      onKeyDown={(e) => {
        if (e.key !== "Escape") e.stopPropagation();
      }}
    >
      <header>
        <i aria-hidden>⚿</i>
        <div>
          {node.name}
          <small>
            {group(node)} · {k}
          </small>
        </div>
        <button aria-label={"Remove " + node.name} onClick={remove}>
          ♧
        </button>
        <button aria-label="Close settings" onClick={close}>
          ×
        </button>
      </header>
      <div className="fsInner">
        {group(node) === "Trigger" ? (
          <>
            {c.source < 0 && (
              <p className="fsWarning">
                Choose where events come from – until then, runs skip this
                trigger.
              </p>
            )}
            <p>Trigger source</p>
            {pick("source", "Trigger source", source)}
            {k === "Document upload" && (
              <>
                <p>File extensions</p>
                <div role="radiogroup">
                  {["All file types", "Specific file types"].map((s, i) => (
                    <button
                      role="radio"
                      aria-label={s}
                      aria-checked={!!i === c.specific}
                      key={s}
                      onClick={() => update({ specific: !!i })}
                      onKeyDown={(e) => {
                        if (e.key.startsWith("Arrow")) {
                          e.preventDefault();
                          update({ specific: !i });
                          e.currentTarget.parentElement.children[1 - i].focus();
                        }
                      }}
                    >
                      {!!i === c.specific ? "◉" : "○"}  {s}
                    </button>
                  ))}
                </div>
                {c.specific && (
                  <div className="fsTags">
                    {fields.map((f) => (
                      <button
                        key={f}
                        aria-label={
                          f + (c.fields.includes(f) ? ", picked" : "")
                        }
                        aria-pressed={c.fields.includes(f)}
                        onClick={() => toggle("fields", f)}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
            <h5>OPTIONS</h5>
            <label className="fsToggle">
              <input
                role="switch"
                type="checkbox"
                checked={c.active}
                onChange={() => update({ active: !c.active })}
              />
              Trigger active
            </label>
          </>
        ) : k === "AI Agent" ? (
          <>
            <p>Model</p>
            {pick("model", "Model", models, hints)}
            <p>Instructions</p>
            {input(
              "instructions",
              "What should the agent do with the run's data?",
              true,
            )}
            <p>Tools</p>
            <div className="fsTags">
              {["CRM lookup", "Web search", "Send email", "Calculator"].map(
                (s) => (
                  <button
                    key={s}
                    aria-pressed={c.tools.includes(s)}
                    onClick={() => toggle("tools", s)}
                  >
                    {s}
                  </button>
                ),
              )}
            </div>
          </>
        ) : k === "HTTP request" ? (
          <div className="fsHttp">
            <div>
              <p>Method</p>
              {pick("method", "Method", methods)}
            </div>
            <div>
              <p>URL</p>
              {input("url", "https://…")}
            </div>
          </div>
        ) : k === "Branch" ? (
          <>
            <p>Go to Yes when</p>
            {c.conditions.map(([field, op, value], j) => (
              <div className="fsCondition" key={j}>
                <label>
                  <input
                    aria-label={"Condition " + (j + 1) + " field"}
                    value={field}
                    onChange={(e) => edit(j, 0, e.target.value)}
                  />
                </label>
                <Picker
                  label={"Condition " + (j + 1) + " operator"}
                  options={["equals", "is not", "contains"]}
                  value={op}
                  choose={(i) => edit(j, 1, i)}
                />
                <label>
                  <input
                    aria-label={"Condition " + (j + 1) + " value"}
                    value={value}
                    placeholder="Value"
                    onChange={(e) => edit(j, 2, e.target.value)}
                  />
                </label>
                <button
                  aria-label={"Remove condition " + (j + 1)}
                  disabled={c.conditions.length === 1}
                  onClick={() =>
                    update({
                      conditions: c.conditions.filter((_, i) => i !== j),
                    })
                  }
                >
                  ×
                </button>
              </div>
            ))}
            <button
              aria-label="Add condition"
              className="fsAdd"
              onClick={() =>
                update({ conditions: [...c.conditions, ["", 0, ""]] })
              }
            >
              ＋  Add condition
            </button>
          </>
        ) : k === "Notification" ? (
          <>
            <p>Channel</p>
            {input("channel", "#channel")}
            <p>Message</p>
            {input("message", "Use {{fields}} from the run", true)}
          </>
        ) : k === "Database" ? (
          <>
            <p>Table</p>
            {pick("table", "Table", ["Customers", "Companies", "Signups"])}
            <p>Operation</p>
            {pick("operation", "Operation", [
              "Insert",
              "Update",
              "Upsert",
              "Delete",
            ])}
          </>
        ) : (
          generic[k] && (
            <>
              <p>{generic[k][0]}</p>
              {input("custom", generic[k][1])}
            </>
          )
        )}
        <p>Display name</p>
        <label>
          <input
            placeholder={k}
            value={node.name}
            onChange={(e) =>
              change(
                nodes.map((n) =>
                  n === node ? { ...n, name: e.target.value } : n,
                ),
              )
            }
          />
        </label>
        <h5>CONNECTIONS</h5>
        {(k === "Branch" ? ["Yes", "No"] : [""]).map(connections)}
        <p>
          Output schema <span>Example data</span>
        </p>
        <pre>
          {JSON.stringify(
            {
              [node.name.toLowerCase().replaceAll(" ", "_")]: {
                type:
                  [
                    "signup",
                    "document_upload",
                    "agent",
                    "http",
                    "branch",
                    "notify",
                    "database",
                  ][node.orig] || k,
                executed_at: "2026-11-05T09:41:12.084Z",
                node_id: "n" + (node.uid + 1) + "-4f7a-97d3-7fd05d7ea6b6",
                ...example[node.orig],
              },
            },
            null,
            2,
          )}
        </pre>
      </div>
    </div>
  );
}
