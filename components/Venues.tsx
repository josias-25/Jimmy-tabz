"use client";

import SectionHeading from "./SectionHeading";
import { RevealGroup, RevealItem } from "./motion/Reveal";
import { VENUES } from "@/lib/site";

export default function Venues() {
  return (
    <section id="performances" className="section-tint relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          kicker="Performances"
          title="Where the Energy Lives"
          intro="From Portland's premier stages to private New England celebrations — highlights from the rooms DJ Jimmy Tabz has moved."
        />

        <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" gap={0.06}>
          {VENUES.map((v) => (
            <RevealItem key={v.name}>
              <article
                className={`card-hover group h-full overflow-hidden rounded-2xl border p-6 ${
                  v.featured
                    ? "border-rose-700/50 bg-gradient-to-br from-rose-950/40 via-panel to-panel hover:shadow-glow"
                    : "border-zinc-800 bg-panel/70"
                }`}
              >
                {v.featured ? (
                  <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-rose-600/50 bg-rose-950/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-rose-400">
                    <span className="relative flex h-1.5 w-1.5" aria-hidden>
                      <span className="marker-pulse absolute inset-0 rounded-full bg-rose-400" />
                      <span className="relative h-1.5 w-1.5 rounded-full bg-rose-400" />
                    </span>
                    Performance Highlight
                  </span>
                ) : (
                  <span className="mb-3 inline-block text-[10px] font-semibold uppercase tracking-[0.25em] text-zinc-500">
                    {v.type}
                  </span>
                )}
                <h3 className="font-display text-2xl tracking-wide text-white">
                  {v.href ? (
                    <a href={v.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-rose-400">
                      {v.name} <span className="nudge text-base" aria-hidden>↗</span>
                    </a>
                  ) : (
                    v.name
                  )}
                </h3>
                <p className="mt-2 text-sm text-zinc-400">{v.detail}</p>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>

        <p className="mt-8 text-center text-xs text-zinc-600">
          Venue names are listed as performance history highlights and do not imply sponsorship or formal partnership.
        </p>
      </div>
    </section>
  );
}
