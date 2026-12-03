"use client";

import { useEffect } from "react";
import { MotionConfig } from "framer-motion";

/**
 * Site-wide motion settings.
 * - reducedMotion="user": when the visitor asks for less motion, every
 *   Framer animation drops its movement and keeps only the fade.
 * - One delegated pointer listener feeds the card spotlight (--mx/--my),
 *   instead of a listener per card.
 */
export default function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    let frame = 0;
    let last: PointerEvent | null = null;

    const apply = () => {
      frame = 0;
      if (!last) return;
      const card = (last.target as Element | null)?.closest?.<HTMLElement>(".card-hover");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${last.clientX - r.left}px`);
      card.style.setProperty("--my", `${last.clientY - r.top}px`);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      last = e;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
