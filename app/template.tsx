"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { EASE } from "@/lib/motion";

let hasNavigated = false;

/**
 * Page transition: routes fade in when the visitor moves between pages.
 * The first load is left alone so server-rendered content paints at once.
 * Opacity only — a transform here would re-anchor the fixed header and
 * overlays to this wrapper while it animates.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const [animate] = useState(() => typeof window !== "undefined" && hasNavigated);
  useEffect(() => {
    hasNavigated = true;
  }, []);

  return (
    <motion.div
      initial={animate ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
