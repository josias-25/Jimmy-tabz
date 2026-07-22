"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { VENUES } from "@/lib/site";

export default function Venues() {
  return (
    <section id="performances" className="relative bg-charcoal/50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          kicker="Performances"
          title="Where the Energy Lives"
          intro="From Portland's premier stages to private New England celebrations — highlights from the rooms DJ Jimmy Tabz has moved."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {VENUES.map((v, i) => (
            <motion.article
              key={v.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.1 }}
              className={`group relative overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 ${
                v.featured
                  ? "border-rose-700/50 bg-gradient-to-br from-rose-950/40 via-panel to-panel hover:shadow-glow"
                  : "border-zinc-800 bg-panel/70 hover:border-zinc-600"
              }`}
            >
              {v.featured && (
                <span className="mb-3 inline-block rounded-full border border-rose-600/50 bg-rose-950/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-rose-400">
                  Performance Highlight
                </span>
              )}
              {!v.featured && (
                <span className="mb-3 inline-block text-[10px] font-semibold uppercase tracking-[0.25em] text-zinc-500">
                  {v.type}
                </span>
              )}
              <h3 className="font-display text-2xl tracking-wide text-white">
                {v.href ? (
                  <a href={v.href} target="_blank" rel="noopener noreferrer" className="transition hover:text-rose-400">
                    {v.name} ↗
                  </a>
                ) : (
                  v.name
                )}
              </h3>
              <p className="mt-2 text-sm text-zinc-400">{v.detail}</p>
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-rose-600/0 blur-2xl transition-all duration-500 group-hover:bg-rose-600/20"
                aria-hidden
              />
            </motion.article>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-zinc-600">
          Venue names are listed as performance history highlights and do not imply sponsorship or formal partnership.
        </p>
      </div>
    </section>
  );
}
