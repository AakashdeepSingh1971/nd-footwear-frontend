import type { SiteFacts } from "@/lib/deals";

/** Real numbers from the catalogue; a fact without data is left out. */
export function FactsStrip({ facts }: { facts: SiteFacts }) {
  const items: [string, string][] = [];
  if (facts.styles) items.push([`${facts.styles}${facts.styles >= 5 ? "+" : ""}`, "styles in stock"]);
  if (facts.brands) items.push([String(facts.brands), facts.brands === 1 ? "brand" : "brands"]);
  if (facts.stores) items.push([String(facts.stores), `${facts.stores === 1 ? "store" : "stores"} in Gurugram`]);
  items.push(["₹30", "delivery from"]);
  return (
    <section className="facts" aria-label="N.D. Footwear in numbers">
      <ul className="wrap facts-list">
        {items.map(([n, label]) => (
          <li key={label}>
            <b>{n}</b>
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
