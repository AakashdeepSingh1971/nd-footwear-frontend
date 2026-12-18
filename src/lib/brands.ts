// Brands we sell, in the order they scroll past.
// To add a logo: save the file in public/brands/ and put its name in `logo`.
// Until then the brand's name is shown as text.
// `search` is the word looked up in the shop; leave it out if we have no products listed.
export const BRANDS: { name: string; search?: string; logo?: string }[] = [
  { name: "Action", search: "action", logo: "action.webp" },
  { name: "Lakhani", search: "lakhani", logo: "lakhani.webp" },
  { name: "Flite", search: "flite", logo: "flite.webp" },
  { name: "Relaxo", search: "relaxo", logo: "relaxo.webp" },
  { name: "Bahamas", search: "bahamas", logo: "bahamas.webp" },
  { name: "Lancer", search: "lancer", logo: "lancer.webp" },
  { name: "Kats", search: "kats", logo: "kats.webp" },
  { name: "Paragon", search: "paragon", logo: "paragon.webp" },
  { name: "APL", search: "apl", logo: "apl.webp" },
  { name: "Walkaroo", search: "walkaro", logo: "walkaroo.webp" },
  { name: "Today", search: "today", logo: "today.webp" },
  { name: "Trufit", search: "trufit", logo: "trufit.webp" },
  { name: "Hyfex", search: "hyfex", logo: "hyfex.webp" },
  { name: "Orose", logo: "orose.webp" },
  { name: "Rivaldo", search: "rivaldo", logo: "rivaldo.webp" },
  { name: "Vintex", search: "vintex", logo: "vintex.webp" },
  { name: "Jojo", search: "jojo", logo: "jojo.webp" },
  { name: "Aaptus", search: "aaptus", logo: "aaptus.webp" },
  { name: "Combit", search: "combit", logo: "combit.webp" },
  { name: "Welco", search: "welco", logo: "welco.webp" },
];

/** The names products carry for the brands above, for counting what is in stock. */
export const BRAND_KEYS = BRANDS.flatMap((b) => (b.search ? [b.search] : []));
