import Link from "next/link";

/** The shop's three promises, in the same words as the product and returns pages. */
export function PromiseBand() {
  return (
    <section className="promises" aria-labelledby="promises-title">
      <div className="wrap">
        <h2 id="promises-title" className="sr-only">
          How buying from us works
        </h2>
        <ul className="promise-list">
          <li>
            <b>Pay on confirmation</b> by UPI or cash. No online payment needed.
          </li>
          <li>
            <b>Local delivery</b> in Gurugram, or parcel / Porter to other areas. From ₹30, based on distance.
          </li>
          <li>
            <b>Exchange once</b> within 7 days for another size or product, if unused.{" "}
            <Link href="/returns/">Returns &amp; exchange</Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
