import type { Metadata } from "next";
import { PageLead } from "@/components/PageLead";
import Genres from "@/components/Genres";
import GenreTicker from "@/components/GenreTicker";
import CTABand from "@/components/CTABand";

export const metadata: Metadata = {
  title: "Music — Afrobeats, Amapiano, Hip-Hop & More",
  description: "The sound of DJ Jimmy Tabz: Afrobeats, Amapiano, hip-hop, R&B, Afro-house, dancehall, reggae, Top 40 and custom requests for every crowd.",
  alternates: { canonical: "/music" },
};

export default function Page() {
  return (
    <main className="page-main">
      <PageLead>
        <Genres />
      </PageLead>
      <GenreTicker />
      <CTABand title="Want this sound at your event?" />
    </main>
  );
}
