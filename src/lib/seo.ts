// Page titles and descriptions for Google and link previews, built from product data.
import type { Colour, ProductDetail } from "./types";
import { priceLabel } from "./format";

/** e.g. "KATS SUPREME-18 Purple – Child Sports Shoes" */
export function productTitle(product: Pick<ProductDetail, "name" | "category">, colour: Pick<Colour, "name" | "color">): string {
  return [`${colour.name || product.name} ${colour.color}`.trim(), product.category].filter(Boolean).join(" – ");
}

/** e.g. "KATS SUPREME-18 in Purple. Child Sports Shoes, sizes 7 – 11, for ages 2.5 – 5.5 years. ₹450. …" */
export function productDescription(product: ProductDetail, colour: Colour): string {
  const sizes = colour.sizes.filter((s) => s.in_stock).map((s) => s.size);
  const parts = [
    `${colour.name || product.name} in ${colour.color}.`,
    [
      product.category,
      sizes.length > 1 ? `sizes ${sizes[0]} – ${sizes[sizes.length - 1]}` : sizes.length ? `size ${sizes[0]}` : "",
      colour.age_groups?.length ? `for ages ${colour.age_groups.map((a) => a.label).join(", ")}` : "",
    ]
      .filter(Boolean)
      .join(", ") + ".",
    colour.price_min !== null ? `${priceLabel(colour.price_min, colour.price_max)}.` : "",
    "Order on WhatsApp or visit our stores in Gurugram.",
  ];
  return parts.filter((p) => p && p !== ".").join(" ");
}

export function categoryTitle(category: string): string {
  return `${category} in Gurugram`;
}

export function categoryDescription(category: string, count: number): string {
  return `Shop ${category.toLowerCase()} at N.D. Footwear, Gurugram. ${count} styles in stock. Order on WhatsApp with local delivery, or visit our two stores.`;
}
