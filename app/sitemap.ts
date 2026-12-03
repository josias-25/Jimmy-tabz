import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

const PAGES: [path: string, priority: number, freq: "monthly" | "yearly"][] = [
  ["", 1, "monthly"],
  ["/booking", 0.9, "monthly"],
  ["/services", 0.8, "monthly"],
  ["/about", 0.7, "monthly"],
  ["/music", 0.6, "monthly"],
  ["/gallery", 0.6, "monthly"],
  ["/events", 0.6, "monthly"],
  ["/privacy", 0.2, "yearly"],
  ["/terms", 0.2, "yearly"],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(([path, priority, changeFrequency]) => ({
    url: `${SITE.url}${path}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  }));
}
