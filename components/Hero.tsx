"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import { useCanRun3D, usePrefersReducedMotion } from "@/lib/hooks";
import { DURATION, EASE, stagger, useIntroDone } from "@/lib/motion";
import { SITE } from "@/lib/site";
import { SplitWords } from "./motion/Reveal";
import BrandVideo from "./BrandVideo";

const HeroScene = dynamic(() => import("./three/HeroScene"), {
  ssr: false,
  loading: () => <HeroFallback />,
});

const OCCASIONS = [
  "weddings",
  "nightclubs",
  "graduations",
  "birthdays",
  "concerts",
  "corporate events",
  "cultural events",
];

/**
 * Looping brand-logo backdrop for devices that skip the 3D scene — the same
 * gold signature motion the WebGL hero shows on its LED wall.
 */
function VideoBackdrop() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      <BrandVideo loop className="h-full w-full scale-105 object-cover opacity-70" />
      {/* keep the footage from competing with the headline */}
      <div className="absolute inset-0 bg-night/45" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(8,8,10,0.92)_95%)]" />
    </div>
  );
}

/** CSS-only stand-in for lower-powered devices and while the 3D scene loads. */
function HeroFallback() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-night" aria-hidden>
      <VideoBackdrop />
      <div className="absolute -left-1/4 top-0 h-[70%] w-[70%] rounded-full bg-rose-700/20 blur-[130px]" />
      <div className="absolute -right-1/4 bottom-0 h-[70%] w-[70%] rounded-full bg-violet-700/20 blur-[130px]" />
      {/* CSS equalizer */}
      <div className="absolute inset-x-0 bottom-0 flex h-40 items-end justify-center gap-1 opacity-40">
        {Array.from({ length: 48 }).map((_, i) => (
          <span
            key={i}
            className="eq-bar w-1.5 rounded-t bg-gradient-to-t from-rose-600 to-violet-500"
            style={{ height: `${20 + Math.abs(Math.sin(i * 0.7)) * 80}%`, animationDelay: `${(i % 8) * 110}ms` }}
          />
        ))}
      </div>
    </div>
  );
}

/**
 * Types each occasion, holds it, deletes it, then types the next. The slot
 * is as wide as the longest word, so the centred line never shifts.
 */
function Typewriter({ play }: { play: boolean }) {
  const reduced = usePrefersReducedMotion();
  const [text, setText] = useState(OCCASIONS[0]);

  useEffect(() => {
    if (!play || reduced) return;
    let word = 0;
    let len = OCCASIONS[0].length;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const current = OCCASIONS[word];
      if (!deleting && len === current.length) {
        deleting = true;
        timer = setTimeout(tick, 2200);
        return;
      }
      if (deleting && len === 0) {
        deleting = false;
        word = (word + 1) % OCCASIONS.length;
        timer = setTimeout(tick, 250);
        return;
      }
      len += deleting ? -1 : 1;
      setText(OCCASIONS[word].slice(0, len));
      timer = setTimeout(tick, deleting ? 40 : 85);
    };
    timer = setTimeout(tick, 1600);
    return () => clearTimeout(timer);
  }, [play, reduced]);

  const longest = OCCASIONS.reduce((a, b) => (b.length > a.length ? b : a));

  return (
    <>
      <span className="sr-only">Music for weddings, nightclubs, graduations, birthdays, concerts and private events.</span>
      <span aria-hidden className="inline-flex items-baseline justify-center whitespace-nowrap">
        <span className="text-zinc-400">Music for&nbsp;</span>
        <span className="inline-grid text-left">
          <span className="invisible col-start-1 row-start-1">{longest}</span>
          <span className="col-start-1 row-start-1 bg-gradient-to-r from-amber-200 via-amber-300 to-rose-400 bg-clip-text text-transparent">
            {reduced ? "every occasion" : text}
            {!reduced && (
              <span className="caret ml-0.5 inline-block h-[0.9em] w-[2px] translate-y-[0.12em] bg-amber-300" />
            )}
          </span>
        </span>
      </span>
    </>
  );
}

const rise: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: DURATION.base, ease: EASE } },
};

export default function Hero() {
  const can3D = useCanRun3D();
  const play = useIntroDone();
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLElement>(null);

  // As the visitor scrolls on, the hero copy drifts up and fades so the
  // next section takes over instead of the hero simply being cut off.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -140]);
  const copyScale = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 0.94]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      className="vignette relative flex min-h-[100svh] items-center justify-center overflow-hidden"
    >
      {can3D ? <HeroScene /> : <HeroFallback />}

      {/* legibility: darker at the top (nav) and a deep floor fade that
          dissolves the stage horizon behind the copy */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-night/60 via-transparent to-transparent" aria-hidden />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-night from-15% via-night/80 via-45% to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_50%,rgba(8,8,10,0.6),transparent_75%)]"
        aria-hidden
      />

      <motion.div
        style={{ y: copyY, scale: copyScale, opacity: copyOpacity }}
        className="relative z-10 mx-auto w-full max-w-5xl px-5 pb-16 pt-28 text-center sm:px-6"
      >
        <motion.div initial="hidden" animate={play ? "show" : "hidden"} variants={stagger(0.12, 0.05)}>
          <motion.p variants={rise} className="mb-5 text-[11px] uppercase tracking-[0.42em] text-zinc-300/80 sm:text-xs">
            <span className="sm:hidden">Portland · Boston · New England</span>
            <span className="hidden sm:inline">Portland, Maine · Boston, Massachusetts · New England</span>
          </motion.p>

          <h1 className="font-display text-[17vw] leading-[0.92] tracking-wide text-white sm:text-8xl lg:text-[9.5rem]">
            <SplitWords text="DJ JIMMY" play={play} delay={0.15} className="text-glow" />{" "}
            <span className="inline-block [filter:drop-shadow(0_0_28px_rgba(225,29,72,0.45))]">
              <SplitWords
                text="TABZ"
                play={play}
                delay={0.3}
                wordClassName="bg-gradient-to-br from-rose-400 via-rose-500 to-amber-400 bg-clip-text text-transparent"
              />
            </span>
          </h1>

          <motion.p variants={rise} className="mt-5 font-body text-lg font-light sm:text-2xl">
            <Typewriter play={play} />
          </motion.p>

          <motion.p variants={rise} className="mx-auto mt-4 max-w-xl text-base text-zinc-200 sm:text-lg">
            Turning every celebration into an unforgettable experience.
          </motion.p>
          <motion.p variants={rise} className="mx-auto mt-2 max-w-2xl text-sm text-zinc-400">
            Professional DJ serving Portland, Maine, Boston, Massachusetts, and surrounding New England communities.
          </motion.p>

          <motion.div
            variants={rise}
            className="mx-auto mt-9 flex max-w-sm flex-col items-stretch gap-3 sm:max-w-none sm:flex-row sm:items-center sm:justify-center sm:gap-4"
          >
            <a href="#booking" className="btn btn-primary btn-lg btn-attn">
              Book DJ Jimmy <span className="nudge" aria-hidden>→</span>
            </a>
            <a href="#experience" className="btn btn-ghost btn-lg">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M8 5v14l11-7z" />
              </svg>
              Watch the Experience
            </a>
          </motion.div>

          <motion.div
            variants={rise}
            className="mt-6 flex flex-col items-center gap-2 text-sm text-zinc-400 sm:flex-row sm:justify-center sm:gap-6"
          >
            <a href="#performances" className="link-draw uppercase tracking-[0.2em] text-xs text-zinc-300 hover:text-white">
              View Upcoming Events
            </a>
            <span className="hidden h-3 w-px bg-zinc-700 sm:block" aria-hidden />
            <span>
              Prefer to talk?{" "}
              <a href={`tel:${SITE.phone}`} className="link-draw font-medium text-zinc-200 hover:text-white">
                Call {SITE.phoneDisplay}
              </a>
            </span>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* scroll indicator: appears after the entrance, fades as you scroll */}
      <motion.div
        style={{ opacity: copyOpacity }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 sm:block"
      >
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: play ? 1 : 0 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="flex flex-col items-center gap-2 text-zinc-400 transition-colors hover:text-white"
        >
          <span className="text-[10px] uppercase tracking-[0.4em]">Enter the Experience</span>
          <span className="relative flex h-9 w-5 justify-center rounded-full border border-zinc-500/70" aria-hidden>
            <motion.span
              className="mt-1.5 h-2 w-[3px] rounded-full bg-rose-500"
              animate={reduced ? undefined : { y: [0, 10, 0], opacity: [1, 0.2, 1] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            />
          </span>
        </motion.a>
      </motion.div>
    </section>
  );
}
