"use client";

import Link from "next/link";
import SectionHeading from "./SectionHeading";
import { RevealGroup, RevealItem } from "./motion/Reveal";
import Picture from "./Picture";
import { GENRES, PHOTOS, SERVICES, SITE } from "@/lib/site";

const arrow = (
  <span
    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-black/30 backdrop-blur transition-[transform,background-color,border-color] duration-500 [transition-timing-function:var(--ease-out)] group-hover:translate-x-1 group-hover:border-white/50 group-hover:bg-white/10"
    aria-hidden
  >
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  </span>
);

function Caption({ kicker, title, text }: { kicker: string; title: string; text: string }) {
  return (
    <div className="relative mt-auto flex items-end justify-between gap-4 p-6">
      <div>
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/55">{kicker}</p>
        <h3 className="mt-1.5 text-[24px] font-semibold tracking-[-0.02em] text-white">{title}</h3>
        <p className="mt-1 max-w-xs text-sm leading-relaxed text-white/65">{text}</p>
      </div>
      {arrow}
    </div>
  );
}

const card =
  "card-hover group relative flex h-full min-h-[230px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-panel";

/** Homepage map of the site: one card per page. */
export default function Explore() {
  return (
    <section id="explore" className="frame relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          kicker="Explore"
          title="Everything for your event"
          intro="Meet Jimmy, browse what he offers, hear the sound and see him at work. Then pick your date."
        />

        <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:auto-rows-[250px] lg:grid-cols-3" gap={0.07}>
          <RevealItem className="sm:row-span-2">
            <Link href="/about" className={`${card} min-h-[420px]`}>
              <Picture
                photo={PHOTOS.portrait}
                sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                className="absolute inset-0 h-full w-full object-cover object-[50%_25%] transition-transform duration-700 [transition-timing-function:var(--ease-out)] group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" aria-hidden />
              <Caption kicker="About" title="Meet Jimmy" text="The DJ behind the decks: his story, his sound and the rooms he plays." />
            </Link>
          </RevealItem>

          <RevealItem>
            <Link href="/services" className={card}>
              <div className="pointer-events-none absolute right-6 top-6 flex" aria-hidden>
                {SERVICES.slice(0, 4).map((s, i) => (
                  <span
                    key={s.title}
                    className="-ml-8 h-20 w-20 rounded-md border border-white/10 shadow-[0_12px_30px_-10px_rgba(0,0,0,0.9)] transition-transform duration-500 [transition-timing-function:var(--ease-out)] first:ml-0 group-hover:-translate-y-1"
                    style={{ background: s.color, transform: `rotate(${(i - 1.5) * 6}deg)`, transitionDelay: `${i * 40}ms` }}
                  />
                ))}
              </div>
              <Caption kicker="Services" title="What Jimmy plays" text="Weddings, clubs, concerts, birthdays, graduations and more." />
            </Link>
          </RevealItem>

          <RevealItem className="sm:row-span-2">
            <Link href="/gallery" className={`${card} min-h-[420px]`}>
              <Picture
                photo={PHOTOS.liveDecks}
                sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                className="absolute inset-0 h-full w-full object-cover object-[50%_30%] transition-transform duration-700 [transition-timing-function:var(--ease-out)] group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" aria-hidden />
              <Caption kicker="Gallery" title="Moments from the floor" text="Behind the decks, between sets and on the floor." />
            </Link>
          </RevealItem>

          <RevealItem>
            <Link href="/music" className={card}>
              <div className="pointer-events-none absolute inset-x-6 top-5 flex flex-wrap gap-1.5" aria-hidden>
                {GENRES.slice(0, 6).map((g) => (
                  <span key={g.name} className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 text-[11px] text-white/70">
                    {g.name}
                  </span>
                ))}
              </div>
              <Caption kicker="Music" title="Hear the sound" text="Afrobeats, Amapiano, hip-hop, R&B, dancehall, Afro-house." />
            </Link>
          </RevealItem>

          <RevealItem className="sm:col-span-2">
            <Link href="/events" className={`${card} bg-[radial-gradient(70%_120%_at_85%_10%,rgba(176,30,80,0.28),transparent_60%)]`}>
              <div className="pointer-events-none absolute right-8 top-7 flex items-center gap-6 text-sm text-white/70" aria-hidden>
                {["Portland, ME", "Boston, MA"].map((c, i) => (
                  <span key={c} className="flex items-center gap-2">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="marker-pulse absolute inset-0 rounded-full" style={{ background: i ? "#e0346f" : "#ff5a3c" }} />
                      <span className="relative h-2.5 w-2.5 rounded-full" style={{ background: i ? "#e0346f" : "#ff5a3c" }} />
                    </span>
                    {c}
                  </span>
                ))}
              </div>
              <Caption kicker="Events" title="Where Jimmy plays" text="Performance highlights and the New England areas he covers." />
            </Link>
          </RevealItem>

          <RevealItem>
            <Link
              href="/booking"
              className="group relative flex h-full min-h-[230px] flex-col overflow-hidden rounded-2xl bg-[#fffaf6] text-[#0b0b0c] transition-[transform,box-shadow] duration-500 [transition-timing-function:var(--ease-out)] hover:-translate-y-1 hover:shadow-[0_20px_50px_-15px_rgba(255,122,76,0.55)]"
            >
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(255,122,76,0.45),transparent_70%)]" aria-hidden />
              <div className="relative mt-auto flex items-end justify-between gap-4 p-6">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-black/50">Booking</p>
                  <h3 className="mt-1.5 text-[24px] font-semibold tracking-[-0.02em]">Check your date</h3>
                  <p className="mt-1 text-sm text-black/60">Request availability or call {SITE.phoneDisplay}.</p>
                </div>
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0b0b0c] text-white transition-transform duration-500 [transition-timing-function:var(--ease-out)] group-hover:translate-x-1"
                  aria-hidden
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </div>
            </Link>
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  );
}
