"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { Reveal } from "./motion/Reveal";
import { EASE, VIEWPORT, fadeUp, stagger } from "@/lib/motion";
import { SERVICE_AREAS } from "@/lib/site";
import Link from "next/link";

/**
 * Google Map of the Portland, ME → Boston, MA route (cities only — no
 * private address). With NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY set (a free Maps
 * Embed API key) it uses Google's official embed; without one, Google's
 * keyless embed.
 */
const MAP_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY;
const MAP_SRC = MAP_KEY
  ? `https://www.google.com/maps/embed/v1/directions?key=${MAP_KEY}&origin=Portland,+ME&destination=Boston,+MA&mode=driving`
  : "https://maps.google.com/maps?saddr=Portland,+ME&daddr=Boston,+MA&output=embed";
export default function Coverage() {
  return (
    <section id="coverage" className="frame relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          kicker="Availability & Travel"
          title="Bringing the energy across New England"
          intro="Based in Portland, Maine and performing regularly in Boston — with travel available throughout the region."
        />

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: EASE }}
            className="relative w-full overflow-hidden rounded-2xl border border-white/10 bg-panel"
          >
            <div className="relative aspect-[4/3.4] w-full">
              <p className="absolute inset-0 grid place-items-center text-sm text-white/35" aria-hidden>
                Loading map…
              </p>
              <iframe
                title="Google Map: driving route from Portland, Maine to Boston, Massachusetts"
                src={MAP_SRC}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                // Google's light map, turned dark to sit with the site.
                className="absolute inset-0 h-full w-full border-0 [filter:invert(0.9)_hue-rotate(180deg)_saturate(0.9)_contrast(0.92)]"
              />
            </div>
            <div className="flex flex-col gap-2 border-t border-white/10 px-5 py-4 text-sm sm:flex-row sm:items-center sm:justify-between">
              <span className="flex flex-wrap items-center gap-2 text-white/75">
                <span className="h-2 w-2 rounded-full bg-[#ff5a3c]" aria-hidden />
                Portland, ME
                <span className="text-white/35">· about 110 miles ·</span>
                <span className="h-2 w-2 rounded-full bg-[#e0346f]" aria-hidden />
                Boston, MA
              </span>
              <a
                href="https://www.google.com/maps/dir/Portland,+ME/Boston,+MA"
                target="_blank"
                rel="noopener noreferrer"
                className="link-draw self-start text-[#ffb48c] hover:text-white sm:self-auto"
              >
                Open in Google Maps ↗
              </a>
            </div>
          </motion.div>

          <Reveal>
            <motion.ul
              className="space-y-3"
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT}
              variants={stagger(0.07)}
            >
              {SERVICE_AREAS.map((area, i) => (
                <motion.li key={area} variants={fadeUp}>
                  <div className="card-hover flex items-center gap-4 rounded-xl border border-zinc-800 bg-panel/70 px-5 py-4">
                    <span
                      className={`h-2.5 w-2.5 shrink-0 rounded-full ${i < 3 ? "bg-rose-500" : i < 5 ? "bg-violet-500" : "bg-cyan-400"}`}
                      aria-hidden
                    />
                    <span className="text-sm text-zinc-200">{area}</span>
                  </div>
                </motion.li>
              ))}
            </motion.ul>
            <p className="mt-6 text-sm text-zinc-500">
              Traveling for a destination wedding or an event outside these areas? Send the details — most New England
              requests can be accommodated.
            </p>
            <Link href="/booking" className="btn btn-primary btn-md mt-6">
              Check Availability <span className="nudge" aria-hidden>→</span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
