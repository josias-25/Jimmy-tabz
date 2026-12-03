import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { Reveal, RevealGroup, RevealItem, SplitWords } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of service for the DJ Jimmy Tabz website and booking requests.",
};

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24 text-zinc-300">
      <Link href="/" className="group inline-flex items-center gap-2 text-sm text-rose-400 transition-colors hover:text-rose-300">
        <span className="inline-block transition-transform duration-300 group-hover:-translate-x-1" aria-hidden>
          ←
        </span>
        <span className="link-draw">Back to home</span>
      </Link>
      <h1 className="font-semibold tracking-[-0.02em] mt-6 text-4xl text-white sm:text-5xl">
        <SplitWords text="Terms of Service" play />
      </h1>
      <p className="mt-2 text-sm text-zinc-500">Last updated: July 2026</p>

      <RevealGroup className="mt-8 space-y-6 text-sm leading-relaxed" gap={0.08} delay={0.2}>
        <RevealItem>
          <section>
            <h2 className="mb-2 text-lg font-semibold text-white">Booking Requests</h2>
            <p>
              Submitting a booking request through this website is an inquiry, not a confirmed reservation. Dates are
              confirmed only after direct communication, a signed agreement, and any required deposit.
            </p>
          </section>
        </RevealItem>
        <RevealItem>
          <section>
            <h2 className="mb-2 text-lg font-semibold text-white">Deposits & Cancellations</h2>
            <p>
              Deposit amounts, payment schedules, and cancellation terms are outlined in each event&apos;s booking
              agreement before you commit.
            </p>
          </section>
        </RevealItem>
        <RevealItem>
          <section>
            <h2 className="mb-2 text-lg font-semibold text-white">Website Content</h2>
            <p>
              All content on this website is provided for informational purposes. Venue names mentioned reflect
              performance history and do not imply sponsorship or partnership. Music previews, where offered, use
              licensed or authorized material only.
            </p>
          </section>
        </RevealItem>
        <RevealItem>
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
        </RevealItem>
      </RevealGroup>

      <Reveal delay={0.3} className="mt-12 border-t border-zinc-800 pt-8">
        <Link href="/#booking" className="btn btn-primary btn-md">
          Book DJ Jimmy <span className="nudge" aria-hidden>→</span>
        </Link>
      </Reveal>
    </main>
  );
}
