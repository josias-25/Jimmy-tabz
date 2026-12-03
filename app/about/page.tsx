import type { Metadata } from "next";
import { PageLead } from "@/components/PageLead";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import CTABand from "@/components/CTABand";

export const metadata: Metadata = {
  title: "About",
  description: "Meet Jimmy Tabura (DJ Jimmy Tabz), a Portland, Maine event and nightlife DJ known for reading the crowd and blending Afrobeats, Amapiano, hip-hop and R&B.",
  alternates: { canonical: "/about" },
};

export default function Page() {
  return (
    <main className="page-main">
      <PageLead>
        <About />
      </PageLead>
      <Testimonials />
      <CTABand />
    </main>
  );
}
