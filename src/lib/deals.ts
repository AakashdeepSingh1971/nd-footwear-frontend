// Numbers and deal lists for the home page, worked out from the catalogue at
// build time. Anything without data comes back null or empty, so the page
// leaves it out rather than showing a made-up or zero figure.
import { percentOff } from "./format.ts";
import type { ProductCard, StoreInfo } from "./types.ts";

export type SiteFacts = {
  styles: number | null;
  brands: number | null;
  stores: number | null;
  fromPrice: number | null;
};

export type DealTab = { id: "all" | "40" | "499"; label: string; cards: ProductCard[]; href: string | null };

const off = (c: ProductCard) => percentOff(c.price_min, c.price_min_mrp) ?? 0;

/**
 * `knownBrands`: the curated brand names (lower case, as stored on products).
 * Only those are counted, because the brand field also holds words such as
 * "local slippers" or "flip flop" that are not brands.
 */
export function siteFacts(cards: ProductCard[], store: StoreInfo | null, knownBrands: string[] = []): SiteFacts {
  const inStock = cards.filter((c) => c.in_stock);
  const count = inStock.length;
  const styles = count === 0 ? null : count < 5 ? count : Math.floor(count / 5) * 5;
  const stocked = new Set(inStock.map((c) => c.brand.trim().toLowerCase()));
  const brands = new Set(knownBrands.map((b) => b.toLowerCase()).filter((b) => stocked.has(b))).size;
  const prices = inStock.map((c) => c.price_min).filter((p): p is number => p !== null && p > 0);
  return {
    styles,
    brands: brands || null,
    stores: store?.stores.length || null,
    fromPrice: prices.length ? Math.min(...prices) : null,
  };
}

export function maxPercentOff(cards: ProductCard[]): number | null {
  const best = Math.max(0, ...cards.filter((c) => c.in_stock).map(off));
  return best || null;
}

export function dealTabs(cards: ProductCard[], limit = 8): DealTab[] {
  const inStock = cards.filter((c) => c.in_stock);
  const byOff = (a: ProductCard, b: ProductCard) => off(b) - off(a);
  const discounted = inStock.filter((c) => off(c) > 0).sort(byOff);
  const cheap = inStock
    .filter((c) => c.price_min !== null && c.price_min <= 499)
    .sort((a, b) => byOff(a, b) || (a.price_min ?? 0) - (b.price_min ?? 0));
  const tabs: DealTab[] = [
    { id: "all", label: "All deals", cards: discounted.slice(0, limit), href: null },
    { id: "40", label: "40%+ off", cards: discounted.filter((c) => off(c) >= 40).slice(0, limit), href: null },
    { id: "499", label: "₹499 and under", cards: cheap.slice(0, limit), href: "/shop/?max_price=499" },
  ];
  return tabs.filter((t) => t.cards.length > 0);
}
