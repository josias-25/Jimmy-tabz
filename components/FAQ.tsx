"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { RevealGroup, RevealItem } from "./motion/Reveal";
import { FAQS } from "@/lib/site";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="frame relative py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading
          kicker="FAQ"
          title="Everything you need to know"
          intro="Answers to the questions clients ask most before booking."
        />

        <RevealGroup className="space-y-3" gap={0.05}>
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <RevealItem
                key={f.q}
                className={`overflow-hidden rounded-xl border transition-[border-color,background-color,box-shadow] duration-300 ${
                  isOpen
                    ? "border-rose-700/50 bg-panel shadow-[0_20px_40px_-28px_rgba(225,29,72,0.6)]"
                    : "border-zinc-800 bg-panel/60 hover:border-zinc-600 hover:bg-panel"
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  id={`faq-button-${i}`}
                  className="group flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-medium text-zinc-100 transition-colors group-hover:text-white">{f.q}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25 }}
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-lg transition-colors ${
                      isOpen
                        ? "border-rose-500/60 text-rose-400"
                        : "border-zinc-700 text-zinc-400 group-hover:border-zinc-500 group-hover:text-white"
                    }`}
                    aria-hidden
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-button-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <p className="px-6 pb-6 text-sm leading-relaxed text-zinc-400">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
