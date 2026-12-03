import type { Metadata } from "next";
import { PageLead } from "@/components/PageLead";
import Venues from "@/components/Venues";
import Coverage from "@/components/Coverage";
import CTABand from "@/components/CTABand";

export const metadata: Metadata = {
  title: "Events & Performances",
  description: "Performance highlights of DJ Jimmy Tabz in Portland, Maine, and the areas he covers across Maine, Massachusetts and New England.",
  alternates: { canonical: "/events" },
};

export default function Page() {
  return (
    <main className="page-main">
      <PageLead>
        <Venues />
      </PageLead>
      <Coverage />
      <CTABand title="Planning an event?" />
    </main>
  );
}
