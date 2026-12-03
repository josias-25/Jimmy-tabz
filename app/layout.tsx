import type { Metadata, Viewport } from "next";
import { Anton, Inter } from "next/font/google";
import { SITE } from "@/lib/site";
import Providers from "./providers";
import "./globals.css";

const display = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "DJ Jimmy Tabz | Portland Maine & Boston Event DJ — Afrobeats, Amapiano, Weddings & Nightlife",
    template: "%s | DJ Jimmy Tabz",
  },
  description:
    "DJ Jimmy Tabz (Jimmy Tabura) is a professional event DJ in Portland, Maine and Boston, Massachusetts. Afrobeats, Amapiano, hip-hop, R&B and Afro-house for weddings, nightclubs, concerts, graduations, birthdays and corporate events across New England.",
  keywords: [
    "DJ Portland Maine",
    "Maine event DJ",
    "Portland Maine wedding DJ",
    "Boston event DJ",
    "Afrobeats DJ Maine",
    "Amapiano DJ Portland",
    "African wedding DJ New England",
    "Birthday party DJ Maine",
    "Graduation party DJ Portland",
    "DJ Jimmy Tabz",
  ],
  openGraph: {
    title: "DJ Jimmy Tabz — Turning Every Celebration Into an Unforgettable Experience",
    description:
      "Professional DJ serving Portland, Maine, Boston, Massachusetts, and surrounding New England communities. Book for weddings, nightclubs, concerts and private events.",
    url: SITE.url,
    siteName: "DJ Jimmy Tabz",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DJ Jimmy Tabz — Portland Maine & Boston Event DJ",
    description:
      "Afrobeats, Amapiano, hip-hop & more for weddings, nightclubs and private events across New England.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#08080a",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": `${SITE.url}/#business`,
      name: "DJ Jimmy Tabz",
      description: SITE.description,
      url: SITE.url,
      telephone: SITE.phone,
      priceRange: "$$",
      areaServed: [
        { "@type": "City", name: "Portland", containedInPlace: { "@type": "State", name: "Maine" } },
        { "@type": "City", name: "Boston", containedInPlace: { "@type": "State", name: "Massachusetts" } },
        { "@type": "State", name: "Maine" },
        { "@type": "State", name: "Massachusetts" },
      ],
      sameAs: [SITE.instagram],
      founder: { "@id": `${SITE.url}/#person` },
      makesOffer: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Wedding DJ Services" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Nightclub & Concert DJ Sets" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Birthday & Graduation Party DJ" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Corporate & Community Event DJ" } },
      ],
    },
    {
      "@type": "Person",
      "@id": `${SITE.url}/#person`,
      name: "Jimmy Tabura",
      alternateName: "DJ Jimmy Tabz",
      jobTitle: "Professional DJ",
      url: SITE.url,
      sameAs: [SITE.instagram],
      homeLocation: { "@type": "City", name: "Portland, Maine" },
      knowsAbout: ["Afrobeats", "Amapiano", "Hip-Hop", "R&B", "Afro-House", "Dancehall", "Wedding Entertainment"],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-body antialiased bg-night">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
