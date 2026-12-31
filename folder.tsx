import React, {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useId,
} from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft02Icon,
  Edit02Icon,
  Link01Icon,
  Delete02Icon,
  Upload04Icon,
  UserGroupIcon,
  MoreHorizontalIcon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";
import catalog from "./catalog.json";

const projects = {
  "Q3 Campaign": [
    ["DOC", "Campaign-Brief", "2 hours ago"],
    ["PDF", "Launch-Plan", "Yesterday"],
    ["XLS", "Media-Budget", "Yesterday"],
    ["DOC", "Ad-Copy", "3 days ago"],
    ["XLS", "Results-Q2", "Last week"],
  ],
  "Brand assets": [
    ["PDF", "Brand-Guidelines", "4 days ago"],
    ["DOC", "Tone-of-Voice", "Last week"],
    ["PDF", "Logo-Usage", "2 weeks ago"],
  ],
  Hiring: [
    ["DOC", "Job-Description", "Today"],
    ["XLS", "Candidates", "Yesterday"],
    ["PDF", "Interview-Guide", "5 days ago"],
    ["DOC", "Offer-Template", "Last month"],
  ],
  Research: [
    ["PDF", "Market-Study", "3 days ago"],
    ["XLS", "Survey-Results", "Last week"],
  ],
};
const fileKinds = { DOC: "Document", PDF: "PDF", XLS: "Spreadsheet" };
const options = ["Rename", "Copy link", "Delete folder"];
function Glyph({ icon, size = 14 }) {
  return (
    <HugeiconsIcon
      aria-hidden="true"
      icon={icon}
      size={size}
      strokeWidth={1.6}
    />
  );
}
function FileTile({ file: [type, name, time] }) {
  const sheet = type === "XLS";
  return (
    <button
      type="button"
      className="pfTile"
      data-uploaded={time === "Just now"}
      title={name}
    >
      <span className={"pfPreview pf" + type} aria-hidden="true">
        <span className="pfSheet">
          <svg
            viewBox={"0 0 52 " + (sheet ? 62 : type === "PDF" ? 72 : 69)}
            preserveAspectRatio="none"
          >
            <path
              d={
                "M4 .5H42L51.5 10V" +
                (sheet ? 58 : type === "PDF" ? 68 : 65) +
                "q0 3.5-4 3.5H4q-3.5 0-3.5-3.5V4Q.5 .5 4 .5Z"
              }
              fill="#fff"
              stroke="#ddd"
            />
            {type === "PDF" ? (
              <>
                <rect
                  x="10"
                  y="11"
                  rx="2"
                  width="31"
                  height="14"
                  fill="#f3f3f3"
                />
                {[34, 41, 48, 55].map((y) => (
                  <path
                    key={y}
                    d={"M10 " + y + "h31"}
                    stroke="#ededed"
                    strokeWidth="2"
                  />
                ))}
              </>
            ) : (
              Array.from({ length: sheet ? 5 : 6 }, (_, j) => (
                <path
                  key={j}
                  d={"M10 " + (11 + j * 7) + "h31"}
                  stroke={j === 0 && sheet ? "#ddd" : "#ececec"}
                  strokeDasharray={sheet ? "8 3" : "32"}
                  strokeWidth="2"
                />
              ))
            )}
          </svg>
          <span className="pfBadge">{type}</span>
        </span>
      </span>
      <span className="pfTitle">{name}</span>
      <span className="pfMeta">
        {fileKinds[type]} · {time}
      </span>
    </button>
  );
}
function FolderActions({ folder, announce, addFiles, showFiles }) {
  const [initial, setInitial] = useState<number | null>(null);
  const [active, setActive] = useState(0);
  const trigger = useRef<HTMLButtonElement>(null),
    menu = useRef<HTMLDivElement>(null),
    input = useRef<HTMLInputElement>(null);
  const id = useId();
  const typed = useRef({ time: 0, value: "" });
  function focusAt(index) {
    menu.current
      ?.querySelectorAll("button")
      [(index + options.length) % options.length]?.focus({
        preventScroll: true,
      });
  }
  function close(restore = true) {
    setInitial(null);
    if (restore) trigger.current?.focus({ preventScroll: true });
  }
  useLayoutEffect(() => {
    if (initial === null) return;
    const anchor = trigger.current,
      popup = menu.current;
    function align() {
      const canvas = anchor.closest(".xdesktop");
      const scale = canvas.getBoundingClientRect().width / canvas.offsetWidth;
      popup.style.setProperty("--popup-scale", String(1 / scale));
      popup.style.setProperty("--popup-top", 6 / scale + "px");
    }
    align();
    const observer = new ResizeObserver(align);
    observer.observe(anchor.closest(".xu").parentElement);
    window.addEventListener("resize", align);
    const away = (e) => {
      if (!anchor.contains(e.target) && !popup.contains(e.target)) close(false);
    };
    document.addEventListener("pointerdown", away, true);
    document.addEventListener("focusin", away, true);
    typed.current = { time: 0, value: "" };
    focusAt(initial);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", align);
      document.removeEventListener("pointerdown", away, true);
      document.removeEventListener("focusin", away, true);
    };
  }, [initial]);
  async function share() {
    const link = new URL(catalog[243].doc);
    if (folder !== "Q3 Campaign" || history.state?.folder === folder)
      link.searchParams.set("folder", folder);
    try {
      await navigator.clipboard.writeText(link.href);
      announce("Link copied");
    } catch {
      announce("Could not copy link");
    }
  }
  function choose(index) {
    close(false);
    if (index === 2) return showFiles();
    if (index === 1) share();
    else announce(options[index] + " is coming soon");
    requestAnimationFrame(() => {
      if (document.activeElement === document.body)
        trigger.current?.focus({ preventScroll: true });
    });
  }
  function keyDown(e) {
    const index = Array.from(menu.current.querySelectorAll("button")).indexOf(
      e.target,
    );
    if (e.key === "Tab") {
      trigger.current.focus({ preventScroll: true });
      close(false);
      return;
    }
    if (e.key === "Enter" || e.key === " ") choose(index);
    else if (e.key === "Escape") close();
    else if (e.key === "Home") focusAt(0);
    else if (e.key === "End") focusAt(-1);
    else if (e.key === "ArrowUp" || e.key === "ArrowDown")
      focusAt(index + (e.key === "ArrowUp" ? -1 : 1));
    else if (
      e.key.length === 1 &&
      e.key !== " " &&
      !e.metaKey &&
      !e.ctrlKey &&
      !e.altKey
    ) {
      const time = performance.now();
      const value =
        (time - typed.current.time < 600 ? typed.current.value : "") +
        e.key.toLowerCase();
      typed.current = { time, value };
      const target = options.findIndex((s) =>
        s.toLowerCase().startsWith(value),
      );
      if (target >= 0) focusAt(target);
    } else return;
    e.stopPropagation();
    e.preventDefault();
  }
  return (
    <>
      <div className="pfMore">
        <button
          className="pfTrigger"
          ref={trigger}
          aria-label="More"
          aria-haspopup="menu"
          onClick={() => (initial === null ? setInitial(0) : close())}
          onKeyDown={(e) => {
            if (e.key === "ArrowUp" || e.key === "ArrowDown") {
              e.preventDefault();
              setInitial(e.key === "ArrowUp" ? 2 : 0);
            }
          }}
          id={id}
        >
          <Glyph icon={MoreHorizontalIcon} />
        </button>
        {initial !== null && (
          <div className="pfMenuSurface" ref={menu}>
            <div role="menu" aria-labelledby={id} onKeyDown={keyDown}>
              <span
                aria-hidden="true"
                className="pfHighlight"
                style={{ transform: "translateY(" + active * 33 + "px)" }}
              />
              {options.map((name, j) => (
                <button
                  key={name}
                  role="menuitem"
                  tabIndex={-1}
                  onFocus={() => setActive(j)}
                  onMouseEnter={(e) =>
                    e.currentTarget.focus({ preventScroll: true })
                  }
                  onClick={() => choose(j)}
                >
                  <Glyph
                    icon={[Edit02Icon, Link01Icon, Delete02Icon][j]}
                    size={15}
                  />
                  <span title={name}>{name}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      <button className="pfShare" onClick={share}>
        <Glyph icon={UserGroupIcon} />
        Share
      </button>
      <button className="pfUpload" onClick={() => input.current?.click()}>
        <Glyph icon={Upload04Icon} />
        Upload files
      </button>
      <input
        ref={input}
        type="file"
        hidden
        multiple
        onChange={(e) => {
          const files = Array.from(e.currentTarget.files || []);
          if (!files.length) return;
          addFiles(
            files.map((f) => [
              f.name.match(/\.pdf$/i)
                ? "PDF"
                : f.name.match(/\.(csv|xlsx?)$/i)
                  ? "XLS"
                  : "DOC",
              f.name.replace(/\.[^.]+$/, ""),
              "Just now",
            ]),
          );
          e.currentTarget.value = "";
          announce(
            files.length +
              (files.length === 1 ? " file uploaded" : " files uploaded"),
          );
        }}
      />
    </>
  );
}
function FolderContents({ folder }) {
  const [added, add] = useState([]),
    [notice, setNotice] = useState(null);
  useEffect(() => {
    if (!notice) return;
    const handle = setTimeout(() => setNotice(null), 2200);
    return () => clearTimeout(handle);
  }, [notice]);
  function files() {
    window.dispatchEvent(new CustomEvent("gallery:navigate", { detail: 242 }));
  }
  return (
    <main className="pfMain">
      <nav aria-label="Breadcrumb">
        <button onClick={files}>Files</button> / <span>{folder}</span>
      </nav>
      <div className="pfBody">
        <button className="pfParent" onClick={files}>
          <Glyph icon={ArrowLeft02Icon} />
          Files
        </button>
        <div className="pfToolbar">
          <svg className="pfFolder" aria-hidden="true" viewBox="0 0 24 24">
            <path fill="#02a8ff" d="M3 2h6l3 4h7q3 0 3 3v8H2V5q0-3 1-3Z" />
            <path
              fill="#48c9ff"
              d="M2 9h20q2 0 1 3l-2 8q-.4 2-3 2H5q-2 0-3-3l-2-7q-.5-3 2-3Z"
            />
          </svg>
          <h1>{folder}</h1>
          <FolderActions
            showFiles={files}
            folder={folder}
            announce={(text) => setNotice({ text, key: performance.now() })}
            addFiles={(items) => add((old) => [...items, ...old])}
          />
        </div>
        <div className="pfGrid">
          {[...added, ...projects[folder]].map((f, i) => (
            <FileTile
              file={f}
              key={i < added.length ? "upload-" + (added.length - i) : f[1]}
            />
          ))}
        </div>
      </div>
      {notice && (
        <div role="status" className="pfNotice" key={notice.key}>
          <Glyph icon={Tick02Icon} size={12.65} />
          {notice.text}
        </div>
      )}
    </main>
  );
}
function currentProject() {
  return location.hash === "#folder" &&
    Object.hasOwn(projects, history.state?.folder)
    ? history.state.folder
    : "Q3 Campaign";
}
export function ProjectFolder({ rail }) {
  const [folder, setFolder] = useState(currentProject);
  useEffect(() => {
    const sync = () => setFolder(currentProject());
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  function select(name) {
    if (folder === name) return;
    if (location.hash === "#folder")
      history.pushState({ ...history.state, folder: name }, "", "#folder");
    setFolder(name);
  }
  return (
    <>
      {rail(folder, select)}
      <FolderContents key={folder} folder={folder} />
    </>
  );
}
