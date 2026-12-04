"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { NAV_LINKS, SITE } from "@/lib/site";
import { EASE, stagger } from "@/lib/motion";
import SoundToggle from "./SoundToggle";
import { replayIntro } from "./IntroLoader";

/** The nav link for the current page ("/" only matches the homepage). */
function useActivePage() {
  const pathname = usePathname() ?? "/";
  const match = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));
  return NAV_LINKS.find((l) => match(l.href))?.href ?? null;
}

/** Record mark: a disc with its centre label and a tonearm. */
function Mark() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
      <circle cx="11" cy="13" r="8.5" />
      <circle cx="11" cy="13" r="2.4" />
      <path d="M17.5 3.5 21 2M17.5 3.5l-3.2 7" strokeLinecap="round" />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActivePage();
  const pathname = usePathname();
  const onHome = pathname === "/";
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

  // Close the menu once the next page is showing.
  useEffect(() => setOpen(false), [pathname]);

  // Only the homepage has the hero frame for the nav to sit in.
  const docked = scrolled || open || !onHome;

  return (
    // At the top of the homepage the nav sits inside the hero frame (Verra);
    // elsewhere, and once the page scrolls, it is a full-width frosted bar.
    <header
      className={`fixed z-50 transition-[top,left,right,background-color,box-shadow,border-radius] duration-500 [transition-timing-function:var(--ease-out)] ${
        docked
          ? "inset-x-0 top-0 rounded-none bg-black/70 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.9)] backdrop-blur-xl"
          : "inset-x-[5vw] top-[7.2vh] rounded-t-[18px] bg-transparent max-md:inset-x-[10px] max-md:top-[10px]"
      }`}
    >
      <nav
        className={`mx-auto flex items-center justify-between gap-4 transition-[padding] duration-500 ${
          docked ? "max-w-7xl px-5 py-2.5" : "px-6 py-5 max-md:px-4 max-md:py-4"
        }`}
        aria-label="Main navigation"
      >
        <Link
          href="/"
          onClick={() => replayIntro()}
          aria-label="DJ Jimmy Tabz — home, plays the intro"
          title="Play the intro"
          className="flex items-center gap-2.5 text-white transition-opacity hover:opacity-80"
        >
          <Mark />
          <span className="text-[17px] font-medium tracking-[-0.01em]">DJ Jimmy Tabz</span>
        </Link>

        <div className="flex items-center gap-1">
          {/* frosted pill with a highlight that slides to the current section */}
          <ul className="hidden h-9 items-center rounded-lg bg-[rgba(150,150,150,0.22)] p-1 backdrop-blur-[14px] xl:flex">
            {NAV_LINKS.map((l) => {
              const isActive = active === l.href;
              return (
                <li key={l.href} className="relative h-full">
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-md bg-white/15"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      aria-hidden
                    />
                  )}
                  <Link
                    href={l.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative flex h-full items-center rounded-md px-3 text-[13.5px] transition-colors ${
                      isActive ? "text-white" : "text-white/70 hover:text-white"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="ml-1 flex items-center gap-2">
            <SoundToggle />
            <Link href="/booking" className="btn btn-primary btn-sm btn-attn hidden sm:inline-flex">
              Book now
            </Link>
            <button
              className="flex h-9 w-9 flex-col items-center justify-center gap-[5px] rounded-lg bg-[rgba(150,150,150,0.22)] backdrop-blur-[14px] transition-colors hover:bg-[rgba(150,150,150,0.34)] xl:hidden"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span className={`h-[1.5px] w-4 bg-white transition-transform duration-300 ${open ? "translate-y-[6.5px] rotate-45" : ""}`} />
              <span className={`h-[1.5px] w-4 bg-white transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
              <span className={`h-[1.5px] w-4 bg-white transition-transform duration-300 ${open ? "-translate-y-[6.5px] -rotate-45" : ""}`} />
            </button>
          </div>
        </div>
      </nav>

      {/* reading progress */}
      <motion.div
        style={{ scaleX: progress }}
        className={`absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-[#b01e50] via-[#ff3850] to-[#ff7a4c] transition-opacity ${
          docked ? "opacity-100" : "opacity-0"
        }`}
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
                const isActive = active === l.href;
                return (
                  <motion.li
                    key={l.href}
                    variants={{ hidden: { opacity: 0, x: -12 }, show: { opacity: 1, x: 0, transition: { ease: EASE } } }}
                  >
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex items-center justify-between border-b border-white/[0.06] py-3.5 text-[17px] transition-colors ${
                        isActive ? "text-white" : "text-white/60 hover:text-white"
                      }`}
                    >
                      {l.label}
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#ff7a4c]" aria-hidden />}
                    </Link>
                  </motion.li>
                );
              })}
            </motion.ul>
            <div className="grid grid-cols-2 gap-2.5 px-6 pb-6 pt-5">
              <Link href="/booking" onClick={() => setOpen(false)} className="btn btn-primary btn-md">
                Book now
              </Link>
              <a href={`tel:${SITE.phone}`} className="btn btn-ghost btn-md">
                Call
              </a>
              <p className="col-span-2 text-center text-xs text-white/45">{SITE.phoneDisplay}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
