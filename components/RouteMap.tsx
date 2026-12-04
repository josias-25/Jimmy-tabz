"use client";

import { useEffect, useState } from "react";
import DrawnRouteMap from "./map/DrawnRouteMap";

/**
 * Google Map of the Portland, ME → Boston, MA route (cities only — no
 * private address). With NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY set (a free Maps
 * Embed API key) it uses Google's official embed; without one, Google's
 * keyless embed.
 *
 * Some pages and browsers refuse to load Google inside a site (a content
 * security policy, a privacy blocker). Rather than leave a broken box, the
 * map then falls back to a Google-Maps-style drawing of the same route
 * (components/map/DrawnRouteMap.tsx) with a link to open it in Google Maps.
 */
const MAP_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY;
const MAP_SRC = MAP_KEY
  ? `https://www.google.com/maps/embed/v1/directions?key=${MAP_KEY}&origin=Portland,+ME&destination=Boston,+MA&mode=driving`
  : "https://maps.google.com/maps?saddr=Portland,+ME&daddr=Boston,+MA&output=embed";
export const MAP_LINK =
  "https://www.google.com/maps/dir/Portland,+ME/Boston,+MA";

export default function RouteMap() {
  const [blocked, setBlocked] = useState(false);
  // The frame is only created once the listener below is in place, so a
  // refusal can't happen before anything is listening.
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // A content security policy that refuses the frame reports it here.
    const onViolation = (e: SecurityPolicyViolationEvent) => {
      if (
        /google\./.test(e.blockedURI) ||
        e.violatedDirective.startsWith("frame-src") ||
        e.violatedDirective.startsWith("child-src")
      ) {
        setBlocked(true);
      }
    };
    document.addEventListener("securitypolicyviolation", onViolation);
    setReady(true);
    return () =>
      document.removeEventListener("securitypolicyviolation", onViolation);
  }, []);

  if (blocked) return <DrawnRouteMap link={MAP_LINK} />;

  return (
    <div className="relative aspect-[4/3.4] w-full bg-[#e9e6df]">
      <p
        className="absolute inset-0 grid place-items-center text-sm text-black/40"
        aria-hidden
      >
        Loading map…
      </p>
      {ready && (
        <iframe
          title="Google Map: driving route from Portland, Maine to Boston, Massachusetts"
          src={MAP_SRC}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      )}
    </div>
  );
}
