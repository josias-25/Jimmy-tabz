"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { Reveal } from "./motion/Reveal";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { EASE } from "@/lib/motion";
import { SERVICES, type ServiceMotif } from "@/lib/site";
import Link from "next/link";

/*
 * Services as a run of records, adapted from the MotionSites "Album Flow"
 * cover flow: the front sleeve faces you, the rest stand turned 72° on a
 * glossy floor with reflections; the front one flips to its "tracklist".
 */

const ANG = 72;
const GAP = 0.62;
const STEP = 0.2;
const DEPTH = 0.42;
const START = 1;
const SHORT = ["Nightclubs", "Weddings", "Graduations", "Birthdays", "Corporate", "Private"];

const easeInOutQuad = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);

/** Brighten a sleeve colour into a glow, as the original does from the art. */
function glowOf(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  const gain = Math.min(2.2, 190 / Math.max(1, ...c));
  return c.map((v) => Math.round(Math.min(255, v * gain))).join(",");
}

function Motif({ kind, tone }: { kind: ServiceMotif; tone: string }) {
  const common = { fill: "none", stroke: tone, strokeWidth: 1.6 } as const;
  switch (kind) {
    case "rings":
      return (
        <g {...common}>
          {[8, 15, 22, 29, 36].map((r) => (
            <circle key={r} cx="66" cy="40" r={r} />
          ))}
        </g>
      );
    case "sun":
      return (
        <g>
          <circle cx="50" cy="44" r="19" fill={tone} />
          <rect x="0" y="60" width="100" height="7" fill={tone} />
          <rect x="0" y="71" width="100" height="2.5" fill={tone} />
        </g>
      );
    case "dots":
      return (
        <g fill={tone}>
          {Array.from({ length: 36 }).map((_, i) => {
            const x = 14 + (i % 6) * 14.5;
            const y = 14 + Math.floor(i / 6) * 10;
            return <circle key={i} cx={x} cy={y} r={1 + ((i * 7) % 5) * 0.8} />;
          })}
        </g>
      );
    case "wave":
      return (
        <g fill={tone}>
          {Array.from({ length: 17 }).map((_, i) => {
            const h = 8 + Math.abs(Math.sin(i * 0.9)) * 34;
            return <rect key={i} x={10 + i * 4.9} y={40 - h / 2} width="2.8" height={h} rx="1.4" />;
          })}
        </g>
      );
    case "stripes":
      return (
        <g stroke={tone} strokeWidth="5">
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={i} x1={-20 + i * 16} y1="0" x2={40 + i * 16} y2="60" />
          ))}
        </g>
      );
    case "orbit":
      return (
        <g {...common}>
          <circle cx="50" cy="38" r="10" fill={tone} />
          <ellipse cx="50" cy="38" rx="34" ry="11" transform="rotate(-18 50 38)" />
          <ellipse cx="50" cy="38" rx="24" ry="30" transform="rotate(28 50 38)" />
        </g>
      );
  }
}

function Sleeve({ i }: { i: number }) {
  const s = SERVICES[i];
  const ink = s.ink === "light" ? "#fff7f0" : "#1d1513";
  const tone = s.ink === "light" ? "rgba(255,255,255,0.16)" : "rgba(60,20,10,0.16)";
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: s.color, color: ink }}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <Motif kind={s.motif} tone={tone} />
      </svg>
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.14),transparent_42%)]" aria-hidden />
      <div className="absolute inset-x-[7%] top-[6.5%] flex justify-between text-[calc(var(--w)*0.045)] font-semibold uppercase tracking-[0.12em]">
        <span>DJ Jimmy Tabz</span>
        <span className="font-mono font-normal opacity-75">Vol. 0{i + 1}</span>
      </div>
      <p className="absolute inset-x-[7%] bottom-[7%] text-[calc(var(--w)*0.095)] font-semibold leading-[1.02] tracking-[-0.02em]">
        {s.title}
      </p>
    </div>
  );
}

export default function Services() {
  const N = SERVICES.length;
  const reduced = usePrefersReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const covers = useRef<(HTMLDivElement | null)[]>([]);
  const reflections = useRef<(HTMLDivElement | null)[]>([]);
  const pos = useRef(START);
  const target = useRef(START);
  const flipK = useRef(0);
  // Mouse lean on the front sleeve: wanted (-1…1) and eased.
  const tilt = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const flippedRef = useRef<number | null>(null);
  const [current, setCurrent] = useState(START);
  const [flipped, setFlipped] = useState<number | null>(null);
  const [W, setW] = useState(300);

  useEffect(() => {
    const size = () => {
      const narrow = window.innerWidth < 768;
      setW(Math.round(Math.min(window.innerHeight * 0.36, window.innerWidth * (narrow ? 0.5 : 0.28), 330)));
    };
    size();
    window.addEventListener("resize", size);
    return () => window.removeEventListener("resize", size);
  }, []);

  const go = useCallback(
    (i: number) => {
      const next = Math.max(0, Math.min(N - 1, i));
      target.current = next;
      flippedRef.current = null;
      setFlipped(null);
      setCurrent(next);
    },
    [N]
  );

  const toggleFlip = useCallback(() => {
    const centre = Math.round(target.current);
    const next = flippedRef.current === centre ? null : centre;
    flippedRef.current = next;
    setFlipped(next);
  }, []);

  // Animation loop: ease the flow towards its target and drive the flip.
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (stage.current) io.observe(stage.current);

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (visible) {
        const t = target.current;
        pos.current = reduced ? t : pos.current + (t - pos.current) * (1 - Math.exp(-dt * 13));
        if (Math.abs(t - pos.current) < 0.0005) pos.current = t;
        const tl = tilt.current;
        const tk = reduced ? 1 : 1 - Math.exp(-dt * 8);
        tl.x += (tl.tx - tl.x) * tk;
        tl.y += (tl.ty - tl.y) * tk;
        const flipTarget = flippedRef.current === null ? 0 : 1;
        flipK.current = reduced
          ? flipTarget
          : flipK.current + Math.sign(flipTarget - flipK.current) * Math.min(Math.abs(flipTarget - flipK.current), dt / 0.62);

        for (let i = 0; i < N; i++) {
          const el = covers.current[i];
          if (!el) continue;
          const d = i - pos.current;
          const a = Math.abs(d);
          const s = Math.sign(d);
          let x: number, rot: number, z: number;
          if (a < 1) {
            x = d * GAP;
            rot = -d * ANG;
            z = -a * DEPTH;
          } else {
            x = s * (GAP + (a - 1) * STEP);
            rot = -s * ANG;
            z = -DEPTH;
          }
          let zIndex = 500 - Math.round(a * 10);
          const isFlip = i === Math.round(target.current) && flipK.current > 0;
          if (isFlip) {
            const k = flipK.current;
            rot += easeInOutQuad(k) * 180;
            z += Math.sin((Math.min(1, k * 1.4) * Math.PI) / 2) * 0.55;
            zIndex = 999;
          }
          // the sleeve nearest the front leans towards the mouse
          const lean = reduced || isFlip ? 0 : Math.max(0, 1 - a);
          const rx = -tl.y * 7 * lean;
          rot += tl.x * 9 * lean;
          el.style.transform = `translate3d(${x * W}px,0,${z * W}px) rotateY(${rot}deg) rotateX(${rx}deg)`;
          el.style.zIndex = String(zIndex);
          el.style.visibility = a > 4 ? "hidden" : "visible";
          const r = reflections.current[i];
          if (r) r.style.opacity = String(0.4 * (isFlip ? 1 - flipK.current : 1));
        }
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [N, W, reduced]);

  // Mouse: the records follow the pointer across the row (no click needed);
  // click flips the one in front. Touch/pen: drag to browse, tap to flip or
  // to bring a side sleeve forward.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    let down: { x: number; p0: number; t: number; idx: number | null; dragging: boolean; v: number; lastX: number } | null = null;

    let snapTimer: ReturnType<typeof setTimeout> | undefined;
    const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
    const hover = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + W * 0.56;
      tilt.current.tx = clamp((e.clientX - cx) / (W * 1.2), -1, 1) * (flippedRef.current === null ? 1 : 0);
      tilt.current.ty = clamp((e.clientY - cy) / (W * 0.8), -1, 1) * (flippedRef.current === null ? 1 : 0);
      if (flippedRef.current !== null) return; // reading the back: hold still
      // Across the middle of the stage, left → right picks first → last.
      const band = Math.min(r.width * 0.7, W * (2 * GAP + 2 * (N - 1) * STEP) + W);
      const u = clamp((e.clientX - (cx - band / 2)) / band, 0, 1);
      target.current = u * (N - 1);
      setCurrent(Math.round(target.current));
      // settle on the nearest sleeve once the mouse rests
      clearTimeout(snapTimer);
      snapTimer = setTimeout(() => {
        if (flippedRef.current === null) target.current = Math.round(target.current);
      }, 160);
    };
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tilt.current.tx = tilt.current.ty = 0;
      clearTimeout(snapTimer);
      target.current = Math.round(target.current);
      if (flippedRef.current !== null) {
        flippedRef.current = null;
        setFlipped(null);
      }
    };

    const onDown = (e: PointerEvent) => {
      if ((e.target as Element).closest("a,button")) return;
      const hit = (e.target as Element).closest<HTMLElement>("[data-cover]");
      down = {
        x: e.clientX,
        p0: pos.current,
        t: performance.now(),
        idx: hit ? Number(hit.dataset.cover) : null,
        dragging: false,
        v: 0,
        lastX: e.clientX,
      };
      el.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return hover(e);
      if (!down) return;
      const dx = e.clientX - down.x;
      if (!down.dragging && Math.abs(dx) > 4 && e.pointerType !== "mouse") {
        down.dragging = true;
        flippedRef.current = null;
        setFlipped(null);
      }
      if (down.dragging) {
        const now = performance.now();
        const dtt = Math.max(1, now - down.t);
        down.v = (-(e.clientX - down.lastX) / (W * STEP * 2.2)) * (1000 / dtt);
        down.t = now;
        down.lastX = e.clientX;
        pos.current = Math.max(-0.4, Math.min(N - 0.6, down.p0 - dx / (W * STEP * 2.2)));
        target.current = pos.current;
      }
    };
    const onUp = (e: PointerEvent) => {
      if (!down) return;
      if (e.pointerType === "mouse") {
        // the record in front is the one the mouse picked: click opens it
        if (!down.dragging) {
          clearTimeout(snapTimer);
          target.current = Math.round(target.current);
          toggleFlip();
        }
        down = null;
        return;
      }
      if (down.dragging) {
        go(Math.round(pos.current + down.v * 0.18));
      } else if (down.idx !== null) {
        if (down.idx === Math.round(target.current)) toggleFlip();
        else go(down.idx);
      }
      down = null;
    };
    // Horizontal swipes on a trackpad browse; vertical scrolling is left alone.
    let acc = 0;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      acc += e.deltaX;
      if (Math.abs(acc) > 60) {
        go(Math.round(target.current) + Math.sign(acc));
        acc = 0;
      }
    };

    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("wheel", onWheel);
      clearTimeout(snapTimer);
    };
  }, [N, W, go, toggleFlip]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") go(current + 1);
    else if (e.key === "ArrowLeft") go(current - 1);
    else if (e.key === "Enter" || e.key === " ") toggleFlip();
    else if (e.key === "Escape" && flipped !== null) toggleFlip();
    else return;
    e.preventDefault();
  };

  const s = SERVICES[current];

  return (
    <section id="services" className="frame relative py-24 sm:py-28">
      {/* glow tinted by the sleeve in front; one layer per sleeve so the
          change cross-fades */}
      {SERVICES.map((sv, i) => (
        <div
          key={sv.title}
          className="pointer-events-none absolute left-1/2 top-[52%] h-[80vmin] w-[120vmin] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-1000"
          style={{
            opacity: i === current ? 1 : 0,
            background: `radial-gradient(closest-side, rgba(${glowOf(sv.color)},.30), rgba(${glowOf(sv.color)},.07) 55%, transparent)`,
          }}
          aria-hidden
        />
      ))}

      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          kicker="Services"
          title="Built for every kind of night"
          intro="Six ways to book DJ Jimmy Tabz. Move across the records to browse, then open the one in front to see what's included."
        />

        <Reveal>
          <div
            ref={stage}
            tabIndex={0}
            onKeyDown={onKey}
            role="region"
            aria-roledescription="carousel"
            aria-label="Services. Use left and right arrows to browse, Enter to flip the front record."
            className="relative mx-auto cursor-pointer select-none rounded-3xl outline-none [touch-action:pan-y] focus-visible:shadow-[0_0_0_1px_rgba(255,180,140,0.45)]"
            style={
              {
                "--w": `${W}px`,
                height: W * 1.72,
                perspective: `${W * 3.4}px`,
                perspectiveOrigin: "50% 42%",
              } as React.CSSProperties
            }
          >
            {SERVICES.map((sv, i) => (
              <div
                key={sv.title}
                ref={(el) => {
                  covers.current[i] = el;
                }}
                data-cover={i}
                className="absolute left-1/2 top-[6%] [transform-style:preserve-3d]"
                style={{ width: W, height: W, marginLeft: -W / 2 }}
              >
                <div className="absolute inset-0 overflow-hidden rounded-[6px] shadow-[0_0_0_1px_rgba(255,255,255,0.06)] [backface-visibility:hidden]">
                  <Sleeve i={i} />
                </div>
                {/* mirror on the glossy floor, fading away from the sleeve */}
                <div
                  ref={(el) => {
                    reflections.current[i] = el;
                  }}
                  className="pointer-events-none absolute inset-x-0 top-full mt-[2px] h-full -scale-y-100 overflow-hidden rounded-[6px] [-webkit-mask-image:linear-gradient(to_top,rgba(0,0,0,.9),transparent_55%)] [mask-image:linear-gradient(to_top,rgba(0,0,0,.9),transparent_55%)]"
                  style={{ opacity: 0.4 }}
                  aria-hidden
                >
                  <Sleeve i={i} />
                </div>
                {/* back of the sleeve: what's included */}
                {flipped === i && (
                  <div
                    className="absolute left-1/2 top-1/2 flex flex-col overflow-hidden rounded-[10px] border border-white/10 bg-[#0d0d0f] shadow-[0_30px_80px_rgba(0,0,0,0.6)] [backface-visibility:hidden]"
                    style={{
                      width: W * 1.5,
                      minHeight: W * 1.04,
                      transform: "translate(-50%,-50%) rotateY(180deg) scale(1.1)",
                    }}
                  >
                    <div className="px-[5%] py-[4%]" style={{ background: `linear-gradient(135deg, ${sv.color}, #0d0d0f 130%)` }}>
                      <p className="text-[calc(var(--w)*0.072)] font-semibold leading-tight text-white">{sv.title}</p>
                      <p className="mt-1 text-[calc(var(--w)*0.045)] text-white/70">{sv.short}</p>
                    </div>
                    <ul className="flex-1">
                      {sv.includes.map((item, j) => (
                        <li
                          key={item}
                          className={`flex items-center justify-between border-b border-white/[0.06] px-[5%] text-[calc(var(--w)*0.047)] ${
                            j === 0 ? "bg-gradient-to-r from-[#ff3850]/25 to-transparent text-white" : "text-white/80"
                          }`}
                          style={{ height: W * 0.105 }}
                        >
                          <span>{item}</span>
                          <span className="font-mono text-white/35">0{j + 1}</span>
                        </li>
                      ))}
                    </ul>
                    <Link href="/booking" className="btn btn-primary btn-sm m-[4%] self-start">
                      Check availability <span className="nudge" aria-hidden>→</span>
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Reveal>

        {/* now showing: like the original's now-playing bar */}
        <div className="mx-auto -mt-[2%] max-w-md text-center" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              <p className="text-lg font-semibold text-white">{s.title}</p>
              <p className="mt-1 text-sm text-white/55">{s.short}</p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-5 flex items-center gap-3 font-mono text-[11px] text-white/45">
            <span>0{current + 1}</span>
            <div className="relative h-[3px] flex-1 rounded-full bg-white/15" aria-hidden>
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-white transition-[width] duration-500 [transition-timing-function:var(--ease-out)]"
                style={{ width: `${((current + 1) / N) * 100}%` }}
              />
              <div
                className="absolute top-1/2 h-[11px] w-[11px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white transition-[left] duration-500 [transition-timing-function:var(--ease-out)]"
                style={{ left: `${((current + 1) / N) * 100}%` }}
              />
            </div>
            <span>0{N}</span>
          </div>
        </div>

        {/* index, in place of the original's A–Z strip */}
        <div className="mx-auto mt-7 flex max-w-3xl flex-wrap items-center justify-center gap-2">
          <button
            onClick={() => go(current - 1)}
            disabled={current === 0}
            aria-label="Previous service"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-[rgba(150,150,150,0.18)] text-white transition-[background-color,transform,opacity] hover:-translate-y-0.5 hover:bg-[rgba(150,150,150,0.32)] active:scale-95 disabled:opacity-30"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          {SHORT.map((label, i) => (
            <button
              key={label}
              onClick={() => go(i)}
              aria-pressed={i === current}
              className={`h-9 rounded-lg px-3.5 text-[13px] transition-[background-color,color,box-shadow,transform] hover:-translate-y-0.5 active:scale-95 ${
                i === current
                  ? "bg-white/[0.12] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.5)]"
                  : "bg-white/[0.04] text-white/55 hover:bg-white/[0.08] hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
          <button
            onClick={() => go(current + 1)}
            disabled={current === N - 1}
            aria-label="Next service"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-[rgba(150,150,150,0.18)] text-white transition-[background-color,transform,opacity] hover:-translate-y-0.5 hover:bg-[rgba(150,150,150,0.32)] active:scale-95 disabled:opacity-30"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <button onClick={toggleFlip} className="btn btn-ghost btn-md">
            {flipped === null ? "See what's included" : "Back to the records"}
          </button>
          <Link href="/booking" className="btn btn-primary btn-md">
            Check availability <span className="nudge" aria-hidden>→</span>
          </Link>
        </div>
        <p className="mt-4 text-center text-xs text-white/35">
          <span className="[@media(hover:hover)]:hidden">Swipe to browse · tap the front record to open it</span>
          <span className="hidden [@media(hover:hover)]:inline">Move your mouse across the records to browse · click to open the one in front · or use ← →</span>
        </p>
      </div>
    </section>
  );
}
