"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "./motion/Reveal";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { SITE } from "@/lib/site";

const STRENGTHS = [
  "Crowd-first set building",
  "Multicultural music fluency",
  "Professional sound & lighting",
  "Club, concert & event experience",
];

export default function About() {
  const collage = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  // The two back panels drift at different speeds as the section scrolls,
  // giving the portrait frame a little depth.
  const { scrollYProgress } = useScroll({ target: collage, offset: ["start end", "end start"] });
  const backA = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [40, -40]);
  const backB = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-30, 30]);

  return (
    <section id="about" className="frame relative py-24 sm:py-32">
      <div className="pointer-events-none absolute left-0 top-1/4 h-96 w-96 rounded-full bg-violet-800/10 blur-[120px]" aria-hidden />
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading kicker="About" title="More than music — it's an experience" />

        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* layered visual collage placeholder — swap for approved portrait/video */}
          <Reveal y={40} className="mx-auto w-full max-w-md">
            <div ref={collage} className="relative aspect-[4/5] w-full">
              <motion.div
                style={{ y: backA, rotate: -3 }}
                className="absolute inset-0 rounded-2xl border border-violet-700/40 bg-gradient-to-br from-violet-900/30 to-charcoal"
                aria-hidden
              />
              <motion.div
                style={{ y: backB, rotate: 2 }}
                className="absolute inset-0 rounded-2xl border border-rose-700/40 bg-gradient-to-tr from-rose-900/25 to-charcoal"
                aria-hidden
              />
              <div
                className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-zinc-800 bg-panel"
                role="img"
                aria-label="Portrait placeholder for DJ Jimmy Tabz behind the decks — replace with an approved photo"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(124,58,237,0.25),transparent_55%),radial-gradient(circle_at_75%_80%,rgba(225,29,72,0.25),transparent_55%)]" aria-hidden />
                <span className="text-7xl" aria-hidden>🎧</span>
                <p className="font-semibold tracking-[-0.02em] mt-6 text-2xl text-white">JIMMY TABURA</p>
                <p className="mt-1 text-xs uppercase tracking-[0.35em] text-zinc-500">a.k.a. DJ Jimmy Tabz</p>
                <p className="absolute bottom-4 px-6 text-center text-[10px] text-zinc-600">
                  Replace with an approved portrait or performance clip
                </p>
              </div>
            </div>
          </Reveal>

          <div className="space-y-5 text-zinc-300">
            <Reveal>
              <p className="text-lg leading-relaxed">
                <strong className="text-white">DJ Jimmy Tabz</strong> is a professional event and nightlife DJ bringing
                energy, rhythm, and unforgettable moments to dance floors across New England. Known for reading the
                crowd and creating smooth, high-energy sets, he blends Afrobeats, Amapiano, hip-hop, R&amp;B, dancehall,
                Afro-house, international hits, and crowd favorites.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="leading-relaxed">
                He has performed at respected Portland destinations, including{" "}
                <a href={SITE.auraUrl} target="_blank" rel="noopener noreferrer" className="link-draw text-rose-400 hover:text-rose-300">
                  AURA Maine
                </a>{" "}
                and New Bujabelle, while also providing professional DJ entertainment for public and private events
                throughout Portland, Maine, Boston, Massachusetts, and surrounding areas.
              </p>
            </Reveal>
            <RevealGroup className="grid gap-3 pt-2 sm:grid-cols-2" gap={0.07}>
              {STRENGTHS.map((item) => (
                <RevealItem key={item}>
                  <div className="card-hover flex h-full items-center gap-3 rounded-lg border border-zinc-800 bg-panel/60 px-4 py-3 text-sm">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" aria-hidden />
                    {item}
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
            <Reveal delay={0.15} className="pt-4">
              <a href="#booking" className="btn btn-primary btn-md">
                Plan Your Event <span className="nudge" aria-hidden>→</span>
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
