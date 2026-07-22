"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { SITE } from "@/lib/site";

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute left-0 top-1/4 h-96 w-96 rounded-full bg-violet-800/10 blur-[120px]" aria-hidden />
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading kicker="About" title="More Than Music — It's an Experience" />

        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* layered visual collage placeholder — swap for approved portrait/video */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto aspect-[4/5] w-full max-w-md"
          >
            <div className="absolute inset-0 -rotate-3 rounded-2xl border border-violet-700/40 bg-gradient-to-br from-violet-900/30 to-charcoal" aria-hidden />
            <div className="absolute inset-0 rotate-2 rounded-2xl border border-rose-700/40 bg-gradient-to-tr from-rose-900/25 to-charcoal" aria-hidden />
            <div
              className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-zinc-800 bg-panel"
              role="img"
              aria-label="Portrait placeholder for DJ Jimmy Tabz behind the decks — replace with an approved photo"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(124,58,237,0.25),transparent_55%),radial-gradient(circle_at_75%_80%,rgba(225,29,72,0.25),transparent_55%)]" aria-hidden />
              <span className="text-7xl" aria-hidden>🎧</span>
              <p className="font-display mt-6 text-2xl tracking-widest text-white">JIMMY TABURA</p>
              <p className="mt-1 text-xs uppercase tracking-[0.35em] text-zinc-500">a.k.a. DJ Jimmy Tabz</p>
              <p className="absolute bottom-4 px-6 text-center text-[10px] text-zinc-600">
                Replace with an approved portrait or performance clip
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="space-y-5 text-zinc-300"
          >
            <p className="text-lg leading-relaxed">
              <strong className="text-white">DJ Jimmy Tabz</strong> is a professional event and nightlife DJ bringing
              energy, rhythm, and unforgettable moments to dance floors across New England. Known for reading the
              crowd and creating smooth, high-energy sets, he blends Afrobeats, Amapiano, hip-hop, R&amp;B, dancehall,
              Afro-house, international hits, and crowd favorites.
            </p>
            <p className="leading-relaxed">
              He has performed at respected Portland destinations, including{" "}
              <a href={SITE.auraUrl} target="_blank" rel="noopener noreferrer" className="text-rose-400 underline-offset-4 hover:underline">
                AURA Maine
              </a>{" "}
              and New Bujabelle, while also providing professional DJ entertainment for public and private events
              throughout Portland, Maine, Boston, Massachusetts, and surrounding areas.
            </p>
            <ul className="grid gap-3 pt-2 sm:grid-cols-2">
              {[
                "Crowd-first set building",
                "Multicultural music fluency",
                "Professional sound & lighting",
                "Club, concert & event experience",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 rounded-lg border border-zinc-800 bg-panel/60 px-4 py-3 text-sm">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <div className="pt-4">
              <a
                href="#booking"
                className="inline-block rounded-full bg-rose-600 px-7 py-3 text-xs font-semibold uppercase tracking-widest text-white shadow-glow transition hover:bg-rose-500"
              >
                Plan Your Event
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
