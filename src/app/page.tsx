import { ProductStrip, CategoryList } from "./HomeSections";
import { PosterCarousel } from "./PosterCarousel";

export default function Home() {
  return (
    <>
      {/* Page heading for Google and screen readers; the posters take its place on screen. */}
      <h1 className="sr-only">N.D. Footwear: comfortable footwear in Gurugram</h1>
      <PosterCarousel />

      <div className="wrap section home-layout">
        <CategoryList />
        <div className="home-strips">
          <section>
            <ProductStrip title="New arrivals" tag="New arrival" />
          </section>
          <section>
            <ProductStrip title="Top selling" tag="Top selling" />
          </section>
        </div>
      </div>
    </>
  );
}
