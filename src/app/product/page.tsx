import { Suspense } from "react";
import { ProductView } from "./ProductView";

export default function ProductPage() {
  return (
    <div className="wrap">
      <Suspense fallback={<p className="section muted">Loading…</p>}>
        <ProductView />
      </Suspense>
    </div>
  );
}
