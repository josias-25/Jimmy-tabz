import { GENRES } from "@/lib/site";

/**
 * A slow, endless band of genres between the hero and the rest of the page:
 * it shows the range of the sets at a glance and carries the eye down.
 * Decorative only; the genres are listed in full in the Music section.
 */
export default function GenreTicker() {
  const items = GENRES.filter((g) => g.name !== "Custom Requests");
  const row = (
    <div className="flex shrink-0 items-center">
      {items.map((g, i) => (
        <span key={g.name} className="flex items-center">
          <span
            className={`px-6 font-display text-3xl uppercase tracking-wider sm:px-8 sm:text-5xl ${
              i % 2 ? "text-transparent [-webkit-text-stroke:1px_rgba(228,228,231,0.45)]" : "text-zinc-200"
            }`}
          >
            {g.name}
          </span>
          <span className="text-lg text-rose-500 sm:text-2xl">✦</span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      className="marquee relative overflow-hidden border-y border-white/5 bg-gradient-to-r from-rose-950/20 via-night to-violet-950/20 py-5 sm:py-7"
      aria-hidden
    >
      <div className="marquee-track flex w-max">
        {row}
        {row}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-night to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-night to-transparent" />
    </div>
  );
}
