import type { Photo } from "@/lib/site";

/** A responsive WebP photo from public/images/photos. */
export default function Picture({
  photo,
  sizes,
  className,
  priority = false,
  alt,
}: {
  photo: Photo;
  sizes: string;
  className?: string;
  priority?: boolean;
  alt?: string;
}) {
  const largest = photo.widths[photo.widths.length - 1];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`${photo.base}-${largest}.webp`}
      srcSet={photo.widths.map((w) => `${photo.base}-${w}.webp ${w}w`).join(", ")}
      sizes={sizes}
      width={photo.w}
      height={photo.h}
      alt={alt ?? photo.alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      className={className}
    />
  );
}
