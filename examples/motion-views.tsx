import React, { useState, useEffect, useRef } from "react";

// Background, secondary hue, midtone and crest for the three moving washes.
const palettes = {
  190: [
    [255, 248, 240],
    [255, 200, 140],
    [255, 222, 187],
    [239, 132, 82],
  ],
  194: [
    [248, 247, 255],
    [247, 208, 236],
    [222, 218, 254],
    [152, 132, 236],
  ],
  195: [
    [244, 249, 249],
    [187, 217, 247],
    [223, 243, 241],
    [91, 182, 186],
  ],
};
function Wash({ id }) {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current,
      ctx = c.getContext("2d"),
      w = c.width,
      h = c.height,
      frame = ctx.createImageData(w, h),
      [bg, accent, middle, ink] = palettes[id];
    let raf,
      last = -1,
      epoch = performance.now();
    const draw = (time) => {
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
        raf = requestAnimationFrame(draw);
      if (time - last < 30 && last !== -1) return;
      last = time;
      const t =
        (time - epoch) / 2200 + (id === 190 ? 1.5 : id === 194 ? 5.7 : 8.4);
      for (let j = 0; j < h; j++) {
        const y = j / h,
          a = Math.min(1, Math.max(0, (y - 0.21) * 2.26)),
          alpha = a * a * (3 - 2 * a);
        for (let i = 0; i < w; i++) {
          const x = i / w;
          const p =
            x +
            0.067 * Math.sin(6 * y + t) +
            0.042 * Math.sin(8 * y + 7 * x - 1.4 * t);
          const q =
            y +
            0.13 * Math.cos(7 * x + 0.6 * t) +
            0.085 * Math.cos(12 * p - 3 * y - 0.94 * t);
          const z =
            0.57 * Math.sin(11 * p + 3 * q - 0.85 * t) +
            0.31 * Math.cos(10 * q - 5 * p - t) +
            0.29 * Math.sin(18 * p + 6 * q + 0.53 * t);
          const peak = Math.min(1, Math.max(0, (z - 0.08) * 1.21)),
            mix = Math.max(0, Math.min(1, 1.3 * (z + 0.24)));
          const side =
            Math.max(0, Math.sin(9 * p - 2 * q - t * 0.8)) *
            Math.max(0, Math.min(1, (q - 0.34) * 1.6));
          for (let ch = 0; ch < 3; ch++) {
            const floor = bg[ch] * (1 - side) + accent[ch] * side;
            const color = middle[ch] * (1 - peak) + ink[ch] * peak;
            frame.data[(j * w + i) * 4 + ch] =
              bg[ch] +
              alpha * ((floor - bg[ch]) * (1 - mix) + (color - bg[ch]) * mix);
          }
          frame.data[(j * w + i) * 4 + 3] = 255;
        }
      }
      ctx.putImageData(frame, 0, 0);
    };
    draw(epoch);
    return () => cancelAnimationFrame(raf);
  }, [id]);
  return (
    <canvas
      aria-hidden="true"
      ref={ref}
      className="mvWash"
      width="172"
      height="100"
    />
  );
}

const slides = [
  ["Shipped", "Dark mode is live for everyone."],
  [
    "Improved",
    "Search now looks through comments and attachments too, and results show up while you type – no more waiting for the full page.",
  ],
  [
    "Fixed",
    "Exports keep their column order, even with hidden fields in between.",
  ],
];
function Release() {
  const [publishing, change] = useState(0),
    [was, previous] = useState(null),
    [current, show] = useState(0),
    [old, exit] = useState(null);
  useEffect(() => {
    if (publishing === 0) return;
    const id = setTimeout(
      () => {
        previous(publishing);
        change((publishing + 1) % 3);
      },
      publishing === 1 ? 1550 : 2020,
    );
    return () => clearTimeout(id);
  }, [publishing]);
  useEffect(() => {
    if (was === null) return;
    const id = setTimeout(() => previous(null), 400);
    return () => clearTimeout(id);
  }, [was]);
  useEffect(() => {
    if (old === null) return;
    const id = setTimeout(() => exit(null), 420);
    return () => clearTimeout(id);
  }, [old]);
  const slide = (i, out = false) => (
    <div
      className={out ? "mvExit" : "mvSlide"}
      key={i}
      aria-hidden={out || undefined}
    >
      <b>{slides[i][0]}</b>
      <p>{slides[i][1]}</p>
    </div>
  );
  return (
    <section
      className="mvRelease"
      onKeyDown={(e) => {
        if (e.key === "Escape") e.stopPropagation();
      }}
    >
      <div className="mvTitle">
        <div>
          <strong>Release 2.4</strong>
          <small>3 changes · draft</small>
        </div>
        <button
          onClick={() => {
            if (!publishing) {
              previous(0);
              change(1);
            }
          }}
          style={{ width: [67.83, 115.63, 102.91][publishing] }}
        >
          <span key={publishing}>
            {publishing === 1 ? (
              <i />
            ) : publishing === 2 ? (
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                aria-hidden="true"
              >
                <path
                  d="M2 7l3.5 3.5L12 4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
            ) : null}
            {["Publish", "Publishing…", "Published"][publishing]}
          </span>
          {was !== null && (
            <span className="mvExit" aria-hidden="true" key={was}>
              {["Publish", "Publishing…", "Published"][was]}
            </span>
          )}
        </button>
      </div>
      <div
        className="mvText"
        aria-live="polite"
        style={{ height: [72, 111, 91.5][current] }}
        data-slide={current}
      >
        {slide(current)}
        {old !== null && slide(old, true)}
      </div>
      <footer>
        {slides.map((_, i) => (
          <i className={current === i ? "now" : ""} key={i} />
        ))}
        <button
          onClick={() => {
            exit(current);
            show((current + 1) % 3);
          }}
        >
          Next
        </button>
      </footer>
    </section>
  );
}
function Tilt() {
  const card = useRef(null);
  function move(e) {
    const r = e.currentTarget.getBoundingClientRect(),
      x = (e.clientX - r.x) / r.width - 0.5,
      y = (e.clientY - r.y) / r.height - 0.5;
    card.current.style.transform =
      "perspective(890px) translateY(-2px) scale(1.02) rotateX(" +
      -y * 12 +
      "deg) rotateY(" +
      x * 13 +
      "deg)";
    card.current.style.setProperty(
      "--shine",
      (x + 0.5) * 100 + "% " + (y + 0.5) * 100 + "%",
    );
  }
  return (
    <div className="mvTilt">
      <div
        onPointerMove={move}
        onPointerLeave={() => card.current.removeAttribute("style")}
        onPointerCancel={() => card.current.removeAttribute("style")}
      >
        <article ref={card}>
          <svg aria-hidden="true" width="18" height="20" viewBox="0 0 18 20">
            <path
              d="M5 6q4 4 0 8M8 4q5 6 0 12M11 2q6 8 0 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
          affectUI <span>Pro</span>
          <i />
          <div>•••• •••• •••• 4821</div>
          <footer>
            <div>
              <small>MEMBER</small>Alex Morgan
            </div>
            <div>
              <small>SINCE</small>10/26
            </div>
          </footer>
        </article>
      </div>
      <p>Move your pointer over the card</p>
    </div>
  );
}
export function MotionViews({ id }) {
  return (
    <div className={"sc mv" + id}>
      {id === 191 ? (
        <Release />
      ) : id === 196 ? (
        <Tilt />
      ) : id === 192 ? (
        <div className="mvFloor" />
      ) : (
        <Wash id={id} />
      )}
    </div>
  );
}
