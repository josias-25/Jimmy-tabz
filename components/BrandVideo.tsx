"use client";

import { usePrefersReducedMotion } from "@/lib/hooks";

export const BRAND_VIDEO = {
  mp4: "/video/jimmy-tabz-logo-intro.mp4",
  webm: "/video/jimmy-tabz-logo-intro.webm",
  poster: "/images/jimmy-tabz-logo-poster.webp",
  /** Length of the encoded segment (source 20s → 29s). */
  duration: 9,
};

type Props = {
  className?: string;
  loop?: boolean;
  onEnded?: () => void;
  /** Forwarded to the underlying element so callers can control playback. */
  videoRef?: React.RefObject<HTMLVideoElement>;
};

/**
 * DJ Jimmy Tabz branded logo animation (20s–29s segment of the source clip).
 * The source has no audio track, so it can autoplay safely and silently in
 * every browser. Reduced-motion visitors get the poster frame instead.
 */
export default function BrandVideo({ className = "", loop = false, onEnded, videoRef }: Props) {
  const reduced = usePrefersReducedMotion();

  if (reduced) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={BRAND_VIDEO.poster}
        alt="DJ Jimmy Tabz gold monogram logo"
        className={className}
      />
    );
  }

  return (
    <video
      ref={videoRef}
      className={className}
      autoPlay
      muted
      playsInline
      loop={loop}
      onEnded={onEnded}
      preload="auto"
      poster={BRAND_VIDEO.poster}
      aria-hidden="true"
      tabIndex={-1}
    >
      <source src={BRAND_VIDEO.webm} type="video/webm" />
      <source src={BRAND_VIDEO.mp4} type="video/mp4" />
    </video>
  );
}
