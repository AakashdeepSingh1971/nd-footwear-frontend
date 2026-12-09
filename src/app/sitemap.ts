import type { MetadataRoute } from "next";
import { allCards, filters } from "@/lib/build-data";
import { absoluteUrl, categoryPath, productPath } from "@/lib/urls";

// sitemap.xml: every page Google should know about. Made at build time.
export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ categories }, cards] = await Promise.all([filters(), allCards()]);
  const now = new Date();
  return [
    { url: absoluteUrl("/"), lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: absoluteUrl("/shop/"), lastModified: now, changeFrequency: "daily", priority: 0.8 },
    ...categories.map((c) => ({
      url: absoluteUrl(categoryPath(c)),
      lastModified: now,
      changeFrequency: "daily" as const,
      priority: 0.9,
    })),
    ...cards.map((c) => ({
      url: absoluteUrl(productPath(c)),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    { url: absoluteUrl("/stores/"), changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/size-guide/"), changeFrequency: "monthly", priority: 0.5 },
    { url: absoluteUrl("/returns/"), changeFrequency: "monthly", priority: 0.3 },
  ];
}
