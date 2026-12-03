"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { DURATION, EASE, stagger, useIntroDone } from "@/lib/motion";
import { SITE } from "@/lib/site";
import Vortex from "./hero/Vortex";
import Link from "next/link";

const OCCASIONS = ["weddings", "nightclubs", "graduations", "birthdays", "concerts", "fundraisers"];

/**
 * Types each occasion, holds it, deletes it, then types the next — the
 * Verra typewriter (hold 2.6s, delete 70ms/letter, pause, type 100ms/letter).
 * The slot is as wide as the longest word, so the centred line never shifts.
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
        timer = setTimeout(tick, 2600);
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
      timer = setTimeout(tick, deleting ? 70 : 100);
    };
    timer = setTimeout(tick, 1800);
    return () => clearTimeout(timer);
  }, [play, reduced]);

  const longest = OCCASIONS.reduce((a, b) => (b.length > a.length ? b : a));

  return (
    <>
      <span className="sr-only">The DJ for weddings, nightclubs, graduations, birthdays, concerts and fundraisers.</span>
      <span aria-hidden className="inline-flex items-baseline justify-center whitespace-nowrap">
        <span className="text-white/90">The DJ for&nbsp;</span>
        <span className="inline-grid text-left">
          <span className="invisible col-start-1 row-start-1 pr-2">{longest}</span>
          <span className="text-verra col-start-1 row-start-1">
            {reduced ? "every occasion" : text}
            {!reduced && (
              <span className="caret ml-[0.08em] inline-block h-[0.95em] w-[2px] translate-y-[0.14em] bg-[#ffb48c]" />
            )}
          </span>
        </span>
      </span>
    </>
  );
}

const rise: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: DURATION.base, ease: EASE } },
};

export default function Hero() {
  const play = useIntroDone();
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLElement>(null);

  // The copy drifts up and fades as the visitor scrolls on.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -120]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const frameScale = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 0.96]);

  return (
    <section
      id="home"
      ref={ref}
      // u = min(frameWidth / 1052, frameHeight / 754); phones: frameWidth / 600
      className="relative h-[100svh] min-h-[600px] bg-black py-[7.2vh] [--u:min(calc(90vw/1052),calc(85.6svh/754))] max-md:py-[10px] max-md:[--u:calc((100vw-20px)/600)]"
    >
      <motion.div
        style={{ scale: frameScale }}
        className="relative mx-[5vw] flex h-full flex-col justify-end overflow-hidden rounded-[calc(var(--u)*14)] border border-white/[0.09] max-md:mx-[10px]"
      >
        <Vortex className="absolute inset-0 h-full w-full" />

        <motion.div
          style={{ y: copyY, opacity: copyOpacity }}
          className="relative z-10 px-[calc(var(--u)*28)] pb-[calc(var(--u)*40)] text-center max-md:px-4 max-md:pb-8"
        >
          <motion.div initial="hidden" animate={play ? "show" : "hidden"} variants={stagger(0.11, 0.05)}>
            <motion.p
              variants={rise}
              className="mx-auto mb-[calc(var(--u)*18)] inline-flex items-center gap-2 rounded-lg bg-[rgba(150,150,150,0.22)] px-3 py-1.5 text-[max(11px,calc(var(--u)*12.5))] text-white/85 backdrop-blur-[14px] max-md:mb-4"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff7a4c]" aria-hidden />
              <span className="sm:hidden">Portland · Boston · New England</span>
              <span className="hidden sm:inline">Portland, Maine · Boston, Massachusetts · New England</span>
            </motion.p>

            {/* the name rises out of a mask; the gradient stays whole */}
            <h1 className="overflow-hidden pb-[0.06em] text-[min(calc(var(--u)*108),12vw)] font-semibold leading-[0.98] tracking-[-0.03em] max-md:text-[18.5vw]">
              <motion.span
                className="text-verra inline-block"
                initial={{ y: "105%" }}
                animate={{ y: play ? "0%" : "105%" }}
                transition={{ duration: DURATION.slow + 0.1, ease: EASE, delay: 0.12 }}
              >
                DJ Jimmy Tabz
              </motion.span>
            </h1>

            <motion.p
              variants={rise}
              className="mt-[calc(var(--u)*16)] text-[max(19px,calc(var(--u)*25))] font-medium tracking-[-0.01em] max-md:mt-3"
            >
              <Typewriter play={play} />
            </motion.p>

            <motion.p
              variants={rise}
              className="mx-auto mt-[calc(var(--u)*12)] max-w-[calc(var(--u)*560)] text-[max(14px,calc(var(--u)*16.5))] leading-[1.45] text-white/70 max-md:max-w-sm"
            >
              Turning every celebration into an unforgettable experience. Professional DJ serving Portland, Maine,
              Boston, Massachusetts, and surrounding New England communities.
            </motion.p>

            <motion.div
              variants={rise}
              className="mx-auto mt-[calc(var(--u)*22)] flex max-w-sm flex-col items-stretch gap-2.5 sm:max-w-none sm:flex-row sm:items-center sm:justify-center sm:gap-3"
            >
              <Link href="/booking" className="btn btn-primary btn-lg btn-attn">
                Book DJ Jimmy <span className="nudge" aria-hidden>→</span>
              </Link>
              <a href="#experience" className="btn btn-ghost btn-lg">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M8 5v14l11-7z" />
                </svg>
                Watch the experience
              </a>
            </motion.div>

            <motion.div
              variants={rise}
              className="mt-[calc(var(--u)*16)] flex flex-col items-center gap-1.5 text-[13px] text-white/55 sm:flex-row sm:justify-center sm:gap-5 max-md:mt-4"
            >
              <Link href="/events" className="link-draw text-white/75 hover:text-white">
                View upcoming events
              </Link>
              <span className="hidden h-3 w-px bg-white/20 sm:block" aria-hidden />
              <span>
                Prefer to talk?{" "}
                <a href={`tel:${SITE.phone}`} className="link-draw font-medium text-white/85 hover:text-white">
                  Call {SITE.phoneDisplay}
                </a>
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
