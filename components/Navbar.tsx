"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { NAV_LINKS, SITE } from "@/lib/site";
import { EASE, stagger } from "@/lib/motion";
import SoundToggle from "./SoundToggle";

/** Which nav section is in the middle band of the viewport right now. */
function useActiveSection() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 40, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
        scrolled || open ? "bg-night/75 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.9)] backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 transition-[padding] duration-500 ${
          scrolled ? "py-2.5" : "py-4"
        }`}
        aria-label="Main navigation"
      >
        <a href="#home" className="group font-display text-xl tracking-widest text-white">
          DJ&nbsp;<span className="text-rose-500 transition-colors group-hover:text-rose-400">JIMMY</span>&nbsp;TABZ
        </a>

        {/* frosted pill with a highlight that slides to the current section */}
        <ul className="hidden items-center rounded-full border border-white/10 bg-white/[0.04] p-1 backdrop-blur-md xl:flex">
          {NAV_LINKS.map((l) => {
            const isActive = active === l.href.slice(1);
            return (
              <li key={l.href} className="relative">
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-white/10 ring-1 ring-white/15"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    aria-hidden
                  />
                )}
                <a
                  href={l.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative block rounded-full px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors xl:px-4 ${
                    isActive ? "text-white" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <SoundToggle />
          <a href="#booking" className="btn btn-primary btn-sm btn-attn hidden sm:inline-flex">
            Book Now
          </a>
          <button
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full transition-colors hover:bg-white/5 xl:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <span className={`h-0.5 w-6 bg-white transition-transform duration-300 ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`h-0.5 w-6 bg-white transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-6 bg-white transition-transform duration-300 ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </div>
      </nav>

      {/* reading progress */}
      <motion.div
        style={{ scaleX: progress }}
        className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-rose-500 via-fuchsia-500 to-cyan-400"
        aria-hidden
      />

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="overflow-hidden border-t border-white/10 xl:hidden"
          >
            <motion.ul initial="hidden" animate="show" variants={stagger(0.04, 0.05)} className="flex flex-col px-6 pt-3">
              {NAV_LINKS.map((l) => {
                const isActive = active === l.href.slice(1);
                return (
                  <motion.li
                    key={l.href}
                    variants={{ hidden: { opacity: 0, x: -12 }, show: { opacity: 1, x: 0, transition: { ease: EASE } } }}
                  >
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive ? "true" : undefined}
                      className={`flex items-center justify-between border-b border-white/5 py-3.5 text-sm uppercase tracking-[0.18em] transition-colors ${
                        isActive ? "text-white" : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      {l.label}
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-rose-500" aria-hidden />}
                    </a>
                  </motion.li>
                );
              })}
            </motion.ul>
            <div className="grid grid-cols-2 gap-3 px-6 pb-6 pt-5">
              <a href="#booking" onClick={() => setOpen(false)} className="btn btn-primary btn-md">
                Book Now
              </a>
              <a href={`tel:${SITE.phone}`} className="btn btn-ghost btn-md">
                Call
              </a>
              <p className="col-span-2 text-center text-xs text-zinc-500">{SITE.phoneDisplay}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
