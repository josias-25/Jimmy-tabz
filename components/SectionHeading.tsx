"use client";

import { motion } from "framer-motion";
import { DURATION, EASE, VIEWPORT } from "@/lib/motion";
import { SplitWords } from "./motion/Reveal";
import { useHeadingTag } from "./PageLead";

export default function SectionHeading({
  kicker,
  title,
  intro,
}: {
  kicker: string;
  title: string;
  intro?: string;
}) {
  const Heading = useHeadingTag();
  return (
    <div className="mx-auto mb-14 max-w-3xl text-center">
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT}
        transition={{ duration: DURATION.base, ease: EASE }}
        className="mb-5 inline-flex items-center gap-2 rounded-lg bg-[rgba(150,150,150,0.18)] px-3 py-1.5 text-[13px] text-white/80 backdrop-blur-[14px]"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#ff7a4c]" aria-hidden />
        {kicker}
      </motion.p>
      <Heading className="text-[clamp(2.1rem,5vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.03em] [text-wrap:balance]">
        <SplitWords text={title} delay={0.05} wordClassName="text-verra" />
      </Heading>
      {intro && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: DURATION.base, ease: EASE, delay: 0.25 }}
          className="mx-auto mt-5 max-w-2xl text-[17px] leading-relaxed text-white/60 [text-wrap:pretty]"
        >
          {intro}
        </motion.p>
      )}
    </div>
  );
}
