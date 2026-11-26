// Product data read while the site is being built (`next build`), to create a
// page per category and per product, and the sitemap. Runs on the build machine
// only, never in the browser. Prices and stock on these pages are refreshed live
// in the browser, so a page is never more out of date than the last build.
import type { Filters, ProductCard, ProductDetail, ProductList } from "./types";
import { slugify } from "./urls";

const API_URL = process.env.NEXT_PUBLIC_API_URL as string;

async function get<T>(path: string): Promise<T> {
  const res = await fetch(API_URL + path);
  if (!res.ok) throw new Error(`Build could not load ${path}: HTTP ${res.status}`);
  return (await res.json()) as T;
}

// Loaded once per build and shared by every page that needs them.
let cardsPromise: Promise<ProductCard[]> | null = null;
let filtersPromise: Promise<Filters> | null = null;

/** Every product card on the website (one per colour), all pages of the list. */
export function allCards(): Promise<ProductCard[]> {
  cardsPromise ??= (async () => {
    const first = await get<ProductList>("/public/products?limit=60&page=1");
    const rest = await Promise.all(
      Array.from({ length: first.pages - 1 }, (_, i) => get<ProductList>(`/public/products?limit=60&page=${i + 2}`)),
    );
    return [first, ...rest].flatMap((p) => p.items).filter((c) => c.slug && c.category);
  })();
  return cardsPromise;
}

export function filters(): Promise<Filters> {
  filtersPromise ??= get<Filters>("/public/filters");
  return filtersPromise;
}

export async function categoryBySlug(slug: string): Promise<string | null> {
  const { categories } = await filters();
  return categories.find((c) => slugify(c) === slug) || null;
}

export async function cardBySlugs(categorySlug: string, productSlug: string): Promise<ProductCard | null> {
  const cards = await allCards();
  return cards.find((c) => c.slug === productSlug && slugify(c.category) === categorySlug) || null;
}

export async function productDetail(id: string): Promise<ProductDetail> {
  const { product } = await get<{ product: ProductDetail }>(`/public/products/${encodeURIComponent(id)}`);
  return product;
}
