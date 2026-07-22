import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How DJ Jimmy Tabz collects and uses booking information submitted through this website.",
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24 text-zinc-300">
      <Link href="/" className="text-sm text-rose-400 hover:underline">
        ← Back to home
      </Link>
      <h1 className="font-display mt-6 text-4xl tracking-wide text-white">Privacy Policy</h1>
      <p className="mt-2 text-sm text-zinc-500">Last updated: July 2026</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed">
        <section>
          <h2 className="mb-2 text-lg font-semibold text-white">Information We Collect</h2>
          <p>
            When you submit a booking request, we collect the information you provide — such as your name, email
            address, phone number, and event details. This information is used solely to respond to your inquiry and
            plan your event.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-lg font-semibold text-white">How We Use Your Information</h2>
          <p>
            Booking details are sent to DJ Jimmy Tabz&apos;s business email and used only to check availability,
            provide quotes, and coordinate events. We do not sell, rent, or share your personal information with third
            parties for marketing purposes.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-lg font-semibold text-white">Cookies & Analytics</h2>
          <p>
            This website does not use advertising cookies. Basic, privacy-respecting analytics may be used to
            understand site performance.
          </p>
        </section>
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
      </div>
    </main>
  );
}
