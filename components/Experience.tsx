"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * "Featured Experience" — a pinned, scroll-driven concert sequence:
 * lights on → booth appears → crowd fades in → EQ reacts → full energy →
 * "Your Event. Your Crowd. Your Moment."
 */
export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // stage opacities across the scroll timeline
  const lights = useTransform(scrollYProgress, [0.02, 0.14, 0.9, 1], [0, 1, 1, 0.4]);
  const booth = useTransform(scrollYProgress, [0.14, 0.3], [0, 1]);
  const boothY = useTransform(scrollYProgress, [0.14, 0.3], [60, 0]);
  const crowd = useTransform(scrollYProgress, [0.3, 0.48], [0, 1]);
  const eqScale = useTransform(scrollYProgress, [0.45, 0.72], [0.15, 1]);
  const blast = useTransform(scrollYProgress, [0.62, 0.8], [0, 1]);
  const finale = useTransform(scrollYProgress, [0.78, 0.9], [0, 1]);
  const finaleY = useTransform(scrollYProgress, [0.78, 0.9], [40, 0]);

  return (
    <section id="experience" ref={ref} className="relative h-[400svh]" aria-label="Featured experience — a scroll-through concert sequence">
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden bg-black">
        {/* stage lights */}
        <motion.div style={{ opacity: lights }} className="absolute inset-0" aria-hidden>
          <div className="absolute left-[12%] top-0 h-[80%] w-40 origin-top -rotate-[18deg] bg-gradient-to-b from-rose-600/35 to-transparent blur-xl" />
          <div className="absolute right-[12%] top-0 h-[80%] w-40 origin-top rotate-[18deg] bg-gradient-to-b from-violet-600/35 to-transparent blur-xl" />
          <div className="absolute left-1/2 top-0 h-[70%] w-32 -translate-x-1/2 bg-gradient-to-b from-cyan-500/25 to-transparent blur-xl" />
        </motion.div>

        {/* energy blast */}
        <motion.div
          style={{ opacity: blast }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgba(225,29,72,0.35),rgba(124,58,237,0.25)_45%,transparent_75%)]"
          aria-hidden
        />

        {/* the booth */}
        <motion.div style={{ opacity: booth, y: boothY }} className="absolute bottom-[30%] left-1/2 -translate-x-1/2" aria-hidden>
          <div className="relative h-24 w-72 rounded-lg border border-zinc-700 bg-gradient-to-b from-panel to-black sm:w-96">
            <div className="absolute inset-x-6 top-3 h-1 rounded bg-rose-500 shadow-glow" />
            <div className="absolute left-8 top-8 h-10 w-10 rounded-full border-4 border-zinc-600 bg-zinc-900 sm:h-12 sm:w-12" />
            <div className="absolute right-8 top-8 h-10 w-10 rounded-full border-4 border-zinc-600 bg-zinc-900 sm:h-12 sm:w-12" />
            <div className="absolute left-1/2 top-8 h-10 w-16 -translate-x-1/2 rounded border border-zinc-700 bg-zinc-950 sm:w-20" />
          </div>
        </motion.div>

        {/* the crowd — silhouettes */}
        <motion.div style={{ opacity: crowd }} className="absolute inset-x-0 bottom-0 flex h-[26%] items-end justify-center" aria-hidden>
          <div className="flex w-full max-w-4xl items-end justify-center gap-1 px-4">
            {Array.from({ length: 32 }).map((_, i) => (
              <div
                key={i}
                className="w-full rounded-t-full bg-black"
                style={{
                  height: `${40 + Math.abs(Math.sin(i * 1.7)) * 55}px`,
                  boxShadow: "0 -8px 30px rgba(124,58,237,0.15)",
                }}
              />
            ))}
          </div>
        </motion.div>

        {/* reactive EQ */}
        <motion.div
          style={{ scaleY: eqScale }}
          className="absolute inset-x-0 bottom-[26%] flex origin-bottom items-end justify-center gap-1 opacity-70"
          aria-hidden
        >
          {Array.from({ length: 40 }).map((_, i) => (
            <span
              key={i}
              className="eq-bar w-1.5 rounded-t bg-gradient-to-t from-rose-600 via-fuchsia-500 to-cyan-400"
              style={{ height: `${14 + Math.abs(Math.sin(i * 0.8)) * 90}px`, animationDelay: `${(i % 7) * 120}ms` }}
            />
          ))}
        </motion.div>

        {/* finale copy */}
        <motion.div style={{ opacity: finale, y: finaleY }} className="relative z-10 px-6 text-center">
          <h2 className="font-display text-glow text-5xl leading-tight tracking-wide text-white sm:text-7xl">
            Your Event. <br className="sm:hidden" />
            Your Crowd. <br className="sm:hidden" />
            <span className="text-rose-500">Your Moment.</span>
          </h2>
          <a
            href="#booking"
            className="mt-10 inline-block rounded-full bg-rose-600 px-9 py-4 text-sm font-semibold uppercase tracking-widest text-white shadow-glow transition hover:scale-105 hover:bg-rose-500"
          >
            Let&apos;s Create Your Night
          </a>
        </motion.div>

        {/* scroll hint at sequence start */}
        <motion.p
          style={{ opacity: useTransform(scrollYProgress, [0, 0.08], [1, 0]) }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-zinc-500"
        >
          Keep scrolling — the show is starting
        </motion.p>
      </div>
    </section>
  );
}
