"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "./motion/Reveal";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { PHOTOS, SITE } from "@/lib/site";
import Picture from "./Picture";
import Link from "next/link";

const STRENGTHS = [
  "Crowd-first set building",
  "Multicultural music fluency",
  "Professional sound & lighting",
  "Club, concert & event experience",
];

export default function About() {
  const collage = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  // The back panel and the portrait drift at different speeds as the section
  // scrolls, giving the collage a little depth.
  const { scrollYProgress } = useScroll({ target: collage, offset: ["start end", "end start"] });
  const backA = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [40, -40]);
  const backB = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-30, 30]);

  return (
    <section id="about" className="frame relative py-24 sm:py-32">
      <div className="pointer-events-none absolute left-0 top-1/4 h-96 w-96 rounded-full bg-violet-800/10 blur-[120px]" aria-hidden />
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading kicker="About" title="More than music — it's an experience" />

        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* photo collage: the live shot, with the portrait overlapping it */}
          <Reveal y={40} className="mx-auto w-full max-w-md max-lg:pb-10">
            <div ref={collage} className="relative aspect-[4/5] w-full">
              <motion.div
                style={{ y: backA, rotate: -3 }}
                className="absolute inset-0 rounded-2xl border border-rose-700/35 bg-gradient-to-br from-rose-900/25 to-charcoal"
                aria-hidden
              />
              <div className="relative h-full w-full overflow-hidden rounded-2xl border border-white/10 bg-panel">
                <Picture
                  photo={PHOTOS.liveDecks}
                  sizes="(min-width: 1024px) 448px, 90vw"
                  className="h-full w-full object-cover object-[50%_30%]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" aria-hidden />
                <p className="absolute bottom-4 left-5 text-[11px] font-medium uppercase tracking-[0.22em] text-white/75">
                  Jimmy Tabura · live
                </p>
              </div>
              <motion.div
                style={{ y: backB, rotate: 3 }}
                className="absolute -bottom-10 -right-4 w-[38%] overflow-hidden rounded-xl border border-white/15 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.85)] sm:-right-10"
              >
                <Picture photo={PHOTOS.portrait} sizes="180px" className="aspect-[2/3] w-full object-cover" />
              </motion.div>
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
              <Link href="/booking" className="btn btn-primary btn-md">
                Plan Your Event <span className="nudge" aria-hidden>→</span>
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
