import Link from "next/link";
import { BRANDS } from "@/lib/brands";

/** Brands we stock: one row to swipe on phones, a wrapping grid on wide screens. */
function BrandTile({ brand, hidden }: { brand: (typeof BRANDS)[number]; hidden?: boolean }) {
  const face = brand.logo ? (
    // Lazy: below the fold, so the logos never hold up the page.
    <img src={`/brands/${brand.logo}`} alt={hidden ? "" : brand.name} loading="lazy" decoding="async" width={120} height={60} />
  ) : (
    <span>{brand.name}</span>
  );
  return brand.search ? (
    <Link href={`/shop/?q=${encodeURIComponent(brand.search)}`} className="brand-tile" tabIndex={hidden ? -1 : undefined}>
      {face}
    </Link>
  ) : (
    <div className="brand-tile">{face}</div>
  );
}

/**
 * Logos that drift slowly sideways in a seamless loop (the list is drawn twice;
 * the copy is hidden from screen readers and the keyboard). Hovering or tabbing
 * in pauses it; with reduced motion it is a plain row to swipe.
 */
export function BrandRow() {
  return (
    <section className="section brands" aria-labelledby="brands-title">
      <div className="wrap section-head">
        <h2 id="brands-title">Brands we stock</h2>
      </div>
      <div className="brand-marquee">
        <div className="brand-track">
          <ul className="brand-set">
            {BRANDS.map((b) => (
              <li key={b.name}>
                <BrandTile brand={b} />
              </li>
            ))}
          </ul>
          <ul className="brand-set" aria-hidden="true">
            {BRANDS.map((b) => (
              <li key={b.name}>
                <BrandTile brand={b} hidden />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
