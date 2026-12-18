import Link from "next/link";
import { rupees } from "@/lib/format";
import { SafeImg } from "@/components/SafeImg";

/** The red opening band. Any number without data is left out of the copy. */
export function Hero({
  fromPrice,
  brands,
  stores,
  photos,
  hasDeals,
}: {
  fromPrice: number | null;
  brands: number | null;
  stores: number | null;
  photos: string[];
  hasDeals: boolean;
}) {
  const facts = [
    brands && `${brands} brands`,
    stores && `${stores} ${stores === 1 ? "store" : "stores"} in Gurugram`,
    "Delivered to your door",
  ].filter(Boolean);
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <h1 id="hero-title">
            Shoes for the whole family
            {fromPrice !== null && <em> from {rupees(fromPrice)}</em>}
          </h1>
          <p>{facts.join(" · ")}.</p>
          <div className="hero-actions">
            {hasDeals ? (
              <a href="#deals" className="btn hero-btn-deal">
                Shop the deals
              </a>
            ) : (
              <Link href="/shop/" className="btn hero-btn-deal">
                Shop all footwear
              </Link>
            )}
            <Link href="/stores/" className="btn hero-btn-ghost">
              Visit a store
            </Link>
          </div>
        </div>
        {photos.length > 0 && (
          <div className="hero-shoes" aria-hidden="true">
            {photos.slice(0, 2).map((src) => (
              <span key={src} className="hero-shoe">
                <SafeImg src={src} alt="" width={320} height={320} loading="eager" />
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
