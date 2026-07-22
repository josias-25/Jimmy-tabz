"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * Floating booking button (desktop) + sticky bottom booking bar (mobile).
 * Appears after the visitor scrolls past the hero, hides near the form itself.
 */
export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const past = window.scrollY > window.innerHeight * 0.9;
      const booking = document.getElementById("booking");
      let nearForm = false;
      if (booking) {
        const r = booking.getBoundingClientRect();
        nearForm = r.top < window.innerHeight && r.bottom > 0;
      }
      setVisible(past && !nearForm);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* desktop floating button */}
          <motion.a
            key="desktop-cta"
            href="#booking"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-8 right-8 z-40 hidden items-center gap-3 rounded-full bg-rose-600 px-7 py-4 text-sm font-semibold uppercase tracking-widest text-white shadow-glow transition hover:scale-105 hover:bg-rose-500 md:flex"
          >
            <span className="flex h-4 items-end gap-[2px]" aria-hidden>
              {[0, 1, 2].map((i) => (
                <span key={i} className="eq-bar w-[3px] rounded-sm bg-white" style={{ height: "100%", animationDelay: `${i * 140}ms` }} />
              ))}
            </span>
            Book DJ Jimmy Tabz
          </motion.a>

          {/* mobile sticky bar */}
          <motion.div
            key="mobile-cta"
            initial={{ y: 80 }}
            animate={{ y: 0 }}
            exit={{ y: 80 }}
            className="fixed inset-x-0 bottom-0 z-40 border-t border-zinc-800 bg-night/95 p-3 backdrop-blur-md md:hidden"
          >
            <a
              href="#booking"
              className="block rounded-full bg-rose-600 py-3.5 text-center text-sm font-semibold uppercase tracking-widest text-white shadow-glow"
            >
              Book DJ Jimmy Tabz
            </a>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
