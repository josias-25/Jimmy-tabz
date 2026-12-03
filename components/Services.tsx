"use client";

import { useRef, useState } from "react";
import SectionHeading from "./SectionHeading";
import { RevealGroup, RevealItem } from "./motion/Reveal";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { SERVICES } from "@/lib/site";

/** 3D tilt card that follows the cursor and reveals detail on hover or focus. */
function ServiceCard({ service }: { service: (typeof SERVICES)[number] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const [transform, setTransform] = useState("perspective(900px)");
  const [active, setActive] = useState(false);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el || reduced) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTransform(`perspective(900px) rotateY(${px * 9}deg) rotateX(${-py * 9}deg) translateY(-4px)`);
  };
  const reset = () => {
    setTransform("perspective(900px)");
    setActive(false);
  };
  // Keep the card open while focus moves to its own "Check Availability" link.
  const onBlur = (e: React.FocusEvent) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) reset();
  };

  return (
    <RevealItem>
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseEnter={() => setActive(true)}
        onMouseLeave={reset}
        onFocus={() => setActive(true)}
        onBlur={onBlur}
        tabIndex={0}
        role="article"
        aria-label={service.title}
        style={{ transform, transition: "transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)" }}
        className="card-hover group overflow-hidden rounded-2xl border border-zinc-800 bg-panel p-7 outline-none focus-visible:border-cyan-400"
      >
        <span
          className="inline-flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-3xl transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
          aria-hidden
        >
          {service.icon}
        </span>
        <h3 className="font-display mt-5 text-2xl tracking-wide text-white">{service.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">{service.short}</p>
        <div
          className={`reveal-on-hover grid transition-all duration-500 ${
            active ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <p className="border-t border-zinc-800 pt-4 text-sm leading-relaxed text-zinc-300">{service.more}</p>
            <a
              href="#booking"
              className="mt-4 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.25em] text-rose-400 transition-colors hover:text-rose-300"
            >
              Check Availability <span className="nudge" aria-hidden>→</span>
            </a>
          </div>
        </div>
        {!active && (
          <p className="mt-5 text-[10px] uppercase tracking-[0.3em] text-zinc-600 [@media(hover:none)]:hidden" aria-hidden>
            Details on hover
          </p>
        )}
      </div>
    </RevealItem>
  );
}

export default function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute right-0 top-10 h-96 w-96 rounded-full bg-rose-800/10 blur-[130px]" aria-hidden />
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          kicker="Services"
          title="Built for Every Kind of Night"
          intro="From packed nightclub floors to once-in-a-lifetime receptions — each booking is planned around your crowd, your venue and your moment."
        />
        <RevealGroup className="grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3" gap={0.08}>
          {SERVICES.map((s) => (
            <ServiceCard key={s.title} service={s} />
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
