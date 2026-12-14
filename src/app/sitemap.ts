import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  return [
    {
      url: baseUrl,
      lastModified: new Date("2026-12-14T00:00:00Z"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
