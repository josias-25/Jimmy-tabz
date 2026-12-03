"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { markIntroDone } from "@/lib/motion";
import BrandVideo, { BRAND_VIDEO } from "./BrandVideo";

/**
 * Opening sequence: DJ Jimmy Tabz's branded gold logo animation plays
 * full-screen, then hands off to the hero. The clip fades to black on its
 * own, so the transition is seamless. Always skippable and silent — the
 * source video has no audio track.
 */
export default function IntroLoader() {
  const [show, setShow] = useState(true);
  const reduced = usePrefersReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reduced) {
      setShow(false);
      return;
    }
    // Safety net: never trap the visitor if the video stalls or fails.
    const failsafe = setTimeout(() => setShow(false), (BRAND_VIDEO.duration + 1.5) * 1000);
    return () => clearTimeout(failsafe);
  }, [reduced]);

  useEffect(() => {
    document.documentElement.style.overflow = show ? "hidden" : "";
    // Start the hero's entrance while the overlay fades, so they cross over.
    if (!show) markIntroDone();
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [show]);

  // Drive the progress bar from the video's own clock.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onTime = () => setProgress(Math.min(1, v.currentTime / BRAND_VIDEO.duration));
    v.addEventListener("timeupdate", onTime);
    return () => v.removeEventListener("timeupdate", onTime);
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black"
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          role="dialog"
          aria-label="DJ Jimmy Tabz intro animation"
        >
          <BrandVideo
            videoRef={videoRef}
            onEnded={() => setShow(false)}
            className="h-full w-full object-cover"
          />

          {/* edge vignette so the clip blends into the page */}
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.85)_100%)]"
            aria-hidden
          />

          <button
            onClick={() => setShow(false)}
            className="absolute bottom-8 right-8 rounded-full border border-zinc-700 bg-black/50 px-5 py-2 text-xs uppercase tracking-widest text-zinc-300 backdrop-blur transition hover:border-rose-500 hover:text-white"
          >
            Skip Intro
          </button>

          {/* progress line */}
          <div className="absolute inset-x-0 bottom-0 h-0.5 bg-white/10" aria-hidden>
            <div
              className="h-full bg-gradient-to-r from-amber-500 via-rose-500 to-violet-500 transition-[width] duration-200 ease-linear"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
