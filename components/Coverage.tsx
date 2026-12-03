"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { Reveal } from "./motion/Reveal";
import { EASE, VIEWPORT, fadeUp, stagger } from "@/lib/motion";
import { SERVICE_AREAS } from "@/lib/site";
import Link from "next/link";

/**
 * Stylized (non-geographic-precise) New England coastline with glowing
 * markers over Portland, ME and Boston, MA. No private addresses shown.
 */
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
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-lg"
          >
            <svg
              viewBox="0 0 400 460"
              className="w-full"
              role="img"
              aria-label="Stylized map of the New England coast with glowing markers over Portland, Maine and Boston, Massachusetts"
            >
              <defs>
                <linearGradient id="landGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#17171d" />
                  <stop offset="100%" stopColor="#101014" />
                </linearGradient>
                <radialGradient id="glowRose" cx="0.5" cy="0.5" r="0.5">
                  <stop offset="0%" stopColor="#ff5a3c" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#ff5a3c" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="glowViolet" cx="0.5" cy="0.5" r="0.5">
                  <stop offset="0%" stopColor="#e0346f" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#e0346f" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* abstract coastline */}
              <path
                d="M110 20 L180 15 L230 60 L250 120 L290 160 L285 210 L310 250 L300 300 L330 330 L310 370 L340 400 L300 440 L200 445 L120 430 L95 380 L110 320 L90 260 L105 200 L85 140 L110 80 Z"
                fill="url(#landGrad)"
                stroke="#2c2c36"
                strokeWidth="1.5"
              />
              {/* dotted texture */}
              {Array.from({ length: 90 }).map((_, i) => {
                const x = 110 + ((i * 37) % 180);
                const y = 45 + ((i * 53) % 380);
                return <circle key={i} cx={x} cy={y} r="1.1" fill="#26262e" />;
              })}

              {/* route line Portland → Boston */}
              <motion.path
                d="M262 178 Q 240 260 232 352"
                fill="none"
                stroke="#ff5a3c"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.75"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={VIEWPORT}
                transition={{ duration: 1.6, ease: EASE, delay: 0.4 }}
              />

              {/* Portland marker */}
              <g>
                <circle cx="262" cy="178" r="26" fill="url(#glowRose)" />
                <circle cx="262" cy="178" r="9" fill="none" stroke="#ff5a3c" strokeWidth="1.5" className="marker-pulse" />
                <circle cx="262" cy="178" r="6" fill="#ff5a3c" />
                <text x="282" y="172" fill="#fff" fontSize="14" fontWeight="700">Portland</text>
                <text x="282" y="189" fill="#9ca3af" fontSize="11">Maine · Home Base</text>
              </g>

              {/* Boston marker */}
              <g>
                <circle cx="232" cy="352" r="26" fill="url(#glowViolet)" />
                <circle cx="232" cy="352" r="9" fill="none" stroke="#e0346f" strokeWidth="1.5" className="marker-pulse" />
                <circle cx="232" cy="352" r="6" fill="#e0346f" />
                <text x="252" y="347" fill="#fff" fontSize="14" fontWeight="700">Boston</text>
                <text x="252" y="364" fill="#9ca3af" fontSize="11">Massachusetts</text>
              </g>
            </svg>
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
