"use client";

import { useEffect, useState } from "react";

/** True when the visitor prefers reduced motion. */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

/**
 * Heuristic capability check: render full WebGL only on devices that
 * can afford it. Lower-powered devices get the CSS/video fallback.
 */
export function useCanRun3D() {
  const [can, setCan] = useState<boolean | null>(null);
  useEffect(() => {
    try {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return setCan(false);
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") || canvas.getContext("webgl");
      if (!gl) return setCan(false);
      const cores = navigator.hardwareConcurrency ?? 4;
      const mem = (navigator as unknown as { deviceMemory?: number }).deviceMemory ?? 4;
      setCan(cores >= 4 && mem >= 2);
    } catch {
      setCan(false);
    }
  }, []);
  return can;
}
