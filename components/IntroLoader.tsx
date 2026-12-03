"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { markIntroDone } from "@/lib/motion";
import { sound, useSound } from "@/lib/sound";
import BrandVideo, { BRAND_VIDEO } from "./BrandVideo";

/**
 * Opening sequence: DJ Jimmy Tabz's branded gold logo animation plays
 * full-screen, then hands off to the hero. The clip fades to black on its
 * own, so the transition is seamless. Always skippable. The commercial
 * sting (lib/sound.ts) plays with it where the browser allows sound;
 * otherwise a "Tap for sound" chip offers it.
 */
// Once per browser session: coming back to the homepage doesn't replay it.
// (Module-level so React's development double-run of effects reads it once.)
let seenThisSession: boolean | null = null;
function introAlreadySeen() {
  if (seenThisSession === null) {
    try {
      seenThisSession = sessionStorage.getItem("jt-intro") === "1";
      sessionStorage.setItem("jt-intro", "1");
    } catch {
      seenThisSession = false;
    }
  }
  return seenThisSession;
}

export default function IntroLoader() {
  // Lives in the root layout: it plays once per session, and only when the
  // visit starts on the homepage — never on moving between pages.
  const pathname = usePathname();
  const [show, setShow] = useState(() => pathname === "/");
  const reduced = usePrefersReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [progress, setProgress] = useState(0);
  const { blocked, playing } = useSound();
  const skipped = useRef(false);

  useEffect(() => {
    if (reduced || !show || introAlreadySeen()) {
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
    if (!show) {
      markIntroDone();
      sound.endIntro(skipped.current);
    }
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [show]);

  // Drive the progress bar from the video's own clock.
  useEffect(() => {
    const v = videoRef.current;
    // While the overlay fades out the video is still mounted: leave it be.
    if (!v || !show) return;
    const onTime = () => setProgress(Math.min(1, v.currentTime / BRAND_VIDEO.duration));
    // The sting follows the video's own clock.
    let begun = false;
    const onPlaying = () => {
      if (begun) return;
      begun = true;
      sound.beginIntro(() => v.currentTime);
    };
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("playing", onPlaying);
    if (!v.paused && v.currentTime > 0) onPlaying();
    return () => {
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("playing", onPlaying);
    };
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

          <AnimatePresence>
            {blocked && !playing && (
              <motion.button
                type="button"
                data-sound-control
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.4 }}
                onClick={() => sound.enableDuringIntro()}
                className="absolute bottom-8 left-8 flex items-center gap-2 rounded-full border border-white/25 bg-black/50 px-5 py-2 text-xs uppercase tracking-widest text-white backdrop-blur transition hover:border-[#ff8f62]"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M11 5 6 9H2v6h4l5 4V5z" />
                  <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />
                </svg>
                Tap for sound
              </motion.button>
            )}
          </AnimatePresence>

          <button
            type="button"
            data-sound-control
            onClick={() => {
              skipped.current = true;
              sound.skipIntro();
              setShow(false);
            }}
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
