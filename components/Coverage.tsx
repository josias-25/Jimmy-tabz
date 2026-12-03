"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { Reveal } from "./motion/Reveal";
import { EASE, VIEWPORT, fadeUp, stagger } from "@/lib/motion";
import { SERVICE_AREAS } from "@/lib/site";
import Link from "next/link";
import RouteMap, { MAP_LINK } from "./RouteMap";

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
            <RouteMap />
            <div className="flex flex-col gap-2 border-t border-white/10 px-5 py-4 text-sm sm:flex-row sm:items-center sm:justify-between">
              <span className="flex flex-wrap items-center gap-2 text-white/75">
                <span className="h-2 w-2 rounded-full bg-[#ff5a3c]" aria-hidden />
                Portland, ME
                <span className="text-white/35">· about 110 miles ·</span>
                <span className="h-2 w-2 rounded-full bg-[#e0346f]" aria-hidden />
                Boston, MA
              </span>
              <a
                href={MAP_LINK}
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
