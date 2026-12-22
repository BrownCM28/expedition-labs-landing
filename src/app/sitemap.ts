import type { MetadataRoute } from "next";
import cocoaFarm from "@/assets/cocoa-farm.jpg";
import heroCoast from "@/assets/hero-coast.jpg";
import { SITE_URL, sectors } from "@/content/site";

// The site is one page; its sections (#what-we-build etc.) are not separate URLs,
// so the sitemap lists the home page plus every photo on it.
// Update lastModified when the page content changes.
export default function sitemap(): MetadataRoute.Sitemap {
  const photos = [heroCoast, ...sectors.flatMap((s) => (s.photo ? [s.photo.src] : [])), cocoaFarm];
  return [
    {
      url: SITE_URL,
      lastModified: "2026-12-21",
      changeFrequency: "monthly",
      priority: 1,
      images: photos.map((p) => `${SITE_URL}${p.src}`),
    },
  ];
}
