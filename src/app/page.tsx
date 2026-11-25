import Link from "next/link";
import { ProductStrip, CategoryChips } from "./HomeSections";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-inner">
          <div>
            <div className="eyebrow">Gurugram · Home store &amp; Sadar Bazar</div>
            <h1>Comfort you can walk in all day.</h1>
            <p className="lead">
              Browse what&apos;s in stock at both our stores, pick your size, and order on WhatsApp. We
              deliver locally and send parcels to other areas.
            </p>
            <div className="hero-actions">
              <Link href="/shop/" className="btn btn-gold">
                Shop all footwear
              </Link>
              <Link href="/shop/?tag=New%20arrival" className="btn">
                See new arrivals
              </Link>
            </div>
          </div>
          <div className="hero-points">
            <div className="hero-point">
              <i>1</i>
              <div>
                <b>Pick your pair</b>
                <span>Only sizes we actually have in stock can be selected.</span>
              </div>
            </div>
            <div className="hero-point">
              <i>2</i>
              <div>
                <b>Place the order</b>
                <span>Your order comes to us on WhatsApp with all the details.</span>
              </div>
            </div>
            <div className="hero-point">
              <i>3</i>
              <div>
                <b>We confirm &amp; deliver</b>
                <span>Pay by UPI or cash. Local delivery, or parcel / Porter elsewhere.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <CategoryChips />
      </section>

      <section className="wrap section" style={{ paddingTop: 0 }}>
        <ProductStrip title="New arrivals" tag="New arrival" />
      </section>

      <section className="wrap section" style={{ paddingTop: 0 }}>
        <ProductStrip title="Top selling" tag="Top selling" />
      </section>
    </>
  );
}
