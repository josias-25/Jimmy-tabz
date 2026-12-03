"use client";

import { forwardRef } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { DURATION, EASE, VIEWPORT, fadeUp, stagger } from "@/lib/motion";

type RevealProps = HTMLMotionProps<"div"> & { delay?: number; y?: number };

/** Fades and lifts its content into place the first time it scrolls into view. */
export const Reveal = forwardRef<HTMLDivElement, RevealProps>(function Reveal(
  { delay = 0, y = 24, children, ...rest },
  ref
) {
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: DURATION.base, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
});

type GroupProps = HTMLMotionProps<"div"> & { gap?: number; delay?: number };

/** Reveals its RevealItem children one after another. */
export const RevealGroup = forwardRef<HTMLDivElement, GroupProps>(function RevealGroup(
  { gap = 0.08, delay = 0, children, ...rest },
  ref
) {
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={stagger(gap, delay)}
      {...rest}
    >
      {children}
    </motion.div>
  );
});

export const RevealItem = forwardRef<HTMLDivElement, HTMLMotionProps<"div">>(function RevealItem(
  { children, ...rest },
  ref
) {
  return (
    <motion.div ref={ref} variants={fadeUp} {...rest}>
      {children}
    </motion.div>
  );
});

type SplitProps = {
  text: string;
  className?: string;
  /** Applied to each moving word, e.g. a gradient fill clipped to the text. */
  wordClassName?: string;
  delay?: number;
  /** Animate now instead of on scroll (used by the hero after the intro). */
  play?: boolean;
};

/**
 * Headline that rises word by word out of a clipping mask. Screen readers
 * get the plain sentence; the split copies are hidden from them.
 */
export function SplitWords({ text, className = "", wordClassName = "", delay = 0, play }: SplitProps) {
  const words = text.split(" ");
  const trigger =
    play === undefined
      ? { initial: "hidden", whileInView: "show", viewport: VIEWPORT }
      : { initial: "hidden", animate: play ? "show" : "hidden" };

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <motion.span aria-hidden className="inline" variants={stagger(0.07, delay)} {...trigger}>
        {words.map((word, i) => (
          <span key={`${word}-${i}`}>
            <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
              <motion.span
                className={`inline-block ${wordClassName}`}
                variants={{
                  hidden: { y: "105%", opacity: 0 },
                  show: { y: "0%", opacity: 1, transition: { duration: DURATION.slow, ease: EASE } },
                }}
              >
                {word}
              </motion.span>
            </span>
            {i < words.length - 1 && " "}
          </span>
        ))}
      </motion.span>
    </span>
  );
}
