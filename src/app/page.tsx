import type { Metadata } from "next";
import { ProductRail, CategoryTiles } from "./HomeSections";
import { PosterCarousel } from "./PosterCarousel";
import { baseOpenGraph } from "@/lib/seo";
import { allCards, filters, posters, productsByTag, storeInfo } from "@/lib/build-data";
import { categoryCovers } from "@/lib/filters";
import { dealTabs, siteFacts } from "@/lib/deals";
import { BRAND_KEYS } from "@/lib/brands";
import { Hero } from "./home/Hero";
import { FactsStrip } from "./home/FactsStrip";
import { DealZone } from "./home/DealZone";
import { PromiseBand } from "./home/PromiseBand";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    ...baseOpenGraph,
    title: "N.D. Footwear | Comfortable footwear in Gurugram",
    description: "Shop comfortable footwear for men, women and kids from N.D. Footwear, Gurugram. Order online on WhatsApp, with local delivery.",
  },
};

export default async function Home() {
  // Built into the page, so the home page shows real products even while the
  // API is waking up. Each section refreshes itself in the browser.
  const [newArrivals, topSelling, filterData, posterData, cards, store] = await Promise.all([
    productsByTag("New arrival", 8),
    productsByTag("Top selling", 8),
    filters(),
    posters(),
    allCards(),
    storeInfo(),
  ]);
  const covers = categoryCovers(cards);
  const facts = siteFacts(cards, store, BRAND_KEYS);
  const deals = dealTabs(cards);
  const photos = topSelling.items
    .filter((p) => p.in_stock && p.colors[0]?.image)
    .map((p) => p.colors[0].image as string)
    .slice(0, 2);

  return (
    <>
      <Hero fromPrice={facts.fromPrice} brands={facts.brands} stores={facts.stores} photos={photos} hasDeals={deals.length > 0} />
      <FactsStrip facts={facts} />
      <CategoryTiles initial={filterData} covers={covers} />
      <PosterCarousel initial={posterData} />
      <DealZone tabs={deals} />
      <ProductRail title="New arrivals" tag="New arrival" initial={newArrivals} />
      <ProductRail title="Top selling" tag="Top selling" initial={topSelling} />
      <PromiseBand />
    </>
  );
}
