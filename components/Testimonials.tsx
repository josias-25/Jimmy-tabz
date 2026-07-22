"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { TESTIMONIAL_PLACEHOLDERS } from "@/lib/site";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = TESTIMONIAL_PLACEHOLDERS.length;

  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, 5500);
    return () => clearInterval(t);
  }, [paused, next]);

  const item = TESTIMONIAL_PLACEHOLDERS[index];

  return (
    <section id="testimonials" className="relative bg-charcoal/50 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading
          kicker="Testimonials"
          title="What Clients Will Say"
          intro="Authentic reviews from real clients will be featured here. The cards below are clearly marked placeholders until verified testimonials are provided."
        />

        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.figure
              key={index}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.45 }}
              className="rounded-2xl border border-zinc-800 bg-panel p-10 text-center"
            >
              <div className="mb-5 flex justify-center gap-1 text-zinc-600" aria-hidden>
                {"★★★★★".split("").map((s, i) => (
                  <span key={i}>{s}</span>
                ))}
              </div>
              <blockquote className="text-lg italic leading-relaxed text-zinc-300">
                &ldquo;{item.text}&rdquo;
              </blockquote>
              <figcaption className="mt-6">
                <span className="inline-block rounded-full border border-zinc-700 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-zinc-400">
                  {item.role} · Placeholder
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-center gap-3" role="tablist" aria-label="Testimonial navigation">
            {TESTIMONIAL_PLACEHOLDERS.map((t, i) => (
              <button
                key={t.role}
                role="tab"
                aria-selected={i === index}
                aria-label={`Show ${t.role} testimonial`}
                onClick={() => setIndex(i)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  i === index ? "w-8 bg-rose-500" : "w-2.5 bg-zinc-700 hover:bg-zinc-500"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
