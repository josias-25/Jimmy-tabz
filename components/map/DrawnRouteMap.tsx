"use client";

import { useEffect, useRef, useState } from "react";
import { ROUTE_MAP as M } from "./routeMapData";

/**
 * A Google-Maps-style drawing of the Portland, ME → Boston, MA drive, shown
 * where the real Google Map can't load. Real state outlines and coastline
 * (U.S. Census Bureau); highways and the route are approximate.
 * +/− to zoom; once zoomed in, drag to move.
 */

const MAP_FONT = "Roboto, Arial, Helvetica, sans-serif";
const ZOOMS = [1, 1.5, 2.2];
const COLORS = {
  water: "#aadaff",
  land: "#f2f1ec",
  border: "#9aa0a6",
  interstate: "#fde293",
  interstateCase: "#e0b347",
  highway: "#ffffff",
  highwayCase: "#d4d0c6",
  route: "#4285f4",
  routeCase: "#1a5fd6",
  pin: "#ea4335",
  pinDark: "#b31412",
  city: "#3c4043",
  waterText: "#3f7fb0",
};

type View = { z: number; cx: number; cy: number };

function clampView(v: View): View {
  const w = M.width / v.z;
  const h = M.height / v.z;
  return {
    z: v.z,
    cx: Math.min(M.width - w / 2, Math.max(w / 2, v.cx)),
    cy: Math.min(M.height - h / 2, Math.max(h / 2, v.cy)),
  };
}

/** Interstate shield: blue body, red cap, white number. */
function Shield({ x, y, n, s }: { x: number; y: number; n: string; s: number }) {
  const w = n.length > 2 ? 26 : 21;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} aria-hidden>
      <path
        d={`M${-w / 2} -11 Q0 -14 ${w / 2} -11 L${w / 2} 2 Q${w / 2} 9 0 12 Q${-w / 2} 9 ${-w / 2} 2 Z`}
        fill="#1f4e9c"
        stroke="#fff"
        strokeWidth="1.6"
      />
      <path d={`M${-w / 2 + 1} -10.2 Q0 -13 ${w / 2 - 1} -10.2 L${w / 2 - 1} -5.5 L${-w / 2 + 1} -5.5 Z`} fill="#c62828" />
      <text y="6" textAnchor="middle" fontFamily={MAP_FONT} fontWeight="700" fontSize="9.5" fill="#fff">
        {n}
      </text>
    </g>
  );
}

export default function DrawnRouteMap({ link }: { link: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [px, setPx] = useState(0.6); // screen pixels per map unit at zoom 1
  const [view, setView] = useState<View>({ z: 1, cx: M.width / 2, cy: M.height / 2 });
  const drag = useRef<{ x: number; y: number; cx: number; cy: number } | null>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setPx(e.contentRect.width / M.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const z = view.z;
  const vw = M.width / z;
  const vh = M.height / z;
  const vx = view.cx - vw / 2;
  const vy = view.cy - vh / 2;
  // map units that render as `n` screen pixels at the current zoom
  const u = (n: number) => n / (px * z);
  // like Google: small maps show only the main towns; zooming in adds more
  const density = px * z;
  const compact = px < 0.5;
  const showRank = density >= 0.55 ? 4 : density >= 0.42 ? 3 : 2;

  const zoom = (dir: 1 | -1) =>
    setView((v) => {
      const i = Math.max(0, Math.min(ZOOMS.length - 1, ZOOMS.indexOf(v.z) + dir));
      // zoom around the middle of the route when zooming in from the full view
      const focus =
        v.z === 1 && dir === 1
          ? { cx: (M.origin[0] + M.destination[0]) / 2, cy: (M.origin[1] + M.destination[1]) / 2 - 25 }
          : v;
      return clampView({ z: ZOOMS[i], cx: focus.cx, cy: focus.cy });
    });

  const onDown = (e: React.PointerEvent) => {
    // Before zooming in, a swipe scrolls the page; once zoomed, a finger moves the map.
    if (z === 1) return;
    drag.current = { x: e.clientX, y: e.clientY, cx: view.cx, cy: view.cy };
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    setView(clampView({ z, cx: d.cx - (e.clientX - d.x) / (px * z), cy: d.cy - (e.clientY - d.y) / (px * z) }));
  };
  const onUp = () => (drag.current = null);

  // scale bar: 20 miles
  const scalePx = 20 * M.unitsPerMile * px * z;

  return (
    <div ref={box} className="relative aspect-[1000/850] w-full select-none overflow-hidden" style={{ background: COLORS.water }}>
      <svg
        viewBox={`${vx} ${vy} ${vw} ${vh}`}
        className={`absolute inset-0 h-full w-full ${z > 1 ? "cursor-grab active:cursor-grabbing" : ""}`}
        style={{ touchAction: z > 1 ? "none" : "pan-y" }}
        role="img"
        aria-label="Map of the driving route from Portland, Maine, south along I-95 to Boston, Massachusetts — about 110 miles"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <path d={M.land} fill={COLORS.land} stroke="#c3dff5" strokeWidth={u(1)} strokeLinejoin="round" />
        <path d={M.borders} fill="none" stroke={COLORS.border} strokeWidth={u(1.1)} strokeDasharray={`${u(5)} ${u(3)}`} />

        {/* water and state names */}
        {M.labels.filter((l) => l.kind === "water" || density >= 0.42).map((l) => (
          <text
            key={l.text}
            x={l.at[0]}
            y={l.at[1]}
            textAnchor="middle"
            fontFamily={MAP_FONT}
            fontSize={u(l.kind === "state" ? 11 : 12)}
            fontStyle={l.kind === "water" ? "italic" : undefined}
            letterSpacing={l.kind === "state" ? u(3) : undefined}
            fill={l.kind === "state" ? "#80868b" : COLORS.waterText}
          >
            {l.text}
          </text>
        ))}

        {/* roads: casing first, then fill, minor under major */}
        {(["highway", "interstate"] as const).map((kind) =>
          M.roads
            .filter((r) => r.kind === kind)
            .map((r) => (
              <g key={r.name}>
                <path
                  d={r.d}
                  fill="none"
                  stroke={kind === "interstate" ? COLORS.interstateCase : COLORS.highwayCase}
                  strokeWidth={u(kind === "interstate" ? 4.6 : 3.4)}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d={r.d}
                  fill="none"
                  stroke={kind === "interstate" ? COLORS.interstate : COLORS.highway}
                  strokeWidth={u(kind === "interstate" ? 3 : 2)}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            ))
        )}

        {/* the drive */}
        <path d={M.route} fill="none" stroke={COLORS.routeCase} strokeWidth={u(7.5)} strokeLinecap="round" strokeLinejoin="round" />
        <path d={M.route} fill="none" stroke={COLORS.route} strokeWidth={u(5)} strokeLinecap="round" strokeLinejoin="round" />

        {M.roads.map((r) =>
          r.shield ? <Shield key={`s${r.name}`} x={r.shield[0]} y={r.shield[1]} n={r.name} s={u(1)} /> : null
        )}

        {/* towns */}
        {M.cities.filter((c) => c.rank <= showRank).map((c) => (
          <g key={c.name}>
            <circle cx={c.at[0]} cy={c.at[1]} r={u(c.rank <= 2 ? 3.2 : 2.4)} fill="#fff" stroke="#80868b" strokeWidth={u(1.2)} />
            <text
              x={c.at[0] + u(6)}
              y={c.at[1] + u(4)}
              fontFamily={MAP_FONT}
              fontSize={u(c.rank <= 2 ? 12.5 : c.rank === 3 ? 11.5 : 10.5)}
              fontWeight={c.rank <= 2 ? 500 : 400}
              fill={COLORS.city}
              stroke="#fff"
              strokeWidth={u(3)}
              paintOrder="stroke"
              strokeLinejoin="round"
            >
              {c.name}
            </text>
          </g>
        ))}

        {/* start: white dot with a dark ring */}
        <g transform={`translate(${M.origin[0]} ${M.origin[1]}) scale(${u(1)})`}>
          <circle r="7" fill="#fff" stroke="#202124" strokeWidth="3.2" />
          <text x="13" y="-6" fontFamily={MAP_FONT} fontSize="15" fontWeight="700" fill="#202124" stroke="#fff" strokeWidth="3.5" paintOrder="stroke">
            Portland
          </text>
        </g>
        {/* end: red pin */}
        <g transform={`translate(${M.destination[0]} ${M.destination[1]}) scale(${u(1)})`}>
          <path
            d="M0 0 C-2 -8 -11 -13 -11 -22 A11 11 0 1 1 11 -22 C11 -13 2 -8 0 0 Z"
            fill={COLORS.pin}
            stroke={COLORS.pinDark}
            strokeWidth="1.4"
          />
          <circle cy="-22" r="4" fill={COLORS.pinDark} />
          <text x="15" y="-18" fontFamily={MAP_FONT} fontSize="15" fontWeight="700" fill="#202124" stroke="#fff" strokeWidth="3.5" paintOrder="stroke">
            Boston
          </text>
        </g>
      </svg>

      {/* directions card */}
      <div
        className={`absolute max-w-[min(260px,70%)] rounded-lg bg-white text-[#202124] shadow-[0_1px_4px_rgba(0,0,0,0.3)] ${
          compact ? "left-2 top-2 px-2.5 py-1.5" : "left-3 top-3 px-3.5 py-2.5"
        }`}
        style={{ fontFamily: MAP_FONT }}
      >
        {!compact && <p className="text-[13px] font-medium leading-snug">Portland, ME → Boston, MA</p>}
        <p className={`flex items-center gap-1.5 leading-snug ${compact ? "text-[11.5px]" : "mt-0.5 text-[12.5px]"}`}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#5f6368" aria-hidden>
            <path d="M18.9 6c-.2-.6-.8-1-1.4-1h-11c-.7 0-1.2.4-1.4 1L3 12v8c0 .6.4 1 1 1h1c.6 0 1-.4 1-1v-1h12v1c0 .6.4 1 1 1h1c.6 0 1-.4 1-1v-8l-2.1-6zM6.5 16c-.8 0-1.5-.7-1.5-1.5S5.7 13 6.5 13s1.5.7 1.5 1.5S7.3 16 6.5 16zm11 0c-.8 0-1.5-.7-1.5-1.5s.7-1.5 1.5-1.5 1.5.7 1.5 1.5-.7 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z" />
          </svg>
          <span className="font-medium text-[#188038]">about 1 hr 50 min</span>
          <span className="text-[#5f6368]">· 110 mi</span>
        </p>
        {!compact && <p className="text-[12px] text-[#5f6368]">via I-95 S</p>}
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-block font-medium text-[#1a73e8] hover:underline ${compact ? "text-[11.5px]" : "mt-1 text-[12.5px]"}`}
        >
          View larger map
        </a>
      </div>

      {/* zoom */}
      <div className={`absolute flex flex-col overflow-hidden rounded-md bg-white shadow-[0_1px_4px_rgba(0,0,0,0.3)] ${compact ? "bottom-2 right-2" : "bottom-3 right-3"}`}>
        {[
          { d: 1 as const, label: "Zoom in", icon: "M12 5v14M5 12h14" },
          { d: -1 as const, label: "Zoom out", icon: "M5 12h14" },
        ].map((b, i) => (
          <button
            key={b.label}
            type="button"
            onClick={() => zoom(b.d)}
            disabled={b.d === 1 ? z === ZOOMS[ZOOMS.length - 1] : z === ZOOMS[0]}
            aria-label={b.label}
            className={`flex items-center ${compact ? "h-8 w-8" : "h-9 w-9"} justify-center text-[#5f6368] transition-colors hover:bg-[#f1f3f4] hover:text-[#202124] disabled:text-[#c4c7c5] disabled:hover:bg-white ${
              i ? "border-t border-[#e8eaed]" : ""
            }`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
              <path d={b.icon} />
            </svg>
          </button>
        ))}
      </div>

      {/* scale + source */}
      <div className="pointer-events-none absolute bottom-3 left-3 flex flex-col gap-1 text-[10.5px] text-[#3c4043]" style={{ fontFamily: MAP_FONT }}>
        <div className="flex items-end gap-1.5">
          <span className="h-[6px] border-x-2 border-b-2 border-[#3c4043]" style={{ width: scalePx }} />
          <span className="font-medium">20 mi</span>
        </div>
      </div>
      <p className="pointer-events-none absolute bottom-0 right-12 hidden rounded-tl sm:block bg-white/75 px-1.5 py-px text-[9.5px] text-[#5f6368]" style={{ fontFamily: MAP_FONT }}>
        Boundaries: U.S. Census Bureau · route approximate
      </p>
    </div>
  );
}
