"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { SERVICES } from "@/lib/site";

/** 3D tilt card that follows the cursor and reveals detail on hover/focus. */
function ServiceCard({ service, index }: { service: (typeof SERVICES)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("perspective(900px)");
  const [active, setActive] = useState(false);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTransform(`perspective(900px) rotateY(${px * 10}deg) rotateX(${-py * 10}deg) scale(1.02)`);
  };
  const reset = () => {
    setTransform("perspective(900px)");
    setActive(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.1 }}
    >
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseEnter={() => setActive(true)}
        onMouseLeave={reset}
        onFocus={() => setActive(true)}
        onBlur={reset}
        tabIndex={0}
        role="article"
        aria-label={service.title}
        style={{ transform, transition: "transform 0.18s ease-out" }}
        className="group relative h-full overflow-hidden rounded-2xl border border-zinc-800 bg-panel p-7 outline-none focus-visible:border-cyan-400"
      >
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-rose-600/0 via-transparent to-violet-600/0 transition-all duration-500 group-hover:from-rose-600/10 group-hover:to-violet-600/15"
          aria-hidden
        />
        <span className="text-4xl" aria-hidden>
          {service.icon}
        </span>
        <h3 className="font-display mt-5 text-2xl tracking-wide text-white">{service.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">{service.short}</p>
        <div
          className={`grid transition-all duration-500 ${active ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
        >
          <div className="overflow-hidden">
            <p className="border-t border-zinc-800 pt-4 text-sm leading-relaxed text-zinc-300">{service.more}</p>
            <a
              href="#booking"
              className="mt-4 inline-block text-xs font-semibold uppercase tracking-[0.25em] text-rose-400 transition hover:text-rose-300"
            >
              Check Availability →
            </a>
          </div>
        </div>
      </div>
    </motion.div>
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
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.title} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
