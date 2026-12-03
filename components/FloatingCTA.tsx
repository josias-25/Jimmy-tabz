"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { EASE } from "@/lib/motion";
import { SITE } from "@/lib/site";
import Link from "next/link";

/**
 * Floating booking button (desktop) + sticky booking bar with a call button
 * (mobile). Appears once the visitor scrolls (past the hero on the homepage),
 * steps aside while a booking form is on screen, and stays off the booking page.
 */
export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === "/booking") {
      setVisible(false);
      return;
    }
    const onScroll = () => {
      const past = window.scrollY > (pathname === "/" ? window.innerHeight * 0.9 : 320);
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
  }, [pathname]);

  return (
    <AnimatePresence>
      {visible && (
        <>
          <motion.div
            key="desktop-cta"
            initial={{ opacity: 0, y: 24, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.9 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="fixed bottom-8 right-8 z-40 hidden md:block"
          >
            <Link href="/booking" className="btn btn-primary btn-lg btn-attn">
              <span className="flex h-4 items-end gap-[2px]" aria-hidden>
                {[0, 1, 2].map((i) => (
                  <span key={i} className="eq-bar w-[3px] rounded-sm bg-[#0b0b0c]" style={{ height: "100%", animationDelay: `${i * 140}ms` }} />
                ))}
              </span>
              Book DJ Jimmy Tabz
            </Link>
          </motion.div>

          <motion.div
            key="mobile-cta"
            initial={{ y: 90 }}
            animate={{ y: 0 }}
            exit={{ y: 90 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-night/90 px-3 pt-3 backdrop-blur-xl md:hidden"
            style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom, 0px))" }}
          >
            <div className="flex gap-2">
              <Link href="/booking" className="btn btn-primary btn-md flex-1">
                Book DJ Jimmy
              </Link>
              <a href={`tel:${SITE.phone}`} className="btn btn-ghost btn-md" aria-label={`Call ${SITE.phoneDisplay}`}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
                </svg>
                Call
              </a>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
