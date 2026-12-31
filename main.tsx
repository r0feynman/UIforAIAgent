import previewHeights from "./preview-heights.json";
import { Grade, Review, ReviewFilter, matchesGrade } from "./review";
import { Component, useState, useEffect, useRef, useLayoutEffect } from "react";
import { createRoot } from "react-dom/client";
import { items as free } from "./items";
import { Frame } from "./studio";
import pro from "./catalog.json";
import labels from "./ko.json";
import motionData from "./motion-summary.json";
function MotionDetails({ index }) {
  const data = motionData[index];
  return (
    <>
      <small>{data.note}</small>
      {index === 235 && (
        <a href="app-shell-checks.html" target="_blank" rel="noopener">
          App Shell 검증 기록 ↗
        </a>
      )}
      {__AUDIT__ && index !== 235 && (
        <a
          href={"interactions.html#" + pro[index].key}
          target="_blank"
          rel="noopener"
        >
          상호작용 검사표 ↗
        </a>
      )}
      <details className="timingReport">
        <summary>이전 단일 지점 기록　·　{data.category}</summary>
        <div>
          공식　{data.labels[0]}
          <br />
          로컬　{data.labels[1]}
        </div>
        <table>
          <thead>
            <tr>
              <th>단계</th>
              <th>공식 (ms)</th>
              <th>로컬 (ms)</th>
            </tr>
          </thead>
          <tbody>
            {data.phases.map((pair, j) => (
              <tr key={j}>
                <td>{["호버", "클릭", "이탈"][j]}</td>
                {pair.map((a, k) => (
                  <td key={k}>{a.join(", ") || "—"}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <small>
          각 화면의 대표 지점 한 곳을 시험했습니다. 숫자는 그 구간에 시작한
          효과의 지속 시간입니다. 자동 재생도 섞일 수 있으며, — 는 감지한 시간이
          없다는 뜻입니다. 서로 다른 지점을 누른 경우와 직접 그린 효과는 비교에
          한계가 있습니다.
        </small>
      </details>
      <small>
        공개 화면을 보고 직접 구현한 예시입니다. 동작과 데이터는 원본과 다를 수
        있습니다.
      </small>
    </>
  );
}
import reviewNotes from "./review-notes.json";
const custom = pro.map((item, index) => ({
  ...item,
  index,
  desc: labels[index],
  variants: Array(item.dual ? 2 : 1),
}));
const features = [
  "agent-team",
  "agent-tree",
  "glow-keyboard",
  "agent-hq",
  "iris-gradient",
  "agent-inbox",
  "layer-stack",
  "chat-composer",
  "glow-cloud",
  "agent-overview",
  "agent-handoff",
  "context-map",
  "tilt-card",
  "agent-mode",
  "model-orbit",
  "workflow-builder",
  "trace-waterfall",
  "glass-folder",
  "pricing-plans",
];
const items = [...free, ...custom].sort(
  (a, b) =>
    (features.includes(a.key) ? features.indexOf(a.key) : 99) -
    (features.includes(b.key) ? features.indexOf(b.key) : 99),
);
import { toast } from "./data";
const cats = {
  all: "전체",
  illustrations: "일러스트",
  components: "컴포넌트",
  screens: "스크린",
  blocks: "블록",
  motion: "모션",
  saved: "저장됨",
};
const repo = "https://github.com/flohoeller/affectui";
const paths = {
  search: "M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0M16 16l6 6",
  moon: "M21 14a9 9 0 0 1-11-11 9.2 9.2 0 1 0 11 11Z",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4",
  save: "M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1Z",
  expand: "M14 4h6v6m0-6-7 7M4 14v6h6m-6 0 7-7",
  refresh: "M3 4v6h6M3 10a9 9 0 1 1 1.4 7",
  back: "m15 5-7 7 7 7",
  next: "m9 5 7 7-7 7",
  close: "m5 5 14 14M19 5 5 19",
  link: "M6 18 18 6M7 6h11v11",
};
function I({ name, on = false }) {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill={on ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d={paths[name]} />
    </svg>
  );
}
function Icon({ name, label, act, on = false }) {
  return (
    <button
      type="button"
      className={"ico" + (on ? " on" : "")}
      title={label}
      aria-label={label}
      onClick={act}
    >
      <I name={name} on={on} />
    </button>
  );
}
class Boundary extends Component {
  state = { error: false };
  static getDerivedStateFromError() {
    return { error: true };
  }
  render() {
    return this.state.error ? (
      <span data-error>예시를 불러오지 못했습니다</span>
    ) : (
      this.props.children
    );
  }
}
function Stage({ item, clean, big = false, rev }) {
  const ref = useRef(null),
    [show, set] = useState(big);
  useEffect(() => {
    if (big || item.index != null) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          set(true);
          obs.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  if (item.index != null)
    return (
      <div className="stage custom" data-demo={item.key} ref={ref}
        style={big && previewHeights[item.key] ? {"--preview-height":previewHeights[item.key]+"px"} : undefined}>
        <Boundary key={rev + ":" + clean}>
          <Frame index={item.index} clean={clean} big={big} />
        </Boundary>
      </div>
    );
  const Demo = item.variants[clean ? 1 : 0] || item.variants[0];
  return (
    <div
      className={"stage " + item.cat + " s-" + item.key}
      data-demo={item.key}
      ref={ref}
      onClickCapture={(e) => {
        if (e.target.closest("a")) {
          e.preventDefault();
          toast("예시 링크입니다");
        }
      }}
      onSubmit={(e) => e.preventDefault()}
    >
      <div className="sample">
        {show && (
          <Boundary key={rev + ":" + clean}>
            <Demo />
          </Boundary>
        )}
      </div>
    </div>
  );
}
function Tile({ item, clean, isSaved, bookmark, open }) {
  const [rev, reset] = useState(0);
  return (
    <section
      className={
        "tile " +
        (item.cat === "blocks" && item.index == null
          ? "wide"
          : item.cat === "screens" || item.cat === "blocks"
            ? "large"
            : "")
      }
    >
      <Stage item={item} clean={clean} rev={rev} />
      <div className="caption">
        <button className="name" onClick={open}>
          <strong>
            {item.title}
            {item.index != null && <Grade index={item.index} />}
          </strong>
          <span>{item.desc}</span>
        </button>
        <Icon name="refresh" label="다시 실행" act={() => reset(rev + 1)} />
        <Icon
          name="save"
          label={isSaved ? "저장 취소" : "저장"}
          act={bookmark}
          on={isSaved}
        />
        <Icon name="expand" label={item.title + " 크게 보기"} act={open} />
      </div>
    </section>
  );
}
function getSaved() {
  try {
    return JSON.parse(localStorage.getItem("affect-showcase-v1") || "[]");
  } catch {
    return [];
  }
}
function App() {
  const [grade, setGrade] = useState("");
  const [scope, filt] = useState("all");
  const pool = items.filter(
    (x) => matchesGrade(x.index,grade) && (scope === "all" || (scope === "pro") === (x.index != null)),
  );
  const [cat, choose] = useState("all"),
    [q, search] = useState(""),
    [dark, theme] = useState(false),
    [clean, style] = useState(true),
    [saved, save] = useState(getSaved),
    [id, select] = useState(location.hash.slice(1)),
    [rev, reset] = useState(0),
    [msg, tell] = useState("");
  const input = useRef(),
    pos = useRef(0),
    anchor = useRef(null);
  const found = pool
    .filter(
      (t) =>
        cat === "all" ||
        (cat === "saved" ? saved.includes(t.key) : cat === t.cat),
    )
    .filter((t) =>
      [
        t.key,
        t.title,
        t.desc,
        cats[t.cat],
        t.section,
        t.index != null ? "Pro 재구현" : "Free 무료",
      ]
        .join(" ")
        .toLowerCase()
        .replaceAll("-", " ")
        .includes(q.trim().toLowerCase().replaceAll("-", " ")),
    );
  const view = items.find((t) => t.key === id);
  const list = found.includes(view) ? found : items;
  const index = list.indexOf(view);
  function go(key) {
    if (!view && key) {
      pos.current = window.scrollY;
      anchor.current = {
        key,
        y:
          document
            .querySelector('[data-demo="' + key + '"]')
            ?.getBoundingClientRect().top || 100,
      };
    }
    history.replaceState(
      null,
      "",
      location.pathname
        ? location.href.split("#")[0] + (key ? "#" + key : "")
        : "#" + key,
    );
    select(key);
  }
  useEffect(() => {
    function navigate(event) {
      const next = pro[event.detail];
      if (next?.cat !== "screens") return;
      history.pushState({ from: location.hash.slice(1) }, "", "#" + next.key);
      select(next.key);
    }
    const sync = () => select(location.hash.slice(1));
    window.addEventListener("gallery:navigate", navigate);
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("gallery:navigate", navigate);
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, []);
  function step(n) {
    go(list[(index + list.length + n) % list.length].key);
  }
  function toggle(key) {
    const next = saved.includes(key)
      ? saved.filter((k) => k !== key)
      : saved.concat(key);
    save(next);
    try {
      localStorage.setItem("affect-showcase-v1", JSON.stringify(next));
    } catch {}
  }
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);
  useLayoutEffect(() => {
    if (view) window.scrollTo(0, 0);
    else {
      const a = anchor.current;
      if (!a) return;
      anchor.current = null;
      const target = document.querySelector('[data-demo="' + a.key + '"]');
      if (target) {
        let fix = () =>
          window.scrollBy(0, target.getBoundingClientRect().top - a.y);
        fix();
        const timer = setTimeout(fix, 180);
        return () => clearTimeout(timer);
      } else window.scrollTo(0, pos.current);
    }
  }, [id]);
  useEffect(() => {
    let timer;
    function notice(e) {
      tell(e.detail);
      clearTimeout(timer);
      timer = setTimeout(() => tell(""), 2000);
    }
    window.addEventListener("sample", notice);
    return () => {
      window.removeEventListener("sample", notice);
      clearTimeout(timer);
    };
  }, []);
  useEffect(() => {
    function key(e) {
      if (
        e.defaultPrevented ||
        (e.target === document.body && e.key === "Escape" && view?.key === "app-shell" &&
          document.querySelector(".detail .wtGrid")) ||
        e.target.closest(
          "input,textarea,select,[contenteditable],[role=dialog]",
        ) ||
        document.querySelector("[role=dialog],dialog[open],[role=menu]")
      )
        return;
      if (
        e.key === "Escape" &&
        view &&
        !document.querySelector('.detail [data-recording="true"]')
      )
        go("");
      if (view && e.target === document.body && e.key === "ArrowRight") step(1);
      if (view && e.target === document.body && e.key === "ArrowLeft") step(-1);
      if (e.key === "/" && !view) {
        e.preventDefault();
        input.current.focus();
      }
    }
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  });
  const modes = (
    <div className="modes">
      {["Clean", "Classic"].map((s, i) => (
        <button key={s} aria-pressed={clean === !i} onClick={() => style(!i)}>
          {s}
        </button>
      ))}
    </div>
  );
  const home = () => {
    filt("all");
    setGrade("");
    choose("all");
    search("");
    pos.current = 0;
    go("");
    window.scrollTo(0, 0);
  };
  return (
    <>
      <header className="top">
        <div className="wrap line">
          <button className="brand" onClick={home}>
            <svg width="31" height="31" viewBox="-16 -16 32 32">
              {Array.from({ length: 10 }, (_, i) => (
                <rect
                  key={i}
                  x="-2.3"
                  y="-15"
                  width="4.6"
                  height="11"
                  rx="2.3"
                  transform={"rotate(" + 36 * i + ")"}
                  fill="currentColor"
                />
              ))}
            </svg>
            affectUI
          </button>
          <span className="sub">UI 갤러리</span>
          <div className="spacer" />
          {!view && (
            <label className="query">
              <I name="search" />
              <input
                ref={input}
                type="search"
                aria-label="검색"
                placeholder="이름 또는 기능 검색"
                value={q}
                onChange={(e) => {
                  search(e.target.value);
                  window.scrollTo(0, 0);
                }}
              />
              <kbd>/</kbd>
            </label>
          )}
          <Icon
            name={dark ? "sun" : "moon"}
            label={dark ? "라이트 모드" : "다크 모드"}
            act={() => theme(!dark)}
          />
          <a className="gh" href={repo} target="_blank" rel="noopener">
            GitHub <I name="link" />
          </a>
        </div>
      </header>
      <main className="wrap">
        {!view ? (
          <>
            <div className="filters">
              <nav>
                {Object.entries(cats).map(([k, v]) => (
                  <button
                    key={k}
                    aria-pressed={cat === k}
                    onClick={() => {
                      choose(k);
                      search("");
                      window.scrollTo(0, 0);
                    }}
                  >
                    {k === "saved" && <I name="save" />}
                    {v}
                    <small>
                      {k === "all"
                        ? pool.length
                        : k === "saved"
                          ? pool.filter((t) => saved.includes(t.key)).length
                          : pool.filter((i) => i.cat === k).length}
                    </small>
                  </button>
                ))}
              </nav>
              <div className="modebar">
                <select
                  aria-label="제공 범위"
                  value={scope}
                  onChange={(e) => {
                    filt(e.target.value);
                    setGrade("");
                    choose("all");
                    search("");
                    window.scrollTo(0, 0);
                  }}
                >
                  <option value="all">전체 341</option>
                  <option value="free">무료 원본 75</option>
                  <option value="pro">Pro 재구현 266</option>
                </select>
                {!["illustrations", "motion", "screens"].includes(cat) && modes}
              </div>
            </div>
            {scope !== "free" && <ReviewFilter category={cat} value={grade} labels={cats} onChange={g=>{setGrade(g); if(g) filt("pro");}}/>}
            <div
              className={
                "gallery " +
                (cat === "screens" || cat === "blocks" ? "double" : "")
              }
            >
              {found.map((t) => (
                <Tile
                  key={t.key}
                  item={t}
                  clean={clean}
                  isSaved={saved.includes(t.key)}
                  bookmark={() => toggle(t.key)}
                  open={() => go(t.key)}
                />
              ))}
            </div>
            {!found.length && (
              <div className="none">
                {cat === "saved" && !q
                  ? "카드의 북마크를 누르면 이곳에 모입니다."
                  : "검색 결과가 없습니다."}
                <button className="sample-btn" onClick={home}>
                  전체 보기
                </button>
              </div>
            )}
          </>
        ) : (
          <>
            <div className="filters detailBar">
              <button className="return" onClick={() => go("")}>
                <I name="back" />
                목록
              </button>
              <div className="spacer" />
              {view.variants.length > 1 && modes}
              <Icon name="back" label="이전 항목" act={() => step(-1)} />
              <span>
                {index + 1} / {list.length}
              </span>
              <Icon name="next" label="다음 항목" act={() => step(1)} />
            </div>
            <section className="detail">
              <div className="caption">
                <div className="name">
                  <strong>
                    {view.title}
                    {view.index != null && <Grade index={view.index} />}
                  </strong>
                  <span>
                    {cats[view.cat]} · {view.desc}
                  </span>
                </div>
                <Icon
                  name="refresh"
                  label="다시 실행"
                  act={() => reset(rev + 1)}
                />
                <Icon
                  name="save"
                  label="저장"
                  on={saved.includes(id)}
                  act={() => toggle(id)}
                />
              </div>
              <Stage key={id} big item={view} rev={rev} clean={clean} />
            </section>
            {view.index != null && <Review index={view.index} />}
            <div className="sources">
              <a href={view.doc} target="_blank" rel="noopener">
                공식 데모 <I name="link" />
              </a>
              {view.index == null ? (
                <a
                  href={
                    repo +
                    "/blob/d822aaa098fdfc8d7406e5a753c3cc5449de6154/" +
                    view.cat +
                    "/" +
                    id +
                    (clean && view.variants.length === 2 ? "-clean" : "") +
                    ".tsx"
                  }
                  target="_blank"
                  rel="noopener"
                >
                  원본 코드 <I name="link" />
                </a>
              ) : (
                <div className="compareMemo">
                  <b>비교한 부분　</b>
                  {reviewNotes[view.index]}
                  <MotionDetails index={view.index} />
                </div>
              )}
            </div>
          </>
        )}
        <footer>
          affectUI 무료 원본 · Florian Höller · MIT　/　Pro 재구현 · 비공식 데모{" "}
          <span>
            샘플 데이터로 실행되며 메일과 인증 요청은 전송되지 않습니다.
          </span>
        </footer>
      </main>
      {msg && (
        <div role="status" className="notice">
          {msg}
        </div>
      )}
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
