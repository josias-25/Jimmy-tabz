"use client";

import { useEffect, useState } from "react";
import type { Variants } from "framer-motion";

/** One easing curve for the whole site: fast start, long soft landing. */
export const EASE = [0.16, 1, 0.3, 1] as const;

export const DURATION = { fast: 0.35, base: 0.7, slow: 1 } as const;

/**
 * Reveal once a sliver of the element is on screen. A threshold, not a
 * negative margin: content in the bottom band of a page too short to
 * scroll would otherwise never reveal.
 */
export const VIEWPORT = { once: true, amount: 0.15 } as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: DURATION.base, ease: EASE } },
};

export const stagger = (gap = 0.08, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});

/* ---------------------------------------------------------------------------
 * Intro hand-off. The hero waits for the intro overlay to finish so its
 * entrance plays where the visitor can see it, not underneath the overlay.
 * ------------------------------------------------------------------------ */
let introDone = false;
const listeners = new Set<() => void>();

export function markIntroDone() {
  if (introDone) return;
  introDone = true;
  listeners.forEach((fn) => fn());
  listeners.clear();
}

export function useIntroDone() {
  const [done, setDone] = useState(introDone);
  useEffect(() => {
    if (introDone) {
      setDone(true);
      return;
    }
    const fn = () => setDone(true);
    listeners.add(fn);
    return () => {
      listeners.delete(fn);
    };
  }, []);
  return done;
}
