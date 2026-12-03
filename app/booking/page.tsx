import type { Metadata } from "next";
import { PageLead } from "@/components/PageLead";
import Booking from "@/components/Booking";
import FAQ from "@/components/FAQ";

export const metadata: Metadata = {
  title: "Booking",
  description: "Request DJ Jimmy Tabz for your wedding, party, club night or event. Check availability in Portland, Maine, Boston and New England, or call (207) 239-0331.",
  alternates: { canonical: "/booking" },
};

export default function Page() {
  return (
    <main className="page-main">
      <PageLead>
        <Booking />
      </PageLead>
      <FAQ />
    </main>
  );
}
