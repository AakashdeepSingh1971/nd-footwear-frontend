import { ProductStrip, CategoryChips } from "./HomeSections";
import { PosterCarousel } from "./PosterCarousel";

export default function Home() {
  return (
    <>
      {/* Page heading for Google and screen readers; the posters take its place on screen. */}
      <h1 className="sr-only">N.D. Footwear: comfortable footwear in Gurugram</h1>
      <PosterCarousel />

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
