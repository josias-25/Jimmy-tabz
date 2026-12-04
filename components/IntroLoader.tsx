"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { EASE, markIntroDone } from "@/lib/motion";
import { sound, useSound } from "@/lib/sound";
import BrandVideo, { BRAND_VIDEO } from "./BrandVideo";

/**
 * Opening sequence: DJ Jimmy Tabz's branded gold logo animation plays
 * full-screen, then hands off to the hero. The clip fades to black on its
 * own, so the transition is seamless. Always skippable. The commercial
 * music (lib/sound.ts) starts with it where the browser allows sound, its drop
 * timed to the logo locking in;
 * otherwise a "Tap for sound" chip offers it.
 */
/** Large but not full-screen (the clip is 848 px wide); shrinks to fit narrow or short screens. */
const PLAYER_WIDTH = "min(100%, 1120px, calc((100svh - 130px) * 1.7667))";

const REPLAY_EVENT = "jt:replay-intro";
/** Play the intro again from the start (the navbar name calls this). */
export function replayIntro() {
  window.dispatchEvent(new Event(REPLAY_EVENT));
}
/** A visit to /?intro always plays the intro (also how static copies replay it). */
const askedInUrl = () => typeof window !== "undefined" && /[?&]intro(=|&|$)/.test(window.location.search);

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
  const [run, setRun] = useState(0); // bumps on each replay, restarting the clip

  useEffect(() => {
    if (askedInUrl()) {
      // clean the address, then play on any page, regardless of earlier visits
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.hash);
      introAlreadySeen();
      if (!reduced) {
        setShow(true);
        return;
      }
    }
    if (reduced || !show || introAlreadySeen()) setShow(false);
  }, [reduced]);

  // Replays: the navbar name (a click, so sound is allowed) brings it back.
  useEffect(() => {
    const onReplay = () => {
      if (reduced) return;
      skipped.current = false;
      setProgress(0);
      sound.prepareIntroReplay();
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      setRun((r) => r + 1);
      setShow(true);
    };
    window.addEventListener(REPLAY_EVENT, onReplay);
    return () => window.removeEventListener(REPLAY_EVENT, onReplay);
  }, [reduced]);

  // Safety net: never trap the visitor if the video stalls or fails.
  useEffect(() => {
    if (!show) return;
    const failsafe = setTimeout(() => setShow(false), (BRAND_VIDEO.duration + 1.5) * 1000);
    return () => clearTimeout(failsafe);
  }, [show, run]);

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
    // The music follows the video's own clock.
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
  }, [show, run]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key={`intro-${run}`}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black px-3"
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          role="dialog"
          aria-label="DJ Jimmy Tabz intro animation"
        >
          {/* warm light behind the player */}
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_40%_at_50%_48%,rgba(214,150,60,0.16),transparent_72%)]"
            aria-hidden
          />

          {/* The clip is 848×480, so it plays close to its own size — never
              stretched to fill a large screen, where it would turn soft. */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: EASE }}
            style={{ width: PLAYER_WIDTH }}
            className="relative aspect-[848/480] overflow-hidden rounded-[14px] border border-[rgba(255,205,130,0.16)] bg-black shadow-[0_40px_120px_-40px_rgba(214,150,60,0.55)]"
          >
            <BrandVideo
              videoRef={videoRef}
              onEnded={() => setShow(false)}
              className="absolute inset-0 h-full w-full object-cover"
            />
            {/* progress along the player's bottom edge */}
            <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/10" aria-hidden>
              <div
                className="h-full bg-gradient-to-r from-[#b8862f] via-[#f2c46b] to-[#ff8f62] transition-[width] duration-200 ease-linear"
                style={{ width: `${progress * 100}%` }}
              />
            </div>
          </motion.div>

          <div style={{ width: PLAYER_WIDTH }} className="relative mt-5 flex min-h-[38px] items-center justify-between gap-3">
            <AnimatePresence>
              {blocked && !playing ? (
                <motion.button
                  key="sound"
                  type="button"
                  data-sound-control
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.4 }}
                  onClick={() => sound.enableDuringIntro()}
                  className="flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.06] px-5 py-2 text-xs uppercase tracking-widest text-white transition hover:border-[#f2c46b]"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                    <path d="M11 5 6 9H2v6h4l5 4V5z" />
                    <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />
                  </svg>
                  Tap for sound
                </motion.button>
              ) : (
                <span key="spacer" />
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
              className="rounded-full border border-zinc-700 px-5 py-2 text-xs uppercase tracking-widest text-zinc-300 transition hover:border-[#f2c46b] hover:text-white"
            >
              Skip Intro
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
