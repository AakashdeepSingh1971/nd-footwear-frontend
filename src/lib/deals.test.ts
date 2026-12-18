import { test } from "node:test";
import assert from "node:assert/strict";
import { dealTabs, maxPercentOff, siteFacts } from "./deals.ts";
import type { ProductCard, StoreInfo } from "./types.ts";

let n = 0;
function card(over: Partial<ProductCard> = {}): ProductCard {
  n += 1;
  return {
    id: `c${n}`,
    group_id: `g${n}`,
    name: `Shoe ${n}`,
    brand: "Lancer",
    article: `A${n}`,
    category: "Ladies Shoes",
    tags: [],
    in_stock: true,
    price_min: 500,
    price_max: 500,
    mrp_min: 500,
    mrp_max: 500,
    price_min_mrp: 500,
    age_groups: [],
    is_new_arrival: false,
    is_top_selling: false,
    colors: [],
    ...over,
  };
}
const many = (k: number, over: Partial<ProductCard> = {}) => Array.from({ length: k }, () => card(over));
const store = (k: number): StoreInfo => ({
  name: "N.D.",
  whatsapp: "91",
  delivery: "",
  stores: Array.from({ length: k }, (_, i) => ({ name: `S${i}`, map_url: "", lat: 0, lng: 0, hours: null })),
});

test("siteFacts counts in-stock styles, rounded down to a 5", () => {
  const facts = siteFacts([...many(12), ...many(2, { in_stock: false })], store(2));
  assert.equal(facts.styles, 10);
  assert.equal(facts.stores, 2);
});

test("siteFacts keeps small style counts exact and hides zero", () => {
  assert.equal(siteFacts(many(3), null).styles, 3);
  assert.equal(siteFacts([], null).styles, null);
});

test("siteFacts counts only listed brands that have stock, ignoring case", () => {
  const cards = [
    card({ brand: "Lancer" }),
    card({ brand: "LANCER" }),
    card({ brand: "Kats" }),
    card({ brand: "local slippers" }),
    card({ brand: "Relaxo", in_stock: false }),
  ];
  assert.equal(siteFacts(cards, null, ["lancer", "kats", "relaxo", "paragon"]).brands, 2);
});

test("siteFacts hides brands when no brand list is given or none match", () => {
  assert.equal(siteFacts([card({ brand: "Lancer" })], null).brands, null);
  assert.equal(siteFacts([card({ brand: "Lancer" })], null, ["kats"]).brands, null);
});

test("siteFacts hides stores when there is no store info or none listed", () => {
  assert.equal(siteFacts(many(1), null).stores, null);
  assert.equal(siteFacts(many(1), store(0)).stores, null);
});

test("siteFacts fromPrice is the lowest in-stock price, ignoring unpriced and out-of-stock cards", () => {
  const cards = [
    card({ price_min: 300 }),
    card({ price_min: 150, in_stock: false }),
    card({ price_min: null }),
    card({ price_min: 220 }),
  ];
  assert.equal(siteFacts(cards, null).fromPrice, 220);
  assert.equal(siteFacts([card({ price_min: null })], null).fromPrice, null);
});

test("maxPercentOff is the biggest in-stock discount, or null", () => {
  const cards = [
    card({ price_min: 300, price_min_mrp: 600 }),
    card({ price_min: 100, price_min_mrp: 1000, in_stock: false }),
    card({ price_min: 400, price_min_mrp: 500 }),
  ];
  assert.equal(maxPercentOff(cards), 50);
  assert.equal(maxPercentOff(many(3)), null);
});

test("dealTabs: All deals holds discounted in-stock cards, biggest discount first, up to the limit", () => {
  const a = card({ price_min: 400, price_min_mrp: 500 }); // 20%
  const b = card({ price_min: 300, price_min_mrp: 600 }); // 50%
  const c = card({ price_min: 600, price_min_mrp: 1000 }); // 40%
  const out = card({ price_min: 100, price_min_mrp: 1000, in_stock: false });
  const tabs = dealTabs([a, b, c, out, card()], 2);
  const all = tabs.find((t) => t.id === "all");
  assert.ok(all);
  assert.equal(all.label, "All deals");
  assert.equal(all.href, null);
  assert.deepEqual(
    all.cards.map((x) => x.id),
    [b.id, c.id],
  );
});

test("dealTabs: 40%+ off keeps only discounts of 40% or more", () => {
  const b = card({ price_min: 300, price_min_mrp: 600 });
  const c = card({ price_min: 600, price_min_mrp: 1000 });
  const tabs = dealTabs([card({ price_min: 400, price_min_mrp: 500 }), b, c]);
  const forty = tabs.find((t) => t.id === "40");
  assert.ok(forty);
  assert.equal(forty.label, "40%+ off");
  assert.equal(forty.href, null);
  assert.deepEqual(
    forty.cards.map((x) => x.id),
    [b.id, c.id],
  );
});

test("dealTabs: ₹499 and under holds priced in-stock cards at 499 or less, by discount then price", () => {
  const cheapFull = card({ price_min: 199, price_min_mrp: 199 });
  const cheapOff = card({ price_min: 450, price_min_mrp: 900 });
  const edge = card({ price_min: 499, price_min_mrp: 499 });
  const tabs = dealTabs([
    cheapFull,
    cheapOff,
    edge,
    card({ price_min: 500 }),
    card({ price_min: null }),
    card({ price_min: 99, in_stock: false }),
  ]);
  const cheap = tabs.find((t) => t.id === "499");
  assert.ok(cheap);
  assert.equal(cheap.label, "₹499 and under");
  assert.equal(cheap.href, "/shop/?max_price=499");
  assert.deepEqual(
    cheap.cards.map((x) => x.id),
    [cheapOff.id, cheapFull.id, edge.id],
  );
});

test("dealTabs drops empty tabs", () => {
  assert.deepEqual(dealTabs(many(3)), []);
  assert.deepEqual(
    dealTabs([card({ price_min: 600, price_min_mrp: 750 })]).map((t) => t.id),
    ["all"],
  );
});
