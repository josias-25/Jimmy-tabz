import type { Metadata } from "next";
import { PageLead } from "@/components/PageLead";
import Services from "@/components/Services";
import CTABand from "@/components/CTABand";

export const metadata: Metadata = {
  title: "DJ Services — Weddings, Clubs, Concerts & Private Events",
  description: "DJ services from DJ Jimmy Tabz for weddings, nightclubs, concerts, graduations, birthdays, corporate and community events across Maine, Massachusetts and New England.",
  alternates: { canonical: "/services" },
};

export default function Page() {
  return (
    <main className="page-main">
      <PageLead>
        <Services />
      </PageLead>
      <CTABand title="Found the right fit?" text="Tell Jimmy about your event and he will tailor the set, sound and timing to your crowd." />
    </main>
  );
}
