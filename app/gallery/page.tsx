import type { Metadata } from "next";
import { PageLead } from "@/components/PageLead";
import Gallery from "@/components/Gallery";
import CTABand from "@/components/CTABand";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos of DJ Jimmy Tabz behind the decks, between sets and on the floor at events in Portland, Maine, Boston and New England.",
  alternates: { canonical: "/gallery" },
};

export default function Page() {
  return (
    <main className="page-main">
      <PageLead>
        <Gallery />
      </PageLead>
      <CTABand />
    </main>
  );
}
