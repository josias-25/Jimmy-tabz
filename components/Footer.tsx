import Link from "next/link";
import { NAV_LINKS, SITE, SERVICE_AREAS } from "@/lib/site";

export default function Footer() {
  return (
    <footer id="contact" className="frame mb-3">
      <div className="mx-auto max-w-7xl px-6 pb-28 pt-16 md:pb-16">
        <div className="grid gap-12 sm:grid-cols-2 md:grid-cols-5">
          {/* brand */}
          <div className="sm:col-span-2">
            <p className="flex items-center gap-2.5 text-xl font-medium tracking-[-0.01em] text-white">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
                <circle cx="11" cy="13" r="8.5" />
                <circle cx="11" cy="13" r="2.4" />
                <path d="M17.5 3.5 21 2M17.5 3.5l-3.2 7" strokeLinecap="round" />
              </svg>
              DJ Jimmy Tabz
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400">
              Professional DJ for weddings, nightclubs, concerts, graduations, birthdays, corporate and community
              events. Ready to turn your celebration into an unforgettable experience — send a booking request and
              let&apos;s plan your night.
            </p>
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm text-zinc-300 transition-colors hover:text-[#ffb48c]"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4.5" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
              {SITE.instagramHandle}
            </a>
          </div>

          {/* pages */}
          <nav aria-label="Footer">
            <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">Pages</h3>
            <ul className="mt-4 space-y-2 text-sm text-zinc-400">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-draw transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* contact + booking */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">Booking & Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-zinc-400">
              <li>
                <a href={`tel:${SITE.phone}`} className="link-draw transition-colors hover:text-white">
                  📞 {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <Link href="/booking" className="link-draw transition-colors hover:text-white">
                  📅 Request availability online
                </Link>
              </li>
            </ul>
          </div>

          {/* service areas */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">Service Areas</h3>
            <ul className="mt-4 space-y-2 text-sm text-zinc-400">
              {SERVICE_AREAS.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-zinc-800/70 pt-8 text-xs text-zinc-600 sm:flex-row">
          <p>
            © {new Date().getFullYear()} DJ Jimmy Tabz (Jimmy Tabura). All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="link-draw transition-colors hover:text-zinc-300">
              Privacy Policy
            </Link>
            <Link href="/terms" className="link-draw transition-colors hover:text-zinc-300">
              Terms
            </Link>
          </div>
          <p>Website designed for DJ Jimmy Tabz</p>
        </div>
      </div>
    </footer>
  );
}
