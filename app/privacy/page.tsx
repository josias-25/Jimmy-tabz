import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { Reveal, RevealGroup, RevealItem, SplitWords } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How DJ Jimmy Tabz collects and uses booking information submitted through this website.",
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24 text-zinc-300">
      <Link href="/" className="group inline-flex items-center gap-2 text-sm text-rose-400 transition-colors hover:text-rose-300">
        <span className="inline-block transition-transform duration-300 group-hover:-translate-x-1" aria-hidden>
          ←
        </span>
        <span className="link-draw">Back to home</span>
      </Link>
      <h1 className="font-semibold tracking-[-0.02em] mt-6 text-4xl text-white sm:text-5xl">
        <SplitWords text="Privacy Policy" play />
      </h1>
      <p className="mt-2 text-sm text-zinc-500">Last updated: July 2026</p>

      <RevealGroup className="mt-8 space-y-6 text-sm leading-relaxed" gap={0.08} delay={0.2}>
        <RevealItem>
          <section>
            <h2 className="mb-2 text-lg font-semibold text-white">Information We Collect</h2>
            <p>
              When you submit a booking request, we collect the information you provide — such as your name, email
              address, phone number, and event details. This information is used solely to respond to your inquiry and
              plan your event. When you leave a review, we receive your name, rating, review and, if you give it, your
              email address. Your email is never shown, and a review only appears on this website if you tick the box
              allowing it — then with your first name only.
            </p>
          </section>
        </RevealItem>
        <RevealItem>
          <section>
            <h2 className="mb-2 text-lg font-semibold text-white">How We Use Your Information</h2>
            <p>
              Booking details are sent to DJ Jimmy Tabz&apos;s business email and used only to check availability,
              provide quotes, and coordinate events. We do not sell, rent, or share your personal information with third
              parties for marketing purposes.
            </p>
          </section>
        </RevealItem>
        <RevealItem>
          <section>
            <h2 className="mb-2 text-lg font-semibold text-white">Cookies & Analytics</h2>
            <p>
              This website does not use advertising cookies. Basic, privacy-respecting analytics may be used to
              understand site performance. The Events page shows an embedded Google Map, which is loaded from
              Google and covered by Google&apos;s own privacy policy.
            </p>
          </section>
        </RevealItem>
        <RevealItem>
          <section>
            <h2 className="mb-2 text-lg font-semibold text-white">Contact</h2>
            <p>
              Questions about this policy? Call {SITE.phoneDisplay} or reach out via Instagram{" "}
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="text-rose-400 hover:underline">
                {SITE.instagramHandle}
              </a>
              .
            </p>
          </section>
        </RevealItem>
      </RevealGroup>

      <Reveal delay={0.3} className="mt-12 border-t border-zinc-800 pt-8">
        <Link href="/booking" className="btn btn-primary btn-md">
          Book DJ Jimmy <span className="nudge" aria-hidden>→</span>
        </Link>
      </Reveal>
    </main>
  );
}
