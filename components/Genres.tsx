"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { GENRES } from "@/lib/site";

const BAR_COUNT = 36;

export default function Genres() {
  const [active, setActive] = useState(GENRES[0]);

  return (
    <section
      id="music"
      className="relative overflow-hidden py-24 transition-colors duration-700 sm:py-32"
      style={{ background: `radial-gradient(ellipse at 50% 0%, ${active.glow}, transparent 60%), #0b0b0e` }}
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          kicker="Music & Style"
          title="Pick a Sound. Feel the Room Change."
          intro="Select a genre to see how the lighting shifts — the same way DJ Jimmy Tabz shifts the energy of a room in real time."
        />

        {/* genre selector */}
        <div className="flex flex-wrap justify-center gap-3" role="tablist" aria-label="Music genres">
          {GENRES.map((g) => {
            const selected = g.name === active.name;
            return (
              <button
                key={g.name}
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(g)}
                className={`rounded-full border px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-300 ${
                  selected
                    ? "scale-105 border-transparent text-white"
                    : "border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-zinc-200"
                }`}
                style={
                  selected
                    ? { background: g.color, boxShadow: `0 0 30px -6px ${g.glow}` }
                    : undefined
                }
              >
                {g.name}
              </button>
            );
          })}
        </div>

        {/* visualizer */}
        <motion.div
          key={active.name}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-12 overflow-hidden rounded-2xl border border-zinc-800/80 bg-black/40 p-8 backdrop-blur"
        >
          <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
            <div className="max-w-md text-center md:text-left">
              <h3 className="font-display text-3xl tracking-wide" style={{ color: active.color }}>
                {active.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">{active.blurb}</p>
              <p className="mt-4 text-[11px] text-zinc-600">
                Live previews use licensed mixes and authorized embeds only — full mixes available on request.
              </p>
            </div>

            <div className="flex h-36 items-end gap-1.5" aria-hidden>
              {Array.from({ length: BAR_COUNT }).map((_, i) => (
                <span
                  key={`${active.name}-${i}`}
                  className="eq-bar w-2 rounded-t"
                  style={{
                    height: `${18 + Math.abs(Math.sin(i * 0.62 + 1)) * 82}%`,
                    background: `linear-gradient(to top, ${active.color}, rgba(255,255,255,0.75))`,
                    animationDuration: `${active.speed}s`,
                    animationDelay: `${(i % 9) * 90}ms`,
                    opacity: 0.85,
                  }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
