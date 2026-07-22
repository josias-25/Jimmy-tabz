"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { GALLERY_ITEMS, SITE } from "@/lib/site";

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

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

  return (
    <section id="gallery" className="relative bg-charcoal/50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          kicker="Gallery"
          title="Moments From the Floor"
          intro="Crowds, booths, lights and celebrations. These frames are placeholders — they'll be replaced with approved photos and clips supplied by DJ Jimmy Tabz."
        />
      </div>

      {/* horizontal scroll strip */}
      <div className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 lg:px-[max(1.5rem,calc((100vw-80rem)/2))]">
        {GALLERY_ITEMS.map((item, i) => (
          <motion.button
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
            onClick={() => setLightbox(i)}
            aria-label={`Open ${item.label} in fullscreen`}
            className={`group relative aspect-[3/4] w-64 shrink-0 snap-center overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-br ${item.hue} transition-transform duration-300 hover:-translate-y-2 sm:w-72`}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.08),transparent_60%)]" aria-hidden />
            <span className="absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 text-6xl opacity-80 transition-transform duration-500 group-hover:scale-110" aria-hidden>
              {item.icon}
            </span>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-5 text-left">
              <p className="font-display text-lg tracking-wide text-white">{item.label}</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-zinc-400">Placeholder — approved media pending</p>
            </div>
          </motion.button>
        ))}
      </div>

      <div className="mt-10 text-center">
        <a
          href={SITE.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 rounded-full border border-zinc-700 px-8 py-3.5 text-sm font-semibold uppercase tracking-widest text-white transition hover:border-fuchsia-500 hover:shadow-glow-purple"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <rect x="2" y="2" width="20" height="20" rx="5" />
            <circle cx="12" cy="12" r="4.5" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
          </svg>
          Follow {SITE.instagramHandle}
        </a>
      </div>

      {/* lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/92 p-6 backdrop-blur-sm"
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${GALLERY_ITEMS[lightbox].label} — fullscreen view`}
          >
            <motion.div
              initial={{ scale: 0.92, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative flex aspect-[3/4] max-h-[82vh] w-full max-w-lg flex-col items-center justify-center rounded-2xl border border-zinc-700 bg-gradient-to-br ${GALLERY_ITEMS[lightbox].hue}`}
            >
              <span className="text-8xl" aria-hidden>{GALLERY_ITEMS[lightbox].icon}</span>
              <p className="font-display mt-6 text-2xl tracking-wide text-white">{GALLERY_ITEMS[lightbox].label}</p>
              <p className="mt-2 px-8 text-center text-xs text-zinc-300">
                Placeholder frame — approved photos and videos from {SITE.instagramHandle} will appear here.
              </p>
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
