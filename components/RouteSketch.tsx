"use client";

import { motion } from "framer-motion";
import { EASE, VIEWPORT } from "@/lib/motion";

/**
 * Drawn (not to scale) New England coast with Portland, ME and Boston, MA.
 * Shown when the visitor's browser won't load the Google Map.
 */
export default function RouteSketch({ className = "" }: { className?: string }) {
  return (
      <svg
        viewBox="0 0 400 460"
        className={className}
        role="img"
        aria-label="Stylized map of the New England coast with glowing markers over Portland, Maine and Boston, Massachusetts"
      >
        <defs>
          <linearGradient id="landGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#17171d" />
            <stop offset="100%" stopColor="#101014" />
          </linearGradient>
          <radialGradient id="glowRose" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#ff5a3c" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#ff5a3c" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="glowViolet" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#e0346f" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#e0346f" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* abstract coastline */}
        <path
          d="M110 20 L180 15 L230 60 L250 120 L290 160 L285 210 L310 250 L300 300 L330 330 L310 370 L340 400 L300 440 L200 445 L120 430 L95 380 L110 320 L90 260 L105 200 L85 140 L110 80 Z"
          fill="url(#landGrad)"
          stroke="#2c2c36"
          strokeWidth="1.5"
        />
        {/* dotted texture */}
        {Array.from({ length: 90 }).map((_, i) => {
          const x = 110 + ((i * 37) % 180);
          const y = 45 + ((i * 53) % 380);
          return <circle key={i} cx={x} cy={y} r="1.1" fill="#26262e" />;
        })}

        {/* route line Portland → Boston */}
        <motion.path
          d="M262 178 Q 240 260 232 352"
          fill="none"
          stroke="#ff5a3c"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.75"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={VIEWPORT}
          transition={{ duration: 1.6, ease: EASE, delay: 0.4 }}
        />

        {/* Portland marker */}
        <g>
          <circle cx="262" cy="178" r="26" fill="url(#glowRose)" />
          <circle cx="262" cy="178" r="9" fill="none" stroke="#ff5a3c" strokeWidth="1.5" className="marker-pulse" />
          <circle cx="262" cy="178" r="6" fill="#ff5a3c" />
          <text x="282" y="172" fill="#fff" fontSize="14" fontWeight="700">Portland</text>
          <text x="282" y="189" fill="#9ca3af" fontSize="11">Maine · Home Base</text>
        </g>

        {/* Boston marker */}
        <g>
          <circle cx="232" cy="352" r="26" fill="url(#glowViolet)" />
          <circle cx="232" cy="352" r="9" fill="none" stroke="#e0346f" strokeWidth="1.5" className="marker-pulse" />
          <circle cx="232" cy="352" r="6" fill="#e0346f" />
          <text x="252" y="347" fill="#fff" fontSize="14" fontWeight="700">Boston</text>
          <text x="252" y="364" fill="#9ca3af" fontSize="11">Massachusetts</text>
        </g>
      </svg>
  );
}
