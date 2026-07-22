"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/hooks";

const BARS = 28;

/**
 * Opening sequence: dark screen → moving waveform → "DJ JIMMY TABZ"
 * animates in → bass-drop flash → hands off to the hero.
 * Always under 4 seconds, skippable, and silent.
 */
export default function IntroLoader() {
  const [show, setShow] = useState(true);
  const [dropped, setDropped] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) {
      setShow(false);
      return;
    }
    const dropTimer = setTimeout(() => setDropped(true), 2400);
    const endTimer = setTimeout(() => setShow(false), 3300);
    return () => {
      clearTimeout(dropTimer);
      clearTimeout(endTimer);
    };
  }, [reduced]);

  useEffect(() => {
    document.documentElement.style.overflow = show ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black"
          exit={{ opacity: 0, scale: 1.06 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          role="dialog"
          aria-label="Intro animation"
        >
          {/* waveform */}
          <div className="flex h-16 items-center gap-[3px]" aria-hidden>
            {Array.from({ length: BARS }).map((_, i) => (
              <span
                key={i}
                className="wave-bar w-[3px] rounded-full bg-gradient-to-t from-rose-600 via-fuchsia-500 to-violet-500"
                style={{
                  height: `${18 + Math.abs(Math.sin(i * 0.9)) * 40}px`,
                  animationDelay: `${i * 45}ms`,
                }}
              />
            ))}
          </div>

          <motion.h1
            className="font-display mt-8 text-4xl tracking-[0.18em] text-white sm:text-6xl"
            initial={{ opacity: 0, letterSpacing: "0.6em", y: 18 }}
            animate={{ opacity: 1, letterSpacing: "0.18em", y: 0 }}
            transition={{ delay: 0.55, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            DJ JIMMY TABZ
          </motion.h1>

          <motion.p
            className="mt-3 text-xs uppercase tracking-[0.4em] text-zinc-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3, duration: 0.6 }}
          >
            Portland · Boston · New England
          </motion.p>

          {/* bass-drop flash */}
          <AnimatePresence>
            {dropped && (
              <motion.div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-rose-600/40 via-transparent to-violet-600/30"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: [0, 1, 0], scale: [0.6, 1.4, 1.8] }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
            )}
          </AnimatePresence>

          <button
            onClick={() => setShow(false)}
            className="absolute bottom-8 right-8 rounded-full border border-zinc-700 px-5 py-2 text-xs uppercase tracking-widest text-zinc-400 transition hover:border-rose-500 hover:text-white"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
