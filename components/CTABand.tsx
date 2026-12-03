"use client";

import Link from "next/link";
import { Reveal, SplitWords } from "./motion/Reveal";
import { SITE } from "@/lib/site";

/** Closing call to action at the foot of each page. */
export default function CTABand({
  title = "Ready to plan your night?",
  text = "Send your date and a few details. Jimmy will get back to you with availability and a plan for your crowd.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="frame relative isolate py-20 text-center sm:py-24" aria-label="Book DJ Jimmy Tabz">
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_50%_120%,rgba(255,90,60,0.28),transparent_70%),radial-gradient(40%_60%_at_15%_0%,rgba(176,30,80,0.18),transparent_70%)]"
        aria-hidden
      />
      <div className="mx-auto max-w-2xl px-6">
        <h2 className="text-[clamp(2rem,4.6vw,3.2rem)] font-semibold leading-[1.04] tracking-[-0.03em] [text-wrap:balance]">
          <SplitWords text={title} wordClassName="text-verra" />
        </h2>
        <Reveal delay={0.15}>
          <p className="mx-auto mt-4 max-w-xl text-[16px] leading-relaxed text-white/60">{text}</p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Link href="/booking" className="btn btn-primary btn-lg btn-attn">
              Book DJ Jimmy <span className="nudge" aria-hidden>→</span>
            </Link>
            <a href={`tel:${SITE.phone}`} className="btn btn-ghost btn-lg">
              Call {SITE.phoneDisplay}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
