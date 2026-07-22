import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of service for the DJ Jimmy Tabz website and booking requests.",
};

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24 text-zinc-300">
      <Link href="/" className="text-sm text-rose-400 hover:underline">
        ← Back to home
      </Link>
      <h1 className="font-display mt-6 text-4xl tracking-wide text-white">Terms of Service</h1>
      <p className="mt-2 text-sm text-zinc-500">Last updated: July 2026</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed">
        <section>
          <h2 className="mb-2 text-lg font-semibold text-white">Booking Requests</h2>
          <p>
            Submitting a booking request through this website is an inquiry, not a confirmed reservation. Dates are
            confirmed only after direct communication, a signed agreement, and any required deposit.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-lg font-semibold text-white">Deposits & Cancellations</h2>
          <p>
            Deposit amounts, payment schedules, and cancellation terms are outlined in each event&apos;s booking
            agreement before you commit.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-lg font-semibold text-white">Website Content</h2>
          <p>
            All content on this website is provided for informational purposes. Venue names mentioned reflect
            performance history and do not imply sponsorship or partnership. Music previews, where offered, use
            licensed or authorized material only.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-lg font-semibold text-white">Contact</h2>
          <p>
            Questions about these terms? Call {SITE.phoneDisplay} or message{" "}
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="text-rose-400 hover:underline">
              {SITE.instagramHandle}
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
