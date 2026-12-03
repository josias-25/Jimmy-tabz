"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "./motion/Reveal";
import { GALLERY_ITEMS, SITE } from "@/lib/site";
import Picture from "./Picture";

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const strip = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const rawProgress = useMotionValue(0);
  const progress = useSpring(rawProgress, { stiffness: 260, damping: 40 });

  const measure = useCallback(() => {
    const el = strip.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    // The track never shows empty: it starts at the share already in view.
    rawProgress.set(max > 0 ? (el.scrollLeft + el.clientWidth) / el.scrollWidth : 1);
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < max - 4);
  }, [rawProgress]);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const page = (dir: 1 | -1) => {
    const el = strip.current;
    const card = el?.querySelector<HTMLElement>("[data-card]");
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + 20) * 2, behavior: "smooth" });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightbox === null) return;
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((i) => (i === null ? null : (i + 1) % GALLERY_ITEMS.length));
      if (e.key === "ArrowLeft") setLightbox((i) => (i === null ? null : (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const current = lightbox === null ? null : GALLERY_ITEMS[lightbox];

  return (
    <section id="gallery" className="frame relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          kicker="Gallery"
          title="Moments from the floor"
          intro="Behind the decks, between sets and on the floor. More photos and clips from weddings, birthdays and club nights are on the way."
        />
        {/* strip controls: arrows for mouse and keyboard users, plus a track
            that shows how far through the strip you are */}
        <div className="mb-5 flex items-center gap-4">
          <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/10" aria-hidden>
            <motion.div className="h-full origin-left bg-gradient-to-r from-rose-500 to-violet-500" style={{ scaleX: progress }} />
          </div>
          <div className="flex gap-2">
            {[
              { dir: -1 as const, label: "Previous photos", icon: "M15 18l-6-6 6-6", enabled: canPrev },
              { dir: 1 as const, label: "Next photos", icon: "M9 18l6-6-6-6", enabled: canNext },
            ].map((b) => (
              <button
                key={b.dir}
                onClick={() => page(b.dir)}
                disabled={!b.enabled}
                aria-label={b.label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-zinc-200 transition-[background-color,border-color,transform,opacity] duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/5 active:scale-95 disabled:pointer-events-none disabled:opacity-30"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d={b.icon} />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* horizontal scroll strip */}
      <RevealGroup
        ref={strip}
        onScroll={measure}
        gap={0.06}
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-6 pb-6 pt-2 lg:px-[max(1.5rem,calc((100vw-80rem)/2))]"
      >
        {GALLERY_ITEMS.map((item, i) => (
          <RevealItem key={item.label} className="shrink-0 snap-center" data-card>
            <button
              onClick={() => setLightbox(i)}
              aria-label={`Open ${item.label} in fullscreen`}
              className={`card-hover group relative block aspect-[3/4] w-64 overflow-hidden rounded-2xl border border-zinc-800 sm:w-72 ${
                item.photo ? "bg-panel" : `bg-gradient-to-br ${item.hue}`
              }`}
            >
              {item.photo ? (
                <Picture
                  photo={item.photo}
                  sizes="(min-width: 640px) 288px, 256px"
                  className="absolute inset-0 h-full w-full object-cover object-[50%_25%] transition-transform duration-700 [transition-timing-function:var(--ease-out)] group-hover:scale-[1.05]"
                />
              ) : (
                <>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.08),transparent_60%)]" aria-hidden />
                  <span
                    className="absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 text-6xl opacity-80 transition-transform duration-700 [transition-timing-function:var(--ease-out)] group-hover:scale-125"
                    aria-hidden
                  >
                    {item.icon}
                  </span>
                </>
              )}
              <span
                className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white opacity-0 backdrop-blur transition-[opacity,transform] duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
                aria-hidden
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                </svg>
                View
              </span>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-5 pt-12 text-left">
                <p className="font-semibold tracking-[-0.02em] text-lg text-white">{item.label}</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-zinc-400">
                  {item.photo ? item.caption : "Photos coming soon"}
                </p>
              </div>
            </button>
          </RevealItem>
        ))}
      </RevealGroup>

      <Reveal className="mt-10 text-center">
        <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-md">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <rect x="2" y="2" width="20" height="20" rx="5" />
            <circle cx="12" cy="12" r="4.5" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
          </svg>
          Follow {SITE.instagramHandle}
        </a>
      </Reveal>

      {/* lightbox */}
      <AnimatePresence>
        {current && lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/92 p-6 backdrop-blur-sm"
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${current.label} — fullscreen view`}
          >
            <motion.div
              initial={{ scale: 0.92, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative flex max-h-[86vh] w-full max-w-lg flex-col items-center justify-center overflow-hidden rounded-2xl border border-zinc-700 ${
                current.photo ? "bg-black" : `aspect-[3/4] bg-gradient-to-br ${current.hue}`
              }`}
            >
              {current.photo ? (
                <Picture
                  photo={current.photo}
                  sizes="(min-width: 560px) 512px, 92vw"
                  priority
                  className="max-h-[86vh] w-full object-contain"
                />
              ) : (
                <>
                  <span className="text-8xl" aria-hidden>{current.icon}</span>
                  <p className="font-semibold tracking-[-0.02em] mt-6 text-2xl text-white">{current.label}</p>
                  <p className="mt-2 px-8 text-center text-xs text-zinc-300">
                    Photos from {current.label.toLowerCase()} are coming soon. Follow {SITE.instagramHandle} in the meantime.
                  </p>
                </>
              )}
              <button
                onClick={() => setLightbox(null)}
                aria-label="Close fullscreen view"
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white transition hover:bg-rose-600"
              >
                ✕
              </button>
              <div className="absolute inset-x-0 bottom-4 flex justify-center gap-4">
                <button
                  onClick={() => setLightbox((lightbox - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)}
                  aria-label="Previous image"
                  className="rounded-full bg-black/50 px-5 py-2 text-sm text-white transition hover:bg-black/80"
                >
                  ← Prev
                </button>
                <button
                  onClick={() => setLightbox((lightbox + 1) % GALLERY_ITEMS.length)}
                  aria-label="Next image"
                  className="rounded-full bg-black/50 px-5 py-2 text-sm text-white transition hover:bg-black/80"
                >
                  Next →
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
