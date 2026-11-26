import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Kids' size guide",
  description:
    "Which children's shoe size fits which age, and how we help you pick the right size. N.D. Footwear, Gurugram.",
};

// The owner's age table. Keep in step with AGE_GROUPS in the backend
// (utils/website_config.js), which drives the age filter.
const AGES = [
  { sizes: "Baby booties", age: "0 – 8 months" },
  { sizes: "14 – 20 (some up to 21), and small sizes 3 – 6", age: "10 months – 2 years" },
  { sizes: "6 – 11", age: "2.5 – 5.5 years" },
  { sizes: "11, 12, 13, then 1 – 5", age: "6 – 14 years" },
];

export default function SizeGuidePage() {
  return (
    <div className="wrap section guide">
      <div className="eyebrow">Kids&apos; footwear</div>
      <h1 style={{ margin: "8px 0 12px" }}>Size guide</h1>
      <p className="lead muted">
        Children&apos;s sizes go up quickly, and the numbers start again after 13. Use the table to find the right size
        range for your child&apos;s age, then message us if you&apos;re unsure.
      </p>

      <h2>Size by age</h2>
      <div className="guide-table" role="table" aria-label="Kids' sizes by age">
        <div role="row" className="guide-row guide-head">
          <span role="columnheader">Sizes</span>
          <span role="columnheader">Age</span>
        </div>
        {AGES.map((r) => (
          <div role="row" className="guide-row" key={r.age}>
            <span role="cell">{r.sizes}</span>
            <span role="cell">
              <b>{r.age}</b>
            </span>
          </div>
        ))}
      </div>
      <p className="muted" style={{ fontSize: ".9rem" }}>
        Ages are a guide. Every child grows differently, and sizes vary a little between brands.
      </p>

      <h2>Not sure about the size? We&apos;ll help</h2>
      <ol className="guide-steps">
        <li>Take your child&apos;s current footwear that fits well.</li>
        <li>Measure it from end to end (heel to toe) with an inch tape.</li>
        <li>
          Send us the measurement on WhatsApp (the green button in the corner) and tell us which product you like. We&apos;ll
          tell you the right size for that product.
        </li>
      </ol>

      <div className="panel" style={{ maxWidth: 640 }}>
        <p className="muted" style={{ marginTop: 0 }}>
          You can also try them on at <Link href="/stores/">our stores</Link>.
        </p>
        <Link href="/child-sports-shoes/" className="btn btn-gold">
          Shop kids&apos; shoes
        </Link>
      </div>
    </div>
  );
}
