"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { useCanRun3D } from "@/lib/hooks";
import BrandVideo from "./BrandVideo";

const HeroScene = dynamic(() => import("./three/HeroScene"), {
  ssr: false,
  loading: () => <HeroFallback />,
});

/**
 * Looping brand-logo backdrop for devices that skip the 3D scene — the same
 * gold signature motion the WebGL hero shows on its LED wall.
 */
function VideoBackdrop() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      <BrandVideo loop className="h-full w-full scale-105 object-cover opacity-70" />
      {/* keep the footage from competing with the headline */}
      <div className="absolute inset-0 bg-night/45" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(8,8,10,0.92)_95%)]" />
    </div>
  );
}

/** CSS-only stand-in for lower-powered devices and while the 3D scene loads. */
function HeroFallback() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-night" aria-hidden>
      <VideoBackdrop />
      <div className="absolute -left-1/4 top-0 h-[70%] w-[70%] rounded-full bg-rose-700/20 blur-[130px]" />
      <div className="absolute -right-1/4 bottom-0 h-[70%] w-[70%] rounded-full bg-violet-700/20 blur-[130px]" />
      {/* CSS vinyl */}
      <div className="spin-slow absolute left-1/2 top-1/2 h-[42vmin] w-[42vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-zinc-800 bg-[repeating-radial-gradient(circle,#0d0d11_0px,#0d0d11_6px,#16161c_7px)] opacity-60">
        <div className="absolute left-1/2 top-1/2 h-[30%] w-[30%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-700/80" />
        <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-zinc-300" />
      </div>
      {/* CSS equalizer */}
      <div className="absolute inset-x-0 bottom-0 flex h-40 items-end justify-center gap-1 opacity-40">
        {Array.from({ length: 48 }).map((_, i) => (
          <span
            key={i}
            className="eq-bar w-1.5 rounded-t bg-gradient-to-t from-rose-600 to-violet-500"
            style={{ height: `${20 + Math.abs(Math.sin(i * 0.7)) * 80}%`, animationDelay: `${(i % 8) * 110}ms` }}
          />
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  const can3D = useCanRun3D();

  return (
    <section id="home" className="vignette relative flex min-h-[100svh] items-center justify-center overflow-hidden">
      {can3D ? <HeroScene /> : <HeroFallback />}

      {/* gradient legibility layer */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night via-night/10 to-night/45" aria-hidden />
      {/* focused scrim directly behind the headline block so the gold wall
          never costs the copy its contrast */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_52%,rgba(8,8,10,0.72),transparent_75%)]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6 pt-24 text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mb-4 text-xs uppercase tracking-[0.45em] text-zinc-400"
        >
          Portland, Maine · Boston, Massachusetts · New England
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.35, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-glow text-[13vw] leading-[0.95] tracking-wide text-white sm:text-8xl lg:text-9xl"
        >
          DJ JIMMY <span className="text-rose-500">TABZ</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mx-auto mt-6 max-w-xl text-lg font-light text-zinc-200 sm:text-xl"
        >
          Turning every celebration into an unforgettable experience.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mx-auto mt-3 max-w-2xl text-sm text-zinc-400"
        >
          Professional DJ serving Portland, Maine, Boston, Massachusetts, and surrounding New England communities.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#booking"
            className="rounded-full bg-rose-600 px-8 py-3.5 text-sm font-semibold uppercase tracking-widest text-white shadow-glow transition hover:scale-[1.03] hover:bg-rose-500"
          >
            Book DJ Jimmy
          </a>
          <a
            href="#experience"
            className="rounded-full border border-zinc-600 px-8 py-3.5 text-sm font-semibold uppercase tracking-widest text-zinc-200 backdrop-blur transition hover:border-violet-500 hover:text-white hover:shadow-glow-purple"
          >
            Watch the Experience
          </a>
          <a
            href="#performances"
            className="rounded-full border border-transparent px-8 py-3.5 text-sm font-semibold uppercase tracking-widest text-zinc-400 transition hover:text-white"
          >
            View Upcoming Events
          </a>
        </motion.div>
      </div>

      {/* scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-zinc-400 transition hover:text-white"
      >
        <span className="text-[10px] uppercase tracking-[0.4em]">Enter the Experience</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          aria-hidden
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </motion.span>
      </motion.a>
    </section>
  );
}
