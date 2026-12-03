"use client";

import { motion } from "framer-motion";
import { DURATION, EASE, VIEWPORT } from "@/lib/motion";
import { SplitWords } from "./motion/Reveal";

export default function SectionHeading({
  kicker,
  title,
  intro,
}: {
  kicker: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="mx-auto mb-14 max-w-3xl text-center">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={VIEWPORT}
        transition={{ duration: DURATION.base }}
        className="mb-4 flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.4em] text-rose-500"
      >
        <motion.span
          className="h-px w-8 origin-right bg-rose-500/70"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={VIEWPORT}
          transition={{ duration: DURATION.slow, ease: EASE, delay: 0.1 }}
          aria-hidden
        />
        {kicker}
        <motion.span
          className="h-px w-8 origin-left bg-rose-500/70"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={VIEWPORT}
          transition={{ duration: DURATION.slow, ease: EASE, delay: 0.1 }}
          aria-hidden
        />
      </motion.p>
      <h2 className="font-display text-4xl tracking-wide text-white [text-wrap:balance] sm:text-5xl">
        <SplitWords text={title} delay={0.05} />
      </h2>
      {intro && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: DURATION.base, ease: EASE, delay: 0.25 }}
          className="mx-auto mt-5 max-w-2xl text-zinc-400 [text-wrap:pretty]"
        >
          {intro}
        </motion.p>
      )}
    </div>
  );
}
